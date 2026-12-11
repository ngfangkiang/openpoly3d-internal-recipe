// Asset: solid_body_electric_guitar | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Double-cutaway solid body electric guitar with articulated whammy bar, 3 pickup layouts, and optional stage A-frame stand.

export const meta = {
    id: 'solid_body_electric_guitar',
    name: 'Solid Body Electric Guitar',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['music_instrument', 'stage_prop', 'articulated_tremolo'],
    sceneTags: ['guitar', 'electric_guitar', 'music', 'stage', 'instrument', 'rock', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunburst_amber', options: ['sunburst_amber', 'fiesta_red', 'midnight_cobalt', 'arctic_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pickupLayout: { type: 'select', group: 'structure', default: 'sss', options: ['sss', 'hss', 'hh'] },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        whammyBend: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunburst Stage Classic', values: { colorway: 'sunburst_amber', accentColor: '', pickupLayout: 'sss', hasStageStand: true, whammyBend: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Standalone Red', values: { colorway: 'fiesta_red', accentColor: '', pickupLayout: 'sss', hasStageStand: false, whammyBend: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro HSS Stage Rig', values: { colorway: 'midnight_cobalt', accentColor: '', pickupLayout: 'hss', hasStageStand: true, whammyBend: 0.25, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Encore HH', values: { colorway: 'midnight_cobalt', accentColor: '#00E5FF', pickupLayout: 'hh', hasStageStand: true, whammyBend: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Dual Humbucker', values: { colorway: 'arctic_pearl', accentColor: '#FF3B6B', pickupLayout: 'hh', hasStageStand: false, whammyBend: 0.75, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['tube_guitar_amplifier', 'stage_microphone_stand', 'pedalboard_fx_rig', 'studio_monitor_speaker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunburst_amber', 'fiesta_red', 'midnight_cobalt', 'arctic_pearl'], 'sunburst_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pickupLayout = pick(options.pickupLayout, ['sss', 'hss', 'hh'], 'sss');
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const whammyBend = clamp(options.whammyBend, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pickupLayout, hasStageStand, whammyBend, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunburst_amber: { body: '#C86D28', guard: '#F4EDE0', wood: '#D9B27C', board: '#4A3123', chrome: '#C6D1DC', glow: '#FF9E2C' },
        fiesta_red: { body: '#C93B4B', guard: '#FFF6E5', wood: '#DFBC88', board: '#3F2B21', chrome: '#C8D3DE', glow: '#FF9E2C' },
        midnight_cobalt: { body: '#264B8A', guard: '#2B3038', wood: '#D4AF7A', board: '#2A2322', chrome: '#C2CDD8', glow: '#00E5FF' },
        arctic_pearl: { body: '#EDF2F7', guard: '#2F3640', wood: '#D8B584', board: '#352620', chrome: '#D4A24C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunburst_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyW: 0.34 * S,
        bodyH: 0.46 * S,
        bodyD: 0.044 * S,
        bodyBevel: 0.008 * S,
        guardD: 0.0045 * S,
        neckLen: 0.45 * S,
        neckWHeel: 0.056 * S,
        neckWNut: 0.043 * S,
        neckThick: 0.022 * S,
        boardThick: 0.0065 * S,
        headLen: 0.165 * S,
        headW: 0.088 * S,
        headThick: 0.016 * S,
        standLiftY: hasStageStand ? 0.105 * S : 0.0,
        standTiltRad: hasStageStand ? -0.14 : 0.0,
        standW: 0.32 * S,
        standH: 0.44 * S,
        standD: 0.30 * S,
        rStandTube: 0.011 * S,
        rKnob: 0.0125 * S,
        rPegPost: 0.0045 * S,
        rStrapPin: 0.0085 * S
    });

    const zFront = L.bodyD * 0.5 + L.bodyBevel;
    const zBack = -(L.bodyD * 0.5 + L.bodyBevel);
    const neckBaseY = L.bodyH * 0.785;
    const nutY = neckBaseY + L.neckLen;
    const bridgeY = L.bodyH * 0.30;

    const matBody = makeMat('mat_guitar_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.08,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12, weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_guitar_pickguard', 'secondary_trim', {
        color: pal.guard, roughness: 0.42, metalness: 0.04
    });
    const matMaple = makeMat('mat_guitar_maple', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matBoard = makeMat('mat_guitar_fretboard', 'wood_natural', {
        color: pal.board, roughness: 0.82, metalness: 0.02, microKind: 'wood'
    });
    const matChrome = makeMat('mat_guitar_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_guitar_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDarkTrim = makeMat('mat_guitar_dark', 'secondary_trim', {
        color: '#2B3038', roughness: 0.58, metalness: 0.08
    });
    const matInlay = makeMat('mat_guitar_inlay', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.34, metalness: 0.06
    });
    const matStandSteel = makeMat('mat_stand_frame', 'metal_hardware', {
        color: '#343A44', roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80
    });
    const matStandRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLed = makeMat('mat_guitar_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHeadDecal = makeCanvasDecal('mat_headstock_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#241B14';
        ctx.font = 'bold italic 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STRATOCRAFT', w * 0.5, h * 0.44, w * 0.86);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#6E4726';
        ctx.fillText('CUSTOM STAGE SERIES', w * 0.5, h * 0.76, w * 0.82);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunburst_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_guitar_body) matByName.mat_guitar_body.color.set(p.body);
        if (matByName.mat_guitar_pickguard) matByName.mat_guitar_pickguard.color.set(p.guard);
        if (matByName.mat_guitar_maple) matByName.mat_guitar_maple.color.set(p.wood);
        if (matByName.mat_guitar_fretboard) matByName.mat_guitar_fretboard.color.set(p.board);
        if (matByName.mat_guitar_chrome) matByName.mat_guitar_chrome.color.set(p.chrome);
        if (matByName.mat_guitar_led) {
            matByName.mat_guitar_led.color.set(g);
            setDayEmissive(matByName.mat_guitar_led, g, 0.20);
            setNightEmissive(matByName.mat_guitar_led, g, 1.45);
        }
    });

    const guitarRoot = makeGroup('guitar_instrument_root');
    guitarRoot.position.set(0, L.standLiftY, hasStageStand ? 0.03 * S : 0);
    guitarRoot.rotation.set(L.standTiltRad, 0, 0);
    animGroup.add(guitarRoot);

    // 1. Primary Solid Body (Double-Cutaway Contour)
    const W = L.bodyW, H = L.bodyH;
    const bodyPts = [
        [0.00 * W, 0.00 * H], [0.28 * W, 0.02 * H], [0.46 * W, 0.14 * H], [0.50 * W, 0.30 * H],
        [0.42 * W, 0.44 * H], [0.32 * W, 0.54 * H], [0.38 * W, 0.72 * H], [0.40 * W, 0.88 * H],
        [0.33 * W, 0.99 * H], [0.24 * W, 0.95 * H], [0.18 * W, 0.82 * H], [0.11 * W, 0.80 * H],
        [-0.11 * W, 0.80 * H], [-0.17 * W, 0.81 * H], [-0.24 * W, 0.89 * H], [-0.33 * W, 0.85 * H],
        [-0.36 * W, 0.70 * H], [-0.30 * W, 0.52 * H], [-0.43 * W, 0.39 * H], [-0.49 * W, 0.24 * H],
        [-0.44 * W, 0.10 * H], [-0.26 * W, 0.015 * H]
    ];
    const bodyGeo = makeBeveledExtrude(bodyPts, L.bodyD, L.bodyBevel, {
        axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    });
    const bodyMesh = markNamedPart(makeMesh('guitar_solid_body', bodyGeo, matBody));
    guitarRoot.add(bodyMesh);

    // 2. Sculpted 3-Ply Pickguard on +Z
    const guardPts = [
        [0.10 * W, 0.24 * H], [0.22 * W, 0.35 * H], [0.20 * W, 0.54 * H], [0.29 * W, 0.74 * H],
        [0.31 * W, 0.89 * H], [0.24 * W, 0.88 * H], [0.16 * W, 0.78 * H], [-0.12 * W, 0.78 * H],
        [-0.24 * W, 0.79 * H], [-0.26 * W, 0.65 * H], [-0.22 * W, 0.49 * H], [-0.36 * W, 0.34 * H],
        [-0.34 * W, 0.16 * H], [-0.16 * W, 0.13 * H], [-0.04 * W, 0.22 * H]
    ];
    const guardGeo = makeBeveledExtrude(guardPts, L.guardD, 0.0015 * S, {
        axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true
    });
    const guardMesh = markNamedPart(makeMesh('guitar_pickguard', guardGeo, matGuard));
    guardMesh.position.set(0, 0, zFront + L.guardD * 0.5 + 0.001 * S);
    guitarRoot.add(guardMesh);

    const zGuardFace = zFront + L.guardD + 0.0025 * S;

    // 3. Pickups (Structure Knob: sss | hss | hh)
    const addSingleCoil = (name, py, tiltZ) => {
        const grp = makeGroup(name);
        grp.position.set(0, py, zGuardFace);
        grp.rotation.z = tiltZ;
        const cover = makeMesh(`${name}_cover`, bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.4)), matGuard);
        cover.position.set(0, 0, 0.004 * S);
        grp.add(cover);
        const poleGeo = new THREE.CylinderGeometry(0.0024 * S, 0.0024 * S, 0.004 * S, 6);
        for (let i = 0; i < 6; i++) {
            const px = (-0.025 + i * 0.010) * S;
            const pole = makeMesh(`${name}_pole_${i + 1}`, poleGeo, matChrome, false);
            pole.rotation.x = Math.PI * 0.5;
            pole.position.set(px, 0, 0.0105 * S);
            grp.add(pole);
        }
        poleGeo.dispose();
        guitarRoot.add(grp);
    };

    const addHumbucker = (name, py) => {
        const grp = makeGroup(name);
        grp.position.set(0, py, zGuardFace);
        const ring = makeMesh(`${name}_ring`, bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.5)), matChrome);
        ring.position.set(0, 0, 0.003 * S);
        grp.add(ring);
        const poleGeo = new THREE.CylinderGeometry(0.0023 * S, 0.0023 * S, 0.004 * S, 6);
        for (const [idx, cy] of [-0.009 * S, 0.009 * S].entries()) {
            const coil = makeMesh(`${name}_coil_${idx + 1}`, makeRoundedBox(0.076 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.5), matDarkTrim);
            coil.position.set(0, cy, 0.006 * S);
            grp.add(coil);
            for (let i = 0; i < 6; i++) {
                const px = (-0.025 + i * 0.010) * S;
                const pole = makeMesh(`${name}_p_${idx}_${i}`, poleGeo, matChrome, false);
                pole.rotation.x = Math.PI * 0.5;
                pole.position.set(px, cy, 0.0125 * S);
                grp.add(pole);
            }
        }
        poleGeo.dispose();
        guitarRoot.add(grp);
    };

    if (pickupLayout === 'sss') {
        addSingleCoil('guitar_pickup_neck', L.bodyH * 0.68, 0);
        addSingleCoil('guitar_pickup_mid', L.bodyH * 0.55, 0);
        addSingleCoil('guitar_pickup_bridge', L.bodyH * 0.42, -0.14);
    } else if (pickupLayout === 'hss') {
        addSingleCoil('guitar_pickup_neck', L.bodyH * 0.68, 0);
        addSingleCoil('guitar_pickup_mid', L.bodyH * 0.55, 0);
        addHumbucker('guitar_pickup_bridge_hb', L.bodyH * 0.42);
    } else {
        addHumbucker('guitar_pickup_neck_hb', L.bodyH * 0.67);
        addHumbucker('guitar_pickup_bridge_hb', L.bodyH * 0.43);
    }

    // 4. Tremolo Bridge, 6 Saddles & Articulated Whammy Bar (hinge_mechanism lever_pivot)
    const bridgePlate = markNamedPart(makeMesh('guitar_tremolo_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.046 * S, 0.011 * S, 0.003 * S, 2, 2.5)), matChrome));
    bridgePlate.position.set(0, bridgeY, zFront + 0.005 * S);
    guitarRoot.add(bridgePlate);

    const saddleGeo = makeRoundedBox(0.009 * S, 0.018 * S, 0.009 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const sx = (-0.025 + i * 0.010) * S;
        const saddle = makeMesh(`guitar_saddle_${i + 1}`, saddleGeo, matSteel);
        saddle.position.set(sx, bridgeY - 0.003 * S, zFront + 0.0125 * S);
        guitarRoot.add(saddle);
    }
    saddleGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', guitarRoot, [-0.036 * S, bridgeY - 0.012 * S, zFront + 0.010 * S], {
        role: 'tremolo_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-28, 12], y: [-35, 35] }, defaultOpenRatio: whammyBend
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_bend_offset', { rot: [-whammyBend * 0.42, 0.16, 0] });
    const whammyPts = [
        [0, 0, -0.004 * S], [0, 0, 0.028 * S], [-0.018 * S, -0.055 * S, 0.044 * S], [-0.026 * S, -0.115 * S, 0.042 * S]
    ];
    const whammyArm = makeMesh('guitar_whammy_arm', makeTaperedTube(whammyPts, 0.0032 * S, 10, 8), matChrome);
    const tipGeo = makeLatheProfile([[0, 0], [0.0052 * S, 0], [0.0056 * S, 0.024 * S], [0.003 * S, 0.030 * S], [0, 0.030 * S]], 10);
    const whammyTip = makeMesh('guitar_whammy_tip', tipGeo, matGuard);
    whammyTip.position.set(-0.026 * S, -0.115 * S, 0.042 * S);
    whammyTip.rotation.set(Math.PI, 0, -0.12);
    leverOff.add(whammyArm, whammyTip);
    tipGeo.dispose();

    // 5. Volume/Tone Knobs, 5-Way Selector & Boat Output Jack
    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 1.05, 0], [L.rKnob, 0.004 * S],
        [L.rKnob * 0.88, 0.016 * S], [L.rKnob * 0.72, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const knobCoords = [
        [-0.072 * S, L.bodyH * 0.36],
        [-0.094 * S, L.bodyH * 0.27],
        [-0.112 * S, L.bodyH * 0.18]
    ];
    for (const [idx, [kx, ky]] of knobCoords.entries()) {
        const kn = markNamedPart(makeMesh(`guitar_knob_${idx + 1}`, knobGeo, matGuard));
        kn.rotation.x = Math.PI * 0.5;
        kn.position.set(kx, ky, zGuardFace - 0.001 * S);
        guitarRoot.add(kn);
    }
    knobGeo.dispose();

    const switchPlate = makeMesh('guitar_selector_plate', makeRoundedBox(0.014 * S, 0.036 * S, 0.004 * S, 0.002 * S, 1, 2.5), matChrome);
    switchPlate.position.set(-0.068 * S, L.bodyH * 0.24, zGuardFace + 0.001 * S);
    switchPlate.rotation.z = -0.35;
    const switchTip = makeMesh('guitar_selector_tip', makeRoundedBox(0.009 * S, 0.015 * S, 0.018 * S, 0.003 * S, 1, 2.4), matGuard);
    switchTip.position.set(-0.068 * S, L.bodyH * 0.245, zGuardFace + 0.010 * S);
    switchTip.rotation.set(-0.28, 0, -0.35);
    const statusLed = makeMesh('guitar_active_led', new THREE.SphereGeometry(0.0042 * S, 8, 6), matLed, false);
    statusLed.position.set(-0.056 * S, L.bodyH * 0.28, zGuardFace + 0.0025 * S);
    guitarRoot.add(switchPlate, switchTip, statusLed);

    const jackPlate = makeMesh('guitar_output_jack', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.058 * S, 0.010 * S, 0.006 * S, 2, 2.5)), matChrome);
    jackPlate.position.set(-0.088 * S, L.bodyH * 0.105, zFront + 0.003 * S);
    jackPlate.rotation.z = -0.58;
    const jackBarrel = makeMesh('guitar_jack_socket', new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.010 * S, 8), matDarkTrim);
    jackBarrel.rotation.set(Math.PI * 0.5 + 0.35, 0, -0.58);
    jackBarrel.position.set(-0.088 * S, L.bodyH * 0.105, zFront + 0.007 * S);
    guitarRoot.add(jackPlate, jackBarrel);

    // 6. Maple Neck, Rosewood Fretboard, Frets, Inlays & Headstock
    const neckPts = [
        [0, neckBaseY - 0.03 * S, 0.006 * S],
        [0, neckBaseY + L.neckLen * 0.5, 0.008 * S],
        [0, nutY + 0.012 * S, 0.008 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [L.neckWHeel * 0.5, (L.neckWHeel + L.neckWNut) * 0.25, L.neckWNut * 0.5], 12, 10, {
        profile: 'd_trim', aspect: 0.44, dFlat: 0.92, normalHint: [0, 0, -1]
    });
    const neckMesh = markNamedPart(makeMesh('guitar_maple_neck', neckGeo, matMaple));
    guitarRoot.add(neckMesh);

    const skunkStripe = makeMesh('guitar_skunk_stripe', makeRoundedBox(0.007 * S, L.neckLen - 0.04 * S, 0.004 * S, 0.0015 * S, 1, 2.5), matBoard);
    skunkStripe.position.set(0, neckBaseY + L.neckLen * 0.5, -0.0025 * S);
    guitarRoot.add(skunkStripe);

    const boardPts = [
        [-L.neckWHeel * 0.5, neckBaseY - 0.018 * S], [L.neckWHeel * 0.5, neckBaseY - 0.018 * S],
        [L.neckWNut * 0.5, nutY], [-L.neckWNut * 0.5, nutY]
    ];
    const boardGeo = makeBeveledExtrude(boardPts, L.boardThick, 0.0012 * S, { axis: 'z', bevelSegments: 1 });
    const boardMesh = markNamedPart(makeMesh('guitar_fretboard', boardGeo, matBoard));
    boardMesh.position.set(0, 0, 0.0115 * S);
    guitarRoot.add(boardMesh);

    const zBoardFace = 0.0115 * S + L.boardThick * 0.5 + 0.0012 * S;
    const nutMesh = makeMesh('guitar_nut', makeRoundedBox(L.neckWNut + 0.002 * S, 0.006 * S, 0.007 * S, 0.0015 * S, 1, 2.5), matInlay);
    nutMesh.position.set(0, nutY + 0.001 * S, zBoardFace + 0.002 * S);
    guitarRoot.add(nutMesh);

    const fretCount = 15;
    const scaleLen = (nutY - bridgeY);
    const fretYs = [];
    for (let f = 1; f <= fretCount; f++) {
        const fy = nutY - scaleLen * (1 - Math.pow(2, -f / 12));
        fretYs.push(fy);
        const t = (fy - neckBaseY) / L.neckLen;
        const fw = L.neckWHeel + (L.neckWNut - L.neckWHeel) * t;
        const fret = makeMesh(`guitar_fret_${f}`, makeRoundedBox(fw * 0.96, 0.0022 * S, 0.0032 * S, 0.0008 * S, 1, 2.4), matSteel, false);
        fret.position.set(0, fy, zBoardFace + 0.0012 * S);
        guitarRoot.add(fret);
    }

    const inlayGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.002 * S, 8);
    for (const fIdx of [3, 5, 7, 9, 12, 15]) {
        const yMid = (fretYs[fIdx - 1] + (fIdx === 1 ? nutY : fretYs[fIdx - 2])) * 0.5;
        const xs = fIdx === 12 ? [-0.010 * S, 0.010 * S] : [0];
        for (const [k, ix] of xs.entries()) {
            const dot = makeMesh(`guitar_inlay_${fIdx}_${k}`, inlayGeo, matInlay, false);
            dot.rotation.x = Math.PI * 0.5;
            dot.position.set(ix, yMid, zBoardFace + 0.0008 * S);
            guitarRoot.add(dot);
        }
    }
    inlayGeo.dispose();

    // 7. Offset 6-in-Line Headstock, Tuning Pegs & Brand Decal
    const headPts = [
        [-L.neckWNut * 0.48, 0], [L.neckWNut * 0.48, 0],
        [L.headW * 0.58, L.headLen * 0.24], [L.headW * 0.56, L.headLen * 0.78],
        [L.headW * 0.36, L.headLen * 0.98], [-L.headW * 0.08, L.headLen * 1.0],
        [-L.headW * 0.46, L.headLen * 0.86], [-L.headW * 0.48, L.headLen * 0.62],
        [-L.headW * 0.24, L.headLen * 0.42], [-L.neckWNut * 0.48, L.headLen * 0.14]
    ];
    const headGeo = makeBeveledExtrude(headPts, L.headThick, 0.0025 * S, {
        axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true
    });
    const headMesh = markNamedPart(makeMesh('guitar_headstock', headGeo, matMaple));
    headMesh.position.set(0, nutY - 0.002 * S, 0.004 * S);
    guitarRoot.add(headMesh);

    mountSurfaceDecal('guitar_headstock_logo', headMesh, matHeadDecal, [0.068 * S, 0.018 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.005 * S, 0.012 * S], rollDeg: 78, conformToSurface: 'auto', parent: guitarRoot
    });

    const pegPostGeo = makeLatheProfile([[0, 0], [L.rPegPost * 1.3, 0], [L.rPegPost, 0.016 * S], [0, 0.016 * S]], 8);
    const pegKeyGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.006 * S, 0.003 * S, 1, 2.4);
    const pegBackGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.010 * S, 0.002 * S, 1, 2.5);
    const pegPositions = [];
    for (let i = 0; i < 6; i++) {
        const py = nutY + (0.032 + i * 0.0235) * S;
        const px = 0.028 * S;
        pegPositions.push([px, py, 0.020 * S]);
        const post = makeMesh(`guitar_tuner_post_${i + 1}`, pegPostGeo, matChrome);
        post.rotation.x = Math.PI * 0.5;
        post.position.set(px, py, 0.011 * S);
        const key = makeMesh(`guitar_tuner_key_${i + 1}`, pegKeyGeo, matChrome);
        key.position.set(px + 0.024 * S, py, 0.002 * S);
        const gearBox = makeMesh(`guitar_tuner_box_${i + 1}`, pegBackGeo, matChrome);
        gearBox.position.set(px, py, -0.007 * S);
        guitarRoot.add(post, key, gearBox);
    }
    pegPostGeo.dispose(); pegKeyGeo.dispose(); pegBackGeo.dispose();

    // 8. 6 Taut Steel Strings (Bridge -> Nut -> Tuning Posts)
    const zStringBridge = zFront + 0.016 * S;
    const zStringNut = zBoardFace + 0.0055 * S;
    for (let i = 0; i < 6; i++) {
        const rStr = (0.0017 - i * 0.00011) * S;
        const xBridge = (0.025 - i * 0.010) * S;
        const xNut = (0.0175 - i * 0.007) * S;
        makeStrutBetween(`guitar_string_main_${i + 1}`, [xBridge, bridgeY, zStringBridge], [xNut, nutY, zStringNut], rStr, matSteel, {
            parent: guitarRoot, embed: 0.002 * S, radialSeg: 6, shadow: false
        });
        const [px, py, pz] = pegPositions[i];
        makeStrutBetween(`guitar_string_head_${i + 1}`, [xNut, nutY, zStringNut], [px, py, pz], rStr, matSteel, {
            parent: guitarRoot, embed: 0.002 * S, radialSeg: 6, shadow: false
        });
    }

    // 9. Back-3/4 Details: 4-Bolt Neck Plate, Recessed Spring Cavity Cover & Strap Pins
    const neckPlate = markNamedPart(makeMesh('guitar_neck_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.005 * S, 0.002 * S, 1, 2.5)), matChrome));
    neckPlate.position.set(0, neckBaseY - 0.015 * S, zBack - 0.002 * S);
    const springCover = markNamedPart(makeMesh('guitar_spring_cover', makeRecessedPanel(0.092 * S, 0.145 * S, 0.007 * S, 0.014 * S, 0.004 * S, 0.002 * S, { upAxis: '-z' }), matGuard));
    springCover.position.set(0, bridgeY + 0.015 * S, zBack - 0.0025 * S);
    guitarRoot.add(neckPlate, springCover);

    const pinGeo = makeLatheProfile([[0, 0], [L.rStrapPin * 0.65, 0], [L.rStrapPin * 0.65, 0.008 * S], [L.rStrapPin, 0.013 * S], [0, 0.014 * S]], 10);
    const botPin = makeMesh('guitar_strap_pin_bot', pinGeo, matChrome);
    botPin.rotation.x = Math.PI;
    botPin.position.set(0, 0.004 * S, 0);
    const topPin = makeMesh('guitar_strap_pin_top', pinGeo, matChrome);
    topPin.position.set(0.33 * W, 0.985 * H, 0);
    topPin.rotation.z = -0.35;
    guitarRoot.add(botPin, topPin);
    pinGeo.dispose();

    // 10. Optional Stage A-Frame Guitar Stand (Structure Knob)
    if (hasStageStand) {
        const standGroup = markNamedPart(makeGroup('guitar_stage_stand'));
        animGroup.add(standGroup);
        const halfW = L.standW * 0.5;
        const zStandFront = 0.085 * S;
        const zStandRear = -L.standD + 0.085 * S;
        const footGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.022 * S], [0, 0.022 * S]], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`stand_front_leg_${tag}`, [sgn * halfW, 0.018 * S, zStandFront], [sgn * 0.055 * S, L.standH, -0.055 * S], L.rStandTube, matStandSteel, { parent: standGroup, embed: 0.012 * S });
            makeStrutBetween(`stand_rear_leg_${tag}`, [sgn * halfW, 0.018 * S, zStandRear], [sgn * 0.055 * S, L.standH, -0.055 * S], L.rStandTube, matStandSteel, { parent: standGroup, embed: 0.012 * S });
            makeStrutBetween(`stand_base_tie_${tag}`, [sgn * halfW, 0.045 * S, zStandFront - 0.01 * S], [sgn * halfW, 0.045 * S, zStandRear + 0.01 * S], L.rStandTube * 0.85, matStandSteel, { parent: standGroup, embed: 0.012 * S });

            const cradleArm = makeMesh(`stand_cradle_arm_${tag}`, makeRoundedBox(0.032 * S, 0.028 * S, 0.125 * S, 0.010 * S, 2, 2.3), matStandRubber);
            cradleArm.position.set(sgn * 0.115 * S, L.standLiftY + 0.008 * S, 0.048 * S);
            const cradleStop = makeMesh(`stand_cradle_stop_${tag}`, makeRoundedBox(0.030 * S, 0.046 * S, 0.024 * S, 0.008 * S, 2, 2.3), matStandRubber);
            cradleStop.position.set(sgn * 0.115 * S, L.standLiftY + 0.028 * S, 0.105 * S);
            standGroup.add(cradleArm, cradleStop);

            for (const [fIdx, fz] of [zStandFront, zStandRear].entries()) {
                const foot = makeMesh(`stand_foot_${tag}_${fIdx}`, footGeo, matStandRubber);
                foot.position.set(sgn * halfW, 0, fz);
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        makeStrutBetween('stand_rear_crossbar', [-halfW * 0.88, 0.16 * S, zStandRear + 0.045 * S], [halfW * 0.88, 0.16 * S, zStandRear + 0.045 * S], L.rStandTube * 0.9, matStandSteel, { parent: standGroup, embed: 0.012 * S });
        const topYoke = makeMesh('stand_top_yoke', makeRoundedBox(0.145 * S, 0.056 * S, 0.042 * S, 0.014 * S, 2, 2.3), matStandRubber);
        topYoke.position.set(0, L.standH, -0.052 * S);
        standGroup.add(topYoke);
    }

    // 11. Sockets & Colliders
    addSocket('grip', guitarRoot, [0, neckBaseY + L.neckLen * 0.52, 0.006 * S], [0, 0, 0], { provides: 'prop_small', accepts: ['prop_small'] });
    addSocket('slot_1', guitarRoot, [0, nutY + L.headLen * 0.85, 0.016 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_2', guitarRoot, [-0.088 * S, L.bodyH * 0.105, zFront + 0.012 * S], [0, 0, 0], { accepts: ['pipe_port', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_guitar_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}