// Asset: aether_energy_condenser | Pack: steampunk | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'aether_energy_condenser',
    name: 'Aether Energy Condenser',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['aether', 'condenser', 'steampunk', 'reactor', 'machinery', 'brass', 'turbine'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_brass', options: ['aether_brass', 'cobalt_arcane', 'obsidian_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        hasTeslaCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aether Brass Condenser',
            values: { colorway: 'aether_brass', accentColor: '', coilCount: 6, hasValveWheel: true, hasTeslaCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Unit',
            values: { colorway: 'obsidian_copper', accentColor: '', coilCount: 4, hasValveWheel: false, hasTeslaCrown: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 8-Coil Reactor',
            values: { colorway: 'cobalt_arcane', accentColor: '', coilCount: 8, hasValveWheel: true, hasTeslaCrown: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Overdrive Core',
            values: { colorway: 'aether_brass', accentColor: '#00E5FF', coilCount: 6, hasValveWheel: true, hasTeslaCrown: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Arcane Crown Array',
            values: { colorway: 'cobalt_arcane', accentColor: '#FF9E2C', coilCount: 8, hasValveWheel: false, hasTeslaCrown: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['aether_pressure_manifold', 'brass_flux_transformer', 'clockwork_steam_boiler', 'arc_coil_relay_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_brass', 'cobalt_arcane', 'obsidian_copper'], 'aether_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 4, 8, 6);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const hasTeslaCrown = options.hasTeslaCrown !== undefined ? Boolean(options.hasTeslaCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasValveWheel, hasTeslaCrown, nightMode, scale: S });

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
        aether_brass: { housing: '#38414C', brass: '#D4A24C', copper: '#B86B43', base: '#262B33', glow: '#00E5FF' },
        cobalt_arcane: { housing: '#2B3F5C', brass: '#C8B078', copper: '#8FA4B8', base: '#202630', glow: '#FF9E2C' },
        obsidian_copper: { housing: '#2D3038', brass: '#C48A47', copper: '#A85538', base: '#1E2128', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        hasValveWheel,
        hasTeslaCrown,
        baseW: 1.44 * S,
        baseH: 0.18 * S,
        baseD: 1.32 * S,
        stepH: 0.10 * S,
        drumBotY: 0.26 * S,
        drumTopY: 0.78 * S,
        portY: 0.52 * S,
        rDrum: 0.46 * S,
        rGlass: 0.31 * S,
        crownBotY: 1.56 * S,
        crownTopY: 1.88 * S,
        coreY: 1.17 * S,
        rInnerRing: 0.42 * S,
        rOuterRing: 0.56 * S,
        rCage: 0.65 * S,
        topSocketY: (hasTeslaCrown ? 2.38 : 2.04) * S
    });

    const matBase = makeMat('mat_condenser_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_condenser_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_condenser_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotorBrass = makeMat('mat_condenser_rotor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matValveBrass = makeMat('mat_condenser_valve_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_condenser_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRotorCopper = makeMat('mat_condenser_rotor_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_condenser_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
    });
    const matCrystal = makeMat('mat_condenser_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlow = makeMat('mat_condenser_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_condenser_base) matByName.mat_condenser_base.color.set(p.base);
        if (matByName.mat_condenser_housing) matByName.mat_condenser_housing.color.set(p.housing);
        if (matByName.mat_condenser_brass) matByName.mat_condenser_brass.color.set(p.brass);
        if (matByName.mat_condenser_rotor_brass) matByName.mat_condenser_rotor_brass.color.set(p.brass);
        if (matByName.mat_condenser_valve_brass) matByName.mat_condenser_valve_brass.color.set(p.brass);
        if (matByName.mat_condenser_copper) matByName.mat_condenser_copper.color.set(p.copper);
        if (matByName.mat_condenser_rotor_copper) matByName.mat_condenser_rotor_copper.color.set(p.copper);
        if (matByName.mat_condenser_crystal) {
            matByName.mat_condenser_crystal.color.set(g);
            setDayEmissive(matByName.mat_condenser_crystal, g, 0.38);
            setNightEmissive(matByName.mat_condenser_crystal, g, 1.55);
        }
        if (matByName.mat_condenser_beacon) {
            matByName.mat_condenser_beacon.color.set(g);
            setDayEmissive(matByName.mat_condenser_beacon, g, 0.28);
            setNightEmissive(matByName.mat_condenser_beacon, g, 1.45);
        }
    });

    // ---- 1. Heavy Plinth Base & Stepped Manifold Collar ----
    const basePlinth = markNamedPart(makeMesh(
        'condenser_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, roleProfile.smoothness)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const stepPlinth = markNamedPart(makeMesh(
        'condenser_base_step',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.18 * S, L.stepH, L.baseD - 0.18 * S, 0.028 * S, 2, roleProfile.smoothness)),
        matHousing
    ));
    stepPlinth.position.set(0, L.baseH + L.stepH * 0.5 - 0.012 * S, 0);
    animGroup.add(stepPlinth);

    const boltGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    const padGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.16 * S, 0.010 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bolt = makeMesh(`condenser_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.016 * S, sz * (L.baseD * 0.41));
            const pad = makeMesh(`condenser_foot_pad_${tag}`, padGeo, matHousing);
            pad.position.set(sx * (L.baseW * 0.43), L.baseH * 0.16, sz * (L.baseD * 0.41));
            animGroup.add(bolt, pad);
        }
    }
    boltGeo.dispose();
    padGeo.dispose();

    // ---- 2. Lower Collector Manifold Drum & Dual Pipe Flanges ----
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.drumBotY - 0.015 * S],
        [L.rDrum * 1.04, L.drumBotY - 0.015 * S],
        [L.rDrum * 1.06, L.drumBotY + 0.05 * S],
        [L.rDrum, L.drumBotY + 0.09 * S],
        [L.rDrum * 0.96, L.drumTopY - 0.08 * S],
        [L.rDrum * 1.05, L.drumTopY - 0.04 * S],
        [L.rDrum * 1.05, L.drumTopY],
        [0, L.drumTopY]
    ], 18));
    const lowerDrum = markNamedPart(makeMesh('condenser_lower_manifold', drumGeo, matHousing));
    animGroup.add(lowerDrum);

    const drumBandGeo = makeLatheProfile([
        [L.rDrum * 0.95, L.portY - 0.045 * S],
        [L.rDrum * 1.04, L.portY - 0.040 * S],
        [L.rDrum * 1.04, L.portY + 0.040 * S],
        [L.rDrum * 0.95, L.portY + 0.045 * S]
    ], 18);
    animGroup.add(makeMesh('condenser_manifold_band', drumBandGeo, matBrass));

    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.042 * S],
        [0.105 * S, 0.046 * S],
        [0.105 * S, 0.165 * S],
        [0.155 * S, 0.165 * S],
        [0.155 * S, 0.205 * S],
        [0.082 * S, 0.205 * S],
        [0.082 * S, 0.160 * S],
        [0, 0.160 * S]
    ], 14));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`condenser_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matCopper));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rDrum - 0.03 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 3. Front Analog Pressure Gauge Pod & Rear Cooling Louver / Plaque ----
    const dialPodGeo = makeLatheProfile([
        [0, 0],
        [0.135 * S, 0],
        [0.135 * S, 0.095 * S],
        [0.125 * S, 0.115 * S],
        [0, 0.115 * S]
    ], 16);
    dialPodGeo.rotateX(Math.PI * 0.5);
    const dialPod = markNamedPart(makeMesh('condenser_gauge_pod', dialPodGeo, matBrass));
    dialPod.position.set(0.18 * S, L.portY + 0.04 * S, L.rDrum - 0.06 * S);
    animGroup.add(dialPod);

    const matGauge = makeCanvasDecal('mat_condenser_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8D5A8';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = i >= 7 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#E8D5A8';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AETHER', w * 0.5, h * 0.79, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('condenser_pressure_dial', dialPod, matGauge, [0.21 * S, 0.21 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBox = markNamedPart(makeMesh(
        'condenser_rear_junction',
        makeRecessedPanel(0.38 * S, 0.36 * S, 0.14 * S, 0.04 * S, 0.03 * S, 0.012 * S, { face: '-z' }),
        matHousing
    ));
    rearBox.position.set(0, L.portY + 0.01 * S, -(L.rDrum - 0.01 * S));
    animGroup.add(rearBox);

    const matPlaque = makeCanvasDecal('mat_condenser_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(28, 32, w - 56, 44);
        ctx2d.fillStyle = '#141923';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH AETHER FLUX', w * 0.5, 64, w - 72);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('UNIT MK-IV', w * 0.5, 134, w - 64);
        ctx2d.fillText('940 kPa MAX', w * 0.5, 178, w - 64);
    }, { width: 256, height: 224 });
    mountSurfaceDecal('condenser_rear_plaque', rearBox, matPlaque, [0.26 * S, 0.22 * S], {
        face: '-z', surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.025 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(0.032 * S, 0.24 * S, 0.08 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`condenser_rear_fin_${i + 1}`, finGeo, matCopper);
        fin.position.set((-0.12 + i * 0.08) * S, L.baseH + L.stepH + 0.14 * S, -(L.rDrum + 0.06 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- 4. Hero Asymmetry: Auxiliary Side Capacitor Tank & Copper Siphon (Outside Sweep Envelope) ----
    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.155 * S, 0.04 * S],
        [0.155 * S, 0.42 * S],
        [0.135 * S, 0.48 * S],
        [0.065 * S, 0.51 * S],
        [0, 0.51 * S]
    ], 14));
    const auxTank = markNamedPart(makeMesh('condenser_aux_capacitor', tankGeo, matCopper));
    auxTank.position.set(-0.54 * S, L.baseH - 0.01 * S, -0.44 * S);
    animGroup.add(auxTank);

    const tankBandGeo = makeLatheProfile([
        [0.150 * S, 0.14 * S],
        [0.168 * S, 0.14 * S],
        [0.168 * S, 0.18 * S],
        [0.150 * S, 0.18 * S]
    ], 14);
    const tankBand1 = makeMesh('condenser_aux_band_lo', tankBandGeo, matBrass);
    tankBand1.position.copy(auxTank.position);
    const tankBand2 = makeMesh('condenser_aux_band_hi', tankBandGeo, matBrass);
    tankBand2.position.set(auxTank.position.x, auxTank.position.y + 0.18 * S, auxTank.position.z);
    animGroup.add(tankBand1, tankBand2);
    tankBandGeo.dispose();

    const siphonGeo = makeTaperedTube([
        [-0.54 * S, L.baseH + 0.48 * S, -0.44 * S],
        [-0.54 * S, L.baseH + 0.58 * S, -0.40 * S],
        [-0.44 * S, L.baseH + 0.56 * S, -0.26 * S],
        [-0.32 * S, L.portY + 0.10 * S, -0.18 * S]
    ], 0.036 * S, 12, 8);
    animGroup.add(makeMesh('condenser_aux_siphon', siphonGeo, matCopper));

    // ---- 5. Central Glass Chamber & Articulated Energy Core (core_pivot) ----
    const emitterGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.16 * S, 0.06 * S],
        [0.11 * S, 0.09 * S],
        [0, 0.09 * S]
    ], 14);
    const botEmitter = makeMesh('condenser_emitter_bot', emitterGeo, matBrass);
    botEmitter.position.set(0, L.drumTopY - 0.01 * S, 0);
    const topEmitter = makeMesh('condenser_emitter_top', emitterGeo, matBrass);
    topEmitter.rotation.x = Math.PI;
    topEmitter.position.set(0, L.crownBotY + 0.01 * S, 0);
    animGroup.add(botEmitter, topEmitter);
    emitterGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.8 }
    }));
    const crystalRaw = makeLatheProfile([
        [0, -0.26 * S],
        [0.115 * S, -0.08 * S],
        [0.145 * S, 0.02 * S],
        [0.105 * S, 0.12 * S],
        [0, 0.27 * S]
    ], 7);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRaw));
    const coreCrystal = markNamedPart(makeMesh('condenser_aether_crystal', crystalGeo, matCrystal, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const coreRingGeo = new THREE.TorusGeometry(0.175 * S, 0.014 * S, 8, 18);
    coreRingGeo.rotateX(Math.PI * 0.5);
    const coreRing = makeMesh('condenser_core_band', coreRingGeo, matRotorBrass, false);
    coreRing.userData.allowFloat = true;
    corePivot.add(coreRing);

    const glassH = L.crownBotY - L.drumTopY + 0.04 * S;
    const glassGeo = makeLatheProfile([
        [0, -glassH * 0.5],
        [L.rGlass, -glassH * 0.5],
        [L.rGlass, glassH * 0.5],
        [0, glassH * 0.5]
    ], 20);
    const glassChamber = markNamedPart(makeMesh('condenser_glass_chamber', glassGeo, matGlass, false));
    glassChamber.position.set(0, L.coreY, 0);
    animGroup.add(glassChamber);

    // ---- 6. Inner Counter-Rotating Inductive Coil Ring (ring_inner_pivot) ----
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.026 * S, 10, 24);
    innerRingGeo.rotateX(Math.PI * 0.5);
    ringInnerPivot.add(markNamedPart(makeMesh('condenser_inner_ring', innerRingGeo, matRotorBrass)));

    const innerCollarGeo = makeLatheProfile([
        [L.rGlass + 0.015 * S, -0.025 * S],
        [L.rGlass + 0.055 * S, -0.025 * S],
        [L.rGlass + 0.055 * S, 0.025 * S],
        [L.rGlass + 0.015 * S, 0.025 * S]
    ], 16);
    const innerCollarBot = makeMesh('condenser_inner_bearing_bot', innerCollarGeo, matRotorCopper);
    innerCollarBot.position.set(0, L.drumTopY - L.coreY + 0.025 * S, 0);
    const innerCollarTop = makeMesh('condenser_inner_bearing_top', innerCollarGeo, matRotorCopper);
    innerCollarTop.position.set(0, L.crownBotY - L.coreY - 0.025 * S, 0);
    ringInnerPivot.add(innerCollarBot, innerCollarTop);
    innerCollarGeo.dispose();

    const coilBodyGeo = makeLatheProfile([
        [0, -0.07 * S],
        [0.036 * S, -0.07 * S],
        [0.044 * S, -0.04 * S],
        [0.044 * S, 0.04 * S],
        [0.036 * S, 0.07 * S],
        [0, 0.07 * S]
    ], 10);
    const coilTipGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    for (let i = 0; i < L.coilCount; i++) {
        const ang = (i / L.coilCount) * Math.PI * 2;
        const cx = Math.cos(ang) * L.rInnerRing;
        const cz = Math.sin(ang) * L.rInnerRing;
        const coil = makeMesh(`condenser_inductor_coil_${i + 1}`, coilBodyGeo, matRotorCopper);
        coil.position.set(cx, 0, cz);
        const tip = makeMesh(`condenser_coil_tip_${i + 1}`, coilTipGeo, matGlow, false);
        tip.position.set(cx, 0.078 * S, cz);
        ringInnerPivot.add(coil, tip);
        if (i % 2 === 0) {
            const rBear = L.rGlass + 0.035 * S;
            makeStrutBetween(
                `condenser_inner_spoke_lo_${i + 1}`,
                [Math.cos(ang) * rBear, L.drumTopY - L.coreY + 0.025 * S, Math.sin(ang) * rBear],
                [cx, 0, cz],
                0.018 * S,
                matRotorBrass,
                { embed: 0.018 * S, radialSeg: 8, parent: ringInnerPivot }
            );
            makeStrutBetween(
                `condenser_inner_spoke_hi_${i + 1}`,
                [Math.cos(ang) * rBear, L.crownBotY - L.coreY - 0.025 * S, Math.sin(ang) * rBear],
                [cx, 0, cz],
                0.018 * S,
                matRotorBrass,
                { embed: 0.018 * S, radialSeg: 8, parent: ringInnerPivot }
            );
        }
    }
    coilBodyGeo.dispose();
    coilTipGeo.dispose();

    // ---- 7. Outer Counter-Rotating Geared Gimbal Ring (ring_outer_pivot) ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const holePts = [];
    const holeSegs = 24;
    for (let i = 0; i < holeSegs; i++) {
        const a = (i / holeSegs) * Math.PI * 2;
        holePts.push([Math.cos(a) * (L.rOuterRing * 0.80), Math.sin(a) * (L.rOuterRing * 0.80)]);
    }
    const outerGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rOuterRing, L.rOuterRing * 0.91, 0.44),
        0.056 * S,
        0.008 * S,
        { axis: 'y', bevelSegments: 1, holes: [holePts] }
    ));
    ringOuterPivot.add(markNamedPart(makeMesh('condenser_outer_gear_ring', outerGearGeo, matRotorBrass)));

    const outerTrackGeo = makeLatheProfile([
        [L.rDrum * 0.82, -0.022 * S],
        [L.rDrum * 0.94, -0.022 * S],
        [L.rDrum * 0.94, 0.022 * S],
        [L.rDrum * 0.82, 0.022 * S]
    ], 18);
    const outerTrack = makeMesh('condenser_outer_bearing', outerTrackGeo, matRotorCopper);
    outerTrack.position.set(0, L.drumTopY - L.coreY + 0.022 * S, 0);
    ringOuterPivot.add(outerTrack);

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const rBase = L.rDrum * 0.88;
        const rMid = L.rOuterRing * 0.86;
        makeStrutBetween(
            `condenser_outer_strut_${i + 1}`,
            [Math.cos(ang) * rBase, L.drumTopY - L.coreY + 0.022 * S, Math.sin(ang) * rBase],
            [Math.cos(ang) * rMid, 0, Math.sin(ang) * rMid],
            0.022 * S,
            matRotorBrass,
            { embed: 0.020 * S, radialSeg: 8, parent: ringOuterPivot }
        );
    }

    // ---- 8. Four Exterior C-Frame Brass Structural Arches (Clear of Outer Ring Sweep) ----
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const ribGeo = makeTaperedTube([
            [c * (L.rDrum * 1.18), L.baseH + L.stepH - 0.02 * S, s * (L.rDrum * 1.18)],
            [c * (L.rCage), L.drumTopY + 0.06 * S, s * (L.rCage)],
            [c * (L.rCage + 0.02 * S), L.coreY, s * (L.rCage + 0.02 * S)],
            [c * (L.rCage - 0.02 * S), L.crownBotY - 0.04 * S, s * (L.rCage - 0.02 * S)],
            [c * (L.rDrum * 0.80), L.crownBotY + 0.14 * S, s * (L.rDrum * 0.80)]
        ], [0.046 * S, 0.036 * S, 0.032 * S, 0.036 * S, 0.042 * S], 14, 8);
        animGroup.add(makeMesh(`condenser_cage_arch_${i + 1}`, ribGeo, matBrass));
    }

    // ---- 9. Upper Collector Crown, Top Rotary Turbine & Optional Tesla Spire ----
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.crownBotY],
        [L.rDrum * 0.96, L.crownBotY],
        [L.rDrum * 0.98, L.crownBotY + 0.06 * S],
        [L.rDrum * 0.84, L.crownBotY + 0.18 * S],
        [L.rDrum * 0.62, L.crownTopY - 0.04 * S],
        [L.rDrum * 0.56, L.crownTopY],
        [0, L.crownTopY]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('condenser_upper_crown', crownGeo, matHousing)));

    const beaconBase = makeMesh(
        'condenser_beacon_base',
        makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.035 * S], [0.046 * S, 0.055 * S], [0, 0.055 * S]], 10),
        matBrass
    );
    beaconBase.position.set(-0.28 * S, L.drumTopY - 0.01 * S, 0.28 * S);
    const beaconDome = makeMesh('condenser_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.28 * S, L.drumTopY + 0.052 * S, 0.28 * S);
    animGroup.add(beaconBase, beaconDome);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crownTopY + 0.06 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.08 * S],
        [0.09 * S, -0.08 * S],
        [0.105 * S, 0.0],
        [0.085 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('condenser_top_rotor_hub', rotorHubGeo, matRotorBrass)));

    const bladeGeo = makeRoundedBox(0.24 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const ang = (b / 4) * Math.PI * 2;
        const blade = makeMesh(`condenser_turbine_blade_${b + 1}`, bladeGeo, matRotorCopper);
        blade.position.set(Math.cos(ang) * 0.16 * S, 0, Math.sin(ang) * 0.16 * S);
        blade.rotation.y = -ang;
        blade.rotation.x = 0.28;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    if (L.hasTeslaCrown) {
        const spireGeo = makeLatheProfile([
            [0, L.crownTopY + 0.10 * S],
            [0.075 * S, L.crownTopY + 0.10 * S],
            [0.048 * S, L.crownTopY + 0.22 * S],
            [0.082 * S, L.crownTopY + 0.26 * S],
            [0.042 * S, L.crownTopY + 0.30 * S],
            [0.076 * S, L.crownTopY + 0.34 * S],
            [0.036 * S, L.crownTopY + 0.38 * S],
            [0.068 * S, L.crownTopY + 0.44 * S],
            [0, L.crownTopY + 0.50 * S]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('condenser_tesla_spire', spireGeo, matBrass)));

        const crownTorusGeo = new THREE.TorusGeometry(0.18 * S, 0.026 * S, 10, 20);
        crownTorusGeo.rotateX(Math.PI * 0.5);
        const crownTorus = makeMesh('condenser_tesla_toroid', crownTorusGeo, matCopper);
        crownTorus.position.set(0, L.crownTopY + 0.36 * S, 0);
        animGroup.add(crownTorus);

        const prongTipGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
        for (let p = 0; p < 3; p++) {
            const ang = (p / 3) * Math.PI * 2;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            makeStrutBetween(
                `condenser_arc_prong_${p + 1}`,
                [c * 0.24 * S, L.crownTopY - 0.04 * S, s * 0.24 * S],
                [c * 0.18 * S, L.crownTopY + 0.36 * S, s * 0.18 * S],
                0.018 * S,
                matBrass,
                { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
            );
            const pTip = makeMesh(`condenser_prong_node_${p + 1}`, prongTipGeo, matGlow, false);
            pTip.position.set(c * 0.18 * S, L.crownTopY + 0.39 * S, s * 0.18 * S);
            animGroup.add(pTip);
        }
        prongTipGeo.dispose();
    }

    // ---- 10. Optional Front Manual Regulator Valve Wheel (gear_pivot) ----
    if (L.hasValveWheel) {
        const stemGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.14 * S], [0, 0.14 * S]], 10);
        stemGeo.rotateX(Math.PI * 0.5);
        const valveStem = makeMesh('condenser_valve_stem', stemGeo, matHousing);
        valveStem.position.set(-0.18 * S, L.portY - 0.02 * S, L.rDrum - 0.05 * S);
        animGroup.add(valveStem);

        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-0.18 * S, L.portY - 0.02 * S, L.rDrum + 0.08 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const valveRimGeo = new THREE.TorusGeometry(0.135 * S, 0.020 * S, 8, 18);
        gearPivot.add(markNamedPart(makeMesh('condenser_valve_rim', valveRimGeo, matValveBrass)));
        const spokeGeo = makeRoundedBox(0.25 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('condenser_valve_spoke_1', spokeGeo, matHousing);
        const sp2 = makeMesh('condenser_valve_spoke_2', spokeGeo, matHousing);
        sp2.rotation.z = Math.PI * 0.5;
        gearPivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rDrum + 0.175 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rDrum + 0.175 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', animGroup, [0, L.topSocketY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePlinth, stepPlinth, lowerDrum, auxTank], {
        name: 'col_condenser_base', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider([glassChamber, ringOuterPivot], {
        name: 'col_condenser_core', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism'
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