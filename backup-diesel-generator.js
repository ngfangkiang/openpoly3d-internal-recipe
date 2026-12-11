// Asset: backup_diesel_generator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Skid-mounted acoustic backup diesel generator with spinning radiator fan (rotor_pivot), optional roof muffler/exhaust stack & side ATS control cabinet.

export const meta = {
    id: 'backup_diesel_generator',
    name: 'Backup Diesel Generator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'status_beacon'],
    sceneTags: ['generator', 'diesel', 'backup', 'power', 'factory', 'industrial', 'machinery', 'emergency'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'industrial_olive', 'safety_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fanBlades: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasExhaustStack: { type: 'boolean', group: 'structure', default: true },
        hasControlCabinet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow 500kVA',
            values: { colorway: 'hazard_yellow', accentColor: '', fanBlades: 6, hasExhaustStack: true, hasControlCabinet: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Unit',
            values: { colorway: 'industrial_olive', accentColor: '', fanBlades: 4, hasExhaustStack: false, hasControlCabinet: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Red Emergency Rig',
            values: { colorway: 'safety_crimson', accentColor: '', fanBlades: 8, hasExhaustStack: true, hasControlCabinet: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Standby',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', fanBlades: 6, hasExhaustStack: true, hasControlCabinet: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Olive Stack Bare Frame',
            values: { colorway: 'industrial_olive', accentColor: '#FF9E2C', fanBlades: 6, hasExhaustStack: true, hasControlCabinet: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'industrial_transformer_bank',
        'factory_exhaust_scrubber',
        'heavy_circuit_breaker_panel',
        'diesel_fuel_transfer_pump'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'industrial_olive', 'safety_crimson'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fanBlades = clampInt(options.fanBlades, 4, 8, 6);
    const hasExhaustStack = options.hasExhaustStack !== undefined ? Boolean(options.hasExhaustStack) : true;
    const hasControlCabinet = options.hasControlCabinet !== undefined ? Boolean(options.hasControlCabinet) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fanBlades, hasExhaustStack, hasControlCabinet, nightMode, scale: S });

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
        hazard_yellow: { canopy: '#E0A124', skid: '#2D333C', fan: '#3E4652', trim: '#22262E', glow: '#FF9E2C' },
        industrial_olive: { canopy: '#5A6D4C', skid: '#2A302C', fan: '#3B423D', trim: '#D4A24C', glow: '#3FB950' },
        safety_crimson: { canopy: '#C93B4B', skid: '#2B2F38', fan: '#3D4450', trim: '#E5ECF4', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        footH: 0.06 * S,
        skidW: 1.16 * S,
        skidH: 0.24 * S,
        skidD: 2.08 * S,
        skidTopY: 0.30 * S,
        bodyW: 1.06 * S,
        bodyH: 1.02 * S,
        bodyD: 1.90 * S,
        bodyY: 0.80 * S,
        roofY: 1.31 * S,
        fanY: 0.82 * S,
        fanZ: 0.99 * S,
        rFan: 0.31 * S,
        rShroud: 0.37 * S,
        rHub: 0.095 * S,
        cabW: 0.24 * S,
        cabH: 0.56 * S,
        cabD: 0.48 * S,
        rGauge: 0.075 * S,
        rPipe: 0.068 * S
    });

    const matCanopy = makeMat('mat_gen_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.42, metalness: 0.20, hdrMetalness: 0.34, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSkid = makeMat('mat_gen_skid', 'secondary_trim', {
        color: pal.skid, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.72, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_gen_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.14
    });
    const matSteel = makeMat('mat_gen_steel', 'metal_hardware', {
        color: '#C0CCD8', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_gen_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFan = makeMat('mat_gen_fan', 'metal_hardware', {
        color: pal.fan, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_gen_rubber', 'stone_mineral', {
        color: '#23272F', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_gen_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matRedBtn = makeMat('mat_gen_estop', 'cloth_accent', {
        color: '#D9383A', roughness: 0.34, metalness: 0.06
    });
    const matBeacon = makeMat('mat_gen_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_canopy) matByName.mat_gen_canopy.color.set(p.canopy);
        if (matByName.mat_gen_skid) matByName.mat_gen_skid.color.set(p.skid);
        if (matByName.mat_gen_trim) matByName.mat_gen_trim.color.set(p.trim);
        if (matByName.mat_gen_fan) matByName.mat_gen_fan.color.set(p.fan);
        if (matByName.mat_gen_beacon) {
            matByName.mat_gen_beacon.color.set(g);
            setDayEmissive(matByName.mat_gen_beacon, g, 0.35);
            setNightEmissive(matByName.mat_gen_beacon, g, 1.65);
        }
    });

    // 1. Rubber Vibration Isolator Feet & Heavy Steel Fuel-Tank Skid Base
    const footGeo = makeRoundedBox(0.18 * S, L.footH, 0.22 * S, 0.016 * S, 2, 2.5);
    const footPlateGeo = makeRoundedBox(0.20 * S, 0.022 * S, 0.24 * S, 0.006 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fx = sx * (L.skidW * 0.40);
            const fz = sz * (L.skidD * 0.40);
            const foot = makeMesh(`gen_iso_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(fx, L.footH * 0.5, fz);
            animGroup.add(foot);
            const plate = makeMesh(`gen_iso_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPlateGeo, matSteel);
            plate.position.set(fx, L.footH + 0.008 * S, fz);
            animGroup.add(plate);
        }
    }
    footGeo.dispose();
    footPlateGeo.dispose();

    const skid = markNamedPart(makeMesh('gen_fuel_skid', bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.03 * S, 2, 2.5)), matSkid));
    skid.position.set(0, L.footH + L.skidH * 0.5, 0);
    animGroup.add(skid);

    // Side forklift pockets (proud of skid walls, zero coplanar overlap)
    const forkGeoL = makeRecessedPanel(0.055 * S, 0.11 * S, 0.26 * S, 0.018 * S, 0.036 * S, 0.006 * S, { upAxis: '+x' });
    const forkGeoR = makeRecessedPanel(0.055 * S, 0.11 * S, 0.26 * S, 0.018 * S, 0.036 * S, 0.006 * S, { upAxis: '-x' });
    for (const sz of [-1, 1]) {
        const fL = makeMesh(`gen_fork_pocket_l_${sz > 0 ? 'f' : 'b'}`, forkGeoL, matTrim);
        fL.position.set(L.skidW * 0.5 + 0.014 * S, L.footH + L.skidH * 0.48, sz * 0.46 * S);
        const fR = makeMesh(`gen_fork_pocket_r_${sz > 0 ? 'f' : 'b'}`, forkGeoR, matTrim);
        fR.position.set(-L.skidW * 0.5 - 0.014 * S, L.footH + L.skidH * 0.48, sz * 0.46 * S);
        animGroup.add(fL, fR);
    }
    forkGeoL.dispose();
    forkGeoR.dispose();

    // Corner lifting/tie-down lugs on skid
    const lugGeo = makeRoundedBox(0.07 * S, 0.055 * S, 0.09 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lug = makeMesh(`gen_skid_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matSteel);
            lug.position.set(sx * (L.skidW * 0.47), L.skidTopY + 0.018 * S, sz * (L.skidD * 0.46));
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    // Brass diesel fuel filler neck & knurled cap on right-front skid shoulder
    const fuelCapGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.025 * S], [0.042 * S, 0.028 * S],
        [0.042 * S, 0.075 * S], [0.058 * S, 0.08 * S], [0.058 * S, 0.115 * S], [0.048 * S, 0.125 * S], [0, 0.125 * S]
    ], 14);
    const fuelCap = markNamedPart(makeMesh('gen_fuel_cap', fuelCapGeo, matBrass));
    fuelCap.position.set(-L.skidW * 0.40, L.skidTopY - 0.01 * S, L.skidD * 0.42);
    animGroup.add(fuelCap);
    fuelCapGeo.dispose();

    // 2. Main Acoustic Canopy & Sloped Rain Roof
    const canopy = markNamedPart(makeMesh('gen_canopy_body', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.045 * S, 2, 2.45)), matCanopy));
    canopy.position.set(0, L.bodyY, 0);
    animGroup.add(canopy);

    const roofCap = markNamedPart(makeMesh('gen_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.05 * S, 0.095 * S, L.bodyD + 0.05 * S, 0.024 * S, 2, 2.5, 0.94)), matSkid));
    roofCap.position.set(0, L.roofY + 0.036 * S, 0);
    animGroup.add(roofCap);

    // Central crane lifting eye on roof (top-down hero detail)
    const liftPlate = makeMesh('gen_lift_plate', makeRoundedBox(0.26 * S, 0.028 * S, 0.34 * S, 0.008 * S, 1, 2.6), matSteel);
    liftPlate.position.set(0, L.roofY + 0.086 * S, 0.12 * S);
    animGroup.add(liftPlate);
    const eyeRingGeo = new THREE.TorusGeometry(0.075 * S, 0.022 * S, 8, 16);
    const liftEye = markNamedPart(makeMesh('gen_crane_lift_eye', eyeRingGeo, matSteel));
    liftEye.position.set(0, L.roofY + 0.145 * S, 0.12 * S);
    liftEye.rotation.y = Math.PI * 0.5;
    animGroup.add(liftEye);
    eyeRingGeo.dispose();

    // Corner steel bumper guards
    const bumperGeo = makeRoundedBox(0.068 * S, L.bodyH - 0.08 * S, 0.068 * S, 0.016 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bumper = makeMesh(`gen_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matSkid);
            bumper.position.set(sx * (L.bodyW * 0.5 - 0.015 * S), L.bodyY, sz * (L.bodyD * 0.5 - 0.015 * S));
            animGroup.add(bumper);
        }
    }
    bumperGeo.dispose();

    // 3. Side Acoustic Service Doors, Latches, Hinges & Intake Louvers
    const doorGeoL = makeRecessedPanel(0.042 * S, 0.72 * S, 0.62 * S, 0.036 * S, 0.024 * S, 0.008 * S, { upAxis: '+x' });
    const doorGeoR = makeRecessedPanel(0.042 * S, 0.72 * S, 0.62 * S, 0.036 * S, 0.024 * S, 0.008 * S, { upAxis: '-x' });
    const doorL = markNamedPart(makeMesh('gen_service_door_l', doorGeoL, matCanopy));
    doorL.position.set(L.bodyW * 0.5 + 0.008 * S, L.bodyY + 0.02 * S, -0.32 * S);
    const doorR = markNamedPart(makeMesh('gen_service_door_r', doorGeoR, matCanopy));
    doorR.position.set(-L.bodyW * 0.5 - 0.008 * S, L.bodyY + 0.02 * S, 0.12 * S);
    animGroup.add(doorL, doorR);
    doorGeoL.dispose();
    doorGeoR.dispose();

    const latchGeo = makeRoundedBox(0.032 * S, 0.095 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    const hingeGeo = makeRoundedBox(0.026 * S, 0.068 * S, 0.026 * S, 0.007 * S, 1, 2.6);
    const doorAnchors = [
        { tag: 'l', sx: 1, cz: -0.32 * S },
        { tag: 'r', sx: -1, cz: 0.12 * S }
    ];
    for (const d of doorAnchors) {
        const latch = makeMesh(`gen_door_latch_${d.tag}`, latchGeo, matSteel);
        latch.position.set(d.sx * (L.bodyW * 0.5 + 0.024 * S), L.bodyY + 0.02 * S, d.cz + 0.21 * S);
        animGroup.add(latch);
        for (const hy of [-0.22 * S, 0.22 * S]) {
            const hinge = makeMesh(`gen_door_hinge_${d.tag}_${hy > 0 ? 't' : 'b'}`, hingeGeo, matSkid);
            hinge.position.set(d.sx * (L.bodyW * 0.5 + 0.020 * S), L.bodyY + 0.02 * S + hy, d.cz - 0.30 * S);
            animGroup.add(hinge);
        }
    }
    latchGeo.dispose();
    hingeGeo.dispose();

    // Side cooling intake louvers (rear-right & mid-left)
    const slatGeo = makeRoundedBox(0.046 * S, 0.024 * S, 0.44 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const sy = L.bodyY - 0.16 * S + i * 0.11 * S;
        const slatR = makeMesh(`gen_side_louver_r_${i + 1}`, slatGeo, matSkid);
        slatR.position.set(-L.bodyW * 0.5 - 0.012 * S, sy, -0.56 * S);
        slatR.rotation.z = -0.32;
        animGroup.add(slatR);
        if (!hasControlCabinet) {
            const slatL = makeMesh(`gen_side_louver_l_${i + 1}`, slatGeo, matSkid);
            slatL.position.set(L.bodyW * 0.5 + 0.012 * S, sy, 0.42 * S);
            slatL.rotation.z = 0.32;
            animGroup.add(slatL);
        }
    }
    slatGeo.dispose();

    // Side Hazard & Rating Stencil Decal on right (-X) service door
    const matSideStencil = makeCanvasDecal('mat_gen_side_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B1F27';
        ctx2d.fillRect(16, 20, w - 32, h - 40);
        // Hazard yellow/black chevron band along bottom
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.rect(24, h - 76, w - 48, 44);
        ctx2d.clip();
        ctx2d.fillStyle = '#F2B705';
        ctx2d.fillRect(24, h - 76, w - 48, 44);
        ctx2d.fillStyle = '#161920';
        for (let x = -60; x < w + 60; x += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 76);
            ctx2d.lineTo(x + 22, h - 76);
            ctx2d.lineTo(x - 4, h - 32);
            ctx2d.lineTo(x - 26, h - 32);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.restore();
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DIESEL 500kVA', w * 0.5, 92, w - 64);
        ctx2d.fillStyle = '#F2B705';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('AUTOMATIC STANDBY', w * 0.5, 134, w - 64);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05 });
    mountSurfaceDecal('gen_side_stencil_decal', doorR, matSideStencil, [0.46 * S, 0.23 * S], {
        face: '-x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Front (+Z) Radiator Shroud, Guard Grille & Spinning Cooling Fan (rotor_pivot)
    const radFrame = markNamedPart(makeMesh('gen_radiator_bay', makeRecessedPanel(0.84 * S, 0.80 * S, 0.075 * S, 0.055 * S, 0.048 * S, 0.012 * S, { upAxis: '+z' }), matSkid));
    radFrame.position.set(0, L.fanY, L.bodyD * 0.5 + 0.016 * S);
    animGroup.add(radFrame);

    const shroudGeo = makeLatheProfile([
        [0, 0], [L.rShroud + 0.03 * S, 0], [L.rShroud + 0.03 * S, 0.055 * S],
        [L.rShroud - 0.025 * S, 0.055 * S], [L.rShroud - 0.025 * S, 0.012 * S], [0, 0.012 * S]
    ], 24);
    shroudGeo.rotateX(Math.PI * 0.5);
    const fanShroud = markNamedPart(makeMesh('gen_fan_shroud', shroudGeo, matTrim));
    fanShroud.position.set(0, L.fanY, L.bodyD * 0.5 + 0.018 * S);
    animGroup.add(fanShroud);
    shroudGeo.dispose();

    // Primary Rotary Rig Node: rotor_pivot (centered on fan axis, zero eccentricity, radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.fanY, L.fanZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rHub, -0.045 * S], [L.rHub, 0.025 * S], [L.rHub * 0.65, 0.052 * S], [0, 0.052 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gen_fan_hub', hubGeo, matSteel)));
    hubGeo.dispose();

    const bladePts = [
        [-0.028 * S, L.rHub * 0.78],
        [0.028 * S, L.rHub * 0.78],
        [0.068 * S, L.rFan * 0.72],
        [0.056 * S, L.rFan],
        [-0.042 * S, L.rFan],
        [-0.052 * S, L.rFan * 0.68]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    for (let b = 0; b < fanBlades; b++) {
        const ang = (b / fanBlades) * Math.PI * 2;
        const bladeHolder = makeGroup(`gen_fan_blade_holder_${b + 1}`);
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`gen_fan_blade_${b + 1}`, bladeGeo, matFan);
        blade.rotation.y = 0.34;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Front protective steel fan guard (clears spinning fan by >= 0.03 * S)
    const guardRingGeo = new THREE.TorusGeometry(L.rShroud - 0.015 * S, 0.014 * S, 8, 24);
    const guardRing = makeMesh('gen_fan_guard_ring', guardRingGeo, matSteel);
    guardRing.position.set(0, L.fanY, L.fanZ + 0.058 * S);
    animGroup.add(guardRing);
    guardRingGeo.dispose();

    const innerRingGeo = new THREE.TorusGeometry(L.rFan * 0.56, 0.010 * S, 8, 20);
    const innerRing = makeMesh('gen_fan_guard_inner', innerRingGeo, matSteel);
    innerRing.position.set(0, L.fanY, L.fanZ + 0.060 * S);
    animGroup.add(innerRing);
    innerRingGeo.dispose();

    const barGeo = makeRoundedBox(L.rShroud * 1.94, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.6);
    const guardBarH = makeMesh('gen_fan_guard_bar_h', barGeo, matSteel);
    guardBarH.position.set(0, L.fanY, L.fanZ + 0.062 * S);
    const guardBarV = makeMesh('gen_fan_guard_bar_v', barGeo, matSteel);
    guardBarV.position.set(0, L.fanY, L.fanZ + 0.062 * S);
    guardBarV.rotation.z = Math.PI * 0.5;
    animGroup.add(guardBarH, guardBarV);
    barGeo.dispose();

    // Front-top operational pilot lamp
    const pilotBezelGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.026 * S], [0.032 * S, 0.034 * S], [0, 0.034 * S]], 12);
    pilotBezelGeo.rotateX(Math.PI * 0.5);
    const pilotBezel = makeMesh('gen_front_pilot_bezel', pilotBezelGeo, matBrass);
    pilotBezel.position.set(0.36 * S, L.roofY - 0.085 * S, L.bodyD * 0.5 + 0.005 * S);
    const pilotLens = makeMesh('gen_front_pilot_lamp', new THREE.SphereGeometry(0.028 * S, 10, 8), matBeacon, false);
    pilotLens.position.set(0.36 * S, L.roofY - 0.085 * S, L.bodyD * 0.5 + 0.036 * S);
    animGroup.add(pilotBezel, pilotLens);
    pilotBezelGeo.dispose();

    // 5. Back (-Z) Alternator Exhaust Louvers, Power Busbar Box & Flanged Pipe Ports
    const rearVent = markNamedPart(makeMesh('gen_rear_exhaust_bay', makeRecessedPanel(0.76 * S, 0.44 * S, 0.065 * S, 0.042 * S, 0.038 * S, 0.010 * S, { upAxis: '-z' }), matSkid));
    rearVent.position.set(0, L.bodyY + 0.16 * S, -L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(rearVent);

    const rearSlatGeo = makeRoundedBox(0.64 * S, 0.022 * S, 0.042 * S, 0.005 * S, 1, 2.6);
    for (let r = 0; r < 5; r++) {
        const rSlat = makeMesh(`gen_rear_louver_${r + 1}`, rearSlatGeo, matSteel);
        rSlat.position.set(0, L.bodyY + 0.02 * S + r * 0.072 * S, -L.bodyD * 0.5 - 0.024 * S);
        rSlat.rotation.x = 0.34;
        animGroup.add(rSlat);
    }
    rearSlatGeo.dispose();

    // Rear lower power terminal junction box + 3 rubber cable glands
    const jBox = markNamedPart(makeMesh('gen_power_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.28 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matSkid));
    jBox.position.set(0, L.skidTopY + 0.22 * S, -L.bodyD * 0.5 - 0.055 * S);
    animGroup.add(jBox);

    const glandGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.03 * S], [0.022 * S, 0.075 * S], [0, 0.075 * S]], 10);
    glandGeo.rotateX(Math.PI);
    for (const gx of [-0.10 * S, 0, 0.10 * S]) {
        const gland = makeMesh(`gen_cable_gland_${gx < 0 ? 'r' : gx > 0 ? 'l' : 'c'}`, glandGeo, matRubber);
        gland.position.set(gx, L.skidTopY + 0.10 * S, -L.bodyD * 0.5 - 0.065 * S);
        animGroup.add(gland);
    }
    glandGeo.dispose();

    // Rear twin flanged coolant/fuel pipe ports (port_a, port_b)
    const pipeFlangeGeo = makeLatheProfile([
        [0, 0], [L.rPipe * 1.38, 0], [L.rPipe * 1.38, 0.032 * S],
        [L.rPipe, 0.032 * S], [L.rPipe, 0.14 * S], [L.rPipe * 1.32, 0.14 * S], [L.rPipe * 1.32, 0.17 * S], [0, 0.17 * S]
    ], 14);
    pipeFlangeGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`gen_pipe_port_${sgn > 0 ? 'b' : 'a'}`, pipeFlangeGeo, matBrass));
        portMesh.position.set(sgn * 0.34 * S, L.skidTopY + 0.22 * S, -L.bodyD * 0.5 + 0.01 * S);
        animGroup.add(portMesh);
    }
    pipeFlangeGeo.dispose();

    // Rear spec plate decal on junction box
    const matRearPlate = makeCanvasDecal('mat_gen_rear_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C0CCD8';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2B705';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('400V 3-PHASE', w * 0.5, 76, w - 40);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('BUSBAR OUTPUT', w * 0.5, 118, w - 40);
    }, { width: 256, height: 160, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('gen_rear_plate_decal', jBox, matRearPlate, [0.28 * S, 0.17 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 6. Structure Knob 1: Optional Top Acoustic Muffler & Curved Exhaust Stack
    let exhaustGroup = null;
    if (hasExhaustStack) {
        exhaustGroup = makeGroup('gen_exhaust_assembly');
        const mufX = -0.26 * S;
        const mufY = L.roofY + 0.21 * S;
        const mufZ = -0.22 * S;

        const mufGeo = makeLatheProfile([
            [0, -0.44 * S], [0.11 * S, -0.44 * S], [0.145 * S, -0.38 * S],
            [0.145 * S, 0.38 * S], [0.11 * S, 0.44 * S], [0, 0.44 * S]
        ], 18);
        mufGeo.rotateX(Math.PI * 0.5);
        const muffler = markNamedPart(makeMesh('gen_muffler_drum', mufGeo, matSkid));
        muffler.position.set(mufX, mufY, mufZ);
        exhaustGroup.add(muffler);
        mufGeo.dispose();

        // Dual roof saddle brackets
        const brkGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.055 * S, 0.010 * S, 1, 2.5);
        for (const bz of [-0.26 * S, 0.26 * S]) {
            const brk = makeMesh(`gen_muffler_bracket_${bz > 0 ? 'f' : 'b'}`, brkGeo, matSteel);
            brk.position.set(mufX, L.roofY + 0.11 * S, mufZ + bz);
            exhaustGroup.add(brk);
        }
        brkGeo.dispose();

        // Brushed stainless heat shield band
        const shieldGeo = makeLatheProfile([
            [0, -0.32 * S], [0.162 * S, -0.32 * S], [0.162 * S, 0.32 * S], [0, 0.32 * S]
        ], 18);
        shieldGeo.rotateX(Math.PI * 0.5);
        const heatShield = makeMesh('gen_heat_shield', shieldGeo, matSteel);
        heatShield.position.set(mufX, mufY, mufZ);
        exhaustGroup.add(heatShield);
        shieldGeo.dispose();

        // Curved vertical exhaust stack pipe + rain flapper cap
        const stackPts = [
            [mufX, mufY + 0.02 * S, mufZ - 0.34 * S],
            [mufX, mufY + 0.16 * S, mufZ - 0.48 * S],
            [mufX, mufY + 0.40 * S, mufZ - 0.50 * S],
            [mufX, mufY + 0.62 * S, mufZ - 0.50 * S]
        ];
        const stackGeo = makeTaperedTube(stackPts, [0.068 * S, 0.064 * S, 0.062 * S, 0.066 * S], 14, 12, { capEnds: true });
        const stackPipe = markNamedPart(makeMesh('gen_exhaust_stack', stackGeo, matSteel));
        exhaustGroup.add(stackPipe);
        stackGeo.dispose();

        const flapGeo = makeLatheProfile([[0, 0], [0.078 * S, 0], [0.078 * S, 0.018 * S], [0, 0.022 * S]], 14);
        const rainFlap = makeMesh('gen_exhaust_rain_flap', flapGeo, matBrass);
        rainFlap.position.set(mufX, mufY + 0.635 * S, mufZ - 0.50 * S);
        rainFlap.rotation.x = -0.24;
        exhaustGroup.add(rainFlap);
        flapGeo.dispose();

        animGroup.add(exhaustGroup);
        addSocket('vfx_exhaust', animGroup, [mufX, mufY + 0.66 * S, mufZ - 0.50 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_trail'] });
        addAutoCollider(exhaustGroup, { name: 'col_exhaust_stack', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    // 7. Structure Knob 2: Optional Side-Mounted ATS Control Cabinet (+X front flank)
    let cabinetGroup = null;
    if (hasControlCabinet) {
        cabinetGroup = makeGroup('gen_control_cabinet_assembly');
        const cabX = L.bodyW * 0.5 + L.cabW * 0.5 - 0.02 * S;
        const cabY = L.bodyY + 0.08 * S;
        const cabZ = 0.44 * S;

        const cabBox = markNamedPart(makeMesh('gen_ctrl_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.024 * S, 2, 2.5)), matSkid));
        cabBox.position.set(cabX, cabY, cabZ);
        cabinetGroup.add(cabBox);

        const cabBezel = makeMesh('gen_ctrl_bezel', makeRecessedPanel(0.036 * S, 0.24 * S, 0.36 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+x' }), matTrim);
        cabBezel.position.set(cabX + L.cabW * 0.5 + 0.004 * S, cabY + 0.11 * S, cabZ);
        cabinetGroup.add(cabBezel);

        // Digital telemetry readout screen behind clear glass
        const matScreen = makeCanvasDecal('mat_gen_ctrl_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D171E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1E3A4C';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = '#00E5FF';
            ctx2d.font = 'bold 46px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('400V  50.0Hz', 28, 72, w - 56);
            ctx2d.fillStyle = '#3FB950';
            ctx2d.font = 'bold 32px monospace';
            ctx2d.fillText('STATUS: AUTO', 28, 124, w - 56);
            // Load bars
            for (let k = 0; k < 8; k++) {
                ctx2d.fillStyle = k < 6 ? '#00E5FF' : '#FF9E2C';
                ctx2d.fillRect(28 + k * 56, 158, 42, 62);
            }
        }, {
            width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
            dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
            nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.35
        });
        mountSurfaceDecal('gen_ctrl_screen_decal', cabBezel, matScreen, [0.30 * S, 0.18 * S], {
            face: '+x', surfaceOffset: 0.004 * S, parent: cabinetGroup
        });

        const screenGlass = makeMesh('gen_ctrl_glass', makeRoundedBox(0.008 * S, 0.19 * S, 0.31 * S, 0.003 * S, 1, 2.5), matGlass, false);
        screenGlass.position.set(cabX + L.cabW * 0.5 + 0.025 * S, cabY + 0.11 * S, cabZ);
        cabinetGroup.add(screenGlass);

        // Circular Analog Oil-Pressure Gauge (clipCircle + shape: 'circle', <= 0.92 * flatCapDiameter)
        const gaugeGeo = makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.028 * S], [L.rGauge * 0.92, 0.036 * S], [0, 0.036 * S]
        ], 18);
        gaugeGeo.rotateZ(-Math.PI * 0.5);
        const gaugeMesh = markNamedPart(makeMesh('gen_oil_gauge', gaugeGeo, matBrass));
        gaugeMesh.position.set(cabX + L.cabW * 0.5 - 0.004 * S, cabY - 0.13 * S, cabZ - 0.10 * S);
        cabinetGroup.add(gaugeMesh);
        gaugeGeo.dispose();

        const matOilGauge = makeCanvasDecal('mat_gen_oil_gauge', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const rad = w * 0.45;
            ctx2d.fillStyle = '#F6F2E8';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#1E242D';
            ctx2d.lineWidth = 10;
            ctx2d.stroke();
            for (let t = 0; t <= 8; t++) {
                const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
                ctx2d.strokeStyle = t >= 7 ? '#D9383A' : '#1E242D';
                ctx2d.lineWidth = 6;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
                ctx2d.lineTo(cx + Math.cos(a) * rad * 0.92, cy + Math.sin(a) * rad * 0.92);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = '#1E242D';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PSI', cx, cy + rad * 0.56, rad * 1.2);
            ctx2d.strokeStyle = '#D9383A';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(-0.65) * rad * 0.68, cy + Math.sin(-0.65) * rad * 0.68);
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.04 });
        const gaugeDialSize = L.rGauge * 1.65;
        mountSurfaceDecal('gen_oil_gauge_decal', gaugeMesh, matOilGauge, [gaugeDialSize, gaugeDialSize], {
            face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: cabinetGroup
        });

        // Chunky Emergency-Stop Mushroom Button
        const estopBase = makeMesh('gen_estop_collar', makeRoundedBox(0.032 * S, 0.11 * S, 0.11 * S, 0.010 * S, 1, 2.5), matCanopy);
        estopBase.position.set(cabX + L.cabW * 0.5 + 0.008 * S, cabY - 0.13 * S, cabZ + 0.11 * S);
        const estopGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.046 * S, 0.028 * S], [0.046 * S, 0.056 * S], [0.034 * S, 0.068 * S], [0, 0.068 * S]
        ], 14);
        estopGeo.rotateZ(-Math.PI * 0.5);
        const estopBtn = markNamedPart(makeMesh('gen_estop_button', estopGeo, matRedBtn));
        estopBtn.position.set(cabX + L.cabW * 0.5 + 0.016 * S, cabY - 0.13 * S, cabZ + 0.11 * S);
        cabinetGroup.add(estopBase, estopBtn);
        estopGeo.dispose();

        // Top-mounted operational beacon dome
        const bPedGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.036 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]], 12);
        const bPed = makeMesh('gen_ctrl_beacon_base', bPedGeo, matSteel);
        bPed.position.set(cabX, cabY + L.cabH * 0.5 - 0.008 * S, cabZ);
        const bDome = markNamedPart(makeMesh('gen_ctrl_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 10), matBeacon, false));
        bDome.position.set(cabX, cabY + L.cabH * 0.5 + 0.072 * S, cabZ);
        cabinetGroup.add(bPed, bDome);
        bPedGeo.dispose();

        animGroup.add(cabinetGroup);
        addAutoCollider(cabinetGroup, { name: 'col_control_cabinet', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    // 8. Standard Pipe Port Sockets & Main Analytical Collider
    addSocket('port_a', animGroup, [-0.34 * S, L.skidTopY + 0.22 * S, -L.bodyD * 0.5 - 0.16 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.34 * S, L.skidTopY + 0.22 * S, -L.bodyD * 0.5 - 0.16 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addAutoCollider([skid, canopy, roofCap], { name: 'col_generator_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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