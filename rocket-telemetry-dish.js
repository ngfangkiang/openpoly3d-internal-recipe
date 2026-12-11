// Asset: rocket_telemetry_dish | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_telemetry_dish',
    name: 'Rocket Telemetry Dish',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.55,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'radar_tracking', 'telemetry_array', 'pipe_ports'],
    sceneTags: ['rocket', 'telemetry', 'dish', 'radar', 'antenna', 'space', 'aerospace', 'ground_station', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'nasa_ceramic',
            options: ['nasa_ceramic', 'orbital_slate', 'mission_amber']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishDiameter: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        dishElevationDeg: { type: 'number', group: 'proportion', default: 32, min: 15, max: 65, step: 5 },
        hasTelemetryConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Launchpad Telemetry Array',
            values: { colorway: 'nasa_ceramic', accentColor: '', dishDiameter: 1.6, dishElevationDeg: 32, hasTelemetryConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Dish',
            values: { colorway: 'orbital_slate', accentColor: '', dishDiameter: 1.2, dishElevationDeg: 20, hasTelemetryConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space 2m Dish',
            values: { colorway: 'mission_amber', accentColor: '', dishDiameter: 2.0, dishElevationDeg: 50, hasTelemetryConsole: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Downlink Lock',
            values: { colorway: 'nasa_ceramic', accentColor: '#00E5FF', dishDiameter: 1.6, dishElevationDeg: 40, hasTelemetryConsole: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'High-Angle Orbital Tracker',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', dishDiameter: 1.8, dishElevationDeg: 55, hasTelemetryConsole: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_launch_gantry', 'telemetry_mission_console', 'cryo_fuel_manifold', 'orbital_booster_stage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_ceramic', 'orbital_slate', 'mission_amber'], 'nasa_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishDiameter = clamp(options.dishDiameter, 1.2, 2.0, 1.6);
    const dishElevationDeg = clamp(options.dishElevationDeg, 15, 65, 32);
    const hasTelemetryConsole = options.hasTelemetryConsole !== undefined ? Boolean(options.hasTelemetryConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishDiameter, dishElevationDeg, hasTelemetryConsole, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        nasa_ceramic: { dish: '#EEF2F6', frame: '#363D48', trim: '#D95338', metal: '#B8C4D0', copper: '#D4A24C', pad: '#434A54', glow: '#00E5FF' },
        orbital_slate: { dish: '#CBD4DF', frame: '#28303B', trim: '#2F6FD6', metal: '#A8B6C6', copper: '#C79B52', pad: '#373E47', glow: '#3FB950' },
        mission_amber: { dish: '#F2ECE1', frame: '#3A3E45', trim: '#E08A2E', metal: '#BAC4CE', copper: '#D69A3A', pad: '#45484F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDishRaw = dishDiameter * 0.5 * S;
    const L = strictLayout({
        S,
        dishDiameter: dishDiameter * S,
        rDish: rDishRaw,
        dishDepth: rDishRaw * 0.34,
        focalZ: rDishRaw * 0.34 + rDishRaw * 0.62,
        baseW: 1.56 * S,
        baseH: 0.18 * S,
        baseD: 1.56 * S,
        pedestalH: 1.12 * S,
        slewY: 0.18 * S + 1.12 * S,
        rPedestalBot: 0.44 * S,
        rPedestalTop: 0.34 * S,
        rSlew: 0.40 * S,
        rTurntable: 0.38 * S,
        trunnionLift: 0.74 * S,
        yokeHalfW: 0.34 * S,
        consoleX: 0.88 * S,
        consoleZ: 0.32 * S,
        consoleW: 0.44 * S,
        consoleH: 0.66 * S,
        consoleD: 0.36 * S,
        hasTelemetryConsole,
        dishElevationRad: THREE.MathUtils.degToRad(dishElevationDeg)
    });

    const matPad = makeMat('mat_td_concrete_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matDish = makeMat('mat_td_dish_ceramic', 'primary_surface', {
        color: pal.dish, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matFrame = makeMat('mat_td_pedestal_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_td_accent_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.40, metalness: 0.14
    });
    const matMetal = makeMat('mat_td_machined_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_td_copper_feed', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_td_rubber_cable', 'secondary_trim', {
        color: '#232830', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_td_radome_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_td_status_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_td_concrete_pad) matByName.mat_td_concrete_pad.color.set(p.pad);
        if (matByName.mat_td_dish_ceramic) matByName.mat_td_dish_ceramic.color.set(p.dish);
        if (matByName.mat_td_pedestal_frame) matByName.mat_td_pedestal_frame.color.set(p.frame);
        if (matByName.mat_td_accent_trim) matByName.mat_td_accent_trim.color.set(p.trim);
        if (matByName.mat_td_machined_metal) matByName.mat_td_machined_metal.color.set(p.metal);
        if (matByName.mat_td_copper_feed) matByName.mat_td_copper_feed.color.set(p.copper);
        if (matByName.mat_td_status_glow) {
            matByName.mat_td_status_glow.color.set(g);
            setDayEmissive(matByName.mat_td_status_glow, g, 0.35);
            setNightEmissive(matByName.mat_td_status_glow, g, 1.65);
        }
    });

    // --- 1. Concrete Foundation Plinth & Anchor Bolts ---
    const baseSlab = markNamedPart(makeMesh(
        'td_concrete_pad',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5),
        matPad
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const upperPlinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestalBot + 0.14 * S, 0],
        [L.rPedestalBot + 0.14 * S, 0.06 * S],
        [L.rPedestalBot + 0.08 * S, 0.09 * S],
        [0, 0.09 * S]
    ], lodSeg(16, 12));
    const upperPlinth = makeMesh('td_pedestal_plinth', upperPlinthGeo, matFrame);
    upperPlinth.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(upperPlinth);
    upperPlinthGeo.dispose();

    const anchorFootGeo = makeRoundedBox(0.22 * S, 0.055 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`td_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorFootGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.38), L.baseH + 0.02 * S, sz * (L.baseD * 0.38));
            animGroup.add(foot);
            const bolt = makeMesh(`td_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.baseW * 0.38), L.baseH + 0.055 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    anchorFootGeo.dispose();
    boltGeo.dispose();

    // --- 2. Pedestal Column, Gussets, Access Hatch & Conduit Ports ---
    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestalBot, 0],
        [L.rPedestalBot * 0.96, L.pedestalH * 0.20],
        [L.rPedestalTop * 1.04, L.pedestalH * 0.84],
        [L.rSlew * 1.02, L.pedestalH * 0.92],
        [L.rSlew * 1.02, L.pedestalH],
        [0, L.pedestalH]
    ], lodSeg(20, 14));
    const pedestal = markNamedPart(makeMesh('td_pedestal_column', pedGeo, matFrame));
    pedestal.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const trimRingGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestalTop * 1.08, 0],
        [L.rPedestalTop * 1.08, 0.075 * S],
        [0, 0.075 * S]
    ], lodSeg(20, 12));
    const trimRing = makeMesh('td_pedestal_collar_band', trimRingGeo, matTrim);
    trimRing.position.set(0, L.baseH + L.pedestalH * 0.68, 0);
    animGroup.add(trimRing);
    trimRingGeo.dispose();

    const gussetPts = [
        [0, 0],
        [0.24 * S, 0],
        [0.24 * S, 0.07 * S],
        [0.06 * S, 0.44 * S],
        [0, 0.44 * S]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.065 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const gusset = makeMesh(`td_pedestal_gusset_${i + 1}`, gussetGeo, matFrame);
        gusset.position.set(Math.cos(ang) * (L.rPedestalBot - 0.03 * S), L.baseH + 0.04 * S, Math.sin(ang) * (L.rPedestalBot - 0.03 * S));
        gusset.rotation.y = -ang;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    const hatchPanel = markNamedPart(makeMesh(
        'td_access_hatch',
        makeRecessedPanel(0.32 * S, 0.42 * S, 0.08 * S, 0.035 * S, 0.025 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    ));
    hatchPanel.position.set(0, L.baseH + 0.44 * S, L.rPedestalBot - 0.05 * S);
    animGroup.add(hatchPanel);

    const matDialDecal = makeCanvasDecal('mat_td_signal_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151B24';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.75, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF2F6';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RF dBm', w * 0.5, h * 0.78, w * 0.62);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });

    const dialBezelGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0.08 * S, 0.035 * S], [0, 0.035 * S]
    ], lodSeg(16, 12));
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('td_hatch_dial_bezel', dialBezelGeo, matMetal);
    dialBezel.position.set(0, L.baseH + 0.50 * S, L.rPedestalBot - 0.01 * S);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();
    mountSurfaceDecal('td_hatch_signal_dial', dialBezel, matDialDecal, [0.145 * S, 0.145 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.035 * S],
        [0.085 * S, 0.035 * S], [0.085 * S, 0.18 * S],
        [0.105 * S, 0.18 * S], [0.105 * S, 0.21 * S], [0, 0.21 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`td_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestalBot - 0.06 * S), L.baseH + 0.28 * S, -0.06 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Slew ring gear at top of static pedestal
    const slewGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(22, L.rSlew + 0.04 * S, L.rSlew - 0.01 * S, 0.46), 0.065 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewGear = markNamedPart(makeMesh('td_slew_ring_gear', slewGearGeo, matMetal));
    slewGear.position.set(0, L.slewY - 0.02 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    // --- 3. Azimuth Rotary Turret (turret_yaw_pivot) ---
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const turntableGeo = makeLatheProfile([
        [0, 0],
        [L.rTurntable, 0],
        [L.rTurntable, 0.14 * S],
        [L.rTurntable * 0.94, 0.18 * S],
        [0, 0.18 * S]
    ], lodSeg(20, 14));
    const turntable = markNamedPart(makeMesh('td_azimuth_turntable', turntableGeo, matFrame));
    turntable.position.set(0, 0.01 * S, 0);
    turretYawPivot.add(turntable);
    turntableGeo.dispose();

    // Twin U-yoke structural cheeks supporting the elevation trunnions
    const yokePts = [
        [-0.24 * S, 0.12 * S],
        [0.22 * S, 0.12 * S],
        [0.14 * S, L.trunnionLift + 0.12 * S],
        [-0.14 * S, L.trunnionLift + 0.12 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.11 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.05 * S], [0.075 * S, 0.08 * S], [0, 0.08 * S]
    ], lodSeg(14, 10));

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`td_yoke_arm_${side}`, yokeGeo, matFrame));
        cheek.position.set(sgn * L.yokeHalfW, 0, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`td_trunnion_cap_${side}`, trunnionCapGeo, matMetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.045 * S), L.trunnionLift, 0);
        turretYawPivot.add(cap);
    }
    yokeGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear counterweight ballast + cooling fins (Back-3/4 focal polish)
    const cwBlock = markNamedPart(makeMesh(
        'td_counterweight_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.34 * S, 0.30 * S, 0.03 * S, 2, 2.5)),
        matFrame
    ));
    cwBlock.position.set(0, 0.30 * S, -0.34 * S);
    turretYawPivot.add(cwBlock);

    const cwStripe = makeMesh('td_counterweight_trim', makeRoundedBox(0.62 * S, 0.075 * S, 0.04 * S, 0.008 * S, 1, 2.5), matTrim);
    cwStripe.position.set(0, 0.38 * S, -0.485 * S);
    turretYawPivot.add(cwStripe);

    const finGeo = makeRoundedBox(0.52 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`td_cw_cooling_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(0, 0.19 * S + f * 0.055 * S, -0.49 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    // Asymmetric hero accent 1: Aviation warning strobe beacon on left rear shoulder (+X, -Z)
    const beaconStem = makeMesh('td_strobe_mast', makeLatheProfile([
        [0, 0], [0.045 * S, 0], [0.032 * S, 0.22 * S], [0.052 * S, 0.25 * S], [0, 0.25 * S]
    ], 10), matMetal);
    beaconStem.position.set(0.24 * S, 0.45 * S, -0.34 * S);
    const beaconDome = makeMesh('td_strobe_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.24 * S, 0.72 * S, -0.34 * S);
    turretYawPivot.add(beaconStem, beaconDome);

    // Asymmetric hero accent 2: Side LNA transceiver pod on right yoke (-X side)
    const lnaPod = markNamedPart(makeMesh(
        'td_lna_transceiver_pod',
        makeRecessedPanel(0.14 * S, 0.28 * S, 0.26 * S, 0.025 * S, 0.02 * S, 0.008 * S, { upAxis: '-x' }),
        matDish
    ));
    lnaPod.position.set(-(L.yokeHalfW + 0.11 * S), 0.40 * S, -0.04 * S);
    turretYawPivot.add(lnaPod);

    const lnaLed = makeMesh('td_lna_status_led', makeRoundedBox(0.025 * S, 0.05 * S, 0.05 * S, 0.006 * S, 1, 2.5), matGlow, false);
    lnaLed.position.set(-(L.yokeHalfW + 0.17 * S), 0.48 * S, 0.04 * S);
    turretYawPivot.add(lnaLed);

    // --- 4. Elevation Pitch Assembly (barrel_pitch_pivot -> dish_elev_offset) ---
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLift, 0], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-40, 25] }
    }));

    const dishOffset = makeOffsetGroup(barrelPitchPivot, 'dish_elev_offset', {
        rot: [-L.dishElevationRad, 0, 0]
    });

    // Elevation axle crossbar spanning between yoke trunnions
    const axleGeo = makeLatheProfile([
        [0, -L.yokeHalfW - 0.04 * S],
        [0.068 * S, -L.yokeHalfW - 0.04 * S],
        [0.068 * S, L.yokeHalfW + 0.04 * S],
        [0, L.yokeHalfW + 0.04 * S]
    ], lodSeg(14, 10));
    axleGeo.rotateZ(Math.PI * 0.5);
    dishOffset.add(makeMesh('td_elevation_axle', axleGeo, matMetal));
    axleGeo.dispose();

    // Rear dish structural cradle hub
    const dishHub = markNamedPart(makeMesh(
        'td_dish_backing_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.44 * S, 0.24 * S, 0.035 * S, 2, 2.5)),
        matFrame
    ));
    dishHub.position.set(0, 0, -0.02 * S);
    dishOffset.add(dishHub);

    // Coupled hydraulic elevation actuator (look_at_pair across turret_yaw_pivot -> dishOffset)
    buildTelescopingPiston(
        'elev_actuator',
        turretYawPivot, [0, 0.22 * S, 0.22 * S],
        dishOffset, [0, -0.22 * S, 0.02 * S],
        [0.046 * S, 0.026 * S],
        { cylinder: matFrame, rod: matMetal },
        { embed: 0.025 * S, maxStrokeRatio: 1.65 }
    );

    // True watertight parabolic dish reflector (revolved around +Y, rotated +90 deg X so concave opens +Z)
    const dishProfile = [[0, 0.08 * S]];
    const steps = 8;
    for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const r = L.rDish * t;
        const yFront = 0.08 * S + L.dishDepth * t * t;
        dishProfile.push([r, yFront]);
    }
    dishProfile.push([L.rDish + 0.035 * S, 0.08 * S + L.dishDepth + 0.015 * S]);
    dishProfile.push([L.rDish + 0.035 * S, 0.08 * S + L.dishDepth - 0.045 * S]);
    for (let i = steps - 1; i >= 1; i--) {
        const t = i / steps;
        const r = L.rDish * t;
        const yBack = 0.02 * S + L.dishDepth * 0.90 * t * t;
        dishProfile.push([r, yBack]);
    }
    dishProfile.push([0, 0.01 * S]);

    const dishGeo = makeLatheProfile(dishProfile, lodSeg(28, 18));
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('td_parabolic_reflector', dishGeo, matDish));
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    // Accent outer rim band & radial backing ribs (back-3/4 + top-down structural richness)
    const rimRingGeo = new THREE.TorusGeometry(L.rDish + 0.025 * S, 0.024 * S, 8, lodSeg(28, 18));
    const rimRing = makeMesh('td_dish_rim_ring', rimRingGeo, matTrim);
    rimRing.position.set(0, 0, 0.08 * S + L.dishDepth - 0.01 * S);
    dishOffset.add(rimRing);
    rimRingGeo.dispose();

    for (let r = 0; r < 8; r++) {
        const ang = (r / 8) * Math.PI * 2;
        const pInner = [Math.cos(ang) * (0.18 * S), Math.sin(ang) * (0.18 * S), 0.03 * S];
        const pOuter = [Math.cos(ang) * (L.rDish * 0.92), Math.sin(ang) * (L.rDish * 0.92), 0.03 * S + L.dishDepth * 0.80];
        makeStrutBetween(`td_back_rib_${r + 1}`, pInner, pOuter, [0.024 * S, 0.018 * S], matFrame, {
            embed: 0.02 * S, radialSeg: 6, parent: dishOffset
        });
    }

    // Center Cassegrain waveguide cone inside dish bowl
    const waveConeGeo = makeLatheProfile([
        [0, 0.06 * S],
        [0.14 * S, 0.06 * S],
        [0.10 * S, 0.24 * S],
        [0.065 * S, 0.28 * S],
        [0, 0.28 * S]
    ], lodSeg(16, 10));
    waveConeGeo.rotateX(Math.PI * 0.5);
    dishOffset.add(makeMesh('td_central_waveguide', waveConeGeo, matCopper));
    waveConeGeo.dispose();

    // Quadrupod feedhorn support struts + Focal Cassegrain feedhorn
    const focalZ = 0.08 * S + L.focalZ;
    for (let s = 0; s < 4; s++) {
        const ang = (s * Math.PI * 0.5) + Math.PI * 0.25;
        const rMount = L.rDish * 0.72;
        const zMount = 0.08 * S + L.dishDepth * (0.72 * 0.72);
        const pBase = [Math.cos(ang) * rMount, Math.sin(ang) * rMount, zMount];
        const pTip = [Math.cos(ang) * (0.075 * S), Math.sin(ang) * (0.075 * S), focalZ];
        makeStrutBetween(`td_feed_strut_${s + 1}`, pBase, pTip, [0.022 * S, 0.016 * S], matMetal, {
            embed: 0.02 * S, radialSeg: 6, parent: dishOffset
        });
    }

    const feedBodyGeo = makeLatheProfile([
        [0, -0.10 * S],
        [0.08 * S, -0.10 * S],
        [0.115 * S, -0.02 * S],
        [0.115 * S, 0.06 * S],
        [0.085 * S, 0.14 * S],
        [0, 0.14 * S]
    ], lodSeg(16, 12));
    feedBodyGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('td_feedhorn_receiver', feedBodyGeo, matCopper));
    feedHorn.position.set(0, 0, focalZ);
    dishOffset.add(feedHorn);
    feedBodyGeo.dispose();

    const feedGlowRingGeo = new THREE.TorusGeometry(0.116 * S, 0.015 * S, 8, lodSeg(18, 12));
    const feedGlowRing = makeMesh('td_feedhorn_lock_ring', feedGlowRingGeo, matGlow, false);
    feedGlowRing.position.set(0, 0, focalZ + 0.04 * S);
    dishOffset.add(feedGlowRing);
    feedGlowRingGeo.dispose();

    const radomeGeo = new THREE.SphereGeometry(0.082 * S, 12, 8);
    const radome = makeMesh('td_feedhorn_radome', radomeGeo, matGlass, false);
    radome.position.set(0, 0, focalZ + 0.11 * S);
    dishOffset.add(radome);
    radomeGeo.dispose();

    // --- 5. Optional Ground Telemetry Console (strictly below dish sweep envelope) ---
    if (L.hasTelemetryConsole) {
        const wingPad = makeMesh(
            'td_console_pad_wing',
            makeRoundedBox(0.58 * S, L.baseH * 0.92, 0.56 * S, 0.025 * S, 2, 2.5),
            matPad
        );
        wingPad.position.set(L.consoleX, L.baseH * 0.46, L.consoleZ);
        animGroup.add(wingPad);

        const consoleCab = markNamedPart(makeMesh(
            'td_telemetry_console',
            bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.026 * S, 2, 2.5)),
            matFrame
        ));
        consoleCab.position.set(L.consoleX, L.baseH + L.consoleH * 0.5 - 0.02 * S, L.consoleZ);
        animGroup.add(consoleCab);

        const screenBay = makeMesh(
            'td_console_screen_bay',
            makeRecessedPanel(L.consoleW * 0.80, L.consoleH * 0.46, 0.06 * S, 0.024 * S, 0.024 * S, 0.006 * S, { upAxis: '+z' }),
            matMetal
        );
        screenBay.position.set(L.consoleX, L.baseH + L.consoleH * 0.66 - 0.02 * S, L.consoleZ + L.consoleD * 0.5 - 0.02 * S);
        animGroup.add(screenBay);

        const matScreenDecal = makeCanvasDecal('mat_td_console_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1E3A52';
            ctx2d.lineWidth = 2;
            for (let gx = 32; gx < w; gx += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
            }
            for (let gy = 32; gy < h; gy += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
            }
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(28, h * 0.82);
            ctx2d.quadraticCurveTo(w * 0.42, h * 0.25, w * 0.88, h * 0.18);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FF9E2C';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.62, h * 0.32, 10, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#E6F4FF';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('TLM LOCK: 99.4%', 24, 42, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '22px monospace';
            ctx2d.fillText(`EL ${Math.round(dishElevationDeg)} DEG | S-BAND`, 24, h - 22, w - 48);
        }, {
            width: 512, height: 384, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35
        });

        mountSurfaceDecal('td_console_screen_decal', screenBay, matScreenDecal, [L.consoleW * 0.68, L.consoleH * 0.36], {
            face: '+z', insideRecess: true, recessDepth: 0.02 * S, surfaceOffset: 0.005 * S, parent: animGroup
        });

        const sunHood = makeMesh(
            'td_console_sunhood',
            makeRoundedBox(L.consoleW * 0.84, 0.03 * S, 0.10 * S, 0.008 * S, 1, 2.5),
            matTrim
        );
        sunHood.position.set(L.consoleX, L.baseH + L.consoleH * 0.90 - 0.02 * S, L.consoleZ + L.consoleD * 0.5 + 0.03 * S);
        animGroup.add(sunHood);

        const cablePts = [
            [L.consoleX - L.consoleW * 0.44, L.baseH + 0.18 * S, L.consoleZ - 0.04 * S],
            [L.consoleX * 0.64, L.baseH + 0.12 * S, L.consoleZ * 0.65],
            [L.rPedestalBot - 0.04 * S, L.baseH + 0.24 * S, 0.10 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.034 * S, 0.030 * S, 0.034 * S], 12, 8);
        animGroup.add(makeMesh('td_console_conduit_cable', cableGeo, matRubber));
        cableGeo.dispose();
    }

    // --- 6. Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, [-(L.rPedestalBot + 0.14 * S), L.baseH + 0.28 * S, -0.06 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [L.rPedestalBot + 0.14 * S, L.baseH + 0.28 * S, -0.06 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('turret_muzzle', dishOffset, [0, 0, focalZ + 0.18 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });

    addAutoCollider([baseSlab, pedestal], { name: 'col_pedestal_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turntable, cwBlock], { name: 'col_turret_yoke', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([dishMesh, feedHorn], { name: 'col_parabolic_dish', type: 'box', parentNode: dishOffset, layer: 'mechanism' });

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