// Asset: mandolin | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted F-style/A-style acoustic mandolin with 8 double-course strings, optional luthier A-frame stage stand & clip-on chromatic tuner.

export const meta = {
    id: 'mandolin',
    name: 'Artisan Acoustic Mandolin',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'acoustic_string'],
    sceneTags: ['mandolin', 'instrument', 'music', 'stage', 'acoustic', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunburst_spruce', options: ['sunburst_spruce', 'amber_maple', 'ebony_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyStyle: { type: 'select', group: 'structure', default: 'f_style', options: ['f_style', 'a_style'] },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        hasClipTuner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunburst F-5 Stage Hero',
            values: { colorway: 'sunburst_spruce', accentColor: '', bodyStyle: 'f_style', hasStageStand: true, hasClipTuner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Teardrop A-Style',
            values: { colorway: 'amber_maple', accentColor: '', bodyStyle: 'a_style', hasStageStand: false, hasClipTuner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ebony Concert',
            values: { colorway: 'ebony_gold', accentColor: '#FFD166', bodyStyle: 'f_style', hasStageStand: true, hasClipTuner: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Backstage Night Gig',
            values: { colorway: 'sunburst_spruce', accentColor: '#00E5FF', bodyStyle: 'f_style', hasStageStand: true, hasClipTuner: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Amber A-Style on Stand',
            values: { colorway: 'amber_maple', accentColor: '#FF9E2C', bodyStyle: 'a_style', hasStageStand: true, hasClipTuner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['acoustic_guitar_stand', 'wooden_music_stand', 'vintage_stage_microphone', 'concert_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunburst_spruce', 'amber_maple', 'ebony_gold'], 'sunburst_spruce');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyStyle = pick(options.bodyStyle, ['f_style', 'a_style'], 'f_style');
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const hasClipTuner = options.hasClipTuner !== undefined ? Boolean(options.hasClipTuner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyStyle, hasStageStand, hasClipTuner, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunburst_spruce: {
            top: '#B86A2E', body: '#6B3618', ebony: '#231D1A', binding: '#F5E6C8',
            brass: '#D4A24C', standWood: '#5A341C', guard: '#4E2216', glow: '#00E5FF'
        },
        amber_maple: {
            top: '#DFA454', body: '#9C622B', ebony: '#2C221C', binding: '#FFF4DC',
            brass: '#CCA04A', standWood: '#734824', guard: '#6A2E1A', glow: '#FF9E2C'
        },
        ebony_gold: {
            top: '#2C2826', body: '#1E1B1A', ebony: '#161414', binding: '#EAD7B0',
            brass: '#E2B455', standWood: '#3A2820', guard: '#3B2820', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunburst_spruce;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyH: 0.356 * S,
        bodyW: 0.312 * S,
        bodyD: 0.084 * S,
        plateThick: 0.016 * S,
        topFaceZ: 0.052 * S,
        backFaceZ: -0.052 * S,
        neckLen: 0.258 * S,
        neckBaseY: 0.166 * S,
        nutY: 0.424 * S,
        neckMidY: 0.295 * S,
        neckWBase: 0.048 * S,
        neckWNut: 0.036 * S,
        neckD: 0.026 * S,
        fretboardThick: 0.010 * S,
        headLen: 0.155 * S,
        headW: 0.078 * S,
        headD: 0.018 * S,
        bridgeY: -0.058 * S,
        tailpieceY: -0.172 * S,
        standLiftY: hasStageStand ? 0.275 * S : 0.195 * S,
        standTiltX: hasStageStand ? -0.19 : 0.0,
        standFootW: 0.155 * S,
        standFootZFront: 0.145 * S,
        standFootZRear: -0.165 * S,
        standApexY: 0.430 * S,
        standApexZ: -0.085 * S
    });

    const matTop = makeMat('mat_mandolin_top', 'wood_natural', {
        color: pal.top, roughness: 0.44, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBody = makeMat('mat_mandolin_body', 'primary_surface', {
        color: pal.body, roughness: 0.66, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matEbony = makeMat('mat_mandolin_ebony', 'secondary_trim', {
        color: pal.ebony, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matGuard = makeMat('mat_mandolin_guard', 'secondary_trim', {
        color: pal.guard, roughness: 0.34, metalness: 0.06
    });
    const matBinding = makeMat('mat_mandolin_binding', 'cloth_accent', {
        color: pal.binding, roughness: 0.38, metalness: 0.04
    });
    const matBrass = makeMat('mat_mandolin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrings = makeMat('mat_mandolin_strings', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCavity = makeMat('mat_mandolin_cavity', 'stone_mineral', {
        color: '#17110E', roughness: 0.92, metalness: 0.0
    });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.standWood, roughness: 0.70, metalness: 0.02, microKind: 'wood'
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: '#262930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_tuner_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHeadDecal = makeCanvasDecal('mat_headstock_inlay', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F5E6C8';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.62, h * 0.36);
        ctx.lineTo(w * 0.5, h * 0.54);
        ctx.lineTo(w * 0.38, h * 0.36);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.36, w * 0.065, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F5E6C8';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN', w * 0.5, h * 0.76, w * 0.82);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25, alphaTest: 0.35 });

    const matTunerScreen = makeCanvasDecal('mat_tuner_screen', (ctx, w, h) => {
        ctx.fillStyle = '#121820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3A4A';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#38E8A0';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.80, w * 0.34, Math.PI * 1.18, Math.PI * 1.82);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.5, h * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('G', w * 0.5, h * 0.62, w * 0.60);
        ctx.fillStyle = '#9BC4D8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('440Hz', w * 0.5, h * 0.87, w * 0.72);
    }, {
        width: 256, height: 192, roughness: 0.16, metalness: 0.08,
        transparent: false,
        dayEmissive: '#38E8A0', dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunburst_spruce;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mandolin_top) matByName.mat_mandolin_top.color.set(p.top);
        if (matByName.mat_mandolin_body) matByName.mat_mandolin_body.color.set(p.body);
        if (matByName.mat_mandolin_ebony) matByName.mat_mandolin_ebony.color.set(p.ebony);
        if (matByName.mat_mandolin_guard) matByName.mat_mandolin_guard.color.set(p.guard);
        if (matByName.mat_mandolin_binding) matByName.mat_mandolin_binding.color.set(p.binding);
        if (matByName.mat_mandolin_brass) matByName.mat_mandolin_brass.color.set(p.brass);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
        if (matByName.mat_tuner_glow) {
            matByName.mat_tuner_glow.color.set(g);
            setDayEmissive(matByName.mat_tuner_glow, g, 0.35);
            setNightEmissive(matByName.mat_tuner_glow, g, 1.55);
        }
        if (matByName.mat_tuner_screen) {
            setDayEmissive(matByName.mat_tuner_screen, '#38E8A0', 0.28);
            setNightEmissive(matByName.mat_tuner_screen, g, 1.35);
        }
    });

    const mandolinGroup = makeGroup('mandolin_instrument');
    mandolinGroup.position.set(0, L.standLiftY, hasStageStand ? 0.025 * S : 0);
    mandolinGroup.rotation.set(L.standTiltX, 0, 0);
    animGroup.add(mandolinGroup);

    const fStylePts = [
        [0, -0.180], [0.068, -0.175], [0.125, -0.145], [0.152, -0.095], [0.156, -0.040],
        [0.162, -0.015], [0.132, 0.012], [0.122, 0.068], [0.092, 0.122], [0.048, 0.162], [0.028, 0.176],
        [-0.028, 0.176], [-0.056, 0.162], [-0.105, 0.152], [-0.148, 0.132], [-0.164, 0.100],
        [-0.142, 0.072], [-0.118, 0.086], [-0.115, 0.048], [-0.148, 0.008],
        [-0.158, -0.042], [-0.152, -0.098], [-0.124, -0.146], [-0.068, -0.175]
    ].map(([x, y]) => [x * S, y * S]);

    const aStylePts = [
        [0, -0.180], [0.068, -0.174], [0.124, -0.142], [0.150, -0.088], [0.148, -0.022],
        [0.128, 0.048], [0.094, 0.112], [0.050, 0.158], [0.028, 0.176],
        [-0.028, 0.176], [-0.050, 0.158], [-0.094, 0.112], [-0.128, 0.048],
        [-0.148, -0.022], [-0.150, -0.088], [-0.124, -0.142], [-0.068, -0.174]
    ].map(([x, y]) => [x * S, y * S]);

    const bodyPts = bodyStyle === 'f_style' ? fStylePts : aStylePts;
    const platePts = bodyPts.map(([x, y]) => [x * 0.94, y * 0.94]);
    const bindPts = bodyPts.map(([x, y]) => [x * 1.015, y * 1.015]);

    const bodyRibs = markNamedPart(makeMesh(
        'mandolin_body_ribs',
        bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyD, 0.010 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true })),
        matBody
    ));
    mandolinGroup.add(bodyRibs);

    const soundboardTop = markNamedPart(makeMesh(
        'mandolin_soundboard_top',
        bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateThick, 0.007 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true })),
        matTop
    ));
    soundboardTop.position.set(0, 0, L.bodyD * 0.5 + 0.002 * S);
    mandolinGroup.add(soundboardTop);

    const carvedBack = markNamedPart(makeMesh(
        'mandolin_carved_back',
        bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateThick, 0.007 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true })),
        matBody
    ));
    carvedBack.position.set(0, 0, -L.bodyD * 0.5 - 0.002 * S);
    mandolinGroup.add(carvedBack);

    const frontBinding = makeMesh(
        'mandolin_binding_front',
        makeBeveledExtrude(bindPts, 0.009 * S, 0.003 * S, { axis: 'z', bevelSegments: 1, smoothBevel: true }),
        matBinding
    );
    frontBinding.position.set(0, 0, L.bodyD * 0.5 - 0.008 * S);
    const backBinding = makeMesh(
        'mandolin_binding_back',
        makeBeveledExtrude(bindPts, 0.009 * S, 0.003 * S, { axis: 'z', bevelSegments: 1, smoothBevel: true }),
        matBinding
    );
    backBinding.position.set(0, 0, -L.bodyD * 0.5 + 0.008 * S);
    mandolinGroup.add(frontBinding, backBinding);

    const backSeam = makeMesh('mandolin_back_seam_inlay', makeRoundedBox(0.010 * S, L.bodyH * 0.84, 0.008 * S, 0.003 * S, 1, 2.4), matBinding);
    backSeam.position.set(0, -0.004 * S, L.backFaceZ - 0.004 * S);
    mandolinGroup.add(backSeam);

    if (bodyStyle === 'f_style') {
        const scrollCurve = [
            [-0.122 * S, 0.088 * S, L.topFaceZ + 0.004 * S],
            [-0.145 * S, 0.112 * S, L.topFaceZ + 0.008 * S],
            [-0.132 * S, 0.132 * S, L.topFaceZ + 0.010 * S],
            [-0.112 * S, 0.118 * S, L.topFaceZ + 0.012 * S],
            [-0.120 * S, 0.104 * S, L.topFaceZ + 0.014 * S]
        ];
        const scrollVolute = markNamedPart(makeMesh(
            'mandolin_scroll_volute',
            makeTaperedTube(scrollCurve, [0.014 * S, 0.013 * S, 0.011 * S, 0.009 * S, 0.007 * S], 14, 8),
            matTop
        ));
        const scrollEye = makeMesh('mandolin_scroll_eye', new THREE.SphereGeometry(0.008 * S, 8, 6), matBinding);
        scrollEye.position.set(-0.120 * S, 0.104 * S, L.topFaceZ + 0.015 * S);
        mandolinGroup.add(scrollVolute, scrollEye);

        const fHolePts = [
            [-0.006, -0.044], [0.005, -0.042], [0.012, -0.022], [0.008, 0.006],
            [0.014, 0.032], [0.005, 0.046], [-0.005, 0.042], [-0.002, 0.018],
            [-0.010, -0.008], [-0.013, -0.032]
        ].map(([x, y]) => [x * S, y * S]);
        const fHoleGeo = makeBeveledExtrude(fHolePts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'bass' : 'treble';
            const fHole = markNamedPart(makeMesh(`mandolin_fhole_${tag}`, fHoleGeo, matCavity));
            fHole.position.set(sgn * 0.074 * S, -0.036 * S, L.topFaceZ + 0.001 * S);
            fHole.rotation.z = sgn * 0.22;
            if (sgn > 0) fHole.rotation.y = Math.PI;
            mandolinGroup.add(fHole);
        }
        fHoleGeo.dispose();
    } else {
        const ovalHoleGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.007 * S], [0, 0.007 * S]], 18);
        const ovalHole = markNamedPart(makeMesh('mandolin_oval_soundhole', ovalHoleGeo, matCavity));
        ovalHole.rotation.x = Math.PI * 0.5;
        ovalHole.scale.set(0.86, 1.0, 1.24);
        ovalHole.position.set(0, 0.034 * S, L.topFaceZ - 0.001 * S);
        const rosette = makeMesh('mandolin_rosette_ring', new THREE.TorusGeometry(0.038 * S, 0.0045 * S, 8, 22), matBinding);
        rosette.scale.set(0.86, 1.24, 1.0);
        rosette.position.set(0, 0.034 * S, L.topFaceZ + 0.005 * S);
        mandolinGroup.add(ovalHole, rosette);
        ovalHoleGeo.dispose();
    }

    const guardPts = [
        [0.022, 0.095], [0.048, 0.088], [0.098, 0.025], [0.118, -0.048],
        [0.086, -0.095], [0.048, -0.072], [0.034, -0.006], [0.024, 0.056]
    ].map(([x, y]) => [x * S, y * S]);
    const pickguard = markNamedPart(makeMesh(
        'mandolin_pickguard',
        bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.007 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1, smoothBevel: true })),
        matGuard
    ));
    pickguard.position.set(0.012 * S, -0.008 * S, L.topFaceZ + 0.015 * S);
    mandolinGroup.add(pickguard);
    makeStrutBetween('mandolin_guard_post_up', [0.056 * S, 0.056 * S, L.topFaceZ - 0.004 * S], [0.056 * S, 0.056 * S, L.topFaceZ + 0.014 * S], 0.0035 * S, matBrass, { parent: mandolinGroup });
    makeStrutBetween('mandolin_guard_post_low', [0.096 * S, -0.048 * S, L.topFaceZ - 0.004 * S], [0.096 * S, -0.048 * S, L.topFaceZ + 0.014 * S], 0.0035 * S, matBrass, { parent: mandolinGroup });

    const bridgeBase = markNamedPart(makeMesh('mandolin_bridge_base', bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.4)), matEbony));
    bridgeBase.position.set(0, L.bridgeY, L.topFaceZ + 0.008 * S);
    const bridgeSaddle = makeMesh('mandolin_bridge_saddle', makeRoundedBox(0.068 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4), matBinding);
    bridgeSaddle.position.set(0, L.bridgeY, L.topFaceZ + 0.020 * S);
    mandolinGroup.add(bridgeBase, bridgeSaddle);
    const rWheel = 0.0075 * S;
    const wheelGeo = makeLatheProfile([[0, 0], [rWheel, 0], [rWheel, 0.005 * S], [0, 0.005 * S]], 10);
    for (const sgn of [-1, 1]) {
        const wheel = makeMesh(`mandolin_bridge_wheel_${sgn < 0 ? 'l' : 'r'}`, wheelGeo, matBrass);
        wheel.rotation.x = Math.PI * 0.5;
        wheel.position.set(sgn * 0.036 * S, L.bridgeY, L.topFaceZ + 0.014 * S);
        mandolinGroup.add(wheel);
    }
    wheelGeo.dispose();

    const tailpiece = markNamedPart(makeMesh('mandolin_tailpiece', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, 0.020 * S, 0.006 * S, 2, 2.4, 0.78)), matBrass));
    tailpiece.position.set(0, L.tailpieceY + 0.016 * S, L.topFaceZ + 0.008 * S);
    const tailWrap = makeMesh('mandolin_tailpiece_wrap', makeRoundedBox(0.044 * S, 0.016 * S, L.bodyD * 0.62, 0.004 * S, 1, 2.4), matBrass);
    tailWrap.position.set(0, L.tailpieceY - 0.008 * S, L.bodyD * 0.22);
    const rPin = 0.009 * S;
    const endpinGeo = makeLatheProfile([[0, 0], [rPin, 0], [rPin, 0.010 * S], [0.006 * S, 0.016 * S], [0, 0.018 * S]], 10);
    const endpin = makeMesh('mandolin_endpin', endpinGeo, matBrass);
    endpin.rotation.x = Math.PI;
    endpin.position.set(0, -0.178 * S, 0);
    mandolinGroup.add(tailpiece, tailWrap, endpin);
    endpinGeo.dispose();

    const neckHeel = makeMesh('mandolin_neck_heel', makeRoundedBox(L.neckWBase * 1.08, 0.046 * S, L.bodyD * 0.86, 0.010 * S, 2, 2.3), matBody);
    neckHeel.position.set(0, L.neckBaseY - 0.004 * S, -0.006 * S);
    const heelCap = makeMesh('mandolin_heel_cap', makeRoundedBox(L.neckWBase * 0.92, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.4), matBinding);
    heelCap.position.set(0, L.neckBaseY - 0.006 * S, -L.bodyD * 0.44 - 0.004 * S);
    const neckShaft = markNamedPart(makeMesh('mandolin_neck_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.neckWBase, L.neckLen + 0.024 * S, L.neckD, 0.010 * S, 2, 2.2, L.neckWNut / L.neckWBase)), matBody));
    neckShaft.position.set(0, L.neckMidY, L.topFaceZ - L.neckD * 0.45);
    mandolinGroup.add(neckHeel, heelCap, neckShaft);

    const fbLen = L.neckLen + 0.064 * S;
    const fbCenterY = (L.nutY + (L.neckBaseY - 0.064 * S)) * 0.5;
    const fretboardZ = L.topFaceZ + 0.015 * S;
    const fretboard = markNamedPart(makeMesh('mandolin_fretboard', bakeConvexEdgeHighlight(makeRoundedBox(L.neckWBase * 1.04, fbLen, L.fretboardThick, 0.003 * S, 2, 2.5, L.neckWNut / L.neckWBase)), matEbony));
    fretboard.position.set(0, fbCenterY, fretboardZ);
    mandolinGroup.add(fretboard);

    const boneNut = makeMesh('mandolin_bone_nut', makeRoundedBox(L.neckWNut * 1.04, 0.008 * S, 0.011 * S, 0.002 * S, 1, 2.4), matBinding);
    boneNut.position.set(0, L.nutY, fretboardZ + 0.005 * S);
    mandolinGroup.add(boneNut);

    const rDot = 0.0036 * S;
    const dotGeo = makeLatheProfile([[0, 0], [rDot, 0], [rDot, 0.003 * S], [0, 0.003 * S]], 8);
    const dotFrets = [3, 5, 7, 10];
    for (let i = 1; i <= 12; i++) {
        const t = 1 - Math.pow(0.9438, i) * 1.0;
        const frac = Math.min(0.96, i / 12.6);
        const fy = L.nutY - frac * (fbLen - 0.028 * S);
        const wAtFret = L.neckWNut + (L.neckWBase - L.neckWNut) * frac;
        const fretWire = makeMesh(`mandolin_fret_${i}`, makeRoundedBox(wAtFret * 0.98, 0.0028 * S, 0.0035 * S, 0.001 * S, 1, 2.4), matBrass, false);
        fretWire.position.set(0, fy, fretboardZ + L.fretboardThick * 0.5 + 0.0012 * S);
        mandolinGroup.add(fretWire);
        if (dotFrets.includes(i) && t > 0) {
            const dot = makeMesh(`mandolin_inlay_dot_${i}`, dotGeo, matBinding, false);
            dot.rotation.x = Math.PI * 0.5;
            dot.position.set(0, fy + 0.009 * S, fretboardZ + L.fretboardThick * 0.5 + 0.0005 * S);
            mandolinGroup.add(dot);
        }
    }
    dotGeo.dispose();

    const headstockGroup = makeGroup('mandolin_headstock_group');
    headstockGroup.position.set(0, L.nutY + 0.002 * S, fretboardZ - 0.006 * S);
    headstockGroup.rotation.set(-0.18, 0, 0);
    mandolinGroup.add(headstockGroup);

    const headPts = [
        [-0.018, 0], [0.018, 0], [0.026, 0.036], [0.038, 0.118],
        [0.034, 0.145], [0.014, 0.156], [0, 0.144],
        [-0.014, 0.156], [-0.034, 0.145], [-0.038, 0.118], [-0.026, 0.036]
    ].map(([x, y]) => [x * S, y * S]);
    const headstockMesh = markNamedPart(makeMesh(
        'mandolin_headstock',
        bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, L.headD, 0.004 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true })),
        matEbony
    ));
    headstockGroup.add(headstockMesh);

    mountSurfaceDecal('mandolin_headstock_emblem', headstockMesh, matHeadDecal, [0.048 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.003 * S, offsetUV: [0, 0.024 * S], parent: headstockGroup
    });

    const rPost = 0.0038 * S;
    const postGeo = makeLatheProfile([[0, 0], [rPost, 0], [rPost, 0.018 * S], [rPost * 1.35, 0.020 * S], [0, 0.022 * S]], 8);
    const btnGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.007 * S, 0.003 * S, 2, 2.3);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn < 0 ? 'l' : 'r';
        const gearPlate = makeMesh(`mandolin_tuner_plate_${sideTag}`, makeRoundedBox(0.014 * S, 0.104 * S, 0.006 * S, 0.002 * S, 1, 2.4), matBrass);
        gearPlate.position.set(sgn * 0.022 * S, 0.076 * S, -L.headD * 0.5 - 0.003 * S);
        headstockGroup.add(gearPlate);
        for (let k = 0; k < 4; k++) {
            const py = (0.032 + k * 0.028) * S;
            const px = sgn * (0.018 + k * 0.0032) * S;
            const post = makeMesh(`mandolin_peg_post_${sideTag}_${k + 1}`, postGeo, matBrass, false);
            post.rotation.x = Math.PI * 0.5;
            post.position.set(px, py, L.headD * 0.5 - 0.002 * S);
            const stem = makeMesh(`mandolin_peg_stem_${sideTag}_${k + 1}`, makeRoundedBox(0.020 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.4), matBrass, false);
            stem.position.set(px + sgn * 0.014 * S, py, -0.002 * S);
            const btn = markNamedPart(makeMesh(`mandolin_peg_btn_${sideTag}_${k + 1}`, btnGeo, matBinding));
            btn.position.set(px + sgn * 0.026 * S, py, -0.002 * S);
            headstockGroup.add(post, stem, btn);
        }
    }
    postGeo.dispose(); btnGeo.dispose();

    const rString = 0.0013 * S;
    const courseOffsets = [-0.012, -0.004, 0.004, 0.012];
    const stringZBridge = L.topFaceZ + 0.025 * S;
    const stringZNut = fretboardZ + 0.011 * S;
    for (let c = 0; c < courseOffsets.length; c++) {
        for (const pairOff of [-0.0016, 0.0016]) {
            const xNut = (courseOffsets[c] + pairOff) * S;
            const xBridge = (courseOffsets[c] * 1.48 + pairOff) * S;
            const xTail = (courseOffsets[c] * 1.10 + pairOff) * S;
            makeStrutBetween(`mandolin_str_main_${c}_${pairOff > 0 ? 'b' : 'a'}`, [xBridge, L.bridgeY, stringZBridge], [xNut, L.nutY, stringZNut], rString, matStrings, { parent: mandolinGroup, radialSeg: 5, shadow: false });
            makeStrutBetween(`mandolin_str_tail_${c}_${pairOff > 0 ? 'b' : 'a'}`, [xTail, L.tailpieceY + 0.028 * S, L.topFaceZ + 0.017 * S], [xBridge, L.bridgeY, stringZBridge], rString, matStrings, { parent: mandolinGroup, radialSeg: 5, shadow: false });
        }
    }

    if (hasClipTuner) {
        const tunerGroup = makeGroup('mandolin_clip_tuner');
        tunerGroup.position.set(-0.036 * S, 0.132 * S, 0.004 * S);
        tunerGroup.rotation.set(0.12, 0.14, 0.24);
        headstockGroup.add(tunerGroup);
        const clipJaw = makeMesh('tuner_clip_jaw', makeRoundedBox(0.022 * S, 0.020 * S, 0.032 * S, 0.004 * S, 1, 2.4), matRubber);
        clipJaw.position.set(0.006 * S, 0, -0.004 * S);
        const clipArm = makeMesh('tuner_swivel_arm', makeRoundedBox(0.010 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.4), matRubber);
        clipArm.position.set(-0.008 * S, 0.018 * S, 0.004 * S);
        const tunerBody = markNamedPart(makeMesh('tuner_display_body', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.4)), matRubber));
        tunerBody.position.set(-0.016 * S, 0.044 * S, 0.008 * S);
        const tunerLed = makeMesh('tuner_status_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matGlow, false);
        tunerLed.position.set(-0.016 * S, 0.060 * S, 0.017 * S);
        tunerGroup.add(clipJaw, clipArm, tunerBody, tunerLed);
        mountSurfaceDecal('tuner_screen_face', tunerBody, matTunerScreen, [0.044 * S, 0.030 * S], {
            face: '+z', surfaceOffset: 0.0025 * S, parent: tunerGroup
        });
    }

    let standGroup = null;
    if (hasStageStand) {
        standGroup = makeGroup('mandolin_stage_stand');
        animGroup.add(standGroup);
        const rLeg = 0.012 * S;
        const rFoot = 0.016 * S;
        const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.85, 0.022 * S], [0, 0.022 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const fx = sgn * L.standFootW;
            const ax = sgn * 0.036 * S;
            makeStrutBetween(`stand_front_leg_${tag}`, [fx, 0.014 * S, L.standFootZFront], [ax, L.standApexY, L.standApexZ + 0.032 * S], rLeg, matStandWood, { parent: standGroup, embed: 0.012 * S });
            makeStrutBetween(`stand_rear_leg_${tag}`, [fx, 0.014 * S, L.standFootZRear], [ax, L.standApexY, L.standApexZ - 0.010 * S], rLeg, matStandWood, { parent: standGroup, embed: 0.012 * S });
            const footF = makeMesh(`stand_foot_f_${tag}`, footGeo, matRubber);
            footF.position.set(fx, 0, L.standFootZFront);
            const footR = makeMesh(`stand_foot_r_${tag}`, footGeo, matRubber);
            footR.position.set(fx, 0, L.standFootZRear);
            standGroup.add(footF, footR);

            const cradleY = 0.132 * S;
            const cradleZBack = 0.046 * S;
            const cradleZTip = 0.146 * S;
            const cradleX = sgn * 0.104 * S;
            makeStrutBetween(`stand_cradle_arm_${tag}`, [cradleX, cradleY, cradleZBack], [cradleX, cradleY - 0.010 * S, cradleZTip], 0.010 * S, matRubber, { parent: standGroup, embed: 0.012 * S });
            const cradleTip = makeMesh(`stand_cradle_tip_${tag}`, makeRoundedBox(0.022 * S, 0.034 * S, 0.018 * S, 0.006 * S, 1, 2.4), matRubber);
            cradleTip.position.set(cradleX, cradleY + 0.004 * S, cradleZTip + 0.004 * S);
            standGroup.add(cradleTip);
        }
        footGeo.dispose();

        const apexBar = markNamedPart(makeMesh('stand_apex_hinge', bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.034 * S, 0.064 * S, 0.008 * S, 2, 2.4)), matBrass));
        apexBar.position.set(0, L.standApexY, L.standApexZ + 0.012 * S);
        const backPad = makeMesh('stand_backrest_pad', makeRoundedBox(0.108 * S, 0.042 * S, 0.022 * S, 0.008 * S, 2, 2.3), matRubber);
        backPad.position.set(0, L.standApexY - 0.012 * S, L.standApexZ + 0.048 * S);
        standGroup.add(apexBar, backPad);

        makeStrutBetween('stand_crossbar_front', [-L.standFootW * 0.80, 0.115 * S, L.standFootZFront * 0.62], [L.standFootW * 0.80, 0.115 * S, L.standFootZFront * 0.62], 0.008 * S, matBrass, { parent: standGroup, embed: 0.012 * S });
        makeStrutBetween('stand_crossbar_rear', [-L.standFootW * 0.80, 0.115 * S, L.standFootZRear * 0.68], [L.standFootW * 0.80, 0.115 * S, L.standFootZRear * 0.68], 0.008 * S, matBrass, { parent: standGroup, embed: 0.012 * S });
    }

    addSocket('grip', mandolinGroup, [0, L.neckMidY, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('tabletop_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(mandolinGroup, { name: 'col_mandolin_body', type: 'box', parentNode: mandolinGroup, layer: 'prop' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_mandolin_stand', type: 'box', parentNode: standGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}