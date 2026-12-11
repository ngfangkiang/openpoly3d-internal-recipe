// Asset: warp_drive_reactor_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16C_precision_machinery | rotary_mechanism | Counter-rotating magnetic warp core with containment cage & telemetry console

export const meta = {
    id: 'warp_drive_reactor_core',
    name: 'Warp Drive Reactor Core',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['warp_drive', 'reactor', 'core', 'sci_fi', 'space', 'machinery', 'plasma'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'starfleet_titanium', options: ['starfleet_titanium', 'industrial_amber', 'deep_space_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasContainmentCage: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Starfleet Warp Core',
            values: { colorway: 'starfleet_titanium', accentColor: '', coilCount: 6, hasContainmentCage: true, hasTelemetryConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Auxiliary Core',
            values: { colorway: 'industrial_amber', accentColor: '', coilCount: 4, hasContainmentCage: false, hasTelemetryConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dreadnought 8-Coil Drive',
            values: { colorway: 'deep_space_obsidian', accentColor: '', coilCount: 8, hasContainmentCage: true, hasTelemetryConsole: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Warp Overdrive Active',
            values: { colorway: 'starfleet_titanium', accentColor: '#00E5FF', coilCount: 6, hasContainmentCage: true, hasTelemetryConsole: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Amber Cargo Reactor',
            values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', coilCount: 4, hasContainmentCage: true, hasTelemetryConsole: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['starship_plasma_conduit', 'cryo_coolant_manifold', 'quantum_navigation_console', 'orbital_docking_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['starfleet_titanium', 'industrial_amber', 'deep_space_obsidian'], 'starfleet_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 4, 8, 6);
    const hasContainmentCage = options.hasContainmentCage !== undefined ? Boolean(options.hasContainmentCage) : true;
    const hasTelemetryConsole = options.hasTelemetryConsole !== undefined ? Boolean(options.hasTelemetryConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasContainmentCage, hasTelemetryConsole, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        starfleet_titanium: { armor: '#C4D0DC', frame: '#363E4A', rotor: '#D4A24C', base: '#242933', glow: '#00E5FF', glass: '#8FD3F4' },
        industrial_amber: { armor: '#D68A38', frame: '#3A4048', rotor: '#B8C4D0', base: '#25282E', glow: '#FF9E2C', glass: '#B8E0F4' },
        deep_space_obsidian: { armor: '#464F5E', frame: '#262C36', rotor: '#D4A24C', base: '#1B1F26', glow: '#FF3B6B', glass: '#9BC8F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.starfleet_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        hasContainmentCage,
        hasTelemetryConsole,
        plinthH: 0.22 * S,
        rPlinthBot: 0.98 * S,
        rPlinthTop: 0.88 * S,
        lowerBellTopY: 0.66 * S,
        upperBellBotY: 1.72 * S,
        upperBellTopY: 2.18 * S,
        coreCenterY: 1.19 * S,
        rCore: 0.17 * S,
        rGlass: 0.34 * S,
        rInnerRing: 0.44 * S,
        rOuterRing: 0.58 * S,
        rPylon: 0.76 * S,
        portX: 0.96 * S,
        portY: 0.46 * S,
        capX: -0.84 * S,
        capZ: -0.34 * S,
        consoleX: 0.56 * S,
        consoleZ: 0.72 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_warp_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_warp_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.40, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_warp_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matRotor = makeMat('mat_warp_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_warp_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_warp_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_warp_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.starfleet_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_warp_base) matByName.mat_warp_base.color.set(p.base);
        if (matByName.mat_warp_armor) matByName.mat_warp_armor.color.set(p.armor);
        if (matByName.mat_warp_frame) matByName.mat_warp_frame.color.set(p.frame);
        if (matByName.mat_warp_rotor) matByName.mat_warp_rotor.color.set(p.rotor);
        if (matByName.mat_warp_glass) matByName.mat_warp_glass.color.set(p.glass);
        if (matByName.mat_warp_core) {
            matByName.mat_warp_core.color.set(g);
            setDayEmissive(matByName.mat_warp_core, g, 0.55);
            setNightEmissive(matByName.mat_warp_core, g, 1.70);
        }
    });

    const baseGroup = makeGroup('warp_base_assembly');
    animGroup.add(baseGroup);

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, 0.09 * S],
        [L.rPlinthTop, 0.14 * S],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(16, 12));
    const plinthMesh = markNamedPart(makeMesh('warp_reactor_plinth', plinthGeo, matBase));
    baseGroup.add(plinthMesh);

    const deckCollarGeo = makeLatheProfile([
        [0, L.plinthH],
        [0.82 * S, L.plinthH],
        [0.82 * S, L.plinthH + 0.055 * S],
        [0.74 * S, L.plinthH + 0.085 * S],
        [0, L.plinthH + 0.085 * S]
    ], lodSeg(20, 14));
    baseGroup.add(markNamedPart(makeMesh('warp_deck_collar', bakeConvexEdgeHighlight(deckCollarGeo), matArmor)));

    const footGeo = makeRoundedBox(0.26 * S, 0.15 * S, 0.24 * S, 0.025 * S, 2, L.smooth);
    const boltGeo = makeRoundedBox(0.065 * S, 0.042 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fx = Math.cos(ang) * 0.89 * S;
        const fz = Math.sin(ang) * 0.89 * S;
        const foot = makeMesh(`warp_anchor_foot_${i + 1}`, footGeo, matFrame);
        foot.position.set(fx, 0.075 * S, fz);
        foot.rotation.y = -ang;
        baseGroup.add(foot);
        const bolt = makeMesh(`warp_anchor_bolt_${i + 1}`, boltGeo, matChrome);
        bolt.position.set(fx, 0.158 * S, fz);
        bolt.rotation.y = -ang;
        baseGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const lowerBellGeo = makeLatheProfile([
        [0, L.plinthH + 0.06 * S],
        [0.64 * S, L.plinthH + 0.06 * S],
        [0.66 * S, 0.42 * S],
        [0.52 * S, 0.56 * S],
        [0.44 * S, L.lowerBellTopY],
        [0, L.lowerBellTopY]
    ], lodSeg(22, 16));
    const lowerBell = markNamedPart(makeMesh('warp_lower_injector', bakeConvexEdgeHighlight(lowerBellGeo), matArmor));
    baseGroup.add(lowerBell);

    const lowerLipGeo = makeLatheProfile([
        [0, L.lowerBellTopY - 0.03 * S],
        [0.46 * S, L.lowerBellTopY - 0.03 * S],
        [0.46 * S, L.lowerBellTopY + 0.04 * S],
        [0.37 * S, L.lowerBellTopY + 0.06 * S],
        [0, L.lowerBellTopY + 0.06 * S]
    ], lodSeg(20, 14));
    baseGroup.add(makeMesh('warp_lower_seal_ring', lowerLipGeo, matFrame));

    const coreColumnGroup = makeGroup('warp_chamber_assembly');
    animGroup.add(coreColumnGroup);

    const glassGeo = makeLatheProfile([
        [L.rGlass, L.lowerBellTopY + 0.03 * S],
        [L.rGlass + 0.015 * S, L.coreCenterY],
        [L.rGlass, L.upperBellBotY - 0.03 * S]
    ], lodSeg(22, 16));
    const glassMesh = markNamedPart(makeMesh('warp_containment_glass', glassGeo, matGlass, false));
    glassMesh.renderOrder = 3;
    coreColumnGroup.add(glassMesh);

    const upperLipGeo = makeLatheProfile([
        [0, L.upperBellBotY - 0.06 * S],
        [0.37 * S, L.upperBellBotY - 0.06 * S],
        [0.46 * S, L.upperBellBotY - 0.04 * S],
        [0.46 * S, L.upperBellBotY + 0.03 * S],
        [0, L.upperBellBotY + 0.03 * S]
    ], lodSeg(20, 14));
    coreColumnGroup.add(makeMesh('warp_upper_seal_ring', upperLipGeo, matFrame));

    const upperBellGeo = makeLatheProfile([
        [0, L.upperBellBotY],
        [0.45 * S, L.upperBellBotY],
        [0.64 * S, 1.84 * S],
        [0.62 * S, 2.02 * S],
        [0.46 * S, 2.12 * S],
        [0.34 * S, L.upperBellTopY],
        [0, L.upperBellTopY]
    ], lodSeg(22, 16));
    const upperBell = markNamedPart(makeMesh('warp_upper_collector', bakeConvexEdgeHighlight(upperBellGeo), matArmor));
    coreColumnGroup.add(upperBell);

    const crownCapGeo = makeLatheProfile([
        [0, L.upperBellTopY - 0.01 * S],
        [0.24 * S, L.upperBellTopY - 0.01 * S],
        [0.24 * S, L.upperBellTopY + 0.055 * S],
        [0.20 * S, L.upperBellTopY + 0.075 * S],
        [0, L.upperBellTopY + 0.075 * S]
    ], lodSeg(18, 12));
    const crownCap = markNamedPart(makeMesh('warp_crown_cap', crownCapGeo, matFrame));
    coreColumnGroup.add(crownCap);

    const matCrownDial = makeCanvasDecal('mat_warp_crown_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, -Math.PI * 0.8, Math.PI * 0.35); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('WARP 9.2', w * 0.5, h * 0.80, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('warp_crown_pressure_gauge', crownCap, matCrownDial, [0.32 * S, 0.32 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: coreColumnGroup
    });

    const lugPts = [[-0.05 * S, 0], [0.05 * S, 0], [0.036 * S, 0.11 * S], [-0.036 * S, 0.11 * S]];
    const lugGeo = makeBeveledExtrude(lugPts, 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const lug = makeMesh(`warp_crown_lug_${i + 1}`, lugGeo, matChrome);
        lug.position.set(Math.cos(ang) * 0.36 * S, 2.09 * S, Math.sin(ang) * 0.36 * S);
        lug.rotation.y = -ang + Math.PI * 0.5;
        coreColumnGroup.add(lug);
    }
    lugGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.7 }
    }));
    const spindleGeo = makeFaceted(makeLatheProfile([
        [0, -0.34 * S],
        [0.10 * S, -0.18 * S],
        [L.rCore, 0],
        [0.10 * S, 0.18 * S],
        [0, 0.34 * S]
    ], 8));
    corePivot.add(markNamedPart(makeMesh('warp_plasma_spindle', spindleGeo, matCore, false)));

    const emitterConeGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.085 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    const botEmitter = makeMesh('warp_core_emitter_bot', emitterConeGeo, matRotor);
    botEmitter.position.set(0, -0.44 * S, 0);
    const topEmitter = makeMesh('warp_core_emitter_top', emitterConeGeo, matRotor);
    topEmitter.position.set(0, 0.44 * S, 0);
    topEmitter.rotation.x = Math.PI;
    corePivot.add(botEmitter, topEmitter);
    emitterConeGeo.dispose();

    const innerRingPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerTorusGeo = new THREE.TorusGeometry(L.rInnerRing, 0.036 * S, 10, lodSeg(24, 16));
    innerTorusGeo.rotateX(Math.PI * 0.5);
    innerRingPivot.add(markNamedPart(makeMesh('warp_inner_accelerator_ring', innerTorusGeo, matRotor)));
    innerTorusGeo.dispose();

    const innerCoilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.18 * S, 0.095 * S, 0.016 * S, 2, 2.4));
    for (let i = 0; i < L.coilCount; i++) {
        const ang = (i * Math.PI * 2) / L.coilCount;
        const coil = makeMesh(`warp_inner_coil_${i + 1}`, innerCoilGeo, matRotor);
        coil.position.set(Math.cos(ang) * L.rInnerRing, 0, Math.sin(ang) * L.rInnerRing);
        coil.rotation.y = -ang;
        innerRingPivot.add(coil);
    }
    innerCoilGeo.dispose();

    const outerRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerTorusGeo = new THREE.TorusGeometry(L.rOuterRing, 0.032 * S, 10, lodSeg(28, 18));
    outerTorusGeo.rotateX(Math.PI * 0.5);
    outerRingPivot.add(markNamedPart(makeMesh('warp_outer_gimbal_ring', outerTorusGeo, matRotor)));
    outerTorusGeo.dispose();

    const gimbalNodeGeo = makeRoundedBox(0.075 * S, 0.11 * S, 0.11 * S, 0.016 * S, 2, 2.4);
    const pipGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
    for (let i = 0; i < L.coilCount; i++) {
        const ang = (i * Math.PI * 2) / L.coilCount + Math.PI / L.coilCount;
        const gx = Math.cos(ang) * L.rOuterRing;
        const gz = Math.sin(ang) * L.rOuterRing;
        const node = makeMesh(`warp_gimbal_node_${i + 1}`, gimbalNodeGeo, matRotor);
        node.position.set(gx, 0, gz);
        node.rotation.y = -ang;
        outerRingPivot.add(node);
        const pip = makeMesh(`warp_gimbal_pip_${i + 1}`, pipGeo, matCore, false);
        pip.position.set(Math.cos(ang) * (L.rOuterRing + 0.042 * S), 0, Math.sin(ang) * (L.rOuterRing + 0.042 * S));
        outerRingPivot.add(pip);
    }
    gimbalNodeGeo.dispose();
    pipGeo.dispose();

    const pylonAngles = [Math.PI * 1.16, Math.PI * 1.84, Math.PI * 0.5];
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 1.62 * S, 0.13 * S, 0.020 * S, 2, L.smooth));
    const bracketGeo = makeRoundedBox(0.15 * S, 0.11 * S, 0.24 * S, 0.018 * S, 2, 2.4);
    for (let i = 0; i < pylonAngles.length; i++) {
        const ang = pylonAngles[i];
        const px = Math.cos(ang) * L.rPylon;
        const pz = Math.sin(ang) * L.rPylon;
        const col = makeMesh(`warp_support_pylon_${i + 1}`, pylonGeo, matFrame);
        col.position.set(px, L.coreCenterY, pz);
        col.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(col);

        const botBr = makeMesh(`warp_pylon_brace_bot_${i + 1}`, bracketGeo, matArmor);
        botBr.position.set(Math.cos(ang) * (L.rPylon - 0.10 * S), 0.44 * S, Math.sin(ang) * (L.rPylon - 0.10 * S));
        botBr.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(botBr);

        const topBr = makeMesh(`warp_pylon_brace_top_${i + 1}`, bracketGeo, matArmor);
        topBr.position.set(Math.cos(ang) * (L.rPylon - 0.10 * S), 1.92 * S, Math.sin(ang) * (L.rPylon - 0.10 * S));
        topBr.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(topBr);
    }
    pylonGeo.dispose();
    bracketGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.165 * S, 0.045 * S],
        [0.125 * S, 0.045 * S], [0.125 * S, 0.36 * S], [0, 0.36 * S]
    ], lodSeg(16, 12));
    const collarRingGeo = new THREE.TorusGeometry(0.138 * S, 0.018 * S, 8, 16);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'a' : 'b';
        const flange = markNamedPart(makeMesh(`warp_pipe_port_${tag}`, flangeGeo, matChrome));
        flange.rotation.z = sgn * Math.PI * 0.5;
        flange.position.set(sgn * L.portX, L.portY, 0);
        animGroup.add(flange);

        const collar = makeMesh(`warp_pipe_collar_${tag}`, collarRingGeo, matFrame);
        collar.rotation.y = Math.PI * 0.5;
        collar.position.set(sgn * (L.portX - 0.16 * S), L.portY, 0);
        animGroup.add(collar);
    }
    flangeGeo.dispose();
    collarRingGeo.dispose();

    const capPodGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [0.14 * S, L.plinthH - 0.02 * S],
        [0.155 * S, 0.34 * S],
        [0.155 * S, 0.96 * S],
        [0.12 * S, 1.04 * S],
        [0, 1.06 * S]
    ], lodSeg(16, 12));
    const capPod = markNamedPart(makeMesh('warp_aux_capacitor_pod', bakeConvexEdgeHighlight(capPodGeo), matArmor));
    capPod.position.set(L.capX, 0, L.capZ);
    animGroup.add(capPod);

    const beaconBase = makeMesh('warp_beacon_collar', makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.052 * S, 0.06 * S], [0, 0.06 * S]
    ], 10), matFrame);
    beaconBase.position.set(L.capX, 1.04 * S, L.capZ);
    const beaconDome = makeMesh('warp_status_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matCore, false);
    beaconDome.position.set(L.capX, 1.11 * S, L.capZ);
    animGroup.add(beaconBase, beaconDome);

    const cablePts = [
        [L.capX + 0.06 * S, 0.84 * S, L.capZ + 0.04 * S],
        [L.capX + 0.16 * S, 0.78 * S, L.capZ + 0.12 * S],
        [-0.56 * S, 0.58 * S, -0.22 * S],
        [-0.44 * S, 0.50 * S, -0.14 * S]
    ];
    const cableMesh = makeMesh('warp_capacitor_conduit', makeTaperedTube(cablePts, 0.032 * S, 12, 8), matFrame);
    animGroup.add(cableMesh);

    if (L.hasContainmentCage) {
        const cageRibGeo = makeRoundedBox(0.08 * S, 1.24 * S, 0.08 * S, 0.014 * S, 2, 2.4);
        const bypassPtsL = [
            [-0.42 * S, 1.98 * S, -0.26 * S],
            [-0.78 * S, 1.88 * S, -0.44 * S],
            [-0.84 * S, 1.18 * S, -0.46 * S],
            [-0.78 * S, 0.54 * S, -0.42 * S],
            [-0.48 * S, 0.44 * S, -0.26 * S]
        ];
        const bypassPtsR = bypassPtsL.map(([x, y, z]) => [-x, y, z]);
        animGroup.add(makeMesh('warp_plasma_bypass_l', makeTaperedTube(bypassPtsL, 0.044 * S, 16, 10), matChrome));
        animGroup.add(makeMesh('warp_plasma_bypass_r', makeTaperedTube(bypassPtsR, 0.044 * S, 16, 10), matChrome));

        for (let i = 0; i < 3; i++) {
            const ang = pylonAngles[i];
            const rx = Math.cos(ang) * (L.rPylon + 0.075 * S);
            const rz = Math.sin(ang) * (L.rPylon + 0.075 * S);
            const rib = makeMesh(`warp_cage_shield_rib_${i + 1}`, cageRibGeo, matArmor);
            rib.position.set(rx, L.coreCenterY, rz);
            rib.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(rib);
        }
        cageRibGeo.dispose();

        const finGeo = makeRoundedBox(0.54 * S, 0.036 * S, 0.14 * S, 0.008 * S, 1, 2.5);
        for (let f = 0; f < 5; f++) {
            const fin = makeMesh(`warp_rear_radiator_fin_${f + 1}`, finGeo, matFrame);
            fin.position.set(0, 0.84 * S + f * 0.16 * S, -(L.rPylon + 0.06 * S));
            animGroup.add(fin);
        }
        finGeo.dispose();

        makeStrutBetween('warp_rear_radiator_spine_l', [-0.20 * S, 0.52 * S, -0.78 * S], [-0.20 * S, 1.88 * S, -0.78 * S], 0.032 * S, matChrome, { embed: 0.03 * S, parent: animGroup });
        makeStrutBetween('warp_rear_radiator_spine_r', [0.20 * S, 0.52 * S, -0.78 * S], [0.20 * S, 1.88 * S, -0.78 * S], 0.032 * S, matChrome, { embed: 0.03 * S, parent: animGroup });
    }

    let consoleGroup = null;
    if (L.hasTelemetryConsole) {
        consoleGroup = makeGroup('warp_telemetry_console');
        consoleGroup.position.set(L.consoleX, 0, L.consoleZ);
        consoleGroup.rotation.y = 0.42;
        animGroup.add(consoleGroup);

        const pedMesh = markNamedPart(makeMesh('warp_console_pedestal', makeRoundedBox(0.32 * S, 0.78 * S, 0.24 * S, 0.025 * S, 2, L.smooth), matFrame));
        pedMesh.position.set(0, 0.44 * S, 0);
        consoleGroup.add(pedMesh);

        const screenHousing = markNamedPart(makeMesh('warp_console_housing', makeRecessedPanel(0.42 * S, 0.30 * S, 0.12 * S, 0.032 * S, 0.026 * S, 0.012 * S, { upAxis: '+z' }), matArmor));
        screenHousing.position.set(0, 0.92 * S, 0.04 * S);
        screenHousing.rotation.x = -0.34;
        consoleGroup.add(screenHousing);

        const matHud = makeCanvasDecal('mat_warp_telemetry_hud', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D131D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#233248';
            ctx2d.lineWidth = 3;
            for (let gx = 48; gx < w; gx += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(gx, 24); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
            }
            for (let gy = 48; gy < h; gy += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
            }
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            for (let x = 28; x <= w - 28; x += 12) {
                const t = (x - 28) / (w - 56);
                const y = h * 0.56 - Math.sin(t * Math.PI * 4) * (h * 0.20) * Math.sin(t * Math.PI);
                if (x === 28) ctx2d.moveTo(x, y);
                else ctx2d.lineTo(x, y);
            }
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('WARP CORE NOMINAL', 30, 56, w - 60);
            ctx2d.fillStyle = '#C8D8E8';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('FLUX 98.4%  TEMP 1420K', 30, h - 28, w - 60);
        }, { width: 512, height: 320, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.40 });
        mountSurfaceDecal('warp_console_screen', screenHousing, matHud, [0.34 * S, 0.22 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: screenHousing
        });
    }

    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(baseGroup, { name: 'col_reactor_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(coreColumnGroup, { name: 'col_reactor_column', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    if (consoleGroup) {
        addAutoCollider(consoleGroup, { name: 'col_telemetry_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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