// Asset: coilover_suspension_strut | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'coilover_suspension_strut',
    name: 'Coilover Suspension Strut',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'telescoping_damper'],
    sceneTags: ['coilover', 'suspension', 'strut', 'damper', 'automotive', 'racing', 'machinery', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'track_gold', options: ['track_gold', 'crimson_race', 'cobalt_spec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilTurns: { type: 'number', group: 'proportion', default: 7, min: 5, max: 9, step: 1 },
        compression: { type: 'number', group: 'proportion', default: 0.15, min: 0.0, max: 0.45, step: 0.05 },
        hasPiggyback: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Track Gold Piggyback',
            values: { colorway: 'track_gold', accentColor: '', coilTurns: 7, compression: 0.15, hasPiggyback: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Monotube',
            values: { colorway: 'crimson_race', accentColor: '', coilTurns: 5, compression: 0.0, hasPiggyback: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 9-Coil Endurance',
            values: { colorway: 'cobalt_spec', accentColor: '', coilTurns: 9, compression: 0.25, hasPiggyback: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Spec',
            values: { colorway: 'track_gold', accentColor: '#00E5FF', coilTurns: 7, compression: 0.10, hasPiggyback: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Compressed Street Spec',
            values: { colorway: 'crimson_race', accentColor: '#FF9E2C', coilTurns: 6, compression: 0.35, hasPiggyback: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ventilated_brake_caliper_rotor', 'twin_scroll_turbocharger', 'hydraulic_floor_jack', 'cnc_machining_spindle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['track_gold', 'crimson_race', 'cobalt_spec'], 'track_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilTurns = clampInt(options.coilTurns, 5, 9, 7);
    const compression = clamp(options.compression, 0.0, 0.45, 0.15);
    const hasPiggyback = options.hasPiggyback !== undefined ? Boolean(options.hasPiggyback) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilTurns, compression, hasPiggyback, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        track_gold: { body: '#D4A24C', spring: '#E8B828', collar: '#C48A2C', clevis: '#2E343D', mount: '#3A414A', glow: '#00E5FF' },
        crimson_race: { body: '#525A66', spring: '#C93B4B', collar: '#A82A3A', clevis: '#282D35', mount: '#383F49', glow: '#FF9E2C' },
        cobalt_spec: { body: '#B8C4D0', spring: '#2F6FD6', collar: '#2558B0', clevis: '#2C323B', mount: '#2558B0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.track_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const maxStroke = 0.18 * S;
    const strokeOffset = compression * maxStroke;

    const L = strictLayout({
        S,
        coilTurns,
        compression,
        hasPiggyback,
        maxStroke,
        strokeOffset,
        clevisH: 0.18 * S,
        clevisW: 0.15 * S,
        clevisD: 0.12 * S,
        rBushing: 0.044 * S,
        rBody: 0.064 * S,
        rThreadOuter: 0.070 * S,
        rCollarOuter: 0.118 * S,
        rCollarInner: 0.098 * S,
        rCoilCenter: 0.106 * S,
        rWire: 0.0175 * S,
        rRod: 0.025 * S,
        rMountPlate: 0.152 * S,
        rDial: 0.036 * S,
        rRes: 0.056 * S,
        rGauge: 0.044 * S,
        bodyBotY: 0.17 * S,
        perchY: 0.36 * S,
        bodyTopY: 0.76 * S,
        springRestTopY: 0.94 * S,
        springBotY: 0.395 * S,
        springTopY: 0.94 * S - strokeOffset,
        topMountRestY: 1.04 * S,
        resX: 0.215 * S,
        resZ: -0.015 * S,
        resBotY: 0.24 * S,
        resTopY: 0.66 * S
    });

    const matBody = makeMat('mat_strut_body', 'metal_hardware', {
        color: pal.body, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matSpring = makeMat('mat_strut_spring', 'primary_surface', {
        color: pal.spring, roughness: 0.34, metalness: 0.16, clearcoat: 0.35, clearcoatRoughness: 0.24
    });
    const matCollarRot = makeMat('mat_strut_collar_rot', 'metal_hardware', {
        color: pal.collar, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matDialRot = makeMat('mat_strut_dial_rot', 'metal_hardware', {
        color: pal.collar, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y', microKind: 'knurled_grip'
    });
    const matClevis = makeMat('mat_strut_clevis', 'secondary_trim', {
        color: pal.clevis, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, weathering: roleProfile.weatheringPreset
    });
    const matMount = makeMat('mat_strut_mount', 'secondary_trim', {
        color: pal.mount, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.82
    });
    const matChrome = makeMat('mat_strut_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_strut_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBumpStop = makeMat('mat_strut_bumpstop', 'cloth_accent', {
        color: '#D8962E', roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_strut_telemetry', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.track_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_strut_body) matByName.mat_strut_body.color.set(p.body);
        if (matByName.mat_strut_spring) matByName.mat_strut_spring.color.set(p.spring);
        if (matByName.mat_strut_collar_rot) matByName.mat_strut_collar_rot.color.set(p.collar);
        if (matByName.mat_strut_dial_rot) matByName.mat_strut_dial_rot.color.set(p.collar);
        if (matByName.mat_strut_clevis) matByName.mat_strut_clevis.color.set(p.clevis);
        if (matByName.mat_strut_mount) matByName.mat_strut_mount.color.set(p.mount);
        if (matByName.mat_strut_telemetry) {
            matByName.mat_strut_telemetry.color.set(g);
            setDayEmissive(matByName.mat_strut_telemetry, g, 0.28);
            setNightEmissive(matByName.mat_strut_telemetry, g, 1.55);
        }
    });

    // ---- 1. Lower Clevis Bracket, Elastomer Bushing & Brake Line Tab ----
    const clevisFoot = markNamedPart(makeMesh(
        'strut_clevis_foot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.clevisW * 1.18, 0.036 * S, L.clevisD * 1.12, 0.010 * S, 2, 2.5)),
        matClevis
    ));
    clevisFoot.position.set(0, 0.018 * S, 0);
    animGroup.add(clevisFoot);

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.145 * S, L.clevisD * 0.88, 0.010 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`strut_clevis_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matClevis);
        ear.position.set(sx * 0.056 * S, 0.095 * S, 0);
        animGroup.add(ear);
    }
    earGeo.dispose();

    const bushGeo = makeLatheProfile([
        [0, -0.044 * S], [L.rBushing, -0.044 * S], [L.rBushing, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(16, 12));
    bushGeo.rotateZ(Math.PI * 0.5);
    const bushing = markNamedPart(makeMesh('strut_bushing_rubber', bushGeo, matRubber));
    bushing.position.set(0, 0.095 * S, 0);
    animGroup.add(bushing);
    bushGeo.dispose();

    const sleeveGeo = makeLatheProfile([
        [0, -0.068 * S], [0.022 * S, -0.068 * S], [0.022 * S, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(12, 10));
    sleeveGeo.rotateZ(Math.PI * 0.5);
    const crushSleeve = makeMesh('strut_bushing_sleeve', sleeveGeo, matChrome);
    crushSleeve.position.set(0, 0.095 * S, 0);
    animGroup.add(crushSleeve);
    sleeveGeo.dispose();

    const clevisBoltGeo = makeLatheProfile([
        [0, -0.092 * S], [0.022 * S, -0.092 * S], [0.022 * S, -0.072 * S],
        [0.014 * S, -0.072 * S], [0.014 * S, 0.078 * S], [0, 0.078 * S]
    ], 8);
    clevisBoltGeo.rotateZ(Math.PI * 0.5);
    const clevisBolt = makeMesh('strut_clevis_bolt', clevisBoltGeo, matChrome);
    clevisBolt.position.set(0, 0.095 * S, 0);
    animGroup.add(clevisBolt);
    clevisBoltGeo.dispose();

    const clevisNut = makeMesh('strut_clevis_nut', makeRoundedBox(0.024 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.5), matChrome);
    clevisNut.position.set(0.084 * S, 0.095 * S, 0);
    animGroup.add(clevisNut);

    const lowerCollarGeo = makeLatheProfile([
        [0, 0], [0.076 * S, 0], [0.076 * S, 0.028 * S],
        [0.072 * S, 0.035 * S], [0.072 * S, 0.13 * S], [0, 0.13 * S]
    ], lodSeg(20, 14));
    const lowerCollar = markNamedPart(makeMesh('strut_lower_collar', lowerCollarGeo, matClevis));
    lowerCollar.position.set(0, 0.15 * S, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    // Asymmetric ABS / brake-line mounting bracket on -X
    const brakeTab = markNamedPart(makeMesh(
        'strut_brake_bracket',
        bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.044 * S, 0.034 * S, 0.008 * S, 2, 2.5)),
        matClevis
    ));
    brakeTab.position.set(-0.088 * S, 0.235 * S, 0.012 * S);
    animGroup.add(brakeTab);
    const brakeBolt = makeMesh('strut_brake_bolt', makeRoundedBox(0.018 * S, 0.020 * S, 0.044 * S, 0.004 * S, 1, 2.5), matChrome);
    brakeBolt.position.set(-0.112 * S, 0.235 * S, 0.012 * S);
    animGroup.add(brakeBolt);

    // Front anodized spec plate boss + 256px spec decal
    const specBoss = makeMesh('strut_spec_boss', makeRoundedBox(0.072 * S, 0.068 * S, 0.022 * S, 0.005 * S, 1, 2.5), matClevis);
    specBoss.position.set(0, 0.228 * S, 0.068 * S);
    animGroup.add(specBoss);

    const matSpecDecal = makeCanvasDecal('mat_strut_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.body;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.spring;
        ctx2d.fillRect(22, 24, w - 44, 42);
        ctx2d.fillStyle = '#141820';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OP3D PRO', w * 0.5, 55, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('12K / 32-WAY', w * 0.5, 118, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('N2 180 PSI', w * 0.5, 166, w - 40);
        ctx2d.fillStyle = '#8FA0B4';
        ctx2d.font = '18px monospace';
        ctx2d.fillText('SER-04-882', w * 0.5, 214, w - 40);
    }, {
        width: 256, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('strut_spec_plate', specBoss, matSpecDecal, [0.060 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. Threaded Damper Body & Upper Seal Head ----
    const bodyPairs = [[0, 0], [L.rBody, 0], [L.rBody, 0.08 * S]];
    const threadStart = 0.09 * S;
    const threadEnd = 0.45 * S;
    const threadCount = 14;
    const threadStep = (threadEnd - threadStart) / threadCount;
    for (let i = 0; i < threadCount; i++) {
        const y0 = threadStart + i * threadStep;
        bodyPairs.push([L.rThreadOuter, y0 + threadStep * 0.35]);
        bodyPairs.push([L.rBody * 0.96, y0 + threadStep * 0.85]);
    }
    bodyPairs.push([L.rBody, 0.47 * S], [L.rBody, 0.55 * S], [L.rBody * 0.88, 0.57 * S], [0, 0.57 * S]);

    const damperBodyGeo = makeLatheProfile(bodyPairs, lodSeg(22, 16));
    const damperBody = markNamedPart(makeMesh('strut_damper_body', damperBodyGeo, matBody));
    damperBody.position.set(0, L.bodyBotY, 0);
    animGroup.add(damperBody);
    damperBodyGeo.dispose();

    const sealHeadGeo = makeLatheProfile([
        [0, 0], [L.rBody * 0.94, 0], [L.rBody * 0.94, 0.032 * S],
        [L.rBody * 0.72, 0.044 * S], [L.rBody * 0.54, 0.044 * S], [L.rBody * 0.54, 0.056 * S], [0, 0.056 * S]
    ], lodSeg(18, 12));
    const sealHead = markNamedPart(makeMesh('strut_seal_head', sealHeadGeo, matClevis));
    sealHead.position.set(0, L.bodyTopY - 0.03 * S, 0);
    animGroup.add(sealHead);
    sealHeadGeo.dispose();

    // ---- 3. Rotary Anodized Spring Perch & Locking Collars (gear_pivot) ----
    const perchPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.perchY, 0], {
        role: 'preload_collar', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const lockRingPts = makeCogPoints(8, L.rCollarOuter * 0.92, L.rCollarInner * 0.90, 0.44);
    const lockRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockRingPts, 0.024 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
    const lockCollar = markNamedPart(makeMesh('strut_lock_collar', lockRingGeo, matCollarRot));
    lockCollar.position.set(0, -0.026 * S, 0);
    perchPivot.add(lockCollar);
    lockRingGeo.dispose();

    const perchPts = makeCogPoints(8, L.rCollarOuter, L.rCollarInner, 0.44);
    const perchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(perchPts, 0.032 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }));
    const perchCollar = markNamedPart(makeMesh('strut_perch_collar', perchGeo, matCollarRot));
    perchCollar.position.set(0, 0.008 * S, 0);
    perchPivot.add(perchCollar);
    perchGeo.dispose();

    const lowerIsoGeo = makeLatheProfile([
        [0, 0], [L.rCollarInner * 1.12, 0], [L.rCollarInner * 1.12, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(18, 12));
    const lowerIsolator = makeMesh('strut_lower_isolator', lowerIsoGeo, matRubber);
    lowerIsolator.position.set(0, 0.024 * S, 0);
    perchPivot.add(lowerIsolator);
    lowerIsoGeo.dispose();

    // ---- 4. Helical Coil Spring (Dynamic Turns & Compression) ----
    const springSamples = lodSeg(coilTurns * 14, 56);
    const springPts = [];
    const totalTurns = coilTurns + 0.8;
    const spanY = Math.max(0.18 * S, L.springTopY - L.springBotY);
    for (let i = 0; i <= springSamples; i++) {
        const u = i / springSamples;
        const angle = u * totalTurns * Math.PI * 2;
        // Flatten first 0.4 turn and last 0.4 turn so spring seats flush on perches
        let yFrac;
        if (u < 0.08) {
            yFrac = (u / 0.08) * 0.025;
        } else if (u > 0.92) {
            yFrac = 0.975 + ((u - 0.92) / 0.08) * 0.025;
        } else {
            yFrac = 0.025 + ((u - 0.08) / 0.84) * 0.95;
        }
        const y = L.springBotY + yFrac * spanY;
        springPts.push([Math.cos(angle) * L.rCoilCenter, y, Math.sin(angle) * L.rCoilCenter]);
    }
    const springGeo = makeTaperedTube(springPts, L.rWire, springSamples, lodSeg(8, 6), {
        profile: 'round', capEnds: true
    });
    const coilSpring = markNamedPart(makeMesh('strut_coil_spring', springGeo, matSpring));
    animGroup.add(coilSpring);
    springGeo.dispose();

    // ---- 5. Telescoping Piston Slide & Upper Camber Plate Assembly ----
    const pistonSlidePivot = markNamedPart(mountPivotAtLocal('piston_slide_pivot', animGroup, [0, L.topMountRestY, 0], {
        role: 'damper_compression', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-L.maxStroke, 0] }, defaultOpenRatio: compression
    }));
    const pistonSlideOffset = makeOffsetGroup(pistonSlidePivot, 'piston_slide_offset', {
        rot: [0, 0, 0], pos: [0, -L.strokeOffset, 0]
    });

    // Chrome piston shaft extends well into damper body (zero pull-out at 0% compression)
    const rodLen = 0.48 * S;
    const rodGeo = makeLatheProfile([
        [0, -rodLen], [L.rRod, -rodLen], [L.rRod, 0.04 * S], [0, 0.04 * S]
    ], lodSeg(16, 12));
    const pistonRod = markNamedPart(makeMesh('strut_piston_rod', rodGeo, matChrome));
    pistonSlideOffset.add(pistonRod);
    rodGeo.dispose();

    // Polyurethane progressive bump stop on piston shaft
    const bumpGeo = makeLatheProfile([
        [0, -0.22 * S], [0.036 * S, -0.22 * S], [0.046 * S, -0.195 * S],
        [0.034 * S, -0.17 * S], [0.048 * S, -0.145 * S], [0.034 * S, -0.12 * S],
        [0.044 * S, -0.098 * S], [0, -0.098 * S]
    ], lodSeg(16, 12));
    const bumpStop = markNamedPart(makeMesh('strut_bump_stop', bumpGeo, matBumpStop));
    pistonSlideOffset.add(bumpStop);
    bumpGeo.dispose();

    // Upper spring hat & rubber isolator
    const upperHatGeo = makeLatheProfile([
        [0, -0.112 * S], [L.rCollarOuter * 0.96, -0.112 * S], [L.rCollarOuter * 0.96, -0.088 * S],
        [L.rCollarInner * 0.72, -0.056 * S], [L.rCollarInner * 0.56, -0.022 * S], [0, -0.022 * S]
    ], lodSeg(20, 14));
    const upperHat = markNamedPart(makeMesh('strut_upper_hat', upperHatGeo, matMount));
    pistonSlideOffset.add(upperHat);
    upperHatGeo.dispose();

    const upperIsoGeo = makeLatheProfile([
        [0, -0.126 * S], [L.rCollarInner * 1.12, -0.126 * S], [L.rCollarInner * 1.12, -0.108 * S], [0, -0.108 * S]
    ], lodSeg(18, 12));
    const upperIsolator = makeMesh('strut_upper_isolator', upperIsoGeo, matRubber);
    pistonSlideOffset.add(upperIsolator);
    upperIsoGeo.dispose();

    // CNC Pillow-Ball Camber Plate (octagonal beveled top mount)
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rMountPlate, Math.sin(a) * L.rMountPlate]);
    }
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.036 * S, 0.006 * S, { axis: 'y', bevelSegments: 2 }));
    const camberPlate = markNamedPart(makeMesh('strut_camber_plate', plateGeo, matMount));
    camberPlate.position.set(0, -0.006 * S, 0);
    pistonSlideOffset.add(camberPlate);
    plateGeo.dispose();

    // Recessed camber adjustment slot bay on top (+Y) face
    const slotBayGeo = makeRecessedPanel(0.18 * S, 0.024 * S, 0.088 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
    const camberSlotBay = markNamedPart(makeMesh('strut_camber_slot_bay', slotBayGeo, matClevis));
    camberSlotBay.position.set(0, 0.014 * S, 0);
    pistonSlideOffset.add(camberSlotBay);
    slotBayGeo.dispose();

    // Central pillow-ball spherical bearing housing
    const pillowGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.026 * S],
        [0.046 * S, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(18, 12));
    const pillowHousing = markNamedPart(makeMesh('strut_pillow_housing', pillowGeo, matBody));
    pillowHousing.position.set(0, 0.014 * S, 0);
    pistonSlideOffset.add(pillowHousing);
    pillowGeo.dispose();

    // 4 Camber-lock hex bolts + 4 strut tower mounting studs
    const cBoltGeo = makeRoundedBox(0.020 * S, 0.018 * S, 0.020 * S, 0.004 * S, 1, 2.5);
    const studGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S],
        [0.009 * S, 0.014 * S], [0.009 * S, 0.048 * S], [0, 0.048 * S]
    ], 8);
    let idx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cb = makeMesh(`strut_camber_bolt_${idx}`, cBoltGeo, matChrome);
            cb.position.set(sx * 0.068 * S, 0.028 * S, sz * 0.030 * S);
            pistonSlideOffset.add(cb);

            const st = makeMesh(`strut_mount_stud_${idx}`, studGeo, matChrome);
            st.position.set(sx * 0.095 * S, 0.014 * S, sz * 0.088 * S);
            pistonSlideOffset.add(st);
            idx++;
        }
    }
    cBoltGeo.dispose();
    studGeo.dispose();

    // Top Rebound Damping Clicker Dial (rotor_pivot) + Telemetry Accent Ring
    const dialPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', pistonSlideOffset, [0, 0.052 * S, 0], {
        role: 'damping_adjuster', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const dialPts = makeCogPoints(12, L.rDial, L.rDial * 0.84, 0.48);
    const dialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dialPts, 0.032 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
    const reboundDial = markNamedPart(makeMesh('strut_rebound_dial', dialGeo, matDialRot));
    reboundDial.position.set(0, 0.014 * S, 0);
    dialPivot.add(reboundDial);
    dialGeo.dispose();

    const dialCapGeo = makeLatheProfile([
        [0, 0], [L.rDial * 0.62, 0], [L.rDial * 0.56, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(14, 10));
    const reboundCap = makeMesh('strut_rebound_cap', dialCapGeo, matChrome);
    reboundCap.position.set(0, 0.030 * S, 0);
    dialPivot.add(reboundCap);
    dialCapGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rDial * 0.96, 0.0055 * S, 8, lodSeg(18, 12));
    ringGeo.rotateX(Math.PI * 0.5);
    const telemetryRing = markNamedPart(makeMesh('strut_telemetry_ring', ringGeo, matGlow, false));
    telemetryRing.position.set(0, 0.048 * S, 0);
    pistonSlideOffset.add(telemetryRing);
    ringGeo.dispose();

    // ---- 6. Optional External Nitrogen Piggyback Reservoir Assembly ----
    let resGroup = null;
    if (hasPiggyback) {
        resGroup = makeGroup('strut_piggyback_group');
        animGroup.add(resGroup);

        // Lower CNC billet manifold bridge connecting damper body to reservoir
        const bridge = markNamedPart(makeMesh(
            'strut_piggyback_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.068 * S, 0.076 * S, 0.010 * S, 2, 2.5)),
            matClevis
        ));
        bridge.position.set(L.resX * 0.52, L.resBotY + 0.045 * S, L.resZ);
        resGroup.add(bridge);

        // Upper clamp strap connecting reservoir to damper lower collar area
        const clampBar = makeMesh(
            'strut_piggyback_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.034 * S, 0.058 * S, 0.008 * S, 2, 2.5)),
            matClevis
        );
        clampBar.position.set(L.resX * 0.52, L.resBotY + 0.145 * S, L.resZ);
        resGroup.add(clampBar);

        const clampBoltGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.070 * S, 0.004 * S, 1, 2.5);
        for (const ox of [0.075 * S, 0.145 * S]) {
            const pb = makeMesh(`strut_clamp_bolt_${ox > 0.1 * S ? 'out' : 'in'}`, clampBoltGeo, matChrome);
            pb.position.set(ox, L.resBotY + 0.145 * S, L.resZ);
            resGroup.add(pb);
        }
        clampBoltGeo.dispose();

        // Finned aluminum nitrogen reservoir canister
        const resPairs = [[0, 0], [L.rRes * 0.88, 0], [L.rRes, 0.018 * S], [L.rRes, 0.14 * S]];
        const finCount = 5;
        const finStart = 0.16 * S;
        const finStep = 0.036 * S;
        for (let f = 0; f < finCount; f++) {
            const fy = finStart + f * finStep;
            resPairs.push([L.rRes * 1.12, fy + 0.006 * S]);
            resPairs.push([L.rRes * 1.12, fy + 0.018 * S]);
            resPairs.push([L.rRes * 0.94, fy + 0.024 * S]);
            resPairs.push([L.rRes * 0.94, fy + finStep]);
        }
        const resH = L.resTopY - L.resBotY;
        resPairs.push([L.rRes, resH - 0.025 * S], [L.rRes * 0.86, resH], [0, resH]);

        const resGeo = makeLatheProfile(resPairs, lodSeg(20, 14));
        const resCanister = markNamedPart(makeMesh('strut_piggyback_canister', resGeo, matBody));
        resCanister.position.set(L.resX, L.resBotY, L.resZ);
        resGroup.add(resCanister);
        resGeo.dispose();

        // Bottom Schrader nitrogen fill valve cap
        const valveGeo = makeLatheProfile([
            [0, -0.028 * S], [0.018 * S, -0.028 * S], [0.018 * S, 0.01 * S], [0, 0.01 * S]
        ], 10);
        const valveCap = makeMesh('strut_n2_valve_cap', valveGeo, matCollarRot);
        valveCap.position.set(L.resX, L.resBotY, L.resZ);
        resGroup.add(valveCap);
        valveGeo.dispose();

        // Top compression clicker dial on reservoir (comp_dial_pivot)
        const compPivot = markNamedPart(mountPivotAtLocal('comp_dial_pivot', resGroup, [L.resX, L.resTopY + 0.006 * S, L.resZ], {
            role: 'compression_adjuster', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const compDialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.030 * S, 0.025 * S, 0.46), 0.026 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }));
        const compDial = markNamedPart(makeMesh('strut_comp_dial', compDialGeo, matDialRot));
        compDial.position.set(0, 0.010 * S, 0);
        compPivot.add(compDial);
        compDialGeo.dispose();

        // Front-facing circular analog nitrogen pressure gauge pod (+Z cap)
        const gaugeGeo = makeLatheProfile([
            [0, -0.026 * S], [L.rGauge, -0.026 * S], [L.rGauge, 0.018 * S],
            [L.rGauge * 0.92, 0.024 * S], [0, 0.024 * S]
        ], lodSeg(18, 12));
        gaugeGeo.rotateX(Math.PI * 0.5);
        const gaugePod = markNamedPart(makeMesh('strut_pressure_gauge_pod', gaugeGeo, matClevis));
        gaugePod.position.set(L.resX, L.resBotY + 0.088 * S, L.resZ + L.rRes + 0.012 * S);
        resGroup.add(gaugePod);
        gaugeGeo.dispose();

        const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.92, 0.0065 * S, 8, lodSeg(18, 12));
        const gaugeRim = makeMesh('strut_gauge_bezel', gaugeRimGeo, matChrome);
        gaugeRim.position.set(L.resX, L.resBotY + 0.088 * S, L.resZ + L.rRes + 0.036 * S);
        resGroup.add(gaugeRim);
        gaugeRimGeo.dispose();

        const matGaugeDecal = makeCanvasDecal('mat_strut_n2_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF3B6B';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.48);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.28);
            ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('strut_pressure_gauge_face', gaugePod, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: resGroup
        });

        // Rear braided bypass hose for Back 3/4 silhouette detail
        const hosePts = [
            [0.04 * S, L.resBotY + 0.05 * S, -0.042 * S],
            [0.10 * S, L.resBotY + 0.14 * S, -0.095 * S],
            [0.18 * S, L.resTopY - 0.10 * S, -0.088 * S],
            [L.resX, L.resTopY - 0.045 * S, L.resZ - 0.036 * S]
        ];
        const hoseGeo = makeTaperedTube(hosePts, 0.012 * S, lodSeg(16, 10), 8, { profile: 'round', capEnds: true });
        const bypassHose = markNamedPart(makeMesh('strut_bypass_hose', hoseGeo, matRubber));
        resGroup.add(bypassHose);
        hoseGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.125 * S, 0.235 * S, 0.012 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [hasPiggyback ? L.resX + L.rRes : L.rBody, 0.285 * S, L.resZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([clevisFoot, damperBody, coilSpring, camberPlate], {
        name: 'col_strut_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism'
    });
    if (resGroup) {
        addAutoCollider(resGroup, {
            name: 'col_strut_piggyback', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism'
        });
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