// Asset: tri_barrel_tesla_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Tri-Barrel Tesla Coil Defense Turret with 360° yaw slew, twin hydraulic pitch pistons, prismatic recoil & spinning capacitor core.
// Zero-sweep-clip octagonal bunker plinth, recessed HV hatch, tri-barrel copper coils, and localized electric arc emitters.

export const meta = {
    id: 'tri_barrel_tesla_turret',
    name: 'Tri-Barrel Tesla Coil Defense Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'night_emissive', 'pipe_ports'],
    sceneTags: ['turret', 'tesla', 'coil', 'defense', 'tower', 'electric', 'tri_barrel', 'tactical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'volt_cobalt', options: ['volt_cobalt', 'copper_bastion', 'obsidian_arc'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.95, step: 0.1 },
        coilRings: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasRadarAndShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volt Cobalt Bastion', values: { colorway: 'volt_cobalt', accentColor: '', barrelLength: 1.55, coilRings: 4, hasRadarAndShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Striker Coil', values: { colorway: 'obsidian_arc', accentColor: '', barrelLength: 1.25, coilRings: 3, hasRadarAndShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Copper Overlord', values: { colorway: 'copper_bastion', accentColor: '', barrelLength: 1.95, coilRings: 5, hasRadarAndShield: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Overcharge Mode', values: { colorway: 'volt_cobalt', accentColor: '#00E5FF', barrelLength: 1.65, coilRings: 4, hasRadarAndShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Coil Array', values: { colorway: 'copper_bastion', accentColor: '#FF9E2C', barrelLength: 1.45, coilRings: 5, hasRadarAndShield: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_railgun_bunker', 'arc_pylon_relay', 'cryo_mortar_turret', 'reinforced_power_conduit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCogPoints, makeTaperedTube, makeLightningBoltGeo,
        buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['volt_cobalt', 'copper_bastion', 'obsidian_arc'], 'volt_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.25, 1.95, 1.55);
    const coilRings = clampInt(options.coilRings, 3, 5, 4);
    const hasRadarAndShield = options.hasRadarAndShield !== undefined ? Boolean(options.hasRadarAndShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, coilRings, hasRadarAndShield, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        volt_cobalt: { armor: '#2F5E9E', frame: '#363D47', copper: '#D49A48', concrete: '#5E6570', insulator: '#DCEAF2', glow: '#00E5FF' },
        copper_bastion: { armor: '#4E5D52', frame: '#383B40', copper: '#D98C46', concrete: '#6A6964', insulator: '#EAE4D8', glow: '#FF9E2C' },
        obsidian_arc: { armor: '#3A404D', frame: '#262A32', copper: '#B8C4D0', concrete: '#525760', insulator: '#D2DCE8', glow: '#A855FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.volt_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.52 * S,
        plinthH: 0.24 * S,
        pedestalW: 1.58 * S,
        pedestalD: 1.58 * S,
        pedestalH: 1.04 * S,
        pedestalTaper: 0.86,
        slewY: 1.40 * S,
        trunnionH: 0.56 * S,
        trunnionZ: 0.06 * S,
        barrelLen: barrelLength * S,
        rCluster: 0.21 * S,
        rBarrel: 0.066 * S,
        rCoilRing: 0.114 * S,
        coilRings,
        recoilStroke: 0.18 * S,
        rCap: 0.22 * S,
        hasRadarAndShield: hasRadarAndShield ? 1 : 0
    });

    const matConcrete = makeMat('mat_turret_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.44, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_turret_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.68
    });
    const matCopper = makeMat('mat_turret_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCoreRing = makeMat('mat_turret_core_ring', 'metal_hardware', {
        color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
    });
    const matInsulator = makeMat('mat_turret_insulator', 'secondary_trim', {
        color: pal.insulator, roughness: 0.16, metalness: 0.06
    });
    const matGlass = makeMat('mat_turret_optic', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matArcGlow = makeMat('mat_turret_arc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matArcGlow, { pulseHz: 2.2, pulseAmpRange: [0.80, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.volt_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.frame);
        if (matByName.mat_turret_copper) matByName.mat_turret_copper.color.set(p.copper);
        if (matByName.mat_turret_core_ring) matByName.mat_turret_core_ring.color.set(p.copper);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.concrete);
        if (matByName.mat_turret_insulator) matByName.mat_turret_insulator.color.set(p.insulator);
        if (matByName.mat_turret_arc_glow) {
            matByName.mat_turret_arc_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_arc_glow, g, 0.42);
            setNightEmissive(matByName.mat_turret_arc_glow, g, 1.65);
        }
    });

    // 1. Octagonal Foundation Plinth & Tapered Bunker Pedestal
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.03 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('turret_octagonal_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthCollar = makeMesh('turret_plinth_collar', makeRoundedBox(L.pedestalW + 0.24 * S, 0.10 * S, L.pedestalD + 0.24 * S, 0.03 * S, 2, 2.5), matFrame);
    plinthCollar.position.set(0, L.plinthH + 0.04 * S, 0);
    animGroup.add(plinthCollar);

    const pedBaseY = L.plinthH + 0.06 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.06 * S, 2, 2.5, L.pedestalTaper));
    const pedMesh = markNamedPart(makeMesh('turret_bunker_pedestal', pedGeo, matArmor));
    pedMesh.position.set(0, pedBaseY + L.pedestalH * 0.5, 0);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.54 * S, 0.36 * S, 0.03 * S, 2, 2.5, 0.72));
    const boltGeo = makeRoundedBox(0.065 * S, 0.042 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const ang = (c + 0.5) * (Math.PI * 0.5);
        const bx = Math.cos(ang) * (L.pedestalW * 0.54);
        const bz = Math.sin(ang) * (L.pedestalD * 0.54);
        const btr = makeMesh(`turret_buttress_${c + 1}`, buttressGeo, matFrame);
        btr.position.set(bx, pedBaseY + 0.24 * S, bz);
        btr.rotation.y = Math.atan2(bx, bz);
        const bolt = makeMesh(`turret_anchor_bolt_${c + 1}`, boltGeo, matCopper);
        bolt.position.set(Math.cos(ang) * (L.rPlinth * 0.80), L.plinthH + 0.018 * S, Math.sin(ang) * (L.rPlinth * 0.80));
        animGroup.add(btr, bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    // Recessed Front High-Voltage Access Hatch + 512px Warning Decal
    const hatchMesh = markNamedPart(makeMesh('turret_hv_hatch', makeRecessedPanel(0.76 * S, 0.56 * S, 0.16 * S, 0.07 * S, 0.08 * S, 0.018 * S), matFrame));
    mountOnBounds(hatchMesh, pedMesh, '+z', 0.015 * S, [0, -0.04 * S, 0], animGroup);

    const matHvDecal = makeCanvasDecal('mat_turret_hv_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2B632';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#F2B632';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.62);
        ctx2d.lineTo(w * 0.28, h * 0.62);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#1C222B';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.52, h * 0.27);
        ctx2d.lineTo(w * 0.43, h * 0.46);
        ctx2d.lineTo(w * 0.51, h * 0.46);
        ctx2d.lineTo(w * 0.47, h * 0.58);
        ctx2d.lineTo(w * 0.58, h * 0.41);
        ctx2d.lineTo(w * 0.50, h * 0.41);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F2B632';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-3X TESLA', w * 0.5, h * 0.83, w * 0.82);
    }, { width: 512, height: 384, roughness: 0.36, metalness: 0.14 });
    mountSurfaceDecal('turret_hv_plaque', hatchMesh, matHvDecal, [0.56 * S, 0.38 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Side Power Conduit Flanges (strictly below slewY for 360° clearance)
    const portY = L.plinthH + 0.46 * S;
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.12 * S, 0.04 * S],
        [0.12 * S, 0.16 * S], [0.09 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flg = makeMesh(`turret_power_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matCopper);
        flg.rotation.z = -sgn * Math.PI * 0.5;
        flg.position.set(sgn * (L.pedestalW * 0.46), portY, 0);
        animGroup.add(flg);
    }
    flangeGeo.dispose();

    // Rear Pedestal Cooling Louvers (Back-3/4 detail)
    const louverGeo = makeRoundedBox(0.88 * S, 0.055 * S, 0.09 * S, 0.012 * S, 1, 2.5);
    for (let lv = 0; lv < 4; lv++) {
        const lvr = makeMesh(`turret_rear_louver_${lv + 1}`, louverGeo, matFrame);
        lvr.position.set(0, pedBaseY + 0.24 * S + lv * 0.16 * S, -(L.pedestalD * 0.48));
        lvr.rotation.x = 0.22;
        animGroup.add(lvr);
    }
    louverGeo.dispose();

    // Hero Asymmetric Low-Profile Transformer Box + Circular Voltage Gauge on +X Plinth (strictly below slewY)
    const txX = L.pedestalW * 0.62;
    const txZ = 0.28 * S;
    const txBox = markNamedPart(makeMesh('turret_side_transformer', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.52 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matFrame));
    txBox.position.set(txX, L.plinthH + 0.26 * S, txZ);
    animGroup.add(txBox);

    const dialGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.12 * S, 0.04 * S], [0.095 * S, 0.05 * S], [0, 0.05 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialHousing = makeMesh('turret_volt_gauge_bezel', dialGeo, matCopper);
    dialHousing.position.set(txX, L.plinthH + 0.34 * S, txZ + 0.23 * S);
    animGroup.add(dialHousing);
    dialGeo.dispose();

    const matVoltGauge = makeCanvasDecal('mat_turret_volt_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KV', w * 0.5, h * 0.80, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('turret_volt_gauge_face', dialHousing, matVoltGauge, [0.17 * S, 0.17 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const cableGeo = makeTaperedTube([
        [txX - 0.10 * S, L.plinthH + 0.46 * S, txZ],
        [txX - 0.14 * S, L.plinthH + 0.66 * S, txZ - 0.08 * S],
        [L.pedestalW * 0.42, L.plinthH + 0.64 * S, txZ - 0.16 * S]
    ], 0.042 * S, 12, 8);
    animGroup.add(makeMesh('turret_transformer_cable', cableGeo, matCopper));
    cableGeo.dispose();

    // Slew Bearing Ring & Gear Race
    const slewBaseGeo = makeLatheProfile([
        [0, 0], [0.76 * S, 0], [0.76 * S, 0.08 * S], [0.68 * S, 0.14 * S], [0, 0.14 * S]
    ], 24);
    const slewBase = markNamedPart(makeMesh('turret_slew_bearing', slewBaseGeo, matSteel));
    slewBase.position.set(0, pedBaseY + L.pedestalH - 0.02 * S, 0);
    animGroup.add(slewBase);
    slewBaseGeo.dispose();

    const slewGearGeo = makeBeveledExtrude(makeCogPoints(20, 0.74 * S, 0.67 * S, 0.48), 0.06 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 });
    const slewGear = makeMesh('turret_slew_gear_ring', slewGearGeo, matFrame);
    slewGear.position.set(0, L.slewY - 0.04 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    // 2. Turret Yaw Assembly (360° Rotary)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [0.72 * S, 0], [0.74 * S, 0.06 * S], [0.68 * S, 0.14 * S], [0, 0.14 * S]
    ], 20);
    turretYaw.add(markNamedPart(makeMesh('turret_yaw_deck', deckGeo, matArmor)));
    deckGeo.dispose();

    const bustleMesh = markNamedPart(makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.44 * S, 0.72 * S, 0.05 * S, 2, 2.5, 0.90)), matArmor));
    bustleMesh.position.set(0, 0.28 * S, -0.44 * S);
    turretYaw.add(bustleMesh);

    // Rear Bustle Cooling Vents & Top Conduit Trim
    const ventGeo = makeRoundedBox(0.32 * S, 0.22 * S, 0.08 * S, 0.016 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const vt = makeMesh(`turret_bustle_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        vt.position.set(sgn * 0.24 * S, 0.28 * S, -0.80 * S);
        turretYaw.add(vt);
    }
    ventGeo.dispose();

    // Twin U-Shaped Trunnion Cheeks supporting barrel_pitch_pivot
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.64 * S, 0.56 * S, 0.03 * S, 2, 2.5, 0.84));
    const capGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.05 * S], [0.08 * S, 0.07 * S], [0, 0.07 * S]], 14);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * 0.45 * S, 0.36 * S, L.trunnionZ);
        const cap = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matCopper);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * 0.51 * S, L.trunnionH, L.trunnionZ);
        turretYaw.add(cheek, cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Dorsal Spinning Tesla Capacitor Core (core_pivot)
    const coreMount = makeMesh('turret_core_socket_ring', makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.28 * S, 0.06 * S], [0.22 * S, 0.12 * S], [0, 0.12 * S]
    ], 16), matFrame);
    coreMount.position.set(0, 0.48 * S, -0.46 * S);
    turretYaw.add(coreMount);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, 0.78 * S, -0.46 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreOrb = markNamedPart(makeMesh('turret_capacitor_orb', new THREE.SphereGeometry(L.rCap, 16, 12), matArcGlow, false));
    corePivot.add(coreOrb);

    const coreRingGeo = new THREE.TorusGeometry(L.rCap + 0.065 * S, 0.024 * S, 8, 20);
    const coreRing1 = makeMesh('turret_core_collector_ring_1', coreRingGeo, matCoreRing);
    coreRing1.rotation.x = Math.PI * 0.28;
    const coreRing2 = makeMesh('turret_core_collector_ring_2', coreRingGeo, matCoreRing);
    coreRing2.rotation.x = -Math.PI * 0.28;
    coreRing2.rotation.y = Math.PI * 0.5;
    corePivot.add(coreRing1, coreRing2);
    coreRingGeo.dispose();

    const coreFinialGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.06 * S, 0.06 * S], [0.11 * S, 0.12 * S], [0.04 * S, 0.18 * S], [0, 0.20 * S]
    ], 12);
    const coreFinial = makeMesh('turret_core_finial', coreFinialGeo, matInsulator);
    coreFinial.position.set(0, L.rCap - 0.02 * S, 0);
    corePivot.add(coreFinial);
    coreFinialGeo.dispose();

    // Asymmetric Target-Acquisition Radar Pod on -X of Turret Yaw (rotates with turret)
    if (hasRadarAndShield) {
        const radarPod = markNamedPart(makeMesh('turret_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matFrame));
        radarPod.position.set(-0.56 * S, 0.46 * S, -0.34 * S);
        const radarLens = makeMesh('turret_sensor_lens', new THREE.SphereGeometry(0.085 * S, 12, 10), matGlass, false);
        radarLens.scale.set(1, 1, 0.45);
        radarLens.position.set(-0.56 * S, 0.46 * S, -0.17 * S);
        const radarGlow = makeMesh('turret_sensor_eye', new THREE.SphereGeometry(0.045 * S, 10, 8), matArcGlow, false);
        radarGlow.position.set(-0.56 * S, 0.46 * S, -0.20 * S);
        const radarMast = makeStrutBetween('turret_sensor_antenna', [-0.58 * S, 0.58 * S, -0.40 * S], [-0.62 * S, 0.96 * S, -0.44 * S], [0.018 * S, 0.010 * S], matSteel, { parent: turretYaw, embed: 0.02 * S });
        const radarTip = makeMesh('turret_sensor_tip', new THREE.SphereGeometry(0.032 * S, 10, 8), matArcGlow, false);
        radarTip.position.set(-0.62 * S, 0.97 * S, -0.44 * S);
        turretYaw.add(radarPod, radarLens, radarGlow, radarTip);
        void radarMast;
    }

    // 3. Barrel Pitch Assembly & Twin Hydraulic Elevation Pistons
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionH, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const breechMesh = markNamedPart(makeMesh('turret_breech_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.56 * S, 0.64 * S, 0.05 * S, 2, 2.5)), matArmor));
    breechMesh.position.set(0, 0.02 * S, -0.02 * S);
    barrelPitch.add(breechMesh);

    const breechTopCap = makeMesh('turret_breech_top_plate', makeRoundedBox(0.56 * S, 0.09 * S, 0.52 * S, 0.025 * S, 2, 2.5), matFrame);
    breechTopCap.position.set(0, 0.31 * S, -0.02 * S);
    barrelPitch.add(breechTopCap);

    // Coupled Telescoping Hydraulic Elevation Pistons (look_at_pair)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw, [sgn * 0.32 * S, 0.14 * S, 0.42 * S],
            barrelPitch, [sgn * 0.32 * S, -0.18 * S, 0.24 * S],
            [0.044 * S, 0.026 * S],
            { cylinder: matFrame, rod: matSteel },
            { embed: 0.025 * S, maxStrokeRatio: 1.55 }
        );
    }

    // Optional Winged Gun-Shields on Breech
    if (hasRadarAndShield) {
        const shieldPts = [
            [-0.22 * S, -0.28 * S], [0.18 * S, -0.28 * S], [0.26 * S, 0.06 * S],
            [0.14 * S, 0.34 * S], [-0.16 * S, 0.34 * S], [-0.26 * S, 0.04 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.07 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 2 }));
        for (const sgn of [-1, 1]) {
            const sh = markNamedPart(makeMesh(`turret_gun_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            sh.position.set(sgn * 0.48 * S, 0.04 * S, 0.24 * S);
            sh.rotation.y = -sgn * 0.26;
            barrelPitch.add(sh);
            makeStrutBetween(`turret_shield_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.30 * S, 0.04 * S, 0.16 * S], [sgn * 0.46 * S, 0.04 * S, 0.22 * S], 0.035 * S, matFrame, { parent: barrelPitch, embed: 0.02 * S });
        }
        shieldGeo.dispose();
    }

    // 4. Tri-Barrel Recoil Slide & Tesla Coil Barrels
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0.02 * S, 0.26 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Central Glowing Energy Conduit Spine
    const spineGeo = makeLatheProfile([[0, -0.08 * S], [0.055 * S, -0.08 * S], [0.048 * S, L.barrelLen * 0.88], [0, L.barrelLen * 0.92]], 12);
    spineGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(makeMesh('turret_central_arc_spine', spineGeo, matArcGlow, false));
    spineGeo.dispose();

    // 3-Lobe Triangular Clamp Yokes (aligned strictly to barrel angles Math.PI/2 + b * 2*PI/3)
    const yokePts = [];
    for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2;
        const lobe = 0.5 + 0.5 * Math.cos(3 * (a - Math.PI * 0.5));
        const rad = (0.19 + 0.13 * Math.pow(lobe, 1.4)) * S;
        yokePts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.09 * S, 0.014 * S, { axis: 'z', bevelSegments: 2 }));
    for (const [yi, yz] of [[1, 0.16 * S], [2, L.barrelLen * 0.56]]) {
        const yoke = markNamedPart(makeMesh(`turret_tri_yoke_${yi}`, yokeGeo, matFrame));
        yoke.position.set(0, 0, yz);
        recoilPivot.add(yoke);
    }
    yokeGeo.dispose();

    // 3 Tesla Coil Barrels + Copper Rings + Insulators + Muzzle Emitters
    const barrelGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rBarrel * 1.18, -0.06 * S], [L.rBarrel * 1.18, 0.22 * S],
        [L.rBarrel, 0.24 * S], [L.rBarrel * 0.90, L.barrelLen - 0.12 * S],
        [L.rBarrel * 1.35, L.barrelLen - 0.06 * S], [L.rBarrel * 1.15, L.barrelLen], [0, L.barrelLen]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);

    const insGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.42, 0], [L.rBarrel * 1.24, 0.04 * S],
        [L.rBarrel * 1.42, 0.08 * S], [L.rBarrel * 1.24, 0.12 * S], [0, 0.12 * S]
    ], 14);
    insGeo.rotateX(Math.PI * 0.5);

    const coilGeo = new THREE.TorusGeometry(L.rCoilRing, 0.024 * S, 8, 16);
    const busGeo = makeRoundedBox(0.026 * S, 0.026 * S, L.barrelLen * 0.72, 0.006 * S, 1, 2.5);
    const tipGeo = new THREE.SphereGeometry(0.062 * S, 12, 10);

    const muzzleTips = [];
    for (let b = 0; b < 3; b++) {
        const ang = Math.PI * 0.5 + b * ((Math.PI * 2) / 3);
        const cx = Math.cos(ang) * L.rCluster;
        const cy = Math.sin(ang) * L.rCluster;

        const bar = markNamedPart(makeMesh(`turret_tesla_barrel_${b + 1}`, barrelGeo, matSteel));
        bar.position.set(cx, cy, 0);
        recoilPivot.add(bar);

        const ins = makeMesh(`turret_barrel_insulator_${b + 1}`, insGeo, matInsulator);
        ins.position.set(cx, cy, 0.24 * S);
        recoilPivot.add(ins);

        const rail = makeMesh(`turret_coil_busbar_${b + 1}`, busGeo, matCopper);
        rail.position.set(cx + Math.cos(ang) * L.rCoilRing, cy + Math.sin(ang) * L.rCoilRing, 0.34 * S + L.barrelLen * 0.34);
        recoilPivot.add(rail);

        const zStart = 0.40 * S;
        const zEnd = L.barrelLen - 0.20 * S;
        for (let r = 0; r < L.coilRings; r++) {
            const t = L.coilRings > 1 ? r / (L.coilRings - 1) : 0.5;
            const ring = makeMesh(`turret_coil_ring_${b + 1}_${r + 1}`, coilGeo, matCopper);
            ring.position.set(cx, cy, zStart + t * (zEnd - zStart));
            const taperScale = 1.0 - t * 0.16;
            ring.scale.set(taperScale, taperScale, 1.0);
            recoilPivot.add(ring);
        }

        const tip = makeMesh(`turret_emitter_orb_${b + 1}`, tipGeo, matArcGlow, false);
        tip.position.set(cx, cy, L.barrelLen + 0.01 * S);
        recoilPivot.add(tip);
        muzzleTips.push([cx, cy, L.barrelLen + 0.01 * S]);
    }
    barrelGeo.dispose();
    insGeo.dispose();
    coilGeo.dispose();
    busGeo.dispose();
    tipGeo.dispose();

    // Stylized Electric Arcs Bridging the Tri-Barrel Muzzle Emitters
    for (let a = 0; a < 3; a++) {
        const pA = muzzleTips[a];
        const pB = muzzleTips[(a + 1) % 3];
        const arcGeo = makeLightningBoltGeo(pA, pB, { segments: 7, jaggedness: 0.045 * S, radius: 0.014 * S, branches: 0, seed: 31 + a * 17 });
        const arcMesh = makeMesh(`turret_muzzle_arc_${a + 1}`, arcGeo, matArcGlow, false);
        arcMesh.userData.allowFloat = true;
        recoilPivot.add(arcMesh);
        arcGeo.dispose();
    }

    // 5. Standard Hardware Interface Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_emitter', corePivot, [0, L.rCap + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('port_a', animGroup, [-(L.pedestalW * 0.46 + 0.16 * S), portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pedestalW * 0.46 + 0.16 * S, portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, pedMesh, txBox], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([bustleMesh, coreOrb], { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrels', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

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