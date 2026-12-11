// Asset: curved_belt_section | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// 90-degree motorized factory conveyor curve with scrolling rubber belt, tapered rollers, drive unit, and optional guardrails.

export const meta = {
    id: 'curved_belt_section',
    name: 'Curved Belt Section',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'conveyor_transport'],
    sceneTags: ['conveyor', 'belt', 'curved', 'factory', 'machinery', 'industrial', 'logistics', 'automation'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'factory_steel', 'clean_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beltWidth: { type: 'number', group: 'proportion', default: 0.85, min: 0.65, max: 1.05, step: 0.1 },
        rollerCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasGuardRails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Amber 90-Deg Curve',
            values: { colorway: 'hazard_amber', accentColor: '', beltWidth: 0.85, rollerCount: 8, hasGuardRails: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open-Rail Curve',
            values: { colorway: 'factory_steel', accentColor: '', beltWidth: 0.65, rollerCount: 6, hasGuardRails: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Wide-Belt Curve',
            values: { colorway: 'clean_teal', accentColor: '', beltWidth: 1.05, rollerCount: 10, hasGuardRails: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Active Belt',
            values: { colorway: 'hazard_amber', accentColor: '#00E5FF', beltWidth: 0.95, rollerCount: 8, hasGuardRails: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Steel Express Curve',
            values: { colorway: 'factory_steel', accentColor: '#FF9E2C', beltWidth: 0.75, rollerCount: 10, hasGuardRails: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['straight_belt_section', 'conveyor_diverter_gate', 'industrial_robotic_arm', 'pallet_loading_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'factory_steel', 'clean_teal'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beltWidth = clamp(options.beltWidth, 0.65, 1.05, 0.85);
    const rollerCount = clampInt(options.rollerCount, 6, 10, 8);
    const hasGuardRails = options.hasGuardRails !== undefined ? Boolean(options.hasGuardRails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beltWidth, rollerCount, hasGuardRails, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { frame: '#D98C2B', trim: '#3A414A', steel: '#B8C4D0', belt: '#2A2F37', foot: '#22262E', glow: '#3FB950' },
        factory_steel: { frame: '#4D5968', trim: '#2E343D', steel: '#C6D1DC', belt: '#282D34', foot: '#1F232A', glow: '#FF9E2C' },
        clean_teal: { frame: '#2E6E65', trim: '#343C46', steel: '#DCE4EC', belt: '#2A3038', foot: '#232830', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rMidVal = 1.05 * S;
    const beltWVal = beltWidth * S;
    const L = strictLayout({
        S,
        rMid: rMidVal,
        beltW: beltWVal,
        rIn: rMidVal - beltWVal * 0.5,
        rOut: rMidVal + beltWVal * 0.5,
        cx: -rMidVal * 0.58,
        cz: -rMidVal * 0.58,
        deckY: 0.78 * S,
        railH: 0.16 * S,
        railThick: 0.068 * S,
        rRoller: 0.056 * S,
        rMotor: 0.125 * S,
        rBeacon: 0.048 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matFrame = makeMat('mat_conv_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_conv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82,
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_conv_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRollerX = makeMat('mat_conv_roller_x', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRollerZ = makeMat('mat_conv_roller_z', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBelt = makeMat('mat_conv_belt', 'primary_surface', {
        color: pal.belt, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    registerMaterialEffect(matBelt, { scrollUV: [0.35, 0] });
    const matFoot = makeMat('mat_conv_foot', 'stone_mineral', {
        color: pal.foot, roughness: 0.88, metalness: 0.04
    });
    const matEstop = makeMat('mat_conv_estop', 'cloth_accent', {
        color: '#D63838', roughness: 0.18, metalness: 0.08
    });
    const matGlow = makeMat('mat_conv_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conv_frame) matByName.mat_conv_frame.color.set(p.frame);
        if (matByName.mat_conv_trim) matByName.mat_conv_trim.color.set(p.trim);
        if (matByName.mat_conv_steel) matByName.mat_conv_steel.color.set(p.steel);
        if (matByName.mat_conv_roller_x) matByName.mat_conv_roller_x.color.set(p.steel);
        if (matByName.mat_conv_roller_z) matByName.mat_conv_roller_z.color.set(p.steel);
        if (matByName.mat_conv_belt) matByName.mat_conv_belt.color.set(p.belt);
        if (matByName.mat_conv_beacon) {
            matByName.mat_conv_beacon.color.set(g);
            setDayEmissive(matByName.mat_conv_beacon, g, 0.30);
            setNightEmissive(matByName.mat_conv_beacon, g, 1.55);
        }
    });

    const arcPoint = (r, theta) => [L.cx + r * Math.cos(theta), L.cz + r * Math.sin(theta)];
    const makeArcSlabGeo = (rInner, rOuter, heightY, bevel, segs = 20, t0 = 0, t1 = Math.PI * 0.5) => {
        const n = lodSeg(segs, 10);
        const pts = [];
        for (let i = 0; i <= n; i++) {
            const t = t0 + (t1 - t0) * (i / n);
            pts.push(arcPoint(rOuter, t));
        }
        for (let i = n; i >= 0; i--) {
            const t = t0 + (t1 - t0) * (i / n);
            pts.push(arcPoint(rInner, t));
        }
        const geo = makeBeveledExtrude(pts, heightY, bevel, { axis: 'z', bevelSegments: 2 });
        geo.rotateX(Math.PI * 0.5);
        return geo;
    };

    // Primary Curved Structure: Under-Bed Pan, Moving Belt, Outer & Inner Side Rails
    const bedPan = markNamedPart(makeMesh(
        'conveyor_bed_pan',
        makeArcSlabGeo(L.rIn + 0.004 * S, L.rOut - 0.004 * S, 0.056 * S, 0.008 * S, 20),
        matTrim
    ));
    bedPan.position.y = L.deckY - 0.052 * S;
    animGroup.add(bedPan);

    const rubberBelt = markNamedPart(makeMesh(
        'conveyor_rubber_belt',
        makeArcSlabGeo(L.rIn + 0.016 * S, L.rOut - 0.016 * S, 0.036 * S, 0.008 * S, 22),
        matBelt
    ));
    rubberBelt.position.y = L.deckY;
    animGroup.add(rubberBelt);

    const outerRail = markNamedPart(makeMesh(
        'conveyor_frame_outer',
        bakeConvexEdgeHighlight(makeArcSlabGeo(L.rOut, L.rOut + L.railThick, L.railH, 0.014 * S, 22)),
        matFrame
    ));
    outerRail.position.y = L.deckY - 0.018 * S;
    animGroup.add(outerRail);

    const innerRail = markNamedPart(makeMesh(
        'conveyor_frame_inner',
        bakeConvexEdgeHighlight(makeArcSlabGeo(L.rIn - L.railThick, L.rIn, L.railH, 0.014 * S, 18)),
        matFrame
    ));
    innerRail.position.y = L.deckY - 0.018 * S;
    animGroup.add(innerRail);

    const outerRubStrip = makeMesh(
        'conveyor_outer_rub_strip',
        makeArcSlabGeo(L.rOut + L.railThick + 0.002 * S, L.rOut + L.railThick + 0.016 * S, 0.044 * S, 0.006 * S, 20, 0.03, Math.PI * 0.5 - 0.03),
        matSteel
    );
    outerRubStrip.position.y = L.deckY - 0.018 * S;
    animGroup.add(outerRubStrip);

    // Belt Radial Friction Cleats & Under-Belt Tapered Curve Rollers
    const cleatW = (L.beltW - 0.07 * S);
    const cleatGeo = makeRoundedBox(cleatW, 0.022 * S, 0.024 * S, 0.006 * S, 1, L.smoothness);
    const taperRollerGeo = makeLatheProfile([
        [0, -L.beltW * 0.52],
        [0.024 * S, -L.beltW * 0.52],
        [0.028 * S, -L.beltW * 0.44],
        [0.046 * S, L.beltW * 0.44],
        [0.024 * S, L.beltW * 0.52],
        [0, L.beltW * 0.52]
    ], lodSeg(12, 8));
    taperRollerGeo.rotateZ(-Math.PI * 0.5);

    for (let i = 0; i < rollerCount; i++) {
        const u = (i + 0.5) / rollerCount;
        const theta = u * Math.PI * 0.5;
        const [px, pz] = arcPoint(L.rMid, theta);

        const cleat = makeMesh(`conveyor_belt_cleat_${i + 1}`, cleatGeo, matTrim);
        cleat.position.set(px, L.deckY + 0.018 * S, pz);
        cleat.rotation.y = -theta;
        animGroup.add(cleat);

        const roller = makeMesh(`conveyor_taper_roller_${i + 1}`, taperRollerGeo, matSteel);
        roller.position.set(px, L.deckY - 0.088 * S, pz);
        roller.rotation.y = -theta;
        animGroup.add(roller);
    }
    cleatGeo.dispose();
    taperRollerGeo.dispose();

    // Rotary Mechanism 1: Entry Motorized Drive Roller (rotor_pivot, X-axis)
    const entryRollerPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.cx + L.rMid, L.deckY - 0.022 * S, L.cz - 0.012 * S], {
        role: 'drive_roller', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rLen = L.beltW + 0.04 * S;
    const driveRollerGeo = makeLatheProfile([
        [0, -rLen * 0.5], [L.rRoller * 0.72, -rLen * 0.5],
        [L.rRoller, -rLen * 0.44], [L.rRoller, rLen * 0.44],
        [L.rRoller * 0.72, rLen * 0.5], [0, rLen * 0.5]
    ], lodSeg(16, 10));
    driveRollerGeo.rotateZ(Math.PI * 0.5);
    entryRollerPivot.add(markNamedPart(makeMesh('conveyor_drive_roller_x', driveRollerGeo, matRollerX)));
    driveRollerGeo.dispose();

    const driveSprocketGeo = makeBeveledExtrude(makeCogPoints(12, L.rRoller * 1.48, L.rRoller * 1.15, 0.46), 0.036 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 });
    const driveSprocket = makeMesh('conveyor_drive_sprocket', driveSprocketGeo, matRollerX);
    driveSprocket.position.set(L.beltW * 0.5 + L.railThick + 0.028 * S, 0, 0);
    entryRollerPivot.add(driveSprocket);
    driveSprocketGeo.dispose();

    // Rotary Mechanism 2: Exit Idler Roller (gear_pivot, Z-axis)
    const exitRollerPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.cx - 0.012 * S, L.deckY - 0.022 * S, L.cz + L.rMid], {
        role: 'idler_roller', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const idlerRollerGeo = makeLatheProfile([
        [0, -rLen * 0.5], [L.rRoller * 0.72, -rLen * 0.5],
        [L.rRoller, -rLen * 0.44], [L.rRoller, rLen * 0.44],
        [L.rRoller * 0.72, rLen * 0.5], [0, rLen * 0.5]
    ], lodSeg(16, 10));
    idlerRollerGeo.rotateX(Math.PI * 0.5);
    exitRollerPivot.add(markNamedPart(makeMesh('conveyor_idler_roller_z', idlerRollerGeo, matRollerZ)));
    idlerRollerGeo.dispose();

    // Bearing Pillow Blocks at Entry & Exit Ends
    const pillowGeo = makeRoundedBox(0.068 * S, 0.11 * S, 0.11 * S, 0.014 * S, 2, L.smoothness);
    for (const sgn of [-1, 1]) {
        const pbEntry = makeMesh(`conveyor_bearing_entry_${sgn > 0 ? 'out' : 'in'}`, pillowGeo, matTrim);
        pbEntry.position.set(L.cx + L.rMid + sgn * (L.beltW * 0.5 + L.railThick * 0.5), L.deckY - 0.022 * S, L.cz - 0.012 * S);
        animGroup.add(pbEntry);

        const pbExit = makeMesh(`conveyor_bearing_exit_${sgn > 0 ? 'out' : 'in'}`, pillowGeo, matTrim);
        pbExit.position.set(L.cx - 0.012 * S, L.deckY - 0.022 * S, L.cz + L.rMid + sgn * (L.beltW * 0.5 + L.railThick * 0.5));
        pbExit.rotation.y = Math.PI * 0.5;
        animGroup.add(pbExit);
    }
    pillowGeo.dispose();

    // Heavy H-Frame Support Legs, Footpads & Cross-Bracing (3 Radial Stations)
    const legAngles = [0.09, Math.PI * 0.25, Math.PI * 0.5 - 0.09];
    const legH = L.deckY - L.railH * 0.42;
    const legPostGeo = makeRoundedBox(0.072 * S, legH, 0.072 * S, 0.014 * S, 2, L.smoothness);
    const footPadGeo = makeRoundedBox(0.16 * S, 0.042 * S, 0.16 * S, 0.012 * S, 2, L.smoothness);
    const footCollarGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.045 * S], [0.036 * S, 0.065 * S], [0, 0.065 * S]], 10);
    const legAnchorsOuter = [];
    const legAnchorsInner = [];

    for (let i = 0; i < legAngles.length; i++) {
        const theta = legAngles[i];
        const [ix, iz] = arcPoint(L.rIn - L.railThick * 0.5, theta);
        const [ox, oz] = arcPoint(L.rOut + L.railThick * 0.5, theta);
        legAnchorsInner.push([ix, 0.22 * S, iz]);
        legAnchorsOuter.push([ox, 0.22 * S, oz]);

        for (const [tag, px, pz] of [['in', ix, iz], ['out', ox, oz]]) {
            const post = makeMesh(`conveyor_leg_${i + 1}_${tag}`, legPostGeo, matTrim);
            post.position.set(px, 0.038 * S + legH * 0.5, pz);
            post.rotation.y = -theta;
            animGroup.add(post);

            const pad = makeMesh(`conveyor_footpad_${i + 1}_${tag}`, footPadGeo, matFoot);
            pad.position.set(px, 0.021 * S, pz);
            pad.rotation.y = -theta;
            animGroup.add(pad);

            const collar = makeMesh(`conveyor_footcollar_${i + 1}_${tag}`, footCollarGeo, matSteel);
            collar.position.set(px, 0.036 * S, pz);
            animGroup.add(collar);
        }

        makeStrutBetween(
            `conveyor_crossbar_${i + 1}`,
            [ix, 0.22 * S, iz],
            [ox, 0.22 * S, oz],
            [0.028 * S, 0.028 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    legPostGeo.dispose();
    footPadGeo.dispose();
    footCollarGeo.dispose();

    // Longitudinal Lower Tie-Bars between Leg Stations
    for (let i = 0; i < legAnchorsOuter.length - 1; i++) {
        makeStrutBetween(`conveyor_tie_outer_${i + 1}`, legAnchorsOuter[i], legAnchorsOuter[i + 1], 0.022 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`conveyor_tie_inner_${i + 1}`, legAnchorsInner[i], legAnchorsInner[i + 1], 0.020 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    }

    // Asymmetric Hero Focal Accent 1: Outer-Entry Electric Drive Motor + Finned Gearbox + Chain Guard
    const motorTheta = 0.08;
    const [mx, mz] = arcPoint(L.rOut + L.railThick + 0.16 * S, motorTheta);
    const motorY = L.deckY - 0.15 * S;

    const motorGroup = markNamedPart(K.makeGroup('conveyor_drive_motor_unit'));
    motorGroup.position.set(mx, motorY, mz);
    motorGroup.rotation.y = -motorTheta;
    animGroup.add(motorGroup);

    const motorBodyGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rMotor * 0.72, -0.18 * S],
        [L.rMotor, -0.14 * S], [L.rMotor, 0.14 * S],
        [L.rMotor * 0.85, 0.18 * S], [0, 0.18 * S]
    ], lodSeg(14, 10));
    motorBodyGeo.rotateX(Math.PI * 0.5);
    motorGroup.add(markNamedPart(makeMesh('conveyor_motor_housing', motorBodyGeo, matTrim)));
    motorBodyGeo.dispose();

    const motorFinGeo = new THREE.TorusGeometry(L.rMotor * 1.03, 0.011 * S, 6, 14);
    for (let f = -2; f <= 2; f++) {
        const fin = makeMesh(`conveyor_motor_fin_${f + 3}`, motorFinGeo, matFrame);
        fin.position.set(0, 0, f * 0.048 * S);
        motorGroup.add(fin);
    }
    motorFinGeo.dispose();

    const motorJunction = makeMesh('conveyor_motor_junction', makeRoundedBox(0.11 * S, 0.075 * S, 0.12 * S, 0.012 * S, 2, L.smoothness), matFrame);
    motorJunction.position.set(0, L.rMotor + 0.028 * S, 0);
    motorGroup.add(motorJunction);

    const chainGuard = markNamedPart(makeMesh('conveyor_chain_guard', makeRoundedBox(0.085 * S, 0.24 * S, 0.14 * S, 0.018 * S, 2, L.smoothness), matFrame));
    chainGuard.position.set(-0.08 * S, 0.065 * S, -0.12 * S);
    motorGroup.add(chainGuard);

    const motorBracket = makeMesh('conveyor_motor_bracket', makeRoundedBox(0.18 * S, 0.048 * S, 0.22 * S, 0.010 * S, 1, L.smoothness), matTrim);
    motorBracket.position.set(-0.10 * S, -L.rMotor * 0.75, 0);
    motorGroup.add(motorBracket);

    // Asymmetric Hero Focal Accent 2: Inner-Mid Control Console, Speed Gauge, E-Stop & Status Beacon
    const ctrlTheta = Math.PI * 0.25;
    const [ctrlX, ctrlZ] = arcPoint(L.rIn - L.railThick - 0.13 * S, ctrlTheta);
    const ctrlGroup = markNamedPart(K.makeGroup('conveyor_control_console'));
    ctrlGroup.position.set(ctrlX, 0, ctrlZ);
    ctrlGroup.rotation.y = Math.PI * 0.75;
    animGroup.add(ctrlGroup);

    const ctrlPost = makeMesh('conveyor_ctrl_post', makeRoundedBox(0.068 * S, L.deckY + 0.18 * S, 0.068 * S, 0.012 * S, 2, L.smoothness), matTrim);
    ctrlPost.position.set(0, (L.deckY + 0.18 * S) * 0.5, 0);
    const ctrlFoot = makeMesh('conveyor_ctrl_foot', makeRoundedBox(0.18 * S, 0.038 * S, 0.18 * S, 0.010 * S, 2, L.smoothness), matFoot);
    ctrlFoot.position.set(0, 0.019 * S, 0);
    const ctrlBox = markNamedPart(makeMesh('conveyor_ctrl_cabinet', bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.34 * S, 0.16 * S, 0.026 * S, 0.022 * S, 0.012 * S, { face: '+z' })), matTrim));
    ctrlBox.position.set(0, L.deckY + 0.14 * S, 0.03 * S);
    ctrlGroup.add(ctrlPost, ctrlFoot, ctrlBox);

    // Link control post to inner rail with horizontal conduit strut
    const [railLinkX, railLinkZ] = arcPoint(L.rIn - L.railThick * 0.4, ctrlTheta);
    makeStrutBetween('conveyor_ctrl_conduit', [ctrlX, L.deckY - 0.02 * S, ctrlZ], [railLinkX, L.deckY - 0.02 * S, railLinkZ], 0.024 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

    // Circular Belt Speed Gauge Decal on Control Cabinet
    const matSpeedGauge = makeCanvasDecal('mat_conv_speed_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.8, Math.PI * 1.9); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('conveyor_speed_gauge', ctrlBox, matSpeedGauge, [0.15 * S, 0.15 * S], {
        face: '+z', shape: 'circle', insideRecess: true, recessDepth: 0.022 * S,
        offsetUV: [0, 0.045 * S], surfaceOffset: 0.005 * S, parent: ctrlGroup
    });

    const estopCollar = makeMesh('conveyor_estop_collar', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S], [0, 0.018 * S]], 12), matFrame);
    estopCollar.rotation.x = Math.PI * 0.5;
    estopCollar.position.set(-0.06 * S, L.deckY + 0.03 * S, 0.095 * S);
    const estopCap = makeMesh('conveyor_estop_button', new THREE.SphereGeometry(0.028 * S, 10, 8), matEstop);
    estopCap.scale.set(1, 1, 0.65);
    estopCap.position.set(-0.06 * S, L.deckY + 0.03 * S, 0.118 * S);
    ctrlGroup.add(estopCollar, estopCap);

    // Status Beacon Mast atop Control Cabinet
    const beaconBase = makeMesh('conveyor_beacon_base', makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.032 * S], [0.040 * S, 0.052 * S], [0, 0.052 * S]], 10), matTrim);
    beaconBase.position.set(0, L.deckY + 0.30 * S, 0.03 * S);
    const beaconDome = markNamedPart(makeMesh('conveyor_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matGlow, false));
    beaconDome.position.set(0, L.deckY + 0.37 * S, 0.03 * S);
    ctrlGroup.add(beaconBase, beaconDome);

    // Hazard Caution Plate mounted on Outer Side Rail Midpoint (t = 45 deg)
    const [hzX, hzZ] = arcPoint(L.rOut + L.railThick + 0.014 * S, Math.PI * 0.25);
    const hazardPlate = makeMesh('conveyor_hazard_plate', makeRoundedBox(0.32 * S, 0.105 * S, 0.018 * S, 0.004 * S, 1, L.smoothness), matTrim);
    hazardPlate.position.set(hzX, L.deckY - 0.018 * S, hzZ);
    hazardPlate.rotation.y = Math.PI * 0.25;
    animGroup.add(hazardPlate);

    const matHazardDecal = makeCanvasDecal('mat_conv_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B1F26';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 20, 0);
            ctx2d.lineTo(sx - 20, h); ctx2d.lineTo(sx - 40, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.fillRect(w * 0.18, h * 0.22, w * 0.64, h * 0.56);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BELT-90', w * 0.5, h * 0.62, w * 0.58);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('conveyor_hazard_decal', hazardPlate, matHazardDecal, [0.29 * S, 0.088 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Optional Structure: Curved Stainless Safety Guardrails + Stanchions + Optical Gate
    if (hasGuardRails) {
        const railY = L.deckY + 0.135 * S;
        const nPts = lodSeg(16, 10);
        const outerPts = [];
        const innerPts = [];
        for (let i = 0; i <= nPts; i++) {
            const t = (i / nPts) * Math.PI * 0.5;
            const [ox, oz] = arcPoint(L.rOut + L.railThick * 0.45, t);
            const [ix, iz] = arcPoint(L.rIn - L.railThick * 0.45, t);
            outerPts.push([ox, railY, oz]);
            innerPts.push([ix, railY, iz]);
        }
        const outerGuard = markNamedPart(makeMesh('conveyor_guardrail_outer', makeTaperedTube(outerPts, 0.018 * S, lodSeg(18, 10), 8, { profile: 'round' }), matSteel));
        const innerGuard = markNamedPart(makeMesh('conveyor_guardrail_inner', makeTaperedTube(innerPts, 0.018 * S, lodSeg(14, 8), 8, { profile: 'round' }), matSteel));
        animGroup.add(outerGuard, innerGuard);

        const stanchionGeo = makeRoundedBox(0.032 * S, 0.16 * S, 0.032 * S, 0.006 * S, 1, L.smoothness);
        for (let i = 0; i < 4; i++) {
            const t = 0.05 + (i / 3) * (Math.PI * 0.5 - 0.10);
            const [ox, oz] = arcPoint(L.rOut + L.railThick * 0.45, t);
            const stOut = makeMesh(`conveyor_guard_post_out_${i + 1}`, stanchionGeo, matTrim);
            stOut.position.set(ox, L.deckY + 0.072 * S, oz);
            stOut.rotation.y = -t;
            animGroup.add(stOut);
        }
        for (let i = 0; i < 3; i++) {
            const t = 0.08 + (i / 2) * (Math.PI * 0.5 - 0.16);
            const [ix, iz] = arcPoint(L.rIn - L.railThick * 0.45, t);
            const stIn = makeMesh(`conveyor_guard_post_in_${i + 1}`, stanchionGeo, matTrim);
            stIn.position.set(ix, L.deckY + 0.072 * S, iz);
            stIn.rotation.y = -t;
            animGroup.add(stIn);
        }
        stanchionGeo.dispose();

        // Exit Optical Gate Sensor Pods
        const gateT = Math.PI * 0.5 - 0.10;
        const podGeo = makeRoundedBox(0.048 * S, 0.082 * S, 0.054 * S, 0.010 * S, 1, L.smoothness);
        const ledGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (const [tag, rPos] of [['out', L.rOut + L.railThick * 0.45], ['in', L.rIn - L.railThick * 0.45]]) {
            const [gx, gz] = arcPoint(rPos, gateT);
            const pod = makeMesh(`conveyor_sensor_pod_${tag}`, podGeo, matTrim);
            pod.position.set(gx, railY + 0.032 * S, gz);
            pod.rotation.y = -gateT;
            const led = makeMesh(`conveyor_sensor_led_${tag}`, ledGeo, matGlow, false);
            led.position.set(gx, railY + 0.074 * S, gz);
            animGroup.add(pod, led);
        }
        podGeo.dispose();
        ledGeo.dispose();
    }

    // Standard Modular Conveyor / Machinery Ports & Analytical Collider
    addSocket('port_a', animGroup, [L.cx + L.rMid, L.deckY, L.cz], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.cx, L.deckY, L.cz + L.rMid], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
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