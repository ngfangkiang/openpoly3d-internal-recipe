// Asset: acoustic_guitar | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Luthier-crafted dreadnought/cutaway/parlor acoustic guitar with tubular A-frame stage stand,
// sculpted C-profile neck, 3+3 tuners, 6 graduated strings, rosette decal, and clip-on LED tuner.

export const meta = {
    id: 'acoustic_guitar',
    name: 'Artisan Acoustic Guitar',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'acoustic_performance'],
    sceneTags: ['guitar', 'acoustic', 'music', 'stage', 'instrument', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_sunburst', options: ['vintage_sunburst', 'natural_spruce', 'ebony_stage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyStyle: { type: 'select', group: 'structure', default: 'dreadnought', options: ['dreadnought', 'cutaway', 'parlor'] },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        hasClipTuner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vintage Dreadnought Stage',
            values: { colorway: 'vintage_sunburst', accentColor: '', bodyStyle: 'dreadnought', hasStageStand: true, hasClipTuner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Parlor Unplugged',
            values: { colorway: 'natural_spruce', accentColor: '', bodyStyle: 'parlor', hasStageStand: false, hasClipTuner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Concert Jumbo Dreadnought',
            values: { colorway: 'vintage_sunburst', accentColor: '#FF9E2C', bodyStyle: 'dreadnought', hasStageStand: true, hasClipTuner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Cutaway Gig',
            values: { colorway: 'ebony_stage', accentColor: '#00E5FF', bodyStyle: 'cutaway', hasStageStand: true, hasClipTuner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Natural Studio Cutaway',
            values: { colorway: 'natural_spruce', accentColor: '#FF9E2C', bodyStyle: 'cutaway', hasStageStand: false, hasClipTuner: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stage_amplifier_combo', 'studio_condenser_mic_stand', 'wooden_music_stool', 'vintage_guitar_hardcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeStrutBetween, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_sunburst', 'natural_spruce', 'ebony_stage'], 'vintage_sunburst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyStyle = pick(options.bodyStyle, ['dreadnought', 'cutaway', 'parlor'], 'dreadnought');
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const hasClipTuner = options.hasClipTuner !== undefined ? Boolean(options.hasClipTuner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyStyle, hasStageStand, hasClipTuner, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vintage_sunburst: {
            top: '#C97B36', side: '#6B381B', neck: '#7E4726', board: '#3B2518',
            binding: '#F5EAD4', guard: '#4F1E12', metal: '#D4A24C', stand: '#2B3038', glow: '#FF9E2C'
        },
        natural_spruce: {
            top: '#E0B87E', side: '#8B5630', neck: '#9A633A', board: '#472E1E',
            binding: '#FFF6E5', guard: '#3D2216', metal: '#C4CED8', stand: '#323842', glow: '#4ADE80'
        },
        ebony_stage: {
            top: '#262A32', side: '#1B1E24', neck: '#2F343E', board: '#181A20',
            binding: '#EAE2D0', guard: '#14161B', metal: '#D0D8E2', stand: '#23272F', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_sunburst;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isParlor = bodyStyle === 'parlor';
    const isCutaway = bodyStyle === 'cutaway';

    const L = strictLayout({
        S,
        bodyH: (isParlor ? 0.46 : 0.51) * S,
        bodyWLower: (isParlor ? 0.172 : 0.202) * S,
        bodyWWaist: (isParlor ? 0.112 : 0.132) * S,
        bodyWUpper: (isParlor ? 0.132 : 0.156) * S,
        bodyD: (isParlor ? 0.102 : 0.120) * S,
        bodyBevel: 0.008 * S,
        topPlateD: 0.012 * S,
        rSoundhole: (isParlor ? 0.045 : 0.052) * S,
        neckLen: (isParlor ? 0.36 : 0.39) * S,
        neckWBase: 0.056 * S,
        neckWNut: 0.044 * S,
        neckD: 0.024 * S,
        fretboardD: 0.009 * S,
        headLen: 0.175 * S,
        headWBase: 0.052 * S,
        headWTop: 0.074 * S,
        headD: 0.016 * S,
        headTiltRad: -0.21,
        bridgeW: (isParlor ? 0.138 : 0.154) * S,
        bridgeH: 0.036 * S,
        bridgeD: 0.012 * S,
        standLiftY: (hasStageStand ? 0.095 : 0.014) * S,
        guitarTiltRad: hasStageStand ? -0.12 : 0.0,
        bodyCenterY: (isParlor ? 0.23 : 0.255) * S,
        standFootW: 0.205 * S,
        standFrontZ: 0.165 * S,
        standBackZ: -0.205 * S,
        standTopY: 0.365 * S,
        rStandTube: 0.011 * S,
        rFoot: 0.017 * S
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
    const matTopWood = makeMat('mat_guitar_top', 'wood_natural', { color: pal.top, roughness: 0.42, metalness: 0.02 });
    const matSideWood = makeMat('mat_guitar_side', 'wood_natural', { color: pal.side, roughness: 0.56, metalness: 0.02 });
    const matNeckWood = makeMat('mat_guitar_neck', 'wood_natural', { color: pal.neck, roughness: 0.62, metalness: 0.02 });
    const matFretboard = makeMat('mat_guitar_board', 'wood_natural', { color: pal.board, roughness: 0.74, metalness: 0.02 });
    const matBinding = makeMat('mat_guitar_binding', 'secondary_trim', { color: pal.binding, roughness: 0.36, metalness: 0.04 });
    const matPickguard = makeMat('mat_guitar_guard', 'primary_surface', { color: pal.guard, roughness: 0.22, metalness: 0.06 });
    const matHardware = makeMat('mat_guitar_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matString = makeMat('mat_guitar_string', 'metal_hardware', { color: '#DFC388', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matStand = makeMat('mat_stand_steel', 'metal_hardware', { color: pal.stand, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.78 });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', { color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_tuner_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matRosetteDecal = makeCanvasDecal('mat_rosette_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.48, rHole = w * 0.34;
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath(); ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fillStyle = '#E8D6B5'; ctx.fill();
        ctx.beginPath(); ctx.arc(cx, cy, rOuter * 0.94, 0, Math.PI * 2);
        ctx.fillStyle = '#3B2314'; ctx.fill();
        const segs = 36;
        for (let i = 0; i < segs; i++) {
            const a0 = (i / segs) * Math.PI * 2;
            const a1 = ((i + 0.5) / segs) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx, cy, rOuter * 0.84, a0, a1);
            ctx.strokeStyle = i % 2 === 0 ? '#D4A24C' : '#F6EBD4';
            ctx.lineWidth = w * 0.036;
            ctx.stroke();
        }
        ctx.beginPath(); ctx.arc(cx, cy, rHole * 1.07, 0, Math.PI * 2);
        ctx.fillStyle = '#F2E5C9'; ctx.fill();
        const grad = ctx.createRadialGradient(cx, cy - h * 0.05, rHole * 0.1, cx, cy, rHole);
        grad.addColorStop(0, '#231710');
        grad.addColorStop(0.75, '#120B07');
        grad.addColorStop(1, '#080503');
        ctx.beginPath(); ctx.arc(cx, cy, rHole, 0, Math.PI * 2);
        ctx.fillStyle = grad; ctx.fill();
        ctx.fillStyle = 'rgba(235, 214, 175, 0.72)';
        ctx.fillRect(cx - rHole * 0.48, cy - rHole * 0.24, rHole * 0.96, rHole * 0.48);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 3;
        ctx.strokeRect(cx - rHole * 0.44, cy - rHole * 0.20, rHole * 0.88, rHole * 0.40);
        ctx.fillStyle = '#2A180E';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LUTHIER', cx, cy - 10, rHole * 0.78);
        ctx.font = '18px serif';
        ctx.fillText('NO. 1968', cx, cy + 16, rHole * 0.78);
    }, { size: 512, clipCircle: true, roughness: 0.46, metalness: 0.04 });

    const matHeadCrest = makeCanvasDecal('mat_head_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EBD8B0';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.68);
        ctx.quadraticCurveTo(w * 0.50, h * 0.22, w * 0.82, h * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#F4E5C2';
        ctx.font = 'italic bold 48px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SOLARIS', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });

    const matTunerScreen = makeCanvasDecal('mat_tuner_screen', (ctx, w, h) => {
        ctx.fillStyle = '#11161C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2E3B4A';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const bars = 9;
        for (let i = 0; i < bars; i++) {
            const bx = w * (0.14 + i * 0.09);
            const isCenter = i === 4;
            ctx.fillStyle = isCenter ? '#4ADE80' : (Math.abs(i - 4) === 1 ? '#FACC15' : '#38BDF8');
            ctx.fillRect(bx - 6, h * 0.22, 12, isCenter ? h * 0.28 : h * 0.18);
        }
        ctx.fillStyle = '#E2F8FF';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E2', w * 0.5, h * 0.70, w * 0.76);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.20 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_sunburst;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_guitar_top) matByName.mat_guitar_top.color.set(p.top);
        if (matByName.mat_guitar_side) matByName.mat_guitar_side.color.set(p.side);
        if (matByName.mat_guitar_neck) matByName.mat_guitar_neck.color.set(p.neck);
        if (matByName.mat_guitar_board) matByName.mat_guitar_board.color.set(p.board);
        if (matByName.mat_guitar_binding) matByName.mat_guitar_binding.color.set(p.binding);
        if (matByName.mat_guitar_guard) matByName.mat_guitar_guard.color.set(p.guard);
        if (matByName.mat_guitar_metal) matByName.mat_guitar_metal.color.set(p.metal);
        if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.stand);
        if (matByName.mat_tuner_glow) {
            matByName.mat_tuner_glow.color.set(g);
            setDayEmissive(matByName.mat_tuner_glow, g, 0.28);
            setNightEmissive(matByName.mat_tuner_glow, g, 1.50);
        }
        if (matByName.mat_tuner_screen) {
            setDayEmissive(matByName.mat_tuner_screen, g, 0.30);
            setNightEmissive(matByName.mat_tuner_screen, g, 1.20);
        }
    });

    function evalGuitarHalfW(u, isRightSide) {
        const cap = Math.pow(Math.sin(Math.PI * clamp(u, 0.001, 0.999, 0.5)), 0.44);
        const gLow = Math.exp(-Math.pow((u - 0.27) / 0.22, 2));
        const gUp = Math.exp(-Math.pow((u - 0.80) / 0.18, 2));
        const gWaist = Math.exp(-Math.pow((u - 0.58) / 0.11, 2));
        let w = (L.bodyWWaist + (L.bodyWLower - L.bodyWWaist) * gLow + (L.bodyWUpper - L.bodyWWaist) * gUp - 0.018 * S * gWaist) * cap;
        if (isCutaway && isRightSide && u > 0.66 && u < 0.98) {
            const cutBump = Math.exp(-Math.pow((u - 0.84) / 0.095, 2));
            w = Math.max(L.neckWBase * 0.62, w - 0.068 * S * cutBump);
        }
        return Math.max(0.004 * S, w);
    }

    function makeBodyOutline(scaleXY = 1.0) {
        const pts = [];
        const steps = 26;
        pts.push([0, -L.bodyH * 0.5 * scaleXY]);
        for (let i = 1; i < steps; i++) {
            const u = i / steps;
            pts.push([evalGuitarHalfW(u, true) * scaleXY, (u - 0.5) * L.bodyH * scaleXY]);
        }
        pts.push([0, L.bodyH * 0.5 * scaleXY]);
        for (let i = steps - 1; i >= 1; i--) {
            const u = i / steps;
            pts.push([-evalGuitarHalfW(u, false) * scaleXY, (u - 0.5) * L.bodyH * scaleXY]);
        }
        return pts;
    }

    const guitarRig = makeGroup('guitar_assembly');
    guitarRig.position.set(0, L.standLiftY, hasStageStand ? 0.025 * S : 0);
    guitarRig.rotation.x = L.guitarTiltRad;
    animGroup.add(guitarRig);

    const bodyPts = makeBodyOutline(1.0);
    const platePts = makeBodyOutline(0.955);

    const bodySidesGeo = makeBeveledExtrude(bodyPts, L.bodyD, L.bodyBevel, {
        axis: 'z', bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.12
    });
    const bodySides = markNamedPart(makeMesh('guitar_body_sides', bodySidesGeo, matSideWood));
    bodySides.position.set(0, L.bodyCenterY, 0);
    guitarRig.add(bodySides);

    const bindGeo = makeBeveledExtrude(bodyPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true });
    const frontBinding = makeMesh('guitar_binding_front', bindGeo, matBinding);
    frontBinding.position.set(0, L.bodyCenterY, L.bodyD * 0.5 - 0.002 * S);
    const backBinding = makeMesh('guitar_binding_back', bindGeo, matBinding);
    backBinding.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 + 0.002 * S);
    guitarRig.add(frontBinding, backBinding);
    bindGeo.dispose();

    const plateGeo = makeBeveledExtrude(platePts, L.topPlateD, 0.003 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true });
    const topBoard = markNamedPart(makeMesh('guitar_soundboard_top', plateGeo, matTopWood));
    topBoard.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.003 * S);
    const backBoard = markNamedPart(makeMesh('guitar_body_back', plateGeo, matSideWood));
    backBoard.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.003 * S);
    guitarRig.add(topBoard, backBoard);
    plateGeo.dispose();
    bodySidesGeo.dispose();

    const zTopFace = L.bodyD * 0.5 + 0.003 * S + L.topPlateD * 0.5;
    const zBackFace = -(L.bodyD * 0.5 + 0.003 * S + L.topPlateD * 0.5);

    const backStrip = makeMesh('guitar_back_center_strip', makeRoundedBox(0.012 * S, L.bodyH * 0.88, 0.005 * S, 0.002 * S, 1, 2.4), matBinding);
    backStrip.position.set(0, L.bodyCenterY, zBackFace - 0.002 * S);
    guitarRig.add(backStrip);

    const soundholeY = L.bodyCenterY + L.bodyH * 0.14;
    mountSurfaceDecal('guitar_rosette_decal', topBoard, matRosetteDecal, [L.rSoundhole * 2.55, L.rSoundhole * 2.55], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, soundholeY - L.bodyCenterY]
    });

    const guardPts = [
        [0.044 * S, 0.048 * S], [0.072 * S, 0.032 * S], [0.112 * S, -0.012 * S],
        [0.128 * S, -0.064 * S], [0.106 * S, -0.108 * S], [0.068 * S, -0.112 * S],
        [0.056 * S, -0.070 * S], [0.068 * S, -0.022 * S], [0.054 * S, 0.018 * S]
    ];
    const guardGeo = makeBeveledExtrude(guardPts, 0.004 * S, 0.0015 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.006 * S });
    const pickguard = markNamedPart(makeMesh('guitar_pickguard', guardGeo, matPickguard));
    pickguard.position.set(0, soundholeY, zTopFace + 0.0025 * S);
    guitarRig.add(pickguard);
    guardGeo.dispose();

    const bridgeY = L.bodyCenterY - L.bodyH * 0.16;
    const bridgePts = [
        [-L.bridgeW * 0.5, -L.bridgeH * 0.28], [-L.bridgeW * 0.24, -L.bridgeH * 0.52],
        [L.bridgeW * 0.24, -L.bridgeH * 0.52], [L.bridgeW * 0.5, -L.bridgeH * 0.28],
        [L.bridgeW * 0.5, L.bridgeH * 0.34], [-L.bridgeW * 0.5, L.bridgeH * 0.34]
    ];
    const bridgeGeo = makeBeveledExtrude(bridgePts, L.bridgeD, 0.0025 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.004 * S });
    const bridgeMesh = markNamedPart(makeMesh('guitar_bridge', bridgeGeo, matFretboard));
    bridgeMesh.position.set(0, bridgeY, zTopFace + L.bridgeD * 0.5);
    guitarRig.add(bridgeMesh);
    bridgeGeo.dispose();

    const saddle = makeMesh('guitar_bridge_saddle', makeRoundedBox(L.bridgeW * 0.56, 0.005 * S, 0.010 * S, 0.0015 * S, 1, 2.4), matBinding);
    saddle.position.set(0, bridgeY + 0.003 * S, zTopFace + L.bridgeD + 0.003 * S);
    saddle.rotation.z = -0.04;
    guitarRig.add(saddle);

    const rPin = 0.0034 * S;
    const pinGeo = makeLatheProfile([[0, 0], [rPin, 0.002 * S], [rPin * 1.2, 0.007 * S], [0, 0.009 * S]], 8);
    const bridgeStringXs = [];
    for (let i = 0; i < 6; i++) {
        const px = (-0.5 + i / 5) * (0.056 * S);
        bridgeStringXs.push(px);
        const pin = makeMesh(`guitar_bridge_pin_${i + 1}`, pinGeo, matBinding);
        pin.rotation.x = Math.PI * 0.5;
        pin.position.set(px, bridgeY - 0.009 * S, zTopFace + L.bridgeD);
        guitarRig.add(pin);
    }
    pinGeo.dispose();

    const neckStartY = L.bodyCenterY + L.bodyH * 0.45;
    const nutY = neckStartY + L.neckLen;
    const neckFrontZ = zTopFace - 0.002 * S;

    const neckProfile = [];
    const nArc = 10;
    neckProfile.push([-0.5, 0], [0.5, 0]);
    for (let i = 1; i < nArc; i++) {
        const a = (i / nArc) * Math.PI;
        neckProfile.push([Math.cos(a) * 0.5, -Math.sin(a)]);
    }
    const neckGeo = makeLoftSurface(
        [[0, neckStartY - 0.015 * S, neckFrontZ], [0, neckStartY + L.neckLen * 0.5, neckFrontZ], [0, nutY + 0.008 * S, neckFrontZ]],
        [
            { t: 0, profile: neckProfile, scaleX: L.neckWBase, scaleY: L.neckD * 1.05 },
            { t: 0.5, profile: neckProfile, scaleX: (L.neckWBase + L.neckWNut) * 0.5, scaleY: L.neckD },
            { t: 1, profile: neckProfile, scaleX: L.neckWNut, scaleY: L.neckD * 0.90 }
        ],
        { tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
    );
    const neckMesh = markNamedPart(makeMesh('guitar_neck', neckGeo, matNeckWood));
    guitarRig.add(neckMesh);

    const heelMesh = makeMesh('guitar_neck_heel', makeRoundedBox(L.neckWBase * 0.88, 0.072 * S, L.bodyD * 0.72, 0.016 * S, 2, smoothVal, 0.72), matNeckWood);
    heelMesh.position.set(0, neckStartY - 0.012 * S, 0.005 * S);
    guitarRig.add(heelMesh);

    const boardStartY = soundholeY + L.rSoundhole + 0.008 * S;
    const boardLen = nutY - boardStartY;
    const boardGeo = makeRoundedBox(L.neckWBase * 1.04, boardLen, L.fretboardD, 0.0025 * S, 2, 2.5, L.neckWNut / (L.neckWBase * 1.04));
    const fretboard = markNamedPart(makeMesh('guitar_fretboard', boardGeo, matFretboard));
    fretboard.position.set(0, boardStartY + boardLen * 0.5, neckFrontZ + L.fretboardD * 0.5 + 0.002 * S);
    guitarRig.add(fretboard);

    const zFretTop = neckFrontZ + L.fretboardD + 0.002 * S;
    const nutMesh = makeMesh('guitar_nut', makeRoundedBox(L.neckWNut * 1.02, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4), matBinding);
    nutMesh.position.set(0, nutY + 0.002 * S, zFretTop + 0.003 * S);
    guitarRig.add(nutMesh);

    const inlayFrets = new Set([3, 5, 7, 9, 12]);
    const rDot = 0.0032 * S;
    const dotGeo = new THREE.CylinderGeometry(rDot, rDot, 0.003 * S, 8);
    dotGeo.rotateX(Math.PI * 0.5);
    let prevFretY = nutY;
    for (let f = 1; f <= 14; f++) {
        const frac = 1 - Math.pow(0.944, f);
        const fy = nutY - frac * (boardLen * 1.12);
        if (fy < boardStartY + 0.010 * S) break;
        const tW = clamp((fy - boardStartY) / boardLen, 0, 1, 0.5);
        const fw = L.neckWBase * (1 - tW) + L.neckWNut * tW;
        const fretBar = makeMesh(`guitar_fret_${f}`, makeRoundedBox(fw * 0.96, 0.0026 * S, 0.0032 * S, 0.001 * S, 1, 2.4), matHardware);
        fretBar.position.set(0, fy, zFretTop + 0.0012 * S);
        guitarRig.add(fretBar);
        if (inlayFrets.has(f)) {
            const midY = (prevFretY + fy) * 0.5;
            if (f === 12) {
                for (const sgn of [-1, 1]) {
                    const dot = makeMesh(`guitar_inlay_${f}_${sgn > 0 ? 'l' : 'r'}`, dotGeo, matBinding, false);
                    dot.position.set(sgn * 0.011 * S, midY, zFretTop + 0.0012 * S);
                    guitarRig.add(dot);
                }
            } else {
                const dot = makeMesh(`guitar_inlay_${f}`, dotGeo, matBinding, false);
                dot.position.set(0, midY, zFretTop + 0.0012 * S);
                guitarRig.add(dot);
            }
        }
        prevFretY = fy;
    }
    dotGeo.dispose();

    const headGroup = makeGroup('guitar_headstock_group');
    headGroup.position.set(0, nutY + 0.004 * S, neckFrontZ + 0.002 * S);
    headGroup.rotation.x = L.headTiltRad;
    guitarRig.add(headGroup);

    const headPts = [
        [-L.headWBase * 0.5, 0], [L.headWBase * 0.5, 0],
        [L.headWTop * 0.5, L.headLen * 0.88], [L.headWTop * 0.36, L.headLen],
        [-L.headWTop * 0.36, L.headLen], [-L.headWTop * 0.5, L.headLen * 0.88]
    ];
    const headGeo = makeBeveledExtrude(headPts, L.headD, 0.003 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.004 * S });
    const headMesh = markNamedPart(makeMesh('guitar_headstock', headGeo, matFretboard));
    headMesh.position.set(0, 0, -L.headD * 0.5);
    headGroup.add(headMesh);
    headGeo.dispose();

    mountSurfaceDecal('guitar_head_crest_decal', headMesh, matHeadCrest, [L.headWTop * 0.72, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, L.headLen * 0.32]
    });

    const rPost = 0.0042 * S;
    const postGeo = makeLatheProfile([[0, 0], [rPost * 1.45, 0], [rPost * 1.45, 0.004 * S], [rPost, 0.004 * S], [rPost, 0.022 * S], [0, 0.024 * S]], 8);
    const gearGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.014 * S, 0.003 * S, 1, 2.4));
    const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.008 * S, 0.004 * S, 2, 2.3));
    const postAnchorsInGuitar = [];

    for (let i = 0; i < 6; i++) {
        const isRight = i >= 3;
        const row = isRight ? (5 - i) : i;
        const sgn = isRight ? 1 : -1;
        const py = L.headLen * (0.24 + row * 0.25);
        const px = sgn * (L.headWBase * 0.34 + row * 0.0045 * S);

        const post = makeMesh(`guitar_tuner_post_${i + 1}`, postGeo, matHardware);
        post.rotation.x = Math.PI * 0.5;
        post.position.set(px, py, 0);
        const gear = makeMesh(`guitar_tuner_gear_${i + 1}`, gearGeo, matHardware);
        gear.position.set(px, py, -L.headD - 0.004 * S);
        const peg = makeMesh(`guitar_tuner_peg_${i + 1}`, pegGeo, matHardware);
        peg.position.set(sgn * (L.headWTop * 0.5 + 0.015 * S), py, -L.headD * 0.65);
        makeStrutBetween(`guitar_tuner_stem_${i + 1}`, [px, py, -L.headD * 0.65], [sgn * (L.headWTop * 0.5 + 0.008 * S), py, -L.headD * 0.65], 0.003 * S, matHardware, { parent: headGroup, radialSeg: 6 });
        headGroup.add(post, gear, peg);

        const localPost = new THREE.Vector3(px, py, 0.015 * S).applyEuler(headGroup.rotation).add(headGroup.position);
        postAnchorsInGuitar.push([localPost.x, localPost.y, localPost.z]);
    }
    postGeo.dispose(); gearGeo.dispose(); pegGeo.dispose();

    const zStringBridge = zTopFace + L.bridgeD + 0.008 * S;
    const zStringNut = zFretTop + 0.007 * S;
    for (let i = 0; i < 6; i++) {
        const rStr = (0.0020 - i * 0.00014) * S;
        const bx = bridgeStringXs[i];
        const nx = (-0.5 + i / 5) * (L.neckWNut * 0.78);
        makeStrutBetween(`guitar_string_${i + 1}`, [bx, bridgeY + 0.003 * S, zStringBridge], [nx, nutY + 0.002 * S, zStringNut], rStr, matString, { parent: guitarRig, embed: 0.002 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`guitar_string_head_${i + 1}`, [nx, nutY + 0.002 * S, zStringNut], postAnchorsInGuitar[i], rStr * 0.9, matString, { parent: guitarRig, embed: 0.002 * S, radialSeg: 6, shadow: false });
    }

    const rBtn = 0.0075 * S;
    const btnGeo = makeLatheProfile([[0, 0], [rBtn * 0.55, 0], [rBtn * 0.55, 0.007 * S], [rBtn, 0.010 * S], [rBtn, 0.015 * S], [0, 0.016 * S]], 10);
    const endpin = makeMesh('guitar_endpin', btnGeo, matHardware);
    endpin.rotation.x = Math.PI;
    endpin.position.set(0, L.bodyCenterY - L.bodyH * 0.5 + 0.003 * S, 0);
    const heelPin = makeMesh('guitar_heel_strap_btn', btnGeo, matHardware);
    heelPin.rotation.x = -Math.PI * 0.5;
    heelPin.position.set(0, neckStartY - 0.015 * S, -L.bodyD * 0.36);
    guitarRig.add(endpin, heelPin);
    btnGeo.dispose();

    const preampY = L.bodyCenterY + L.bodyH * 0.25;
    const preampX = -evalGuitarHalfW(0.75, false) - 0.002 * S;
    const preampPlate = markNamedPart(makeMesh('guitar_side_preamp', bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.068 * S, 0.044 * S, 0.003 * S, 1, 2.4)), matStand));
    preampPlate.position.set(preampX, preampY, 0);
    const preampLed = makeMesh('guitar_preamp_led', makeRoundedBox(0.005 * S, 0.012 * S, 0.016 * S, 0.0015 * S, 1, 2.4), matGlow, false);
    preampLed.position.set(preampX - 0.004 * S, preampY + 0.016 * S, 0);
    guitarRig.add(preampPlate, preampLed);
    const knobGeo = makeLatheProfile([[0, 0], [0.005 * S, 0], [0.0045 * S, 0.007 * S], [0, 0.0075 * S]], 8);
    for (let k = 0; k < 3; k++) {
        const knob = makeMesh(`guitar_preamp_knob_${k + 1}`, knobGeo, matHardware);
        knob.rotation.z = Math.PI * 0.5;
        knob.position.set(preampX - 0.003 * S, preampY - 0.004 * S - k * 0.011 * S, (k - 1) * 0.008 * S);
        guitarRig.add(knob);
    }
    knobGeo.dispose();

    if (hasClipTuner) {
        const tunerGroup = makeGroup('guitar_clip_tuner');
        tunerGroup.position.set(-L.headWTop * 0.28, L.headLen + 0.006 * S, -L.headD * 0.5);
        headGroup.add(tunerGroup);
        const clampJaw = makeMesh('tuner_clamp_jaw', makeRoundedBox(0.022 * S, 0.020 * S, 0.028 * S, 0.004 * S, 1, 2.4), matRubber);
        clampJaw.position.set(0, -0.004 * S, 0);
        const tunerArm = makeStrutBetween('tuner_swivel_arm', [0, 0.004 * S, 0], [-0.008 * S, 0.024 * S, 0.010 * S], 0.0045 * S, matStand, { parent: tunerGroup, radialSeg: 6 });
        const tunerBody = markNamedPart(makeMesh('tuner_display_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.5)), matStand));
        tunerBody.position.set(-0.008 * S, 0.036 * S, 0.012 * S);
        tunerGroup.add(clampJaw, tunerArm, tunerBody);
        mountSurfaceDecal('tuner_lcd_decal', tunerBody, matTunerScreen, [0.042 * S, 0.028 * S], { face: '+z', surfaceOffset: 0.0045 });
        const tunerBeacon = makeMesh('tuner_led_dot', makeRoundedBox(0.010 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.4), matGlow, false);
        tunerBeacon.position.set(-0.008 * S, 0.055 * S, 0.014 * S);
        tunerGroup.add(tunerBeacon);
    }

    if (hasStageStand) {
        const standGroup = makeGroup('guitar_stage_stand');
        animGroup.add(standGroup);
        const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.018 * S], [L.rStandTube * 1.15, 0.026 * S], [0, 0.026 * S]], 10);
        const topZ = -0.048 * S;
        const cradleY = L.standLiftY + 0.012 * S;
        const cradleFrontZ = 0.145 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fx = sgn * L.standFootW;
            const tx = sgn * 0.068 * S;
            const bx = sgn * (L.standFootW * 0.82);

            makeStrutBetween(`stand_front_leg_${tag}`, [fx, 0.018 * S, L.standFrontZ], [tx, L.standTopY, topZ], L.rStandTube, matStand, { parent: standGroup, embed: 0.012 * S, radialSeg: 10 });
            makeStrutBetween(`stand_rear_leg_${tag}`, [bx, 0.018 * S, L.standBackZ], [tx, L.standTopY, topZ], L.rStandTube, matStand, { parent: standGroup, embed: 0.012 * S, radialSeg: 10 });
            makeStrutBetween(`stand_cradle_arm_${tag}`, [sgn * (L.standFootW * 0.80), cradleY, 0.065 * S], [sgn * (L.standFootW * 0.72), cradleY - 0.010 * S, cradleFrontZ], L.rStandTube * 1.25, matRubber, { parent: standGroup, embed: 0.010 * S, radialSeg: 10 });
            makeStrutBetween(`stand_cradle_hook_${tag}`, [sgn * (L.standFootW * 0.72), cradleY - 0.010 * S, cradleFrontZ], [sgn * (L.standFootW * 0.72), cradleY + 0.038 * S, cradleFrontZ + 0.014 * S], L.rStandTube * 1.15, matRubber, { parent: standGroup, embed: 0.008 * S, radialSeg: 8 });

            const footF = makeMesh(`stand_foot_front_${tag}`, footGeo, matRubber);
            footF.position.set(fx, 0, L.standFrontZ);
            const footB = makeMesh(`stand_foot_rear_${tag}`, footGeo, matRubber);
            footB.position.set(bx, 0, L.standBackZ);
            standGroup.add(footF, footB);
        }
        footGeo.dispose();

        makeStrutBetween('stand_top_yoke', [-0.072 * S, L.standTopY, topZ], [0.072 * S, L.standTopY, topZ], L.rStandTube * 1.1, matStand, { parent: standGroup, embed: 0.012 * S, radialSeg: 10 });
        makeStrutBetween('stand_lower_brace', [-L.standFootW * 0.80, cradleY, 0.065 * S], [L.standFootW * 0.80, cradleY, 0.065 * S], L.rStandTube * 0.95, matStand, { parent: standGroup, embed: 0.012 * S, radialSeg: 8 });
        makeStrutBetween('stand_rear_brace', [-L.standFootW * 0.72, 0.14 * S, L.standBackZ * 0.78], [L.standFootW * 0.72, 0.14 * S, L.standBackZ * 0.78], L.rStandTube * 0.85, matStand, { parent: standGroup, embed: 0.012 * S, radialSeg: 8 });

        const backPad = markNamedPart(makeMesh('stand_backrest_pad', makeRoundedBox(0.165 * S, 0.056 * S, 0.030 * S, 0.012 * S, 2, smoothVal), matRubber));
        backPad.position.set(0, L.standTopY - 0.008 * S, topZ + 0.012 * S);
        backPad.rotation.x = L.guitarTiltRad;
        standGroup.add(backPad);
    }

    addSocket('grip', guitarRig, [0, neckStartY + L.neckLen * 0.45, neckFrontZ], [0, 0, 0], { provides: 'tool', accepts: ['prop_small'] });
    addSocket('slot_1', headGroup, [0, L.headLen * 0.95, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(guitarRig, { name: 'col_guitar_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasStageStand) {
        addAutoCollider(animGroup, { name: 'col_guitar_stand_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}