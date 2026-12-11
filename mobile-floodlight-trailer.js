// Asset: mobile_floodlight_trailer | Pack: construction | OpenPoly3D V1.0 Recipe
// Single-axle diesel generator floodlight trailer with 360-deg yaw mast, prismatic telescopic boom, tiltable LED lightbar & stabilizer outriggers.

export const meta = {
    id: 'mobile_floodlight_trailer',
    name: 'Mobile Floodlight Trailer',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towable_trailer', 'telescoping_mast', 'worksite_lighting', 'stabilizer_outriggers'],
    sceneTags: ['construction', 'floodlight', 'trailer', 'generator', 'light_tower', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'rescue_red', 'civic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastExtension: { type: 'number', group: 'proportion', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        lampCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 4, step: 2 },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Worksite Deployed', values: { colorway: 'hazard_yellow', accentColor: '', mastExtension: 0.45, lampCount: 4, hasOutriggers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Tow Mode', values: { colorway: 'civic_white', accentColor: '', mastExtension: 0.0, lampCount: 2, hasOutriggers: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Full Tower Reach', values: { colorway: 'hazard_yellow', accentColor: '', mastExtension: 1.0, lampCount: 4, hasOutriggers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Flood', values: { colorway: 'rescue_red', accentColor: '#FFF4D6', mastExtension: 0.75, lampCount: 4, hasOutriggers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Lamp Civic Rig', values: { colorway: 'civic_white', accentColor: '#00E5FF', mastExtension: 0.3, lampCount: 2, hasOutriggers: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['construction_excavator', 'portable_diesel_generator', 'roadwork_barrier_kit', 'concrete_mixer_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        buildVehicleWheel, inferHeroMechVehicleRoleProfile,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'rescue_red', 'civic_white'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastExtension = clamp(options.mastExtension, 0.0, 1.0, 0.45);
    const lampCount = clampInt(options.lampCount, 2, 4, 4);
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mastExtension, lampCount, hasOutriggers, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft',
        rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_yellow: { body: '#E6A817', frame: '#242933', rim: '#C2CDD8', caliper: '#D9534F', flood: '#FFF4D6', stripe: '#1E222A' },
        rescue_red: { body: '#C93B4B', frame: '#22262E', rim: '#D4DCE4', caliper: '#FFBE0B', flood: '#FFF2CC', stripe: '#F4F7FA' },
        civic_white: { body: '#EEF5FB', frame: '#2B323D', rim: '#B8C4D0', caliper: '#2F6FD6', flood: '#E8F7FF', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const floodHex = resolveHex(accentColor, pal.flood);

    const L = strictLayout({
        S,
        rWheel: 0.34 * S,
        tireW: 0.22 * S,
        axleZ: -0.18 * S,
        trackHalfW: 0.78 * S,
        deckY: 0.46 * S,
        frameH: 0.11 * S,
        frameW: 1.32 * S,
        frameL: 2.08 * S,
        frameCenterZ: -0.14 * S,
        bodyW: 1.18 * S,
        bodyH: 0.88 * S,
        bodyL: 1.76 * S,
        bodyCenterZ: -0.06 * S,
        bodyTopY: 1.34 * S,
        tongueBaseZ: 0.88 * S,
        tongueTipZ: 1.84 * S,
        jockeyZ: 1.44 * S,
        rJockey: 0.085 * S,
        mastZ: -1.04 * S,
        mastBaseY: 0.46 * S,
        stage1H: 1.18 * S,
        mastMaxTravel: 1.45 * S,
        rMastOuter: 0.072 * S,
        rMastMid: 0.055 * S,
        rMastInner: 0.041 * S,
        rExhaust: 0.036 * S,
        rBeacon: 0.058 * S,
        lampCount,
        hasOutriggers
    });

    const matBody = makeMat('mat_trailer_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.28,
        metalness: 0.16,
        hdrClearcoat: 0.65,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_trailer_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.72,
        metalness: 0.14,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matTire = makeMat('mat_trailer_tire', 'secondary_trim', {
        color: '#1E2229',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_trailer_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_trailer_rotor', 'metal_hardware', {
        color: '#6A737F',
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_trailer_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.30,
        metalness: 0.22,
        aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_trailer_steel', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_trailer_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.42,
        metalness: 0.50,
        hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_trailer_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_trailer_glass', 'glass_clear', {
        color: '#CBEBFF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.46,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matFloodLed = makeMat('mat_flood_led', 'emissive_core', {
        color: floodHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: floodHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: floodHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: floodHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_beacon_amber', 'emissive_core', {
        color: '#FF9E2C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF9E2C',
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF9E2C',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF9E2C',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });
    const matTailLight = makeMat('mat_trailer_tail', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.40,
        nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const fx = rHex(applied.accentColor, p.flood);
        if (matByName.mat_trailer_body) matByName.mat_trailer_body.color.set(p.body);
        if (matByName.mat_trailer_frame) matByName.mat_trailer_frame.color.set(p.frame);
        if (matByName.mat_trailer_rim) matByName.mat_trailer_rim.color.set(p.rim);
        if (matByName.mat_trailer_caliper) matByName.mat_trailer_caliper.color.set(p.caliper);
        if (matByName.mat_flood_led) {
            matByName.mat_flood_led.color.set(fx);
            setDayEmissive(matByName.mat_flood_led, fx, 0.28);
            setNightEmissive(matByName.mat_flood_led, fx, 1.65);
        }
    });

    // ---- Single-Root Kinematic Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // ---- 1. Steel Trailer Deck & Perimeter Frame ----
    const deckBase = markNamedPart(makeMesh(
        'trailer_chassis_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, L.frameL, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    deckBase.position.set(0, L.deckY - L.frameH * 0.5, L.frameCenterZ);
    chassisPivot.add(deckBase);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.13 * S, L.frameL * 0.96, 0.015 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`frame_side_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matIron);
        rail.position.set(sgn * (L.frameW * 0.44), L.deckY - L.frameH * 0.55, L.frameCenterZ);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const rearBumper = markNamedPart(makeMesh(
        'trailer_rear_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 1.06, 0.16 * S, 0.12 * S, 0.02 * S, 2, 2.5)),
        matFrame
    ));
    rearBumper.position.set(0, L.deckY - 0.02 * S, L.frameCenterZ - L.frameL * 0.5 - 0.04 * S);
    chassisPivot.add(rearBumper);

    // ---- 2. A-Frame Tow Tongue, Hitch Coupler & Front Jockey Wheel ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `tow_tongue_beam_${tag}`,
            [sgn * 0.44 * S, L.deckY - 0.05 * S, L.tongueBaseZ - 0.04 * S],
            [sgn * 0.04 * S, L.deckY - 0.05 * S, L.tongueTipZ - 0.14 * S],
            0.042 * S,
            matFrame,
            { embed: 0.03 * S, parent: chassisPivot }
        );
    }
    const tongueCross = makeMesh('tow_tongue_crossbar', makeRoundedBox(0.46 * S, 0.065 * S, 0.075 * S, 0.014 * S, 1, 2.5), matIron);
    tongueCross.position.set(0, L.deckY - 0.05 * S, L.jockeyZ);
    const hitchHead = markNamedPart(makeMesh('tow_hitch_coupler', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.11 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matSteel));
    hitchHead.position.set(0, L.deckY - 0.045 * S, L.tongueTipZ - 0.04 * S);
    const hitchLatch = makeMesh('tow_hitch_latch', makeRoundedBox(0.055 * S, 0.075 * S, 0.09 * S, 0.012 * S, 1, 2.5), matBrass);
    hitchLatch.position.set(0, L.deckY + 0.028 * S, L.tongueTipZ - 0.05 * S);
    chassisPivot.add(tongueCross, hitchHead, hitchLatch);

    const jockeyPostGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.56 * S], [0.042 * S, 0.58 * S], [0.042 * S, 0.62 * S], [0, 0.62 * S]], 10);
    const jockeyPost = makeMesh('jockey_jack_post', jockeyPostGeo, matSteel);
    jockeyPost.position.set(0, L.rJockey * 1.45, L.jockeyZ);
    jockeyPostGeo.dispose();
    const jockeyCrank = makeMesh('jockey_jack_crank', makeRoundedBox(0.16 * S, 0.026 * S, 0.028 * S, 0.008 * S, 1, 2.5), matBrass);
    jockeyCrank.position.set(0.06 * S, L.rJockey * 1.45 + 0.64 * S, L.jockeyZ);
    const jockeyFork = makeMesh('jockey_wheel_fork', makeRoundedBox(0.08 * S, 0.10 * S, 0.06 * S, 0.012 * S, 1, 2.5), matIron);
    jockeyFork.position.set(0, L.rJockey * 1.25, L.jockeyZ);
    const jockeyWheelGeo = makeLatheProfile([[0, -0.028 * S], [L.rJockey, -0.028 * S], [L.rJockey, 0.028 * S], [0, 0.028 * S]], 12);
    jockeyWheelGeo.rotateZ(Math.PI * 0.5);
    const jockeyWheel = makeMesh('jockey_caster_wheel', jockeyWheelGeo, matTire);
    jockeyWheel.position.set(0, L.rJockey, L.jockeyZ);
    jockeyWheelGeo.dispose();
    chassisPivot.add(jockeyPost, jockeyCrank, jockeyFork, jockeyWheel);

    // ---- 3. Diesel Generator Enclosure, Roof Cap & Louver Bays ----
    const genBody = markNamedPart(makeMesh(
        'generator_enclosure',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyL, 0.045 * S, 2, 2.45)),
        matBody
    ));
    genBody.position.set(0, L.deckY + L.bodyH * 0.5 - 0.015 * S, L.bodyCenterZ);
    chassisPivot.add(genBody);

    const roofCap = markNamedPart(makeMesh(
        'generator_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, 0.085 * S, L.bodyL * 0.96, 0.028 * S, 2, 2.5, 0.92)),
        matFrame
    ));
    roofCap.position.set(0, L.bodyTopY + 0.025 * S, L.bodyCenterZ);
    chassisPivot.add(roofCap);

    const roofRibGeo = makeRoundedBox(0.06 * S, 0.042 * S, L.bodyL * 0.78, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`roof_channel_rib_${sgn > 0 ? 'l' : 'r'}`, roofRibGeo, matIron);
        rib.position.set(sgn * (L.bodyW * 0.30), L.bodyTopY + 0.072 * S, L.bodyCenterZ);
        chassisPivot.add(rib);
    }
    roofRibGeo.dispose();

    const liftBailGeo = new THREE.TorusGeometry(0.085 * S, 0.018 * S, 8, 14, Math.PI);
    const liftBail = makeMesh('roof_lifting_bail', liftBailGeo, matSteel);
    liftBail.position.set(0, L.bodyTopY + 0.062 * S, L.bodyCenterZ + 0.14 * S);
    liftBailGeo.dispose();
    chassisPivot.add(liftBail);

    const frontGrille = makeMesh(
        'generator_front_grille',
        makeRecessedPanel(0.76 * S, 0.44 * S, 0.08 * S, 0.032 * S, 0.042 * S, 0.008 * S),
        matFrame
    );
    frontGrille.position.set(0, L.deckY + L.bodyH * 0.52, L.bodyCenterZ + L.bodyL * 0.5 - 0.01 * S);
    chassisPivot.add(frontGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(
            `side_louver_bay_${tag}`,
            makeRecessedPanel(0.08 * S, 0.46 * S, 0.72 * S, 0.028 * S, 0.038 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        louver.position.set(sgn * (L.bodyW * 0.5 - 0.01 * S), L.deckY + L.bodyH * 0.54, L.bodyCenterZ - 0.24 * S);
        chassisPivot.add(louver);

        const handle = makeMesh(`service_latch_${tag}`, makeRoundedBox(0.032 * S, 0.095 * S, 0.045 * S, 0.008 * S, 1, 2.5), matSteel);
        handle.position.set(sgn * (L.bodyW * 0.5 + 0.012 * S), L.deckY + L.bodyH * 0.32, L.bodyCenterZ - 0.24 * S);
        chassisPivot.add(handle);
    }

    // ---- 4. Hero Asymmetry: Left Control Cabinet, Right Exhaust Stack & Roof Beacon ----
    const ctrlBox = markNamedPart(makeMesh(
        'control_panel_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.48 * S, 0.52 * S, 0.02 * S, 2, 2.5)),
        matIron
    ));
    ctrlBox.position.set(L.bodyW * 0.5 + 0.032 * S, L.deckY + L.bodyH * 0.54, L.bodyCenterZ + 0.46 * S);
    chassisPivot.add(ctrlBox);

    const eStopBase = makeMesh('estop_button_base', makeRoundedBox(0.038 * S, 0.065 * S, 0.065 * S, 0.01 * S, 1, 2.5), matBody);
    eStopBase.position.set(L.bodyW * 0.5 + 0.09 * S, L.deckY + L.bodyH * 0.38, L.bodyCenterZ + 0.62 * S);
    const eStopCap = makeMesh('estop_mushroom_cap', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.022 * S], [0, 0.024 * S]], 10), matTailLight, false);
    eStopCap.rotation.z = -Math.PI * 0.5;
    eStopCap.position.set(L.bodyW * 0.5 + 0.105 * S, L.deckY + L.bodyH * 0.38, L.bodyCenterZ + 0.62 * S);
    chassisPivot.add(eStopBase, eStopCap);

    const matCtrlDecal = makeCanvasDecal('mat_ctrl_panel_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A817';
        ctx2d.fillRect(0, 0, w, 48);
        ctx2d.fillStyle = '#141820';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GEN-4000 POWER', w * 0.5, 34, w - 24);
        ctx2d.strokeStyle = '#4A5568';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(20, 66, w - 40, 120);
        ctx2d.fillStyle = '#0D261F';
        ctx2d.fillRect(24, 70, w - 48, 112);
        ctx2d.fillStyle = '#38F2A6';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('240V  60Hz', w * 0.5, 118, w - 64);
        ctx2d.font = '24px monospace';
        ctx2d.fillText('LOAD: 82%  OK', w * 0.5, 160, w - 64);
        for (let i = 0; i < 4; i++) {
            const bx = 42 + i * 76;
            ctx2d.fillStyle = i === 0 ? '#3FB950' : '#FF9E2C';
            ctx2d.beginPath();
            ctx2d.arc(bx + 18, 224, 14, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#2D3748';
            ctx2d.fillRect(bx, 256, 36, 56);
        }
    }, {
        width: 384,
        height: 352,
        transparent: false,
        dayEmissive: '#38F2A6',
        dayEmissiveIntensity: 0.22,
        nightEmissive: '#38F2A6',
        nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('decal_control_panel', ctrlBox, matCtrlDecal, [0.38 * S, 0.36 * S], {
        face: '+x',
        offsetUV: [0, 0.02 * S],
        surfaceOffset: 0.0045 * S,
        parent: chassisPivot
    });

    const exhaustPipeGeo = makeLatheProfile([[0, 0], [L.rExhaust, 0], [L.rExhaust, 0.62 * S], [L.rExhaust * 0.85, 0.64 * S], [0, 0.64 * S]], 10);
    const exhaustPipe = markNamedPart(makeMesh('diesel_exhaust_stack', exhaustPipeGeo, matIron));
    exhaustPipe.position.set(-L.bodyW * 0.36, L.bodyTopY - 0.04 * S, L.bodyCenterZ + 0.52 * S);
    exhaustPipeGeo.dispose();
    const heatShieldGeo = makeLatheProfile([[0, 0], [L.rExhaust * 1.48, 0], [L.rExhaust * 1.48, 0.36 * S], [0, 0.36 * S]], 10);
    const heatShield = makeMesh('exhaust_heat_shield', heatShieldGeo, matSteel);
    heatShield.position.set(-L.bodyW * 0.36, L.bodyTopY + 0.08 * S, L.bodyCenterZ + 0.52 * S);
    heatShieldGeo.dispose();
    const rainCap = makeMesh('exhaust_rain_cap', makeRoundedBox(0.095 * S, 0.02 * S, 0.095 * S, 0.006 * S, 1, 2.5), matIron);
    rainCap.rotation.z = -0.18;
    rainCap.position.set(-L.bodyW * 0.36, L.bodyTopY + 0.61 * S, L.bodyCenterZ + 0.52 * S);
    const fuelCap = makeMesh('diesel_fuel_cap', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.045 * S], [0, 0.045 * S]], 10), matTailLight);
    fuelCap.rotation.z = Math.PI * 0.5;
    fuelCap.position.set(-L.bodyW * 0.5 + 0.006 * S, L.deckY + L.bodyH * 0.72, L.bodyCenterZ + 0.54 * S);
    chassisPivot.add(exhaustPipe, heatShield, rainCap, fuelCap);

    const matLiveryDecal = makeCanvasDecal('mat_trailer_livery', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 68, h);
            ctx2d.lineTo(i * 68 + 34, h);
            ctx2d.lineTo(i * 68 + 62, h - 54);
            ctx2d.lineTo(i * 68 + 28, h - 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('LT-04', 24, 72, w - 48);
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CAUTION: HIGH VOLTAGE', 24, 114, w - 48);
    }, { width: 512, height: 192 });
    mountSurfaceDecal('decal_right_livery', genBody, matLiveryDecal, [0.58 * S, 0.22 * S], {
        face: '-x',
        offsetUV: [0.46 * S, 0.02 * S],
        surfaceOffset: 0.0045 * S,
        parent: chassisPivot
    });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.04 * S], [L.rBeacon * 0.92, 0.055 * S], [0, 0.055 * S]], 10);
    const beaconBase = makeMesh('roof_beacon_base', beaconBaseGeo, matIron);
    beaconBase.position.set(L.bodyW * 0.34, L.bodyTopY + 0.058 * S, L.bodyCenterZ + 0.62 * S);
    beaconBaseGeo.dispose();
    const beaconDome = markNamedPart(makeMesh('roof_warning_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matBeacon, false));
    beaconDome.position.set(L.bodyW * 0.34, L.bodyTopY + 0.145 * S, L.bodyCenterZ + 0.62 * S);
    chassisPivot.add(beaconBase, beaconDome);

    // ---- 5. Rear Taillights, Front Markers & License Plate ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tailBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.11 * S, 0.05 * S, 0.018 * S, 0.024 * S, 0.006 * S), matIron);
        tailBezel.rotation.y = Math.PI;
        tailBezel.position.set(sgn * 0.48 * S, L.deckY - 0.02 * S, L.frameCenterZ - L.frameL * 0.5 - 0.095 * S);
        const tailLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.062 * S, 0.022 * S, 0.008 * S, 1, 2.5), matTailLight, false);
        tailLens.position.set(sgn * 0.48 * S, L.deckY - 0.02 * S, L.frameCenterZ - L.frameL * 0.5 - 0.115 * S);
        const frontMarker = makeMesh(`front_amber_marker_${tag}`, makeRoundedBox(0.06 * S, 0.045 * S, 0.032 * S, 0.008 * S, 1, 2.5), matBeacon, false);
        frontMarker.position.set(sgn * (L.frameW * 0.46), L.deckY - 0.03 * S, L.frameCenterZ + L.frameL * 0.5 + 0.01 * S);
        chassisPivot.add(tailBezel, tailLens, frontMarker);
    }

    // ---- 6. Single Axle, Leaf Springs, Fenders & Wheels ----
    makeStrutBetween('trailer_axle_beam', [-L.trackHalfW, L.rWheel, L.axleZ], [L.trackHalfW, L.rWheel, L.axleZ], 0.046 * S, matIron, { parent: chassisPivot });
    const fenderGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.052 * S, 8, 16, Math.PI);
    fenderGeo.rotateY(Math.PI * 0.5);
    const mudflapGeo = makeRoundedBox(L.tireW * 0.96, 0.18 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    const springGeo = makeRoundedBox(0.065 * S, 0.055 * S, 0.62 * S, 0.012 * S, 1, 2.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fender = makeMesh(`wheel_fender_${side}`, fenderGeo, matFrame);
        fender.position.set(sgn * L.trackHalfW, L.rWheel, L.axleZ);
        const mudflap = makeMesh(`wheel_mudflap_${side}`, mudflapGeo, matTire);
        mudflap.position.set(sgn * L.trackHalfW, L.rWheel - 0.12 * S, L.axleZ - L.rWheel - 0.065 * S);
        const spring = makeMesh(`leaf_spring_${side}`, springGeo, matIron);
        spring.position.set(sgn * (L.frameW * 0.44), L.rWheel + 0.045 * S, L.axleZ);
        chassisPivot.add(fender, mudflap, spring);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.axleZ], {
            role: 'wheel_roll',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, wPivot, {
            scale: S,
            wheelR: L.rWheel,
            tireW: L.tireW,
            side,
            spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }
    fenderGeo.dispose();
    mudflapGeo.dispose();
    springGeo.dispose();

    // ---- 7. Deployable Stabilizer Outriggers (Structure Toggle) ----
    if (hasOutriggers) {
        const legGeo = makeLatheProfile([[0, 0], [0.03 * S, 0], [0.03 * S, L.deckY + 0.06 * S], [0, L.deckY + 0.06 * S]], 8);
        const padGeo = makeRoundedBox(0.18 * S, 0.032 * S, 0.18 * S, 0.008 * S, 1, 2.5);
        const crankGeo = makeRoundedBox(0.12 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5);
        const outriggerSpecs = [
            ['fl', 1, 0.64 * S, 0.98 * S],
            ['fr', -1, 0.64 * S, 0.98 * S],
            ['rl', 1, -0.96 * S, 1.02 * S],
            ['rr', -1, -0.96 * S, 1.02 * S]
        ];
        for (const [tag, sgn, zPos, reachX] of outriggerSpecs) {
            makeStrutBetween(
                `outrigger_arm_${tag}`,
                [sgn * (L.frameW * 0.42), L.deckY - 0.05 * S, zPos],
                [sgn * reachX, L.deckY - 0.05 * S, zPos],
                0.034 * S,
                matIron,
                { embed: 0.025 * S, parent: chassisPivot }
            );
            const leg = makeMesh(`outrigger_jack_${tag}`, legGeo, matSteel);
            leg.position.set(sgn * reachX, 0.02 * S, zPos);
            const pad = makeMesh(`outrigger_pad_${tag}`, padGeo, matFrame);
            pad.position.set(sgn * reachX, 0.016 * S, zPos);
            const crank = makeMesh(`outrigger_crank_${tag}`, crankGeo, matBrass);
            crank.position.set(sgn * (reachX + 0.03 * S), L.deckY + 0.095 * S, zPos);
            chassisPivot.add(leg, pad, crank);
        }
        legGeo.dispose();
        padGeo.dispose();
        crankGeo.dispose();
    }

    // ---- 8. Telescoping Light Mast (360-deg Yaw + Prismatic Slide + Pitchable LED Bar) ----
    const mastPedestal = markNamedPart(makeMesh(
        'mast_base_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.30 * S, 0.022 * S, 2, 2.5)),
        matIron
    ));
    mastPedestal.position.set(0, L.mastBaseY + 0.06 * S, L.mastZ);
    chassisPivot.add(mastPedestal);

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.mastBaseY + 0.12 * S, L.mastZ], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const outerMastGeo = makeLatheProfile([
        [0, 0],
        [L.rMastOuter * 1.35, 0],
        [L.rMastOuter * 1.35, 0.08 * S],
        [L.rMastOuter, 0.10 * S],
        [L.rMastOuter, L.stage1H],
        [L.rMastOuter * 1.24, L.stage1H],
        [L.rMastOuter * 1.24, L.stage1H + 0.06 * S],
        [0, L.stage1H + 0.06 * S]
    ], 12);
    turretPivot.add(markNamedPart(makeMesh('mast_stage1_outer', outerMastGeo, matIron)));
    outerMastGeo.dispose();

    const winchBox = makeMesh('mast_winch_housing', makeRoundedBox(0.18 * S, 0.18 * S, 0.16 * S, 0.018 * S, 1, 2.5), matFrame);
    winchBox.position.set(0, 0.42 * S, -L.rMastOuter - 0.07 * S);
    const winchDrumGeo = makeLatheProfile([[0, -0.055 * S], [0.068 * S, -0.055 * S], [0.068 * S, 0.055 * S], [0, 0.055 * S]], 10);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('mast_winch_drum', winchDrumGeo, matBrass);
    winchDrum.position.set(0, 0.42 * S, -L.rMastOuter - 0.08 * S);
    winchDrumGeo.dispose();
    const winchHandle = makeMesh('mast_winch_crank', makeRoundedBox(0.03 * S, 0.14 * S, 0.03 * S, 0.008 * S, 1, 2.5), matSteel);
    winchHandle.position.set(0.105 * S, 0.47 * S, -L.rMastOuter - 0.08 * S);
    turretPivot.add(winchBox, winchDrum, winchHandle);

    const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', turretPivot, [0, L.stage1H, 0], {
        role: 'boom_extend',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.mastMaxTravel] },
        defaultOpenRatio: mastExtension
    }));
    const teleTravelY = mastExtension * L.mastMaxTravel;
    const mastTeleOffset = makeOffsetGroup(boomTelePivot, 'mast_tele_offset', { pos: [0, teleTravelY, 0] });

    const midStageH = 0.88 * S;
    const innerStageH = 0.84 * S;
    const midTubeGeo = makeLatheProfile([
        [0, -0.78 * S],
        [L.rMastMid, -0.78 * S],
        [L.rMastMid, midStageH],
        [L.rMastMid * 1.24, midStageH],
        [L.rMastMid * 1.24, midStageH + 0.05 * S],
        [0, midStageH + 0.05 * S]
    ], 12);
    mastTeleOffset.add(makeMesh('mast_stage2_mid', midTubeGeo, matSteel));
    midTubeGeo.dispose();

    const innerTubeGeo = makeLatheProfile([
        [0, midStageH - 0.30 * S],
        [L.rMastInner, midStageH - 0.30 * S],
        [L.rMastInner, midStageH + innerStageH],
        [0, midStageH + innerStageH]
    ], 12);
    mastTeleOffset.add(makeMesh('mast_stage3_inner', innerTubeGeo, matSteel));
    innerTubeGeo.dispose();

    const cordPts = [];
    const cordSteps = 12;
    const cordBaseY = -Math.min(0.62 * S, teleTravelY + 0.18 * S);
    const cordTopY = midStageH + innerStageH - 0.12 * S;
    for (let i = 0; i <= cordSteps; i++) {
        const u = i / cordSteps;
        const ang = u * Math.PI * 5.0;
        const rSpiral = L.rMastOuter + 0.032 * S;
        cordPts.push([Math.cos(ang) * rSpiral, cordBaseY + u * (cordTopY - cordBaseY), Math.sin(ang) * rSpiral]);
    }
    const powerCord = makeMesh('mast_coiled_umbilical', makeTaperedTube(cordPts, 0.012 * S, 20, 6), matTire);
    mastTeleOffset.add(powerCord);

    const headTopY = midStageH + innerStageH;
    const yokeBase = makeMesh('lightbar_yoke_collar', makeRoundedBox(0.18 * S, 0.10 * S, 0.14 * S, 0.018 * S, 1, 2.5), matIron);
    yokeBase.position.set(0, headTopY, 0);
    mastTeleOffset.add(yokeBase);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', mastTeleOffset, [0, headTopY + 0.08 * S, 0], {
        role: 'turret_pitch',
        axes: ['x'],
        limitsDeg: { x: [-35, 25] }
    }));

    const barW = lampCount === 4 ? 1.38 * S : 0.78 * S;
    const crossbar = markNamedPart(makeMesh(
        'floodlight_t_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.075 * S, 0.075 * S, 0.016 * S, 2, 2.5)),
        matFrame
    ));
    crossbar.position.set(0, 0.04 * S, 0);
    barrelPitchPivot.add(crossbar);

    const lampXs = lampCount === 4
        ? [-0.56 * S, -0.20 * S, 0.20 * S, 0.56 * S]
        : [-0.26 * S, 0.26 * S];

    const lampHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.20 * S, 0.12 * S, 0.024 * S, 0.045 * S, 0.01 * S));
    const lampBackGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.06 * S, 0.014 * S, 1, 2.5);
    const lampYokeGeo = makeRoundedBox(0.055 * S, 0.11 * S, 0.045 * S, 0.01 * S, 1, 2.5);
    const lampLedGeo = makeRoundedBox(0.215 * S, 0.135 * S, 0.018 * S, 0.006 * S, 1, 2.6);
    const lampLensGeo = makeRoundedBox(0.23 * S, 0.15 * S, 0.012 * S, 0.006 * S, 1, 2.6);

    for (const [idx, lx] of lampXs.entries()) {
        const tag = idx + 1;
        const yoke = makeMesh(`floodlight_yoke_${tag}`, lampYokeGeo, matSteel);
        yoke.position.set(lx, 0.11 * S, 0);
        const housing = makeMesh(`floodlight_housing_${tag}`, lampHousingGeo, matIron);
        housing.position.set(lx, 0.22 * S, 0.02 * S);
        const heatsink = makeMesh(`floodlight_heatsink_${tag}`, lampBackGeo, matFrame);
        heatsink.position.set(lx, 0.22 * S, -0.055 * S);
        const ledCore = makeMesh(`floodlight_led_${tag}`, lampLedGeo, matFloodLed, false);
        ledCore.position.set(lx, 0.22 * S, 0.048 * S);
        const lens = makeMesh(`floodlight_lens_${tag}`, lampLensGeo, matGlass, false);
        lens.position.set(lx, 0.22 * S, 0.072 * S);
        barrelPitchPivot.add(yoke, housing, heatsink, ledCore, lens);
    }
    lampHousingGeo.dispose();
    lampBackGeo.dispose();
    lampYokeGeo.dispose();
    lampLedGeo.dispose();
    lampLensGeo.dispose();

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [L.bodyW * 0.5 + 0.45 * S, 0, L.bodyCenterZ + 0.46 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0.22 * S, 0.10 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('power_port', chassisPivot, [L.bodyW * 0.5 + 0.09 * S, L.deckY + 0.22 * S, L.bodyCenterZ + 0.34 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addCollider({
        name: 'col_trailer_body',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.deckY + L.bodyH * 0.45, L.frameCenterZ],
        halfExtents: [L.trackHalfW + L.tireW * 0.5, (L.deckY + L.bodyH) * 0.52, L.frameL * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_trailer_tongue',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.deckY * 0.55, (L.tongueBaseZ + L.tongueTipZ) * 0.5],
        halfExtents: [0.36 * S, L.deckY * 0.55, (L.tongueTipZ - L.tongueBaseZ) * 0.52],
        layer: 'vehicle'
    });
    addAutoCollider(turretPivot, { name: 'col_mast_tower', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider(barrelPitchPivot, { name: 'col_lightbar_head', type: 'box', parentNode: barrelPitchPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.jockeyZ - L.axleZ).toFixed(4))
        }
    });
}