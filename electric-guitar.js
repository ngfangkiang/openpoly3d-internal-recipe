// Asset: electric_guitar | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Double-cutaway pro electric guitar with selectable pickup layouts, 6-in-line headstock, and folding A-frame stage stand.

export const meta = {
    id: 'electric_guitar',
    name: 'Electric Guitar',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['music_instrument', 'stage_equipment', 'display_prop'],
    sceneTags: ['guitar', 'electric_guitar', 'music', 'stage', 'rock', 'instrument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunburst_amber', options: ['sunburst_amber', 'fiesta_crimson', 'sonic_cobalt', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.48, max: 0.64, step: 0.04 },
        pickupConfig: { type: 'select', group: 'structure', default: 'sss_vintage', options: ['sss_vintage', 'hss_rock', 'hh_metal'] },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunburst Stage Classic', values: { colorway: 'sunburst_amber', accentColor: '', neckLength: 0.56, pickupConfig: 'sss_vintage', hasStageStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short-Scale Cobalt Solo', values: { colorway: 'sonic_cobalt', accentColor: '', neckLength: 0.48, pickupConfig: 'sss_vintage', hasStageStand: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Crimson Rock Rig', values: { colorway: 'fiesta_crimson', accentColor: '', neckLength: 0.64, pickupConfig: 'hss_rock', hasStageStand: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Obsidian Metal', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', neckLength: 0.56, pickupConfig: 'hh_metal', hasStageStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Dual-Humbucker', values: { colorway: 'fiesta_crimson', accentColor: '#FF9E2C', neckLength: 0.60, pickupConfig: 'hh_metal', hasStageStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tube_guitar_amplifier', 'stage_microphone_stand', 'analog_pedalboard_rig', 'acoustic_drum_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunburst_amber', 'fiesta_crimson', 'sonic_cobalt', 'obsidian_gold'], 'sunburst_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.48, 0.64, 0.56);
    const pickupConfig = pick(options.pickupConfig, ['sss_vintage', 'hss_rock', 'hh_metal'], 'sss_vintage');
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, pickupConfig, hasStageStand, nightMode, scale: S });

    const PALETTES = {
        sunburst_amber: { body: '#C66A24', guard: '#F6EFE0', neck: '#D7AD74', board: '#4A3123', metal: '#CFD8E2', dark: '#23272F', glow: '#FF9E2C' },
        fiesta_crimson: { body: '#C93B4B', guard: '#F7F3EA', neck: '#DCBA88', board: '#3D2920', metal: '#D4DCE4', dark: '#22262E', glow: '#FF3B6B' },
        sonic_cobalt: { body: '#2F6FD6', guard: '#EEF4FA', neck: '#E2C596', board: '#453024', metal: '#CFD8E2', dark: '#1F242D', glow: '#00E5FF' },
        obsidian_gold: { body: '#262B34', guard: '#1A1D24', neck: '#C59A63', board: '#241B17', metal: '#D4A24C', dark: '#161920', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunburst_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyW: 0.34 * S,
        bodyH: 0.44 * S,
        bodyD: 0.056 * S,
        neckLen: neckLength * S,
        neckWBase: 0.058 * S,
        neckWNut: 0.045 * S,
        neckD: 0.024 * S,
        headLen: 0.195 * S,
        headD: 0.020 * S,
        standCradleY: 0.115 * S,
        standLeanRad: hasStageStand ? -0.145 : 0.0,
        guitarBaseY: hasStageStand ? 0.118 * S : 0.012 * S
    });

    const zFront = L.bodyD * 0.5;
    const zBack = -L.bodyD * 0.5;
    const neckStartY = 0.365 * S;
    const yNut = neckStartY + L.neckLen;
    const yBridge = 0.126 * S;
    const stringSpacing = 0.0108 * S;
    const nutSpacing = 0.0074 * S;

    const matBody = makeMat('mat_guitar_body', 'primary_surface', {
        color: pal.body, roughness: 0.16, metalness: 0.08,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.07, aoMode: 'warm'
    });
    const matGuard = makeMat('mat_guitar_pickguard', 'secondary_trim', {
        color: pal.guard, roughness: 0.34, metalness: 0.04, hdrClearcoat: 0.35
    });
    const matNeck = makeMat('mat_guitar_neck', 'wood_natural', {
        color: pal.neck, roughness: 0.62, metalness: 0.02, aoMode: 'warm'
    });
    const matBoard = makeMat('mat_guitar_fretboard', 'wood_natural', {
        color: pal.board, roughness: 0.78, metalness: 0.02
    });
    const matChrome = makeMat('mat_guitar_chrome', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.94
    });
    const matDark = makeMat('mat_guitar_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.52, metalness: 0.08
    });
    const matStandSteel = makeMat('mat_stand_steel', 'metal_hardware', {
        color: '#2B303A', roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80
    });
    const matStandFoam = makeMat('mat_stand_foam', 'secondary_trim', {
        color: '#1E222A', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLed = makeMat('mat_guitar_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunburst_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_guitar_body) matByName.mat_guitar_body.color.set(p.body);
        if (matByName.mat_guitar_pickguard) matByName.mat_guitar_pickguard.color.set(p.guard);
        if (matByName.mat_guitar_neck) matByName.mat_guitar_neck.color.set(p.neck);
        if (matByName.mat_guitar_fretboard) matByName.mat_guitar_fretboard.color.set(p.board);
        if (matByName.mat_guitar_chrome) matByName.mat_guitar_chrome.color.set(p.metal);
        if (matByName.mat_guitar_dark) matByName.mat_guitar_dark.color.set(p.dark);
        if (matByName.mat_guitar_led) {
            matByName.mat_guitar_led.color.set(g);
            setDayEmissive(matByName.mat_guitar_led, g, 0.18);
            setNightEmissive(matByName.mat_guitar_led, g, 1.45);
        }
    });

    const guitarGroup = makeGroup('guitar_assembly');
    guitarGroup.position.set(0, L.guitarBaseY, hasStageStand ? 0.015 * S : 0);
    guitarGroup.rotation.x = L.standLeanRad;
    animGroup.add(guitarGroup);

    // 1. Sculpted double-cutaway guitar body
    const bodyPts = [
        [-0.072 * S, 0.002 * S],
        [0.072 * S, 0.002 * S],
        [0.142 * S, 0.036 * S],
        [0.168 * S, 0.106 * S],
        [0.156 * S, 0.182 * S],
        [0.118 * S, 0.242 * S],
        [0.146 * S, 0.312 * S],
        [0.136 * S, 0.402 * S],
        [0.108 * S, 0.436 * S],
        [0.076 * S, 0.414 * S],
        [0.056 * S, 0.368 * S],
        [0.034 * S, 0.378 * S],
        [-0.034 * S, 0.378 * S],
        [-0.058 * S, 0.340 * S],
        [-0.088 * S, 0.388 * S],
        [-0.118 * S, 0.392 * S],
        [-0.138 * S, 0.342 * S],
        [-0.106 * S, 0.246 * S],
        [-0.156 * S, 0.186 * S],
        [-0.168 * S, 0.108 * S],
        [-0.142 * S, 0.036 * S]
    ];
    const bodyGeo = makeBeveledExtrude(bodyPts, L.bodyD, 0.012 * S, {
        axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.10
    });
    const bodyMesh = markNamedPart(makeMesh('guitar_body', bodyGeo, matBody));
    guitarGroup.add(bodyMesh);

    // 2. Sculpted multi-ply pickguard + perimeter screws
    const guardPts = [
        [-0.082 * S, 0.068 * S],
        [0.056 * S, 0.076 * S],
        [0.066 * S, 0.158 * S],
        [0.088 * S, 0.258 * S],
        [0.108 * S, 0.368 * S],
        [0.092 * S, 0.394 * S],
        [0.052 * S, 0.354 * S],
        [0.034 * S, 0.366 * S],
        [-0.034 * S, 0.366 * S],
        [-0.056 * S, 0.320 * S],
        [-0.082 * S, 0.248 * S],
        [-0.122 * S, 0.174 * S],
        [-0.124 * S, 0.112 * S]
    ];
    const guardGeo = makeBeveledExtrude(guardPts, 0.005 * S, 0.0018 * S, {
        axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    });
    const guardMesh = markNamedPart(makeMesh('guitar_pickguard', guardGeo, matGuard));
    guardMesh.position.set(0, 0, zFront + 0.003 * S);
    guitarGroup.add(guardMesh);

    const screwGeo = new THREE.SphereGeometry(0.0036 * S, 6, 5);
    const guardScrews = [
        [0.095, 0.372], [0.076, 0.260], [0.054, 0.145], [0.040, 0.086],
        [-0.072, 0.082], [-0.112, 0.150], [-0.072, 0.250]
    ];
    for (const [idx, [sx, sy]] of guardScrews.entries()) {
        const sc = makeMesh(`pickguard_screw_${idx + 1}`, screwGeo, matChrome, false);
        sc.position.set(sx * S, sy * S, zFront + 0.0065 * S);
        guitarGroup.add(sc);
    }

    // 3. Chrome bridge, 6 saddles, and tremolo whammy bar
    const bridgePlate = markNamedPart(makeMesh('guitar_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.012 * S, 0.004 * S, 2, 2.5)), matChrome));
    bridgePlate.position.set(0, yBridge, zFront + 0.009 * S);
    guitarGroup.add(bridgePlate);

    const saddleGeo = makeRoundedBox(0.0086 * S, 0.018 * S, 0.011 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const sx = (2.5 - i) * stringSpacing;
        const saddle = makeMesh(`bridge_saddle_${i + 1}`, saddleGeo, matChrome);
        saddle.position.set(sx, yBridge - 0.003 * S, zFront + 0.017 * S);
        guitarGroup.add(saddle);
    }
    saddleGeo.dispose();

    if (pickupConfig !== 'hh_metal') {
        const whammyPts = [
            [-0.036 * S, yBridge - 0.010 * S, zFront + 0.014 * S],
            [-0.036 * S, yBridge - 0.010 * S, zFront + 0.044 * S],
            [-0.068 * S, yBridge - 0.048 * S, zFront + 0.054 * S],
            [-0.108 * S, yBridge - 0.076 * S, zFront + 0.050 * S]
        ];
        const whammyMesh = markNamedPart(makeMesh('guitar_whammy_bar', makeTaperedTube(whammyPts, 0.0038 * S, 10, 8), matChrome));
        const whammyTip = makeMesh('guitar_whammy_tip', makeRoundedBox(0.011 * S, 0.026 * S, 0.011 * S, 0.005 * S, 2, 2.5), matGuard);
        whammyTip.position.set(-0.108 * S, yBridge - 0.076 * S, zFront + 0.050 * S);
        whammyTip.rotation.z = -0.92;
        guitarGroup.add(whammyMesh, whammyTip);
    }

    // 4. Pickups (SSS vintage / HSS rock / HH metal)
    const poleGeo = new THREE.CylinderGeometry(0.0024 * S, 0.0024 * S, 0.006 * S, 6);
    const buildSingleCoil = (name, yPos, tiltZ) => {
        const g = makeGroup(name);
        g.position.set(0, yPos, zFront + 0.011 * S);
        g.rotation.z = tiltZ;
        const cover = makeMesh(`${name}_cover`, makeRoundedBox(0.082 * S, 0.020 * S, 0.014 * S, 0.008 * S, 2, 2.5), matGuard);
        const rim = makeMesh(`${name}_rim`, makeRoundedBox(0.088 * S, 0.026 * S, 0.006 * S, 0.004 * S, 1, 2.5), matDark);
        rim.position.set(0, 0, -0.004 * S);
        g.add(rim, cover);
        for (let i = 0; i < 6; i++) {
            const pole = makeMesh(`${name}_pole_${i + 1}`, poleGeo, matChrome, false);
            pole.rotation.x = Math.PI * 0.5;
            pole.position.set((2.5 - i) * stringSpacing * 0.96, 0, 0.0065 * S);
            g.add(pole);
        }
        guitarGroup.add(g);
    };

    const buildHumbucker = (name, yPos) => {
        const g = makeGroup(name);
        g.position.set(0, yPos, zFront + 0.012 * S);
        const ring = makeMesh(`${name}_ring`, makeRoundedBox(0.094 * S, 0.048 * S, 0.012 * S, 0.005 * S, 2, 2.5), matDark);
        ring.position.set(0, 0, -0.003 * S);
        const bobMatA = colorway === 'obsidian_gold' ? matChrome : matDark;
        const bobMatB = colorway === 'obsidian_gold' ? matDark : matGuard;
        const bobTop = makeMesh(`${name}_coil_top`, makeRoundedBox(0.078 * S, 0.017 * S, 0.014 * S, 0.006 * S, 2, 2.5), bobMatA);
        bobTop.position.set(0, 0.010 * S, 0.002 * S);
        const bobBot = makeMesh(`${name}_coil_bot`, makeRoundedBox(0.078 * S, 0.017 * S, 0.014 * S, 0.006 * S, 2, 2.5), bobMatB);
        bobBot.position.set(0, -0.010 * S, 0.002 * S);
        g.add(ring, bobTop, bobBot);
        for (const dy of [-0.010 * S, 0.010 * S]) {
            for (let i = 0; i < 6; i++) {
                const pole = makeMesh(`${name}_pole_${dy > 0 ? 't' : 'b'}_${i + 1}`, poleGeo, matChrome, false);
                pole.rotation.x = Math.PI * 0.5;
                pole.position.set((2.5 - i) * stringSpacing * 0.96, dy, 0.0085 * S);
                g.add(pole);
            }
        }
        guitarGroup.add(g);
    };

    if (pickupConfig === 'sss_vintage') {
        buildSingleCoil('pickup_bridge', 0.188 * S, 0.16);
        buildSingleCoil('pickup_middle', 0.252 * S, 0);
        buildSingleCoil('pickup_neck', 0.318 * S, 0);
    } else if (pickupConfig === 'hss_rock') {
        buildHumbucker('pickup_bridge_hb', 0.194 * S);
        buildSingleCoil('pickup_middle', 0.262 * S, 0);
        buildSingleCoil('pickup_neck', 0.322 * S, 0);
    } else {
        buildHumbucker('pickup_bridge_hb', 0.194 * S);
        buildHumbucker('pickup_neck_hb', 0.312 * S);
    }
    poleGeo.dispose();

    // 5. Control knobs, 5-way selector switch, output jack & strap buttons
    const knobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.004 * S], [0.0115 * S, 0.005 * S],
        [0.011 * S, 0.016 * S], [0.009 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const knobPositions = [[-0.068, 0.168], [-0.088, 0.132], [-0.062, 0.098]];
    for (const [idx, [kx, ky]] of knobPositions.entries()) {
        const knob = markNamedPart(makeMesh(`guitar_knob_${idx + 1}`, knobGeo, colorway === 'obsidian_gold' ? matChrome : matGuard));
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(kx * S, ky * S, zFront + 0.0055 * S);
        guitarGroup.add(knob);
    }
    knobGeo.dispose();

    const switchPlate = makeMesh('guitar_switch_plate', makeRoundedBox(0.012 * S, 0.036 * S, 0.004 * S, 0.003 * S, 1, 2.5), matDark);
    switchPlate.position.set(-0.088 * S, 0.198 * S, zFront + 0.006 * S);
    const switchTip = makeMesh('guitar_switch_tip', makeRoundedBox(0.008 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.5), matGuard);
    switchTip.position.set(-0.088 * S, 0.204 * S, zFront + 0.016 * S);
    switchTip.rotation.x = -0.35;
    guitarGroup.add(switchPlate, switchTip);

    const jackPlate = markNamedPart(makeMesh('guitar_jack_plate', makeRoundedBox(0.028 * S, 0.056 * S, 0.014 * S, 0.008 * S, 2, 2.5), matChrome));
    jackPlate.position.set(-0.112 * S, 0.092 * S, zFront + 0.006 * S);
    jackPlate.rotation.z = -0.38;
    const jackBore = makeMesh('guitar_jack_bore', new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 8), matDark, false);
    jackBore.rotation.set(Math.PI * 0.5 - 0.35, 0, -0.38);
    jackBore.position.set(-0.112 * S, 0.092 * S, zFront + 0.013 * S);
    guitarGroup.add(jackPlate, jackBore);

    const pinGeo = makeLatheProfile([[0, 0], [0.005 * S, 0], [0.004 * S, 0.008 * S], [0.009 * S, 0.013 * S], [0.008 * S, 0.016 * S], [0, 0.016 * S]], 10);
    const pinBot = makeMesh('strap_pin_bottom', pinGeo, matChrome);
    pinBot.rotation.x = Math.PI;
    pinBot.position.set(0, 0.004 * S, 0);
    const pinHorn = makeMesh('strap_pin_horn', pinGeo, matChrome);
    pinHorn.rotation.z = -0.36;
    pinHorn.position.set(0.114 * S, 0.432 * S, 0);
    guitarGroup.add(pinBot, pinHorn);
    pinGeo.dispose();

    // 6. Neck, skunk stripe, rosewood fretboard, frets, LED inlays & nut
    const neckTaper = L.neckWNut / L.neckWBase;
    const neckMesh = markNamedPart(makeMesh('guitar_neck', makeRoundedBox(L.neckWBase, L.neckLen + 0.030 * S, L.neckD, 0.009 * S, { segments: 2, smoothness: 2.3, taper: neckTaper, taperAnchor: 'bottom' }), matNeck));
    neckMesh.position.set(0, neckStartY + L.neckLen * 0.5 - 0.010 * S, zFront - 0.003 * S);
    guitarGroup.add(neckMesh);

    const skunkStripe = makeMesh('neck_skunk_stripe', makeRoundedBox(0.007 * S, L.neckLen * 0.90, 0.005 * S, 0.002 * S, 1, 2.5), matBoard);
    skunkStripe.position.set(0, neckStartY + L.neckLen * 0.50, zFront - L.neckD * 0.5 - 0.002 * S);
    guitarGroup.add(skunkStripe);

    const boardMesh = markNamedPart(makeMesh('guitar_fretboard', makeRoundedBox(L.neckWBase * 0.98, L.neckLen + 0.012 * S, 0.009 * S, 0.0025 * S, { segments: 1, smoothness: 2.5, taper: neckTaper, taperAnchor: 'bottom' }), matBoard));
    boardMesh.position.set(0, neckStartY + L.neckLen * 0.5 - 0.004 * S, zFront + 0.010 * S);
    guitarGroup.add(boardMesh);

    const scaleLen = yNut - yBridge;
    const fretCount = 17;
    for (let f = 1; f <= fretCount; f++) {
        const fy = yNut - scaleLen * (1 - Math.pow(2, -f / 12));
        if (fy < neckStartY + 0.008 * S) continue;
        const u = (fy - neckStartY) / L.neckLen;
        const fw = (L.neckWBase * (1 - u) + L.neckWNut * u) * 0.94;
        const fret = makeMesh(`guitar_fret_${f}`, makeRoundedBox(fw, 0.0026 * S, 0.0032 * S, 0.001 * S, 1, 2.5), matChrome, false);
        fret.position.set(0, fy, zFront + 0.0155 * S);
        guitarGroup.add(fret);
    }

    const inlayFrets = [3, 5, 7, 9, 12, 15];
    const rDot = 0.0042 * S;
    const dotGeo = new THREE.CylinderGeometry(rDot, rDot, 0.003 * S, 8);
    for (const f of inlayFrets) {
        const fyHi = yNut - scaleLen * (1 - Math.pow(2, -(f - 1) / 12));
        const fyLo = yNut - scaleLen * (1 - Math.pow(2, -f / 12));
        const fyMid = (fyHi + fyLo) * 0.5;
        const xs = f === 12 ? [-0.011 * S, 0.011 * S] : [0];
        for (const [di, dx] of xs.entries()) {
            const dot = makeMesh(`fret_inlay_${f}_${di}`, dotGeo, matLed, false);
            dot.rotation.x = Math.PI * 0.5;
            dot.position.set(dx, fyMid, zFront + 0.0142 * S);
            guitarGroup.add(dot);
        }
    }
    dotGeo.dispose();

    const nutMesh = makeMesh('guitar_nut', makeRoundedBox(L.neckWNut * 0.98, 0.008 * S, 0.009 * S, 0.002 * S, 1, 2.5), matGuard);
    nutMesh.position.set(0, yNut + 0.002 * S, zFront + 0.013 * S);
    guitarGroup.add(nutMesh);

    // 7. Iconic 6-in-line contoured headstock + 6 tuners + brand decal
    const headPts = [
        [-0.022 * S, 0],
        [0.022 * S, 0],
        [0.036 * S, 0.032 * S],
        [0.044 * S, 0.132 * S],
        [0.048 * S, 0.176 * S],
        [0.026 * S, 0.196 * S],
        [-0.012 * S, 0.194 * S],
        [-0.034 * S, 0.168 * S],
        [-0.024 * S, 0.132 * S],
        [-0.012 * S, 0.095 * S],
        [-0.016 * S, 0.035 * S]
    ];
    const headGeo = makeBeveledExtrude(headPts, L.headD, 0.004 * S, {
        axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    });
    const headstockMesh = markNamedPart(makeMesh('guitar_headstock', headGeo, matNeck));
    headstockMesh.position.set(0, yNut - 0.004 * S, zFront - 0.004 * S);
    guitarGroup.add(headstockMesh);

    const matLogo = makeCanvasDecal('mat_headstock_logo', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = colorway === 'obsidian_gold' ? '#D4A24C' : '#241B17';
        ctx2d.font = 'italic bold 58px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('POLYCASTER', w * 0.5, h * 0.44, w - 32);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.24, h * 0.72, w * 0.52, 8);
    }, { width: 512, height: 160, roughness: 0.35, metalness: 0.15 });
    mountSurfaceDecal('headstock_brand_decal', headstockMesh, matLogo, [0.064 * S, 0.022 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0.004 * S, 0.042 * S], rollDeg: 78, parent: guitarGroup
    });

    const postGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0055 * S, 0.003 * S], [0.0032 * S, 0.004 * S], [0.0032 * S, 0.015 * S], [0, 0.015 * S]], 8);
    const housingGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.5);
    const keyGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.005 * S, 0.004 * S, 2, 2.4);
    const tunerAnchors = [];
    for (let i = 0; i < 6; i++) {
        const ty = yNut + 0.036 * S + i * 0.0245 * S;
        const tx = 0.023 * S + i * 0.0020 * S;
        tunerAnchors.push([tx, ty, zFront + 0.014 * S]);

        const post = makeMesh(`tuner_post_${i + 1}`, postGeo, matChrome, false);
        post.rotation.x = Math.PI * 0.5;
        post.position.set(tx, ty, zFront + 0.006 * S);

        const housing = makeMesh(`tuner_housing_${i + 1}`, housingGeo, matChrome);
        housing.position.set(tx, ty, zFront - L.headD * 0.5 - 0.008 * S);

        const key = makeMesh(`tuner_key_${i + 1}`, keyGeo, matChrome);
        key.position.set(tx + 0.022 * S, ty, zFront - L.headD * 0.5 - 0.008 * S);
        key.rotation.x = (rand() - 0.5) * 0.45;
        guitarGroup.add(post, housing, key);
    }
    postGeo.dispose(); housingGeo.dispose(); keyGeo.dispose();

    // 8. Six graduated steel strings (bridge -> nut -> tuning posts)
    for (let i = 0; i < 6; i++) {
        const xBridge = (2.5 - i) * stringSpacing;
        const xNut = (2.5 - i) * nutSpacing;
        const rString = (0.00145 - i * 0.00014) * S;
        makeStrutBetween(`guitar_string_${i + 1}`, [xBridge, yBridge - 0.002 * S, zFront + 0.023 * S], [xNut, yNut + 0.002 * S, zFront + 0.018 * S], rString, matChrome, {
            radialSeg: 6, embed: 0.002 * S, shadow: false, parent: guitarGroup
        });
        const [tx, ty, tz] = tunerAnchors[i];
        makeStrutBetween(`headstock_string_${i + 1}`, [xNut, yNut + 0.002 * S, zFront + 0.018 * S], [tx, ty, tz], rString, matChrome, {
            radialSeg: 6, embed: 0.002 * S, shadow: false, parent: guitarGroup
        });
    }

    // 9. Rear details: recessed tremolo spring cavity + 4-bolt chrome neck plate
    const rearCavity = markNamedPart(makeMesh('rear_tremolo_plate', makeRecessedPanel(0.088 * S, 0.132 * S, 0.010 * S, 0.012 * S, 0.006 * S, 0.0025 * S), matGuard));
    rearCavity.rotation.y = Math.PI;
    rearCavity.position.set(0, 0.138 * S, zBack - 0.001 * S);
    guitarGroup.add(rearCavity);

    const neckPlate = markNamedPart(makeMesh('rear_neck_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.007 * S, 0.004 * S, 2, 2.5)), matChrome));
    neckPlate.position.set(0, 0.362 * S, zBack - 0.002 * S);
    guitarGroup.add(neckPlate);

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`neck_plate_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matDark, false);
            bolt.position.set(sx * 0.019 * S, 0.362 * S + sy * 0.024 * S, zBack - 0.0055 * S);
            guitarGroup.add(bolt);
        }
    }
    screwGeo.dispose();

    // 10. Optional folding A-frame tubular steel stage stand
    let standGroup = null;
    if (hasStageStand) {
        standGroup = makeGroup('stage_stand_group');
        animGroup.add(standGroup);

        const hingeY = 0.42 * S;
        const hingeZ = -0.065 * S;
        const footX = 0.175 * S;
        const footFrontZ = 0.055 * S;
        const footRearZ = -0.295 * S;
        const rTube = 0.0115 * S;

        const yokeBar = markNamedPart(makeMesh('stand_hinge_yoke', makeRoundedBox(0.14 * S, 0.036 * S, 0.036 * S, 0.010 * S, 2, 2.5), matStandSteel));
        yokeBar.position.set(0, hingeY, hingeZ);
        const backPad = makeMesh('stand_backrest_foam', makeRoundedBox(0.16 * S, 0.044 * S, 0.034 * S, 0.014 * S, 2, 2.3), matStandFoam);
        backPad.position.set(0, hingeY - 0.006 * S, hingeZ + 0.026 * S);
        standGroup.add(yokeBar, backPad);

        const footCapGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.019 * S, 0.012 * S], [0.015 * S, 0.032 * S], [0, 0.032 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`stand_front_leg_${tag}`, [sgn * 0.052 * S, hingeY, hingeZ], [sgn * footX, 0.016 * S, footFrontZ], rTube, matStandSteel, { parent: standGroup, embed: 0.012 * S });
            makeStrutBetween(`stand_rear_leg_${tag}`, [sgn * 0.045 * S, hingeY, hingeZ], [sgn * (footX * 0.86), 0.016 * S, footRearZ], rTube * 0.92, matStandSteel, { parent: standGroup, embed: 0.012 * S });

            const fFoot = makeMesh(`stand_foot_front_${tag}`, footCapGeo, matStandFoam);
            fFoot.position.set(sgn * footX, 0, footFrontZ);
            const rFoot = makeMesh(`stand_foot_rear_${tag}`, footCapGeo, matStandFoam);
            rFoot.position.set(sgn * (footX * 0.86), 0, footRearZ);
            standGroup.add(fFoot, rFoot);

            const cradleX = sgn * 0.132 * S;
            makeStrutBetween(`stand_cradle_arm_${tag}`, [cradleX, L.standCradleY, 0.018 * S], [cradleX, L.standCradleY - 0.008 * S, 0.145 * S], rTube * 0.85, matStandSteel, { parent: standGroup, embed: 0.014 * S });
            const foamSleeve = markNamedPart(makeMesh(`stand_cradle_foam_${tag}`, makeRoundedBox(0.034 * S, 0.034 * S, 0.115 * S, 0.014 * S, 2, 2.3), matStandFoam));
            foamSleeve.position.set(cradleX, L.standCradleY - 0.004 * S, 0.088 * S);
            const stopCap = makeMesh(`stand_cradle_stop_${tag}`, makeRoundedBox(0.030 * S, 0.044 * S, 0.024 * S, 0.010 * S, 2, 2.4), matStandFoam);
            stopCap.position.set(cradleX, L.standCradleY + 0.010 * S, 0.148 * S);
            standGroup.add(foamSleeve, stopCap);
        }
        footCapGeo.dispose();

        makeStrutBetween('stand_cross_brace_front', [-footX * 0.78, 0.115 * S, 0.022 * S], [footX * 0.78, 0.115 * S, 0.022 * S], rTube * 0.85, matStandSteel, { parent: standGroup, embed: 0.012 * S });
        makeStrutBetween('stand_cross_brace_rear', [-footX * 0.68, 0.140 * S, -0.220 * S], [footX * 0.68, 0.140 * S, -0.220 * S], rTube * 0.82, matStandSteel, { parent: standGroup, embed: 0.012 * S });
    }

    // 11. Sockets & analytical colliders
    addSocket('grip', guitarGroup, [0, neckStartY + L.neckLen * 0.45, 0], [0, 0, 0], { provides: 'prop_small' });
    addSocket('cable_port', guitarGroup, [-0.112 * S, 0.092 * S, zFront + 0.016 * S], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider([bodyMesh, guardMesh, bridgePlate], { name: 'col_guitar_body', type: 'box', parentNode: guitarGroup, layer: 'prop' });
    addAutoCollider([neckMesh, headstockMesh], { name: 'col_guitar_neck', type: 'box', parentNode: guitarGroup, layer: 'prop' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_stage_stand', type: 'box', parentNode: standGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}