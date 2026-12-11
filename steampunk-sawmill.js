// Asset: steampunk_sawmill | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Blueprint: #16C 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Features: Spinning circular saw blade, asymmetric copper steam boiler + chimney, rear brass flywheel, optional guard & sliding log carriage

export const meta = {
    id: 'steampunk_sawmill',
    name: 'Steampunk Sawmill',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'prismatic_carriage'],
    sceneTags: ['steampunk', 'sawmill', 'machinery', 'boiler', 'brass', 'industrial', 'saw', 'workshop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_copper', options: ['brass_copper', 'iron_foundry', 'emerald_victorian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeTeeth: { type: 'number', group: 'proportion', default: 16, min: 10, max: 22, step: 2 },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        hasLogCarriage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Brass & Copper Mill',
            values: { colorway: 'brass_copper', accentColor: '', bladeTeeth: 16, hasSafetyGuard: true, hasLogCarriage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Foundry Bench',
            values: { colorway: 'iron_foundry', accentColor: '', bladeTeeth: 10, hasSafetyGuard: false, hasLogCarriage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Victorian Mill',
            values: { colorway: 'emerald_victorian', accentColor: '', bladeTeeth: 22, hasSafetyGuard: true, hasLogCarriage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Furnace Active',
            values: { colorway: 'brass_copper', accentColor: '#FF9E2C', bladeTeeth: 18, hasSafetyGuard: true, hasLogCarriage: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Blade Cutter',
            values: { colorway: 'iron_foundry', accentColor: '#00E5FF', bladeTeeth: 14, hasSafetyGuard: false, hasLogCarriage: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['steampunk_steam_crane', 'steampunk_clockwork_press', 'steampunk_boiler_generator', 'steampunk_brass_conveyor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_copper', 'iron_foundry', 'emerald_victorian'], 'brass_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeTeeth = clampInt(options.bladeTeeth, 10, 22, 16);
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const hasLogCarriage = options.hasLogCarriage !== undefined ? Boolean(options.hasLogCarriage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeTeeth, hasSafetyGuard, hasLogCarriage, nightMode, scale: S });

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
        brass_copper: {
            boiler: '#B8633C',
            brass: '#D4A24C',
            iron: '#3A414A',
            wood: '#9C6B3F',
            bark: '#5A3A22',
            base: '#4A505A',
            blade: '#C4D0DC',
            glow: '#FF9E2C'
        },
        iron_foundry: {
            boiler: '#4F5864',
            brass: '#C99642',
            iron: '#2C313A',
            wood: '#7E5432',
            bark: '#4A311E',
            base: '#3C414A',
            blade: '#DCE4EC',
            glow: '#FF6B2C'
        },
        emerald_victorian: {
            boiler: '#2C5E4F',
            brass: '#DFB054',
            iron: '#343D44',
            wood: '#946239',
            bark: '#543722',
            base: '#464C54',
            blade: '#C8D4E0',
            glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.94 * S,
        baseH: 0.16 * S,
        baseD: 1.12 * S,
        benchX: 0.24 * S,
        benchW: 1.24 * S,
        benchD: 0.84 * S,
        benchTopY: 0.78 * S,
        deckTopY: 0.83 * S,
        bladeX: 0.28 * S,
        bladeY: 0.84 * S,
        bladeZ: 0.10 * S,
        rBlade: 0.34 * S,
        boilerX: -0.58 * S,
        boilerZ: -0.06 * S,
        rBoiler: 0.28 * S,
        boilerBaseY: 0.42 * S,
        boilerTopY: 1.24 * S,
        chimneyX: -0.66 * S,
        chimneyZ: -0.16 * S,
        chimneyTopY: 1.88 * S,
        rFlywheel: 0.27 * S,
        flywheelX: 0.62 * S,
        flywheelY: 0.62 * S,
        flywheelZ: -0.44 * S,
        rGauge: 0.11 * S,
        rLog: 0.092 * S
    });

    const matBase = makeMat('mat_saw_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone' });
    const matWood = makeMat('mat_saw_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matBark = makeMat('mat_saw_bark', 'wood_natural', { color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matIron = makeMat('mat_saw_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matBoiler = makeMat('mat_saw_boiler', 'primary_surface', { color: pal.boiler, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_saw_brass', 'secondary_trim', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrassSpin = makeMat('mat_saw_brass_spin', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matValve = makeMat('mat_saw_valve', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matBlade = makeMat('mat_saw_blade', 'metal_hardware', { color: pal.blade, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matGlass = makeMat('mat_saw_glass', 'glass_clear', { color: '#9FD9F2', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false });
    const matGlow = makeMat('mat_saw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_saw_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6ECD8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A2E24';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            const x0 = w * 0.5 + Math.cos(a) * w * 0.30;
            const y0 = h * 0.5 + Math.sin(a) * w * 0.30;
            const x1 = w * 0.5 + Math.cos(a) * w * 0.38;
            const y1 = h * 0.5 + Math.sin(a) * w * 0.38;
            ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2C241E';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, y0);
            ctx2d.lineTo(x1, y1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2C241E';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.75, w * 0.5);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3A2E24';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });

    const matPlaque = makeCanvasDecal('mat_saw_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A221B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F2D388';
        ctx2d.font = 'bold 34px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AETHER MILL CO.', w * 0.5, h * 0.44, w * 0.82);
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillText('MK-IV STEAM SAW', w * 0.5, h * 0.76, w * 0.78);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_copper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saw_boiler) matByName.mat_saw_boiler.color.set(p.boiler);
        if (matByName.mat_saw_brass) matByName.mat_saw_brass.color.set(p.brass);
        if (matByName.mat_saw_brass_spin) matByName.mat_saw_brass_spin.color.set(p.brass);
        if (matByName.mat_saw_valve) matByName.mat_saw_valve.color.set(p.brass);
        if (matByName.mat_saw_iron) matByName.mat_saw_iron.color.set(p.iron);
        if (matByName.mat_saw_wood) matByName.mat_saw_wood.color.set(p.wood);
        if (matByName.mat_saw_bark) matByName.mat_saw_bark.color.set(p.bark);
        if (matByName.mat_saw_base) matByName.mat_saw_base.color.set(p.base);
        if (matByName.mat_saw_blade) matByName.mat_saw_blade.color.set(p.blade);
        if (matByName.mat_saw_glow) {
            matByName.mat_saw_glow.color.set(g);
            setDayEmissive(matByName.mat_saw_glow, g, 0.35);
            setNightEmissive(matByName.mat_saw_glow, g, 1.65);
        }
        if (matByName.mat_saw_gauge_decal) {
            setDayEmissive(matByName.mat_saw_gauge_decal, g, 0.12);
            setNightEmissive(matByName.mat_saw_gauge_decal, g, 0.95);
        }
    });

    // ---- 1. Foundation Plinth & Corner Bolts ----
    const plinth = markNamedPart(makeMesh('sawmill_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)), matBase));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const boltGeo = makeRoundedBox(0.065 * S, 0.038 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`sawmill_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.014 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 2. Cast-Iron Sawbench Frame & Hardwood Deck Planks ----
    const legH = L.benchTopY - L.baseH + 0.04 * S;
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, legH, 0.11 * S, 0.018 * S, 2, 2.5));
    const footGeo = makeRoundedBox(0.16 * S, 0.042 * S, 0.16 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lx = L.benchX + sx * (L.benchW * 0.44);
            const lz = sz * (L.benchD * 0.42);
            const leg = makeMesh(`sawmill_bench_leg_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matIron);
            leg.position.set(lx, L.baseH + legH * 0.5 - 0.02 * S, lz);
            const foot = makeMesh(`sawmill_bench_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
            foot.position.set(lx, L.baseH + 0.016 * S, lz);
            animGroup.add(leg, foot);
        }
    }
    legGeo.dispose();
    footGeo.dispose();

    const apronFront = markNamedPart(makeMesh('sawmill_bench_apron_f', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, 0.18 * S, 0.08 * S, 0.016 * S, 2, 2.5)), matIron));
    apronFront.position.set(L.benchX, L.benchTopY - 0.09 * S, L.benchD * 0.5 - 0.04 * S);
    const apronBack = makeMesh('sawmill_bench_apron_b', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, 0.18 * S, 0.08 * S, 0.016 * S, 2, 2.5)), matIron);
    apronBack.position.set(L.benchX, L.benchTopY - 0.09 * S, -L.benchD * 0.5 + 0.04 * S);
    animGroup.add(apronFront, apronBack);

    const sideBeamGeo = makeRoundedBox(0.08 * S, 0.16 * S, L.benchD - 0.16 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const beam = makeMesh(`sawmill_side_beam_${sx > 0 ? 'r' : 'l'}`, sideBeamGeo, matIron);
        beam.position.set(L.benchX + sx * (L.benchW * 0.5 - 0.04 * S), L.benchTopY - 0.09 * S, 0);
        animGroup.add(beam);
    }
    sideBeamGeo.dispose();

    const braceF = makeStrutBetween('sawmill_cross_brace_f', [L.benchX - L.benchW * 0.42, L.baseH + 0.12 * S, L.benchD * 0.38], [L.benchX + L.benchW * 0.42, L.benchTopY - 0.16 * S, L.benchD * 0.38], 0.026 * S, matIron, { embed: 0.02 * S, parent: animGroup });
    const braceB = makeStrutBetween('sawmill_cross_brace_b', [L.benchX - L.benchW * 0.42, L.benchTopY - 0.16 * S, -L.benchD * 0.38], [L.benchX + L.benchW * 0.42, L.baseH + 0.12 * S, -L.benchD * 0.38], 0.026 * S, matIron, { embed: 0.02 * S, parent: animGroup });
    braceF.castShadow = true;
    braceB.castShadow = true;

    mountSurfaceDecal('sawmill_nameplate', apronFront, matPlaque, [0.44 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Hardwood deck split cleanly around blade slot (z = 0.03*S .. 0.17*S)
    const plankBack = markNamedPart(makeMesh('sawmill_deck_plank_back', makeRoundedBox(L.benchW + 0.04 * S, 0.052 * S, 0.42 * S, 0.012 * S, 2, 2.5), matWood));
    plankBack.position.set(L.benchX, L.benchTopY + 0.024 * S, -0.19 * S);
    plankBack.rotation.z = (rand() - 0.5) * 0.012;
    const plankFront = makeMesh('sawmill_deck_plank_front', makeRoundedBox(L.benchW + 0.04 * S, 0.052 * S, 0.22 * S, 0.012 * S, 2, 2.5), matWood);
    plankFront.position.set(L.benchX, L.benchTopY + 0.024 * S, 0.29 * S);
    plankFront.rotation.z = (rand() - 0.5) * 0.012;
    animGroup.add(plankBack, plankFront);

    const slotTrimGeo = makeRoundedBox(0.84 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.5);
    const slotTrimB = makeMesh('sawmill_slot_trim_b', slotTrimGeo, matBrass);
    slotTrimB.position.set(L.bladeX, L.deckTopY + 0.006 * S, 0.022 * S);
    const slotTrimF = makeMesh('sawmill_slot_trim_f', slotTrimGeo, matBrass);
    slotTrimF.position.set(L.bladeX, L.deckTopY + 0.006 * S, 0.178 * S);
    animGroup.add(slotTrimB, slotTrimF);
    slotTrimGeo.dispose();

    // ---- 3. Pillow-Block Bearings, Arbor Shaft & Hero Circular Saw Blade (rotor_pivot) ----
    const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.12 * S, 0.024 * S, 2, 2.5));
    const pillowBack = markNamedPart(makeMesh('sawmill_pillow_block_b', bearingGeo, matIron));
    pillowBack.position.set(L.bladeX, L.bladeY - 0.01 * S, -0.12 * S);
    const pillowSub = makeMesh('sawmill_arbor_cradle', makeRoundedBox(0.22 * S, 0.22 * S, 0.22 * S, 0.022 * S, 2, 2.5), matIron);
    pillowSub.position.set(L.bladeX, L.benchTopY - 0.16 * S, -0.14 * S);
    animGroup.add(pillowBack, pillowSub);
    bearingGeo.dispose();

    const arborGeo = makeLatheProfile([
        [0, -0.22 * S], [0.036 * S, -0.22 * S], [0.036 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    arborGeo.rotateX(Math.PI * 0.5);
    const arborShaft = makeMesh('sawmill_arbor_shaft', arborGeo, matIron);
    arborShaft.position.set(L.bladeX, L.bladeY, 0);
    animGroup.add(arborShaft);
    arborGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.bladeX, L.bladeY, L.bladeZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(bladeTeeth, L.rBlade, L.rBlade * 0.83, 0.36),
        0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('sawmill_blade_disc', bladeGeo, matBlade)));
    bladeGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.034 * S], [0.095 * S, -0.034 * S], [0.105 * S, -0.016 * S],
        [0.105 * S, 0.016 * S], [0.095 * S, 0.034 * S], [0, 0.034 * S]
    ], 16);
    collarGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('sawmill_blade_collar', collarGeo, matBrassSpin));
    collarGeo.dispose();

    const arborNutGeo = makeBeveledExtrude(makeCogPoints(6, 0.046 * S, 0.038 * S, 0.5), 0.09 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });
    rotorPivot.add(makeMesh('sawmill_blade_nut', arborNutGeo, matBrassSpin));
    arborNutGeo.dispose();

    // ---- 4. Asymmetric Copper Steam Boiler, Firebox & Victorian Chimney ----
    const boilerPedestal = markNamedPart(makeMesh('sawmill_boiler_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.30 * S, 0.62 * S, 0.03 * S, 2, 2.5)), matIron));
    boilerPedestal.position.set(L.boilerX, L.baseH + 0.13 * S, L.boilerZ);
    animGroup.add(boilerPedestal);

    const fireboxBay = makeMesh('sawmill_firebox_frame', makeRecessedPanel(0.34 * S, 0.20 * S, 0.08 * S, 0.04 * S, 0.05 * S, 0.01 * S, { upAxis: '+z' }), matIron);
    fireboxBay.position.set(L.boilerX, L.baseH + 0.13 * S, L.boilerZ + 0.31 * S);
    const fireboxEmbers = markNamedPart(makeMesh('sawmill_firebox_embers', makeRoundedBox(0.24 * S, 0.11 * S, 0.04 * S, 0.012 * S, 1, 2.4), matGlow, false));
    fireboxEmbers.position.set(L.boilerX, L.baseH + 0.125 * S, L.boilerZ + 0.32 * S);
    animGroup.add(fireboxBay, fireboxEmbers);

    const grateGeo = makeRoundedBox(0.018 * S, 0.12 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    for (let i = -1; i <= 1; i++) {
        const bar = makeMesh(`sawmill_firebox_grate_${i + 2}`, grateGeo, matIron);
        bar.position.set(L.boilerX + i * 0.068 * S, L.baseH + 0.128 * S, L.boilerZ + 0.345 * S);
        animGroup.add(bar);
    }
    grateGeo.dispose();

    const boilerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoiler * 1.03, 0],
        [L.rBoiler * 1.03, 0.05 * S],
        [L.rBoiler, 0.07 * S],
        [L.rBoiler, 0.68 * S],
        [L.rBoiler * 0.96, 0.74 * S],
        [L.rBoiler * 0.76, 0.81 * S],
        [L.rBoiler * 0.36, 0.84 * S],
        [0, 0.85 * S]
    ], 22));
    const boilerDrum = markNamedPart(makeMesh('sawmill_boiler_drum', boilerGeo, matBoiler));
    boilerDrum.position.set(L.boilerX, L.boilerBaseY - 0.02 * S, L.boilerZ);
    animGroup.add(boilerDrum);
    boilerGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rBoiler + 0.008 * S, 0.018 * S, 8, 22);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [idx, by] of [0.58 * S, 0.84 * S, 1.08 * S].entries()) {
        const band = makeMesh(`sawmill_boiler_band_${idx + 1}`, bandGeo, matBrass);
        band.position.set(L.boilerX, by, L.boilerZ);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const chimneyGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.06 * S],
        [0.086 * S, 0.08 * S],
        [0.078 * S, 0.56 * S],
        [0.118 * S, 0.64 * S],
        [0.125 * S, 0.68 * S],
        [0.095 * S, 0.70 * S],
        [0.072 * S, 0.68 * S],
        [0, 0.62 * S]
    ], 16);
    const chimney = markNamedPart(makeMesh('sawmill_chimney_stack', chimneyGeo, matIron));
    chimney.position.set(L.chimneyX, L.boilerTopY - 0.06 * S, L.chimneyZ);
    animGroup.add(chimney);
    chimneyGeo.dispose();

    const chimneyRing = makeMesh('sawmill_chimney_brass_ring', new THREE.TorusGeometry(0.116 * S, 0.016 * S, 8, 16), matBrass);
    chimneyRing.rotation.x = Math.PI * 0.5;
    chimneyRing.position.set(L.chimneyX, L.chimneyTopY - 0.05 * S, L.chimneyZ);
    animGroup.add(chimneyRing);

    const whistleGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.06 * S], [0.044 * S, 0.08 * S],
        [0.044 * S, 0.22 * S], [0.026 * S, 0.26 * S], [0, 0.27 * S]
    ], 12);
    const whistle = makeMesh('sawmill_steam_whistle', whistleGeo, matBrass);
    whistle.position.set(L.boilerX + 0.14 * S, L.boilerTopY - 0.04 * S, L.boilerZ - 0.06 * S);
    animGroup.add(whistle);
    whistleGeo.dispose();

    // Circular Pressure Gauge on Boiler Front (clipCircle: true + shape: 'circle', <= 0.92 * cap)
    const gaugeGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rGauge * 0.92, -0.04 * S], [L.rGauge * 1.06, 0.02 * S],
        [L.rGauge * 1.06, 0.048 * S], [L.rGauge, 0.052 * S], [0, 0.052 * S]
    ], 18);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('sawmill_gauge_housing', gaugeGeo, matBrass));
    gaugeHousing.position.set(L.boilerX, 0.94 * S, L.boilerZ + L.rBoiler + 0.01 * S);
    animGroup.add(gaugeHousing);
    gaugeGeo.dispose();

    mountSurfaceDecal('sawmill_pressure_gauge', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Water Sight-Glass Tube on Boiler Side-Front
    const sightX = L.boilerX + L.rBoiler * 0.78;
    const sightZ = L.boilerZ + L.rBoiler * 0.64;
    const sightCapGeo = makeRoundedBox(0.06 * S, 0.035 * S, 0.06 * S, 0.008 * S, 1, 2.5);
    const sightCapB = makeMesh('sawmill_sight_cap_b', sightCapGeo, matBrass);
    sightCapB.position.set(sightX, 0.64 * S, sightZ);
    const sightCapT = makeMesh('sawmill_sight_cap_t', sightCapGeo, matBrass);
    sightCapT.position.set(sightX, 0.96 * S, sightZ);
    const sightTubeGeo = makeLatheProfile([[0, -0.15 * S], [0.022 * S, -0.15 * S], [0.022 * S, 0.15 * S], [0, 0.15 * S]], 10);
    const sightGlass = makeMesh('sawmill_sight_glass', sightTubeGeo, matGlass, false);
    sightGlass.position.set(sightX, 0.80 * S, sightZ);
    const sightCore = makeMesh('sawmill_sight_level', makeRoundedBox(0.018 * S, 0.16 * S, 0.018 * S, 0.006 * S, 1, 2.4), matGlow, false);
    sightCore.position.set(sightX, 0.74 * S, sightZ);
    animGroup.add(sightCapB, sightCapT, sightGlass, sightCore);
    sightCapGeo.dispose();
    sightTubeGeo.dispose();

    // Top Steam Valve Wheel (valve_pivot, Y-axis)
    const valveX = L.boilerX + 0.08 * S;
    const valveZ = L.boilerZ + 0.09 * S;
    const valveStem = makeStrutBetween('sawmill_valve_stem', [valveX, L.boilerTopY - 0.06 * S, valveZ], [valveX, L.boilerTopY + 0.14 * S, valveZ], 0.022 * S, matBrass, { embed: 0.015 * S, parent: animGroup });
    valveStem.castShadow = true;

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [valveX, L.boilerTopY + 0.14 * S, valveZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const vRimGeo = new THREE.TorusGeometry(0.115 * S, 0.018 * S, 8, 16);
    vRimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(makeMesh('sawmill_valve_rim', vRimGeo, matValve));
    vRimGeo.dispose();
    const vSpokeGeo = makeRoundedBox(0.22 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    const vSp1 = makeMesh('sawmill_valve_spoke_1', vSpokeGeo, matValve);
    const vSp2 = makeMesh('sawmill_valve_spoke_2', vSpokeGeo, matValve);
    vSp2.rotation.y = Math.PI * 0.5;
    valvePivot.add(vSp1, vSp2);
    vSpokeGeo.dispose();

    // ---- 5. Copper Steam Manifold Pipes, Rear Gearbox & Driven Flywheel (gear_pivot) ----
    const gearbox = markNamedPart(makeMesh('sawmill_gearbox_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.28 * S, 0.03 * S, 2, 2.5)), matIron));
    gearbox.position.set(L.benchX + 0.12 * S, 0.54 * S, -0.26 * S);
    animGroup.add(gearbox);

    const mainPipeGeo = makeTaperedTube([
        [L.boilerX + 0.16 * S, 1.06 * S, L.boilerZ - 0.10 * S],
        [L.boilerX + 0.36 * S, 1.08 * S, -0.26 * S],
        [L.benchX - 0.06 * S, 0.96 * S, -0.28 * S],
        [L.benchX + 0.04 * S, 0.66 * S, -0.28 * S]
    ], 0.044 * S, 16, 10);
    const mainPipe = markNamedPart(makeMesh('sawmill_steam_pipe_main', mainPipeGeo, matBoiler));
    animGroup.add(mainPipe);
    mainPipeGeo.dispose();

    const retPipeGeo = makeTaperedTube([
        [L.boilerX + 0.20 * S, 0.52 * S, L.boilerZ - 0.08 * S],
        [L.boilerX + 0.42 * S, 0.44 * S, -0.24 * S],
        [L.benchX - 0.04 * S, 0.44 * S, -0.26 * S]
    ], 0.034 * S, 12, 10);
    const retPipe = makeMesh('sawmill_steam_pipe_return', retPipeGeo, matBrass);
    animGroup.add(retPipe);
    retPipeGeo.dispose();

    const flyShaft = makeStrutBetween('sawmill_flywheel_shaft', [L.flywheelX, L.flywheelY, -0.26 * S], [L.flywheelX, L.flywheelY, L.flywheelZ], 0.036 * S, matIron, { embed: 0.02 * S, parent: animGroup });
    flyShaft.castShadow = true;

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.flywheelX, L.flywheelY, L.flywheelZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gearCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rFlywheel, L.rFlywheel * 0.80, 0.44),
        0.064 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('sawmill_drive_gear', gearCogGeo, matBrassSpin)));
    gearCogGeo.dispose();

    const flyRimGeo = new THREE.TorusGeometry(L.rFlywheel * 0.66, 0.024 * S, 8, 18);
    gearPivot.add(makeMesh('sawmill_flywheel_rim', flyRimGeo, matIron));
    flyRimGeo.dispose();

    const flySpokeGeo = makeRoundedBox(L.rFlywheel * 1.24, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    const fSp1 = makeMesh('sawmill_flywheel_spoke_1', flySpokeGeo, matBrassSpin);
    const fSp2 = makeMesh('sawmill_flywheel_spoke_2', flySpokeGeo, matBrassSpin);
    fSp2.rotation.z = Math.PI * 0.5;
    gearPivot.add(fSp1, fSp2);
    flySpokeGeo.dispose();

    const flyHubGeo = makeLatheProfile([[0, -0.052 * S], [0.072 * S, -0.052 * S], [0.072 * S, 0.052 * S], [0, 0.052 * S]], 12);
    flyHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('sawmill_flywheel_hub', flyHubGeo, matIron));
    flyHubGeo.dispose();

    // ---- 6. Flanged Pipe Ports & Status Lantern Beacon ----
    const portGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.082 * S, 0.036 * S], [0.082 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    const portA = makeMesh('sawmill_pipe_port_a', portGeo, matIron);
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(L.boilerX - L.rBoiler + 0.02 * S, 0.72 * S, L.boilerZ);
    const portB = makeMesh('sawmill_pipe_port_b', portGeo, matIron);
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(L.benchX + L.benchW * 0.5 - 0.02 * S, 0.54 * S, -0.26 * S);
    animGroup.add(portA, portB);
    portGeo.dispose();

    const lanternX = L.benchX + L.benchW * 0.44;
    const lanternZ = -0.30 * S;
    const lanternPost = makeStrutBetween('sawmill_lantern_post', [lanternX, L.deckTopY - 0.02 * S, lanternZ], [lanternX, L.deckTopY + 0.22 * S, lanternZ], 0.02 * S, matIron, { embed: 0.015 * S, parent: animGroup });
    lanternPost.castShadow = true;
    const lanternBase = makeMesh('sawmill_lantern_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.04 * S, 0.045 * S], [0, 0.045 * S]], 10), matBrass);
    lanternBase.position.set(lanternX, L.deckTopY + 0.21 * S, lanternZ);
    const lanternCore = makeMesh('sawmill_lantern_core', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
    lanternCore.position.set(lanternX, L.deckTopY + 0.275 * S, lanternZ);
    const lanternGlobe = makeMesh('sawmill_lantern_globe', new THREE.SphereGeometry(0.054 * S, 12, 10), matGlass, false);
    lanternGlobe.position.set(lanternX, L.deckTopY + 0.275 * S, lanternZ);
    const lanternCap = makeMesh('sawmill_lantern_cap', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.042 * S, 0.035 * S], [0, 0.055 * S]], 10), matBrass);
    lanternCap.position.set(lanternX, L.deckTopY + 0.315 * S, lanternZ);
    animGroup.add(lanternBase, lanternCore, lanternGlobe, lanternCap);

    // ---- 7. Optional Structure: Overhead Brass Safety Blade Guard ----
    if (hasSafetyGuard) {
        const guardR = L.rBlade + 0.048 * S;
        const guardPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = (Math.PI * 0.06) + (i / 10) * (Math.PI * 0.88);
            guardPts.push([L.bladeX + Math.cos(ang) * guardR, L.bladeY + Math.sin(ang) * guardR, L.bladeZ]);
        }
        const guardGeo = makeTaperedTube(guardPts, 0.036 * S, 14, 10, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1] });
        const guardHood = markNamedPart(makeMesh('sawmill_guard_hood', guardGeo, matBrass));
        animGroup.add(guardHood);
        guardGeo.dispose();

        const guardPost = makeStrutBetween(
            'sawmill_guard_stanchion',
            [L.bladeX - L.rBlade - 0.08 * S, L.deckTopY - 0.02 * S, -0.06 * S],
            [L.bladeX - guardR * 0.92, L.bladeY + guardR * 0.38, L.bladeZ],
            0.024 * S, matIron, { embed: 0.02 * S, parent: animGroup }
        );
        guardPost.castShadow = true;
    }

    // ---- 8. Optional Structure: Prismatic Sliding Timber Log Carriage ----
    if (hasLogCarriage) {
        const railGeo = makeRoundedBox(L.benchW - 0.06 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5);
        const railB = makeMesh('sawmill_carriage_rail_b', railGeo, matIron);
        railB.position.set(L.benchX, L.deckTopY + 0.011 * S, 0.225 * S);
        const railF = makeMesh('sawmill_carriage_rail_f', railGeo, matIron);
        railF.position.set(L.benchX, L.deckTopY + 0.011 * S, 0.355 * S);
        animGroup.add(railB, railF);
        railGeo.dispose();

        const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_pivot', animGroup, [L.bladeX - 0.04 * S, L.deckTopY + 0.022 * S, 0.29 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [-0.26 * S, 0.26 * S] }, defaultOpenRatio: 0
        }));

        const sled = markNamedPart(makeMesh('sawmill_carriage_sled', makeRoundedBox(0.68 * S, 0.036 * S, 0.18 * S, 0.008 * S, 1, 2.5), matIron));
        sled.position.set(0, 0.018 * S, 0);
        carriagePivot.add(sled);

        const clampGeo = makeRoundedBox(0.048 * S, 0.11 * S, 0.055 * S, 0.01 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const dog = makeMesh(`sawmill_carriage_clamp_${sx > 0 ? 'r' : 'l'}`, clampGeo, matBrass);
            dog.position.set(sx * 0.27 * S, 0.075 * S, 0.045 * S);
            carriagePivot.add(dog);
        }
        clampGeo.dispose();

        const logGeo = makeLatheProfile([
            [0, -0.34 * S], [L.rLog * 0.96, -0.34 * S], [L.rLog, -0.22 * S],
            [L.rLog * 0.98, 0], [L.rLog * 1.02, 0.22 * S], [L.rLog * 0.95, 0.34 * S], [0, 0.34 * S]
        ], 14);
        logGeo.rotateZ(-Math.PI * 0.5);
        const timberLog = markNamedPart(makeMesh('sawmill_timber_log', logGeo, matBark));
        timberLog.position.set(0, 0.036 * S + L.rLog * 0.92, -0.01 * S);
        carriagePivot.add(timberLog);
        logGeo.dispose();

        const coreEndGeo = makeLatheProfile([[0, -0.008 * S], [L.rLog * 0.80, -0.008 * S], [L.rLog * 0.80, 0.008 * S], [0, 0.008 * S]], 12);
        coreEndGeo.rotateZ(-Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const endCap = makeMesh(`sawmill_log_end_${sx > 0 ? 'r' : 'l'}`, coreEndGeo, matWood);
            endCap.position.set(sx * 0.342 * S, 0.036 * S + L.rLog * 0.92, -0.01 * S);
            carriagePivot.add(endCap);
        }
        coreEndGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [L.boilerX - L.rBoiler - 0.12 * S, 0.72 * S, L.boilerZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.benchX + L.benchW * 0.5 + 0.12 * S, 0.54 * S, -0.26 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('chimney_fx', animGroup, [L.chimneyX, L.chimneyTopY + 0.02 * S, L.chimneyZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, apronFront, apronBack, plankBack, plankFront], { name: 'col_sawmill_bench', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([boilerPedestal, boilerDrum, chimney], { name: 'col_sawmill_boiler', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_sawmill_blade', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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