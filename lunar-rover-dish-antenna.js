// Asset: lunar_rover_dish_antenna | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Azimuth slew-ring + elevation parabolic dish with telescoping hydraulic actuator

export const meta = {
    id: 'lunar_rover_dish_antenna',
    name: 'Lunar Rover Dish Antenna',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'comms_relay'],
    sceneTags: ['lunar', 'rover', 'dish', 'antenna', 'radar', 'space', 'satellite', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_gold', options: ['apollo_gold', 'artemis_white', 'deep_space_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        ribCount: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 2 },
        hasSolarWing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apollo Gold Relay',
            values: { colorway: 'apollo_gold', accentColor: '', dishRadius: 0.56, ribCount: 8, hasSolarWing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Dish',
            values: { colorway: 'artemis_white', accentColor: '', dishRadius: 0.42, ribCount: 4, hasSolarWing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space High-Gain',
            values: { colorway: 'deep_space_slate', accentColor: '', dishRadius: 0.72, ribCount: 12, hasSolarWing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Lunar Night Uplink',
            values: { colorway: 'apollo_gold', accentColor: '#00E5FF', dishRadius: 0.56, ribCount: 10, hasSolarWing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Artemis Clean Array',
            values: { colorway: 'artemis_white', accentColor: '#FF9E2C', dishRadius: 0.62, ribCount: 6, hasSolarWing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['lunar_rover_chassis', 'lunar_solar_power_beacon', 'orbital_telemetry_console', 'space_habitat_airlock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_gold', 'artemis_white', 'deep_space_slate'], 'apollo_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadiusVal = clamp(options.dishRadius, 0.42, 0.72, 0.56);
    const ribCount = clampInt(options.ribCount, 4, 12, 8);
    const hasSolarWing = options.hasSolarWing !== undefined ? Boolean(options.hasSolarWing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius: dishRadiusVal, ribCount, hasSolarWing, nightMode, scale: S });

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
        apollo_gold: {
            chassis: '#E8ECF2',
            foil: '#D4A24C',
            metal: '#9AA7B8',
            dish: '#E2C278',
            base: '#2D333D',
            solar: '#1B3E78',
            glow: '#00E5FF'
        },
        artemis_white: {
            chassis: '#F2F5FA',
            foil: '#C8A055',
            metal: '#7D8B9D',
            dish: '#DCE4EE',
            base: '#343A46',
            solar: '#183668',
            glow: '#FF9E2C'
        },
        deep_space_slate: {
            chassis: '#485260',
            foil: '#D49A3A',
            metal: '#B4C0CE',
            dish: '#9AA6B4',
            base: '#232830',
            solar: '#16305E',
            glow: '#38BDF8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 0.96 * S,
        baseH: 0.14 * S,
        baseD: 0.96 * S,
        pedestalW: 0.62 * S,
        pedestalH: 0.44 * S,
        pedestalD: 0.58 * S,
        slewY: 0.58 * S,
        rSlew: 0.27 * S,
        yokeHalfW: 0.23 * S,
        trunnionLocalY: 0.42 * S,
        rDish: dishRadiusVal * S,
        dishDepth: dishRadiusVal * 0.34 * S,
        rHub: 0.145 * S,
        focalZ: dishRadiusVal * 0.72 * S,
        rFeed: 0.072 * S,
        rBezel: 0.095 * S,
        portY: 0.34 * S,
        pitchRestRad: -0.44
    });

    const matBase = makeMat('mat_rover_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_rover_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
    });
    const matFoil = makeMat('mat_rover_foil', 'secondary_trim', {
        color: pal.foil, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_rover_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotary = makeMat('mat_rover_rotary', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matDish = makeMat('mat_rover_dish', 'metal_hardware', {
        color: pal.dish, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.78, microKind: 'carbon_weave'
    });
    const matSolar = makeMat('mat_rover_solar', 'glass_clear', {
        color: pal.solar, roughness: 0.12, metalness: 0.25, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matBeacon = makeMat('mat_rover_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rover_base) matByName.mat_rover_base.color.set(p.base);
        if (matByName.mat_rover_chassis) matByName.mat_rover_chassis.color.set(p.chassis);
        if (matByName.mat_rover_foil) matByName.mat_rover_foil.color.set(p.foil);
        if (matByName.mat_rover_metal) matByName.mat_rover_metal.color.set(p.metal);
        if (matByName.mat_rover_rotary) matByName.mat_rover_rotary.color.set(p.metal);
        if (matByName.mat_rover_dish) matByName.mat_rover_dish.color.set(p.dish);
        if (matByName.mat_rover_solar) matByName.mat_rover_solar.color.set(p.solar);
        if (matByName.mat_rover_beacon) {
            matByName.mat_rover_beacon.color.set(g);
            setDayEmissive(matByName.mat_rover_beacon, g, 0.30);
            setNightEmissive(matByName.mat_rover_beacon, g, 1.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'rover_deck_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const footGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.025 * S], [0.072 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`rover_anchor_pad_${tag}`, footGeo, matMetal);
            foot.position.set(sx * (L.baseW * 0.40), 0.002 * S, sz * (L.baseD * 0.40));
            animGroup.add(foot);
            const bolt = makeMesh(`rover_plinth_bolt_${tag}`, boltGeo, matFoil);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.012 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const pedestal = markNamedPart(makeMesh(
        'rover_avionics_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.038 * S, 2, 2.4)),
        matChassis
    ));
    pedestal.position.set(0, L.baseH + L.pedestalH * 0.5 - 0.01 * S, 0);
    animGroup.add(pedestal);

    const bayPanel = markNamedPart(makeMesh(
        'rover_telemetry_bay',
        makeRecessedPanel(0.44 * S, 0.24 * S, 0.06 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' }),
        matBase
    ));
    bayPanel.position.set(0, L.baseH + L.pedestalH * 0.50, L.pedestalD * 0.5 + 0.012 * S);
    animGroup.add(bayPanel);

    const matStencil = makeCanvasDecal('mat_rover_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('HGA-04 X-BAND', 32, 86, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('LINK: EARTH-RX', 32, 146, w - 64);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : '#3A4556';
            ctx2d.fillRect(32 + b * 44, 198 - b * 14, 30, 26 + b * 14);
        }
    }, {
        width: 512, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('rover_telemetry_screen', bayPanel, matStencil, [0.36 * S, 0.16 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dialCapGeo = makeLatheProfile([
        [0, 0], [L.rBezel, 0], [L.rBezel, 0.024 * S], [L.rBezel * 0.84, 0.036 * S], [0, 0.036 * S]
    ], 16);
    dialCapGeo.rotateX(Math.PI * 0.5);
    const dialBezel = markNamedPart(makeMesh('rover_azimuth_dial_bezel', dialCapGeo, matMetal));
    dialBezel.position.set(0.18 * S, L.baseH + L.pedestalH * 0.80, L.pedestalD * 0.5 - 0.004 * S);
    animGroup.add(dialBezel);
    dialCapGeo.dispose();

    const matDial = makeCanvasDecal('mat_rover_az_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EE';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        for (let t = 0; t < 8; t++) {
            const ang = (t / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.40, h * 0.5 + Math.sin(ang) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.26);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    const dialDiam = L.rBezel * 1.54;
    mountSurfaceDecal('rover_azimuth_dial_face', dialBezel, matDial, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(0.46 * S, 0.028 * S, 0.068 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rover_radiator_fin_${f + 1}`, finGeo, matBase);
        fin.position.set(0, L.baseH + 0.09 * S + f * 0.088 * S, -L.pedestalD * 0.5 - 0.024 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const foilSkirt = makeMesh(
        'rover_mli_collar',
        makeRoundedBox(L.pedestalW + 0.04 * S, 0.075 * S, L.pedestalD + 0.04 * S, 0.020 * S, 2, 2.3),
        matFoil
    );
    foilSkirt.position.set(0, L.baseH + 0.045 * S, 0);
    animGroup.add(foilSkirt);

    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S],
        [0.082 * S, 0.032 * S], [0.082 * S, 0.145 * S], [0.055 * S, 0.145 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`rover_umbilical_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.pedestalW * 0.5 - 0.015 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'azimuth_turntable', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewCogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(18, L.rSlew, L.rSlew * 0.84, 0.48), 0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewCog = markNamedPart(makeMesh('rover_azimuth_slew_gear', slewCogGeo, matRotary));
    slewCog.position.set(0, 0.025 * S, 0);
    turretYaw.add(slewCog);
    slewCogGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0.05 * S], [L.rSlew * 0.96, 0.05 * S], [L.rSlew * 1.02, 0.085 * S],
        [L.rSlew * 0.96, 0.135 * S], [0, 0.135 * S]
    ], 18);
    const turntableDeck = markNamedPart(makeMesh('rover_turntable_deck', deckGeo, matChassis));
    turretYaw.add(turntableDeck);
    deckGeo.dispose();

    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.trunnionLocalY - 0.06 * S, 0.145 * S, 0.018 * S, 2, 2.4));
    const capGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`rover_gimbal_yoke_${sideTag}`, yokeArmGeo, matMetal));
        arm.position.set(sgn * L.yokeHalfW, 0.09 * S + (L.trunnionLocalY - 0.06 * S) * 0.5, 0);
        turretYaw.add(arm);
        const cap = makeMesh(`rover_trunnion_cap_${sideTag}`, capGeo, matFoil);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.038 * S), L.trunnionLocalY, 0);
        turretYaw.add(cap);
    }
    yokeArmGeo.dispose();
    capGeo.dispose();

    const counterBox = markNamedPart(makeMesh(
        'rover_gimbal_avionics_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.19 * S, 0.024 * S, 2, 2.35)),
        matFoil
    ));
    counterBox.position.set(0, 0.19 * S, -0.20 * S);
    turretYaw.add(counterBox);

    const whipMast = makeStrutBetween('rover_telemetry_whip', [-0.12 * S, 0.25 * S, -0.24 * S], [-0.15 * S, 0.58 * S, -0.28 * S], [0.014 * S, 0.007 * S], matMetal, { embed: 0.02 * S, parent: turretYaw });
    const whipTip = makeMesh('rover_whip_tip', new THREE.SphereGeometry(0.018 * S, 8, 8), matFoil);
    whipTip.position.set(-0.15 * S, 0.58 * S, -0.28 * S);
    turretYaw.add(whipMast, whipTip);

    const beaconBase = makeMesh(
        'rover_beacon_collar',
        makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 0.028 * S], [0.034 * S, 0.044 * S], [0, 0.044 * S]], 10),
        matMetal
    );
    beaconBase.position.set(0.11 * S, 0.275 * S, -0.22 * S);
    const beaconDome = markNamedPart(makeMesh('rover_status_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matBeacon, false));
    beaconDome.position.set(0.11 * S, 0.33 * S, -0.22 * S);
    turretYaw.add(beaconBase, beaconDome);

    if (hasSolarWing) {
        const wingArm = makeStrutBetween(
            'rover_solar_arm',
            [L.yokeHalfW + 0.02 * S, 0.20 * S, -0.06 * S],
            [L.yokeHalfW + 0.22 * S, 0.24 * S, -0.10 * S],
            [0.022 * S, 0.018 * S],
            matMetal,
            { embed: 0.018 * S, parent: turretYaw }
        );
        const wingFrame = markNamedPart(makeMesh(
            'rover_solar_wing_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.034 * S, 0.24 * S, 0.010 * S, 2, 2.5)),
            matChassis
        ));
        wingFrame.position.set(L.yokeHalfW + 0.36 * S, 0.26 * S, -0.10 * S);
        wingFrame.rotation.z = 0.22;
        const wingCell = makeMesh(
            'rover_solar_wing_cells',
            makeRoundedBox(0.31 * S, 0.018 * S, 0.19 * S, 0.004 * S, 1, 2.6),
            matSolar
        );
        wingCell.position.set(L.yokeHalfW + 0.36 * S, 0.276 * S, -0.10 * S);
        wingCell.rotation.z = 0.22;
        const wingHinge = makeMesh(
            'rover_solar_hinge',
            makeRoundedBox(0.055 * S, 0.055 * S, 0.075 * S, 0.012 * S, 1, 2.5),
            matFoil
        );
        wingHinge.position.set(L.yokeHalfW + 0.20 * S, 0.235 * S, -0.10 * S);
        turretYaw.add(wingArm, wingHinge, wingFrame, wingCell);
    }

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'elevation_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 20] }
    }));

    const dishOffset = makeOffsetGroup(barrelPitch, 'dish_pitch_offset', { rot: [L.pitchRestRad, 0, 0] });

    const trunnionAxle = makeStrutBetween(
        'rover_trunnion_shaft',
        [-L.yokeHalfW, 0, 0],
        [L.yokeHalfW, 0, 0],
        0.032 * S,
        matMetal,
        { embed: 0.025 * S, parent: dishOffset }
    );
    dishOffset.add(trunnionAxle);

    const hubGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rHub * 0.90, -0.095 * S], [L.rHub, -0.04 * S],
        [L.rHub, 0.07 * S], [L.rHub * 0.78, 0.105 * S], [0, 0.105 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    const dishHub = markNamedPart(makeMesh('rover_dish_backing_hub', hubGeo, matFoil));
    dishOffset.add(dishHub);
    hubGeo.dispose();

    const dishPts = [];
    const dishSteps = 9;
    const shellThick = 0.024 * S;
    dishPts.push([0, 0.065 * S]);
    for (let i = 1; i <= dishSteps; i++) {
        const u = i / dishSteps;
        const r = u * L.rDish;
        const z = 0.065 * S + u * u * L.dishDepth;
        dishPts.push([r, z]);
    }
    dishPts.push([L.rDish + 0.018 * S, 0.065 * S + L.dishDepth + 0.012 * S]);
    dishPts.push([L.rDish + 0.016 * S, 0.065 * S + L.dishDepth - shellThick * 0.85]);
    for (let i = dishSteps; i >= 1; i--) {
        const u = i / dishSteps;
        const r = u * L.rDish;
        const z = 0.065 * S + u * u * L.dishDepth - shellThick;
        dishPts.push([r, z]);
    }
    dishPts.push([0, 0.065 * S - shellThick]);

    const dishGeo = makeLatheProfile(dishPts, 28);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('rover_parabolic_reflector', bakeConvexEdgeHighlight(dishGeo), matDish));
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    const frontRibGeo = makeRoundedBox(0.022 * S, L.rDish * 0.86, 0.026 * S, 0.005 * S, 1, 2.5);
    const rearRibGeo = makeRoundedBox(0.028 * S, L.rDish * 0.68, 0.042 * S, 0.007 * S, 1, 2.5);
    for (let r = 0; r < ribCount; r++) {
        const ang = (r / ribCount) * Math.PI * 2;
        const rMidF = L.rDish * 0.52;
        const zMidF = 0.065 * S + (0.52 * 0.52) * L.dishDepth + 0.012 * S;
        const ribF = makeMesh(`rover_dish_rib_front_${r + 1}`, frontRibGeo, matMetal);
        ribF.position.set(Math.cos(ang) * rMidF, Math.sin(ang) * rMidF, zMidF);
        ribF.rotation.z = ang - Math.PI * 0.5;
        ribF.rotateX(0.32);
        dishOffset.add(ribF);

        const rMidB = L.rDish * 0.44;
        const zMidB = 0.065 * S + (0.44 * 0.44) * L.dishDepth - shellThick - 0.016 * S;
        const ribB = makeMesh(`rover_dish_rib_rear_${r + 1}`, rearRibGeo, matChassis);
        ribB.position.set(Math.cos(ang) * rMidB, Math.sin(ang) * rMidB, zMidB);
        ribB.rotation.z = ang - Math.PI * 0.5;
        ribB.rotateX(0.30);
        dishOffset.add(ribB);
    }
    frontRibGeo.dispose();
    rearRibGeo.dispose();

    const tabGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.046 * S, 0.008 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
        const tab = makeMesh(`rover_rim_cal_tab_${k + 1}`, tabGeo, matFoil);
        tab.position.set(Math.cos(ang) * (L.rDish + 0.004 * S), Math.sin(ang) * (L.rDish + 0.004 * S), 0.065 * S + L.dishDepth);
        tab.rotation.z = ang;
        dishOffset.add(tab);
    }
    tabGeo.dispose();

    for (let s = 0; s < 3; s++) {
        const ang = (s / 3) * Math.PI * 2 + Math.PI * 0.5;
        const rBase = L.rDish * 0.66;
        const zBase = 0.065 * S + (0.66 * 0.66) * L.dishDepth;
        const strut = makeStrutBetween(
            `rover_feed_strut_${s + 1}`,
            [Math.cos(ang) * rBase, Math.sin(ang) * rBase, zBase],
            [Math.cos(ang) * (L.rFeed * 0.65), Math.sin(ang) * (L.rFeed * 0.65), L.focalZ],
            [0.016 * S, 0.012 * S],
            matMetal,
            { embed: 0.018 * S, parent: dishOffset }
        );
        dishOffset.add(strut);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishOffset, [0, 0, L.focalZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const feedGeo = makeLatheProfile([
        [0, -0.075 * S], [L.rFeed * 0.65, -0.075 * S], [L.rFeed, -0.025 * S],
        [L.rFeed, 0.045 * S], [L.rFeed * 0.72, 0.075 * S], [0, 0.075 * S]
    ], 16);
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('rover_cassegrain_feed_horn', feedGeo, matChassis));
    corePivot.add(feedHorn);
    feedGeo.dispose();

    const feedCollarGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rFeed * 1.12, -0.032 * S], [L.rFeed * 1.12, 0.012 * S], [0, 0.012 * S]
    ], 14);
    feedCollarGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('rover_feed_collar', feedCollarGeo, matFoil));
    feedCollarGeo.dispose();

    const emitterLens = markNamedPart(makeMesh('rover_transceiver_emitter', new THREE.SphereGeometry(L.rFeed * 0.46, 12, 10), matBeacon, false));
    emitterLens.position.set(0, 0, 0.068 * S);
    corePivot.add(emitterLens);

    const pistonLug = makeMesh(
        'rover_piston_lug',
        makeRoundedBox(0.075 * S, 0.075 * S, 0.075 * S, 0.012 * S, 1, 2.5),
        matMetal
    );
    pistonLug.position.set(0, -L.rHub * 0.92, 0.02 * S);
    dishOffset.add(pistonLug);

    animGroup.updateMatrixWorld(true);
    buildTelescopingPiston(
        'elev_piston',
        turretYaw,
        [0, 0.13 * S, 0.18 * S],
        dishOffset,
        [0, -L.rHub * 0.92, 0.02 * S],
        [0.028 * S, 0.017 * S],
        { cylinder: matBase, rod: matMetal },
        { embed: 0.016 * S, maxStrokeRatio: 0.85 }
    );

    addSocket('port_a', animGroup, [-(L.pedestalW * 0.5 + 0.13 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pedestalW * 0.5 + 0.13 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishOffset, [0, 0, L.focalZ + 0.095 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([baseSlab, pedestal], { name: 'col_antenna_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([dishHub, dishMesh, feedHorn], { name: 'col_antenna_dish', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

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