// Asset: military_radar_dish | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Armored concrete plinth + rotary slew-gear yoke + tilting parabolic dish with tripod feed horn & hydraulic elevation piston.

export const meta = {
    id: 'military_radar_dish',
    name: 'Military Radar Dish',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_scanner', 'pipe_ports'],
    sceneTags: ['military', 'radar', 'dish', 'comms', 'tactical', 'machinery', 'scanner', 'surveillance'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_grey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 0.92, min: 0.74, max: 1.12, step: 0.06 },
        hasCommsArray: { type: 'boolean', group: 'structure', default: true },
        hasGeneratorPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Tactical Array',
            values: { colorway: 'olive_drab', accentColor: '', dishRadius: 0.92, hasCommsArray: true, hasGeneratorPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Dish',
            values: { colorway: 'desert_tan', accentColor: '', dishRadius: 0.74, hasCommsArray: false, hasGeneratorPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Arctic Long-Range Array',
            values: { colorway: 'arctic_grey', accentColor: '', dishRadius: 1.12, hasCommsArray: true, hasGeneratorPod: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Scan',
            values: { colorway: 'olive_drab', accentColor: '#00E5FF', dishRadius: 0.98, hasCommsArray: true, hasGeneratorPod: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Desert Relay Unit',
            values: { colorway: 'desert_tan', accentColor: '#FF9E2C', dishRadius: 1.04, hasCommsArray: false, hasGeneratorPod: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_field_generator', 'military_comms_tower', 'armored_command_bunker', 'anti_air_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_grey'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 0.74, 1.12, 0.92);
    const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
    const hasGeneratorPod = options.hasGeneratorPod !== undefined ? Boolean(options.hasGeneratorPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, hasCommsArray, hasGeneratorPod, nightMode, scale: S });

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
        olive_drab: { armor: '#4E5B3C', dish: '#C7CEBD', frame: '#343A42', gear: '#C9A24B', concrete: '#646B73', glow: '#3FB950' },
        desert_tan: { armor: '#B59B70', dish: '#DDD1B8', frame: '#3B3A38', gear: '#D4A24C', concrete: '#7C7468', glow: '#FF9E2C' },
        arctic_grey: { armor: '#7D8894', dish: '#DCE4EC', frame: '#2E3640', gear: '#B8C4D0', concrete: '#6D7682', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.62 * S,
        baseH: 0.20 * S,
        baseD: 1.62 * S,
        pedW: 1.02 * S,
        pedH: 0.78 * S,
        pedD: 0.98 * S,
        pedTopY: 0.98 * S,
        slewH: 0.14 * S,
        slewY: 1.12 * S,
        rSlew: 0.46 * S,
        trunnionLocalY: 0.78 * S,
        yokeHalfW: 0.36 * S,
        rDish: dishRadius * S,
        dishDepth: dishRadius * 0.26 * S,
        focalZ: dishRadius * 0.62 * S,
        rHub: 0.24 * S,
        rFeed: 0.085 * S,
        rDial: 0.105 * S
    });

    const matArmor = makeMat('mat_radar_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.54,
        metalness: 0.14,
        hdrMetalness: 0.24,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matDish = makeMat('mat_radar_dish', 'secondary_trim', {
        color: pal.dish,
        roughness: 0.42,
        metalness: 0.18,
        hdrMetalness: 0.32,
        aoAxis: 'radial_y'
    });
    const matFrame = makeMat('mat_radar_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.50,
        hdrMetalness: 0.82,
        aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_radar_gear', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_radar_chrome', 'metal_hardware', {
        color: '#DCE4EC',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matConcrete = makeMat('mat_radar_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.03,
        microKind: 'stone'
    });
    const matRubber = makeMat('mat_radar_rubber', 'secondary_trim', {
        color: '#23272E',
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_radar_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matScope = makeCanvasDecal('mat_radar_scope', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1714';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.48;
        const r = w * 0.36;
        ctx2d.strokeStyle = glowHex;
        ctx2d.globalAlpha = 0.45;
        ctx2d.lineWidth = 3;
        for (const f of [0.33, 0.66, 1.0]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * f, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(cx - r, cy); ctx2d.lineTo(cx + r, cy);
        ctx2d.moveTo(cx, cy - r); ctx2d.lineTo(cx, cy + r);
        ctx2d.stroke();
        ctx2d.globalAlpha = 0.25;
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, r, -0.95, -0.25);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.globalAlpha = 1.0;
        ctx2d.beginPath();
        ctx2d.arc(cx + r * 0.45, cy - r * 0.38, 6, 0, Math.PI * 2);
        ctx2d.arc(cx - r * 0.28, cy + r * 0.44, 5, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TRACK-07 ACTIVE', w * 0.5, h * 0.93, w * 0.88);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        roughness: 0.16,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matDial = makeCanvasDecal('mat_radar_azimuth_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.strokeStyle = i % 3 === 0 ? glowHex : '#9AA5B1';
            ctx2d.lineWidth = i % 3 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05
    });

    const matStencil = makeCanvasDecal('mat_radar_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        ctx2d.fillRect(w * 0.06, h * 0.10, w * 0.88, h * 0.22);
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RF HAZARD', w * 0.5, h * 0.27, w * 0.80);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('RADAR-07', w * 0.5, h * 0.66, w * 0.86);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('HIGH OUTPUT BEAM', w * 0.5, h * 0.88, w * 0.86);
    }, { width: 256, height: 192, roughness: 0.62 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_armor) matByName.mat_radar_armor.color.set(p.armor);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_radar_frame) matByName.mat_radar_frame.color.set(p.frame);
        if (matByName.mat_radar_gear) matByName.mat_radar_gear.color.set(p.gear);
        if (matByName.mat_radar_concrete) matByName.mat_radar_concrete.color.set(p.concrete);
        if (matByName.mat_radar_beacon) {
            matByName.mat_radar_beacon.color.set(g);
            setDayEmissive(matByName.mat_radar_beacon, g, 0.35);
            setNightEmissive(matByName.mat_radar_beacon, g, 1.65);
        }
        if (matByName.mat_radar_scope) {
            setDayEmissive(matByName.mat_radar_scope, g, 0.30);
            setNightEmissive(matByName.mat_radar_scope, g, 1.35);
        }
    });

    // ---- 1. Static Armored Plinth & Pedestal Cabinet ----
    const basePlinth = markNamedPart(makeMesh(
        'radar_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.45)),
        matConcrete
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const padGeo = makeRoundedBox(0.32 * S, 0.08 * S, 0.32 * S, 0.018 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.024 * S, 0.040 * S], [0, 0.040 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`radar_corner_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.44), 0.04 * S, sz * (L.baseD * 0.44));
            animGroup.add(pad);

            const bolt = makeMesh(`radar_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matGear);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH - 0.006 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const pedestal = markNamedPart(makeMesh(
        'radar_pedestal_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.05 * S, 2, 2.5, 0.92)),
        matArmor
    ));
    pedestal.position.set(0, L.baseH + L.pedH * 0.5 - 0.01 * S, 0);
    animGroup.add(pedestal);

    const scopeFrame = makeMesh(
        'radar_scope_recess',
        makeRecessedPanel(0.42 * S, 0.34 * S, 0.05 * S, 0.035 * S, 0.025 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    );
    scopeFrame.position.set(-0.15 * S, L.baseH + 0.44 * S, L.pedD * 0.5 + 0.012 * S);
    animGroup.add(scopeFrame);
    mountSurfaceDecal('radar_scope_display', scopeFrame, matScope, [0.33 * S, 0.25 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.020 * S,
        surfaceOffset: 0.004 * S,
        parent: animGroup
    });

    const dialGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial, 0.05 * S], [L.rDial * 0.88, 0.062 * S], [0, 0.062 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('radar_azimuth_dial_housing', dialGeo, matGear);
    dialBezel.position.set(0.26 * S, L.baseH + 0.46 * S, L.pedD * 0.5 - 0.01 * S);
    animGroup.add(dialBezel);
    dialGeo.dispose();
    mountSurfaceDecal('radar_azimuth_dial_face', dialBezel, matDial, [L.rDial * 1.56, L.rDial * 1.56], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Rear pedestal cooling louvers for back_34 detail
    const rearLouverGeo = makeRoundedBox(0.68 * S, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`radar_ped_louver_${i + 1}`, rearLouverGeo, matFrame);
        louver.position.set(0, L.baseH + 0.20 * S + i * 0.13 * S, -L.pedD * 0.5 - 0.015 * S);
        animGroup.add(louver);
    }
    rearLouverGeo.dispose();

    // Side pipe flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S], [0.095 * S, 0.035 * S],
        [0.095 * S, 0.12 * S], [0.12 * S, 0.12 * S], [0.12 * S, 0.15 * S], [0, 0.15 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`radar_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.pedW * 0.46), L.baseH + 0.28 * S, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Optional asymmetric auxiliary generator pod (strictly below slewY so 360-deg turret sweep never clips)
    if (hasGeneratorPod) {
        const genBody = markNamedPart(makeMesh(
            'radar_aux_generator',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.54 * S, 0.03 * S, 2, 2.5)),
            matArmor
        ));
        genBody.position.set(L.pedW * 0.5 + 0.15 * S, L.baseH + 0.20 * S, -0.04 * S);
        animGroup.add(genBody);

        const genCap = makeMesh('radar_aux_gen_cap', makeRoundedBox(0.28 * S, 0.05 * S, 0.48 * S, 0.012 * S, 1, 2.5), matFrame);
        genCap.position.set(L.pedW * 0.5 + 0.15 * S, L.baseH + 0.42 * S, -0.04 * S);
        animGroup.add(genCap);

        const conduit = makeStrutBetween(
            'radar_gen_conduit',
            [L.pedW * 0.5 + 0.02 * S, L.baseH + 0.36 * S, 0.16 * S],
            [L.pedW * 0.44, L.baseH + 0.48 * S, 0.16 * S],
            0.032 * S,
            matRubber,
            { embed: 0.02 * S, parent: animGroup }
        );
        conduit.castShadow = true;
    }

    // ---- 2. Rotary Azimuth Turret (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(24, L.rSlew, L.rSlew * 0.88, 0.48), L.slewH, 0.012 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewGear = markNamedPart(makeMesh('radar_slew_gear', slewGearGeo, matGear));
    slewGear.position.set(0, -L.slewH * 0.5, 0);
    turretYaw.add(slewGear);
    slewGearGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.04, 0], [L.rSlew * 1.04, 0.10 * S],
        [L.rSlew * 0.96, 0.14 * S], [0, 0.14 * S]
    ], 18);
    const turntableDeck = markNamedPart(makeMesh('radar_turntable_deck', deckGeo, matFrame));
    turntableDeck.position.set(0, 0.04 * S, 0);
    turretYaw.add(turntableDeck);
    deckGeo.dispose();

    // Twin A-frame trunnion yoke arms
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.trunnionLocalY + 0.08 * S, 0.24 * S, 0.025 * S, 2, 2.5, 0.72));
    const capGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.075 * S, 0.07 * S], [0, 0.07 * S]], 12);
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`radar_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matArmor);
        arm.position.set(sgn * L.yokeHalfW, L.trunnionLocalY * 0.5 + 0.06 * S, 0);
        turretYaw.add(arm);

        const cap = makeMesh(`radar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matGear);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.055 * S), L.trunnionLocalY, 0);
        turretYaw.add(cap);
    }
    yokeArmGeo.dispose();
    capGeo.dispose();

    // Rear transceiver counterweight housing + status beacon + hazard stencil
    const transceiver = markNamedPart(makeMesh(
        'radar_transceiver_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.36 * S, 0.40 * S, 0.035 * S, 2, 2.5)),
        matArmor
    ));
    transceiver.position.set(0, 0.30 * S, -0.34 * S);
    turretYaw.add(transceiver);
    mountSurfaceDecal('radar_hazard_stencil', transceiver, matStencil, [0.36 * S, 0.26 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: turretYaw
    });

    const beaconBase = makeMesh(
        'radar_beacon_collar',
        makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.035 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]], 10),
        matFrame
    );
    beaconBase.position.set(0.20 * S, 0.47 * S, -0.34 * S);
    const beaconDome = makeMesh('radar_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matBeacon, false);
    beaconDome.position.set(0.20 * S, 0.53 * S, -0.34 * S);
    turretYaw.add(beaconBase, beaconDome);

    if (hasCommsArray) {
        const mastBase = makeMesh('radar_whip_base', makeRoundedBox(0.10 * S, 0.14 * S, 0.10 * S, 0.015 * S, 1, 2.5), matFrame);
        mastBase.position.set(-0.22 * S, 0.52 * S, -0.38 * S);
        turretYaw.add(mastBase);
        makeStrutBetween(
            'radar_whip_antenna',
            [-0.22 * S, 0.56 * S, -0.38 * S],
            [-0.22 * S, 1.32 * S, -0.44 * S],
            [0.018 * S, 0.008 * S],
            matChrome,
            { embed: 0.02 * S, parent: turretYaw }
        );
    }

    // ---- 3. Dish Elevation Pivot (barrel_pitch_pivot) & Parabolic Reflector ----
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'turret_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-45, 10] }
    }));

    const dishTiltOffset = makeOffsetGroup(pitchPivot, 'dish_tilt_offset', { rot: [-0.42, 0, 0] });

    // Axle shaft spanning twin yoke arms
    makeStrutBetween(
        'radar_trunnion_axle',
        [-L.yokeHalfW - 0.02 * S, 0, 0],
        [L.yokeHalfW + 0.02 * S, 0, 0],
        0.058 * S,
        matFrame,
        { embed: 0.02 * S, parent: dishTiltOffset }
    );

    // Rear dish mounting cradle & structural hub
    const rearHubGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rHub * 0.90, -0.22 * S], [L.rHub, -0.14 * S],
        [L.rHub * 1.05, 0.02 * S], [0, 0.02 * S]
    ], 14);
    rearHubGeo.rotateX(Math.PI * 0.5);
    const rearHub = markNamedPart(makeMesh('radar_dish_rear_hub', rearHubGeo, matFrame));
    rearHub.position.set(0, 0, -0.02 * S);
    dishTiltOffset.add(rearHub);
    rearHubGeo.dispose();

    // Watertight double-walled parabolic dish reflector (opens toward +Z)
    const dishPairs = [[0, -0.06 * S]];
    const dishSegs = 8;
    for (let i = 1; i <= dishSegs; i++) {
        const u = i / dishSegs;
        const r = L.rDish * u;
        const zOuter = -0.06 * S + L.dishDepth * u * u;
        dishPairs.push([r, zOuter]);
    }
    dishPairs.push([L.rDish * 1.025, L.dishDepth + 0.018 * S]);
    dishPairs.push([L.rDish * 0.995, L.dishDepth + 0.048 * S]);
    for (let i = dishSegs; i >= 1; i--) {
        const u = i / dishSegs;
        const r = L.rDish * 0.955 * u;
        const zInner = 0.025 * S + L.dishDepth * u * u;
        dishPairs.push([r, zInner]);
    }
    dishPairs.push([0, 0.025 * S]);

    const dishGeo = makeLatheProfile(dishPairs, 28);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishReflector = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
    dishReflector.position.set(0, 0, 0.02 * S);
    dishTiltOffset.add(dishReflector);
    dishGeo.dispose();

    // 8 radial rear structural stiffening ribs for crisp back_34 engineering silhouette
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        makeStrutBetween(
            `radar_dish_rib_${i + 1}`,
            [ca * L.rHub * 0.85, sa * L.rHub * 0.85, -0.11 * S],
            [ca * L.rDish * 0.88, sa * L.rDish * 0.88, L.dishDepth * 0.72 - 0.05 * S],
            [0.026 * S, 0.016 * S],
            matArmor,
            { embed: 0.02 * S, parent: dishTiltOffset }
        );
    }

    // 3-legged feed horn tripod struts + multi-stage emitter at focalZ
    for (let i = 0; i < 3; i++) {
        const a = Math.PI * 0.5 + (i / 3) * Math.PI * 2;
        const rAnchor = L.rDish * 0.62;
        const zAnchor = 0.03 * S + L.dishDepth * 0.38;
        makeStrutBetween(
            `radar_feed_strut_${i + 1}`,
            [Math.cos(a) * rAnchor, Math.sin(a) * rAnchor, zAnchor],
            [Math.cos(a) * L.rFeed * 0.62, Math.sin(a) * L.rFeed * 0.62, L.focalZ],
            [0.022 * S, 0.015 * S],
            matFrame,
            { embed: 0.025 * S, parent: dishTiltOffset }
        );
    }

    const feedGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rFeed * 0.95, -0.10 * S], [L.rFeed * 1.15, -0.02 * S],
        [L.rFeed * 0.82, 0.06 * S], [L.rFeed * 0.56, 0.14 * S], [0, 0.14 * S]
    ], 14);
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('radar_feed_horn', feedGeo, matFrame));
    feedHorn.position.set(0, 0, L.focalZ);
    dishTiltOffset.add(feedHorn);
    feedGeo.dispose();

    const emitterRingGeo = new THREE.TorusGeometry(L.rFeed * 0.96, 0.016 * S, 8, 16);
    const emitterRing = makeMesh('radar_emitter_ring', emitterRingGeo, matBeacon, false);
    emitterRing.position.set(0, 0, L.focalZ - 0.03 * S);
    dishTiltOffset.add(emitterRing);
    emitterRingGeo.dispose();

    // Optional IFF secondary dipole array mounted above the upper dish rim
    if (hasCommsArray) {
        const iffY = L.rDish + 0.13 * S;
        const iffZ = L.dishDepth + 0.02 * S;
        const iffBar = markNamedPart(makeMesh(
            'radar_iff_dipole_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.rDish * 1.05, 0.095 * S, 0.08 * S, 0.016 * S, 2, 2.5)),
            matArmor
        ));
        iffBar.position.set(0, iffY, iffZ);
        dishTiltOffset.add(iffBar);

        for (const sx of [-0.30, 0.30]) {
            makeStrutBetween(
                `radar_iff_bracket_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.rDish, L.rDish * 0.90, L.dishDepth - 0.04 * S],
                [sx * L.rDish, iffY - 0.03 * S, iffZ],
                0.022 * S,
                matFrame,
                { embed: 0.025 * S, parent: dishTiltOffset }
            );
        }
        const dipoleGeo = makeRoundedBox(0.035 * S, 0.055 * S, 0.075 * S, 0.008 * S, 1, 2.5);
        for (const frac of [-0.36, -0.12, 0.12, 0.36]) {
            const dip = makeMesh(`radar_iff_element_${frac < 0 ? 'r' : 'l'}_${Math.round(Math.abs(frac) * 100)}`, dipoleGeo, matGear);
            dip.position.set(frac * L.rDish, iffY, iffZ + 0.055 * S);
            dishTiltOffset.add(dip);
        }
        dipoleGeo.dispose();
    }

    // Coupled hydraulic elevation piston bridging turntable deck -> dish rear cradle
    buildTelescopingPiston(
        'radar_elev_piston',
        turretYaw,
        [0, 0.15 * S, -0.20 * S],
        dishTiltOffset,
        [0, -0.22 * S, -0.16 * S],
        [0.040 * S, 0.024 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 0.45 }
    );

    // ---- 4. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.pedW * 0.61, L.baseH + 0.28 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pedW * 0.61, L.baseH + 0.28 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishTiltOffset, [0, 0, L.focalZ + 0.15 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([basePlinth, pedestal], { name: 'col_radar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turntableDeck, transceiver], { name: 'col_radar_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([dishReflector, feedHorn], { name: 'col_radar_dish', type: 'box', parentNode: dishTiltOffset, layer: 'mechanism' });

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