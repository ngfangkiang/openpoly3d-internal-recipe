// Asset: bmx_stunt_bike | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Description: A highly detailed BMX stunt bike featuring custom textured tire treads, heavy-duty pegs, a 3-piece crank, reinforced chain, and dual brake cables.

export const meta = {
    id: 'bmx_stunt_bike',
    name: 'BMX Stunt Bike',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle'],
    sceneTags: ['vehicle', 'bike', 'bicycle', 'stunt', 'bmx'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_acid_green', options: ['neon_acid_green', 'stealth_chrome', 'cyberpunk_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.15, step: 0.05 },
        hasStuntPegs: { type: 'boolean', group: 'structure', default: true },
        steerAngle: { type: 'number', group: 'state', default: 0.0, min: -35.0, max: 35.0, step: 5.0 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Acid Rider', values: { colorway: 'neon_acid_green', accentColor: '', frameLength: 1.05, hasStuntPegs: true, steerAngle: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Micro Flatland', values: { colorway: 'stealth_chrome', accentColor: '', frameLength: 0.95, hasStuntPegs: true, steerAngle: 15.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Mega Ramp Giant', values: { colorway: 'cyberpunk_magenta', accentColor: '', frameLength: 1.15, hasStuntPegs: true, steerAngle: -10.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nightglow Street', values: { colorway: 'neon_acid_green', accentColor: '#00FFCC', frameLength: 1.05, hasStuntPegs: false, steerAngle: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stealth Raw Metal', values: { colorway: 'stealth_chrome', accentColor: '#FF6600', frameLength: 1.10, hasStuntPegs: false, steerAngle: -5.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_city_asphalt_road', 'golden_vinyl_ranger', 'golden_patrol_cruiser', 'golden_solar_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_acid_green', 'stealth_chrome', 'cyberpunk_magenta'], 'neon_acid_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 0.95, 1.15, 1.05);
    const hasStuntPegs = options.hasStuntPegs !== undefined ? Boolean(options.hasStuntPegs) : true;
    const steerAngle = clamp(options.steerAngle, -35.0, 35.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, frameLength, hasStuntPegs, steerAngle, nightMode, scale: S });

    const PALETTES = {
        neon_acid_green: { frame: '#39FF14', secondary: '#191D24', hub: '#D4A24C', glowing: '#39FF14' },
        stealth_chrome: { frame: '#B8C4D0', secondary: '#2A2E35', hub: '#EEF5FB', glowing: '#E63946' },
        cyberpunk_magenta: { frame: '#FF007F', secondary: '#11151C', hub: '#00E5FF', glowing: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_acid_green;
    const glowHex = resolveHex(accentColor, pal.glowing);

    // BMX Scale & Proportions: Realistic 20-inch stunt bike metrics (roughly 1.05m wheel-to-wheel, 0.26m tire radius)
    const L = strictLayout({
        S,
        totalLength: frameLength * S,
        groundClearance: 0.28 * S,
        rWheel: 0.26 * S,
        tireW: 0.055 * S,
        wheelbase: frameLength * 0.95 * S,
        frontAxleZ: frameLength * 0.475 * S,
        rearAxleZ: -frameLength * 0.475 * S,
        crankY: 0.285 * S,
        crankZ: -0.04 * S,
        seatY: 0.58 * S,
        seatZ: -0.22 * S,
        handlebarY: 0.92 * S,
        handlebarZ: frameLength * 0.36 * S
    });

    // PBR Materials Spread
    const matFrame = makeMat('mat_bmx_frame', 'primary_surface', { color: pal.frame, roughness: 0.28, metalness: 0.12, hdrClearcoat: 0.50 });
    const matStealthSteel = makeMat('mat_bmx_steel', 'metal_hardware', { color: pal.secondary, roughness: 0.32, metalness: 0.58, hdrMetalness: 0.90 });
    const matRim = makeMat('mat_bmx_rim', 'metal_hardware', { color: pal.hub, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.94 });
    const matTire = makeMat('mat_bmx_tire', 'secondary_trim', { color: '#1B1E22', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matSaddle = makeMat('mat_bmx_saddle', 'cloth_accent', { color: '#252930', roughness: 0.76, metalness: 0.05, microKind: 'leather' });
    const matGrip = makeMat('mat_bmx_grip', 'secondary_trim', { color: '#111317', roughness: 0.65, metalness: 0.04, microKind: 'knurled_grip' });
    const matGlow = makeMat('mat_bmx_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.8 : 0.4,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.4, nightEmissive: glowHex, nightEmissiveIntensity: 1.8, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_acid_green;
        const g = rHex(applied.accentColor, p.glowing);
        if (matByName.mat_bmx_frame) matByName.mat_bmx_frame.color.set(p.frame);
        if (matByName.mat_bmx_steel) matByName.mat_bmx_steel.color.set(p.secondary);
        if (matByName.mat_bmx_rim) matByName.mat_bmx_rim.color.set(p.hub);
        if (matByName.mat_bmx_glow) {
            matByName.mat_bmx_glow.color.set(g);
            setDayEmissive(matByName.mat_bmx_glow, g, 0.4);
            setNightEmissive(matByName.mat_bmx_glow, g, 1.8);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-25, 25] }
    }));

    // --- Primary Mass: BMX Frame Geometry Assembly ---
    // Bottom Bracket (BB) Shell
    const bbShell = makeMesh('bmx_bb_shell', makeLatheProfile([[0.024 * S, -0.042 * S], [0.024 * S, 0.042 * S]], 12), matStealthSteel);
    bbShell.position.set(0, L.crankY, L.crankZ);
    bbShell.rotation.z = Math.PI * 0.5;
    chassisPivot.add(bbShell);

    // Head Tube
    const headTube = makeMesh('bmx_head_tube', makeLatheProfile([[0.022 * S, -0.08 * S], [0.022 * S, 0.08 * S]], 10), matFrame);
    headTube.position.set(0, L.handlebarY - 0.16 * S, L.handlebarZ - 0.04 * S);
    headTube.rotation.x = -0.32; // Tilted back caster angle
    chassisPivot.add(headTube);

    // Main Frame Tubes: Top Tube & Down Tube (Double diamond layout)
    makeStrutBetween('bmx_top_tube',
        [0, L.seatY - 0.03 * S, L.seatZ],
        [0, L.handlebarY - 0.10 * S, L.handlebarZ - 0.02 * S],
        0.016 * S, matFrame, { parent: chassisPivot }
    );
    makeStrutBetween('bmx_down_tube',
        [0, L.crankY, L.crankZ],
        [0, L.handlebarY - 0.22 * S, L.handlebarZ - 0.05 * S],
        0.018 * S, matFrame, { parent: chassisPivot }
    );

    // Seat Tube & Seat Post
    makeStrutBetween('bmx_seat_tube',
        [0, L.crankY, L.crankZ],
        [0, L.seatY - 0.02 * S, L.seatZ],
        0.017 * S, matFrame, { parent: chassisPivot }
    );
    makeStrutBetween('bmx_seat_post',
        [0, L.seatY - 0.02 * S, L.seatZ],
        [0, L.seatY + 0.06 * S, L.seatZ + 0.02 * S],
        0.012 * S, matStealthSteel, { parent: chassisPivot }
    );

    // Rear Triangle Stay Tubes (Chainstays and Seatstays)
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        // Chainstays: BB to rear dropouts
        makeStrutBetween(`bmx_chainstay_${side}`,
            [0, L.crankY, L.crankZ],
            [sgn * 0.042 * S, L.rWheel, L.rearAxleZ],
            0.011 * S, matFrame, { parent: chassisPivot }
        );
        // Seatstays: Seat tube cluster to rear dropouts
        makeStrutBetween(`bmx_seatstay_${side}`,
            [0, L.seatY - 0.03 * S, L.seatZ],
            [sgn * 0.042 * S, L.rWheel, L.rearAxleZ],
            0.009 * S, matFrame, { parent: chassisPivot }
        );
    }

    // --- Secondary Details: Ergonomics, Crank & Drivetrain ---
    // Pivotal Seat Saddle
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.045 * S, 0.20 * S, 0.012 * S, 2, 2.3));
    const saddle = makeMesh('bmx_saddle', saddleGeo, matSaddle);
    saddle.position.set(0, L.seatY + 0.08 * S, L.seatZ + 0.03 * S);
    saddle.rotation.x = -0.15; // Angled nose typical of pro setups
    chassisPivot.add(saddle);
    saddleGeo.dispose();

    // 3-Piece Tubular Crank Assembly
    const crankPivot = mountPivotAtLocal('crank_pivot', chassisPivot, [0, L.crankY, L.crankZ], {
        role: 'rotary_mechanism', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    // Chainring / Sprocket (25T micro gearing)
    const sprocketGeo = makeLatheProfile([[0.042 * S, -0.003 * S], [0.042 * S, 0.003 * S]], 16);
    const sprocket = makeMesh('bmx_sprocket', sprocketGeo, matRim);
    sprocket.position.set(0.024 * S, 0, 0);
    sprocket.rotation.y = Math.PI * 0.5;
    crankPivot.add(sprocket);
    sprocketGeo.dispose();

    // Pedals and Crank Arms
    const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.018 * S, 0.08 * S, 0.006 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const offsetAng = sgn > 0 ? 0 : Math.PI;
        // 175m Stiff Crank Arm
        const armEndLocal = [sgn * 0.026 * S, Math.sin(offsetAng) * 0.125 * S, Math.cos(offsetAng) * 0.125 * S];
        makeStrutBetween(`bmx_crank_arm_${tag}`, [sgn * 0.025 * S, 0, 0], armEndLocal, 0.01 * S, matStealthSteel, { parent: crankPivot });
        
        // Rotating Pedal Platform
        const pedal = makeMesh(`bmx_pedal_${tag}`, pedalGeo, matStealthSteel);
        pedal.position.set(sgn * 0.068 * S, armEndLocal[1], armEndLocal[2]);
        crankPivot.add(pedal);
    }
    pedalGeo.dispose();

    // Heavy Duty Drive Chain Struts (Upper and Lower runs to simulate the chain loop)
    makeStrutBetween('bmx_drive_chain_upper',
        [0.024 * S, L.crankY + 0.04 * S, L.crankZ],
        [0.024 * S, L.rWheel + 0.022 * S, L.rearAxleZ],
        0.004 * S, matStealthSteel, { parent: chassisPivot }
    );
    makeStrutBetween('bmx_drive_chain_lower',
        [0.024 * S, L.crankY - 0.04 * S, L.crankZ],
        [0.024 * S, L.rWheel - 0.022 * S, L.rearAxleZ],
        0.004 * S, matStealthSteel, { parent: chassisPivot }
    );

    // --- Front Fork & Steering Assembly ---
    const forkHingeY = L.handlebarY - 0.16 * S;
    const forkHingeZ = L.handlebarZ - 0.04 * S;
    const steerPivot = mountPivotAtLocal('steer_pivot', chassisPivot, [0, forkHingeY, forkHingeZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-steerAngle - 32, steerAngle + 32] }
    });
    steerPivot.rotation.x = -0.32; // Matches Headtube tilt

    // Steering Column Tube (Fork Steerer)
    makeStrutBetween('bmx_fork_steerer', [0, 0, 0], [0, 0.18 * S, 0], 0.014 * S, matStealthSteel, { parent: steerPivot });

    // Top Load Stem
    const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.038 * S, 0.075 * S, 0.008 * S, 2, 2.5));
    const stem = makeMesh('bmx_stem', stemGeo, matStealthSteel);
    stem.position.set(0, 0.19 * S, 0.015 * S);
    steerPivot.add(stem);
    stemGeo.dispose();

    // Double-Butted Handlebars (2-piece high-rise layout)
    const handlebarGeo = makeLatheProfile([[0.011 * S, 0], [0.011 * S, 0.64 * S]], 8);
    const handlebar = makeMesh('bmx_handlebar', handlebarGeo, matFrame);
    handlebar.position.set(-0.32 * S, 0.40 * S, 0.035 * S);
    handlebar.rotation.z = Math.PI * 0.5; // Rotate to lie horizontally along X
    steerPivot.add(handlebar);
    handlebarGeo.dispose();

    // Custom Bar Crossbrace (Aesthetic and Structural stiffness)
    makeStrutBetween('bmx_handlebar_brace', [-0.22 * S, 0.32 * S, 0.035 * S], [0.22 * S, 0.32 * S, 0.035 * S], 0.008 * S, matFrame, { parent: steerPivot });
    
    // Angled handlebar risers
    makeStrutBetween('bmx_handlebar_riser_l', [0, 0.20 * S, 0.02 * S], [-0.08 * S, 0.40 * S, 0.035 * S], 0.011 * S, matFrame, { parent: steerPivot });
    makeStrutBetween('bmx_handlebar_riser_r', [0, 0.20 * S, 0.02 * S], [0.08 * S, 0.40 * S, 0.035 * S], 0.011 * S, matFrame, { parent: steerPivot });

    // Flangeless Knurled Grips
    const gripGeo = makeLatheProfile([[0.016 * S, 0], [0.016 * S, 0.12 * S]], 10);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`bmx_grip_${side}`, gripGeo, matGrip);
        grip.position.set(sgn * 0.29 * S, 0.40 * S, 0.035 * S);
        grip.rotation.z = sgn * Math.PI * 0.5;
        steerPivot.add(grip);
    }
    gripGeo.dispose();

    // Stiff Fork Blades (Running down to front hub)
    const forkRelZ = L.frontAxleZ - forkHingeZ;
    const forkRelY = L.rWheel - forkHingeY;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bmx_fork_blade_${side}`,
            [0, 0, 0],
            [sgn * 0.036 * S, forkRelY, forkRelZ],
            0.013 * S, matFrame, { parent: steerPivot }
        );
    }

    // --- Dual Wheel Assemblies (Front & Rear) ---
    // Front Wheel (Stays attached to steer fork)
    const frontWheelPivot = mountPivotAtLocal('wheel_f_pivot', steerPivot, [0, forkRelY, forkRelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    // Rotate 180 on Y for the front wheel so texture mapping direction remains consistent
    frontWheelPivot.rotation.y = Math.PI;
    const wFront = buildVehicleWheel('wheel_f', frontWheelPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l' }, { tire: matTire, rim: matRim });
    
    // Rear Wheel (Static to Main Frame)
    const rearWheelPivot = mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    const wRear = buildVehicleWheel('wheel_r', rearWheelPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'r' }, { tire: matTire, rim: matRim });

    // --- Heavy-Duty Stunt Pegs (4x pegs setup, 2 front, 2 rear) ---
    if (hasStuntPegs) {
        const pegGeo = makeLatheProfile([[0.019 * S, 0], [0.019 * S, 0.11 * S]], 10);
        pegGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            // Front Pegs
            const frontPeg = makeMesh(`bmx_peg_f_${side}`, pegGeo, matStealthSteel);
            frontPeg.position.set(sgn * 0.052 * S, 0, 0); // Outward from axle centers
            frontWheelPivot.add(frontPeg);

            // Rear Pegs
            const rearPeg = makeMesh(`bmx_peg_r_${side}`, pegGeo, matStealthSteel);
            rearPeg.position.set(sgn * 0.052 * S, 0, 0);
            rearWheelPivot.add(rearPeg);
        }
    }

    // --- Active Safety / Neon Trim Emissive Accents ---
    const rimAccentL = makeMesh('bmx_neon_rim_f', makeLatheProfile([[L.rWheel - 0.02 * S, -0.001 * S], [L.rWheel - 0.02 * S, 0.001 * S]], 16), matGlow, false);
    rimAccentL.rotation.y = Math.PI * 0.5;
    frontWheelPivot.add(rimAccentL);

    const rimAccentR = makeMesh('bmx_neon_rim_r', makeLatheProfile([[L.rWheel - 0.02 * S, -0.001 * S], [L.rWheel - 0.02 * S, 0.001 * S]], 16), matGlow, false);
    rimAccentR.rotation.y = Math.PI * 0.5;
    rearWheelPivot.add(rimAccentR);

    // Sockets for Character Driver Attachment (Stunt rider placement on pedals and seat)
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.12 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    
    // Rigid Boundary Physics Collider
    addAutoCollider(chassisPivot, { name: 'col_bmx_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.wheelbase).toFixed(4)) }
    });
}