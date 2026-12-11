// Asset: steampunk_tesla_coil | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Counter-rotating spark-gap & collector rings, copper coil stack, Leyden capacitor bank, 3D arc crown

export const meta = {
    id: 'steampunk_tesla_coil',
    name: 'Steampunk Tesla Coil',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_emitter'],
    sceneTags: ['tesla', 'coil', 'steampunk', 'generator', 'electricity', 'machinery', 'lightning', 'lab'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'copper_brass', options: ['copper_brass', 'obsidian_iron', 'cobalt_lab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRings: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasArcCrown: { type: 'boolean', group: 'structure', default: true },
        hasCapacitorBank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Brass Lab Coil',
            values: { colorway: 'copper_brass', accentColor: '', coilRings: 6, hasArcCrown: true, hasCapacitorBank: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Coil',
            values: { colorway: 'obsidian_iron', accentColor: '', coilRings: 4, hasArcCrown: false, hasCapacitorBank: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Overdrive Tower',
            values: { colorway: 'cobalt_lab', accentColor: '', coilRings: 8, hasArcCrown: true, hasCapacitorBank: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night High-Voltage Surge',
            values: { colorway: 'copper_brass', accentColor: '#00E5FF', coilRings: 6, hasArcCrown: true, hasCapacitorBank: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Obsidian Capacitor Rig',
            values: { colorway: 'obsidian_iron', accentColor: '#FF9E2C', coilRings: 7, hasArcCrown: false, hasCapacitorBank: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['steampunk_steam_generator', 'steampunk_aether_battery', 'steampunk_brass_switchboard', 'steampunk_arc_lamp_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['copper_brass', 'obsidian_iron', 'cobalt_lab'], 'copper_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRings = clampInt(options.coilRings, 4, 8, 6);
    const hasArcCrown = options.hasArcCrown !== undefined ? Boolean(options.hasArcCrown) : true;
    const hasCapacitorBank = options.hasCapacitorBank !== undefined ? Boolean(options.hasCapacitorBank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRings, hasArcCrown, hasCapacitorBank, nightMode, scale: S });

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
        copper_brass: { housing: '#3A414A', copper: '#C46D3B', brass: '#D4A24C', porcelain: '#EAE6DC', base: '#252932', glow: '#00E5FF' },
        obsidian_iron: { housing: '#2B3038', copper: '#A85C3A', brass: '#B8C4D0', porcelain: '#D6DCE2', base: '#1E2228', glow: '#FF9E2C' },
        cobalt_lab: { housing: '#2B4466', copper: '#D47B46', brass: '#E0B85C', porcelain: '#EEF5FB', base: '#202833', glow: '#5CE1FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.copper_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const ringStep = 0.085 * S;
    const coilStackH = coilRings * ringStep;
    const baseH = 0.18 * S;
    const housingH = 0.50 * S;
    const housingTopY = baseH + housingH - 0.01 * S;
    const sparkGapY = housingTopY + 0.28 * S;
    const coilBotY = sparkGapY + 0.11 * S;
    const coilTopY = coilBotY + coilStackH + 0.08 * S;
    const toroidY = coilTopY + 0.19 * S;

    const L = strictLayout({
        S,
        coilRings,
        hasArcCrown,
        hasCapacitorBank,
        baseW: 1.12 * S,
        baseH,
        baseD: 1.06 * S,
        housingW: 0.80 * S,
        housingH,
        housingD: 0.76 * S,
        housingTopY,
        sparkGapY,
        coilBotY,
        coilTopY,
        coilStackH,
        ringStep,
        toroidY,
        coreY: toroidY + 0.15 * S,
        rCore: 0.125 * S,
        rCoil: 0.145 * S,
        rRotor: 0.25 * S,
        rToroid: 0.265 * S,
        rCollector: 0.39 * S
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matBase = makeMat('mat_tesla_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matHousing = makeMat('mat_tesla_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matCopper = makeMat('mat_tesla_copper', 'primary_surface', {
        color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_tesla_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorBrass = makeMat('mat_tesla_rotor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matPorcelain = makeMat('mat_tesla_porcelain', 'stone_mineral', {
        color: pal.porcelain, roughness: 0.36, metalness: 0.04, surfaceFinish: 'glossy'
    });
    const matGlass = makeMat('mat_tesla_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38,
        side: THREE.FrontSide, depthWrite: false, renderOrder: 6
    });
    const matArc = makeMat('mat_tesla_arc', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.80,
        nightUseAccent: true
    });
    registerMaterialEffect(matArc, { pulseHz: 2.4, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.copper_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tesla_base) matByName.mat_tesla_base.color.set(p.base);
        if (matByName.mat_tesla_housing) matByName.mat_tesla_housing.color.set(p.housing);
        if (matByName.mat_tesla_copper) matByName.mat_tesla_copper.color.set(p.copper);
        if (matByName.mat_tesla_brass) matByName.mat_tesla_brass.color.set(p.brass);
        if (matByName.mat_tesla_rotor_brass) matByName.mat_tesla_rotor_brass.color.set(p.brass);
        if (matByName.mat_tesla_porcelain) matByName.mat_tesla_porcelain.color.set(p.porcelain);
        if (matByName.mat_tesla_arc) {
            matByName.mat_tesla_arc.color.set(g);
            setDayEmissive(matByName.mat_tesla_arc, g, 0.48);
            setNightEmissive(matByName.mat_tesla_arc, g, 1.80);
        }
    });

    const baseGroupMeshes = [];
    const towerGroupMeshes = [];

    // 1. Grounded Plinth & Corner Hardware
    const plinth = markNamedPart(makeMesh('tesla_plinth_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, smooth), matBase));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);
    baseGroupMeshes.push(plinth);

    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 6);
    const gussetGeo = makeRoundedBox(0.11 * S, 0.09 * S, 0.11 * S, 0.016 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`tesla_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH - 0.008 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);

            const gusset = makeMesh(`tesla_corner_gusset_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matHousing);
            gusset.position.set(sx * (L.housingW * 0.47), L.baseH + 0.032 * S, sz * (L.housingD * 0.47));
            animGroup.add(gusset);
        }
    }
    boltGeo.dispose();
    gussetGeo.dispose();

    // 2. Primary Transformer Housing, Front Dial, Nameplate & Rear Cooling Fins
    const housing = markNamedPart(makeMesh(
        'tesla_transformer_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.038 * S, 2, smooth)),
        matHousing
    ));
    housing.position.set(0, L.baseH + L.housingH * 0.5 - 0.01 * S, 0);
    animGroup.add(housing);
    baseGroupMeshes.push(housing);

    const bezelGeo = makeLatheProfile([
        [0, -0.02 * S], [0.125 * S, -0.02 * S], [0.125 * S, 0.032 * S],
        [0.105 * S, 0.045 * S], [0, 0.045 * S]
    ], 18);
    bezelGeo.rotateX(Math.PI * 0.5);
    const meterBezel = markNamedPart(makeMesh('tesla_meter_bezel', bezelGeo, matBrass));
    meterBezel.position.set(0, L.baseH + 0.30 * S, L.housingD * 0.5 - 0.005 * S);
    animGroup.add(meterBezel);
    bezelGeo.dispose();

    const matVoltDial = makeCanvasDecal('mat_tesla_volt_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7F1E1';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2B3038';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.8, Math.PI * 2.2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.8 + (i / 8) * Math.PI * 1.4;
            ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2B3038';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.32, h * 0.5 + Math.sin(a) * h * 0.32);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.42, h * 0.5 + Math.sin(a) * h * 0.42);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B3038';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', w * 0.5, h * 0.76, w * 0.4);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.54);
        ctx2d.lineTo(w * 0.73, h * 0.31);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2B3038';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.54, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('tesla_volt_dial', meterBezel, matVoltDial, [0.185 * S, 0.185 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matPlate = makeCanvasDecal('mat_tesla_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.48, w * 0.84);
        ctx2d.fillStyle = '#EAE6DC';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('MK-IV AETHER COIL', w * 0.5, h * 0.78, w * 0.84);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('tesla_hazard_plate', housing, matPlate, [0.34 * S, 0.13 * S], {
        face: '+z', offsetUV: [0, -0.14 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const postGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.035 * S], [0.022 * S, 0.042 * S],
        [0.028 * S, 0.068 * S], [0.018 * S, 0.08 * S], [0, 0.08 * S]
    ], 10);
    postGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const post = makeMesh(`tesla_binding_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matCopper);
        post.position.set(sx * 0.26 * S, L.baseH + 0.30 * S, L.housingD * 0.5 - 0.01 * S);
        animGroup.add(post);
    }
    postGeo.dispose();

    const finGeo = makeRoundedBox(0.58 * S, 0.030 * S, 0.065 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`tesla_rear_fin_${i + 1}`, finGeo, matHousing);
        fin.position.set(0, L.baseH + 0.14 * S + i * 0.095 * S, -L.housingD * 0.5 - 0.022 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.085 * S, 0.13 * S], [0.12 * S, 0.13 * S],
        [0.12 * S, 0.17 * S], [0.075 * S, 0.17 * S], [0, 0.17 * S]
    ], 14);
    const portL = markNamedPart(makeMesh('tesla_pipe_port_a', flangeGeo, matBrass));
    portL.rotation.z = Math.PI * 0.5;
    portL.position.set(-L.housingW * 0.5 + 0.015 * S, L.baseH + 0.24 * S, -0.10 * S);
    animGroup.add(portL);

    const portB = markNamedPart(makeMesh('tesla_pipe_port_b', flangeGeo, matBrass));
    portB.rotation.x = -Math.PI * 0.5;
    portB.position.set(0, L.baseH + 0.08 * S, -L.housingD * 0.5 + 0.015 * S);
    animGroup.add(portB);
    flangeGeo.dispose();

    // 3. Tower Collar, Porcelain Insulator Base & Primary Conical Copper Helix
    const collarGeo = makeLatheProfile([
        [0, -0.02 * S], [0.34 * S, -0.02 * S], [0.34 * S, 0.04 * S],
        [0.27 * S, 0.075 * S], [0.22 * S, 0.075 * S], [0, 0.075 * S]
    ], 16);
    const collar = markNamedPart(makeMesh('tesla_tower_collar', collarGeo, matHousing));
    collar.position.set(0, L.housingTopY, 0);
    animGroup.add(collar);
    towerGroupMeshes.push(collar);
    collarGeo.dispose();

    const porcBaseGeo = makeLatheProfile([
        [0, 0], [0.21 * S, 0], [0.23 * S, 0.03 * S], [0.17 * S, 0.06 * S],
        [0.22 * S, 0.095 * S], [0.16 * S, 0.13 * S], [0.20 * S, 0.165 * S],
        [0.15 * S, 0.20 * S], [0, 0.20 * S]
    ], 16);
    const porcBase = markNamedPart(makeMesh('tesla_porcelain_base', porcBaseGeo, matPorcelain));
    porcBase.position.set(0, L.housingTopY + 0.055 * S, 0);
    animGroup.add(porcBase);
    porcBaseGeo.dispose();

    const helixPts = [];
    const helixSamples = 36;
    const helixTurns = 3.0;
    for (let i = 0; i <= helixSamples; i++) {
        const t = i / helixSamples;
        const a = t * Math.PI * 2 * helixTurns;
        const r = (0.33 - 0.05 * t) * S;
        const y = L.housingTopY + 0.06 * S + t * 0.145 * S;
        helixPts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
    }
    const primaryHelix = markNamedPart(makeMesh('tesla_primary_coil', makeTaperedTube(helixPts, 0.017 * S, 36, 8), matCopper));
    animGroup.add(primaryHelix);

    const pPostGeo = makeLatheProfile([[0, -0.015 * S], [0.026 * S, -0.015 * S], [0.022 * S, 0.17 * S], [0.030 * S, 0.19 * S], [0, 0.19 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pPost = makeMesh(`tesla_primary_post_${i + 1}`, pPostGeo, matPorcelain);
        pPost.position.set(Math.cos(ang) * 0.305 * S, L.housingTopY + 0.02 * S, Math.sin(ang) * 0.305 * S);
        animGroup.add(pPost);
    }
    pPostGeo.dispose();

    // 4. Rotary Spark-Gap Commutator (rotor_pivot, Y-axis continuous spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.sparkGapY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const commHubGeo = makeLatheProfile([
        [0, -0.045 * S], [0.16 * S, -0.045 * S], [0.175 * S, -0.02 * S],
        [0.175 * S, 0.02 * S], [0.16 * S, 0.045 * S], [0, 0.045 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('tesla_commutator_hub', commHubGeo, matRotorBrass)));
    commHubGeo.dispose();

    const commRingGeo = new THREE.TorusGeometry(L.rRotor - 0.02 * S, 0.016 * S, 8, 22);
    commRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('tesla_commutator_ring', commRingGeo, matRotorBrass));
    commRingGeo.dispose();

    const elecGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.016 * S, 0.095 * S], [0.024 * S, 0.115 * S], [0, 0.125 * S]], 8);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const elec = makeMesh(`tesla_spark_electrode_${i + 1}`, elecGeo, matRotorBrass);
        elec.rotation.z = -Math.PI * 0.5;
        elec.rotation.y = -a;
        elec.position.set(Math.cos(a) * 0.145 * S, 0, Math.sin(a) * 0.145 * S);
        rotorPivot.add(elec);
    }
    elecGeo.dispose();

    // 5. Secondary Winding Column, Copper Rings & Structural Tie-Rods
    const secCoreH = (L.toroidY - L.housingTopY) + 0.05 * S;
    const secCoreGeo = makeLatheProfile([
        [0, 0], [L.rCore, 0], [L.rCore, secCoreH], [0, secCoreH]
    ], 16);
    const secCore = markNamedPart(makeMesh('tesla_secondary_core', secCoreGeo, matCopper));
    secCore.position.set(0, L.housingTopY + 0.03 * S, 0);
    animGroup.add(secCore);
    towerGroupMeshes.push(secCore);
    secCoreGeo.dispose();

    const spacerGeo = makeLatheProfile([
        [0, -0.02 * S], [0.195 * S, -0.02 * S], [0.205 * S, 0],
        [0.195 * S, 0.025 * S], [0, 0.025 * S]
    ], 16);
    const botSpacer = makeMesh('tesla_coil_spacer_bot', spacerGeo, matBrass);
    botSpacer.position.set(0, L.coilBotY - 0.015 * S, 0);
    const topSpacer = makeMesh('tesla_coil_spacer_top', spacerGeo, matBrass);
    topSpacer.position.set(0, L.coilTopY - 0.02 * S, 0);
    animGroup.add(botSpacer, topSpacer);
    spacerGeo.dispose();

    const coilRingGeo = new THREE.TorusGeometry(L.rCoil, 0.025 * S, 8, 20);
    coilRingGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < L.coilRings; i++) {
        const ring = makeMesh(`tesla_coil_ring_${i + 1}`, coilRingGeo, matCopper);
        ring.position.set(0, L.coilBotY + 0.04 * S + i * L.ringStep, 0);
        animGroup.add(ring);
    }
    coilRingGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const rx = Math.cos(ang) * 0.185 * S;
        const rz = Math.sin(ang) * 0.185 * S;
        makeStrutBetween(
            `tesla_tie_rod_${i + 1}`,
            [rx, L.coilBotY - 0.01 * S, rz],
            [rx, L.coilTopY - 0.01 * S, rz],
            0.014 * S,
            matBrass,
            { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const upperInsGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.185 * S, 0.035 * S], [0.135 * S, 0.07 * S],
        [0.175 * S, 0.11 * S], [0.14 * S, 0.15 * S], [0, 0.15 * S]
    ], 16);
    const upperIns = markNamedPart(makeMesh('tesla_upper_insulator', upperInsGeo, matPorcelain));
    upperIns.position.set(0, L.coilTopY - 0.005 * S, 0);
    animGroup.add(upperIns);
    upperInsGeo.dispose();

    // 6. Top High-Voltage Toroid Terminal & Energy Core
    const toroidGeo = new THREE.TorusGeometry(L.rToroid, 0.095 * S, 12, 24);
    toroidGeo.rotateX(Math.PI * 0.5);
    const toroid = markNamedPart(makeMesh('tesla_toroid_terminal', toroidGeo, matBrass));
    toroid.position.set(0, L.toroidY, 0);
    animGroup.add(toroid);
    towerGroupMeshes.push(toroid);
    toroidGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, -0.06 * S], [0.22 * S, -0.06 * S], [0.24 * S, 0.02 * S],
        [0.17 * S, 0.08 * S], [0.11 * S, 0.095 * S], [0, 0.095 * S]
    ], 16);
    const toroidCap = makeMesh('tesla_toroid_cap', capGeo, matHousing);
    toroidCap.position.set(0, L.toroidY, 0);
    animGroup.add(toroidCap);
    capGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const prongPts = [
            [c * 0.105 * S, L.toroidY + 0.07 * S, s * 0.105 * S],
            [c * 0.145 * S, L.toroidY + 0.155 * S, s * 0.145 * S],
            [c * 0.11 * S, L.toroidY + 0.24 * S, s * 0.11 * S]
        ];
        const prong = makeMesh(`tesla_crown_prong_${i + 1}`, makeTaperedTube(prongPts, [0.020 * S, 0.015 * S, 0.009 * S], 8, 6), matBrass);
        animGroup.add(prong);
    }

    const glassDome = makeMesh('tesla_core_glass_dome', new THREE.SphereGeometry(0.118 * S, 14, 10), matGlass, false);
    glassDome.position.set(0, L.coreY, 0);
    animGroup.add(glassDome);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.4 }
    }));
    const coreOrb = markNamedPart(makeMesh('tesla_plasma_core', new THREE.SphereGeometry(0.078 * S, 12, 10), matArc, false));
    corePivot.add(coreOrb);

    // 7. Counter-Rotating Collector Ring & Optional 3D Arc Crown (ring_outer_pivot)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.toroidY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotCollarGeo = makeLatheProfile([
        [0, -0.135 * S], [0.165 * S, -0.135 * S], [0.165 * S, -0.095 * S], [0, -0.095 * S]
    ], 16);
    ringOuterPivot.add(makeMesh('tesla_collector_collar', rotCollarGeo, matRotorBrass));
    rotCollarGeo.dispose();

    const collRingGeo = new THREE.TorusGeometry(L.rCollector, 0.017 * S, 8, 24);
    collRingGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('tesla_collector_ring', collRingGeo, matRotorBrass)));
    collRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const armPts = [
            [c * 0.145 * S, -0.115 * S, s * 0.145 * S],
            [c * 0.34 * S, -0.105 * S, s * 0.34 * S],
            [c * L.rCollector, 0, s * L.rCollector]
        ];
        ringOuterPivot.add(makeMesh(`tesla_collector_arm_${i + 1}`, makeTaperedTube(armPts, [0.016 * S, 0.014 * S, 0.013 * S], 8, 6), matRotorBrass));
    }

    if (L.hasArcCrown) {
        const spikeGeo = makeLatheProfile([
            [0, -0.015 * S], [0.022 * S, -0.015 * S], [0.014 * S, 0.08 * S],
            [0.026 * S, 0.095 * S], [0.008 * S, 0.15 * S], [0, 0.16 * S]
        ], 8);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const sx = Math.cos(ang) * L.rCollector;
            const sz = Math.sin(ang) * L.rCollector;
            const spike = makeMesh(`tesla_discharge_spike_${i + 1}`, spikeGeo, matRotorBrass);
            spike.position.set(sx, 0.01 * S, sz);
            ringOuterPivot.add(spike);

            if (i < 3) {
                const arcGeo = makeLightningBoltGeo(
                    [sx, 0.155 * S, sz],
                    [Math.cos(ang) * 0.065 * S, 0.15 * S, Math.sin(ang) * 0.065 * S],
                    { segments: 7, jaggedness: 0.045 * S, radius: 0.010 * S, branches: 1, seed: 31 + i * 17 }
                );
                const arcMesh = makeMesh(`tesla_crown_arc_${i + 1}`, arcGeo, matArc, false);
                arcMesh.userData.allowFloat = true;
                ringOuterPivot.add(arcMesh);
                arcGeo.dispose();
            }
        }
        spikeGeo.dispose();
    }

    // 8. Asymmetric Side Capacitor Bank (+X side, clear of 360° rotary sweeps)
    if (L.hasCapacitorBank) {
        const shelfW = 0.34 * S;
        const shelfH = L.baseH - 0.014 * S;
        const shelfD = 0.64 * S;
        const capX = L.baseW * 0.5 + shelfW * 0.5 - 0.04 * S;
        const shelf = markNamedPart(makeMesh('tesla_cap_shelf', makeRoundedBox(shelfW, shelfH, shelfD, 0.024 * S, 2, smooth), matBase));
        shelf.position.set(capX, shelfH * 0.5, 0.02 * S);
        animGroup.add(shelf);
        baseGroupMeshes.push(shelf);

        const cupGeo = makeLatheProfile([[0, -0.01 * S], [0.105 * S, -0.01 * S], [0.105 * S, 0.055 * S], [0.095 * S, 0.065 * S], [0, 0.065 * S]], 14);
        const foilGeo = makeLatheProfile([[0, 0.04 * S], [0.062 * S, 0.04 * S], [0.062 * S, 0.28 * S], [0, 0.28 * S]], 12);
        const jarGeo = makeLatheProfile([[0, 0.05 * S], [0.092 * S, 0.05 * S], [0.092 * S, 0.34 * S], [0.072 * S, 0.37 * S], [0, 0.37 * S]], 14);
        const lidGeo = makeLatheProfile([[0, 0.35 * S], [0.082 * S, 0.35 * S], [0.082 * S, 0.39 * S], [0.032 * S, 0.42 * S], [0.032 * S, 0.45 * S], [0, 0.46 * S]], 12);

        const jarZs = [-0.13 * S, 0.17 * S];
        for (const [idx, jz] of jarZs.entries()) {
            const cup = makeMesh(`tesla_leyden_cup_${idx + 1}`, cupGeo, matBrass);
            cup.position.set(capX + 0.01 * S, shelfH, jz);
            const foil = makeMesh(`tesla_leyden_foil_${idx + 1}`, foilGeo, matCopper);
            foil.position.set(capX + 0.01 * S, shelfH, jz);
            const jar = makeMesh(`tesla_leyden_glass_${idx + 1}`, jarGeo, matGlass, false);
            jar.position.set(capX + 0.01 * S, shelfH, jz);
            const lid = makeMesh(`tesla_leyden_cap_${idx + 1}`, lidGeo, matBrass);
            lid.position.set(capX + 0.01 * S, shelfH, jz);
            animGroup.add(cup, foil, jar, lid);
        }
        cupGeo.dispose();
        foilGeo.dispose();
        jarGeo.dispose();
        lidGeo.dispose();

        const busTopY = shelfH + 0.43 * S;
        const busPts = [
            [capX + 0.01 * S, busTopY, jarZs[0]],
            [capX + 0.01 * S, busTopY + 0.03 * S, 0.02 * S],
            [capX + 0.01 * S, busTopY, jarZs[1]]
        ];
        animGroup.add(makeMesh('tesla_cap_bridge_bar', makeTaperedTube(busPts, 0.015 * S, 12, 8), matCopper));

        const feedPts = [
            [capX + 0.01 * S, busTopY + 0.025 * S, 0.02 * S],
            [L.housingW * 0.5 + 0.08 * S, busTopY + 0.01 * S, 0.02 * S],
            [L.housingW * 0.5 - 0.025 * S, L.baseH + 0.34 * S, 0.02 * S]
        ];
        animGroup.add(makeMesh('tesla_cap_feed_conduit', makeTaperedTube(feedPts, 0.018 * S, 12, 8), matCopper));
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.housingW * 0.5 - 0.155 * S, L.baseH + 0.24 * S, -0.10 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.baseH + 0.08 * S, -L.housingD * 0.5 - 0.155 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', corePivot, [0, 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(baseGroupMeshes, { name: 'col_tesla_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerGroupMeshes, { name: 'col_tesla_tower', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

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