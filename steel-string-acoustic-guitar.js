// Asset: steel_string_acoustic_guitar | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized dreadnought/cutaway/parlor steel-string acoustic guitar with Sitka spruce top,
// rosewood body, 3+3 die-cast tuners, phosphor-bronze strings, optional clip-on tuner & A-frame stand.

export const meta = {
    id: 'steel_string_acoustic_guitar',
    name: 'Steel String Acoustic Guitar',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'showcase_display'],
    sceneTags: ['guitar', 'acoustic', 'music', 'stage', 'instrument', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'natural_spruce', options: ['natural_spruce', 'sunburst_amber', 'ebony_stage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyStyle: { type: 'select', group: 'structure', default: 'dreadnought', options: ['dreadnought', 'cutaway', 'parlor'] },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        hasClipTuner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Natural Spruce Dreadnought', values: { colorway: 'natural_spruce', accentColor: '', bodyStyle: 'dreadnought', hasStageStand: true, hasClipTuner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Parlor Acoustic', values: { colorway: 'natural_spruce', accentColor: '', bodyStyle: 'parlor', hasStageStand: false, hasClipTuner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sunburst Stage Dreadnought', values: { colorway: 'sunburst_amber', accentColor: '', bodyStyle: 'dreadnought', hasStageStand: true, hasClipTuner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Stage Cutaway', values: { colorway: 'ebony_stage', accentColor: '#00E5FF', bodyStyle: 'cutaway', hasStageStand: true, hasClipTuner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunburst Cutaway Solo', values: { colorway: 'sunburst_amber', accentColor: '#FF9E2C', bodyStyle: 'cutaway', hasStageStand: false, hasClipTuner: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tube_guitar_amplifier', 'stage_microphone_stand', 'wooden_acoustic_stool', 'analog_pedalboard_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['natural_spruce', 'sunburst_amber', 'ebony_stage'], 'natural_spruce');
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
        natural_spruce: {
            top: '#E6C38E', back: '#7B4626', neck: '#8C5430', fretboard: '#36261E',
            binding: '#F6ECD8', pickguard: '#592314', rosette: '#C99642',
            metal: '#C8D2DC', string: '#D8A866', stand: '#2B3038', foam: '#1E2228', glow: '#00E5FF'
        },
        sunburst_amber: {
            top: '#B86426', back: '#542A16', neck: '#6E3C1E', fretboard: '#2B1E18',
            binding: '#F4E5C2', pickguard: '#3B180E', rosette: '#E0AE52',
            metal: '#D4A854', string: '#E2B66E', stand: '#292D34', foam: '#1B1E24', glow: '#FF9E2C'
        },
        ebony_stage: {
            top: '#262A32', back: '#1E222A', neck: '#30343E', fretboard: '#1C1E24',
            binding: '#EAE4D8', pickguard: '#3D4452', rosette: '#7EC8E3',
            metal: '#D0D8E2', string: '#D6AA6E', stand: '#23272F', foam: '#171A20', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.natural_spruce;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isParlor = bodyStyle === 'parlor';
    const isCutaway = bodyStyle === 'cutaway';

    const L = strictLayout({
        S,
        bodyH: (isParlor ? 0.46 : 0.50) * S,
        lowerW: (isParlor ? 0.345 : 0.402) * S,
        waistW: (isParlor ? 0.215 : 0.272) * S,
        upperW: (isParlor ? 0.252 : 0.302) * S,
        bodyD: (isParlor ? 0.098 : 0.114) * S,
        rSoundhole: (isParlor ? 0.045 : 0.050) * S,
        soundholeY: (isParlor ? 0.312 : 0.340) * S,
        bridgeY: (isParlor ? 0.138 : 0.148) * S,
        bridgeW: (isParlor ? 0.142 : 0.156) * S,
        bridgeH: 0.036 * S,
        nutY: (isParlor ? 0.785 : 0.840) * S,
        nutW: 0.045 * S,
        neckHeelW: 0.058 * S,
        headLen: 0.175 * S,
        headWBot: 0.056 * S,
        headWTop: 0.074 * S,
        headTiltX: -0.22,
        tiltX: hasStageStand ? -0.16 : 0.0,
        guitarBaseY: hasStageStand ? 0.135 * S : 0.0,
        guitarBaseZ: hasStageStand ? 0.045 * S : 0.0,
        rStandTube: 0.011 * S
    });

    const zCoreHalf = L.bodyD * 0.44;
    const zTop = L.bodyD * 0.50;
    const zBack = -L.bodyD * 0.50;

    const matTop = makeMat('mat_guitar_top', 'wood_natural', {
        color: pal.top, roughness: 0.54, metalness: 0.02,
        clearcoat: 0.28, clearcoatRoughness: 0.26, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matBack = makeMat('mat_guitar_back', 'wood_natural', {
        color: pal.back, roughness: 0.64, metalness: 0.02,
        clearcoat: 0.20, clearcoatRoughness: 0.32, microKind: 'wood'
    });
    const matNeck = makeMat('mat_guitar_neck', 'wood_natural', {
        color: pal.neck, roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matFretboard = makeMat('mat_guitar_fretboard', 'wood_natural', {
        color: pal.fretboard, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matBinding = makeMat('mat_guitar_binding', 'secondary_trim', {
        color: pal.binding, roughness: 0.42, metalness: 0.04
    });
    const matPickguard = makeMat('mat_guitar_pickguard', 'secondary_trim', {
        color: pal.pickguard, roughness: 0.22, metalness: 0.06
    });
    const matRosette = makeMat('mat_guitar_rosette', 'secondary_trim', {
        color: pal.rosette, roughness: 0.26, metalness: 0.36, hdrMetalness: 0.68
    });
    const matMetal = makeMat('mat_guitar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStrings = makeMat('mat_guitar_strings', 'metal_hardware', {
        color: pal.string, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPearl = makeMat('mat_guitar_pearl', 'secondary_trim', {
        color: '#F2F6FA', roughness: 0.14, metalness: 0.22, hdrMetalness: 0.45
    });
    const matDarkInterior = makeMat('mat_guitar_interior', 'primary_surface', {
        color: '#191310', roughness: 0.90, metalness: 0.0
    });
    const matStand = makeMat('mat_stand_steel', 'metal_hardware', {
        color: pal.stand, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matFoam = makeMat('mat_stand_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_guitar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalSoundhole = makeCanvasDecal('decal_soundhole_label', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        const grad = ctx.createRadialGradient(cx, cy, r * 0.12, cx, cy, r);
        grad.addColorStop(0, '#2A1D14');
        grad.addColorStop(0.72, '#1A110B');
        grad.addColorStop(1, '#0F0906');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(138, 96, 56, 0.32)';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.85, cy - r * 0.65);
        ctx.lineTo(cx + r * 0.85, cy + r * 0.65);
        ctx.moveTo(cx + r * 0.85, cy - r * 0.65);
        ctx.lineTo(cx - r * 0.85, cy + r * 0.65);
        ctx.stroke();

        const lw = w * 0.54, lh = h * 0.32;
        ctx.fillStyle = '#E8D5B0';
        ctx.fillRect(cx - lw * 0.5, cy - lh * 0.5, lw, lh);
        ctx.strokeStyle = '#7A4E28';
        ctx.lineWidth = 4;
        ctx.strokeRect(cx - lw * 0.46, cy - lh * 0.42, lw * 0.92, lh * 0.84);

        ctx.fillStyle = '#3B2312';
        ctx.font = `bold ${Math.round(w * 0.068)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('OPENPOLY', cx, cy - h * 0.02, lw * 0.84);
        ctx.font = `${Math.round(w * 0.048)}px Georgia, serif`;
        ctx.fillText('LUTHIER SERIES', cx, cy + h * 0.07, lw * 0.84);
    }, { size: 256, clipCircle: true, roughness: 0.86, metalness: 0.0 });

    const decalHeadLogo = makeCanvasDecal('decal_headstock_logo', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C67A';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.68);
        ctx.quadraticCurveTo(w * 0.5, h * 0.84, w * 0.86, h * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#F5DF9E';
        ctx.font = `italic bold ${Math.round(h * 0.36)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('OP3D', w * 0.5, h * 0.54, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.42 });

    const decalTunerScreen = makeCanvasDecal('decal_tuner_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A3648';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);

        const bars = 9;
        for (let i = 0; i < bars; i++) {
            const bx = w * (0.12 + i * 0.092);
            const isCenter = i === 4;
            ctx.fillStyle = isCenter ? '#38F29A' : (i === 3 || i === 5 ? '#00D8FF' : '#26384C');
            const bh = isCenter ? h * 0.24 : h * 0.15;
            ctx.fillRect(bx, h * 0.16 + (h * 0.24 - bh), w * 0.062, bh);
        }
        ctx.fillStyle = '#E8F8FF';
        ctx.font = `bold ${Math.round(h * 0.38)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('E2', w * 0.38, h * 0.82, w * 0.45);
        ctx.fillStyle = '#6AE8FF';
        ctx.font = `bold ${Math.round(h * 0.18)}px monospace`;
        ctx.fillText('440Hz', w * 0.74, h * 0.78, w * 0.38);
    }, {
        width: 256, height: 160, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.natural_spruce;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_guitar_top) matByName.mat_guitar_top.color.set(p.top);
        if (matByName.mat_guitar_back) matByName.mat_guitar_back.color.set(p.back);
        if (matByName.mat_guitar_neck) matByName.mat_guitar_neck.color.set(p.neck);
        if (matByName.mat_guitar_fretboard) matByName.mat_guitar_fretboard.color.set(p.fretboard);
        if (matByName.mat_guitar_binding) matByName.mat_guitar_binding.color.set(p.binding);
        if (matByName.mat_guitar_pickguard) matByName.mat_guitar_pickguard.color.set(p.pickguard);
        if (matByName.mat_guitar_rosette) matByName.mat_guitar_rosette.color.set(p.rosette);
        if (matByName.mat_guitar_metal) matByName.mat_guitar_metal.color.set(p.metal);
        if (matByName.mat_guitar_strings) matByName.mat_guitar_strings.color.set(p.string);
        if (matByName.mat_guitar_glow) {
            matByName.mat_guitar_glow.color.set(g);
            setDayEmissive(matByName.mat_guitar_glow, g, 0.22);
            setNightEmissive(matByName.mat_guitar_glow, g, 1.55);
        }
        if (matByName.decal_tuner_screen) {
            setDayEmissive(matByName.decal_tuner_screen, g, 0.32);
            setNightEmissive(matByName.decal_tuner_screen, g, 1.15);
        }
    });

    const guitarRoot = makeGroup('guitar_assembly_root');
    animGroup.add(guitarRoot);
    const guitarOff = makeOffsetGroup(guitarRoot, 'guitar_pose_offset', {
        rot: [L.tiltX, 0, 0],
        pos: [0, L.guitarBaseY, L.guitarBaseZ]
    });

    const toStandWorld = (x, y, z) => {
        const c = Math.cos(L.tiltX), s = Math.sin(L.tiltX);
        return [x, L.guitarBaseY + y * c - z * s, L.guitarBaseZ + y * s + z * c];
    };

    const evalHalfW = (t) => {
        if (t <= 0.0 || t >= 1.0) return 0;
        const lb = L.lowerW * 0.5;
        const ww = L.waistW * 0.5;
        const ub = L.upperW * 0.5;
        const env = Math.pow(Math.sin(Math.PI * t), 0.42);
        const lowerPeak = lb * Math.exp(-Math.pow((t - 0.27) / 0.24, 2));
        const upperPeak = ub * Math.exp(-Math.pow((t - 0.79) / 0.20, 2));
        const waistDip = (lb * 0.5 + ub * 0.5 - ww) * 0.85 * Math.exp(-Math.pow((t - 0.56) / 0.13, 2));
        return Math.max(0.015 * S, (lowerPeak + upperPeak - waistDip) * env);
    };

    const buildBodyContour = (scaleXY = 1.0) => {
        const pts = [];
        const samples = 24;
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            const y = t * L.bodyH;
            const hw = evalHalfW(t) * scaleXY;
            pts.push([hw, y]);
        }
        for (let i = samples - 1; i >= 1; i--) {
            const t = i / samples;
            let y = t * L.bodyH;
            let hw = evalHalfW(t) * scaleXY;
            if (isCutaway && t > 0.66) {
                const u = (t - 0.66) / 0.34;
                const cutDip = Math.sin(Math.PI * Math.min(1, u * 1.12));
                hw = Math.max(L.neckHeelW * 0.58 * scaleXY, hw * (1 - 0.56 * cutDip));
                y -= 0.055 * S * Math.pow(u, 1.35) * (1 - 0.35 * u);
            }
            pts.push([-hw, y]);
        }
        return pts;
    };

    const bodyPts = buildBodyContour(1.0);
    const bodyCoreGeo = makeBeveledExtrude(bodyPts, zCoreHalf * 2, 0.005 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true });
    const bodyCore = markNamedPart(makeMesh('guitar_body_ribs', bodyCoreGeo, matBack));
    bodyCore.position.set(0, 0, 0);
    guitarOff.add(bodyCore);

    const topPlateThick = (zTop - zCoreHalf) + 0.008 * S;
    const topPlateGeo = makeBeveledExtrude(bodyPts, topPlateThick, 0.003 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true });
    const soundboard = markNamedPart(makeMesh('guitar_soundboard', topPlateGeo, matTop));
    soundboard.position.set(0, 0, zTop - topPlateThick * 0.5);
    guitarOff.add(soundboard);

    const backPlateGeo = makeBeveledExtrude(bodyPts, topPlateThick, 0.003 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true });
    const backPlate = markNamedPart(makeMesh('guitar_back_plate', backPlateGeo, matBack));
    backPlate.position.set(0, 0, zBack + topPlateThick * 0.5);
    guitarOff.add(backPlate);

    const backStrip = makeMesh('guitar_back_center_strip', makeRoundedBox(0.012 * S, L.bodyH * 0.92, 0.006 * S, 0.002 * S, 1, 2.4), matBinding);
    backStrip.position.set(0, L.bodyH * 0.5, zBack - 0.001 * S);
    guitarOff.add(backStrip);

    const bindingLoopPts = (zPlane) => bodyPts.map(([x, y]) => [x * 1.003, y, zPlane]);
    const frontBinding = markNamedPart(makeMesh('guitar_binding_front', makeTaperedTube(bindingLoopPts(zTop - 0.003 * S), 0.0048 * S, { closed: true, tubularSeg: 52, radialSeg: 8 }), matBinding));
    const backBinding = makeMesh('guitar_binding_back', makeTaperedTube(bindingLoopPts(zBack + 0.003 * S), 0.0048 * S, { closed: true, tubularSeg: 52, radialSeg: 8 }), matBinding);
    guitarOff.add(frontBinding, backBinding);

    const holeWellGeo = makeLatheProfile([[0, 0], [L.rSoundhole, 0], [L.rSoundhole, 0.005 * S], [0, 0.005 * S]], 24);
    const holeWell = markNamedPart(makeMesh('guitar_soundhole_well', holeWellGeo, matDarkInterior, false));
    holeWell.rotation.x = Math.PI * 0.5;
    holeWell.position.set(0, L.soundholeY, zTop - 0.001 * S);
    guitarOff.add(holeWell);
    holeWellGeo.dispose();

    mountSurfaceDecal('guitar_soundhole_decal', holeWell, decalSoundhole, [L.rSoundhole * 1.88, L.rSoundhole * 1.88], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0035 * S, parent: guitarOff
    });

    const rosetteRing = markNamedPart(makeMesh('guitar_rosette_ring', new THREE.TorusGeometry(L.rSoundhole + 0.007 * S, 0.0036 * S, 8, 28), matRosette));
    rosetteRing.position.set(0, L.soundholeY, zTop + 0.0022 * S);
    const rosetteOuter = makeMesh('guitar_rosette_outer', new THREE.TorusGeometry(L.rSoundhole + 0.013 * S, 0.0020 * S, 6, 28), matBinding);
    rosetteOuter.position.set(0, L.soundholeY, zTop + 0.0018 * S);
    guitarOff.add(rosetteRing, rosetteOuter);

    const pgPts = [
        [-L.rSoundhole * 0.52, L.soundholeY - L.rSoundhole * 1.10],
        [-L.rSoundhole * 1.18, L.soundholeY - L.rSoundhole * 0.72],
        [-L.rSoundhole * 1.24, L.soundholeY + L.rSoundhole * 0.12],
        [-L.lowerW * 0.34, L.soundholeY - 0.045 * S],
        [-L.lowerW * 0.38, L.soundholeY - 0.135 * S],
        [-L.lowerW * 0.25, L.soundholeY - 0.175 * S],
        [-L.rSoundhole * 0.45, L.soundholeY - 0.140 * S]
    ];
    const pickguard = markNamedPart(makeMesh('guitar_pickguard', makeBeveledExtrude(pgPts, 0.004 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }), matPickguard));
    pickguard.position.set(0, 0, zTop + 0.0018 * S);
    guitarOff.add(pickguard);

    const bw = L.bridgeW * 0.5, bh = L.bridgeH * 0.5;
    const bridgePts = [
        [-bw, -bh * 0.55], [-bw * 0.62, -bh * 0.78], [0, -bh], [bw * 0.62, -bh * 0.78], [bw, -bh * 0.55],
        [bw, bh * 0.65], [-bw, bh * 0.65]
    ];
    const bridgeMesh = markNamedPart(makeMesh('guitar_bridge', bakeConvexEdgeHighlight(makeBeveledExtrude(bridgePts, 0.011 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 })), matFretboard));
    bridgeMesh.position.set(0, L.bridgeY, zTop + 0.004 * S);
    guitarOff.add(bridgeMesh);

    const saddleMesh = makeMesh('guitar_saddle', makeRoundedBox(0.072 * S, 0.0045 * S, 0.009 * S, 0.0015 * S, 1, 2.5), matBinding);
    saddleMesh.position.set(0, L.bridgeY + 0.005 * S, zTop + 0.011 * S);
    saddleMesh.rotation.z = -0.04;
    guitarOff.add(saddleMesh);

    const rPin = 0.0032 * S;
    const pinGeo = makeLatheProfile([[0, 0], [rPin, 0], [rPin, 0.005 * S], [rPin * 0.65, 0.008 * S], [0, 0.009 * S]], 8);
    const stringSpreadBridge = 0.056 * S;
    const stringSpreadNut = 0.036 * S;
    for (let i = 0; i < 6; i++) {
        const u = i / 5 - 0.5;
        const px = u * stringSpreadBridge;
        const pin = makeMesh(`guitar_bridge_pin_${i + 1}`, pinGeo, matBinding);
        pin.rotation.x = Math.PI * 0.5;
        pin.position.set(px, L.bridgeY - 0.007 * S, zTop + 0.008 * S);
        guitarOff.add(pin);
    }
    pinGeo.dispose();

    const neckStartY = L.bodyH - 0.025 * S;
    const neckPath = [
        [0, neckStartY, zTop - 0.016 * S],
        [0, (neckStartY + L.nutY) * 0.5, zTop - 0.015 * S],
        [0, L.nutY + 0.008 * S, zTop - 0.014 * S]
    ];
    const neckGeo = makeLoftSurface(neckPath, [
        { t: 0, profile: 'd_trim', scaleX: L.neckHeelW * 0.50, scaleY: 0.024 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.025 * S, scaleY: 0.021 * S },
        { t: 1, profile: 'd_trim', scaleX: L.nutW * 0.50, scaleY: 0.019 * S }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: true });
    const neckMesh = markNamedPart(makeMesh('guitar_neck_shaft', neckGeo, matNeck));
    guitarOff.add(neckMesh);

    const heelMesh = makeMesh('guitar_neck_heel', makeRoundedBox(L.neckHeelW * 0.92, 0.088 * S, L.bodyD * 0.78, 0.016 * S, 2, 2.3), matNeck);
    heelMesh.position.set(0, L.bodyH - 0.036 * S, -0.006 * S);
    const heelCap = makeMesh('guitar_heel_cap', makeRoundedBox(L.neckHeelW * 0.72, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.4), matBinding);
    heelCap.position.set(0, L.bodyH - 0.075 * S, zBack + 0.016 * S);
    const heelStrapBtn = makeMesh('guitar_strap_button_heel', new THREE.CylinderGeometry(0.006 * S, 0.007 * S, 0.012 * S, 8), matMetal);
    heelStrapBtn.position.set(L.neckHeelW * 0.48, L.bodyH - 0.045 * S, -0.014 * S);
    heelStrapBtn.rotation.z = -Math.PI * 0.5;
    guitarOff.add(heelMesh, heelCap, heelStrapBtn);

    const fbBotY = L.soundholeY + L.rSoundhole + 0.014 * S;
    const fbPts = [
        [-L.neckHeelW * 0.54, fbBotY], [L.neckHeelW * 0.54, fbBotY],
        [L.nutW * 0.52, L.nutY], [-L.nutW * 0.52, L.nutY]
    ];
    const fretboard = markNamedPart(makeMesh('guitar_fretboard', makeBeveledExtrude(fbPts, 0.009 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1 }), matFretboard));
    fretboard.position.set(0, 0, zTop + 0.004 * S);
    guitarOff.add(fretboard);

    const nutMesh = markNamedPart(makeMesh('guitar_nut', makeRoundedBox(L.nutW * 1.04, 0.006 * S, 0.011 * S, 0.0018 * S, 1, 2.4), matBinding));
    nutMesh.position.set(0, L.nutY + 0.002 * S, zTop + 0.009 * S);
    guitarOff.add(nutMesh);

    const scaleLen = L.nutY - (L.bridgeY + 0.005 * S);
    const inlayFrets = [3, 5, 7, 9, 12, 15];
    const fretYPositions = [L.nutY];
    for (let f = 1; f <= 18; f++) {
        const fy = L.nutY - scaleLen * (1 - Math.pow(2, -f / 12));
        fretYPositions.push(fy);
        if (fy < fbBotY + 0.006 * S) continue;
        const frac = (fy - fbBotY) / (L.nutY - fbBotY);
        const fw = (L.neckHeelW * 1.04) * (1 - frac) + (L.nutW * 1.02) * frac;
        const fretBar = makeMesh(`guitar_fret_${f}`, makeRoundedBox(fw, 0.0024 * S, 0.0030 * S, 0.0008 * S, 1, 2.4), matMetal, false);
        fretBar.position.set(0, fy, zTop + 0.0094 * S);
        guitarOff.add(fretBar);
    }
    const rInlay = 0.0036 * S;
    for (const f of inlayFrets) {
        const iy = (fretYPositions[f - 1] + fretYPositions[f]) * 0.5;
        if (iy < fbBotY + 0.010 * S) continue;
        const xs = f === 12 ? [-0.011 * S, 0.011 * S] : [0];
        for (const [idx, ix] of xs.entries()) {
            const dot = makeMesh(`guitar_inlay_${f}_${idx}`, new THREE.CylinderGeometry(rInlay, rInlay, 0.0022 * S, 8), matPearl, false);
            dot.rotation.x = Math.PI * 0.5;
            dot.position.set(ix, iy, zTop + 0.0086 * S);
            guitarOff.add(dot);
        }
    }

    const headAnchor = [0, L.nutY + 0.004 * S, zTop - 0.004 * S];
    const headstockGroup = makeGroup('guitar_headstock_group');
    headstockGroup.position.set(...headAnchor);
    headstockGroup.rotation.x = L.headTiltX;
    guitarOff.add(headstockGroup);

    const headPts = [
        [-L.headWBot * 0.5, -0.006 * S], [L.headWBot * 0.5, -0.006 * S],
        [L.headWTop * 0.5, L.headLen], [0, L.headLen + 0.008 * S], [-L.headWTop * 0.5, L.headLen]
    ];
    const headstock = markNamedPart(makeMesh('guitar_headstock', bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, 0.017 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 })), matNeck));
    headstock.position.set(0, 0, -0.002 * S);
    const headVeneer = makeMesh('guitar_headstock_veneer', makeBeveledExtrude(headPts, 0.004 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }), matFretboard);
    headVeneer.position.set(0, 0, 0.0075 * S);
    headstockGroup.add(headstock, headVeneer);

    mountSurfaceDecal('guitar_headstock_logo', headVeneer, decalHeadLogo, [L.headWTop * 0.68, 0.032 * S], {
        face: '+z', surfaceOffset: 0.0035 * S, offsetUV: [0, L.headLen * 0.34], parent: headstockGroup
    });

    const rPost = 0.0036 * S;
    const postGeo = makeLatheProfile([[0, 0], [rPost * 1.7, 0], [rPost * 1.7, 0.004 * S], [rPost, 0.005 * S], [rPost, 0.022 * S], [0, 0.023 * S]], 8);
    const pegKeyGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.007 * S, 0.004 * S, 2, 2.3);
    const postTargetsInGuitar = [];

    const toGuitarFromHead = (hx, hy, hz) => {
        const c = Math.cos(L.headTiltX), s = Math.sin(L.headTiltX);
        return [headAnchor[0] + hx, headAnchor[1] + hy * c - hz * s, headAnchor[2] + hy * s + hz * c];
    };

    for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
        const sgn = sideIdx === 0 ? 1 : -1;
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (let k = 0; k < 3; k++) {
            const py = (0.042 + k * 0.046) * S;
            const px = sgn * (0.019 + k * 0.002) * S;
            const post = makeMesh(`guitar_tuner_post_${sideTag}_${k + 1}`, postGeo, matMetal);
            post.rotation.x = Math.PI * 0.5;
            post.position.set(px, py, 0.008 * S);
            const housing = makeMesh(`guitar_tuner_housing_${sideTag}_${k + 1}`, makeRoundedBox(0.016 * S, 0.018 * S, 0.013 * S, 0.004 * S, 1, 2.4), matMetal);
            housing.position.set(px, py, -0.013 * S);
            const stem = makeMesh(`guitar_tuner_stem_${sideTag}_${k + 1}`, new THREE.CylinderGeometry(0.0028 * S, 0.0028 * S, 0.020 * S, 6), matMetal);
            stem.rotation.z = Math.PI * 0.5;
            stem.position.set(px + sgn * 0.016 * S, py, -0.013 * S);
            const peg = markNamedPart(makeMesh(`guitar_tuner_peg_${sideTag}_${k + 1}`, pegKeyGeo, matMetal));
            peg.position.set(px + sgn * 0.030 * S, py, -0.013 * S);
            headstockGroup.add(post, housing, stem, peg);

            const stringIdx = sgn > 0 ? (2 - k) : (3 + k);
            postTargetsInGuitar[stringIdx] = toGuitarFromHead(px, py, 0.020 * S);
        }
    }
    postGeo.dispose();
    pegKeyGeo.dispose();

    const zStringBridge = zTop + 0.0165 * S;
    const zStringNut = zTop + 0.0145 * S;
    for (let i = 0; i < 6; i++) {
        const u = 0.5 - i / 5;
        const xBridge = u * stringSpreadBridge;
        const xNut = u * stringSpreadNut;
        const rStr = (0.00145 - i * 0.00012) * S;
        makeStrutBetween(`guitar_string_${i + 1}`, [xBridge, L.bridgeY + 0.005 * S, zStringBridge], [xNut, L.nutY + 0.002 * S, zStringNut], rStr, matStrings, {
            parent: guitarOff, embed: 0.002 * S, radialSeg: 6, shadow: false
        });
        const target = postTargetsInGuitar[i];
        if (target) {
            makeStrutBetween(`guitar_string_head_${i + 1}`, [xNut, L.nutY + 0.002 * S, zStringNut], target, rStr, matStrings, {
                parent: guitarOff, embed: 0.002 * S, radialSeg: 6, shadow: false
            });
        }
    }

    const eqT = 0.77;
    const eqX = evalHalfW(eqT);
    const eqY = eqT * L.bodyH;
    const preampBody = markNamedPart(makeMesh('guitar_preamp_panel', makeRoundedBox(0.012 * S, 0.072 * S, 0.044 * S, 0.003 * S, 1, 2.5), matFoam));
    preampBody.position.set(eqX + 0.001 * S, eqY, 0);
    preampBody.rotation.z = 0.16;
    const preampLed = makeMesh('guitar_preamp_led', new THREE.SphereGeometry(0.0038 * S, 8, 6), matGlow, false);
    preampLed.position.set(eqX + 0.007 * S, eqY + 0.020 * S, 0.010 * S);
    guitarOff.add(preampBody, preampLed);

    for (let k = 0; k < 3; k++) {
        const knob = makeMesh(`guitar_eq_knob_${k + 1}`, new THREE.CylinderGeometry(0.0042 * S, 0.0046 * S, 0.007 * S, 8), matMetal, false);
        knob.rotation.z = Math.PI * 0.5;
        knob.position.set(eqX + 0.006 * S, eqY - 0.020 * S + k * 0.014 * S, -0.008 * S);
        guitarOff.add(knob);
    }

    const endpinGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.006 * S], [0.006 * S, 0.015 * S], [0, 0.015 * S]], 10);
    const endpin = makeMesh('guitar_endpin_jack', endpinGeo, matMetal);
    endpin.rotation.x = Math.PI;
    endpin.position.set(0, 0.004 * S, 0);
    guitarOff.add(endpin);
    endpinGeo.dispose();

    if (hasClipTuner) {
        const clipBase = markNamedPart(makeMesh('tuner_clip_jaw', makeRoundedBox(0.022 * S, 0.020 * S, 0.032 * S, 0.005 * S, 1, 2.4), matFoam));
        clipBase.position.set(-L.headWTop * 0.36, L.headLen - 0.004 * S, -0.002 * S);
        const clipArm = makeMesh('tuner_swivel_arm', makeRoundedBox(0.010 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.4), matStand);
        clipArm.position.set(-L.headWTop * 0.38, L.headLen + 0.014 * S, 0.006 * S);
        const tunerBody = markNamedPart(makeMesh('tuner_display_body', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4)), matFoam));
        tunerBody.position.set(-L.headWTop * 0.42, L.headLen + 0.032 * S, 0.012 * S);
        tunerBody.rotation.set(0.14, 0.18, 0.08);
        headstockGroup.add(clipBase, clipArm, tunerBody);

        mountSurfaceDecal('tuner_screen_decal', tunerBody, decalTunerScreen, [0.038 * S, 0.023 * S], {
            face: '+z', surfaceOffset: 0.0025 * S, parent: headstockGroup
        });
    }

    let standGroup = null;
    if (hasStageStand) {
        standGroup = makeGroup('guitar_stage_stand');
        animGroup.add(standGroup);

        const cradleL = toStandWorld(0.105 * S, 0.012 * S, 0);
        const cradleR = toStandWorld(-0.105 * S, 0.012 * S, 0);
        const backPadPos = toStandWorld(0, 0.34 * S, zBack - 0.012 * S);
        const yokePos = [0, backPadPos[1] + 0.035 * S, backPadPos[2] - 0.028 * S];

        const legSpanX = 0.165 * S;
        const frontFootZ = cradleL[2] + 0.045 * S;
        const rearFootZ = yokePos[2] - 0.24 * S;
        const rFoot = 0.018 * S;

        const yoke = markNamedPart(makeMesh('stand_hinge_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.044 * S, 0.010 * S, 2, 2.4)), matStand));
        yoke.position.set(...yokePos);
        const backPad = markNamedPart(makeMesh('stand_backrest_pad', makeRoundedBox(0.125 * S, 0.042 * S, 0.026 * S, 0.010 * S, 2, 2.3), matFoam));
        backPad.position.set(...backPadPos);
        backPad.rotation.x = L.tiltX;
        standGroup.add(yoke, backPad);

        makeStrutBetween('stand_back_bridge', yokePos, backPadPos, 0.010 * S, matStand, { parent: standGroup, embed: 0.010 * S });
        makeStrutBetween('stand_rear_leg', yokePos, [0, rFoot, rearFootZ], L.rStandTube, matStand, { parent: standGroup, embed: 0.012 * S });

        const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot, 0.018 * S], [rFoot * 0.78, 0.032 * S], [0, 0.032 * S]], 10);
        const rearFoot = makeMesh('stand_foot_rear', footGeo, matFoam);
        rearFoot.position.set(0, 0, rearFootZ);
        standGroup.add(rearFoot);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fx = sgn * legSpanX;
            const cPos = sgn > 0 ? cradleL : cradleR;
            const legMid = [sgn * (legSpanX * 0.72), cradleL[1] - 0.016 * S, cPos[2] - 0.055 * S];

            makeStrutBetween(`stand_front_leg_${tag}`, [sgn * 0.026 * S, yokePos[1], yokePos[2]], [fx, rFoot, frontFootZ], L.rStandTube, matStand, { parent: standGroup, embed: 0.014 * S });

            const frontFoot = makeMesh(`stand_foot_front_${tag}`, footGeo, matFoam);
            frontFoot.position.set(fx, 0, frontFootZ);
            standGroup.add(frontFoot);

            const cradleTip = [cPos[0], cPos[1] - 0.014 * S, cPos[2] + 0.072 * S];
            makeStrutBetween(`stand_cradle_arm_${tag}`, legMid, cradleTip, L.rStandTube * 0.92, matStand, { parent: standGroup, embed: 0.012 * S });

            const padGeo = makeRoundedBox(0.030 * S, 0.028 * S, 0.115 * S, 0.012 * S, 2, 2.3);
            const cradlePad = markNamedPart(makeMesh(`stand_cradle_pad_${tag}`, padGeo, matFoam));
            cradlePad.position.set(cPos[0], cPos[1] - 0.014 * S, cPos[2] + 0.005 * S);
            cradlePad.rotation.x = L.tiltX;
            const stopCap = makeMesh(`stand_cradle_stop_${tag}`, makeRoundedBox(0.030 * S, 0.044 * S, 0.024 * S, 0.010 * S, 2, 2.3), matFoam);
            stopCap.position.set(cPos[0], cPos[1] + 0.008 * S, cPos[2] + 0.068 * S);
            standGroup.add(cradlePad, stopCap);
        }
        footGeo.dispose();

        makeStrutBetween('stand_crossbar', [-legSpanX * 0.74, 0.10 * S, frontFootZ - 0.03 * S], [legSpanX * 0.74, 0.10 * S, frontFootZ - 0.03 * S], L.rStandTube * 0.85, matStand, { parent: standGroup, embed: 0.014 * S });
        makeStrutBetween('stand_brace_rear', [0, 0.10 * S, frontFootZ - 0.03 * S], [0, 0.10 * S, rearFootZ + 0.06 * S], L.rStandTube * 0.80, matStand, { parent: standGroup, embed: 0.014 * S });
    }

    addSocket('grip', guitarOff, [0, (L.bodyH + L.nutY) * 0.5, zTop - 0.015 * S], [0, 0, 0], { provides: 'tool' });
    addSocket('wall_mount', guitarOff, [0, L.nutY, zBack * 0.35], [0, Math.PI, 0], { provides: 'prop_small' });

    addAutoCollider([bodyCore, soundboard, backPlate], { name: 'col_guitar_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([neckMesh, headstock], { name: 'col_guitar_neck', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_guitar_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}