// Asset: moving_conveyor_platform | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'moving_conveyor_platform',
    name: 'Moving Conveyor Platform',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'conveyor_belt', 'pipe_ports', 'top_stack'],
    sceneTags: ['conveyor', 'platform', 'factory', 'machinery', 'industrial', 'logistics', 'platformer'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'factory_slate', 'safety_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beltLength: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.2 },
        hasSideRails: { type: 'boolean', group: 'structure', default: true },
        hasDriveMotor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Amber Conveyor', values: { colorway: 'hazard_amber', accentColor: '', beltLength: 2.2, hasSideRails: true, hasDriveMotor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Strip Belt', values: { colorway: 'factory_slate', accentColor: '', beltLength: 1.6, hasSideRails: false, hasDriveMotor: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Extended Line', values: { colorway: 'safety_teal', accentColor: '', beltLength: 2.8, hasSideRails: true, hasDriveMotor: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', beltLength: 2.4, hasSideRails: true, hasDriveMotor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Side Drive Deck', values: { colorway: 'factory_slate', accentColor: '#FF9E2C', beltLength: 2.0, hasSideRails: false, hasDriveMotor: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['industrial_sorting_arm', 'factory_cargo_crate', 'heavy_hydraulic_press', 'overhead_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        inferHeroMechVehicleRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'factory_slate', 'safety_teal'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beltLength = clamp(options.beltLength, 1.6, 2.8, 2.2);
    const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
    const hasDriveMotor = options.hasDriveMotor !== undefined ? Boolean(options.hasDriveMotor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beltLength, hasSideRails, hasDriveMotor, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { frame: '#D48A2A', trim: '#343B46', gear: '#D4A24C', belt: '#2B3038', glow: '#FF9E2C' },
        factory_slate: { frame: '#4C5666', trim: '#2A303A', gear: '#C5D0DC', belt: '#262B33', glow: '#FF3B6B' },
        safety_teal: { frame: '#2E6E64', trim: '#2B333C', gear: '#D8B25C', belt: '#272D34', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckLen = beltLength * S;
    const deckW = 1.14 * S;
    const halfW = deckW * 0.5;
    const railThick = 0.095 * S;
    const railH = 0.24 * S;
    const deckY = 0.72 * S;
    const rDrum = 0.105 * S;
    const beltThick = 0.028 * S;
    const beltW = deckW - railThick * 2 - 0.028 * S;
    const drumZ = deckLen * 0.5 - rDrum - 0.03 * S;
    const beltTopY = deckY + rDrum + beltThick;

    const L = strictLayout({
        S,
        deckLen,
        deckW,
        halfW,
        railThick,
        railH,
        deckY,
        rDrum,
        beltThick,
        beltW,
        drumZ,
        beltTopY,
        beltBotY: deckY - rDrum - beltThick * 0.5,
        railX: halfW - railThick * 0.5,
        legX: halfW - 0.10 * S,
        legZ: Math.max(0.42 * S, drumZ - 0.26 * S),
        footH: 0.055 * S,
        rGear: 0.145 * S,
        rPinion: 0.092 * S,
        rMotor: 0.115 * S,
        rDial: 0.095 * S,
        motorX: halfW + 0.18 * S,
        motorZ: drumZ - 0.28 * S,
        cleatCount: Math.max(5, Math.round(beltLength * 3.5))
    });

    const matFrame = makeMat('mat_conv_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.76,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_conv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.80,
        weathering: roleProfile.weatheringPreset
    });
    const matBelt = makeMat('mat_conv_belt', 'stone_mineral', {
        color: pal.belt, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    registerMaterialEffect(matBelt, { scrollUV: [0, 0.45] });

    const matRubber = makeMat('mat_conv_rubber', 'stone_mineral', {
        color: '#20242B', roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matRoller = makeMat('mat_conv_roller', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matGear = makeMat('mat_conv_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_conv_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEStop = makeMat('mat_conv_estop', 'cloth_accent', {
        color: '#D63842', roughness: 0.34, metalness: 0.08
    });
    const matGlow = makeMat('mat_conv_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_conv_glass', 'glass_clear', {
        color: '#9AD8F4', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conv_frame) matByName.mat_conv_frame.color.set(p.frame);
        if (matByName.mat_conv_trim) matByName.mat_conv_trim.color.set(p.trim);
        if (matByName.mat_conv_gear) matByName.mat_conv_gear.color.set(p.gear);
        if (matByName.mat_conv_beacon) {
            matByName.mat_conv_beacon.color.set(g);
            setDayEmissive(matByName.mat_conv_beacon, g, 0.32);
            setNightEmissive(matByName.mat_conv_beacon, g, 1.55);
        }
    });

    // 1. Support Legs, Foot Pads & Cross-Bracing
    const legH = L.deckY - L.railH * 0.42 - L.footH + 0.04 * S;
    const footGeo = makeRoundedBox(0.18 * S, L.footH, 0.22 * S, 0.014 * S, 2, 2.5);
    const flangeFootGeo = makeRoundedBox(0.14 * S, 0.032 * S, 0.17 * S, 0.008 * S, 1, 2.5);
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, legH, 0.105 * S, 0.016 * S, 2, 2.5));
    const boltGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`conv_foot_pad_${tag}`, footGeo, matRubber);
            foot.position.set(sx * L.legX, L.footH * 0.5, sz * L.legZ);
            animGroup.add(foot);

            const plate = makeMesh(`conv_foot_plate_${tag}`, flangeFootGeo, matTrim);
            plate.position.set(sx * L.legX, L.footH + 0.010 * S, sz * L.legZ);
            animGroup.add(plate);

            const leg = markNamedPart(makeMesh(`conv_leg_${tag}`, legGeo, matTrim));
            leg.position.set(sx * L.legX, L.footH + legH * 0.5 + 0.01 * S, sz * L.legZ);
            animGroup.add(leg);

            const bolt = makeMesh(`conv_foot_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.legX + 0.042 * S), L.footH + 0.028 * S, sz * (L.legZ + 0.048 * S));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    flangeFootGeo.dispose();
    legGeo.dispose();
    boltGeo.dispose();

    const tieBeamGeo = makeRoundedBox(0.056 * S, 0.064 * S, L.legZ * 2 - 0.04 * S, 0.012 * S, 1, 2.5);
    const crossBeamGeo = makeRoundedBox(L.legX * 2 - 0.04 * S, 0.068 * S, 0.064 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tie = makeMesh(`conv_tie_beam_${sx > 0 ? 'l' : 'r'}`, tieBeamGeo, matTrim);
        tie.position.set(sx * L.legX, 0.24 * S, 0);
        animGroup.add(tie);
    }
    for (const sz of [-1, 1]) {
        const cross = makeMesh(`conv_cross_beam_${sz > 0 ? 'f' : 'b'}`, crossBeamGeo, matFrame);
        cross.position.set(0, 0.24 * S, sz * L.legZ);
        animGroup.add(cross);

        makeStrutBetween(
            `conv_diag_brace_${sz > 0 ? 'f' : 'b'}`,
            [-L.legX + 0.03 * S, 0.25 * S, sz * L.legZ],
            [L.legX - 0.03 * S, L.deckY - 0.16 * S, sz * L.legZ],
            0.022 * S, matSteel, { embed: 0.02 * S, parent: animGroup }
        );
    }
    tieBeamGeo.dispose();
    crossBeamGeo.dispose();

    // 2. Main Side Chassis Rails, Recessed Pockets & Central Slider Bed
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, L.deckLen - 0.06 * S, 0.022 * S, 2, 2.5));
    const pocketLen = Math.max(0.70 * S, L.deckLen * 0.54);
    const sideRails = {};
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`conv_side_rail_${tag}`, sideRailGeo, matFrame));
        rail.position.set(sx * L.railX, L.deckY - 0.01 * S, 0);
        animGroup.add(rail);
        sideRails[tag] = rail;

        const pocketGeo = makeRecessedPanel(0.036 * S, L.railH * 0.54, pocketLen, 0.026 * S, 0.016 * S, 0.006 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const pocket = makeMesh(`conv_side_pocket_${tag}`, pocketGeo, matTrim);
        pocket.position.set(sx * (L.halfW + 0.014 * S), L.deckY - 0.01 * S, 0);
        animGroup.add(pocket);
        pocketGeo.dispose();
    }
    sideRailGeo.dispose();

    const bedPan = markNamedPart(makeMesh('conv_slider_bed_pan', makeRoundedBox(L.beltW - 0.02 * S, 0.08 * S, L.deckLen - 0.26 * S, 0.014 * S, 2, 2.5), matTrim));
    bedPan.position.set(0, L.deckY + 0.02 * S, 0);
    animGroup.add(bedPan);

    // Hazard chevron decals on side rails
    const matHazardDecal = makeCanvasDecal('mat_conv_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EAB308';
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 30, h);
            ctx2d.lineTo(x + 30 + h * 0.65, 0);
            ctx2d.lineTo(x + h * 0.65, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(w * 0.34, h * 0.18, w * 0.32, h * 0.64);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LINE 04', w * 0.5, h * 0.52, w * 0.28);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.1 });

    mountSurfaceDecal('conv_hazard_decal_l', sideRails.l, matHazardDecal, [pocketLen * 0.72, 0.065 * S], {
        face: '+x', offsetUV: [0, -0.072 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('conv_hazard_decal_r', sideRails.r, matHazardDecal, [pocketLen * 0.72, 0.065 * S], {
        face: '-x', offsetUV: [0, -0.072 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Under-belt return idler rollers
    const idlerGeo = makeLatheProfile([
        [0, -L.beltW * 0.48], [0.038 * S, -L.beltW * 0.48],
        [0.038 * S, L.beltW * 0.48], [0, L.beltW * 0.48]
    ], 12);
    idlerGeo.rotateZ(-Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const idler = makeMesh(`conv_return_idler_${sz > 0 ? 'f' : 'b'}`, idlerGeo, matSteel);
        idler.position.set(0, L.deckY - L.rDrum + 0.025 * S, sz * (L.drumZ * 0.42));
        animGroup.add(idler);
    }
    idlerGeo.dispose();

    // 3. Conveyor Belt Loop, Wrap Drums & Sculpted Flight Cleats
    const beltSpan = L.drumZ * 2;
    const beltTopMesh = markNamedPart(makeMesh('conv_belt_top', makeRoundedBox(L.beltW, L.beltThick, beltSpan, 0.008 * S, 2, 2.6), matBelt));
    beltTopMesh.position.set(0, L.deckY + L.rDrum + L.beltThick * 0.5, 0);
    animGroup.add(beltTopMesh);

    const beltBotMesh = makeMesh('conv_belt_bottom', makeRoundedBox(L.beltW, L.beltThick * 0.85, beltSpan, 0.006 * S, 1, 2.6), matBelt);
    beltBotMesh.position.set(0, L.beltBotY, 0);
    animGroup.add(beltBotMesh);

    const rBeltWrap = L.rDrum + L.beltThick * 0.92;
    const wrapHalfW = L.beltW * 0.5;
    const wrapGeo = makeLatheProfile([
        [0, -wrapHalfW], [rBeltWrap * 0.94, -wrapHalfW], [rBeltWrap, -wrapHalfW + 0.015 * S],
        [rBeltWrap, wrapHalfW - 0.015 * S], [rBeltWrap * 0.94, wrapHalfW], [0, wrapHalfW]
    ], 18);
    wrapGeo.rotateZ(-Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const wrap = makeMesh(`conv_belt_wrap_${sz > 0 ? 'f' : 'b'}`, wrapGeo, matBelt);
        wrap.position.set(0, L.deckY, sz * L.drumZ);
        animGroup.add(wrap);
    }
    wrapGeo.dispose();

    // Sculpted chevron cleats along upper belt
    const cleatGeo = makeRoundedBox(L.beltW * 0.86, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < L.cleatCount; i++) {
        const u = (i + 0.5) / L.cleatCount;
        const cz = -L.drumZ * 0.86 + u * (L.drumZ * 1.72);
        const cleat = makeMesh(`conv_belt_cleat_${i + 1}`, cleatGeo, matRubber);
        cleat.position.set(0, L.beltTopY + 0.005 * S, cz);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    // Directional chevron arrow decal on belt top (+Z forward maps to canvas bottom)
    const matBeltArrows = makeCanvasDecal('mat_conv_belt_arrows', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 22;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        for (let r = 0; r < 3; r++) {
            const cy = h * (0.24 + r * 0.26);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.22, cy - 36);
            ctx2d.lineTo(w * 0.50, cy + 28);
            ctx2d.lineTo(w * 0.78, cy - 36);
            ctx2d.stroke();
        }
    }, {
        width: 256, height: 512, roughness: 0.4, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('conv_belt_direction_arrows', beltTopMesh, matBeltArrows, [L.beltW * 0.42, beltSpan * 0.58], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Concentric Rotary Drive Drums (rotor_pivot & gear_pivot) + Pillow Blocks
    const drumHalfW = L.halfW + 0.045 * S;
    const drumShaftHalfW = L.halfW + 0.11 * S;
    const drumGeo = makeLatheProfile([
        [0, -drumShaftHalfW], [0.036 * S, -drumShaftHalfW], [0.036 * S, -drumHalfW],
        [L.rDrum * 0.88, -drumHalfW], [L.rDrum * 0.88, -wrapHalfW - 0.015 * S],
        [L.rDrum * 0.96, -wrapHalfW - 0.015 * S], [L.rDrum * 0.96, wrapHalfW + 0.015 * S],
        [L.rDrum * 0.88, wrapHalfW + 0.015 * S], [L.rDrum * 0.88, drumHalfW],
        [0.036 * S, drumHalfW], [0.036 * S, drumShaftHalfW], [0, drumShaftHalfW]
    ], 16);
    drumGeo.rotateZ(-Math.PI * 0.5);

    const driveCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.055 * S, 0.008 * S, {
        axis: 'x', bevelSegments: 1
    }));

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.deckY, L.drumZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    rotorPivot.add(markNamedPart(makeMesh('conv_front_drive_drum', drumGeo, matRoller)));
    const frontSprocket = makeMesh('conv_front_drive_gear', driveCogGeo, matGear);
    frontSprocket.position.set(L.halfW + 0.075 * S, 0, 0);
    rotorPivot.add(frontSprocket);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.deckY, -L.drumZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    gearPivot.add(markNamedPart(makeMesh('conv_rear_idler_drum', drumGeo, matRoller)));
    const rearSprocket = makeMesh('conv_rear_tension_gear', driveCogGeo, matGear);
    rearSprocket.position.set(-L.halfW - 0.075 * S, 0, 0);
    gearPivot.add(rearSprocket);

    drumGeo.dispose();
    driveCogGeo.dispose();

    // Bearing pillow blocks & rear tensioner screws
    const pillowGeo = makeRoundedBox(0.068 * S, 0.145 * S, 0.155 * S, 0.016 * S, 2, 2.5);
    const screwGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.095 * S], [0.036 * S, 0.095 * S], [0.036 * S, 0.13 * S], [0, 0.13 * S]
    ], 10);
    screwGeo.rotateX(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pillow = makeMesh(`conv_pillow_block_${tag}`, pillowGeo, matTrim);
            pillow.position.set(sx * (L.halfW + 0.018 * S), L.deckY, sz * L.drumZ);
            animGroup.add(pillow);
        }
        const screw = makeMesh(`conv_tension_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matSteel);
        screw.position.set(sx * (L.halfW + 0.018 * S), L.deckY, -L.drumZ - 0.06 * S);
        animGroup.add(screw);
    }
    pillowGeo.dispose();
    screwGeo.dispose();

    // Pipe/conduit connection flanges for port_a (-X) and port_b (+X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.03 * S], [0.052 * S, 0.03 * S], [0.052 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    const flangeA = makeMesh('conv_conduit_port_a', flangeGeo, matTrim);
    flangeA.rotation.z = Math.PI * 0.5;
    flangeA.position.set(-L.halfW + 0.01 * S, L.deckY - 0.14 * S, 0);
    const flangeB = makeMesh('conv_conduit_port_b', flangeGeo, matTrim);
    flangeB.rotation.z = -Math.PI * 0.5;
    flangeB.position.set(L.halfW - 0.01 * S, L.deckY - 0.14 * S, -0.35 * S);
    animGroup.add(flangeA, flangeB);
    flangeGeo.dispose();

    // 5. Optional Side-Mounted Drive Motor, Meshed Pinion Gear & Control Gauge Box
    if (hasDriveMotor) {
        const bracket = makeMesh('conv_motor_bracket', makeRoundedBox(0.24 * S, 0.048 * S, 0.44 * S, 0.010 * S, 2, 2.5), matTrim);
        bracket.position.set(L.halfW + 0.10 * S, L.deckY - 0.14 * S, L.motorZ);
        animGroup.add(bracket);

        const motorGeo = makeLatheProfile([
            [0, -0.19 * S], [L.rMotor * 0.85, -0.19 * S], [L.rMotor, -0.15 * S],
            [L.rMotor, 0.15 * S], [L.rMotor * 0.82, 0.19 * S], [0, 0.19 * S]
        ], 16);
        motorGeo.rotateX(Math.PI * 0.5);
        const motorBody = markNamedPart(makeMesh('conv_drive_motor', motorGeo, matFrame));
        motorBody.position.set(L.motorX, L.deckY - 0.02 * S, L.motorZ);
        animGroup.add(motorBody);
        motorGeo.dispose();

        const finGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.24 * S, 0.005 * S, 1, 2.5);
        for (let f = 0; f < 5; f++) {
            const ang = -Math.PI * 0.35 + f * (Math.PI * 0.175);
            const fin = makeMesh(`conv_motor_fin_${f + 1}`, finGeo, matTrim);
            fin.position.set(
                L.motorX + Math.cos(ang) * (L.rMotor + 0.004 * S),
                L.deckY - 0.02 * S + Math.sin(ang) * (L.rMotor + 0.004 * S),
                L.motorZ
            );
            fin.rotation.z = ang;
            animGroup.add(fin);
        }
        finGeo.dispose();

        // Meshed pinion gear spinning in opposite phase
        const pinionPivot = markNamedPart(mountPivotAtLocal('gear_pinion_pivot', animGroup, [L.halfW + 0.075 * S, L.deckY - 0.11 * S, L.drumZ - 0.18 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: -48, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(9, L.rPinion, L.rPinion * 0.74, 0.46), 0.05 * S, 0.007 * S, {
            axis: 'x', bevelSegments: 1
        }));
        pinionPivot.add(makeMesh('conv_drive_pinion', pinionGeo, matGear));
        pinionGeo.dispose();

        // Side control console box with circular RPM gauge, E-stop & status beacon
        const ctrlBox = markNamedPart(makeMesh('conv_control_box', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, 0.26 * S, 0.018 * S, 2, 2.5)), matTrim));
        ctrlBox.position.set(L.halfW + 0.095 * S, L.deckY + 0.08 * S, 0.05 * S);
        animGroup.add(ctrlBox);

        const dialBezelGeo = makeLatheProfile([
            [0, 0], [L.rDial, 0], [L.rDial, 0.024 * S], [L.rDial * 0.88, 0.028 * S], [0, 0.028 * S]
        ], 16);
        dialBezelGeo.rotateZ(-Math.PI * 0.5);
        const dialBezel = makeMesh('conv_rpm_dial_bezel', dialBezelGeo, matSteel);
        dialBezel.position.set(L.halfW + 0.168 * S, L.deckY + 0.11 * S, 0.05 * S);
        animGroup.add(dialBezel);
        dialBezelGeo.dispose();

        const matGauge = makeCanvasDecal('mat_conv_rpm_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.28);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E2E8F0';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.5);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('conv_rpm_gauge_face', dialBezel, matGauge, [L.rDial * 1.62, L.rDial * 1.62], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const eStopBase = makeMesh('conv_estop_collar', makeRoundedBox(0.036 * S, 0.055 * S, 0.055 * S, 0.008 * S, 1, 2.5), matFrame);
        eStopBase.position.set(L.halfW + 0.175 * S, L.deckY - 0.005 * S, 0.12 * S);
        const eStopBtn = makeMesh('conv_estop_button', new THREE.SphereGeometry(0.026 * S, 10, 8), matEStop);
        eStopBtn.position.set(L.halfW + 0.195 * S, L.deckY - 0.005 * S, 0.12 * S);
        animGroup.add(eStopBase, eStopBtn);

        const beaconPed = makeMesh('conv_beacon_pedestal', makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.052 * S, 0.04 * S], [0.038 * S, 0.06 * S], [0, 0.06 * S]
        ], 12), matTrim);
        beaconPed.position.set(L.halfW + 0.095 * S, L.deckY + 0.215 * S, 0.05 * S);
        const beaconCore = makeMesh('conv_beacon_core', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        beaconCore.position.set(L.halfW + 0.095 * S, L.deckY + 0.295 * S, 0.05 * S);
        const beaconDome = makeMesh('conv_beacon_dome', new THREE.SphereGeometry(0.050 * S, 12, 10), matGlass, false);
        beaconDome.position.set(L.halfW + 0.095 * S, L.deckY + 0.298 * S, 0.05 * S);
        animGroup.add(beaconPed, beaconCore, beaconDome);
    }

    // 6. Optional Modular Safety Guide Rails & Corner Bumpers
    if (hasSideRails) {
        const stanchionCount = Math.max(3, Math.round(beltLength * 1.6));
        const stanchionGeo = makeRoundedBox(0.038 * S, 0.24 * S, 0.044 * S, 0.008 * S, 1, 2.5);
        const railBarY = L.beltTopY + 0.115 * S;
        const railBarX = L.railX + 0.010 * S;
        const railHalfLen = L.drumZ + 0.02 * S;

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            for (let i = 0; i < stanchionCount; i++) {
                const u = i / (stanchionCount - 1);
                const sz = -L.drumZ * 0.84 + u * (L.drumZ * 1.68);
                const post = makeMesh(`conv_rail_post_${tag}_${i + 1}`, stanchionGeo, matTrim);
                post.position.set(sx * railBarX, L.beltTopY + 0.04 * S, sz);
                animGroup.add(post);
            }

            const guidePts = [
                [sx * (railBarX + 0.045 * S), railBarY, -railHalfLen - 0.08 * S],
                [sx * railBarX, railBarY, -railHalfLen + 0.06 * S],
                [sx * railBarX, railBarY, railHalfLen]
            ];
            const guideGeo = makeTaperedTube(guidePts, 0.020 * S, 14, 8);
            animGroup.add(markNamedPart(makeMesh(`conv_guide_rail_${tag}`, guideGeo, matSteel)));
            guideGeo.dispose();

            const ledStrip = makeMesh(`conv_rail_led_${tag}`, makeRoundedBox(0.016 * S, 0.018 * S, L.deckLen * 0.56, 0.005 * S, 1, 2.5), matGlow, false);
            ledStrip.position.set(sx * (L.halfW + 0.008 * S), L.deckY + 0.085 * S, 0);
            animGroup.add(ledStrip);
        }
        stanchionGeo.dispose();

        const bumperGeo = makeRoundedBox(0.11 * S, 0.12 * S, 0.11 * S, 0.024 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bump = makeMesh(`conv_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
                bump.position.set(sx * (L.halfW + 0.012 * S), L.deckY - 0.01 * S, sz * (L.deckLen * 0.5 - 0.02 * S));
                animGroup.add(bump);
            }
        }
        bumperGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('port_a', animGroup, [-L.halfW - 0.09 * S, L.deckY - 0.14 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.halfW + 0.09 * S, L.deckY - 0.14 * S, -0.35 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.beltTopY + 0.016 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_conveyor_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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