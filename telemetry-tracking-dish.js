// Asset: telemetry_tracking_dish | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Azimuth slew-ring turntable, hydraulic elevation yoke, parabolic reflector & Cassegrain feed.

export const meta = {
    id: 'telemetry_tracking_dish',
    name: 'Telemetry Tracking Dish',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'telemetry_array'],
    sceneTags: ['telemetry', 'radar', 'satellite', 'dish', 'space', 'machinery', 'comms', 'antenna'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'deep_space_white', options: ['deep_space_white', 'orbital_amber', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishDiameter: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.95, step: 0.05 },
        hasCassegrainFeed: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Deep Space Cassegrain Array',
            values: { colorway: 'deep_space_white', accentColor: '', dishDiameter: 1.55, hasCassegrainFeed: true, hasTelemetryRack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Prime-Focus Unit',
            values: { colorway: 'tactical_slate', accentColor: '', dishDiameter: 1.25, hasCassegrainFeed: false, hasTelemetryRack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Orbital Relay Dish',
            values: { colorway: 'orbital_amber', accentColor: '', dishDiameter: 1.95, hasCassegrainFeed: true, hasTelemetryRack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Lock',
            values: { colorway: 'deep_space_white', accentColor: '#00E5FF', dishDiameter: 1.65, hasCassegrainFeed: true, hasTelemetryRack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Orbital Prime-Focus Station',
            values: { colorway: 'orbital_amber', accentColor: '#FF9E2C', dishDiameter: 1.45, hasCassegrainFeed: false, hasTelemetryRack: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_comms_relay', 'cryo_fuel_manifold', 'mission_control_console', 'lunar_rover_chassis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['deep_space_white', 'orbital_amber', 'tactical_slate'], 'deep_space_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishDiameter = clamp(options.dishDiameter, 1.25, 1.95, 1.55);
    const hasCassegrainFeed = options.hasCassegrainFeed !== undefined ? Boolean(options.hasCassegrainFeed) : true;
    const hasTelemetryRack = options.hasTelemetryRack !== undefined ? Boolean(options.hasTelemetryRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishDiameter, hasCassegrainFeed, hasTelemetryRack, nightMode, scale: S });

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
        deep_space_white: { dish: '#E6ECF2', frame: '#3A414A', metal: '#B8C4D0', trim: '#D4A24C', base: '#2C323B', glow: '#00E5FF' },
        orbital_amber: { dish: '#DCE4EC', frame: '#454C56', metal: '#D4A24C', trim: '#E07A2E', base: '#282D35', glow: '#FF9E2C' },
        tactical_slate: { dish: '#8A96A4', frame: '#2E343D', metal: '#B8C4D0', trim: '#525964', base: '#20242C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.deep_space_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDishRaw = dishDiameter * 0.5 * S;
    const dishDepthRaw = Math.max(0.24 * S, rDishRaw * 0.36);
    const L = strictLayout({
        S,
        baseW: 1.62 * S,
        baseH: 0.16 * S,
        baseD: 1.62 * S,
        pedestalH: 0.76 * S,
        slewY: 0.92 * S,
        rPedestalBot: 0.48 * S,
        rPedestalMid: 0.35 * S,
        rTurntable: 0.42 * S,
        trunnionLocalY: 0.64 * S,
        yokeHalfW: 0.44 * S,
        rDish: rDishRaw,
        dishDepth: dishDepthRaw,
        focalZ: dishDepthRaw + 0.36 * S,
        pitchDeg: -35,
        portX: 0.48 * S,
        portY: 0.46 * S,
        rackX: 0.58 * S,
        rackZ: -0.34 * S,
        rackW: 0.36 * S,
        rackH: 0.44 * S,
        rackD: 0.34 * S,
        muzzleZ: hasCassegrainFeed ? dishDepthRaw + 0.46 * S : 0.44 * S
    });

    const matConcrete = makeMat('mat_dish_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04
    });
    const matDish = makeMat('mat_dish_shell', 'primary_surface', {
        color: pal.dish,
        roughness: 0.38,
        metalness: 0.16,
        microKind: 'panel_lines',
        aoAxis: 'radial_y'
    });
    const matFrame = makeMat('mat_dish_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines',
        aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_dish_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_dish_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_dish_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.deep_space_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dish_shell) matByName.mat_dish_shell.color.set(p.dish);
        if (matByName.mat_dish_frame) matByName.mat_dish_frame.color.set(p.frame);
        if (matByName.mat_dish_metal) matByName.mat_dish_metal.color.set(p.metal);
        if (matByName.mat_dish_trim) matByName.mat_dish_trim.color.set(p.trim);
        if (matByName.mat_dish_base) matByName.mat_dish_base.color.set(p.base);
        if (matByName.mat_dish_beacon) {
            matByName.mat_dish_beacon.color.set(g);
            setDayEmissive(matByName.mat_dish_beacon, g, 0.30);
            setNightEmissive(matByName.mat_dish_beacon, g, 1.55);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const baseSlab = markNamedPart(makeMesh('dish_concrete_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, smoothVal), matConcrete));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const boltGeo = makeRoundedBox(0.065 * S, 0.04 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`dish_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestalBot, 0],
        [L.rPedestalBot, 0.09 * S],
        [L.rPedestalMid + 0.04 * S, 0.16 * S],
        [L.rPedestalMid, 0.24 * S],
        [L.rPedestalMid, L.pedestalH - 0.12 * S],
        [L.rTurntable + 0.02 * S, L.pedestalH - 0.05 * S],
        [L.rTurntable + 0.02 * S, L.pedestalH],
        [0, L.pedestalH]
    ], 20);
    const pedestal = markNamedPart(makeMesh('dish_pedestal_column', bakeConvexEdgeHighlight(pedGeo), matFrame));
    pedestal.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(pedestal);

    const gussetGeo = makeRoundedBox(0.08 * S, 0.22 * S, 0.24 * S, 0.015 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const gMesh = makeMesh(`dish_plinth_gusset_${i + 1}`, gussetGeo, matFrame);
        gMesh.position.set(Math.sin(ang) * 0.44 * S, L.baseH + 0.09 * S, Math.cos(ang) * 0.44 * S);
        gMesh.rotation.y = ang;
        animGroup.add(gMesh);
    }
    gussetGeo.dispose();

    const frontPlate = makeMesh('dish_pedestal_faceplate', makeRoundedBox(0.32 * S, 0.22 * S, 0.06 * S, 0.012 * S, 1, 2.4), matFrame);
    frontPlate.position.set(0, L.baseH + 0.34 * S, L.rPedestalMid + 0.005 * S);
    animGroup.add(frontPlate);

    const matIdDecal = makeCanvasDecal('mat_dish_id_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DSN-07 ARRAY', w * 0.5, h * 0.44, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('X-BAND TELEMETRY', w * 0.5, h * 0.76, w - 40);
    }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('dish_id_nameplate', frontPlate, matIdDecal, [0.27 * S, 0.16 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearHatch = makeMesh('dish_rear_access_hatch', makeRecessedPanel(0.30 * S, 0.34 * S, 0.06 * S, 0.03 * S, 0.025 * S, 0.008 * S, { upAxis: '-z' }), matMetal);
    rearHatch.position.set(0, L.baseH + 0.32 * S, -(L.rPedestalMid + 0.01 * S));
    animGroup.add(rearHatch);

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.035 * S],
        [0.095 * S, 0.035 * S],
        [0.095 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`dish_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestalMid - 0.02 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    if (hasTelemetryRack) {
        const rackBox = markNamedPart(makeMesh('dish_telemetry_rack', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW, L.rackH, L.rackD, 0.022 * S, 2, 2.4)), matFrame));
        rackBox.position.set(L.rackX, L.baseH + L.rackH * 0.5 - 0.01 * S, L.rackZ);
        animGroup.add(rackBox);

        const screenBezel = makeMesh('dish_rack_screen_bezel', makeRecessedPanel(0.26 * S, 0.17 * S, 0.03 * S, 0.02 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matMetal);
        screenBezel.position.set(L.rackX, L.baseH + L.rackH * 0.66, L.rackZ + L.rackD * 0.5 + 0.006 * S);
        animGroup.add(screenBezel);

        const matScope = makeCanvasDecal('mat_dish_scope_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1620';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1E3A52';
            ctx2d.lineWidth = 3;
            for (let gx = 48; gx < w; gx += 64) {
                ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
            }
            for (let gy = 48; gy < h; gy += 64) {
                ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
            }
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.beginPath();
            for (let x = 20; x < w - 20; x += 8) {
                const y = h * 0.52 + Math.sin(x * 0.055) * h * 0.24 * Math.cos(x * 0.012);
                if (x === 20) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
            }
            ctx2d.stroke();
            ctx2d.fillStyle = '#E6ECF2';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('LOCK 99.4% // 8.4GHz', 20, 38, w - 40);
        }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
        mountSurfaceDecal('dish_scope_display', screenBezel, matScope, [0.21 * S, 0.125 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const ventGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.03 * S, 0.005 * S, 1, 2.5);
        for (let v = 0; v < 3; v++) {
            const vent = makeMesh(`dish_rack_louver_${v + 1}`, ventGeo, matMetal);
            vent.position.set(L.rackX, L.baseH + 0.08 * S + v * 0.048 * S, L.rackZ + L.rackD * 0.5 + 0.008 * S);
            animGroup.add(vent);
        }
        ventGeo.dispose();

        makeStrutBetween('dish_rack_conduit', [L.rPedestalMid * 0.85, L.baseH + 0.18 * S, -0.18 * S], [L.rackX - L.rackW * 0.42, L.baseH + 0.18 * S, L.rackZ], [0.036 * S, 0.036 * S], matTrim, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });

        const rackLed = makeMesh('dish_rack_status_led', new THREE.SphereGeometry(0.028 * S, 8, 8), matGlow, false);
        rackLed.position.set(L.rackX + L.rackW * 0.32, L.baseH + L.rackH + 0.012 * S, L.rackZ);
        animGroup.add(rackLed);
    }

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rTurntable, -0.02 * S],
        [L.rTurntable, 0.05 * S],
        [L.rTurntable - 0.04 * S, 0.08 * S],
        [L.rTurntable - 0.04 * S, 0.15 * S],
        [0, 0.15 * S]
    ], 22);
    const turntable = markNamedPart(makeMesh('dish_azimuth_turntable', bakeConvexEdgeHighlight(slewRingGeo), matMetal));
    turretYawPivot.add(turntable);

    const ringBoltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.03 * S], [0, 0.03 * S]], 8);
    for (let b = 0; b < 8; b++) {
        const a = (b / 8) * Math.PI * 2;
        const rBolt = makeMesh(`dish_slew_bolt_${b + 1}`, ringBoltGeo, matTrim);
        rBolt.position.set(Math.sin(a) * (L.rTurntable - 0.07 * S), 0.145 * S, Math.cos(a) * (L.rTurntable - 0.07 * S));
        turretYawPivot.add(rBolt);
    }
    ringBoltGeo.dispose();

    const yokeDeck = makeMesh('dish_yoke_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.16, 0.12 * S, 0.34 * S, 0.022 * S, 2, 2.4)), matFrame);
    yokeDeck.position.set(0, 0.18 * S, 0);
    turretYawPivot.add(yokeDeck);

    const armGeo = makeRoundedBox(0.13 * S, L.trunnionLocalY - 0.10 * S, 0.24 * S, 0.022 * S, 2, 2.4, 0.78);
    const trunnionGeo = makeLatheProfile([
        [0, -0.09 * S],
        [0.11 * S, -0.09 * S],
        [0.11 * S, 0.09 * S],
        [0, 0.09 * S]
    ], 14);
    trunnionGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`dish_yoke_arm_${tag}`, bakeConvexEdgeHighlight(armGeo), matDish));
        arm.position.set(sgn * L.yokeHalfW, 0.14 * S + (L.trunnionLocalY - 0.10 * S) * 0.5, 0);
        turretYawPivot.add(arm);

        const trunnion = makeMesh(`dish_trunnion_hub_${tag}`, trunnionGeo, matTrim);
        trunnion.position.set(sgn * L.yokeHalfW, L.trunnionLocalY, 0);
        turretYawPivot.add(trunnion);
    }
    armGeo.dispose();
    trunnionGeo.dispose();

    const gearbox = markNamedPart(makeMesh('dish_azimuth_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.28 * S, 0.025 * S, 2, 2.4)), matFrame));
    gearbox.position.set(0, 0.26 * S, -0.24 * S);
    turretYawPivot.add(gearbox);

    const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.05 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`dish_gearbox_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(0, 0.18 * S + f * 0.068 * S, -0.39 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    const matAzGauge = makeCanvasDecal('mat_dish_az_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    const gaugeHousingGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.036 * S], [0, 0.036 * S]], 16);
    gaugeHousingGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = makeMesh('dish_az_gauge_housing', gaugeHousingGeo, matTrim);
    gaugeHousing.position.set(-0.23 * S, 0.27 * S, -0.24 * S);
    turretYawPivot.add(gaugeHousing);
    gaugeHousingGeo.dispose();
    mountSurfaceDecal('dish_az_gauge_dial', gaugeHousing, matAzGauge, [0.15 * S, 0.15 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot });

    const beaconPost = makeMesh('dish_beacon_post', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.034 * S, 0.08 * S], [0, 0.08 * S]], 10), matFrame);
    beaconPost.position.set(L.yokeHalfW, L.trunnionLocalY + 0.09 * S, 0);
    const beaconDome = makeMesh('dish_nav_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    beaconDome.position.set(L.yokeHalfW, L.trunnionLocalY + 0.18 * S, 0);
    turretYawPivot.add(beaconPost, beaconDome);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'dish_elevation',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-55, 15] }
    }));

    const dishOffset = makeOffsetGroup(barrelPitchPivot, 'dish_elev_offset', { rot: [L.pitchDeg * Math.PI / 180, 0, 0] });

    const axleBar = makeMesh('dish_elevation_axle', makeRoundedBox(L.yokeHalfW * 1.92, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.4), matMetal);
    dishOffset.add(axleBar);

    const dishSegs = 12;
    const dishProfile = [[0, 0.08 * S]];
    for (let i = 1; i <= dishSegs; i++) {
        const t = i / dishSegs;
        dishProfile.push([t * L.rDish, 0.08 * S + t * t * L.dishDepth]);
    }
    dishProfile.push([L.rDish + 0.025 * S, 0.08 * S + L.dishDepth + 0.015 * S]);
    dishProfile.push([L.rDish + 0.025 * S, 0.08 * S + L.dishDepth - 0.035 * S]);
    for (let i = dishSegs - 1; i >= 1; i--) {
        const t = i / dishSegs;
        dishProfile.push([t * L.rDish, 0.02 * S + t * t * (L.dishDepth - 0.02 * S)]);
    }
    dishProfile.push([0, 0.02 * S]);

    const dishGeo = makeLatheProfile(dishProfile, 28);
    dishGeo.rotateX(Math.PI * 0.5);
    const mainDish = markNamedPart(makeMesh('dish_parabolic_reflector', bakeConvexEdgeHighlight(dishGeo), matDish));
    dishOffset.add(mainDish);

    const rimGeo = new THREE.TorusGeometry(L.rDish + 0.015 * S, 0.026 * S, 8, 28);
    const dishRim = markNamedPart(makeMesh('dish_perimeter_rim', rimGeo, matTrim));
    dishRim.position.set(0, 0, 0.08 * S + L.dishDepth);
    dishOffset.add(dishRim);
    rimGeo.dispose();

    const lnaGeo = makeLatheProfile([
        [0, -0.24 * S],
        [0.19 * S, -0.24 * S],
        [0.22 * S, -0.18 * S],
        [0.22 * S, 0.04 * S],
        [0, 0.04 * S]
    ], 16);
    lnaGeo.rotateX(Math.PI * 0.5);
    const lnaHub = markNamedPart(makeMesh('dish_rear_lna_hub', bakeConvexEdgeHighlight(lnaGeo), matFrame));
    dishOffset.add(lnaHub);

    const coolingRingGeo = new THREE.TorusGeometry(0.225 * S, 0.016 * S, 6, 18);
    for (let c = 0; c < 3; c++) {
        const cRing = makeMesh(`dish_lna_cooling_ring_${c + 1}`, coolingRingGeo, matMetal);
        cRing.position.set(0, 0, -0.17 * S + c * 0.065 * S);
        dishOffset.add(cRing);
    }
    coolingRingGeo.dispose();

    for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2;
        const pIn = [Math.cos(ang) * 0.18 * S, Math.sin(ang) * 0.18 * S, -0.06 * S];
        const pOut = [Math.cos(ang) * (L.rDish * 0.86), Math.sin(ang) * (L.rDish * 0.86), 0.03 * S + 0.74 * L.dishDepth];
        makeStrutBetween(`dish_rear_rib_${r + 1}`, pIn, pOut, [0.026 * S, 0.020 * S], matFrame, { embed: 0.025 * S, radialSeg: 8, parent: dishOffset });
    }

    const feedHornGeo = makeLatheProfile([
        [0, 0.04 * S],
        [0.11 * S, 0.04 * S],
        [0.095 * S, 0.18 * S],
        [0.068 * S, 0.30 * S],
        [0.088 * S, 0.35 * S],
        [0, 0.35 * S]
    ], 16);
    feedHornGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('dish_primary_feed_horn', bakeConvexEdgeHighlight(feedHornGeo), matMetal));
    dishOffset.add(feedHorn);

    const feedGlowRingGeo = new THREE.TorusGeometry(0.078 * S, 0.014 * S, 8, 16);
    const feedGlowRing = makeMesh('dish_feed_signal_ring', feedGlowRingGeo, matGlow, false);
    feedGlowRing.position.set(0, 0, 0.345 * S);
    dishOffset.add(feedGlowRing);
    feedGlowRingGeo.dispose();

    if (hasCassegrainFeed) {
        const subGeo = makeLatheProfile([
            [0, -0.06 * S],
            [0.14 * S, -0.04 * S],
            [0.16 * S, 0.02 * S],
            [0.11 * S, 0.07 * S],
            [0, 0.09 * S]
        ], 16);
        subGeo.rotateX(Math.PI * 0.5);
        const subReflector = markNamedPart(makeMesh('dish_cassegrain_subreflector', bakeConvexEdgeHighlight(subGeo), matDish));
        subReflector.position.set(0, 0, L.focalZ);
        dishOffset.add(subReflector);

        const subCollarGeo = new THREE.TorusGeometry(0.155 * S, 0.015 * S, 8, 18);
        const subCollar = makeMesh('dish_subreflector_collar', subCollarGeo, matTrim);
        subCollar.position.set(0, 0, L.focalZ + 0.01 * S);
        dishOffset.add(subCollar);
        subCollarGeo.dispose();

        const tipBeacon = makeMesh('dish_feed_tip_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        tipBeacon.position.set(0, 0, L.focalZ + 0.095 * S);
        dishOffset.add(tipBeacon);

        const strutR = L.rDish * 0.64;
        const strutBaseZ = 0.08 * S + (0.64 * 0.64) * L.dishDepth;
        for (let q = 0; q < 4; q++) {
            const ang = (q * Math.PI * 0.5) + Math.PI * 0.25;
            const pDish = [Math.cos(ang) * strutR, Math.sin(ang) * strutR, strutBaseZ];
            const pSub = [Math.cos(ang) * 0.11 * S, Math.sin(ang) * 0.11 * S, L.focalZ];
            makeStrutBetween(`dish_quadrupod_strut_${q + 1}`, pDish, pSub, [0.022 * S, 0.016 * S], matFrame, { embed: 0.025 * S, radialSeg: 8, parent: dishOffset });
        }
    } else {
        const capGeo = makeLatheProfile([
            [0, 0.34 * S],
            [0.095 * S, 0.34 * S],
            [0.082 * S, 0.42 * S],
            [0, 0.44 * S]
        ], 14);
        capGeo.rotateX(Math.PI * 0.5);
        dishOffset.add(markNamedPart(makeMesh('dish_prime_focus_cap', capGeo, matTrim)));
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2;
            const pFinA = [Math.cos(ang) * 0.26 * S, Math.sin(ang) * 0.26 * S, 0.10 * S];
            const pFinB = [Math.cos(ang) * 0.07 * S, Math.sin(ang) * 0.07 * S, 0.36 * S];
            makeStrutBetween(`dish_prime_fin_${k + 1}`, pFinA, pFinB, [0.018 * S, 0.014 * S], matFrame, { embed: 0.02 * S, radialSeg: 8, parent: dishOffset });
        }
    }

    buildTelescopingPiston(
        'dish_elev_piston',
        turretYawPivot,
        [0, 0.20 * S, 0.24 * S],
        dishOffset,
        [0, -0.22 * S, 0.04 * S],
        [0.042 * S, 0.024 * S],
        { cylinder: matFrame, rod: matMetal },
        { embed: 0.02 * S, maxStrokeRatio: 1.75 }
    );

    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishOffset, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([baseSlab, pedestal], { name: 'col_dish_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turntable, yokeDeck, gearbox], { name: 'col_dish_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([mainDish, lnaHub], { name: 'col_dish_reflector', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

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