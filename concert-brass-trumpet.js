// Asset: concert_brass_trumpet | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Concert Bb Brass Trumpet with articulated piston valves, prismatic main tuning slide,
// hinged water-key lever, optional straight mute, and velvet-lined stage display cradle.

export const meta = {
    id: 'concert_brass_trumpet',
    name: 'Concert Brass Trumpet',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'tuning_slide', 'piston_valves', 'stage_display'],
    sceneTags: ['trumpet', 'brass', 'music', 'instrument', 'jazz', 'orchestra', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_brass', options: ['golden_brass', 'silver_concert', 'rose_jazz'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        hasMute: { type: 'boolean', group: 'structure', default: false },
        slideExtend: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Concert Trumpet', values: { colorway: 'golden_brass', accentColor: '', bellFlare: 1.0, hasStand: true, hasMute: false, slideExtend: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Solo Trumpet', values: { colorway: 'golden_brass', accentColor: '', bellFlare: 0.85, hasStand: false, hasMute: false, slideExtend: 0.0, nightMode: false } },
        grand_max: { label: 'Symphonic Muted Display', values: { colorway: 'rose_jazz', accentColor: '', bellFlare: 1.20, hasStand: true, hasMute: true, slideExtend: 0.6, nightMode: false } },
        night_or_state: { label: 'Jazz Club Spotlight', values: { colorway: 'golden_brass', accentColor: '#FF9E2C', bellFlare: 1.05, hasStand: true, hasMute: false, slideExtend: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Silver Muted Soloist', values: { colorway: 'silver_concert', accentColor: '#00E5FF', bellFlare: 1.10, hasStand: false, hasMute: true, slideExtend: 0.8, nightMode: false } }
    },
    relatedAssets: ['stage_music_stand', 'concert_grand_piano', 'vintage_ribbon_microphone', 'acoustic_cello_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        mountOnBounds, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_brass', 'silver_concert', 'rose_jazz'], 'golden_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellFlare = clamp(options.bellFlare, 0.85, 1.20, 1.0);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const hasMute = options.hasMute !== undefined ? Boolean(options.hasMute) : false;
    const slideExtend = clamp(options.slideExtend, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bellFlare, hasStand, hasMute, slideExtend, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_brass: { brass: '#DFB048', trim: '#C6D0D8', pearl: '#F6F3EA', velvet: '#8C2332', plinth: '#3B281E', mute: '#C97B4B', glow: '#FF9E2C' },
        silver_concert: { brass: '#CDD6E0', trim: '#E2B456', pearl: '#F2F6FA', velvet: '#1F3B6E', plinth: '#2A2E36', mute: '#B8C2CC', glow: '#00E5FF' },
        rose_jazz: { brass: '#D48A62', trim: '#DFB048', pearl: '#FFF4E8', velvet: '#4E1D3B', plinth: '#4A3022', mute: '#D8A24A', glow: '#FF6B4A' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = 1.0;
    const L = strictLayout({
        S,
        bellFlare,
        bellX: 0.024 * S,
        bellY: 0.258 * S,
        bellStartZ: 0.095 * S,
        bellLen: 0.225 * S,
        bellRimZ: 0.320 * S,
        rBellRim: 0.076 * bellFlare * S,
        leadX: -0.024 * S,
        leadY: 0.168 * S,
        slideReturnY: 0.206 * S,
        mpStartZ: -0.312 * S,
        slideBaseZ: 0.130 * S,
        slideStroke: 0.042 * S,
        rTube: 0.0112 * S,
        rSlideOuter: 0.0126 * S,
        rValve: 0.0185 * S,
        valveH: 0.146 * S,
        valveMidY: 0.208 * S,
        zValve1: -0.052 * S,
        zValve2: -0.008 * S,
        zValve3: 0.036 * S,
        valveStroke: 0.020 * S,
        plinthW: 0.36 * S,
        plinthH: 0.044 * S,
        plinthD: 0.18 * S,
        footH: 0.010 * S,
        plinthCenterZ: 0.005 * S
    });

    const matBrass = makeMat('mat_trumpet_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        clearcoat: 0.32, clearcoatRoughness: 0.18, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_trumpet_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPearl = makeMat('mat_trumpet_pearl', 'secondary_trim', {
        color: pal.pearl, roughness: 0.12, metalness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.10
    });
    const matCork = makeMat('mat_trumpet_cork', 'wood_natural', {
        color: '#B88958', roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_stand_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.70, metalness: 0.03
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: '#2A2E35', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMute = makeMat('mat_trumpet_mute', 'metal_hardware', {
        color: pal.mute, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_trumpet_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#C99B3E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B281E';
        ctx.lineWidth = Math.max(4, w * 0.012);
        ctx.strokeRect(14, 10, w - 28, h - 20);
        ctx.fillStyle = '#241811';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.fillText('CONCERT Bb TRUMPET', w * 0.5, h * 0.38, w * 0.84);
        ctx.font = `600 ${Math.round(h * 0.21)}px sans-serif`;
        ctx.fillText('STUDIO BRASS EDITION', w * 0.5, h * 0.72, w * 0.78);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trumpet_brass) matByName.mat_trumpet_brass.color.set(p.brass);
        if (matByName.mat_trumpet_trim) matByName.mat_trumpet_trim.color.set(p.trim);
        if (matByName.mat_trumpet_pearl) matByName.mat_trumpet_pearl.color.set(p.pearl);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_stand_plinth) matByName.mat_stand_plinth.color.set(p.plinth);
        if (matByName.mat_trumpet_mute) matByName.mat_trumpet_mute.color.set(p.mute);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.18);
            setNightEmissive(matByName.mat_stage_glow, g, 1.45);
        }
    });

    const trumpetGroup = makeGroup('trumpet_body_group');
    animGroup.add(trumpetGroup);

    // 1. Primary Sculpted Bell (Watertight Double-Walled Exponential Horn)
    const bellGeo = makeLatheProfile([
        [0, 0],
        [L.rTube, 0],
        [0.0124 * S, 0.055 * S],
        [0.0158 * S, 0.105 * S],
        [0.0225 * S, 0.145 * S],
        [0.0345 * S, 0.178 * S],
        [0.0525 * S, 0.204 * S],
        [L.rBellRim * 0.96, 0.219 * S],
        [L.rBellRim, 0.223 * S],
        [L.rBellRim * 1.025, 0.225 * S],
        [L.rBellRim * 0.995, 0.228 * S],
        [L.rBellRim * 0.93, 0.224 * S],
        [0.048 * S, 0.203 * S],
        [0.030 * S, 0.175 * S],
        [0.018 * S, 0.140 * S],
        [0.010 * S, 0.092 * S],
        [0, 0.082 * S]
    ], 24);
    const bellMesh = markNamedPart(makeMesh('trumpet_bell', bellGeo, matBrass));
    bellMesh.rotation.x = Math.PI * 0.5;
    bellMesh.position.set(L.bellX, L.bellY, L.bellStartZ);
    trumpetGroup.add(bellMesh);
    bellGeo.dispose();

    // Upper Bell Pipe & Rear Bell Bow curving into Valve 1
    const bellPipeGeo = makeTaperedTube([
        [L.bellX, L.bellY, -0.072 * S],
        [L.bellX, L.bellY, 0.015 * S],
        [L.bellX, L.bellY, L.bellStartZ + 0.016 * S]
    ], L.rTube, 12, 12);
    const bellPipe = markNamedPart(makeMesh('trumpet_bell_pipe', bellPipeGeo, matBrass));
    trumpetGroup.add(bellPipe);
    bellPipeGeo.dispose();

    const bellBowGeo = makeTaperedTube([
        [L.bellX, L.bellY, -0.068 * S],
        [L.bellX, L.bellY, -0.128 * S],
        [L.bellX * 0.85, L.bellY - 0.014 * S, -0.158 * S],
        [L.bellX * 0.45, L.bellY - 0.042 * S, -0.162 * S],
        [L.bellX * 0.15, L.valveMidY - 0.012 * S, -0.132 * S],
        [0, L.valveMidY - 0.012 * S, L.zValve1]
    ], L.rTube, 20, 12);
    const bellBow = markNamedPart(makeMesh('trumpet_bell_bow', bellBowGeo, matBrass));
    trumpetGroup.add(bellBow);
    bellBowGeo.dispose();

    // 2. Sculpted Mouthpiece, Receiver & Leadpipe
    const mpGeo = makeLatheProfile([
        [0, 0.016 * S],
        [0.011 * S, 0.018 * S],
        [0.0148 * S, 0.004 * S],
        [0.0175 * S, 0],
        [0.0188 * S, 0.005 * S],
        [0.0162 * S, 0.014 * S],
        [0.0102 * S, 0.026 * S],
        [0.0068 * S, 0.036 * S],
        [0.0086 * S, 0.054 * S],
        [0.0098 * S, 0.096 * S],
        [0, 0.096 * S]
    ], 16);
    const mpMesh = markNamedPart(makeMesh('trumpet_mouthpiece', mpGeo, matTrim));
    mpMesh.rotation.x = Math.PI * 0.5;
    mpMesh.position.set(L.leadX, L.leadY, L.mpStartZ);
    trumpetGroup.add(mpMesh);
    mpGeo.dispose();

    const recvGeo = makeLatheProfile([
        [0, 0], [0.0142 * S, 0], [0.0156 * S, 0.008 * S],
        [0.0144 * S, 0.032 * S], [0.0128 * S, 0.046 * S], [0, 0.046 * S]
    ], 14);
    const recvMesh = markNamedPart(makeMesh('trumpet_mouthpiece_receiver', recvGeo, matTrim));
    recvMesh.rotation.x = Math.PI * 0.5;
    recvMesh.position.set(L.leadX, L.leadY, L.mpStartZ + 0.080 * S);
    trumpetGroup.add(recvMesh);
    recvGeo.dispose();

    const leadpipeGeo = makeTaperedTube([
        [L.leadX, L.leadY, L.mpStartZ + 0.118 * S],
        [L.leadX, L.leadY, -0.020 * S],
        [L.leadX, L.leadY, L.slideBaseZ + 0.012 * S]
    ], [0.0104 * S, 0.0110 * S, L.rTube], 14, 12);
    const leadpipe = markNamedPart(makeMesh('trumpet_leadpipe', leadpipeGeo, matBrass));
    trumpetGroup.add(leadpipe);
    leadpipeGeo.dispose();

    // Stationary Return Tube (Main Tuning Slide -> Valve 3)
    const returnPipeGeo = makeTaperedTube([
        [L.leadX, L.slideReturnY, L.slideBaseZ + 0.012 * S],
        [L.leadX, L.slideReturnY, 0.072 * S],
        [0, L.slideReturnY, L.zValve3]
    ], L.rTube, 12, 12);
    const returnPipe = makeMesh('trumpet_return_pipe', returnPipeGeo, matBrass);
    trumpetGroup.add(returnPipe);
    returnPipeGeo.dispose();

    // 3. Articulated Main Tuning Slide (prismatic_slide) + Hinged Water Key (lever_pivot)
    const innerSleeveGeo = makeLatheProfile([
        [0, 0], [0.0102 * S, 0], [0.0102 * S, 0.058 * S], [0, 0.058 * S]
    ], 10);
    for (const [idx, sy] of [L.leadY, L.slideReturnY].entries()) {
        const sleeve = makeMesh(`tuning_inner_sleeve_${idx + 1}`, innerSleeveGeo, matTrim);
        sleeve.rotation.x = Math.PI * 0.5;
        sleeve.position.set(L.leadX, sy, L.slideBaseZ - 0.004 * S);
        trumpetGroup.add(sleeve);
    }
    innerSleeveGeo.dispose();

    const tuningSlidePivot = markNamedPart(mountPivotAtLocal('tuning_slide_pivot', trumpetGroup, [L.leadX, L.leadY, L.slideBaseZ], {
        role: 'tuning_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.slideStroke] }, defaultOpenRatio: slideExtend
    }));
    const tuningSlideOff = makeOffsetGroup(tuningSlidePivot, 'tuning_slide_offset', { pos: [0, 0, slideExtend * L.slideStroke] });

    const dySlide = L.slideReturnY - L.leadY;
    const tuningCrookGeo = makeTaperedTube([
        [0, 0, 0],
        [0, 0, 0.054 * S],
        [0, dySlide * 0.18, 0.078 * S],
        [0, dySlide * 0.50, 0.084 * S],
        [0, dySlide * 0.82, 0.078 * S],
        [0, dySlide, 0.054 * S],
        [0, dySlide, 0]
    ], L.rSlideOuter, 20, 12);
    const tuningCrook = markNamedPart(makeMesh('trumpet_tuning_crook', tuningCrookGeo, matBrass));
    tuningSlideOff.add(tuningCrook);
    tuningCrookGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0144 * S, 0], [0.0148 * S, 0.006 * S], [0.0144 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    for (const [idx, sy] of [0, dySlide].entries()) {
        const fer = makeMesh(`tuning_ferrule_${idx + 1}`, ferruleGeo, matTrim);
        fer.rotation.x = Math.PI * 0.5;
        fer.position.set(0, sy, -0.002 * S);
        tuningSlideOff.add(fer);
    }
    ferruleGeo.dispose();

    makeStrutBetween('tuning_slide_brace', [0, 0, 0.036 * S], [0, dySlide, 0.036 * S], 0.0046 * S, matTrim, {
        parent: tuningSlideOff, embed: 0.006 * S
    });

    // Hinged Water Key (Spit Valve) on lower tuning crook
    const wkSaddle = makeMesh('water_key_saddle', makeRoundedBox(0.012 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5), matTrim);
    wkSaddle.position.set(0, -L.rSlideOuter - 0.002 * S, 0.036 * S);
    tuningSlideOff.add(wkSaddle);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', tuningSlideOff, [0, -L.rSlideOuter - 0.004 * S, 0.036 * S], {
        role: 'water_key_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-26, 0] }, defaultOpenRatio: 0
    }));
    const wkLeverGeo = makeTaperedTube([
        [0, 0, -0.018 * S],
        [0, -0.005 * S, -0.004 * S],
        [0, -0.003 * S, 0.022 * S],
        [0, 0.004 * S, 0.026 * S]
    ], 0.0028 * S, 10, 8);
    const wkLever = markNamedPart(makeMesh('water_key_lever', wkLeverGeo, matTrim));
    const wkCork = makeMesh('water_key_cork', new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.005 * S, 8), matCork);
    wkCork.position.set(0, 0.005 * S, 0.024 * S);
    leverPivot.add(wkLever, wkCork);
    wkLeverGeo.dispose();

    // 4. Three Piston Valve Casings + Articulated Valve Stems & Pearl Buttons
    const valveZList = [L.zValve1, L.zValve2, L.zValve3];
    const casingGeo = makeLatheProfile([
        [0, -L.valveH * 0.5],
        [L.rValve * 0.96, -L.valveH * 0.5],
        [L.rValve, -L.valveH * 0.44],
        [L.rValve, -L.valveH * 0.14],
        [L.rValve * 1.07, -L.valveH * 0.11],
        [L.rValve * 1.07, L.valveH * 0.11],
        [L.rValve, L.valveH * 0.14],
        [L.rValve, L.valveH * 0.44],
        [L.rValve * 0.96, L.valveH * 0.5],
        [0, L.valveH * 0.5]
    ], 16);
    const capBotGeo = makeLatheProfile([
        [0, 0], [L.rValve * 0.72, 0], [L.rValve * 1.08, 0.006 * S],
        [L.rValve * 1.08, 0.016 * S], [L.rValve * 0.92, 0.019 * S], [0, 0.019 * S]
    ], 14);
    const capTopGeo = makeLatheProfile([
        [0, 0], [L.rValve * 1.08, 0], [L.rValve * 1.08, 0.011 * S],
        [L.rValve * 0.68, 0.019 * S], [0.0072 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const stemGeo = makeLatheProfile([
        [0, 0], [0.0046 * S, 0], [0.0046 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const btnBezelGeo = makeLatheProfile([
        [0, 0], [0.0112 * S, 0.002 * S], [0.0124 * S, 0.007 * S],
        [0.0108 * S, 0.010 * S], [0, 0.008 * S]
    ], 14);
    const pearlGeo = makeLatheProfile([
        [0, 0], [0.0098 * S, 0], [0.0092 * S, 0.0036 * S], [0.0052 * S, 0.0056 * S], [0, 0.0062 * S]
    ], 14);

    const valveTopY = L.valveMidY + L.valveH * 0.5;
    const valveBotY = L.valveMidY - L.valveH * 0.5;
    const pressedRatios = [slideExtend > 0.25 ? 0.85 : 0, 0, slideExtend > 0.25 ? 0.85 : 0];

    for (const [idx, vz] of valveZList.entries()) {
        const num = idx + 1;
        const casing = markNamedPart(makeMesh(`valve_casing_${num}`, casingGeo, matBrass));
        casing.position.set(0, L.valveMidY, vz);
        const capBot = makeMesh(`valve_cap_bot_${num}`, capBotGeo, matTrim);
        capBot.position.set(0, valveBotY - 0.015 * S, vz);
        const capTop = makeMesh(`valve_cap_top_${num}`, capTopGeo, matTrim);
        capTop.position.set(0, valveTopY - 0.002 * S, vz);
        trumpetGroup.add(casing, capBot, capTop);

        const vPivot = markNamedPart(mountPivotAtLocal(`valve_${num}_pivot`, trumpetGroup, [0, valveTopY + 0.016 * S, vz], {
            role: 'piston_valve', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [-L.valveStroke, 0] }, defaultOpenRatio: pressedRatios[idx]
        }));
        const vOff = makeOffsetGroup(vPivot, `valve_${num}_offset`, { pos: [0, -pressedRatios[idx] * L.valveStroke, 0] });
        const stem = makeMesh(`valve_stem_${num}`, stemGeo, matTrim);
        const bezel = makeMesh(`valve_button_bezel_${num}`, btnBezelGeo, matBrass);
        bezel.position.set(0, 0.032 * S, 0);
        const pearl = makeMesh(`valve_button_pearl_${num}`, pearlGeo, matPearl);
        pearl.position.set(0, 0.038 * S, 0);
        vOff.add(stem, bezel, pearl);
    }
    casingGeo.dispose(); capBotGeo.dispose(); capTopGeo.dispose();
    stemGeo.dispose(); btnBezelGeo.dispose(); pearlGeo.dispose();

    // Inter-valve connecting bridges
    for (const zMid of [-0.030 * S, 0.014 * S]) {
        const bridge = makeMesh(`valve_bridge_${zMid < 0 ? '12' : '23'}`, makeRoundedBox(0.022 * S, 0.036 * S, 0.022 * S, 0.004 * S, 1, 2.4), matBrass);
        bridge.position.set(0, L.valveMidY, zMid);
        trumpetGroup.add(bridge);
    }

    // 5. Secondary Valve Slides, Thumb Saddle, 3rd-Valve Finger Ring & Pinky Hook
    const v1SlideGeo = makeTaperedTube([
        [0, L.valveMidY + 0.022 * S, L.zValve1],
        [-0.022 * S, L.valveMidY + 0.022 * S, L.zValve1 - 0.014 * S],
        [-0.028 * S, L.valveMidY + 0.022 * S, L.zValve1 - 0.068 * S],
        [-0.028 * S, L.valveMidY - 0.006 * S, L.zValve1 - 0.080 * S],
        [-0.022 * S, L.valveMidY - 0.018 * S, L.zValve1 - 0.056 * S],
        [0, L.valveMidY - 0.018 * S, L.zValve1]
    ], 0.0086 * S, 18, 10);
    const v1Slide = makeMesh('valve_1_slide', v1SlideGeo, matBrass);
    trumpetGroup.add(v1Slide);
    v1SlideGeo.dispose();

    const thumbSaddleGeo = makeTaperedTube([
        [-0.028 * S, L.valveMidY + 0.028 * S, L.zValve1 - 0.068 * S],
        [-0.038 * S, L.valveMidY + 0.048 * S, L.zValve1 - 0.068 * S],
        [-0.028 * S, L.valveMidY + 0.064 * S, L.zValve1 - 0.056 * S],
        [-0.016 * S, L.valveMidY + 0.052 * S, L.zValve1 - 0.048 * S]
    ], 0.0034 * S, 12, 8);
    const thumbSaddle = makeMesh('valve_1_thumb_saddle', thumbSaddleGeo, matTrim);
    trumpetGroup.add(thumbSaddle);
    thumbSaddleGeo.dispose();

    const v2SlideGeo = makeTaperedTube([
        [0, L.valveMidY + 0.014 * S, L.zValve2],
        [-0.034 * S, L.valveMidY + 0.014 * S, L.zValve2],
        [-0.046 * S, L.valveMidY, L.zValve2],
        [-0.034 * S, L.valveMidY - 0.014 * S, L.zValve2],
        [0, L.valveMidY - 0.014 * S, L.zValve2]
    ], 0.0082 * S, 14, 10);
    const v2Slide = makeMesh('valve_2_slide', v2SlideGeo, matBrass);
    const v2Nub = makeMesh('valve_2_pull_nub', new THREE.SphereGeometry(0.0055 * S, 8, 6), matTrim);
    v2Nub.position.set(-0.050 * S, L.valveMidY, L.zValve2);
    trumpetGroup.add(v2Slide, v2Nub);
    v2SlideGeo.dispose();

    const v3SlideGeo = makeTaperedTube([
        [0, L.valveMidY + 0.018 * S, L.zValve3],
        [0.024 * S, L.valveMidY + 0.018 * S, L.zValve3 + 0.016 * S],
        [0.032 * S, L.valveMidY + 0.018 * S, L.zValve3 + 0.088 * S],
        [0.032 * S, L.valveMidY - 0.002 * S, L.zValve3 + 0.102 * S],
        [0.024 * S, L.valveMidY - 0.018 * S, L.zValve3 + 0.084 * S],
        [0, L.valveMidY - 0.018 * S, L.zValve3]
    ], 0.0088 * S, 18, 10);
    const v3Slide = makeMesh('valve_3_slide', v3SlideGeo, matBrass);
    trumpetGroup.add(v3Slide);
    v3SlideGeo.dispose();

    const ringPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ringPts.push([0.046 * S + Math.cos(a) * 0.002 * S, L.valveMidY - 0.016 * S + Math.sin(a) * 0.016 * S, L.zValve3 + 0.068 * S + Math.cos(a) * 0.016 * S]);
    }
    const v3RingGeo = makeTaperedTube(ringPts, 0.0032 * S, 16, 8, { closed: true });
    const v3Ring = markNamedPart(makeMesh('valve_3_finger_ring', v3RingGeo, matTrim));
    trumpetGroup.add(v3Ring);
    v3RingGeo.dispose();
    makeStrutBetween('valve_3_ring_stem', [0.030 * S, L.valveMidY - 0.014 * S, L.zValve3 + 0.068 * S], [0.046 * S, L.valveMidY - 0.014 * S, L.zValve3 + 0.068 * S], 0.0035 * S, matTrim, { parent: trumpetGroup, embed: 0.004 * S });

    // Right-hand pinky finger hook on upper bell pipe
    const hookGeo = makeTaperedTube([
        [L.bellX, L.bellY + L.rTube * 0.7, 0.068 * S],
        [L.bellX, L.bellY + 0.034 * S, 0.070 * S],
        [L.bellX, L.bellY + 0.042 * S, 0.090 * S],
        [L.bellX, L.bellY + 0.028 * S, 0.104 * S],
        [L.bellX, L.bellY + 0.018 * S, 0.094 * S]
    ], 0.0036 * S, 14, 8);
    const pinkyHook = markNamedPart(makeMesh('trumpet_pinky_hook', hookGeo, matTrim));
    trumpetGroup.add(pinkyHook);
    hookGeo.dispose();

    // Structural Braces tying bell pipe, leadpipe, and valve cluster rigidly
    makeStrutBetween('brace_rear_main', [L.bellX, L.bellY, -0.098 * S], [L.leadX, L.leadY, -0.098 * S], 0.0052 * S, matTrim, { parent: trumpetGroup, embed: 0.008 * S });
    makeStrutBetween('brace_front_main', [L.bellX, L.bellY, 0.104 * S], [L.leadX, L.slideReturnY, 0.104 * S], 0.0052 * S, matTrim, { parent: trumpetGroup, embed: 0.008 * S });
    makeStrutBetween('brace_valve_bell', [0, L.valveMidY + 0.048 * S, L.zValve2], [L.bellX, L.bellY, L.zValve2], 0.0048 * S, matTrim, { parent: trumpetGroup, embed: 0.008 * S });
    makeStrutBetween('brace_valve_lead', [0, L.valveMidY - 0.042 * S, L.zValve2], [L.leadX, L.leadY, L.zValve2], 0.0048 * S, matTrim, { parent: trumpetGroup, embed: 0.008 * S });

    // 6. Optional Sculpted Straight Mute inside the Bell
    if (hasMute) {
        const muteGeo = makeLatheProfile([
            [0, 0],
            [0.012 * S, 0.004 * S],
            [0.017 * S, 0.022 * S],
            [0.024 * S, 0.055 * S],
            [0.040 * S, 0.108 * S],
            [0.056 * S, 0.148 * S],
            [0.054 * S, 0.164 * S],
            [0.044 * S, 0.172 * S],
            [0, 0.174 * S]
        ], 18);
        const muteMesh = markNamedPart(makeMesh('trumpet_straight_mute', muteGeo, matMute));
        muteMesh.rotation.x = Math.PI * 0.5;
        muteMesh.position.set(L.bellX, L.bellY, L.bellStartZ + 0.095 * S);
        trumpetGroup.add(muteMesh);
        muteGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.4;
            const corkStrip = makeMesh(`mute_cork_strip_${i + 1}`, makeRoundedBox(0.008 * S, 0.006 * S, 0.026 * S, 0.002 * S, 1, 2.4), matCork);
            corkStrip.position.set(
                L.bellX + Math.cos(ang) * 0.021 * S,
                L.bellY + Math.sin(ang) * 0.021 * S,
                L.bellStartZ + 0.125 * S
            );
            corkStrip.rotation.z = ang;
            trumpetGroup.add(corkStrip);
        }
    }

    // 7. Optional Velvet-Lined Stage Display Stand + Engraved Brass Plaque
    if (hasStand) {
        const standGroup = makeGroup('stage_stand_group');
        animGroup.add(standGroup);

        const plinthY = L.footH + L.plinthH * 0.5 - 0.002 * S;
        const plinthTopY = plinthY + L.plinthH * 0.5;
        const plinth = markNamedPart(makeMesh('stand_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.5)), matPlinth));
        plinth.position.set(0, plinthY, L.plinthCenterZ);
        standGroup.add(plinth);

        const trimPlate = makeMesh('stand_plinth_trim', makeRoundedBox(L.plinthW - 0.024 * S, 0.010 * S, L.plinthD - 0.024 * S, 0.004 * S, 1, 2.5), matBrass);
        trimPlate.position.set(0, plinthTopY + 0.003 * S, L.plinthCenterZ);
        standGroup.add(trimPlate);

        const rearRecess = makeMesh('stand_rear_panel', makeRecessedPanel(0.20 * S, 0.024 * S, 0.014 * S, 0.006 * S, 0.007 * S, 0.003 * S), matPlinth);
        rearRecess.rotation.y = Math.PI;
        rearRecess.position.set(0, plinthY, L.plinthCenterZ - L.plinthD * 0.5 - 0.002 * S);
        standGroup.add(rearRecess);

        const footlight = makeMesh('stand_stage_footlight', makeRoundedBox(L.plinthW * 0.58, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
        footlight.position.set(0, plinthTopY + 0.006 * S, L.plinthCenterZ + L.plinthD * 0.5 - 0.016 * S);
        standGroup.add(footlight);

        const footGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.018 * S, L.footH], [0, L.footH]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), 0, L.plinthCenterZ + sz * (L.plinthD * 0.5 - 0.032 * S));
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Front Engraved Nameplate Plaque via mountOnBounds + mountSurfaceDecal
        const plaqueFrame = markNamedPart(makeMesh('stand_nameplate_frame', makeRoundedBox(0.16 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass));
        mountOnBounds(plaqueFrame, plinth, '+z', 0.002 * S, [0, -0.002 * S, 0], standGroup);
        mountSurfaceDecal('stand_nameplate_decal', plaqueFrame, matPlaqueDecal, [0.146 * S, 0.020 * S], {
            face: '+z', surfaceOffset: 0.0025
        });

        // Two Brass Support Pillars + Velvet U-Cradle Forks cradling the leadpipe
        const flangeGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.008 * S], [0.011 * S, 0.014 * S], [0, 0.014 * S]], 12);
        const cradleZList = [-0.118 * S, 0.092 * S];
        for (const [idx, cz] of cradleZList.entries()) {
            const tag = idx === 0 ? 'rear' : 'front';
            const flange = makeMesh(`stand_pillar_flange_${tag}`, flangeGeo, matBrass);
            flange.position.set(L.leadX, plinthTopY + 0.004 * S, cz);
            standGroup.add(flange);

            const cradleBotY = L.leadY - L.rTube - 0.005 * S;
            makeStrutBetween(`stand_pillar_${tag}`, [L.leadX, plinthTopY + 0.004 * S, cz], [L.leadX, cradleBotY, cz], [0.0085 * S, 0.0068 * S], matBrass, {
                parent: standGroup, embed: 0.008 * S
            });

            const forkGeo = makeTaperedTube([
                [L.leadX - 0.018 * S, L.leadY + 0.006 * S, cz],
                [L.leadX - 0.015 * S, L.leadY - 0.010 * S, cz],
                [L.leadX, cradleBotY, cz],
                [L.leadX + 0.015 * S, L.leadY - 0.010 * S, cz],
                [L.leadX + 0.018 * S, L.leadY + 0.006 * S, cz]
            ], 0.0062 * S, 14, 10);
            const fork = makeMesh(`stand_velvet_cradle_${tag}`, forkGeo, matVelvet);
            standGroup.add(fork);
            forkGeo.dispose();
        }
        flangeGeo.dispose();

        addAutoCollider(standGroup, { name: 'col_trumpet_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // 8. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, L.valveMidY, L.zValve2], [0, 0, 0], { provides: 'tool', accepts: ['prop_small'] });
    addSocket('bell_fx', animGroup, [L.bellX, L.bellY, L.bellRimZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });
    addAutoCollider(trumpetGroup, { name: 'col_trumpet_body', type: 'box', parentNode: animGroup, layer: 'prop' });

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