// Asset: sunburst_teardrop_mandolin | Pack: music_stage | OpenPoly3D V1.0 Recipe
// A-Style Sunburst Teardrop Acoustic Mandolin on Folding Stage Display Stand

export const meta = {
    id: 'sunburst_teardrop_mandolin',
    name: 'Sunburst Teardrop Mandolin',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'acoustic_prop'],
    sceneTags: ['mandolin', 'instrument', 'music_stage', 'sunburst', 'acoustic', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tobacco_sunburst', options: ['tobacco_sunburst', 'cherry_burst', 'honey_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.06 },
        hasPickguard: { type: 'boolean', group: 'structure', default: true },
        hasStageTuner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tobacco Sunburst Hero',
            values: { colorway: 'tobacco_sunburst', accentColor: '', bodyWidth: 1.0, hasPickguard: true, hasStageTuner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Honey Mandolin',
            values: { colorway: 'honey_amber', accentColor: '', bodyWidth: 0.88, hasPickguard: false, hasStageTuner: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Cherry Stage Rig',
            values: { colorway: 'cherry_burst', accentColor: '', bodyWidth: 1.14, hasPickguard: true, hasStageTuner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Stage Spotlight Night',
            values: { colorway: 'tobacco_sunburst', accentColor: '#00E5FF', bodyWidth: 1.06, hasPickguard: true, hasStageTuner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Top Cherry Burst',
            values: { colorway: 'cherry_burst', accentColor: '#FF9E2C', bodyWidth: 1.08, hasPickguard: false, hasStageTuner: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['acoustic_dreadnought_guitar', 'vintage_tube_amplifier', 'orchestra_music_stand', 'stage_condenser_microphone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tobacco_sunburst', 'cherry_burst', 'honey_amber'], 'tobacco_sunburst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.88, 1.14, 1.0);
    const hasPickguard = options.hasPickguard !== undefined ? Boolean(options.hasPickguard) : true;
    const hasStageTuner = options.hasStageTuner !== undefined ? Boolean(options.hasStageTuner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, hasPickguard, hasStageTuner, nightMode, scale: S });

    inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tobacco_sunburst: {
            burstEdge: '#34190C', burstMid: '#A64616', burstCenter: '#F2B23E',
            neckWood: '#6E3E22', standWood: '#523420', tortoise: '#5E2410',
            brass: '#D4A24C', glow: '#34E89E'
        },
        cherry_burst: {
            burstEdge: '#4A0E14', burstMid: '#B82924', burstCenter: '#F5B841',
            neckWood: '#733424', standWood: '#4A2C22', tortoise: '#4A1812',
            brass: '#D8AB54', glow: '#FF9E2C'
        },
        honey_amber: {
            burstEdge: '#663414', burstMid: '#C66E22', burstCenter: '#F8CE64',
            neckWood: '#8A542B', standWood: '#634128', tortoise: '#6E3114',
            brass: '#CCA04E', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tobacco_sunburst;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyW: 0.275 * bodyWidth * S,
        bodyH: 0.345 * S,
        bodyD: 0.056 * S,
        archD: 0.015 * S,
        neckLen: 0.245 * S,
        neckWBot: 0.044 * S,
        neckWTop: 0.031 * S,
        neckThick: 0.022 * S,
        headLen: 0.145 * S,
        headWBot: 0.044 * S,
        headWTop: 0.068 * S,
        headThick: 0.015 * S,
        headTilt: -0.17,
        standW: 0.255 * S,
        standH: 0.330 * S,
        standD: 0.240 * S,
        cradleY: 0.095 * S,
        cradleZ: 0.025 * S,
        tiltRad: -0.155
    });

    const matBurst = makeMat('mat_mandolin_burst', 'wood_natural', {
        color: pal.burstEdge, roughness: 0.30, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.16, hdrClearcoat: 0.85
    });
    const matNeck = makeMat('mat_mandolin_neck', 'wood_natural', {
        color: pal.neckWood, roughness: 0.62, metalness: 0.02
    });
    const matEbony = makeMat('mat_mandolin_ebony', 'secondary_trim', {
        color: '#1E1A18', roughness: 0.52, metalness: 0.04
    });
    const matBinding = makeMat('mat_mandolin_binding', 'secondary_trim', {
        color: '#F4E8CF', roughness: 0.42, metalness: 0.02
    });
    const matBrass = makeMat('mat_mandolin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_mandolin_steel', 'metal_hardware', {
        color: '#CAD4DE', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPearl = makeMat('mat_mandolin_pearl', 'primary_surface', {
        color: '#F5F1E6', roughness: 0.16, metalness: 0.18
    });
    const matTortoise = makeMat('mat_mandolin_tortoise', 'secondary_trim', {
        color: pal.tortoise, roughness: 0.22, metalness: 0.06,
        clearcoat: 0.50, clearcoatRoughness: 0.18
    });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.standWood, roughness: 0.72, metalness: 0.02
    });
    const matStandMetal = makeMat('mat_stand_metal', 'metal_hardware', {
        color: '#2B3038', roughness: 0.44, metalness: 0.46, hdrMetalness: 0.74
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: '#202328', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });

    const matSunburstTop = makeCanvasDecal('mat_sunburst_top', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.49;
        const grad = ctx.createRadialGradient(cx, cy, rMax * 0.06, cx, cy, rMax);
        grad.addColorStop(0.00, pal.burstCenter);
        grad.addColorStop(0.46, pal.burstCenter);
        grad.addColorStop(0.74, pal.burstMid);
        grad.addColorStop(0.92, pal.burstEdge);
        grad.addColorStop(1.00, 'rgba(52,25,12,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
        ctx.clip();
        ctx.strokeStyle = 'rgba(72, 32, 10, 0.12)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 42; i++) {
            const gx = (i / 41) * w;
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, h);
            ctx.stroke();
        }
        ctx.restore();
    }, { size: 512, clipCircle: true, transparent: true, roughness: 0.28, metalness: 0.04 });

    const matSunburstBack = makeCanvasDecal('mat_sunburst_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.49;
        const grad = ctx.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
        grad.addColorStop(0.00, pal.burstMid);
        grad.addColorStop(0.55, pal.burstMid);
        grad.addColorStop(0.86, pal.burstEdge);
        grad.addColorStop(1.00, 'rgba(52,25,12,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.90, 0, Math.PI * 2);
        ctx.clip();
        ctx.strokeStyle = 'rgba(255, 210, 130, 0.14)';
        ctx.lineWidth = 6;
        for (let i = 0; i < 18; i++) {
            const gy = (i / 17) * h;
            ctx.beginPath();
            ctx.moveTo(0, gy);
            ctx.bezierCurveTo(w * 0.35, gy - 8, w * 0.65, gy + 8, w, gy);
            ctx.stroke();
        }
        ctx.restore();
    }, { size: 512, clipCircle: true, transparent: true, roughness: 0.32, metalness: 0.04 });

    const matTunerScreen = makeCanvasDecal('mat_tuner_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D131A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#263445';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const bars = 9;
        for (let i = 0; i < bars; i++) {
            const bx = 28 + i * 22;
            const bh = i === 4 ? 54 : 34;
            ctx.fillStyle = i === 4 ? glowHex : (i < 4 ? '#FF9E2C' : '#3B526B');
            ctx.fillRect(bx, 34 + (54 - bh), 14, bh);
        }
        ctx.fillStyle = '#F4F8FC';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A4', w * 0.5, h * 0.64, w * 0.78);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('440 Hz · IN TUNE', w * 0.5, h * 0.87, w * 0.84);
    }, {
        size: 256, transparent: false, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tobacco_sunburst;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mandolin_burst) matByName.mat_mandolin_burst.color.set(p.burstEdge);
        if (matByName.mat_mandolin_neck) matByName.mat_mandolin_neck.color.set(p.neckWood);
        if (matByName.mat_mandolin_tortoise) matByName.mat_mandolin_tortoise.color.set(p.tortoise);
        if (matByName.mat_mandolin_brass) matByName.mat_mandolin_brass.color.set(p.brass);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
        if (matByName.mat_tuner_screen) {
            setDayEmissive(matByName.mat_tuner_screen, g, 0.35);
            setNightEmissive(matByName.mat_tuner_screen, g, 1.45);
        }
    });

    function makeTeardropPts(halfW, hTotal, scaleXY = 1.0) {
        const pts = [];
        const n = 32;
        const hw = halfW * scaleXY;
        const h = hTotal * scaleXY;
        for (let i = 0; i < n; i++) {
            const th = (i / n) * Math.PI * 2;
            const s = Math.sin(th);
            const c = Math.cos(th);
            const yNorm = 0.5 * (1 - c);
            const pinch = 1.0 - 0.56 * Math.pow(yNorm, 1.45);
            const boutBulge = 1.0 + 0.14 * Math.sin(yNorm * Math.PI) * (1 - yNorm * 0.45);
            const x = s * hw * pinch * boutBulge;
            const y = (yNorm - 0.44) * h;
            pts.push([x, y]);
        }
        return pts;
    }

    function makeFholePts(sgn, s) {
        const pts = [
            [0.000, -0.044], [0.006, -0.040], [0.007, -0.028], [0.004, -0.012],
            [0.006, 0.002], [0.004, 0.018], [0.008, 0.032], [0.005, 0.043],
            [0.000, 0.045], [-0.005, 0.039], [-0.004, 0.026], [-0.002, 0.010],
            [-0.006, -0.004], [-0.004, -0.018], [-0.007, -0.034], [-0.005, -0.043]
        ];
        return pts.map(([px, py]) => [px * sgn * s, py * s]);
    }

    // ---- 1. Compact A-Frame Stage Instrument Stand ----
    const standGroup = markNamedPart(makeGroup('stage_stand_group'));
    animGroup.add(standGroup);

    const rFoot = 0.014 * S;
    const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, 0.014 * S], [rFoot * 0.72, 0.020 * S], [0, 0.020 * S]], 10);
    const halfStW = L.standW * 0.5;
    const frontLegZ = L.standD * 0.42;
    const rearLegZ = -L.standD * 0.46;
    const apexY = L.standH;
    const apexZ = -0.042 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * halfStW;
        const rx = sgn * (halfStW * 0.88);
        const ax = sgn * (halfStW * 0.34);

        const fFoot = makeMesh(`stand_foot_f_${tag}`, footGeo, matRubber);
        fFoot.position.set(fx, 0, frontLegZ);
        const rFootMesh = makeMesh(`stand_foot_r_${tag}`, footGeo, matRubber);
        rFootMesh.position.set(rx, 0, rearLegZ);
        standGroup.add(fFoot, rFootMesh);

        makeStrutBetween(`stand_leg_front_${tag}`, [fx, 0.012 * S, frontLegZ], [ax, apexY, apexZ], 0.011 * S, matStandWood, { parent: standGroup, embed: 0.010 * S });
        makeStrutBetween(`stand_leg_rear_${tag}`, [rx, 0.012 * S, rearLegZ], [ax, apexY, apexZ], 0.010 * S, matStandWood, { parent: standGroup, embed: 0.010 * S });
        makeStrutBetween(`stand_side_brace_${tag}`, [fx * 0.88, 0.095 * S, frontLegZ * 0.68], [rx * 0.88, 0.095 * S, rearLegZ * 0.74], 0.0075 * S, matStandMetal, { parent: standGroup, embed: 0.010 * S });

        const cx = sgn * (L.bodyW * 0.28);
        const cradleArm = makeMesh(`stand_cradle_arm_${tag}`, makeRoundedBox(0.020 * S, 0.018 * S, 0.095 * S, 0.006 * S, 2, 2.5), matRubber);
        cradleArm.position.set(cx, L.cradleY, L.cradleZ + 0.020 * S);
        cradleArm.rotation.x = L.tiltRad;
        const cradleLip = makeMesh(`stand_cradle_lip_${tag}`, makeRoundedBox(0.020 * S, 0.034 * S, 0.016 * S, 0.006 * S, 2, 2.5), matRubber);
        cradleLip.position.set(cx, L.cradleY + 0.014 * S, L.cradleZ + 0.062 * S);
        cradleLip.rotation.x = L.tiltRad;
        standGroup.add(cradleArm, cradleLip);
    }
    footGeo.dispose();

    const cradleBar = markNamedPart(makeMesh('stand_cradle_bar', makeRoundedBox(L.standW * 0.82, 0.020 * S, 0.024 * S, 0.007 * S, 2, 2.5), matStandMetal));
    cradleBar.position.set(0, L.cradleY, L.cradleZ - 0.018 * S);
    const upperCross = makeMesh('stand_upper_crossbar', makeRoundedBox(L.standW * 0.44, 0.022 * S, 0.022 * S, 0.007 * S, 2, 2.5), matStandMetal);
    upperCross.position.set(0, apexY - 0.012 * S, apexZ);
    const backPad = markNamedPart(makeMesh('stand_backrest_pad', makeRoundedBox(0.115 * S, 0.044 * S, 0.026 * S, 0.010 * S, 2, 2.4), matRubber));
    backPad.position.set(0, apexY - 0.014 * S, apexZ + 0.018 * S);
    backPad.rotation.x = L.tiltRad;
    standGroup.add(cradleBar, upperCross, backPad);

    // ---- 2. Sunburst Teardrop Mandolin Assembly ----
    const mandolinGroup = markNamedPart(makeGroup('mandolin_instrument_group'));
    const bodyCenterY = L.cradleY + L.bodyH * 0.45;
    mandolinGroup.position.set(0, bodyCenterY, L.cradleZ + 0.016 * S);
    mandolinGroup.rotation.set(L.tiltRad, 0, 0);
    animGroup.add(mandolinGroup);

    const rimPts = makeTeardropPts(L.bodyW * 0.5, L.bodyH, 1.0);
    const bindPts = makeTeardropPts(L.bodyW * 0.5, L.bodyH, 1.015);
    const archPts = makeTeardropPts(L.bodyW * 0.5, L.bodyH, 0.965);

    const bodyRim = markNamedPart(makeMesh('mandolin_body_rim', makeBeveledExtrude(rimPts, L.bodyD, 0.005 * S, { axis: 'z', bevelSegments: 2 }), matBurst));
    const bindFront = makeMesh('mandolin_binding_front', makeBeveledExtrude(bindPts, 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }), matBinding);
    bindFront.position.z = L.bodyD * 0.5 - 0.002 * S;
    const bindBack = makeMesh('mandolin_binding_back', makeBeveledExtrude(bindPts, 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }), matBinding);
    bindBack.position.z = -L.bodyD * 0.5 + 0.002 * S;

    const topArchGeo = makeBeveledExtrude(archPts, L.archD, 0.014 * S, { axis: 'z', bevelDepth: 0.015 * S, bevelSegments: 3, smoothBevel: true });
    const topArch = markNamedPart(makeMesh('mandolin_top_arch', topArchGeo, matBurst));
    topArch.position.z = L.bodyD * 0.5 + 0.002 * S;

    const backArchGeo = makeBeveledExtrude(archPts, L.archD * 0.92, 0.013 * S, { axis: 'z', bevelDepth: 0.014 * S, bevelSegments: 3, smoothBevel: true });
    const backArch = markNamedPart(makeMesh('mandolin_back_arch', backArchGeo, matBurst));
    backArch.position.z = -L.bodyD * 0.5 - 0.002 * S;

    mandolinGroup.add(bodyRim, bindFront, bindBack, topArch, backArch);

    const burstDiam = L.bodyW * 0.84;
    const burstOffsetY = -L.bodyH * 0.085;
    mountSurfaceDecal('mandolin_sunburst_top_decal', topArch, matSunburstTop, [burstDiam, burstDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0032 * S,
        offsetUV: [0, burstOffsetY], conformToSurface: 'auto', conformSegX: 12, conformSegY: 12, parent: mandolinGroup
    });
    mountSurfaceDecal('mandolin_sunburst_back_decal', backArch, matSunburstBack, [burstDiam, burstDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0032 * S,
        offsetUV: [0, burstOffsetY], conformToSurface: 'auto', conformSegX: 10, conformSegY: 10, parent: mandolinGroup
    });

    const topSurfZ = L.bodyD * 0.5 + L.archD * 0.5 + 0.016 * S;

    // Carved 3D F-holes on left and right bouts
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const fhPts = makeFholePts(sgn, S);
        const fhMesh = markNamedPart(makeMesh(`mandolin_fhole_${tag}`, makeBeveledExtrude(fhPts, 0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }), matEbony));
        fhMesh.position.set(sgn * L.bodyW * 0.255, -L.bodyH * 0.055, topSurfZ - 0.001 * S);
        fhMesh.rotation.z = -sgn * 0.14;
        mandolinGroup.add(fhMesh);
    }

    // ---- 3. Bridge, Tailpiece & Endpin ----
    const bridgeY = -L.bodyH * 0.085;
    const bridgeBase = markNamedPart(makeMesh('mandolin_bridge_base', bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4)), matEbony));
    bridgeBase.position.set(0, bridgeY, topSurfZ + 0.004 * S);
    const bridgeSaddle = makeMesh('mandolin_bridge_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.009 * S, 0.011 * S, 0.003 * S, 1, 2.5)), matEbony);
    bridgeSaddle.position.set(0, bridgeY, topSurfZ + 0.016 * S);
    mandolinGroup.add(bridgeBase, bridgeSaddle);

    const rWheel = 0.006 * S;
    const wheelGeo = makeLatheProfile([[0, 0], [rWheel, 0], [rWheel, 0.004 * S], [0, 0.004 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tw = makeMesh(`mandolin_bridge_wheel_${sgn > 0 ? 'r' : 'l'}`, wheelGeo, matBrass);
        tw.rotation.x = Math.PI * 0.5;
        tw.position.set(sgn * 0.030 * S, bridgeY, topSurfZ + 0.009 * S);
        mandolinGroup.add(tw);
    }
    wheelGeo.dispose();

    const tailY = -L.bodyH * 0.39;
    const tailBody = markNamedPart(makeMesh('mandolin_tailpiece_body', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.058 * S, 0.014 * S, 0.005 * S, 2, 2.4)), matBrass));
    tailBody.position.set(0, tailY, topSurfZ + 0.005 * S);
    const tailCover = makeMesh('mandolin_tailpiece_cover', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.008 * S, 0.004 * S, 2, 2.5)), matBrass);
    tailCover.position.set(0, tailY - 0.004 * S, topSurfZ + 0.011 * S);
    const tailHinge = makeMesh('mandolin_tailpiece_hinge', makeRoundedBox(0.034 * S, 0.012 * S, L.bodyD * 0.45, 0.003 * S, 1, 2.5), matBrass);
    tailHinge.position.set(0, -L.bodyH * 0.435, L.bodyD * 0.30);
    mandolinGroup.add(tailBody, tailCover, tailHinge);

    const rPin = 0.0085 * S;
    const endpinGeo = makeLatheProfile([[0, 0], [rPin * 0.65, 0], [rPin * 0.55, 0.008 * S], [rPin, 0.013 * S], [rPin * 0.85, 0.019 * S], [0, 0.020 * S]], 10);
    const endpin = makeMesh('mandolin_endpin', endpinGeo, matBrass);
    endpin.rotation.x = Math.PI;
    endpin.position.set(0, -L.bodyH * 0.44 + 0.004 * S, 0);
    mandolinGroup.add(endpin);
    endpinGeo.dispose();

    // ---- 4. Optional Elevated Tortoiseshell Pickguard ----
    if (hasPickguard) {
        const pgPts = [
            [0.010, -0.075], [0.052, -0.068], [0.076, -0.028], [0.072, 0.036],
            [0.046, 0.092], [0.016, 0.115], [0.004, 0.095], [0.012, 0.025],
            [0.016, -0.038]
        ].map(([px, py]) => [px * S * bodyWidth, py * S]);
        const pgMesh = markNamedPart(makeMesh('mandolin_pickguard', makeBeveledExtrude(pgPts, 0.004 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }), matTortoise));
        pgMesh.position.set(0.020 * S * bodyWidth, 0.018 * S, topSurfZ + 0.014 * S);
        const pgBind = makeMesh('mandolin_pickguard_trim', makeBeveledExtrude(pgPts, 0.002 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }), matBinding);
        pgBind.position.set(0.020 * S * bodyWidth, 0.018 * S, topSurfZ + 0.0115 * S);
        mandolinGroup.add(pgMesh, pgBind);

        makeStrutBetween('mandolin_pickguard_bracket', [0.088 * S * bodyWidth, -0.022 * S, topSurfZ + 0.013 * S], [L.bodyW * 0.455, -0.022 * S, 0.004 * S], 0.0032 * S, matBrass, { parent: mandolinGroup, embed: 0.006 * S });
        makeStrutBetween('mandolin_pickguard_post', [0.038 * S * bodyWidth, 0.092 * S, topSurfZ + 0.013 * S], [0.038 * S * bodyWidth, 0.092 * S, topSurfZ - 0.004 * S], 0.0028 * S, matBrass, { parent: mandolinGroup, embed: 0.005 * S });
    }

    // ---- 5. Carved Neck, Heel, Fretboard & Frets ----
    const neckJointY = L.bodyH * 0.50;
    const nutY = neckJointY + L.neckLen;
    const neckBackZ = topSurfZ - 0.002 * S;

    const neckHeel = markNamedPart(makeMesh('mandolin_neck_heel', makeRoundedBox(L.neckWBot * 1.16, 0.056 * S, L.bodyD * 0.88, 0.014 * S, 2, 2.4), matNeck));
    neckHeel.position.set(0, neckJointY - 0.014 * S, 0.002 * S);
    mandolinGroup.add(neckHeel);

    const neckGeo = makeLoftSurface(
        [[0, neckJointY - 0.016 * S, neckBackZ - 0.004 * S], [0, neckJointY + L.neckLen * 0.5, neckBackZ - 0.003 * S], [0, nutY + 0.008 * S, neckBackZ - 0.004 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: L.neckThick, scaleY: L.neckWBot * 0.52 },
            { t: 0.5, profile: 'd_trim', scaleX: L.neckThick * 0.90, scaleY: (L.neckWBot + L.neckWTop) * 0.25 },
            { t: 1, profile: 'd_trim', scaleX: L.neckThick * 0.84, scaleY: L.neckWTop * 0.52 }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [1, 0, 0] }
    );
    const neckMesh = markNamedPart(makeMesh('mandolin_neck', neckGeo, matNeck));
    mandolinGroup.add(neckMesh);

    const fbStartY = neckJointY - 0.072 * S;
    const fbLen = nutY - fbStartY;
    const fbPts = [
        [-L.neckWBot * 0.56, 0], [L.neckWBot * 0.56, 0],
        [L.neckWTop * 0.52, fbLen], [-L.neckWTop * 0.52, fbLen]
    ];
    const fbMesh = markNamedPart(makeMesh('mandolin_fretboard', makeBeveledExtrude(fbPts, 0.008 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }), matEbony));
    fbMesh.position.set(0, fbStartY, topSurfZ + 0.005 * S);
    mandolinGroup.add(fbMesh);

    const fbTopZ = topSurfZ + 0.0105 * S;
    const nutMesh = makeMesh('mandolin_nut', makeRoundedBox(L.neckWTop * 1.06, 0.006 * S, 0.006 * S, 0.0015 * S, 1, 2.5), matBinding);
    nutMesh.position.set(0, nutY + 0.002 * S, fbTopZ + 0.0015 * S);
    mandolinGroup.add(nutMesh);

    const fretCount = 13;
    const rDot = 0.0026 * S;
    const dotGeo = makeLatheProfile([[0, 0], [rDot, 0], [rDot, 0.0018 * S], [0, 0.0018 * S]], 8);
    const inlayFrets = [3, 5, 7, 10, 12];
    for (let i = 1; i <= fretCount; i++) {
        const frac = 1 - Math.pow(0.9438, i);
        const fy = nutY - frac * (fbLen * 1.04);
        if (fy < fbStartY + 0.010 * S) break;
        const wFrac = (fy - fbStartY) / fbLen;
        const fw = (L.neckWBot * 0.54 * (1 - wFrac) + L.neckWTop * 0.50 * wFrac) * 1.92;
        const fret = makeMesh(`mandolin_fret_${i}`, makeRoundedBox(fw, 0.0022 * S, 0.0024 * S, 0.0006 * S, 1, 2.5), matSteel);
        fret.position.set(0, fy, fbTopZ + 0.0006 * S);
        mandolinGroup.add(fret);
        if (inlayFrets.includes(i)) {
            const prevY = nutY - (1 - Math.pow(0.9438, i - 1)) * (fbLen * 1.04);
            const midY = (fy + prevY) * 0.5;
            const dot = makeMesh(`mandolin_inlay_${i}`, dotGeo, matPearl);
            dot.rotation.x = Math.PI * 0.5;
            dot.position.set(0, midY, fbTopZ - 0.0002 * S);
            mandolinGroup.add(dot);
        }
    }
    dotGeo.dispose();

    // ---- 6. Angled Headstock & 4+4 Open-Gear Tuners ----
    const headGroup = markNamedPart(makeGroup('mandolin_headstock_group'));
    headGroup.position.set(0, nutY + 0.002 * S, topSurfZ + 0.001 * S);
    headGroup.rotation.x = L.headTilt;
    mandolinGroup.add(headGroup);

    const hsPts = [
        [-L.headWBot * 0.44, 0], [L.headWBot * 0.44, 0],
        [L.headWTop * 0.50, L.headLen * 0.86], [L.headWTop * 0.34, L.headLen],
        [0, L.headLen * 0.94],
        [-L.headWTop * 0.34, L.headLen], [-L.headWTop * 0.50, L.headLen * 0.86]
    ];
    const hsBody = markNamedPart(makeMesh('mandolin_headstock', makeBeveledExtrude(hsPts, L.headThick, 0.0025 * S, { axis: 'z', bevelSegments: 2 }), matNeck));
    const hsFace = makeMesh('mandolin_headstock_face', makeBeveledExtrude(hsPts, 0.003 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }), matEbony);
    hsFace.position.z = L.headThick * 0.5 + 0.0008 * S;
    const hsCrest = makeMesh('mandolin_headstock_crest', makeRoundedBox(0.018 * S, 0.009 * S, 0.002 * S, 0.002 * S, 1, 2.4), matPearl);
    hsCrest.position.set(0, L.headLen * 0.78, L.headThick * 0.5 + 0.0026 * S);
    const trussCover = makeMesh('mandolin_truss_cover', makeRoundedBox(0.014 * S, 0.024 * S, 0.0025 * S, 0.003 * S, 1, 2.4), matBinding);
    trussCover.position.set(0, 0.016 * S, L.headThick * 0.5 + 0.0028 * S);
    headGroup.add(hsBody, hsFace, hsCrest, trussCover);

    const rPost = 0.0030 * S;
    const rGear = 0.0062 * S;
    const rBtn = 0.0072 * S;
    const postGeo = makeLatheProfile([[0, 0], [rPost * 1.4, 0], [rPost * 1.4, 0.003 * S], [rPost, 0.004 * S], [rPost, 0.016 * S], [0, 0.016 * S]], 8);
    const gearGeo = makeLatheProfile([[0, 0], [rGear, 0], [rGear, 0.004 * S], [0, 0.004 * S]], 10);
    const btnGeo = makeLatheProfile([[0, 0], [rBtn * 0.55, 0], [rBtn, 0.005 * S], [rBtn * 0.95, 0.011 * S], [0, 0.013 * S]], 10, [1.0, 1.0, 0.55]);

    const tunerPostHeads = [];
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'r' : 'l';
        const plateX = sgn * (L.headWBot * 0.44 + 0.004 * S);
        const plate = makeMesh(`mandolin_tuner_plate_${sideTag}`, makeRoundedBox(0.008 * S, L.headLen * 0.68, 0.004 * S, 0.002 * S, 1, 2.5), matBrass);
        plate.position.set(plateX, L.headLen * 0.48, -L.headThick * 0.5 - 0.002 * S);
        plate.rotation.z = -sgn * 0.08;
        headGroup.add(plate);

        for (let t = 0; t < 4; t++) {
            const ty = L.headLen * (0.20 + t * 0.195);
            const px = sgn * (L.headWBot * 0.30 + t * 0.0032 * S);
            const post = makeMesh(`mandolin_tuner_post_${sideTag}_${t + 1}`, postGeo, matBrass);
            post.rotation.x = Math.PI * 0.5;
            post.position.set(px, ty, L.headThick * 0.5 + 0.001 * S);

            const gear = makeMesh(`mandolin_tuner_gear_${sideTag}_${t + 1}`, gearGeo, matBrass);
            gear.rotation.x = -Math.PI * 0.5;
            gear.position.set(px, ty, -L.headThick * 0.5 - 0.003 * S);

            const shaftX = sgn * (L.headWBot * 0.48 + t * 0.0032 * S);
            makeStrutBetween(`mandolin_tuner_shaft_${sideTag}_${t + 1}`, [px, ty, -L.headThick * 0.5 - 0.004 * S], [shaftX + sgn * 0.016 * S, ty, -L.headThick * 0.5 - 0.004 * S], 0.0022 * S, matSteel, { parent: headGroup, embed: 0.004 * S });

            const btn = makeMesh(`mandolin_tuner_knob_${sideTag}_${t + 1}`, btnGeo, matPearl);
            btn.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            btn.position.set(shaftX + sgn * 0.013 * S, ty, -L.headThick * 0.5 - 0.004 * S);
            headGroup.add(post, gear, btn);

            const worldPostY = nutY + 0.002 * S + Math.cos(L.headTilt) * ty - Math.sin(L.headTilt) * (L.headThick * 0.5 + 0.011 * S);
            const worldPostZ = topSurfZ + 0.001 * S + Math.sin(L.headTilt) * ty + Math.cos(L.headTilt) * (L.headThick * 0.5 + 0.011 * S);
            tunerPostHeads.push({ sgn, idx: t, x: px, y: worldPostY, z: worldPostZ });
        }
    }
    postGeo.dispose(); gearGeo.dispose(); btnGeo.dispose();

    // ---- 7. Eight Paired Strings (4 Courses) ----
    const courseOffsets = [-0.0135, -0.0048, 0.0048, 0.0135];
    const pairGap = 0.0022;
    for (let c = 0; c < 4; c++) {
        for (let p = 0; p < 2; p++) {
            const sIdx = c * 2 + p;
            const dPair = (p === 0 ? -0.5 : 0.5) * pairGap;
            const xBridge = (courseOffsets[c] * 1.18 + dPair) * S;
            const xNut = (courseOffsets[c] * 0.80 + dPair * 0.85) * S;
            const zBridge = topSurfZ + 0.0215 * S;
            const zNut = fbTopZ + 0.0042 * S;
            const zTail = topSurfZ + 0.012 * S;

            makeStrutBetween(`mandolin_str_tail_${sIdx + 1}`, [xBridge * 0.72, tailY + 0.018 * S, zTail], [xBridge, bridgeY, zBridge], 0.00085 * S, matSteel, { parent: mandolinGroup, embed: 0.002 * S, radialSeg: 5 });
            makeStrutBetween(`mandolin_str_main_${sIdx + 1}`, [xBridge, bridgeY, zBridge], [xNut, nutY + 0.002 * S, zNut], 0.00095 * S, matSteel, { parent: mandolinGroup, embed: 0.002 * S, radialSeg: 5 });

            const targetPost = sIdx < 4 ? tunerPostHeads[sIdx] : tunerPostHeads[7 - (sIdx - 4)];
            if (targetPost) {
                makeStrutBetween(`mandolin_str_head_${sIdx + 1}`, [xNut, nutY + 0.002 * S, zNut], [targetPost.x, targetPost.y, targetPost.z], 0.00085 * S, matSteel, { parent: mandolinGroup, embed: 0.002 * S, radialSeg: 5 });
            }
        }
    }

    // ---- 8. Optional Clip-On Chromatic Stage Tuner ----
    if (hasStageTuner) {
        const tunerGroup = markNamedPart(makeGroup('stage_clip_tuner_group'));
        tunerGroup.position.set(-L.headWTop * 0.44, L.headLen * 0.90, 0);
        tunerGroup.rotation.set(0.12, 0.18, 0.22);
        headGroup.add(tunerGroup);

        const clampJaw = makeMesh('tuner_clamp_jaw', makeRoundedBox(0.022 * S, 0.016 * S, L.headThick + 0.010 * S, 0.004 * S, 1, 2.5), matRubber);
        const tunerStem = makeMesh('tuner_swivel_stem', makeRoundedBox(0.010 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.5), matStandMetal);
        tunerStem.position.set(-0.008 * S, 0.018 * S, 0.006 * S);
        const tunerHousing = markNamedPart(makeMesh('tuner_display_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.012 * S, 0.005 * S, 2, 2.5)), matStandMetal));
        tunerHousing.position.set(-0.016 * S, 0.038 * S, 0.012 * S);
        tunerGroup.add(clampJaw, tunerStem, tunerHousing);

        mountSurfaceDecal('tuner_led_screen_decal', tunerHousing, matTunerScreen, [0.034 * S, 0.022 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0022 * S, parent: tunerGroup
        });
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, L.standD * 0.52], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('grip', mandolinGroup, [0, neckJointY + L.neckLen * 0.48, topSurfZ - 0.005 * S], [0, 0, 0], { provides: 'tool' });

    addAutoCollider(mandolinGroup, { name: 'col_mandolin_body', type: 'box', parentNode: mandolinGroup, layer: 'prop' });
    addAutoCollider(standGroup, { name: 'col_stage_stand', type: 'box', parentNode: standGroup, layer: 'prop' });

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