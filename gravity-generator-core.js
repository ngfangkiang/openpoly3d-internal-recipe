// Asset: gravity_generator_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Dual-Axis Gimbal + Singularity Core)
export const meta = {
    id: 'gravity_generator_core',
    name: 'Gravity Generator Core',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['gravity', 'generator', 'reactor', 'core', 'space', 'scifi', 'machinery', 'gimbal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'deep_space_white', 'industrial_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasContainmentCage: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Slate Core',
            values: { colorway: 'orbital_slate', accentColor: '', ringScale: 1.0, hasContainmentCage: true, hasTelemetryConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Unit',
            values: { colorway: 'industrial_amber', accentColor: '', ringScale: 0.85, hasContainmentCage: false, hasTelemetryConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Space Reactor',
            values: { colorway: 'deep_space_white', accentColor: '#7C4DFF', ringScale: 1.15, hasContainmentCage: true, hasTelemetryConsole: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Overdrive Core',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', ringScale: 1.05, hasContainmentCage: true, hasTelemetryConsole: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Gimbal Array',
            values: { colorway: 'deep_space_white', accentColor: '#FF9E2C', ringScale: 1.0, hasContainmentCage: false, hasTelemetryConsole: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cryo_stasis_pod', 'orbital_coolant_manifold', 'plasma_conduit_junction', 'starship_command_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'deep_space_white', 'industrial_amber'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringScale = clamp(options.ringScale, 0.85, 1.15, 1.0);
    const hasContainmentCage = options.hasContainmentCage !== undefined ? Boolean(options.hasContainmentCage) : true;
    const hasTelemetryConsole = options.hasTelemetryConsole !== undefined ? Boolean(options.hasTelemetryConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ringScale, hasContainmentCage, hasTelemetryConsole, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_slate: {
            housing: '#4A5568', darkFrame: '#2A303C', base: '#22262E',
            ringOuter: '#B8C4D0', ringInner: '#D4A24C', singularity: '#182234', glow: '#00E5FF'
        },
        deep_space_white: {
            housing: '#DCE4EC', darkFrame: '#3A414A', base: '#282E38',
            ringOuter: '#9AA8B8', ringInner: '#D4A24C', singularity: '#1A1F30', glow: '#40C4FF'
        },
        industrial_amber: {
            housing: '#525964', darkFrame: '#2E333B', base: '#20242A',
            ringOuter: '#C8A050', ringInner: '#B8C4D0', singularity: '#241B14', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOuter = 0.50 * S * ringScale;
    const rOuterTube = 0.044 * S;
    const rInner = 0.34 * S * ringScale;
    const rInnerTube = 0.034 * S;
    const rCore = 0.145 * S * ringScale;
    const baseH = 0.19 * S;
    const deckH = 0.13 * S;
    const plinthTopY = baseH + deckH;
    const coreY = plinthTopY + rOuter + 0.24 * S;
    const crownY = coreY + rOuter + 0.23 * S;
    const yokeHalfX = rOuter + 0.28 * S;

    const L = strictLayout({
        S, ringScale, hasContainmentCage, hasTelemetryConsole,
        baseW: 1.56 * S, baseH, baseD: 1.44 * S,
        deckW: 1.24 * S, deckH, deckD: 1.14 * S,
        plinthTopY, coreY, crownY, yokeHalfX,
        rOuter, rOuterTube, rInner, rInnerTube, rCore,
        rCrown: 0.30 * S, rFlange: 0.145 * S, portY: baseH + 0.07 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_grav_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_grav_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matDarkFrame = makeMat('mat_grav_frame', 'secondary_trim', {
        color: pal.darkFrame, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.68, microKind: 'carbon_weave'
    });
    const matRingOuter = makeMat('mat_grav_ring_outer', 'metal_hardware', {
        color: pal.ringOuter, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRingInner = makeMat('mat_grav_ring_inner', 'metal_hardware', {
        color: pal.ringInner, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matHardware = makeMat('mat_grav_hardware', 'metal_hardware', {
        color: pal.ringInner, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matSingularity = makeMat('mat_grav_singularity', 'metal_hardware', {
        color: pal.singularity, roughness: 0.10, metalness: 0.48, hdrMetalness: 0.88, aoAxis: 'uniform'
    });
    const matGlow = makeMat('mat_grav_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'uniform',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlass = makeMat('mat_grav_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grav_base) matByName.mat_grav_base.color.set(p.base);
        if (matByName.mat_grav_housing) matByName.mat_grav_housing.color.set(p.housing);
        if (matByName.mat_grav_frame) matByName.mat_grav_frame.color.set(p.darkFrame);
        if (matByName.mat_grav_ring_outer) matByName.mat_grav_ring_outer.color.set(p.ringOuter);
        if (matByName.mat_grav_ring_inner) matByName.mat_grav_ring_inner.color.set(p.ringInner);
        if (matByName.mat_grav_hardware) matByName.mat_grav_hardware.color.set(p.ringInner);
        if (matByName.mat_grav_singularity) matByName.mat_grav_singularity.color.set(p.singularity);
        if (matByName.mat_grav_glow) {
            matByName.mat_grav_glow.color.set(g);
            setDayEmissive(matByName.mat_grav_glow, g, 0.35);
            setNightEmissive(matByName.mat_grav_glow, g, 1.65);
        }
    });

    // 1. Foundation Plinth & Upper Stepped Containment Deck
    const baseSlab = markNamedPart(makeMesh(
        'grav_base_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, L.smoothness)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const upperDeck = markNamedPart(makeMesh(
        'grav_upper_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH + 0.02 * S, L.deckD, 0.036 * S, 2, L.smoothness, 0.94)),
        matHousing
    ));
    upperDeck.position.set(0, L.baseH + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(upperDeck);

    // Corner shock-absorber feet & heavy clamp bolts
    const footGeo = makeRoundedBox(0.26 * S, 0.09 * S, 0.26 * S, 0.02 * S, 2, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.026 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`grav_anchor_foot_${tag}`, footGeo, matDarkFrame);
            foot.position.set(sx * (L.baseW * 0.45), 0.045 * S, sz * (L.baseD * 0.44));
            animGroup.add(foot);
            const bolt = makeMesh(`grav_deck_bolt_${tag}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.004 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // Front hazard nameplate decal on upper deck
    const matFrontPlaque = makeCanvasDecal('mat_grav_front_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, h - 10);
            ctx2d.lineTo(i * 42 + 20, h - 10);
            ctx2d.lineTo(i * 42 + 34, h - 34);
            ctx2d.lineTo(i * 42 + 14, h - 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GRAV-CORE MK.IV', w * 0.5, 58, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('FIELD CONTAINMENT ACTIVE', w * 0.5, 92, w - 36);
    }, { width: 512, height: 160, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('grav_front_plaque', upperDeck, matFrontPlaque, [0.56 * S, 0.11 * S], {
        face: '+z', offsetUV: [0, 0.005 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Side pipe port flanges (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange * 0.72, 0], [L.rFlange * 0.72, 0.04 * S],
        [L.rFlange, 0.04 * S], [L.rFlange, 0.08 * S],
        [L.rFlange * 0.78, 0.08 * S], [L.rFlange * 0.78, 0.19 * S],
        [L.rFlange * 0.55, 0.19 * S], [0, 0.19 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`grav_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matDarkFrame));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.deckW * 0.47), L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Rear exhaust heat-sink assembly for back_34 visual richness
    const rearHousing = markNamedPart(makeMesh(
        'grav_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.22 * S, 0.18 * S, 0.025 * S, 2, 2.4)),
        matDarkFrame
    ));
    rearHousing.position.set(0, L.baseH + 0.09 * S, -(L.deckD * 0.5 + 0.05 * S));
    animGroup.add(rearHousing);

    const finGeo = makeRoundedBox(0.54 * S, 0.022 * S, 0.08 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`grav_rear_fin_${f + 1}`, finGeo, matHardware);
        fin.position.set(0, L.baseH + 0.025 * S + f * 0.046 * S, -(L.deckD * 0.5 + 0.13 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 2. Lower & Upper Magnetic Emitter Cups + Twin C-Frame Yoke Stanchions
    const botCupTopY = L.coreY - L.rOuter - L.rOuterTube - 0.02 * S;
    const botCupH = Math.max(0.10 * S, botCupTopY - L.plinthTopY + 0.02 * S);
    const botEmitterGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.32 * S, botCupH * 0.35],
        [0.22 * S, botCupH * 0.72], [0.16 * S, botCupH], [0, botCupH]
    ], 18);
    const botEmitter = markNamedPart(makeMesh('grav_lower_emitter', botEmitterGeo, matDarkFrame));
    botEmitter.position.set(0, L.plinthTopY - 0.015 * S, 0);
    animGroup.add(botEmitter);
    botEmitterGeo.dispose();

    const emitterLensGeo = new THREE.TorusGeometry(0.145 * S, 0.018 * S, 8, 20);
    emitterLensGeo.rotateX(Math.PI * 0.5);
    const botLens = makeMesh('grav_lower_emitter_ring', emitterLensGeo, matGlow, false);
    botLens.position.set(0, botCupTopY - 0.006 * S, 0);
    animGroup.add(botLens);

    // Lower spindle bridging emitter cup into outer gimbal ring bottom bearing
    const botSpindle = makeStrutBetween(
        'grav_lower_spindle',
        [0, botCupTopY - 0.03 * S, 0],
        [0, L.coreY - L.rOuter + 0.02 * S, 0],
        0.042 * S, matHardware, { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(botSpindle);

    // Top emitter crown hub
    const crownHubGeo = makeLatheProfile([
        [0, -0.09 * S], [0.15 * S, -0.09 * S], [0.22 * S, -0.03 * S],
        [L.rCrown, 0.0], [L.rCrown, 0.09 * S], [L.rCrown * 0.72, 0.14 * S], [0, 0.14 * S]
    ], 18);
    const crownHub = markNamedPart(makeMesh('grav_crown_hub', crownHubGeo, matHousing));
    crownHub.position.set(0, L.crownY, 0);
    animGroup.add(crownHub);
    crownHubGeo.dispose();

    const topLens = makeMesh('grav_upper_emitter_ring', emitterLensGeo, matGlow, false);
    topLens.position.set(0, L.crownY - 0.088 * S, 0);
    animGroup.add(topLens);
    emitterLensGeo.dispose();

    const topSpindle = makeStrutBetween(
        'grav_upper_spindle',
        [0, L.crownY - 0.06 * S, 0],
        [0, L.coreY + L.rOuter - 0.02 * S, 0],
        0.042 * S, matHardware, { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(topSpindle);

    // Twin heavy curved C-frame magnetic yoke stanchions (strictly outside 360° gimbal sweep)
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const archPts = [
            [sgn * (L.deckW * 0.42), L.plinthTopY - 0.05 * S, 0],
            [sgn * (L.yokeHalfX * 0.92), L.plinthTopY + 0.18 * S, 0],
            [sgn * L.yokeHalfX, L.coreY, 0],
            [sgn * (L.yokeHalfX * 0.88), L.crownY - 0.10 * S, 0],
            [sgn * (L.rCrown * 0.82), L.crownY + 0.04 * S, 0]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            archPts,
            [0.095 * S, 0.082 * S, 0.076 * S, 0.070 * S, 0.062 * S],
            18, 8,
            { profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1], capEnds: true }
        ));
        const archMesh = markNamedPart(makeMesh(`grav_yoke_arch_${side}`, archGeo, matHousing));
        animGroup.add(archMesh);
        archGeo.dispose();

        // Outer structural rib & magnetic inductor pod on each yoke elbow
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.30 * S, 0.24 * S, 0.024 * S, 2, 2.4));
        const pod = makeMesh(`grav_yoke_inductor_${side}`, podGeo, matDarkFrame);
        pod.position.set(sgn * (L.yokeHalfX + 0.05 * S), L.coreY, 0);
        animGroup.add(pod);
        podGeo.dispose();

        const stripGeo = makeRoundedBox(0.026 * S, 0.18 * S, 0.06 * S, 0.008 * S, 1, 2.4);
        const strip = makeMesh(`grav_yoke_beacon_${side}`, stripGeo, matGlow, false);
        strip.position.set(sgn * (L.yokeHalfX + 0.102 * S), L.coreY, 0);
        animGroup.add(strip);
        stripGeo.dispose();
    }

    // 3. Outer Gimbal Ring Pivot (Y-Axis Continuous Spin, aoAxis: 'radial_y')
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerTorusGeo = new THREE.TorusGeometry(L.rOuter, L.rOuterTube, 10, 32);
    const outerRingMesh = markNamedPart(makeMesh('grav_outer_gimbal_ring', outerTorusGeo, matRingOuter));
    ringOuterPivot.add(outerRingMesh);
    outerTorusGeo.dispose();

    // 4 magnetic coil housings at cardinal positions on outer ring (0, 90, 180, 270 deg)
    const coilBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.12 * S, 0.13 * S, 0.022 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const boss = makeMesh(`grav_outer_boss_${i + 1}`, coilBossGeo, matDarkFrame);
        boss.position.set(Math.cos(ang) * L.rOuter, Math.sin(ang) * L.rOuter, 0);
        boss.rotation.z = ang;
        ringOuterPivot.add(boss);
    }
    coilBossGeo.dispose();

    // 4 localized emissive coil strips at diagonal positions on outer ring
    const outerGlowGeo = makeRoundedBox(0.085 * S, 0.028 * S, 0.098 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const glowNode = makeMesh(`grav_outer_coil_glow_${i + 1}`, outerGlowGeo, matGlow, false);
        glowNode.position.set(Math.cos(ang) * L.rOuter, Math.sin(ang) * L.rOuter, 0);
        glowNode.rotation.z = ang + Math.PI * 0.5;
        ringOuterPivot.add(glowNode);
    }
    outerGlowGeo.dispose();

    // Trunnion pins along ±X bridging outer ring into inner gimbal ring
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `grav_inner_trunnion_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.rOuter - 0.01 * S), 0, 0],
            [sgn * (L.rInner - 0.01 * S), 0, 0],
            0.024 * S, matHardware, { embed: 0.018 * S, radialSeg: 8, parent: ringOuterPivot }
        );
    }

    // 4. Inner Gimbal Ring Pivot (Nested inside outer ring, X-Axis Counter-Spin, aoAxis: 'radial_x')
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerTorusGeo = new THREE.TorusGeometry(L.rInner, L.rInnerTube, 10, 28);
    innerTorusGeo.rotateX(Math.PI * 0.5);
    const innerRingMesh = markNamedPart(makeMesh('grav_inner_gimbal_ring', innerTorusGeo, matRingInner));
    ringInnerPivot.add(innerRingMesh);
    innerTorusGeo.dispose();

    const innerClampGeo = makeRoundedBox(0.08 * S, 0.085 * S, 0.08 * S, 0.016 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const clampNode = makeMesh(`grav_inner_clamp_${i + 1}`, innerClampGeo, matDarkFrame);
        clampNode.position.set(Math.cos(ang) * L.rInner, 0, Math.sin(ang) * L.rInner);
        clampNode.rotation.y = -ang;
        ringInnerPivot.add(clampNode);
    }
    innerClampGeo.dispose();

    // 5. Levitating Gravitational Singularity Core (`core_pivot` Hardware Contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 0.85 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)));
    const coreMesh = markNamedPart(makeMesh('grav_singularity_core', coreGeo, matSingularity));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.24, 0.016 * S, 8, 24);
    coreRingGeo.rotateX(Math.PI * 0.5);
    const coreRing = makeMesh('grav_singularity_halo', coreRingGeo, matGlow, false);
    coreRing.rotation.z = 0.28;
    coreRing.userData.allowFloat = true;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const coreShellGeo = new THREE.SphereGeometry(L.rCore * 1.14, 16, 12);
    const coreShell = makeMesh('grav_singularity_lens', coreShellGeo, matGlass, false);
    coreShell.userData.allowFloat = true;
    corePivot.add(coreShell);
    coreShellGeo.dispose();

    // 6. Structure Knob 1: Optional Containment Field Stabilizer Fins & Top Collector Spire
    if (L.hasContainmentCage) {
        const rFinBase = L.rOuter + 0.22 * S;
        const finBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.34 * S, 0.14 * S, 0.016 * S, 2, 2.4));
        const finTipGeo = makeRoundedBox(0.036 * S, 0.06 * S, 0.06 * S, 0.008 * S, 1, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
            const finGroup = makeOffsetGroup(animGroup, `grav_field_fin_${i + 1}`, {
                rot: [0, -ang + Math.PI * 0.5, 0],
                pos: [Math.cos(ang) * rFinBase, L.plinthTopY + 0.13 * S, Math.sin(ang) * rFinBase]
            });
            const finMesh = makeMesh(`grav_stabilizer_fin_${i + 1}`, finBodyGeo, matDarkFrame);
            finMesh.rotation.x = 0.24;
            finGroup.add(finMesh);
            const tipMesh = makeMesh(`grav_stabilizer_tip_${i + 1}`, finTipGeo, matGlow, false);
            tipMesh.position.set(0, 0.16 * S, -0.04 * S);
            finGroup.add(tipMesh);
        }
        finBodyGeo.dispose();
        finTipGeo.dispose();

        // Top gravimetric collector spire with cooling collar rings & beacon
        const spireGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.095 * S, 0.08 * S],
            [0.055 * S, 0.24 * S], [0.04 * S, 0.34 * S], [0, 0.36 * S]
        ], 12);
        const spire = markNamedPart(makeMesh('grav_collector_spire', spireGeo, matDarkFrame));
        spire.position.set(0, L.crownY + 0.12 * S, 0);
        animGroup.add(spire);
        spireGeo.dispose();

        const collarGeo = new THREE.TorusGeometry(0.105 * S, 0.016 * S, 8, 16);
        collarGeo.rotateX(Math.PI * 0.5);
        for (let c = 0; c < 2; c++) {
            const collar = makeMesh(`grav_spire_collar_${c + 1}`, collarGeo, matHardware);
            collar.position.set(0, L.crownY + 0.19 * S + c * 0.08 * S, 0);
            animGroup.add(collar);
        }
        collarGeo.dispose();

        const spireBeaconGeo = new THREE.SphereGeometry(0.048 * S, 10, 8);
        const spireBeacon = makeMesh('grav_spire_beacon', spireBeaconGeo, matGlow, false);
        spireBeacon.position.set(0, L.crownY + 0.49 * S, 0);
        animGroup.add(spireBeacon);
        spireBeaconGeo.dispose();
    }

    // 7. Structure Knob 2: Asymmetric Telemetry Console (+X/+Z) & Coolant Capacitor (-X/-Z)
    if (L.hasTelemetryConsole) {
        const consoleGroup = makeOffsetGroup(animGroup, 'grav_telemetry_console_grp', {
            rot: [0, 0.48, 0],
            pos: [L.baseW * 0.34, L.baseH - 0.01 * S, L.baseD * 0.36]
        });
        const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.48 * S, 0.20 * S, 0.022 * S, 2, 2.4));
        const ped = markNamedPart(makeMesh('grav_console_pedestal', pedGeo, matDarkFrame));
        ped.position.set(0, 0.24 * S, 0);
        consoleGroup.add(ped);
        pedGeo.dispose();

        const screenHousingGeo = makeRecessedPanel(0.32 * S, 0.24 * S, 0.08 * S, 0.026 * S, 0.028 * S, 0.012 * S, { face: '+z' });
        const screenHousing = markNamedPart(makeMesh('grav_console_head', screenHousingGeo, matHousing));
        screenHousing.position.set(0, 0.54 * S, 0.03 * S);
        screenHousing.rotation.x = -0.34;
        consoleGroup.add(screenHousing);
        screenHousingGeo.dispose();

        const matScreen = makeCanvasDecal('mat_grav_telemetry_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0A121C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1E3A52';
            ctx2d.lineWidth = 2;
            for (let gx = 48; gx < w; gx += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(gx, 20); ctx2d.lineTo(gx, h - 20); ctx2d.stroke();
            }
            for (let gy = 48; gy < h; gy += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(20, gy); ctx2d.lineTo(w - 20, gy); ctx2d.stroke();
            }
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            for (let x = 28; x <= w - 28; x += 6) {
                const t = (x - 28) / (w - 56);
                const y = h * 0.54 + Math.sin(t * Math.PI * 4) * 44 * Math.sin(t * Math.PI);
                if (x === 28) ctx2d.moveTo(x, y);
                else ctx2d.lineTo(x, y);
            }
            ctx2d.stroke();
            ctx2d.fillStyle = '#E6F1FF';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('G-WELL: 1.00G', 28, 46, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('GIMBAL SYNC: NOMINAL', 28, h - 26, w - 56);
        }, { width: 512, height: 320, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
        mountSurfaceDecal('grav_console_screen', screenHousing, matScreen, [0.25 * S, 0.17 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: screenHousing
        });

        // Opposite rear-left coolant capacitor tank with circular pressure gauge
        const capX = -L.baseW * 0.37;
        const capZ = -L.baseD * 0.34;
        const capGeo = makeLatheProfile([
            [0, 0], [0.135 * S, 0], [0.145 * S, 0.04 * S],
            [0.145 * S, 0.44 * S], [0.125 * S, 0.49 * S], [0, 0.50 * S]
        ], 14);
        const capTank = markNamedPart(makeMesh('grav_coolant_capacitor', capGeo, matHousing));
        capTank.position.set(capX, L.baseH - 0.01 * S, capZ);
        animGroup.add(capTank);
        capGeo.dispose();

        const capDialGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.03 * S], [0, 0.03 * S]], 14);
        capDialGeo.rotateX(Math.PI * 0.5);
        const capDial = makeMesh('grav_capacitor_gauge_body', capDialGeo, matHardware);
        capDial.position.set(capX, L.baseH + 0.32 * S, capZ - 0.13 * S);
        animGroup.add(capDial);
        capDialGeo.dispose();

        const matGauge = makeCanvasDecal('mat_grav_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141A24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.75, h * 0.30); ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.10 });
        mountSurfaceDecal('grav_capacitor_gauge_face', capDial, matGauge, [0.115 * S, 0.115 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Curved braided conduit linking capacitor to upper deck
        const conduitGeo = makeTaperedTube([
            [capX + 0.06 * S, L.baseH + 0.42 * S, capZ + 0.06 * S],
            [capX + 0.14 * S, L.baseH + 0.48 * S, capZ + 0.16 * S],
            [capX + 0.18 * S, L.plinthTopY - 0.02 * S, capZ + 0.22 * S]
        ], 0.028 * S, 10, 8, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh('grav_capacitor_conduit', conduitGeo, matDarkFrame));
        conduitGeo.dispose();
    }

    // 8. Standard Pipe Port Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.deckW * 0.47 + 0.19 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.deckW * 0.47 + 0.19 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, upperDeck], { name: 'col_grav_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addCollider({
        name: 'col_grav_chamber',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.coreY, 0],
        radius: L.yokeHalfX + 0.08 * S,
        height: (L.crownY - L.plinthTopY) + 0.20 * S,
        axis: 'y',
        layer: 'mechanism'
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