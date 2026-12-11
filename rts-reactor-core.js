// Asset: rts_reactor_core | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Role: RTS Power Generator & Plasma Containment Core (rotary_mechanism, vinyl_chibi)
export const meta = {
    id: 'rts_reactor_core',
    name: 'RTS Reactor Core',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['power_generator', 'rotary_core', 'night_glow', 'pipe_ports'],
    sceneTags: ['rts', 'reactor', 'power_plant', 'sci_fi', 'base_building', 'energy_core', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_steel', options: ['terran_steel', 'hazard_amber', 'vanguard_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coreHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.9, max: 3.0, step: 0.2 },
        coolingPylons: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasShieldEmitter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terran Fusion Core', values: { colorway: 'terran_steel', accentColor: '', coreHeight: 2.4, coolingPylons: 4, hasShieldEmitter: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Cell', values: { colorway: 'terran_steel', accentColor: '', coreHeight: 1.9, coolingPylons: 3, hasShieldEmitter: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Reactor', values: { colorway: 'vanguard_cobalt', accentColor: '', coreHeight: 3.0, coolingPylons: 6, hasShieldEmitter: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Overdrive Core', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', coreHeight: 2.5, coolingPylons: 4, hasShieldEmitter: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pentagon Field Generator', values: { colorway: 'vanguard_cobalt', accentColor: '#FF9E2C', coreHeight: 2.3, coolingPylons: 5, hasShieldEmitter: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_command_center', 'rts_laser_turret', 'rts_supply_depot', 'rts_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_steel', 'hazard_amber', 'vanguard_cobalt'], 'terran_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coreHeight = clamp(options.coreHeight, 1.9, 3.0, 2.4);
    const coolingPylons = clampInt(options.coolingPylons, 3, 6, 4);
    const hasShieldEmitter = options.hasShieldEmitter !== undefined ? Boolean(options.hasShieldEmitter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, coreHeight, coolingPylons, hasShieldEmitter, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terran_steel: { armor: '#B8C4D0', frame: '#3A414A', brass: '#D4A24C', plinth: '#525964', glow: '#00E5FF' },
        hazard_amber: { armor: '#C98A36', frame: '#333942', brass: '#B8C4D0', plinth: '#4A505A', glow: '#FF9E2C' },
        vanguard_cobalt: { armor: '#2F6FD6', frame: '#2E3440', brass: '#D4A24C', plinth: '#4E5664', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.34 * S;
    const deckH = 0.16 * S;
    const deckTopY = plinthH + deckH;
    const pedH = 0.56 * S;
    const chamberH = coreHeight * 0.56 * S;
    const capH = 0.52 * S;
    const chamberBotY = deckTopY + pedH - 0.04 * S;
    const coreCenterY = chamberBotY + chamberH * 0.5;
    const capBotY = chamberBotY + chamberH - 0.04 * S;
    const capTopY = capBotY + capH;

    const L = strictLayout({
        S,
        plinthH,
        deckH,
        deckTopY,
        rPlinth: 2.15 * S,
        rDeck: 1.82 * S,
        rPedestal: 1.08 * S,
        pedH,
        rChamber: 0.66 * S,
        chamberH,
        chamberBotY,
        coreCenterY,
        rCore: 0.34 * S,
        rRingInner: 0.78 * S,
        rRingOuter: 0.94 * S,
        rPylonOrbit: 1.38 * S,
        rCap: 1.06 * S,
        capBotY,
        capH,
        capTopY,
        roofMountY: hasShieldEmitter ? capTopY + 0.54 * S : capTopY + 0.06 * S,
        portX: 1.62 * S,
        portY: deckTopY + 0.28 * S,
        coolingPylons,
        hasShieldEmitter
    });

    const matPlinth = makeMat('mat_core_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_core_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.46,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_core_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_core_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_core_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_core_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_core_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matPlasma = makeMat('mat_core_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matPlasma, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.24] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_core_plinth) matByName.mat_core_plinth.color.set(p.plinth);
        if (matByName.mat_core_armor) matByName.mat_core_armor.color.set(p.armor);
        if (matByName.mat_core_frame) matByName.mat_core_frame.color.set(p.frame);
        if (matByName.mat_core_brass) matByName.mat_core_brass.color.set(p.brass);
        if (matByName.mat_core_rotor) matByName.mat_core_rotor.color.set(p.brass);
        if (matByName.mat_core_plasma) {
            matByName.mat_core_plasma.color.set(g);
            setDayEmissive(matByName.mat_core_plasma, g, 0.38);
            setNightEmissive(matByName.mat_core_plasma, g, 1.55);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const ang = (i + 0.5) * (Math.PI * 2 / 8);
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const plinthBase = markNamedPart(makeMesh('reactor_plinth_base', plinthBaseGeo, matPlinth));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthBaseGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rDeck), L.deckH, 0.03 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const plinthDeck = markNamedPart(makeMesh('reactor_plinth_deck', deckGeo, matFrame));
    plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthDeck);
    deckGeo.dispose();

    const anchorBoltGeo = makeRoundedBox(0.11 * S, 0.06 * S, 0.11 * S, 0.018 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI * 2 / 8);
        const rBolt = L.rPlinth * 0.87;
        const bolt = makeMesh(`plinth_anchor_bolt_${i + 1}`, anchorBoltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * rBolt, L.plinthH + 0.02 * S, Math.sin(ang) * rBolt);
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    anchorBoltGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0], [L.rPedestal, 0], [L.rPedestal, 0.12 * S],
        [L.rPedestal * 0.90, 0.22 * S], [L.rPedestal * 0.84, L.pedH - 0.10 * S],
        [L.rChamber * 1.16, L.pedH], [0, L.pedH]
    ], 16);
    const lowerPedestal = markNamedPart(makeMesh('reactor_lower_pedestal', pedGeo, matArmor));
    lowerPedestal.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(lowerPedestal);
    pedGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rChamber * 0.94, 0], [L.rChamber * 1.18, 0],
        [L.rChamber * 1.22, 0.06 * S], [L.rChamber * 1.14, 0.12 * S],
        [L.rChamber * 0.94, 0.12 * S]
    ], 16);
    const botCollar = makeMesh('chamber_collar_bot', collarGeo, matBrass);
    botCollar.position.set(0, L.chamberBotY - 0.02 * S, 0);
    const topCollar = makeMesh('chamber_collar_top', collarGeo, matBrass);
    topCollar.position.set(0, L.capBotY - 0.06 * S, 0);
    animGroup.add(botCollar, topCollar);
    collarGeo.dispose();

    const glassGeo = makeLatheProfile([
        [L.rChamber, 0], [L.rChamber * 1.03, L.chamberH * 0.5], [L.rChamber, L.chamberH]
    ], 18);
    const chamberGlass = markNamedPart(makeMesh('reactor_chamber_glass', glassGeo, matGlass, false));
    chamberGlass.position.set(0, L.chamberBotY, 0);
    animGroup.add(chamberGlass);
    glassGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [L.rChamber * 1.18, 0], [L.rCap, 0.12 * S],
        [L.rCap * 0.96, L.capH * 0.62], [L.rCap * 0.72, L.capH - 0.06 * S],
        [L.rCap * 0.48, L.capH], [0, L.capH]
    ], 16);
    const upperCap = markNamedPart(makeMesh('reactor_upper_cap', capGeo, matArmor));
    upperCap.position.set(0, L.capBotY, 0);
    animGroup.add(upperCap);
    capGeo.dispose();

    const capDome = makeMesh('reactor_cap_aperture', makeLatheProfile([
        [0, 0], [L.rCap * 0.44, 0], [L.rCap * 0.36, 0.10 * S], [0, 0.12 * S]
    ], 14), matFrame);
    capDome.position.set(0, L.capTopY - 0.02 * S, 0);
    animGroup.add(capDome);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.7 }
    }));
    const rawCoreGeo = makeLatheProfile([
        [0, -L.chamberH * 0.34], [L.rCore * 0.62, -L.chamberH * 0.18],
        [L.rCore, 0], [L.rCore * 0.62, L.chamberH * 0.18],
        [0, L.chamberH * 0.34]
    ], 8);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo));
    const coreCrystal = markNamedPart(makeMesh('reactor_plasma_crystal', coreGeo, matPlasma, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    const coreConeGeo = makeLatheProfile([[0, 0], [L.rCore * 0.72, 0], [L.rCore * 0.42, 0.14 * S], [0, 0.16 * S]], 10);
    const coreCapTop = makeMesh('core_emitter_top', coreConeGeo, matBrass);
    coreCapTop.position.set(0, L.chamberH * 0.32, 0);
    coreCapTop.userData.allowFloat = true;
    const coreCapBot = makeMesh('core_emitter_bot', coreConeGeo, matBrass);
    coreCapBot.position.set(0, -L.chamberH * 0.32, 0);
    coreCapBot.rotation.x = Math.PI;
    coreCapBot.userData.allowFloat = true;
    corePivot.add(coreCapTop, coreCapBot);
    coreConeGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.058 * S, 10, 24);
    outerRingGeo.rotateX(Math.PI * 0.5);
    const outerRingMesh = markNamedPart(makeMesh('containment_ring_outer', outerRingGeo, matRotor));
    outerRingMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRingMesh);
    outerRingGeo.dispose();

    const coilPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.14 * S, 0.025 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const pod = makeMesh(`outer_ring_coil_${i + 1}`, coilPodGeo, matFrame);
        pod.position.set(Math.cos(ang) * L.rRingOuter, 0, Math.sin(ang) * L.rRingOuter);
        pod.rotation.y = -ang;
        pod.userData.allowFloat = true;
        ringOuterPivot.add(pod);
    }
    coilPodGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.042 * S, 8, 20);
    innerRingGeo.rotateX(Math.PI * 0.5);
    const innerRingMesh = markNamedPart(makeMesh('containment_ring_inner', innerRingGeo, matRotor));
    innerRingMesh.userData.allowFloat = true;
    ringInnerPivot.add(innerRingMesh);
    innerRingGeo.dispose();

    const nodeGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.09 * S, 0.02 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const ang = i * (Math.PI * 2 / 3);
        const node = makeMesh(`inner_ring_node_${i + 1}`, nodeGeo, matPlasma, false);
        node.position.set(Math.cos(ang) * L.rRingInner, 0, Math.sin(ang) * L.rRingInner);
        node.rotation.y = -ang;
        node.userData.allowFloat = true;
        ringInnerPivot.add(node);
    }
    nodeGeo.dispose();

    const pylonH = (L.capBotY - L.deckTopY) + 0.34 * S;
    const pylonLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, pylonH, 0.44 * S, 0.045 * S, 2, 2.45, 0.84));
    const finGeo = makeRoundedBox(0.42 * S, 0.045 * S, 0.12 * S, 0.012 * S, 1, 2.5);
    for (let p = 0; p < L.coolingPylons; p++) {
        const ang = Math.PI * 0.25 + (p * Math.PI * 2) / L.coolingPylons;
        const cx = Math.cos(ang) * L.rPylonOrbit;
        const cz = Math.sin(ang) * L.rPylonOrbit;
        const leg = makeMesh(`cooling_pylon_${p + 1}`, pylonLegGeo, matArmor);
        leg.position.set(cx, L.deckTopY + pylonH * 0.5 - 0.04 * S, cz);
        leg.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(leg);

        const topInX = Math.cos(ang) * (L.rCap * 0.84);
        const topInZ = Math.sin(ang) * (L.rCap * 0.84);
        makeStrutBetween(
            `pylon_brace_${p + 1}`,
            [Math.cos(ang) * (L.rPylonOrbit - 0.10 * S), L.deckTopY + pylonH - 0.16 * S, Math.sin(ang) * (L.rPylonOrbit - 0.10 * S)],
            [topInX, L.capBotY + L.capH * 0.52, topInZ],
            0.095 * S, matFrame, { parent: animGroup, embed: 0.04 * S }
        );

        const pipePts = [
            [Math.cos(ang) * (L.rPylonOrbit - 0.06 * S), L.deckTopY + pylonH * 0.34, Math.sin(ang) * (L.rPylonOrbit - 0.06 * S)],
            [Math.cos(ang) * (L.rPylonOrbit - 0.24 * S), L.deckTopY + 0.36 * S, Math.sin(ang) * (L.rPylonOrbit - 0.24 * S)],
            [Math.cos(ang) * (L.rPedestal * 0.82), L.deckTopY + 0.22 * S, Math.sin(ang) * (L.rPedestal * 0.82)]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.055 * S, 10, 8);
        animGroup.add(makeMesh(`pylon_coolant_pipe_${p + 1}`, pipeGeo, matRubber));
        pipeGeo.dispose();

        for (let f = 0; f < 3; f++) {
            const fy = L.deckTopY + pylonH * (0.28 + f * 0.22);
            const rFin = L.rPylonOrbit + 0.18 * S;
            const fin = makeMesh(`pylon_fin_${p + 1}_${f + 1}`, finGeo, matFrame);
            fin.position.set(Math.cos(ang) * rFin, fy, Math.sin(ang) * rFin);
            fin.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(fin);
        }
    }
    pylonLegGeo.dispose();
    finGeo.dispose();

    const frontConsole = markNamedPart(makeMesh('reactor_control_console', makeRecessedPanel(0.92 * S, 0.68 * S, 0.32 * S, 0.08 * S, 0.12 * S, 0.022 * S), matFrame));
    frontConsole.position.set(0, L.deckTopY + 0.32 * S, L.rDeck * 0.72);
    animGroup.add(frontConsole);

    const statusBar = makeMesh('console_status_strip', makeRoundedBox(0.64 * S, 0.055 * S, 0.04 * S, 0.012 * S, 1, 2.5), matPlasma, false);
    statusBar.position.set(0, L.deckTopY + 0.62 * S, L.rDeck * 0.72 + 0.14 * S);
    animGroup.add(statusBar);

    const matScreen = makeCanvasDecal('mat_core_telemetry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#121822', primaryColor: '#2A3B4C', accentColor: glowHex });
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CORE 98%', w * 0.5, h * 0.34, w * 0.78);
        ctx2d.fillStyle = '#E6F4FF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('OUTPUT NOMINAL', w * 0.5, h * 0.56, w * 0.80);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.16, h * 0.68, w * 0.68, h * 0.10);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('console_telemetry_screen', frontConsole, matScreen, [0.68 * S, 0.38 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.12 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeHousing = makeMesh('reactor_pressure_gauge_body', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.09 * S], [0, 0.09 * S]
    ], 16), matBrass);
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(0.62 * S, L.deckTopY + 0.42 * S, L.rDeck * 0.66);
    animGroup.add(gaugeHousing);

    const matGauge = makeCanvasDecal('mat_core_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.26); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('reactor_pressure_dial', gaugeHousing, matGauge, [0.26 * S, 0.26 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0.10 * S, 0], [0.19 * S, 0], [0.19 * S, 0.06 * S],
        [0.14 * S, 0.06 * S], [0.14 * S, 0.56 * S], [0.10 * S, 0.56 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`reactor_pipe_port_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matFrame));
        portMesh.rotation.z = sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * L.portX, L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const rearVent = markNamedPart(makeMesh('reactor_rear_exhaust_vent', makeRecessedPanel(0.96 * S, 0.54 * S, 0.26 * S, 0.08 * S, 0.10 * S, 0.02 * S, { upAxis: '-z' }), matFrame));
    rearVent.position.set(0, L.deckTopY + 0.26 * S, -L.rDeck * 0.72);
    animGroup.add(rearVent);

    const stackGeo = makeLatheProfile([[0.09 * S, 0], [0.13 * S, 0], [0.12 * S, 0.54 * S], [0.15 * S, 0.58 * S], [0.09 * S, 0.58 * S]], 12);
    for (const sx of [-0.30 * S, 0.30 * S]) {
        const stack = makeMesh(`rear_exhaust_stack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matFrame);
        stack.position.set(sx, L.deckTopY + 0.50 * S, -L.rDeck * 0.74);
        animGroup.add(stack);
    }
    stackGeo.dispose();

    const capBank = markNamedPart(makeMesh('aux_capacitor_bank', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.76 * S, 0.44 * S, 0.04 * S, 2, 2.5)), matArmor));
    capBank.position.set(-1.12 * S, L.deckTopY + 0.36 * S, -0.82 * S);
    capBank.rotation.y = 0.42;
    animGroup.add(capBank);

    const cable1Geo = makeTaperedTube([
        [-1.02 * S, L.deckTopY + 0.62 * S, -0.68 * S],
        [-0.92 * S, L.deckTopY + 0.44 * S, -0.46 * S],
        [-0.78 * S, L.deckTopY + 0.24 * S, -0.34 * S]
    ], 0.045 * S, 10, 8);
    animGroup.add(makeMesh('aux_capacitor_cable_1', cable1Geo, matRubber));
    cable1Geo.dispose();

    const cable2Geo = makeTaperedTube([
        [-1.18 * S, L.deckTopY + 0.54 * S, -0.64 * S],
        [-1.08 * S, L.deckTopY + 0.34 * S, -0.36 * S],
        [-0.86 * S, L.deckTopY + 0.20 * S, -0.22 * S]
    ], 0.038 * S, 10, 8);
    animGroup.add(makeMesh('aux_capacitor_cable_2', cable2Geo, matRubber));
    cable2Geo.dispose();

    if (L.hasShieldEmitter) {
        const crownRingGeo = new THREE.TorusGeometry(L.rCap * 0.72, 0.068 * S, 10, 24);
        crownRingGeo.rotateX(Math.PI * 0.5);
        const crownRing = markNamedPart(makeMesh('shield_emitter_crown', crownRingGeo, matBrass));
        crownRing.position.set(0, L.capTopY + 0.30 * S, 0);
        animGroup.add(crownRing);
        crownRingGeo.dispose();

        for (let c = 0; c < 4; c++) {
            const ang = c * Math.PI * 0.5;
            makeStrutBetween(
                `crown_strut_${c + 1}`,
                [Math.cos(ang) * (L.rCap * 0.66), L.capTopY - 0.06 * S, Math.sin(ang) * (L.rCap * 0.66)],
                [Math.cos(ang) * (L.rCap * 0.72), L.capTopY + 0.30 * S, Math.sin(ang) * (L.rCap * 0.72)],
                0.048 * S, matFrame, { parent: animGroup, embed: 0.03 * S }
            );
        }

        const mastX = 1.18 * S;
        const mastZ = -0.82 * S;
        const mastBase = makeMesh('telemetry_mast_base', makeRoundedBox(0.32 * S, 0.42 * S, 0.32 * S, 0.03 * S, 2, 2.5), matFrame);
        mastBase.position.set(mastX, L.deckTopY + 0.19 * S, mastZ);
        animGroup.add(mastBase);

        const mastPole = markNamedPart(makeMesh('telemetry_relay_mast', makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.042 * S, 1.38 * S], [0, 1.42 * S]
        ], 10), matBrass));
        mastPole.position.set(mastX, L.deckTopY + 0.36 * S, mastZ);
        animGroup.add(mastPole);

        const beaconMesh = makeMesh('telemetry_mast_beacon', new THREE.SphereGeometry(0.085 * S, 10, 8), matPlasma, false);
        beaconMesh.position.set(mastX, L.deckTopY + 1.78 * S, mastZ);
        animGroup.add(beaconMesh);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinthBase, { name: 'col_reactor_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lowerPedestal, chamberGlass, upperCap], { name: 'col_reactor_core', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}