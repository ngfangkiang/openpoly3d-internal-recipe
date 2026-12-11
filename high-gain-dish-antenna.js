// Asset: high_gain_dish_antenna | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Azimuth Yaw + Elevation Pitch + Telescoping Piston)
// Massing: Anchored plinth + stepped pedestal -> 360° slew-ring U-yoke -> parabolic reflector + Cassegrain/prime-focus feed

export const meta = {
    id: 'high_gain_dish_antenna',
    name: 'High Gain Dish Antenna',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'signal_emitter'],
    sceneTags: ['antenna', 'dish', 'radar', 'satellite', 'telemetry', 'space', 'machinery', 'comms'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'deep_space_white', options: ['deep_space_white', 'orbital_navy', 'mars_telemetry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishDiameter: { type: 'number', group: 'proportion', default: 1.56, min: 1.20, max: 1.90, step: 0.04 },
        hasSubReflector: { type: 'boolean', group: 'structure', default: true },
        hasSideTransceiver: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'DSN Deep Space Array',
            values: { colorway: 'deep_space_white', accentColor: '', dishDiameter: 1.56, hasSubReflector: true, hasSideTransceiver: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Dish',
            values: { colorway: 'orbital_navy', accentColor: '', dishDiameter: 1.24, hasSubReflector: false, hasSideTransceiver: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Mars Telemetry Dish',
            values: { colorway: 'mars_telemetry', accentColor: '', dishDiameter: 1.88, hasSubReflector: true, hasSideTransceiver: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Uplink',
            values: { colorway: 'deep_space_white', accentColor: '#00E5FF', dishDiameter: 1.64, hasSubReflector: true, hasSideTransceiver: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Prime-Focus Orbital Scanner',
            values: { colorway: 'orbital_navy', accentColor: '#FF9E2C', dishDiameter: 1.48, hasSubReflector: false, hasSideTransceiver: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_solar_array', 'telemetry_comms_console', 'cryo_coolant_manifold', 'lunar_rover_chassis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        wrapRibbonOnSurface, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['deep_space_white', 'orbital_navy', 'mars_telemetry'], 'deep_space_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishDiameter = clamp(options.dishDiameter, 1.20, 1.90, 1.56);
    const hasSubReflector = options.hasSubReflector !== undefined ? Boolean(options.hasSubReflector) : true;
    const hasSideTransceiver = options.hasSideTransceiver !== undefined ? Boolean(options.hasSideTransceiver) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, dishDiameter, hasSubReflector, hasSideTransceiver, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        deep_space_white: { dish: '#E8EDF2', frame: '#3A4350', gear: '#D4A24C', trim: '#252B34', base: '#2C313A', glow: '#00E5FF', stripe: '#E06D2F' },
        orbital_navy: { dish: '#CBD6E4', frame: '#293B54', gear: '#B8C4D0', trim: '#1B2534', base: '#252B33', glow: '#38BDF8', stripe: '#D4A24C' },
        mars_telemetry: { dish: '#EFE7DC', frame: '#4B3E38', gear: '#D99B43', trim: '#2B2422', base: '#342E2C', glow: '#FF9E2C', stripe: '#C9482E' }
    };
    const pal = PALETTES[colorway] || PALETTES.deep_space_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDish = dishDiameter * 0.5 * S;
    const L = strictLayout({
        S,
        rDish,
        dishDepth: rDish * 0.34,
        dishThick: 0.044 * S,
        baseW: 1.52 * S,
        baseH: 0.16 * S,
        baseD: 1.52 * S,
        slewY: 0.94 * S,
        rSlew: 0.39 * S,
        trunnionLocalY: 0.64 * S,
        yokeHalfW: 0.36 * S,
        rHub: 0.24 * S,
        focalZ: rDish * 0.78,
        previewPitchRad: THREE.MathUtils.degToRad(32),
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_dish_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matFrame = makeMat('mat_dish_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matDish = makeMat('mat_dish_reflector', 'primary_surface', {
        color: pal.dish, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.24, aoAxis: 'uniform'
    });
    const matTrim = makeMat('mat_dish_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.36, hdrMetalness: 0.68
    });
    const matStripe = makeMat('mat_dish_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.44, metalness: 0.12
    });
    const matGear = makeMat('mat_dish_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_dish_chrome', 'metal_hardware', {
        color: '#C8D3DF', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_dish_rubber', 'secondary_trim', {
        color: '#22262D', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_dish_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_dish_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A52';
        ctx2d.lineWidth = 3;
        for (let i = 1; i < 4; i++) {
            ctx2d.beginPath(); ctx2d.moveTo(16, (h / 4) * i); ctx2d.lineTo(w - 16, (h / 4) * i); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let x = 20; x <= w - 20; x += 6) {
            const t = (x - 20) / (w - 40);
            const y = h * 0.54 + Math.sin(t * Math.PI * 5) * h * 0.18 * Math.sin(t * Math.PI);
            if (x === 20) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8F4FF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('DSN-09 LOCK', 22, 42, w - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('32.4 GHZ · +18dB', 22, h - 22, w - 44);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matAzDial = makeCanvasDecal('mat_dish_azimuth_dial', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#161C24';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.strokeStyle = i % 3 === 0 ? glowHex : '#9AA8B8';
            ctx2d.lineWidth = i % 3 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.52, cy - r * 0.42); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_dish_rear_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(16, 16, w - 32, 34);
        ctx2d.fillStyle = '#181D24';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('CAUTION · RF BEAM', 26, 41, w - 52);
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('HGA-09', 26, 102, w - 52);
    }, { width: 256, height: 128 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.deep_space_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dish_reflector) matByName.mat_dish_reflector.color.set(p.dish);
        if (matByName.mat_dish_frame) matByName.mat_dish_frame.color.set(p.frame);
        if (matByName.mat_dish_gear) matByName.mat_dish_gear.color.set(p.gear);
        if (matByName.mat_dish_trim) matByName.mat_dish_trim.color.set(p.trim);
        if (matByName.mat_dish_base) matByName.mat_dish_base.color.set(p.base);
        if (matByName.mat_dish_stripe) matByName.mat_dish_stripe.color.set(p.stripe);
        if (matByName.mat_dish_beacon) {
            matByName.mat_dish_beacon.color.set(g);
            setDayEmissive(matByName.mat_dish_beacon, g, 0.30);
            setNightEmissive(matByName.mat_dish_beacon, g, 1.55);
        }
        if (matByName.mat_dish_telemetry_screen) {
            setDayEmissive(matByName.mat_dish_telemetry_screen, g, 0.28);
            setNightEmissive(matByName.mat_dish_telemetry_screen, g, 1.30);
        }
        if (matByName.mat_dish_azimuth_dial) {
            setDayEmissive(matByName.mat_dish_azimuth_dial, g, 0.22);
            setNightEmissive(matByName.mat_dish_azimuth_dial, g, 1.15);
        }
    });

    // ---- 1. Static Plinth & Stepped Pedestal Base (animGroup) ----
    const baseGroup = markNamedPart(makeMesh(
        'dish_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, L.smooth)),
        matBase
    ));
    baseGroup.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseGroup);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.12 * S, 0.32 * S, 0.022 * S, 2, L.smooth));
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`dish_anchor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * (L.baseW * 0.44), 0.06 * S, sz * (L.baseD * 0.44));
            animGroup.add(foot);
            const bolt = makeMesh(`dish_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matGear);
            bolt.position.set(sx * (L.baseW * 0.44), 0.115 * S, sz * (L.baseD * 0.44));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.48 * S, 0],
        [0.48 * S, 0.07 * S],
        [0.42 * S, 0.11 * S],
        [0.36 * S, 0.38 * S],
        [0.34 * S, 0.64 * S],
        [0.41 * S, 0.72 * S],
        [0.41 * S, 0.80 * S],
        [0, 0.80 * S]
    ], 16));
    const pedestal = markNamedPart(makeMesh('dish_pedestal_column', pedGeo, matFrame));
    pedestal.position.set(0, L.baseH - 0.02 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const ribPts = [[0.30 * S, 0], [0.58 * S, 0], [0.52 * S, 0.10 * S], [0.34 * S, 0.46 * S], [0.30 * S, 0.46 * S]];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.075 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rib = makeMesh(`dish_pedestal_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(0, L.baseH - 0.01 * S, 0);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Front recessed telemetry bay + screen decal
    const consoleBay = markNamedPart(makeMesh(
        'dish_front_telemetry_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.36 * S, 0.34 * S, 0.14 * S, 0.036 * S, 0.030 * S, 0.012 * S, { face: '+z' })),
        matTrim
    ));
    consoleBay.position.set(0, L.baseH + 0.32 * S, 0.37 * S);
    animGroup.add(consoleBay);
    mountSurfaceDecal('dish_telemetry_screen', consoleBay, matScreen, [0.26 * S, 0.24 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.030 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear power junction & radiator fins (back_34 detail)
    const rearBox = makeMesh(
        'dish_rear_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.32 * S, 0.16 * S, 0.024 * S, 2, L.smooth)),
        matTrim
    );
    rearBox.position.set(0, L.baseH + 0.30 * S, -0.37 * S);
    animGroup.add(rearBox);
    const finGeo = makeRoundedBox(0.30 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`dish_rear_radiator_fin_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, L.baseH + 0.19 * S + f * 0.072 * S, -0.46 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Side waveguide pipe flanges (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0.06 * S, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S],
        [0.095 * S, 0.035 * S], [0.095 * S, 0.15 * S], [0.06 * S, 0.15 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`dish_waveguide_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * 0.36 * S, L.baseH + 0.28 * S, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Optional asymmetric side transceiver cabinet (kept strictly below y = 0.58 * S to guarantee zero yaw/pitch sweep clip)
    if (hasSideTransceiver) {
        const cab = markNamedPart(makeMesh(
            'dish_side_transceiver_cabinet',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.34 * S, 0.42 * S, 0.026 * S, 2, L.smooth)),
            matFrame
        ));
        cab.position.set(0.56 * S, L.baseH + 0.16 * S, -0.06 * S);
        animGroup.add(cab);

        const cabCap = makeMesh(
            'dish_side_transceiver_cap',
            makeRoundedBox(0.28 * S, 0.036 * S, 0.40 * S, 0.012 * S, 2, L.smooth),
            matStripe
        );
        cabCap.position.set(0.56 * S, L.baseH + 0.345 * S, -0.06 * S);
        animGroup.add(cabCap);

        const cabBeacon = makeMesh('dish_side_transceiver_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
        cabBeacon.position.set(0.56 * S, L.baseH + 0.39 * S, 0.06 * S);
        animGroup.add(cabBeacon);

        makeStrutBetween('dish_side_conduit_a', [0.43 * S, L.baseH + 0.22 * S, -0.14 * S], [0.33 * S, L.baseH + 0.22 * S, -0.14 * S], 0.032 * S, matRubber, { embed: 0.02 * S, parent: animGroup });
        makeStrutBetween('dish_side_conduit_b', [0.43 * S, L.baseH + 0.12 * S, -0.14 * S], [0.33 * S, L.baseH + 0.12 * S, -0.14 * S], 0.028 * S, matRubber, { embed: 0.02 * S, parent: animGroup });
    }

    // ---- 2. Azimuth Turret Assembly (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.86, 0.48), 0.085 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('dish_slew_ring_gear', slewGearGeo, matGear));
    slewGear.position.set(0, 0.04 * S, 0);
    turretYaw.add(slewGear);
    slewGearGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.06 * S], [0.44 * S, 0.06 * S], [0.44 * S, 0.15 * S],
        [0.40 * S, 0.18 * S], [0, 0.18 * S]
    ], 16));
    const turretDeck = markNamedPart(makeMesh('dish_turret_deck', deckGeo, matTrim));
    turretYaw.add(turretDeck);
    deckGeo.dispose();

    // Twin U-yoke trunnion cheeks
    const yokePts = [
        [-0.22 * S, 0.14 * S], [0.20 * S, 0.14 * S],
        [0.14 * S, L.trunnionLocalY + 0.08 * S], [-0.14 * S, L.trunnionLocalY + 0.08 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.11 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
    const bearingGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.06 * S], [0.095 * S, 0.09 * S], [0, 0.09 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const yoke = markNamedPart(makeMesh(`dish_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matFrame));
        yoke.position.set(sgn * L.yokeHalfW, 0, 0);
        turretYaw.add(yoke);

        const cap = makeMesh(`dish_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, bearingGeo, matGear);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.04 * S), L.trunnionLocalY, 0);
        turretYaw.add(cap);
    }
    yokeGeo.dispose();
    bearingGeo.dispose();

    // Rear turret azimuth drive housing + circular azimuth dial + beacon
    const driveHousing = markNamedPart(makeMesh(
        'dish_azimuth_drive_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.32 * S, 0.028 * S, 2, L.smooth)),
        matFrame
    ));
    driveHousing.position.set(0, 0.28 * S, -0.26 * S);
    turretYaw.add(driveHousing);

    const dialPodGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.05 * S], [0, 0.05 * S]], 14);
    const dialPod = makeMesh('dish_azimuth_dial_pod', dialPodGeo, matGear);
    dialPod.rotation.x = -Math.PI * 0.5;
    dialPod.position.set(-0.14 * S, 0.30 * S, -0.41 * S);
    turretYaw.add(dialPod);
    dialPodGeo.dispose();
    mountSurfaceDecal('dish_azimuth_dial_face', dialPod, matAzDial, [0.165 * S, 0.165 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    const turretBeaconStem = makeMesh('dish_turret_beacon_stem', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.036 * S, 0.08 * S], [0, 0.08 * S]], 10), matTrim);
    turretBeaconStem.position.set(0.20 * S, 0.41 * S, -0.28 * S);
    const turretBeacon = makeMesh('dish_turret_beacon_dome', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false);
    turretBeacon.position.set(0.20 * S, 0.50 * S, -0.28 * S);
    turretYaw.add(turretBeaconStem, turretBeacon);

    // ---- 3. Elevation Cradle & Parabolic Dish (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 10] }
    }));
    const dishPitchOffset = makeOffsetGroup(barrelPitch, 'dish_pitch_offset', { rot: [-L.previewPitchRad, 0, 0] });

    // Trunnion cross-axle bridging U-yoke bearings cleanly
    makeStrutBetween('dish_trunnion_axle', [-L.yokeHalfW, 0, 0], [L.yokeHalfW, 0, 0], 0.068 * S, matChrome, {
        embed: 0.03 * S, parent: dishPitchOffset
    });

    // Coupled hydraulic elevation actuator (look_at_pair across barrel_pitch_pivot)
    buildTelescopingPiston(
        'elev_piston',
        turretYaw, [0, 0.16 * S, 0.28 * S],
        dishPitchOffset, [0, -0.16 * S, 0.20 * S],
        [0.046 * S, 0.028 * S],
        { cylinder: matTrim, chrome: matChrome },
        { embed: 0.02 * S, maxExtensionMeters: 0.26 * S }
    );

    // Central receiver hub & cryogenic rear LNA pod
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.28 * S], [0.19 * S, -0.28 * S], [0.22 * S, -0.22 * S],
        [L.rHub, -0.08 * S], [L.rHub, 0.16 * S], [0, 0.16 * S]
    ], 14));
    const rearHub = markNamedPart(makeMesh('dish_receiver_hub', hubGeo, matFrame));
    rearHub.rotation.x = Math.PI * 0.5;
    dishPitchOffset.add(rearHub);
    hubGeo.dispose();

    const cryoPod = markNamedPart(makeMesh(
        'dish_cryo_lna_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.22 * S, 0.028 * S, 2, L.smooth)),
        matTrim
    ));
    cryoPod.position.set(0, 0.02 * S, -0.32 * S);
    dishPitchOffset.add(cryoPod);
    mountSurfaceDecal('dish_rear_rf_stencil', cryoPod, matStencil, [0.24 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: dishPitchOffset
    });

    const goldBand = makeMesh(
        'dish_cryo_foil_band',
        makeRoundedBox(0.336 * S, 0.06 * S, 0.14 * S, 0.012 * S, 1, 2.5),
        matGear
    );
    goldBand.position.set(0, 0.02 * S, -0.28 * S);
    dishPitchOffset.add(goldBand);

    // Parabolic reflector dish (watertight double-walled lathe profile rotated +90 deg X so concave bowl opens +Z)
    const dishStartZ = 0.10 * S;
    const dishPts = [[0, 0]];
    const dishSteps = 9;
    for (let i = 1; i <= dishSteps; i++) {
        const u = i / dishSteps;
        const rad = u * L.rDish;
        const zOut = u * u * L.dishDepth;
        dishPts.push([rad, zOut]);
    }
    dishPts.push([L.rDish + 0.018 * S, L.dishDepth + 0.022 * S]);
    dishPts.push([L.rDish - 0.016 * S, L.dishDepth + 0.036 * S]);
    for (let i = dishSteps - 1; i >= 1; i--) {
        const u = i / dishSteps;
        const rad = u * (L.rDish - 0.024 * S);
        const zIn = u * u * L.dishDepth + L.dishThick;
        dishPts.push([rad, zIn]);
    }
    dishPts.push([0, L.dishThick]);

    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishPts, 28));
    const dishMesh = markNamedPart(makeMesh('dish_parabolic_reflector', dishGeo, matDish));
    dishMesh.rotation.x = Math.PI * 0.5;
    dishMesh.position.set(0, 0, dishStartZ);
    dishPitchOffset.add(dishMesh);
    dishGeo.dispose();

    // Accent rim ring + 8 radial rear truss ribs
    const rimGeo = new THREE.TorusGeometry(L.rDish + 0.004 * S, 0.024 * S, 8, 28);
    const rimRing = markNamedPart(makeMesh('dish_aperture_rim', rimGeo, matStripe));
    rimRing.position.set(0, 0, dishStartZ + L.dishDepth + 0.024 * S);
    dishPitchOffset.add(rimRing);
    rimGeo.dispose();

    const backRingGeo = new THREE.TorusGeometry(L.rDish * 0.62, 0.022 * S, 8, 20);
    const backRing = makeMesh('dish_backing_truss_ring', backRingGeo, matTrim);
    backRing.position.set(0, 0, dishStartZ + L.dishDepth * 0.34 - 0.03 * S);
    dishPitchOffset.add(backRing);
    backRingGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rInner = L.rHub * 0.85;
        const rOuter = L.rDish * 0.90;
        const zOuter = dishStartZ + 0.81 * L.dishDepth - 0.02 * S;
        makeStrutBetween(
            `dish_rear_rib_${i + 1}`,
            [Math.cos(ang) * rInner, Math.sin(ang) * rInner, dishStartZ - 0.03 * S],
            [Math.cos(ang) * rOuter, Math.sin(ang) * rOuter, zOuter],
            [0.026 * S, 0.018 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 6, parent: dishPitchOffset }
        );
    }

    // ---- 4. Feed Horn & Sub-Reflector / Prime-Focus Assembly ----
    const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S],
        [0.085 * S, 0.09 * S], [0.105 * S, 0.13 * S],
        [0.075 * S, 0.18 * S], [0.095 * S, 0.24 * S], [0, 0.24 * S]
    ], 14));
    const feedHorn = markNamedPart(makeMesh('dish_waveguide_feed_horn', hornGeo, matChrome));
    feedHorn.rotation.x = Math.PI * 0.5;
    feedHorn.position.set(0, 0, dishStartZ + L.dishThick - 0.01 * S);
    dishPitchOffset.add(feedHorn);
    hornGeo.dispose();

    const hornGlowRing = makeMesh('dish_feed_signal_ring', new THREE.TorusGeometry(0.082 * S, 0.015 * S, 8, 16), matGlow, false);
    hornGlowRing.position.set(0, 0, dishStartZ + L.dishThick + 0.23 * S);
    dishPitchOffset.add(hornGlowRing);

    let muzzleZ = dishStartZ + L.focalZ + 0.10 * S;
    if (hasSubReflector) {
        const subZ = dishStartZ + L.focalZ;
        const subGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.04 * S], [0.14 * S, 0.02 * S], [0.16 * S, 0.05 * S],
            [0.12 * S, 0.10 * S], [0.05 * S, 0.13 * S], [0, 0.13 * S]
        ], 16));
        const subMesh = markNamedPart(makeMesh('dish_cassegrain_subreflector', subGeo, matFrame));
        subMesh.rotation.x = Math.PI * 0.5;
        subMesh.position.set(0, 0, subZ);
        dishPitchOffset.add(subMesh);
        subGeo.dispose();

        const subCollar = makeMesh('dish_subreflector_collar', new THREE.TorusGeometry(0.155 * S, 0.016 * S, 8, 16), matGear);
        subCollar.position.set(0, 0, subZ + 0.045 * S);
        dishPitchOffset.add(subCollar);

        const subTipBeacon = makeMesh('dish_subreflector_emitter', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        subTipBeacon.position.set(0, 0, subZ + 0.13 * S);
        dishPitchOffset.add(subTipBeacon);

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const rFoot = L.rDish * 0.68;
            const zFoot = dishStartZ + 0.46 * L.dishDepth + L.dishThick * 0.6;
            makeStrutBetween(
                `dish_quadripod_strut_${i + 1}`,
                [Math.cos(ang) * rFoot, Math.sin(ang) * rFoot, zFoot],
                [Math.cos(ang) * 0.12 * S, Math.sin(ang) * 0.12 * S, subZ + 0.04 * S],
                [0.022 * S, 0.016 * S],
                matTrim,
                { embed: 0.025 * S, radialSeg: 6, parent: dishPitchOffset }
            );
        }
        muzzleZ = subZ + 0.16 * S;
    } else {
        const lnbZ = dishStartZ + L.focalZ * 0.78;
        const lnbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.06 * S], [0.095 * S, -0.06 * S], [0.105 * S, 0.04 * S],
            [0.075 * S, 0.11 * S], [0, 0.11 * S]
        ], 12));
        const lnbPod = markNamedPart(makeMesh('dish_prime_focus_lnb', lnbGeo, matFrame));
        lnbPod.rotation.x = Math.PI * 0.5;
        lnbPod.position.set(0, 0, lnbZ);
        dishPitchOffset.add(lnbPod);
        lnbGeo.dispose();

        const coilGeo = wrapRibbonOnSurface(0.056 * S, 0, 0.14 * S, { turns: 3.5, width: 0.016 * S, thickness: 0.012 * S, profile: 'round' });
        const helixCoil = makeMesh('dish_helical_feed_coil', coilGeo, matGear);
        helixCoil.rotation.x = Math.PI * 0.5;
        helixCoil.position.set(0, 0, lnbZ + 0.08 * S);
        dishPitchOffset.add(helixCoil);
        coilGeo.dispose();

        const lnbBeacon = makeMesh('dish_prime_focus_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
        lnbBeacon.position.set(0, 0, lnbZ + 0.22 * S);
        dishPitchOffset.add(lnbBeacon);

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
            const rFoot = L.rDish * 0.62;
            const zFoot = dishStartZ + 0.38 * L.dishDepth + L.dishThick * 0.6;
            makeStrutBetween(
                `dish_tripod_strut_${i + 1}`,
                [Math.cos(ang) * rFoot, Math.sin(ang) * rFoot, zFoot],
                [Math.cos(ang) * 0.085 * S, Math.sin(ang) * 0.085 * S, lnbZ + 0.02 * S],
                [0.020 * S, 0.015 * S],
                matTrim,
                { embed: 0.025 * S, radialSeg: 6, parent: dishPitchOffset }
            );
        }
        muzzleZ = lnbZ + 0.24 * S;
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.51 * S, L.baseH + 0.28 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.51 * S, L.baseH + 0.28 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishPitchOffset, [0, 0, muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([baseGroup, pedestal], { name: 'col_dish_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, driveHousing], { name: 'col_dish_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([dishMesh, rearHub], { name: 'col_dish_reflector', type: 'box', parentNode: dishPitchOffset, layer: 'mechanism' });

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