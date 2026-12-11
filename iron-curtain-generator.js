// Asset: iron_curtain_generator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Heavy industrial Iron Curtain field generator with counter-rotating induction rings, twin arc pylons, and pulsing crimson core.

export const meta = {
    id: 'iron_curtain_generator',
    name: 'Iron Curtain Generator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['generator', 'iron_curtain', 'superweapon', 'reactor', 'machinery', 'industrial', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_iron', options: ['crimson_iron', 'hazard_steel', 'cobalt_tesla'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilNodes: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasShieldBaffles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Iron Curtain', values: { colorway: 'crimson_iron', accentColor: '', coilNodes: 6, hasShieldBaffles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Coil Field Unit', values: { colorway: 'hazard_steel', accentColor: '', coilNodes: 4, hasShieldBaffles: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Coil Overdrive', values: { colorway: 'cobalt_tesla', accentColor: '', coilNodes: 8, hasShieldBaffles: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Surge', values: { colorway: 'crimson_iron', accentColor: '#FF3B6B', coilNodes: 6, hasShieldBaffles: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Exposed Frame 8-Coil', values: { colorway: 'hazard_steel', accentColor: '#FF9E2C', coilNodes: 8, hasShieldBaffles: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tesla_arc_coil_tower', 'heavy_capacitor_bank', 'armored_power_conduit', 'hazard_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_iron', 'hazard_steel', 'cobalt_tesla'], 'crimson_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilNodes = clampInt(options.coilNodes, 4, 8, 6);
    const hasShieldBaffles = options.hasShieldBaffles !== undefined ? Boolean(options.hasShieldBaffles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilNodes, hasShieldBaffles, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_iron: { armor: '#3A414A', trim: '#8F2D36', hardware: '#D4A24C', base: '#2B3038', rubber: '#1F232A', glow: '#FF3B6B' },
        hazard_steel: { armor: '#4A5260', trim: '#C88D2A', hardware: '#B8C4D0', base: '#252A32', rubber: '#1D2128', glow: '#FF9E2C' },
        cobalt_tesla: { armor: '#2E3A4A', trim: '#2F6FD6', hardware: '#DCE4EC', base: '#222830', rubber: '#1A2028', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.92 * S,
        baseH: 0.22 * S,
        baseD: 1.76 * S,
        deckW: 1.58 * S,
        deckH: 0.14 * S,
        deckD: 1.44 * S,
        deckTopY: 0.36 * S,
        coreY: 1.18 * S,
        crownY: 1.72 * S,
        rCore: 0.24 * S,
        rGlass: 0.30 * S,
        rRingOuter: 0.46 * S,
        rCrown: 0.32 * S,
        pylonX: 0.72 * S,
        portY: 0.66 * S,
        portZ: -0.42 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_ic_concrete', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.03
    });
    const matRubber = makeMat('mat_ic_insulator', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_ic_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_ic_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.36, hdrMetalness: 0.68
    });
    const matHardware = makeMat('mat_ic_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotorMetal = makeMat('mat_ic_rotor_metal', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotorDark = makeMat('mat_ic_rotor_dark', 'metal_hardware', {
        color: pal.armor, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_ic_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.32,
        side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_ic_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ic_concrete) matByName.mat_ic_concrete.color.set(p.base);
        if (matByName.mat_ic_armor) matByName.mat_ic_armor.color.set(p.armor);
        if (matByName.mat_ic_trim) matByName.mat_ic_trim.color.set(p.trim);
        if (matByName.mat_ic_hardware) matByName.mat_ic_hardware.color.set(p.hardware);
        if (matByName.mat_ic_rotor_metal) matByName.mat_ic_rotor_metal.color.set(p.hardware);
        if (matByName.mat_ic_rotor_dark) matByName.mat_ic_rotor_dark.color.set(p.armor);
        if (matByName.mat_ic_emissive) {
            matByName.mat_ic_emissive.color.set(g);
            setDayEmissive(matByName.mat_ic_emissive, g, 0.42);
            setNightEmissive(matByName.mat_ic_emissive, g, 1.65);
        }
    });

    // 1. Primary Plinth & Stepped Armored Deck
    const plinth = markNamedPart(makeMesh('ic_concrete_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, L.smooth)), matBase));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh('ic_armored_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, L.smooth)), matArmor));
    deck.position.set(0, L.baseH + L.deckH * 0.5, 0);
    animGroup.add(deck);

    const frontStep = makeMesh('ic_front_step', makeRoundedBox(0.76 * S, 0.12 * S, 0.24 * S, 0.02 * S, 2, 2.5), matTrim);
    frontStep.position.set(0, 0.06 * S, L.baseD * 0.5 + 0.06 * S);
    animGroup.add(frontStep);

    const clampGeo = makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.035 * S], [0.028 * S, 0.045 * S], [0, 0.045 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cornerClamp = makeMesh(`ic_corner_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matTrim);
            cornerClamp.position.set(sx * (L.baseW * 0.43), L.baseH + 0.05 * S, sz * (L.baseD * 0.42));
            animGroup.add(cornerClamp);
            const bolt = makeMesh(`ic_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.115 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    // 2. Central Induction Pedestal & Reactor Cradle
    const pedestalGeo = makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.44 * S, 0.08 * S],
        [0.36 * S, 0.14 * S],
        [0.33 * S, 0.42 * S],
        [0.39 * S, 0.48 * S],
        [0.39 * S, 0.56 * S],
        [0.24 * S, 0.62 * S],
        [0, 0.62 * S]
    ], 16);
    const pedestal = markNamedPart(makeMesh('ic_reactor_pedestal', bakeConvexEdgeHighlight(pedestalGeo), matArmor));
    pedestal.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.41 * S, 0],
        [0.41 * S, 0.06 * S],
        [0.35 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 16);
    const lowerCollar = makeMesh('ic_pedestal_collar', collarGeo, matHardware);
    lowerCollar.position.set(0, L.deckTopY + 0.44 * S, 0);
    animGroup.add(lowerCollar);
    collarGeo.dispose();

    // 3. Pulsing Energy Core Pivot & Containment Sphere
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.9 }
    }));

    const coreGeo = makeLatheProfile([
        [0, -L.rCore * 1.15],
        [L.rCore * 0.52, -L.rCore * 0.85],
        [L.rCore * 0.95, -L.rCore * 0.28],
        [L.rCore * 1.0, 0],
        [L.rCore * 0.95, L.rCore * 0.28],
        [L.rCore * 0.52, L.rCore * 0.85],
        [0, L.rCore * 1.15]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('ic_plasma_core', coreGeo, matGlow, false)));
    coreGeo.dispose();

    const glassDome = markNamedPart(makeMesh('ic_containment_glass', new THREE.SphereGeometry(L.rGlass, 16, 12), matGlass, false));
    glassDome.position.set(0, L.coreY, 0);
    animGroup.add(glassDome);

    const capGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.05 * S], [0.16 * S, 0.09 * S], [0, 0.09 * S]
    ], 14);
    const coreCapTop = makeMesh('ic_core_cap_top', capGeo, matArmor);
    coreCapTop.position.set(0, L.coreY + L.rGlass - 0.03 * S, 0);
    animGroup.add(coreCapTop);
    capGeo.dispose();

    const centerSpindle = makeStrutBetween('ic_core_spindle', [0, L.coreY + L.rGlass, 0], [0, L.crownY + 0.12 * S, 0], [0.065 * S, 0.055 * S], matHardware, { embed: 0.03 * S, radialSeg: 10, parent: animGroup });
    markNamedPart(centerSpindle);

    // 4. Outer Rotating Induction Ring (ring_outer_pivot, Y-axis spin, radial_y AO)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerTorusGeo = new THREE.TorusGeometry(L.rRingOuter, 0.048 * S, 10, 28);
    outerTorusGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('ic_induction_ring', outerTorusGeo, matRotorMetal)));
    outerTorusGeo.dispose();

    const innerBandGeo = new THREE.TorusGeometry(L.rRingOuter - 0.045 * S, 0.026 * S, 8, 24);
    innerBandGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(makeMesh('ic_induction_inner_band', innerBandGeo, matRotorDark));
    innerBandGeo.dispose();

    const nodeGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.5);
    const tipGeo = new THREE.SphereGeometry(0.032 * S, 8, 6);
    for (let i = 0; i < coilNodes; i++) {
        const ang = (i / coilNodes) * Math.PI * 2;
        const cx = Math.cos(ang) * L.rRingOuter;
        const cz = Math.sin(ang) * L.rRingOuter;
        const coilBox = makeMesh(`ic_ring_coil_${i + 1}`, nodeGeo, matRotorDark);
        coilBox.position.set(cx, 0, cz);
        coilBox.rotation.y = -ang;
        ringOuterPivot.add(coilBox);

        const tip = makeMesh(`ic_ring_tip_${i + 1}`, tipGeo, matGlow, false);
        tip.position.set(Math.cos(ang) * (L.rRingOuter - 0.075 * S), 0, Math.sin(ang) * (L.rRingOuter - 0.075 * S));
        ringOuterPivot.add(tip);
    }
    nodeGeo.dispose();
    tipGeo.dispose();

    // 5. Upper Counter-Rotating Field Stabilizer Crown (rotor_pivot, Y-axis spin, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crownY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crownHubGeo = makeLatheProfile([
        [0, -0.09 * S], [0.14 * S, -0.09 * S], [0.16 * S, 0], [0.12 * S, 0.12 * S], [0.045 * S, 0.24 * S], [0, 0.26 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('ic_crown_hub', crownHubGeo, matRotorDark)));
    crownHubGeo.dispose();

    const crownRingGeo = new THREE.TorusGeometry(L.rCrown, 0.026 * S, 8, 22);
    crownRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('ic_crown_ring', crownRingGeo, matRotorMetal));
    crownRingGeo.dispose();

    const vaneGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.075 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < coilNodes; i++) {
        const ang = (i / coilNodes) * Math.PI * 2;
        const vane = makeMesh(`ic_crown_vane_${i + 1}`, vaneGeo, matRotorMetal);
        vane.position.set(Math.cos(ang) * (L.rCrown * 0.62), 0, Math.sin(ang) * (L.rCrown * 0.62));
        vane.rotation.set(0.26, -ang, 0);
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    const crownBeacon = makeMesh('ic_crown_finial_glow', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    crownBeacon.position.set(0, 0.28 * S, 0);
    rotorPivot.add(crownBeacon);

    // 6. Twin Armored Arc Pylons (Strictly outside 360-deg rotor sweep)
    const insulatorGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S], [0.10 * S, 0.06 * S],
        [0.14 * S, 0.08 * S], [0.14 * S, 0.12 * S], [0.10 * S, 0.14 * S],
        [0.14 * S, 0.16 * S], [0.14 * S, 0.20 * S], [0, 0.20 * S]
    ], 14);
    const emitterCapGeo = makeRoundedBox(0.20 * S, 0.16 * S, 0.24 * S, 0.03 * S, 2, 2.5);
    const buttressGeo = makeRoundedBox(0.26 * S, 0.64 * S, 0.36 * S, 0.035 * S, 2, L.smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`ic_pylon_buttress_${tag}`, bakeConvexEdgeHighlight(buttressGeo), matArmor));
        buttress.position.set(sgn * L.pylonX, L.deckTopY + 0.30 * S, 0);
        animGroup.add(buttress);

        const trimBand = makeMesh(`ic_pylon_trim_${tag}`, makeRoundedBox(0.28 * S, 0.12 * S, 0.38 * S, 0.02 * S, 1, 2.5), matTrim);
        trimBand.position.set(sgn * L.pylonX, L.deckTopY + 0.44 * S, 0);
        animGroup.add(trimBand);

        const insulator = makeMesh(`ic_pylon_insulator_${tag}`, insulatorGeo, matRubber);
        insulator.position.set(sgn * L.pylonX, L.deckTopY + 0.60 * S, 0);
        animGroup.add(insulator);

        const upperStrut = makeStrutBetween(
            `ic_pylon_arm_${tag}`,
            [sgn * L.pylonX, L.deckTopY + 0.78 * S, 0],
            [sgn * 0.56 * S, L.coreY + 0.34 * S, 0],
            [0.085 * S, 0.068 * S],
            matArmor,
            { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
        );
        markNamedPart(upperStrut);

        const cowl = makeMesh(`ic_pylon_emitter_${tag}`, emitterCapGeo, matHardware);
        cowl.position.set(sgn * 0.54 * S, L.coreY + 0.34 * S, 0);
        cowl.rotation.z = sgn * 0.35;
        animGroup.add(cowl);

        const arcTip = makeMesh(`ic_pylon_arc_tip_${tag}`, new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
        arcTip.position.set(sgn * 0.44 * S, L.coreY + 0.28 * S, 0);
        animGroup.add(arcTip);
    }
    insulatorGeo.dispose();
    emitterCapGeo.dispose();
    buttressGeo.dispose();

    // 7. Front Recessed Control Console & Telemetry Decals
    const consoleBody = markNamedPart(makeMesh('ic_control_console', makeRecessedPanel(0.56 * S, 0.42 * S, 0.28 * S, 0.045 * S, 0.05 * S, 0.015 * S, { upAxis: '+z' }), matArmor));
    consoleBody.position.set(0, L.deckTopY + 0.20 * S, 0.58 * S);
    animGroup.add(consoleBody);

    const matScreen = makeCanvasDecal('mat_ic_screen_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('IRON CURTAIN', w * 0.5, h * 0.34, w - 64);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let x = 48; x <= w - 48; x += 24) {
            const y = h * 0.66 + Math.sin(x * 0.045) * 44;
            if (x === 48) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('FIELD: 98.4% LOCK', w * 0.5, h * 0.88, w - 64);
    }, {
        width: 512, height: 320, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('ic_console_screen', consoleBody, matScreen, [0.44 * S, 0.28 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.046 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 8. Rear High-Voltage Manifold, Cooling Radiator & Pipe Ports (Back-3/4 Polish)
    const rearHousing = markNamedPart(makeMesh('ic_rear_manifold', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.54 * S, 0.34 * S, 0.03 * S, 2, L.smooth)), matArmor));
    rearHousing.position.set(0, L.deckTopY + 0.26 * S, L.portZ);
    animGroup.add(rearHousing);

    const finGeo = makeRoundedBox(0.92 * S, 0.034 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`ic_rear_cooling_fin_${f + 1}`, finGeo, matHardware);
        fin.position.set(0, L.deckTopY + 0.12 * S + f * 0.105 * S, L.portZ - 0.19 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.115 * S, 0.04 * S],
        [0.115 * S, 0.19 * S], [0.145 * S, 0.19 * S], [0.145 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`ic_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.56 * S, L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 9. Hero Asymmetry: Left-Rear Warning Beacon Mast + Right-Front Breaker Box & Pressure Gauge + Cable
    const beaconMast = makeStrutBetween('ic_beacon_mast', [-0.62 * S, L.deckTopY, -0.54 * S], [-0.62 * S, L.deckTopY + 0.96 * S, -0.54 * S], [0.038 * S, 0.028 * S], matHardware, { embed: 0.03 * S, radialSeg: 8, parent: animGroup });
    markNamedPart(beaconMast);

    const mastBeacon = makeMesh('ic_status_beacon', new THREE.SphereGeometry(0.068 * S, 10, 8), matGlow, false);
    mastBeacon.position.set(-0.62 * S, L.deckTopY + 1.01 * S, -0.54 * S);
    animGroup.add(mastBeacon);

    const breakerBox = markNamedPart(makeMesh('ic_breaker_box', makeRoundedBox(0.28 * S, 0.34 * S, 0.22 * S, 0.022 * S, 2, 2.5), matTrim));
    breakerBox.position.set(0.54 * S, L.deckTopY + 0.16 * S, 0.50 * S);
    animGroup.add(breakerBox);

    const dialGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S], [0.085 * S, 0.04 * S], [0, 0.04 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('ic_pressure_dial_bezel', dialGeo, matHardware);
    dialBezel.position.set(0.54 * S, L.deckTopY + 0.22 * S, 0.60 * S);
    animGroup.add(dialBezel);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_ic_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('ic_pressure_gauge_face', dialBezel, matGauge, [0.15 * S, 0.15 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const powerCableGeo = makeTaperedTube([
        [0.44 * S, L.deckTopY + 0.22 * S, -0.34 * S],
        [0.52 * S, L.deckTopY + 0.08 * S, -0.10 * S],
        [0.48 * S, L.deckTopY + 0.06 * S, 0.26 * S],
        [0.48 * S, L.deckTopY + 0.14 * S, 0.44 * S]
    ], 0.036 * S, 16, 8);
    animGroup.add(makeMesh('ic_power_conduit_cable', powerCableGeo, matRubber));
    powerCableGeo.dispose();

    // 10. Optional Structure Knob: Armored Blast-Shield Baffles & Rear Capacitor Drums
    if (hasShieldBaffles) {
        const baffleGeo = makeRoundedBox(0.38 * S, 0.34 * S, 0.08 * S, 0.018 * S, 1, 2.5);
        const baffleAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75];
        for (let b = 0; b < baffleAngles.length; b++) {
            const ang = baffleAngles[b];
            const baffle = makeMesh(`ic_shield_baffle_${b + 1}`, baffleGeo, matArmor);
            baffle.position.set(Math.cos(ang) * 0.64 * S, L.deckTopY + 0.16 * S, Math.sin(ang) * 0.60 * S);
            baffle.rotation.set(-0.22, -ang + Math.PI * 0.5, 0);
            animGroup.add(baffle);
        }
        baffleGeo.dispose();

        const capDrumGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.13 * S, 0.40 * S], [0.10 * S, 0.44 * S], [0, 0.44 * S]
        ], 12);
        for (const sx of [-0.28 * S, 0.28 * S]) {
            const drum = makeMesh(`ic_capacitor_drum_${sx > 0 ? 'l' : 'r'}`, capDrumGeo, matTrim);
            drum.position.set(sx, L.deckTopY + 0.50 * S, L.portZ);
            animGroup.add(drum);
        }
        capDrumGeo.dispose();
    }

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.78 * S, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.78 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinth, deck], { name: 'col_ic_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([pedestal, glassDome, rearHousing], { name: 'col_ic_reactor', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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