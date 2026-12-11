// Asset: electric_bass_guitar | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Offset-body electric bass on folding A-frame stage stand with optional overdrive stompbox & coiled cable.
// Supports 4-string & 5-string necks, 3 stage colorways, active EQ/pedal night LEDs, and 4-view detail.

export const meta = {
    id: 'electric_bass_guitar',
    name: 'Electric Bass Guitar',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['music_instrument', 'stage_prop', 'floor_display'],
    sceneTags: ['bass_guitar', 'guitar', 'music', 'stage', 'concert', 'instrument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunburst_chrome', options: ['sunburst_chrome', 'surf_mint', 'midnight_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.06 },
        stringCount: { type: 'select', group: 'structure', default: '4_string', options: ['4_string', '5_string'] },
        hasStompbox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunburst 4-String Stage', values: { colorway: 'sunburst_chrome', accentColor: '', bodyWidth: 1.0, stringCount: '4_string', hasStompbox: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Surf Mint', values: { colorway: 'surf_mint', accentColor: '', bodyWidth: 0.90, stringCount: '4_string', hasStompbox: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Obsidian 5-String Rig', values: { colorway: 'midnight_obsidian', accentColor: '', bodyWidth: 1.12, stringCount: '5_string', hasStompbox: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Encore Night Stage', values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', bodyWidth: 1.04, stringCount: '5_string', hasStompbox: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Studio 5-String Solo', values: { colorway: 'surf_mint', accentColor: '#FF9E2C', bodyWidth: 0.94, stringCount: '5_string', hasStompbox: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['stage_bass_amp_stack', 'vintage_stage_microphone', 'studio_drum_kit', 'stage_monitor_wedge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunburst_chrome', 'surf_mint', 'midnight_obsidian'], 'sunburst_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.88, 1.14, 1.0);
    const stringCount = pick(options.stringCount, ['4_string', '5_string'], '4_string');
    const hasStompbox = options.hasStompbox !== undefined ? Boolean(options.hasStompbox) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, stringCount, hasStompbox, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunburst_chrome: { body: '#A83828', guard: '#F3E8D2', neck: '#D8B27A', board: '#4A3123', chrome: '#CFD8E2', dark: '#2E333C', pedal: '#D4A24C', glow: '#FF9E2C' },
        surf_mint: { body: '#63BFA8', guard: '#FFF6E5', neck: '#DFC191', board: '#583A28', chrome: '#D5DEE8', dark: '#353C46', pedal: '#2F6FD6', glow: '#00E5FF' },
        midnight_obsidian: { body: '#272D38', guard: '#3B424F', neck: '#C49A64', board: '#2A2322', chrome: '#D4A24C', dark: '#1E222A', pedal: '#C93B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunburst_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);
    const numStrings = stringCount === '5_string' ? 5 : 4;

    const L = strictLayout({
        S, bw: bodyWidth, numStrings,
        bodyH: 0.46 * S, bodyW: 0.35 * bodyWidth * S, bodyD: 0.042 * S, bodyBevel: 0.008 * S,
        bodyHalfZ: 0.029 * S,
        neckLen: 0.62 * S, neckStartY: 0.39 * S, nutY: 0.99 * S,
        neckWBot: (numStrings === 5 ? 0.072 : 0.062) * S,
        neckWTop: (numStrings === 5 ? 0.052 : 0.044) * S,
        neckThick: 0.024 * S, boardThick: 0.007 * S,
        bridgeY: 0.135 * S, neckPickupY: 0.285 * S, bridgePickupY: 0.20 * S,
        headLen: 0.215 * S, headThick: 0.017 * S,
        tiltRad: -0.17, guitarBaseY: 0.145 * S, guitarBaseZ: 0.045 * S,
        standW: 0.32 * S, standD: 0.34 * S, standTopY: 0.46 * S,
        pedalX: -0.27 * S, pedalZ: 0.16 * S, pedalW: 0.105 * S, pedalH: 0.050 * S, pedalD: 0.145 * S
    });

    const matBody = makeMat('mat_bass_body', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.08,
        clearcoat: 0.65, clearcoatRoughness: 0.14, weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_bass_pickguard', 'secondary_trim', {
        color: pal.guard, roughness: 0.36, metalness: 0.04
    });
    const matNeck = makeMat('mat_bass_neck', 'wood_natural', {
        color: pal.neck, roughness: 0.66, metalness: 0.02
    });
    const matBoard = makeMat('mat_bass_fretboard', 'wood_natural', {
        color: pal.board, roughness: 0.78, metalness: 0.02
    });
    const matChrome = makeMat('mat_bass_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDark = makeMat('mat_bass_dark_metal', 'metal_hardware', {
        color: pal.dark, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_bass_rubber', 'secondary_trim', {
        color: '#23262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matPedal = makeMat('mat_bass_pedal', 'cloth_accent', {
        color: pal.pedal, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.45
    });
    const matGlow = makeMat('mat_bass_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const headBadgeDecal = makeCanvasDecal('decal_bass_headstock', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B1F16';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP3D', w * 0.5, h * 0.36, w * 0.86);
        ctx.fillStyle = '#B87A2A';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('J-BASS', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.05 });

    const pedalDecal = makeCanvasDecal('decal_bass_pedal', (ctx, w, h) => {
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8EEF5';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BASS', w * 0.5, h * 0.36, w * 0.82);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('DRIVE', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 256, height: 256, transparent: false, roughness: 0.44, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunburst_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bass_body) matByName.mat_bass_body.color.set(p.body);
        if (matByName.mat_bass_pickguard) matByName.mat_bass_pickguard.color.set(p.guard);
        if (matByName.mat_bass_neck) matByName.mat_bass_neck.color.set(p.neck);
        if (matByName.mat_bass_fretboard) matByName.mat_bass_fretboard.color.set(p.board);
        if (matByName.mat_bass_chrome) matByName.mat_bass_chrome.color.set(p.chrome);
        if (matByName.mat_bass_dark_metal) matByName.mat_bass_dark_metal.color.set(p.dark);
        if (matByName.mat_bass_pedal) matByName.mat_bass_pedal.color.set(p.pedal);
        if (matByName.mat_bass_glow) {
            matByName.mat_bass_glow.color.set(g);
            setDayEmissive(matByName.mat_bass_glow, g, 0.22);
            setNightEmissive(matByName.mat_bass_glow, g, 1.55);
        }
    });

    const guitarGroup = markNamedPart(makeGroup('bass_guitar_assembly'));
    guitarGroup.position.set(0, L.guitarBaseY, L.guitarBaseZ);
    guitarGroup.rotation.set(L.tiltRad, 0, 0);
    animGroup.add(guitarGroup);

    const bw = L.bw * S;
    const bodyPts = [
        [0.00, 0.00], [0.095 * bw, 0.012 * S], [0.165 * bw, 0.065 * S],
        [0.175 * bw, 0.155 * S], [0.135 * bw, 0.235 * S], [0.118 * bw, 0.295 * S],
        [0.148 * bw, 0.375 * S], [0.132 * bw, 0.455 * S], [0.095 * bw, 0.475 * S],
        [0.068 * bw, 0.435 * S], [0.052 * bw, 0.395 * S], [0.036 * bw, 0.395 * S],
        [-0.036 * bw, 0.395 * S], [-0.052 * bw, 0.415 * S], [-0.075 * bw, 0.435 * S],
        [-0.105 * bw, 0.415 * S], [-0.115 * bw, 0.355 * S], [-0.095 * bw, 0.290 * S],
        [-0.132 * bw, 0.235 * S], [-0.168 * bw, 0.155 * S], [-0.155 * bw, 0.060 * S],
        [-0.088 * bw, 0.010 * S]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyD, L.bodyBevel, {
        axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const bodyMesh = markNamedPart(makeMesh('bass_body', bodyGeo, matBody));
    guitarGroup.add(bodyMesh);

    const guardPts = [
        [-0.018 * bw, 0.145 * S], [0.065 * bw, 0.155 * S], [0.088 * bw, 0.215 * S],
        [0.082 * bw, 0.295 * S], [0.115 * bw, 0.365 * S], [0.105 * bw, 0.425 * S],
        [0.075 * bw, 0.412 * S], [0.048 * bw, 0.382 * S], [-0.045 * bw, 0.382 * S],
        [-0.085 * bw, 0.395 * S], [-0.092 * bw, 0.345 * S], [-0.075 * bw, 0.280 * S],
        [-0.098 * bw, 0.215 * S], [-0.068 * bw, 0.160 * S]
    ];
    const guardGeo = makeBeveledExtrude(guardPts, 0.004 * S, 0.002 * S, {
        axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 1
    });
    const guardMesh = markNamedPart(makeMesh('bass_pickguard', guardGeo, matGuard));
    guardMesh.position.set(0, 0, L.bodyHalfZ + 0.0035 * S);
    guitarGroup.add(guardMesh);

    const screwGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.004 * S, 6);
    screwGeo.rotateX(Math.PI * 0.5);
    const guardScrews = [
        [0.095 * bw, 0.405 * S], [0.095 * bw, 0.340 * S], [0.072 * bw, 0.235 * S],
        [0.052 * bw, 0.168 * S], [-0.055 * bw, 0.175 * S], [-0.084 * bw, 0.235 * S],
        [-0.080 * bw, 0.355 * S]
    ];
    for (const [idx, [sx, sy]] of guardScrews.entries()) {
        const sc = makeMesh(`bass_guard_screw_${idx + 1}`, screwGeo, matChrome, false);
        sc.position.set(sx, sy, L.bodyHalfZ + 0.0068 * S);
        guitarGroup.add(sc);
    }

    const neckTaper = L.neckWTop / L.neckWBot;
    const neckGeo = makeRoundedBox(L.neckWBot, L.neckLen, L.neckThick, 0.008 * S, {
        segments: 2, smoothness: 2.35, taper: neckTaper, taperAnchor: 'bottom'
    });
    const neckMesh = markNamedPart(makeMesh('bass_neck', neckGeo, matNeck));
    neckMesh.position.set(0, L.neckStartY + L.neckLen * 0.5, L.bodyHalfZ - 0.006 * S);
    guitarGroup.add(neckMesh);

    const boardLen = L.nutY - (L.neckStartY + 0.025 * S);
    const boardGeo = makeRoundedBox(L.neckWBot * 0.96, boardLen, L.boardThick, 0.0025 * S, {
        segments: 1, smoothness: 2.6, taper: neckTaper, taperAnchor: 'bottom'
    });
    const boardMesh = markNamedPart(makeMesh('bass_fretboard', boardGeo, matBoard));
    boardMesh.position.set(0, L.neckStartY + 0.025 * S + boardLen * 0.5, L.bodyHalfZ + 0.0085 * S);
    guitarGroup.add(boardMesh);

    const nutMesh = makeMesh('bass_nut', makeRoundedBox(L.neckWTop * 0.98, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.6), matGuard);
    nutMesh.position.set(0, L.nutY + 0.002 * S, L.bodyHalfZ + 0.013 * S);
    guitarGroup.add(nutMesh);

    const scaleLen = L.nutY - L.bridgeY;
    const fretMatW = L.bodyHalfZ + 0.0128 * S;
    const inlayDots = new Set([3, 5, 7, 9, 12, 15]);
    const inlayGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.002 * S, 8);
    inlayGeo.rotateX(Math.PI * 0.5);
    for (let f = 1; f <= 16; f++) {
        const fy = L.nutY - scaleLen * (1 - Math.pow(2, -f / 12));
        if (fy < L.neckStartY + 0.035 * S) break;
        const t = (fy - L.neckStartY) / L.neckLen;
        const fw = L.neckWBot * (1 - t) + L.neckWTop * t;
        const fretBar = makeMesh(`bass_fret_${f}`, makeRoundedBox(fw * 0.94, 0.0028 * S, 0.0032 * S, 0.001 * S, 1, 2.5), matChrome, false);
        fretBar.position.set(0, fy, fretMatW);
        guitarGroup.add(fretBar);
        if (inlayDots.has(f)) {
            const prevY = L.nutY - scaleLen * (1 - Math.pow(2, -(f - 1) / 12));
            const midY = (fy + prevY) * 0.5;
            if (f === 12) {
                for (const sgn of [-1, 1]) {
                    const dot = makeMesh(`bass_inlay_12_${sgn > 0 ? 'l' : 'r'}`, inlayGeo, matGuard, false);
                    dot.position.set(sgn * fw * 0.22, midY, L.bodyHalfZ + 0.0122 * S);
                    guitarGroup.add(dot);
                }
            } else {
                const dot = makeMesh(`bass_inlay_${f}`, inlayGeo, matGuard, false);
                dot.position.set(0, midY, L.bodyHalfZ + 0.0122 * S);
                guitarGroup.add(dot);
            }
        }
    }
    inlayGeo.dispose();

    const headPts = [
        [-0.024 * S, -0.012 * S], [0.024 * S, -0.012 * S], [0.042 * S, 0.032 * S],
        [0.056 * S, 0.145 * S], [0.044 * S, 0.205 * S], [0.008 * S, 0.222 * S],
        [-0.028 * S, 0.198 * S], [-0.036 * S, 0.140 * S], [-0.028 * S, 0.055 * S]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, L.headThick, 0.004 * S, {
        axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const headMesh = markNamedPart(makeMesh('bass_headstock', headGeo, matNeck));
    headMesh.position.set(0, L.nutY + 0.005 * S, L.bodyHalfZ - 0.008 * S);
    guitarGroup.add(headMesh);

    mountSurfaceDecal('bass_headstock_badge', headMesh, headBadgeDecal, [0.052 * S, 0.026 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0.004 * S, 0.045 * S], parent: guitarGroup
    });

    const postGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.005 * S], [0.005 * S, 0.006 * S], [0.005 * S, 0.026 * S], [0.007 * S, 0.028 * S], [0, 0.028 * S]], 8);
    postGeo.rotateX(Math.PI * 0.5);
    const keyGeo = makeBeveledExtrude([[-0.008 * S, -0.014 * S], [0.008 * S, -0.014 * S], [0.016 * S, 0.006 * S], [0.012 * S, 0.016 * S], [-0.012 * S, 0.016 * S], [-0.016 * S, 0.006 * S]], 0.005 * S, 0.0015 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    });

    const tunerCoords = [];
    for (let i = 0; i < 4; i++) {
        tunerCoords.push({ x: (0.024 + i * 0.004) * S, y: L.nutY + (0.048 + i * 0.042) * S, side: 1 });
    }
    if (numStrings === 5) {
        tunerCoords.push({ x: -0.020 * S, y: L.nutY + 0.125 * S, side: -1 });
    }
    const postTips = [];
    for (const [idx, tc] of tunerCoords.entries()) {
        const post = makeMesh(`bass_tuner_post_${idx + 1}`, postGeo, matChrome);
        post.position.set(tc.x, tc.y, L.bodyHalfZ - 0.001 * S);
        const gearBox = makeMesh(`bass_tuner_gear_${idx + 1}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5), matChrome);
        gearBox.position.set(tc.x, tc.y, L.bodyHalfZ - 0.024 * S);
        const stem = makeMesh(`bass_tuner_stem_${idx + 1}`, makeRoundedBox(0.024 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.5), matChrome, false);
        stem.position.set(tc.x + tc.side * 0.020 * S, tc.y, L.bodyHalfZ - 0.024 * S);
        const key = markNamedPart(makeMesh(`bass_tuner_key_${idx + 1}`, keyGeo, matChrome));
        key.position.set(tc.x + tc.side * 0.038 * S, tc.y, L.bodyHalfZ - 0.024 * S);
        key.rotation.z = tc.side * -Math.PI * 0.5;
        guitarGroup.add(post, gearBox, stem, key);
        postTips.push([tc.x, tc.y, L.bodyHalfZ + 0.015 * S]);
    }
    postGeo.dispose();
    keyGeo.dispose();

    const bridgeW = (numStrings === 5 ? 0.096 : 0.084) * S;
    const bridgeBase = markNamedPart(makeMesh('bass_bridge', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, 0.056 * S, 0.014 * S, 0.004 * S, 2, 2.5)), matChrome));
    bridgeBase.position.set(0, L.bridgeY, L.bodyHalfZ + 0.006 * S);
    guitarGroup.add(bridgeBase);

    const poleGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, 0.005 * S, 8);
    poleGeo.rotateX(Math.PI * 0.5);

    const pLeft = markNamedPart(makeMesh('bass_pickup_neck_l', makeRoundedBox(0.044 * S, 0.026 * S, 0.016 * S, 0.004 * S, 2, 2.5), matDark));
    pLeft.position.set(0.020 * S, L.neckPickupY + 0.009 * S, L.bodyHalfZ + 0.008 * S);
    const pRight = markNamedPart(makeMesh('bass_pickup_neck_r', makeRoundedBox(0.044 * S, 0.026 * S, 0.016 * S, 0.004 * S, 2, 2.5), matDark));
    pRight.position.set(-0.020 * S, L.neckPickupY - 0.009 * S, L.bodyHalfZ + 0.008 * S);
    guitarGroup.add(pLeft, pRight);
    for (let i = 0; i < 4; i++) {
        const pxL = 0.006 * S + i * 0.0095 * S;
        const poleL = makeMesh(`bass_pole_nl_${i + 1}`, poleGeo, matChrome, false);
        poleL.position.set(pxL, L.neckPickupY + 0.009 * S, L.bodyHalfZ + 0.016 * S);
        const pxR = -0.006 * S - i * 0.0095 * S;
        const poleR = makeMesh(`bass_pole_nr_${i + 1}`, poleGeo, matChrome, false);
        poleR.position.set(pxR, L.neckPickupY - 0.009 * S, L.bodyHalfZ + 0.016 * S);
        guitarGroup.add(poleL, poleR);
    }

    const jPickupW = bridgeW * 1.04;
    const jPickup = markNamedPart(makeMesh('bass_pickup_bridge', makeRoundedBox(jPickupW, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.5), matDark));
    jPickup.position.set(0, L.bridgePickupY, L.bodyHalfZ + 0.008 * S);
    guitarGroup.add(jPickup);
    for (let i = 0; i < numStrings; i++) {
        const u = numStrings === 1 ? 0 : (i / (numStrings - 1)) - 0.5;
        const px = u * jPickupW * 0.72;
        const pole = makeMesh(`bass_pole_br_${i + 1}`, poleGeo, matChrome, false);
        pole.position.set(px, L.bridgePickupY, L.bodyHalfZ + 0.016 * S);
        guitarGroup.add(pole);
    }
    poleGeo.dispose();

    const thumbRest = makeMesh('bass_thumb_rest', makeRoundedBox(0.012 * S, 0.052 * S, 0.012 * S, 0.003 * S, 1, 2.6), matDark);
    thumbRest.position.set(0.062 * S, L.neckPickupY + 0.028 * S, L.bodyHalfZ + 0.009 * S);
    guitarGroup.add(thumbRest);

    const saddleGeo = makeLatheProfile([[0, -0.006 * S], [0.0055 * S, -0.006 * S], [0.0055 * S, 0.006 * S], [0, 0.006 * S]], 8);
    saddleGeo.rotateZ(Math.PI * 0.5);
    const stringSpreadBot = bridgeW * 0.68;
    const stringSpreadTop = L.neckWTop * 0.68;
    for (let i = 0; i < numStrings; i++) {
        const frac = i / (numStrings - 1) - 0.5;
        const xBot = frac * stringSpreadBot;
        const xTop = frac * stringSpreadTop;
        const rString = (0.0017 + (1 - (i / (numStrings - 1))) * 0.0011) * S;
        const saddle = makeMesh(`bass_saddle_${i + 1}`, saddleGeo, matChrome, false);
        saddle.position.set(xBot, L.bridgeY + 0.006 * S, L.bodyHalfZ + 0.014 * S);
        guitarGroup.add(saddle);

        makeStrutBetween(
            `bass_string_main_${i + 1}`,
            [xBot, L.bridgeY + 0.006 * S, L.bodyHalfZ + 0.0185 * S],
            [xTop, L.nutY + 0.002 * S, L.bodyHalfZ + 0.0175 * S],
            rString, matChrome, { parent: guitarGroup, radialSeg: 6, embed: 0.004 * S, shadow: false }
        );
        const targetPost = postTips[i] || postTips[0];
        makeStrutBetween(
            `bass_string_head_${i + 1}`,
            [xTop, L.nutY + 0.002 * S, L.bodyHalfZ + 0.0175 * S],
            targetPost,
            rString * 0.92, matChrome, { parent: guitarGroup, radialSeg: 6, embed: 0.003 * S, shadow: false }
        );
    }
    saddleGeo.dispose();

    const ctrlPlate = markNamedPart(makeMesh('bass_control_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.145 * S, 0.008 * S, 0.016 * S, 2, 2.5)), matChrome));
    ctrlPlate.position.set(-0.088 * bw, 0.135 * S, L.bodyHalfZ + 0.006 * S);
    ctrlPlate.rotation.z = -0.34;
    guitarGroup.add(ctrlPlate);

    const knobGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.015 * S], [0.011 * S, 0.019 * S], [0, 0.019 * S]], 12);
    knobGeo.rotateX(Math.PI * 0.5);
    const knobOffsets = [
        [-0.070 * bw, 0.180 * S],
        [-0.086 * bw, 0.140 * S],
        [-0.102 * bw, 0.100 * S]
    ];
    for (const [idx, [kx, ky]] of knobOffsets.entries()) {
        const knob = markNamedPart(makeMesh(`bass_knob_${idx + 1}`, knobGeo, matChrome));
        knob.position.set(kx, ky, L.bodyHalfZ + 0.008 * S);
        guitarGroup.add(knob);
    }
    knobGeo.dispose();

    const eqLed = makeMesh('bass_eq_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matGlow, false);
    eqLed.position.set(-0.062 * bw, 0.155 * S, L.bodyHalfZ + 0.010 * S);
    guitarGroup.add(eqLed);

    const jackLocal = [-0.114 * bw, 0.072 * S, L.bodyHalfZ + 0.011 * S];
    const jackNut = makeMesh('bass_output_jack', makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.009 * S], [0.005 * S, 0.011 * S], [0, 0.011 * S]], 8), matChrome);
    jackNut.rotation.x = Math.PI * 0.5;
    jackNut.position.set(jackLocal[0], jackLocal[1], L.bodyHalfZ + 0.008 * S);
    guitarGroup.add(jackNut);

    const neckPlate = markNamedPart(makeMesh('bass_back_neck_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.078 * S, 0.007 * S, 0.004 * S, 2, 2.5)), matChrome));
    neckPlate.position.set(0, L.neckStartY + 0.032 * S, -L.bodyHalfZ - 0.002 * S);
    guitarGroup.add(neckPlate);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bsc = makeMesh(`bass_neck_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matDark, false);
            bsc.position.set(sx * 0.022 * S, L.neckStartY + 0.032 * S + sy * 0.028 * S, -L.bodyHalfZ - 0.0055 * S);
            guitarGroup.add(bsc);
        }
    }

    const cavPlate = markNamedPart(makeMesh('bass_back_cavity_plate', makeRoundedBox(0.095 * S, 0.135 * S, 0.006 * S, 0.010 * S, 2, 2.5), matDark));
    cavPlate.position.set(-0.062 * bw, 0.150 * S, -L.bodyHalfZ - 0.002 * S);
    cavPlate.rotation.z = -0.22;
    guitarGroup.add(cavPlate);
    screwGeo.dispose();

    const btnGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.006 * S, 0.007 * S], [0.010 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const btnBot = makeMesh('bass_strap_btn_bottom', btnGeo, matChrome);
    btnBot.rotation.x = Math.PI;
    btnBot.position.set(0, 0.004 * S, 0);
    const btnHorn = makeMesh('bass_strap_btn_horn', btnGeo, matChrome);
    btnHorn.position.set(0.105 * bw, 0.468 * S, 0);
    btnHorn.rotation.z = -0.35;
    guitarGroup.add(btnBot, btnHorn);
    btnGeo.dispose();

    const standGroup = markNamedPart(makeGroup('stage_stand_frame'));
    animGroup.add(standGroup);
    const footGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.022 * S], [0, 0.022 * S]], 10);
    const rLeg = 0.012 * S;
    const yokeY = L.standTopY;
    const yokeZ = -0.065 * S;
    const frontFootZ = 0.145 * S;
    const rearFootZ = -0.195 * S;
    const footHalfX = L.standW * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * footHalfX;
        const topX = sgn * 0.068 * S;
        makeStrutBetween(`stand_front_leg_${tag}`, [fx, 0.015 * S, frontFootZ], [topX, yokeY, yokeZ], rLeg, matDark, { parent: standGroup, embed: 0.012 * S });
        makeStrutBetween(`stand_rear_leg_${tag}`, [fx * 0.92, 0.015 * S, rearFootZ], [topX, yokeY, yokeZ], rLeg, matDark, { parent: standGroup, embed: 0.012 * S });
        makeStrutBetween(`stand_side_brace_${tag}`, [fx * 0.96, 0.14 * S, 0.08 * S], [fx * 0.92, 0.14 * S, -0.14 * S], 0.008 * S, matDark, { parent: standGroup, embed: 0.010 * S });

        const fFoot = makeMesh(`stand_foot_front_${tag}`, footGeo, matRubber);
        fFoot.position.set(fx, 0, frontFootZ);
        const rFoot = makeMesh(`stand_foot_rear_${tag}`, footGeo, matRubber);
        rFoot.position.set(fx * 0.92, 0, rearFootZ);
        standGroup.add(fFoot, rFoot);

        const cradleY = L.guitarBaseY - 0.004 * S;
        const cradleX = sgn * 0.105 * S;
        makeStrutBetween(`stand_cradle_arm_${tag}`, [cradleX, cradleY, -0.015 * S], [cradleX, cradleY + 0.012 * S, 0.125 * S], 0.015 * S, matRubber, { parent: standGroup, embed: 0.014 * S });
        const cradleTip = makeMesh(`stand_cradle_lip_${tag}`, makeRoundedBox(0.026 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.4), matRubber);
        cradleTip.position.set(cradleX, cradleY + 0.028 * S, 0.128 * S);
        standGroup.add(cradleTip);
    }
    footGeo.dispose();

    const yokeBar = markNamedPart(makeMesh('stand_top_yoke', makeRoundedBox(0.175 * S, 0.036 * S, 0.036 * S, 0.012 * S, 2, 2.4), matDark));
    yokeBar.position.set(0, yokeY, yokeZ);
    const backPad = makeMesh('stand_backrest_pad', makeRoundedBox(0.155 * S, 0.056 * S, 0.032 * S, 0.012 * S, 2, 2.4), matRubber);
    backPad.position.set(0, yokeY, yokeZ + 0.028 * S);
    const lowerCross = makeMesh('stand_lower_crossbar', makeRoundedBox(L.standW * 0.88, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.5), matDark);
    lowerCross.position.set(0, 0.09 * S, -0.145 * S);
    const stageStrip = makeMesh('stand_stage_led_strip', makeRoundedBox(L.standW * 0.42, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
    stageStrip.position.set(0, 0.09 * S, -0.132 * S);
    standGroup.add(yokeBar, backPad, lowerCross, stageStrip);

    if (hasStompbox) {
        const pedalGroup = markNamedPart(makeGroup('bass_stompbox_rig'));
        pedalGroup.position.set(L.pedalX, 0, L.pedalZ);
        pedalGroup.rotation.set(0, 0.28, 0);
        animGroup.add(pedalGroup);

        const pedalBody = markNamedPart(makeMesh('stompbox_enclosure', bakeConvexEdgeHighlight(makeRoundedBox(L.pedalW, L.pedalH, L.pedalD, 0.010 * S, 2, 2.4)), matPedal));
        pedalBody.position.set(0, L.pedalH * 0.5 + 0.004 * S, 0);
        const pedalPad = makeMesh('stompbox_rubber_pad', makeRoundedBox(L.pedalW * 0.82, 0.010 * S, L.pedalD * 0.42, 0.004 * S, 1, 2.6), matRubber);
        pedalPad.position.set(0, L.pedalH + 0.006 * S, L.pedalD * 0.22);
        const stompSwitch = makeMesh('stompbox_footswitch', makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.007 * S], [0.007 * S, 0.008 * S], [0.007 * S, 0.018 * S], [0, 0.018 * S]], 10), matChrome);
        stompSwitch.position.set(0, L.pedalH + 0.010 * S, L.pedalD * 0.22);
        const pedalLed = makeMesh('stompbox_led', new THREE.SphereGeometry(0.0065 * S, 8, 6), matGlow, false);
        pedalLed.position.set(0, L.pedalH + 0.007 * S, -L.pedalD * 0.04);
        pedalGroup.add(pedalBody, pedalPad, stompSwitch, pedalLed);

        mountSurfaceDecal('stompbox_faceplate', pedalBody, pedalDecal, [L.pedalW * 0.78, L.pedalD * 0.36], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto',
            offsetUV: [0, 0.012 * S], parent: pedalGroup
        });

        const miniKnobGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.013 * S], [0, 0.013 * S]], 10);
        for (const [idx, kx] of [-0.030 * S, 0, 0.030 * S].entries()) {
            const mk = makeMesh(`stompbox_knob_${idx + 1}`, miniKnobGeo, matDark);
            mk.position.set(kx, L.pedalH + 0.004 * S, -L.pedalD * 0.32);
            pedalGroup.add(mk);
        }
        miniKnobGeo.dispose();

        const cosT = Math.cos(L.tiltRad);
        const sinT = Math.sin(L.tiltRad);
        const jWx = jackLocal[0];
        const jWy = L.guitarBaseY + jackLocal[1] * cosT - jackLocal[2] * sinT;
        const jWz = L.guitarBaseZ + jackLocal[1] * sinT + jackLocal[2] * cosT;

        const plugGuitar = makeMesh('cable_plug_guitar', makeRoundedBox(0.014 * S, 0.014 * S, 0.034 * S, 0.004 * S, 1, 2.5), matChrome);
        plugGuitar.position.set(jWx, jWy + 0.002 * S, jWz + 0.014 * S);
        plugGuitar.rotation.x = L.tiltRad;
        animGroup.add(plugGuitar);

        const pInX = L.pedalX + Math.cos(0.28) * (L.pedalW * 0.5 + 0.012 * S);
        const pInY = L.pedalH * 0.55;
        const pInZ = L.pedalZ - Math.sin(0.28) * (L.pedalW * 0.5 + 0.012 * S);
        const plugPedal = makeMesh('cable_plug_pedal', makeRoundedBox(0.030 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matChrome);
        plugPedal.position.set(pInX, pInY, pInZ);
        plugPedal.rotation.y = 0.28;
        animGroup.add(plugPedal);

        const cablePts = [
            [jWx, jWy + 0.004 * S, jWz + 0.026 * S],
            [jWx - 0.035 * S, jWy - 0.065 * S, jWz + 0.075 * S],
            [jWx - 0.065 * S, 0.016 * S, jWz + 0.105 * S],
            [L.pedalX + 0.145 * S, 0.014 * S, L.pedalZ + 0.075 * S],
            [pInX + 0.040 * S, 0.018 * S, pInZ + 0.015 * S],
            [pInX + 0.010 * S, pInY, pInZ]
        ];
        const cableMesh = markNamedPart(makeMesh('bass_instrument_cable', makeTaperedTube(cablePts, 0.0055 * S, 24, 8), matRubber));
        animGroup.add(cableMesh);

        addAutoCollider(pedalGroup, { name: 'col_bass_pedal', type: 'box', parentNode: pedalGroup, layer: 'prop' });
    }

    addSocket('front_entry', animGroup, [0, 0, L.standD * 0.55 + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [0.22 * S, 0, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_bass_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}