// Asset: bakery_dough_mixer | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Commercial Spiral Bakery Dough Mixer (16C_precision_machinery · rotary_mechanism)
// Features counter-rotating stainless bowl, helical dough hook, hinged safety cage & control pod.

export const meta = {
    id: 'bakery_dough_mixer',
    name: 'Bakery Dough Mixer',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'interactive_guard'],
    sceneTags: ['bakery', 'dough', 'mixer', 'kitchen', 'factory', 'machinery', 'food_processing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bakery_cream', options: ['bakery_cream', 'retro_red', 'mint_artisan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowlCapacity: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        hasDoughBatch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Artisan Cream Mixer',
            values: { colorway: 'bakery_cream', accentColor: '', bowlCapacity: 1.0, hasSafetyGuard: true, hasDoughBatch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Countertop Mint',
            values: { colorway: 'mint_artisan', accentColor: '', bowlCapacity: 0.85, hasSafetyGuard: false, hasDoughBatch: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 60L Cherry Mixer',
            values: { colorway: 'retro_red', accentColor: '', bowlCapacity: 1.2, hasSafetyGuard: true, hasDoughBatch: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Pre-Dawn Bakery Shift',
            values: { colorway: 'bakery_cream', accentColor: '#FF9E2C', bowlCapacity: 1.05, hasSafetyGuard: true, hasDoughBatch: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Bowl Red Kneader',
            values: { colorway: 'retro_red', accentColor: '#00E5FF', bowlCapacity: 1.1, hasSafetyGuard: false, hasDoughBatch: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['commercial_deck_oven', 'pastry_dough_sheeter', 'bread_proofing_cabinet', 'flour_sifter_hopper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bakery_cream', 'retro_red', 'mint_artisan'], 'bakery_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowlCapacity = clamp(options.bowlCapacity, 0.85, 1.2, 1.0);
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const hasDoughBatch = options.hasDoughBatch !== undefined ? Boolean(options.hasDoughBatch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bowlCapacity, hasSafetyGuard, hasDoughBatch, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        bakery_cream: { body: '#F2E8D5', trim: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', dough: '#F3DFBA' },
        retro_red: { body: '#C93B4B', trim: '#323842', brass: '#D8AE58', glow: '#00E5FF', dough: '#F0D9B0' },
        mint_artisan: { body: '#5CA895', trim: '#363E46', brass: '#D4A24C', glow: '#FF9E2C', dough: '#F5E3C2' }
    };
    const pal = PALETTES[colorway] || PALETTES.bakery_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBowlOuter = 0.285 * bowlCapacity * S;
    const bowlWall = 0.022 * S;
    const rBowlInner = rBowlOuter - bowlWall;
    const bowlH = 0.34 * (0.9 + 0.1 * bowlCapacity) * S;
    const footH = 0.055 * S;
    const baseH = 0.145 * S;
    const baseTopY = footH + baseH - 0.01 * S;
    const turntableH = 0.055 * S;
    const bowlBaseY = baseTopY + turntableH;
    const bowlRimY = bowlBaseY + bowlH;
    const headBotY = bowlRimY + 0.14 * S;
    const headH = 0.25 * S;
    const headTopY = headBotY + headH;
    const colW = 0.40 * S;
    const colD = 0.34 * S;
    const colZ = -0.26 * S;
    const bowlZ = 0.19 * S;
    const baseW = Math.max(0.64 * S, rBowlOuter * 2.08);
    const baseD = 0.94 * S + (bowlCapacity - 1.0) * 0.26 * S;
    const headW = 0.44 * S;
    const headD = 0.84 * S + (bowlCapacity - 1.0) * 0.16 * S;
    const headZ = colZ + headD * 0.5 - colD * 0.5 + 0.02 * S;

    const L = strictLayout({
        S,
        bowlCapacity,
        rBowlOuter,
        bowlWall,
        rBowlInner,
        bowlH,
        bowlFloorThick: 0.032 * S,
        footH,
        rFoot: 0.058 * S,
        baseW,
        baseH,
        baseD,
        baseTopY,
        turntableH,
        bowlBaseY,
        bowlRimY,
        bowlZ,
        colW,
        colD,
        colZ,
        colH: headBotY - baseTopY + 0.08 * S,
        headW,
        headH,
        headD,
        headZ,
        headBotY,
        headTopY,
        headCenterY: headBotY + headH * 0.5,
        hookDrop: headBotY - (bowlBaseY + 0.068 * S),
        rHookTube: 0.021 * S
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matBody = makeMat('mat_mixer_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.10, clearcoat: 0.32, clearcoatRoughness: 0.24, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mixer_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matSteelSpin = makeMat('mat_mixer_steel_spin', 'metal_hardware', {
        color: '#C6D1DC', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_mixer_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_mixer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_mixer_rubber', 'stone_mineral', {
        color: '#252930', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matEmergency = makeMat('mat_mixer_estop', 'secondary_trim', {
        color: '#D6333B', roughness: 0.38, metalness: 0.06
    });
    const matDough = makeMat('mat_mixer_dough', 'organic_skin', {
        color: pal.dough, roughness: 0.72, metalness: 0.0, aoMode: 'warm'
    });
    const matBeacon = makeMat('mat_mixer_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bakery_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mixer_body) matByName.mat_mixer_body.color.set(p.body);
        if (matByName.mat_mixer_trim) matByName.mat_mixer_trim.color.set(p.trim);
        if (matByName.mat_mixer_brass) matByName.mat_mixer_brass.color.set(p.brass);
        if (matByName.mat_mixer_dough) matByName.mat_mixer_dough.color.set(p.dough);
        if (matByName.mat_mixer_beacon) {
            matByName.mat_mixer_beacon.color.set(g);
            setDayEmissive(matByName.mat_mixer_beacon, g, 0.28);
            setNightEmissive(matByName.mat_mixer_beacon, g, 1.55);
        }
    });

    // 1. Rubber Anti-Vibration Leveling Feet (4 corners, seated at y = 0)
    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 0.96, L.footH * 0.45],
        [L.rFoot * 0.72, L.footH * 0.65],
        [L.rFoot * 0.65, L.footH + 0.015 * S],
        [0, L.footH + 0.015 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`mixer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.38), 0, sz * (L.baseD * 0.38) - 0.03 * S);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Heavy Enameled Base Plinth & Cast-Iron Bumper Skirt
    const basePlinth = markNamedPart(makeMesh(
        'mixer_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, smooth)),
        matBody
    ));
    basePlinth.position.set(0, L.footH + L.baseH * 0.5 - 0.01 * S, -0.02 * S);
    animGroup.add(basePlinth);

    const baseTrim = makeMesh(
        'mixer_base_bumper',
        makeRoundedBox(L.baseW + 0.022 * S, 0.042 * S, L.baseD + 0.022 * S, 0.018 * S, 2, 2.5),
        matTrim
    );
    baseTrim.position.set(0, L.footH + 0.028 * S, -0.02 * S);
    animGroup.add(baseTrim);

    // Turntable Drive Pedestal Collar under Bowl
    const turntableGeo = makeLatheProfile([
        [0, -0.015 * S],
        [L.rBowlOuter * 0.86, -0.015 * S],
        [L.rBowlOuter * 0.86, L.turntableH * 0.45],
        [L.rBowlOuter * 0.78, L.turntableH * 0.72],
        [L.rBowlOuter * 0.74, L.turntableH + 0.012 * S],
        [0, L.turntableH + 0.012 * S]
    ], 24);
    const turntableBase = markNamedPart(makeMesh('mixer_turntable_collar', turntableGeo, matTrim));
    turntableBase.position.set(0, L.baseTopY, L.bowlZ);
    animGroup.add(turntableBase);
    turntableGeo.dispose();

    // 3. Rear Vertical Motor Column + Back-3/4 Industrial Detailing
    const column = markNamedPart(makeMesh(
        'mixer_motor_column',
        bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.052 * S, 2, smooth, 0.93)),
        matBody
    ));
    column.position.set(0, L.baseTopY + L.colH * 0.5 - 0.02 * S, L.colZ);
    animGroup.add(column);

    // Rear Ventilation Recess & Cooling Louvers (Back-3/4 visual richness)
    const ventPanel = markNamedPart(makeMesh(
        'mixer_rear_vent_bay',
        makeRecessedPanel(L.colW * 0.72, L.colH * 0.48, 0.055 * S, 0.026 * S, 0.028 * S, 0.008 * S, { face: '-z' }),
        matTrim
    ));
    ventPanel.position.set(0, L.baseTopY + L.colH * 0.42, L.colZ - L.colD * 0.5 - 0.004 * S);
    animGroup.add(ventPanel);

    const louverGeo = makeRoundedBox(L.colW * 0.58, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`mixer_rear_louver_${i + 1}`, louverGeo, matChrome);
        louver.position.set(0, L.baseTopY + L.colH * 0.28 + i * 0.068 * S, L.colZ - L.colD * 0.5 - 0.016 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // Rear Power Conduit Port (port_a) & Left Flour/Water Feed Flange (port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.062 * S, 0.024 * S],
        [0.044 * S, 0.024 * S], [0.044 * S, 0.088 * S], [0, 0.088 * S]
    ], 14);
    const rearPort = makeMesh('mixer_power_conduit_port', flangeGeo, matTrim);
    rearPort.rotation.x = -Math.PI * 0.5;
    rearPort.position.set(0.08 * S, L.baseTopY + 0.11 * S, L.colZ - L.colD * 0.5 + 0.01 * S);
    animGroup.add(rearPort);

    const sidePort = makeMesh('mixer_water_feed_port', flangeGeo, matChrome);
    sidePort.rotation.z = Math.PI * 0.5;
    sidePort.position.set(-L.colW * 0.5 + 0.01 * S, L.baseTopY + L.colH * 0.55, L.colZ);
    animGroup.add(sidePort);
    flangeGeo.dispose();

    // 4. Overhanging Cantilevered Drive Head + Top-Down Gearbox Detail
    const driveHead = markNamedPart(makeMesh(
        'mixer_drive_head',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.062 * S, 2, 2.32)),
        matBody
    ));
    driveHead.position.set(0, L.headCenterY, L.headZ);
    animGroup.add(driveHead);

    // Top Cast-Iron Gearbox Cover Plate (stepped inset to prevent coplanar Z-fighting)
    const topCover = markNamedPart(makeMesh(
        'mixer_gearbox_top_cover',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.74, 0.048 * S, L.headD * 0.74, 0.018 * S, 2, 2.45)),
        matTrim
    ));
    topCover.position.set(0, L.headTopY + 0.016 * S, L.headZ - 0.02 * S);
    animGroup.add(topCover);

    // Top Brass Oil-Cap Dome & 4 Gearbox Bolts (Top-down polish)
    const capGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.026 * S], [0.042 * S, 0.046 * S], [0, 0.052 * S]
    ], 14);
    const oilCap = makeMesh('mixer_top_oil_cap', capGeo, matBrass);
    oilCap.position.set(-0.06 * S, L.headTopY + 0.036 * S, L.headZ - 0.14 * S);
    animGroup.add(oilCap);
    capGeo.dispose();

    const boltGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.034 * S, 0.007 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`mixer_cover_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.headW * 0.28), L.headTopY + 0.042 * S, L.headZ - 0.02 * S + sz * (L.headD * 0.28));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Asymmetric Top Status Pilot Beacon (right-rear crown)
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.046 * S, 0.032 * S], [0.034 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const beaconBase = makeMesh('mixer_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(0.11 * S, L.headTopY + 0.036 * S, L.headZ - 0.20 * S);
    const beaconBulb = markNamedPart(makeMesh('mixer_status_beacon', new THREE.SphereGeometry(0.038 * S, 12, 10), matBeacon, false));
    beaconBulb.position.set(0.11 * S, L.headTopY + 0.095 * S, L.headZ - 0.20 * S);
    animGroup.add(beaconBase, beaconBulb);
    beaconBaseGeo.dispose();

    // 5. Asymmetric Side Control Console (+X side) + E-Stop + Speed Knobs
    const ctrlPodW = 0.15 * S;
    const ctrlPodH = 0.26 * S;
    const ctrlPodD = 0.18 * S;
    const ctrlPodX = L.colW * 0.5 + ctrlPodW * 0.42;
    const ctrlPodY = L.headBotY - 0.08 * S;
    const ctrlPodZ = L.colZ + 0.08 * S;

    const ctrlPod = markNamedPart(makeMesh(
        'mixer_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(ctrlPodW, ctrlPodH, ctrlPodD, 0.022 * S, 2, 2.45)),
        matTrim
    ));
    ctrlPod.position.set(ctrlPodX, ctrlPodY, ctrlPodZ);
    animGroup.add(ctrlPod);

    // E-Stop Yellow/Brass Collar & Red Mushroom Button on top of Control Pod
    const estopCollarGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.024 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]
    ], 14);
    const estopCollar = makeMesh('mixer_estop_collar', estopCollarGeo, matBrass);
    estopCollar.position.set(ctrlPodX, ctrlPodY + ctrlPodH * 0.5 - 0.006 * S, ctrlPodZ);
    estopCollarGeo.dispose();

    const estopBtnGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S],
        [0.042 * S, 0.030 * S], [0.044 * S, 0.048 * S], [0.030 * S, 0.058 * S], [0, 0.060 * S]
    ], 16);
    const estopBtn = markNamedPart(makeMesh('mixer_estop_button', estopBtnGeo, matEmergency));
    estopBtn.position.set(ctrlPodX, ctrlPodY + ctrlPodH * 0.5 + 0.018 * S, ctrlPodZ);
    animGroup.add(estopCollar, estopBtn);
    estopBtnGeo.dispose();

    // Two Tactile Control Knobs + Pilot LED on Front (+Z) of Control Pod
    const dialKnobGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.026 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    dialKnobGeo.rotateX(Math.PI * 0.5);
    for (const [idx, ky] of [ctrlPodY - 0.048 * S, ctrlPodY - 0.095 * S].entries()) {
        const knob = makeMesh(`mixer_speed_knob_${idx + 1}`, dialKnobGeo, matChrome);
        knob.position.set(ctrlPodX - 0.024 * S + idx * 0.048 * S, ky, ctrlPodZ + ctrlPodD * 0.5 - 0.005 * S);
        animGroup.add(knob);
    }
    dialKnobGeo.dispose();

    const pilotLed = makeMesh('mixer_run_pilot_led', new THREE.SphereGeometry(0.015 * S, 10, 8), matBeacon, false);
    pilotLed.position.set(ctrlPodX + 0.035 * S, ctrlPodY + 0.075 * S, ctrlPodZ + ctrlPodD * 0.5 + 0.004 * S);
    animGroup.add(pilotLed);

    // Mechanical Gearshift Lever (-X side of Drive Head, Zeroed Rest Pose + Offset Sink)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.headW * 0.5 + 0.01 * S, L.headCenterY, L.headZ - 0.08 * S], {
        role: 'speed_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const leverBossGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.036 * S], [0, 0.036 * S]], 12);
    leverBossGeo.rotateZ(Math.PI * 0.5);
    leverPivot.add(makeMesh('mixer_lever_boss', leverBossGeo, matTrim));
    leverBossGeo.dispose();

    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-0.28, 0, 0] });
    const leverShaft = makeStrutBetween('mixer_lever_shaft', [-0.02 * S, 0, 0], [-0.09 * S, 0.16 * S, 0], [0.012 * S, 0.010 * S], matChrome, { embed: 0.015 * S, parent: leverOffset });
    const leverBall = makeMesh('mixer_lever_knob', new THREE.SphereGeometry(0.030 * S, 12, 10), matEmergency);
    leverBall.position.set(-0.09 * S, 0.165 * S, 0);
    leverOffset.add(leverBall);
    void leverShaft;

    // 6. Canvas Decals: Front Bakery Crest, Control Timer Display, Rear Spec Plate
    const matBrandDecal = makeCanvasDecal('mat_mixer_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARTISAN MIXER', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('SPIRAL 40L · PRO', w * 0.5, h * 0.70, w - 56);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('mixer_brand_badge', driveHead, matBrandDecal, [L.headW * 0.72, L.headH * 0.44], {
        face: '+z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const matTimerDecal = makeCanvasDecal('mat_mixer_timer_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#4B5563';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('08:30', w * 0.5, h * 0.44, w - 36);
        ctx2d.fillStyle = '#CBD5E1';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('SPD 2 · KNEAD', w * 0.5, h * 0.78, w - 36);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('mixer_timer_screen', ctrlPod, matTimerDecal, [ctrlPodW * 0.76, ctrlPodH * 0.34], {
        face: '+z', offsetUV: [-0.012 * S, 0.055 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matSpecDecal = makeCanvasDecal('mat_mixer_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2E8D5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('240V · 3-PHASE', w * 0.5, h * 0.36, w - 40);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('CAUTION: ROTATING', w * 0.5, h * 0.70, w - 40);
    }, { width: 256, height: 160, roughness: 0.42, metalness: 0.22 });
    mountSurfaceDecal('mixer_rear_spec_plate', column, matSpecDecal, [L.colW * 0.62, 0.11 * S], {
        face: '-z', offsetUV: [0, L.colH * 0.28], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 7. Rotating Stainless Steel Mixing Bowl (bowl_pivot, radial_y AO)
    const bowlPivot = markNamedPart(mountPivotAtLocal('bowl_pivot', animGroup, [0, L.bowlBaseY, L.bowlZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const bowlGeo = makeLatheProfile([
        [0, 0],
        [L.rBowlOuter * 0.76, 0],
        [L.rBowlOuter * 0.92, L.bowlH * 0.14],
        [L.rBowlOuter, L.bowlH * 0.42],
        [L.rBowlOuter, L.bowlH * 0.90],
        [L.rBowlOuter + 0.016 * S, L.bowlH * 0.96],
        [L.rBowlOuter + 0.012 * S, L.bowlH],
        [L.rBowlInner, L.bowlH],
        [L.rBowlInner, L.bowlH * 0.36],
        [L.rBowlInner * 0.84, L.bowlH * 0.12],
        [L.rBowlInner * 0.66, L.bowlFloorThick],
        [0, L.bowlFloorThick]
    ], 28);
    bowlPivot.add(markNamedPart(makeMesh('mixer_stainless_bowl', bowlGeo, matSteelSpin)));
    bowlGeo.dispose();

    // 4 Grip Ribs around lower bowl skirt so bowl rotation reads clearly
    const ribGeo = makeRoundedBox(0.026 * S, 0.068 * S, 0.022 * S, 0.007 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`mixer_bowl_rib_${i + 1}`, ribGeo, matBrass);
        rib.position.set(Math.sin(ang) * (L.rBowlOuter * 0.94), L.bowlH * 0.18, Math.cos(ang) * (L.rBowlOuter * 0.94));
        rib.rotation.y = ang;
        bowlPivot.add(rib);
    }
    ribGeo.dispose();

    // Optional Kneaded Bread Dough Batch inside the Bowl
    if (hasDoughBatch) {
        const rDough = L.rBowlInner * 0.64;
        const doughGeo = makeSmoothBlob(rDough, {
            wSeg: 18, hSeg: 14, amp: 0.12, freq: 2.3,
            scaleX: 1.08, scaleY: 0.62, scaleZ: 0.96, seed: 42
        });
        const doughMesh = markNamedPart(makeMesh('mixer_dough_mass', doughGeo, matDough));
        doughMesh.position.set(0.015 * S, L.bowlFloorThick + rDough * 0.46, 0.01 * S);
        bowlPivot.add(doughMesh);
        doughGeo.dispose();
    }

    // 8. Rotating Helical Spiral Dough Hook (rotor_pivot — mandatory rotary_mechanism joint)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.headBotY, L.bowlZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const chuckGeo = makeLatheProfile([
        [0, 0.025 * S], [0.072 * S, 0.025 * S], [0.072 * S, -0.028 * S],
        [0.052 * S, -0.052 * S], [0.032 * S, -0.068 * S], [0, -0.068 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('mixer_drive_chuck', chuckGeo, matSteelSpin)));
    chuckGeo.dispose();

    // Smooth 3D Helical Spiral Dough Hook Curve
    const hookPts = [];
    const hookSteps = 14;
    const rHelixMax = L.rBowlInner * 0.46;
    for (let i = 0; i <= hookSteps; i++) {
        const t = i / hookSteps;
        const y = -0.045 * S - t * (L.hookDrop - 0.045 * S);
        const env = Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.85);
        const rad = rHelixMax * (0.18 + 0.82 * env);
        const theta = t * Math.PI * 2.55;
        hookPts.push([Math.cos(theta) * rad, y, Math.sin(theta) * rad]);
    }
    const hookGeo = makeTaperedTube(hookPts, [L.rHookTube * 1.15, L.rHookTube, L.rHookTube * 0.82], 24, 10, { capEnds: true });
    rotorPivot.add(markNamedPart(makeMesh('mixer_spiral_hook', hookGeo, matSteelSpin)));
    hookGeo.dispose();

    // Static Vertical Dough Breaker Bar (mounted on head inside bowl perimeter, clear of hook sweep)
    const breakerX = -L.rBowlInner * 0.66;
    const breakerBar = makeStrutBetween(
        'mixer_dough_breaker_bar',
        [breakerX, L.headBotY + 0.02 * S, L.bowlZ - 0.03 * S],
        [breakerX * 0.88, L.bowlBaseY + L.bowlFloorThick + 0.06 * S, L.bowlZ - 0.02 * S],
        [0.015 * S, 0.012 * S],
        matChrome,
        { embed: 0.012 * S, parent: animGroup }
    );
    markNamedPart(breakerBar);

    // 9. Optional Hinged Wire Safety Guard Cage (guard_pivot, opens upward around -X)
    if (hasSafetyGuard) {
        const guardHingeZ = L.bowlZ - L.rBowlOuter * 0.72;
        const guardHingeY = L.bowlRimY + 0.045 * S;
        const guardPivot = markNamedPart(mountPivotAtLocal('guard_pivot', animGroup, [0, guardHingeY, guardHingeZ], {
            role: 'safety_guard_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }
        }));

        const localBowlZ = L.bowlZ - guardHingeZ;
        const rGuard = L.rBowlOuter + 0.024 * S;
        const guardRingGeo = new THREE.TorusGeometry(rGuard, 0.011 * S, 8, 28);
        guardRingGeo.rotateX(Math.PI * 0.5);
        const lowerHoop = markNamedPart(makeMesh('mixer_guard_lower_hoop', guardRingGeo, matChrome));
        lowerHoop.position.set(0, -0.022 * S, localBowlZ);
        guardPivot.add(lowerHoop);
        guardRingGeo.dispose();

        const upperRingGeo = new THREE.TorusGeometry(rGuard * 0.82, 0.010 * S, 8, 24);
        upperRingGeo.rotateX(Math.PI * 0.5);
        const upperHoop = makeMesh('mixer_guard_upper_hoop', upperRingGeo, matChrome);
        upperHoop.position.set(0, 0.068 * S, localBowlZ);
        guardPivot.add(upperHoop);
        upperRingGeo.dispose();

        // 5 Curved Cage Ribs bridging lower & upper hoops
        for (let i = -2; i <= 2; i++) {
            const ang = (i / 2.6) * Math.PI * 0.58;
            const pBot = [Math.sin(ang) * rGuard, -0.022 * S, localBowlZ + Math.cos(ang) * rGuard];
            const pTop = [Math.sin(ang) * rGuard * 0.82, 0.068 * S, localBowlZ + Math.cos(ang) * rGuard * 0.82];
            makeStrutBetween(`mixer_guard_rib_${i + 3}`, pBot, pTop, 0.0085 * S, matChrome, { embed: 0.008 * S, parent: guardPivot });
        }

        // Front Grab Handle & Hinge Bracket
        const handleMesh = makeMesh('mixer_guard_handle', makeRoundedBox(0.14 * S, 0.028 * S, 0.036 * S, 0.010 * S, 1, 2.4), matBrass);
        handleMesh.position.set(0, 0.018 * S, localBowlZ + rGuard + 0.018 * S);
        guardPivot.add(handleMesh);

        const hingeKnuckle = makeMesh('mixer_guard_hinge_knuckle', makeRoundedBox(0.16 * S, 0.038 * S, 0.045 * S, 0.010 * S, 1, 2.5), matTrim);
        hingeKnuckle.position.set(0, 0.012 * S, 0);
        guardPivot.add(hingeKnuckle);
    }

    // 10. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0.08 * S, L.baseTopY + 0.11 * S, L.colZ - L.colD * 0.5 - 0.08 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.colW * 0.5 - 0.08 * S, L.baseTopY + L.colH * 0.55, L.colZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('interior_socket', bowlPivot, [0, L.bowlFloorThick + 0.04 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([basePlinth, column], { name: 'col_mixer_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(driveHead, { name: 'col_mixer_head', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bowlPivot, { name: 'col_mixer_bowl', type: 'capsule', parentNode: bowlPivot, axis: 'y', layer: 'mechanism' });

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