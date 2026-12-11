// Asset: cement_mixer | Pack: construction | OpenPoly3D V1.0 Recipe
// Portable jobsite rotary cement mixer with tilted spinning drum, ring gear, A-frame chassis, and rear motor housing.
// Rig: rotary_mechanism (drum_tilt_pivot -> drum_tilt_offset -> rotor_pivot) | Sub-Archetype: 16C_precision_machinery

export const meta = {
    id: 'cement_mixer',
    name: 'Portable Cement Mixer',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'construction_equipment', 'pipe_ports'],
    sceneTags: ['cement_mixer', 'concrete', 'construction', 'machinery', 'industrial', 'jobsite'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_orange', options: ['safety_orange', 'caterpillar_yellow', 'site_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasPourWheel: { type: 'boolean', group: 'structure', default: true },
        hasMotorHood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Safety Orange Standard',
            values: { colorway: 'safety_orange', accentColor: '', drumSize: 1.0, hasPourWheel: true, hasMotorHood: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Electric Unit',
            values: { colorway: 'site_blue', accentColor: '', drumSize: 0.85, hasPourWheel: false, hasMotorHood: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Jobsite Pro',
            values: { colorway: 'caterpillar_yellow', accentColor: '', drumSize: 1.18, hasPourWheel: true, hasMotorHood: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Beacon',
            values: { colorway: 'safety_orange', accentColor: '#00E5FF', drumSize: 1.05, hasPourWheel: true, hasMotorHood: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Motor Heavy Drum',
            values: { colorway: 'caterpillar_yellow', accentColor: '#FF9E2C', drumSize: 1.1, hasPourWheel: true, hasMotorHood: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['construction_wheelbarrow', 'portable_site_generator', 'plate_compactor', 'concrete_bag_pallet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_orange', 'caterpillar_yellow', 'site_blue'], 'safety_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumSize = clamp(options.drumSize, 0.85, 1.18, 1.0);
    const hasPourWheel = options.hasPourWheel !== undefined ? Boolean(options.hasPourWheel) : true;
    const hasMotorHood = options.hasMotorHood !== undefined ? Boolean(options.hasMotorHood) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drumSize, hasPourWheel, hasMotorHood, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_orange: { drum: '#E86A1F', hood: '#D95D16', frame: '#323842', gear: '#B8C4D0', rubber: '#262A30', glow: '#FF9E2C' },
        caterpillar_yellow: { drum: '#E5A81B', hood: '#D49812', frame: '#2E333B', gear: '#C2CCD6', rubber: '#24282E', glow: '#FF9E2C' },
        site_blue: { drum: '#2F6FD6', hood: '#255AB2', frame: '#353C46', gear: '#C4CED8', rubber: '#252930', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        drumSize,
        rWheel: 0.21 * S,
        tireW: 0.095 * S,
        axleY: 0.21 * S,
        axleZ: -0.34 * S,
        wheelTrackHalf: 0.49 * S,
        railHalfX: 0.34 * S,
        frameY: 0.24 * S,
        frontFootZ: 0.56 * S,
        rearFrameZ: -0.58 * S,
        yokeHalfX: 0.44 * S,
        trunnionY: 0.86 * S,
        trunnionZ: 0.06 * S,
        rDrum: 0.35 * S * drumSize,
        drumLen: 0.92 * S * drumSize,
        drumTiltRad: -0.46,
        rHandwheel: 0.24 * S,
        rGauge: 0.068 * S,
        tubeR: 0.030 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matDrum = makeMat('mat_mixer_drum', 'primary_surface', {
        color: pal.drum, roughness: 0.34, metalness: 0.22, hdrMetalness: 0.38,
        aoAxis: 'radial_z', weathering: 'subtle'
    });
    const matHood = makeMat('mat_mixer_hood', 'primary_surface', {
        color: pal.hood, roughness: 0.38, metalness: 0.20, hdrMetalness: 0.35,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_mixer_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.72,
        weathering: 'subtle'
    });
    const matGear = makeMat('mat_mixer_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_mixer_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_mixer_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matConcrete = makeMat('mat_mixer_concrete', 'stone_mineral', {
        color: '#8C929A', roughness: 0.86, metalness: 0.02,
        microKind: 'stone', aoAxis: 'radial_z'
    });
    const matStopRed = makeMat('mat_mixer_estop', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.32, metalness: 0.08
    });
    const matGlow = makeMat('mat_mixer_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mixer_drum) matByName.mat_mixer_drum.color.set(p.drum);
        if (matByName.mat_mixer_hood) matByName.mat_mixer_hood.color.set(p.hood);
        if (matByName.mat_mixer_frame) matByName.mat_mixer_frame.color.set(p.frame);
        if (matByName.mat_mixer_gear) matByName.mat_mixer_gear.color.set(p.gear);
        if (matByName.mat_mixer_beacon) {
            matByName.mat_mixer_beacon.color.set(g);
            setDayEmissive(matByName.mat_mixer_beacon, g, 0.28);
            setNightEmissive(matByName.mat_mixer_beacon, g, 1.55);
        }
    });

    const chassisGroup = animGroup;

    // 1. Tubular Steel Chassis, Stabilizer Legs & Tow Handle
    const axleBeam = markNamedPart(makeStrutBetween(
        'mixer_rear_axle',
        [-L.wheelTrackHalf, L.axleY, L.axleZ],
        [L.wheelTrackHalf, L.axleY, L.axleZ],
        0.028 * S, matChrome, { embed: 0.02 * S, radialSeg: lodSeg(10, 6), parent: chassisGroup }
    ));
    void axleBeam;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `mixer_rail_${tag}`,
            [sgn * L.railHalfX, L.frameY, L.rearFrameZ],
            [sgn * L.railHalfX, L.frameY, L.frontFootZ],
            L.tubeR, matFrame, { embed: 0.02 * S, radialSeg: lodSeg(10, 6), parent: chassisGroup }
        );

        const axleBlock = makeMesh(
            `mixer_axle_block_${tag}`,
            makeRoundedBox(0.08 * S, 0.09 * S, 0.09 * S, 0.014 * S, 1, L.smooth),
            matFrame
        );
        axleBlock.position.set(sgn * L.railHalfX, L.axleY + 0.015 * S, L.axleZ);
        chassisGroup.add(axleBlock);

        // Front stabilizer leg & rubber foot
        makeStrutBetween(
            `mixer_front_leg_${tag}`,
            [sgn * L.railHalfX, L.frameY, L.frontFootZ - 0.05 * S],
            [sgn * L.railHalfX, 0.032 * S, L.frontFootZ],
            0.026 * S, matFrame, { embed: 0.018 * S, radialSeg: lodSeg(8, 6), parent: chassisGroup }
        );
        const footPad = makeMesh(
            `mixer_rubber_foot_${tag}`,
            makeRoundedBox(0.11 * S, 0.045 * S, 0.14 * S, 0.012 * S, 1, 2.5),
            matRubber
        );
        footPad.position.set(sgn * L.railHalfX, 0.0225 * S, L.frontFootZ);
        chassisGroup.add(footPad);

        // Tow handle arm
        makeStrutBetween(
            `mixer_tow_arm_${tag}`,
            [sgn * (L.railHalfX - 0.04 * S), L.frameY, L.frontFootZ - 0.02 * S],
            [sgn * 0.22 * S, L.frameY + 0.05 * S, L.frontFootZ + 0.24 * S],
            0.020 * S, matFrame, { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: chassisGroup }
        );
    }

    // Crossbars (offset slightly in Y to avoid coplanar overlap with rails)
    makeStrutBetween('mixer_cross_rear', [-L.railHalfX, L.frameY + 0.006 * S, L.rearFrameZ + 0.04 * S], [L.railHalfX, L.frameY + 0.006 * S, L.rearFrameZ + 0.04 * S], 0.024 * S, matFrame, { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: chassisGroup });
    makeStrutBetween('mixer_cross_mid', [-L.railHalfX, L.frameY - 0.006 * S, L.trunnionZ], [L.railHalfX, L.frameY - 0.006 * S, L.trunnionZ], 0.024 * S, matFrame, { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: chassisGroup });
    makeStrutBetween('mixer_cross_front', [-L.railHalfX, L.frameY + 0.006 * S, L.frontFootZ - 0.05 * S], [L.railHalfX, L.frameY + 0.006 * S, L.frontFootZ - 0.05 * S], 0.024 * S, matFrame, { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: chassisGroup });
    makeStrutBetween('mixer_front_foot_tie', [-L.railHalfX, 0.095 * S, L.frontFootZ - 0.015 * S], [L.railHalfX, 0.095 * S, L.frontFootZ - 0.015 * S], 0.020 * S, matFrame, { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: chassisGroup });
    markNamedPart(makeStrutBetween('mixer_tow_grip', [-0.24 * S, L.frameY + 0.05 * S, L.frontFootZ + 0.24 * S], [0.24 * S, L.frameY + 0.05 * S, L.frontFootZ + 0.24 * S], 0.026 * S, matRubber, { embed: 0.015 * S, radialSeg: lodSeg(10, 6), parent: chassisGroup }));

    // 2. Chunky Jobsite Transport Wheels (geometry-local X-axis for radial_x AO)
    const tireProf = [
        [0.10 * S, -L.tireW * 0.44],
        [L.rWheel * 0.86, -L.tireW * 0.48],
        [L.rWheel, -L.tireW * 0.36],
        [L.rWheel, L.tireW * 0.36],
        [L.rWheel * 0.86, L.tireW * 0.48],
        [0.10 * S, L.tireW * 0.44],
        [0.10 * S, -L.tireW * 0.44]
    ];
    const tireGeo = makeLatheProfile(tireProf, lodSeg(18, 12));
    tireGeo.rotateZ(Math.PI * 0.5);

    const rimProf = [
        [0, -L.tireW * 0.34],
        [0.115 * S, -L.tireW * 0.34],
        [0.125 * S, -L.tireW * 0.22],
        [0.125 * S, L.tireW * 0.22],
        [0.115 * S, L.tireW * 0.34],
        [0, L.tireW * 0.34]
    ];
    const rimGeo = makeLatheProfile(rimProf, lodSeg(14, 10));
    rimGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.044 * S, 0.032 * S], [0, 0.036 * S]], lodSeg(10, 8));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wheelGroup = new THREE.Group();
        wheelGroup.name = `mixer_wheel_${tag}`;
        wheelGroup.position.set(sgn * L.wheelTrackHalf, L.axleY, L.axleZ);
        wheelGroup.add(markNamedPart(makeMesh(`mixer_tire_${tag}`, tireGeo, matRubber)));
        wheelGroup.add(makeMesh(`mixer_rim_${tag}`, rimGeo, matDrum));

        const cap = makeMesh(`mixer_hub_cap_${tag}`, hubCapGeo, matChrome);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.tireW * 0.30), 0, 0);
        wheelGroup.add(cap);
        chassisGroup.add(wheelGroup);
    }
    tireGeo.dispose();
    rimGeo.dispose();
    hubCapGeo.dispose();

    // 3. Twin A-Frame Drum Stanchions & Trunnion Pillow Blocks
    const pillowGeo = makeLatheProfile([
        [0, -0.055 * S], [0.072 * S, -0.055 * S], [0.080 * S, -0.025 * S],
        [0.080 * S, 0.025 * S], [0.072 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(12, 8));
    pillowGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `mixer_stanchion_fwd_${tag}`,
            [sgn * L.railHalfX, L.frameY, L.trunnionZ + 0.28 * S],
            [sgn * L.yokeHalfX, L.trunnionY, L.trunnionZ],
            0.028 * S, matFrame, { embed: 0.022 * S, radialSeg: lodSeg(10, 6), parent: chassisGroup }
        );
        makeStrutBetween(
            `mixer_stanchion_aft_${tag}`,
            [sgn * L.railHalfX, L.frameY, L.trunnionZ - 0.28 * S],
            [sgn * L.yokeHalfX, L.trunnionY, L.trunnionZ],
            0.028 * S, matFrame, { embed: 0.022 * S, radialSeg: lodSeg(10, 6), parent: chassisGroup }
        );
        makeStrutBetween(
            `mixer_stanchion_brace_${tag}`,
            [sgn * (L.railHalfX + 0.05 * S), L.frameY + 0.30 * S, L.trunnionZ + 0.14 * S],
            [sgn * (L.railHalfX + 0.05 * S), L.frameY + 0.30 * S, L.trunnionZ - 0.14 * S],
            0.018 * S, matFrame, { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: chassisGroup }
        );

        const pillow = markNamedPart(makeMesh(`mixer_trunnion_pillow_${tag}`, pillowGeo, matFrame));
        pillow.position.set(sgn * L.yokeHalfX, L.trunnionY, L.trunnionZ);
        chassisGroup.add(pillow);
    }
    pillowGeo.dispose();

    // Circular RPM / Pressure Gauge on +X Stanchion (asymmetric focal accent)
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [L.rGauge * 0.90, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(16, 10));
    gaugeBodyGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('mixer_rpm_gauge_body', gaugeBodyGeo, matChrome));
    gaugeBody.position.set(L.yokeHalfX + 0.015 * S, L.trunnionY - 0.19 * S, L.trunnionZ + 0.09 * S);
    chassisGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_mixer_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E86A1F';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    const gaugeDialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('mixer_rpm_gauge_face', gaugeBody, matGaugeDial, [gaugeDialDiam, gaugeDialDiam], {
        face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: chassisGroup
    });

    // 4. Rear Motor Deck & Engine Cowling / Open Electric Motor
    const motorDeck = markNamedPart(makeMesh(
        'mixer_motor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.048 * S, 0.42 * S, 0.012 * S, 2, L.smooth)),
        matFrame
    ));
    motorDeck.position.set(0, L.frameY + 0.036 * S, -0.44 * S);
    chassisGroup.add(motorDeck);

    const motorUnitGroup = new THREE.Group();
    motorUnitGroup.name = 'mixer_motor_assembly';
    chassisGroup.add(motorUnitGroup);

    if (hasMotorHood) {
        const hoodMesh = markNamedPart(makeMesh(
            'mixer_motor_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.38 * S, 0.34 * S, 0.042 * S, 2, L.smooth)),
            matHood
        ));
        hoodMesh.position.set(0, L.frameY + 0.24 * S, -0.44 * S);
        motorUnitGroup.add(hoodMesh);

        // Recessed side ventilation bays
        for (const sgn of [-1, 1]) {
            const vent = makeMesh(
                `mixer_hood_vent_${sgn > 0 ? 'l' : 'r'}`,
                makeRecessedPanel(0.032 * S, 0.20 * S, 0.22 * S, 0.022 * S, 0.016 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matFrame
            );
            vent.position.set(sgn * (0.27 * S + 0.006 * S), L.frameY + 0.24 * S, -0.44 * S);
            motorUnitGroup.add(vent);
        }

        // Back-3/4 Hazard & Spec Decal Plate
        const matSpecPlate = makeCanvasDecal('mat_mixer_spec_plate', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E232B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#E5A81B';
            for (let i = -2; i < 10; i++) {
                ctx2d.beginPath();
                ctx2d.moveTo(i * 64, 0);
                ctx2d.lineTo(i * 64 + 32, 0);
                ctx2d.lineTo(i * 64 + 8, 34);
                ctx2d.lineTo(i * 64 - 24, 34);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('MIX-350', w * 0.5, h * 0.54, w * 0.86);
            ctx2d.fillStyle = '#E5A81B';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('CAUTION: ROTATING DRUM', w * 0.5, h * 0.82, w * 0.88);
        }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });
        mountSurfaceDecal('mixer_rear_spec_decal', hoodMesh, matSpecPlate, [0.36 * S, 0.18 * S], {
            face: '-z', surfaceOffset: 0.005 * S, parent: motorUnitGroup
        });

        // Asymmetric Top Warning Beacon (+X side of hood)
        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, 0.032 * S], [0.038 * S, 0.045 * S], [0, 0.045 * S]], lodSeg(12, 8));
        const beaconBase = makeMesh('mixer_beacon_base', beaconBaseGeo, matFrame);
        beaconBase.position.set(0.16 * S, L.frameY + 0.42 * S, -0.44 * S);
        const beaconDome = markNamedPart(makeMesh('mixer_warning_beacon', new THREE.SphereGeometry(0.048 * S, 12, 10), matGlow, false));
        beaconDome.position.set(0.16 * S, L.frameY + 0.48 * S, -0.44 * S);
        motorUnitGroup.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();

        // Asymmetric Exhaust Pipe (-X side of hood)
        const exhaustGeo = makeTaperedTube([
            [-0.25 * S, L.frameY + 0.34 * S, -0.48 * S],
            [-0.33 * S, L.frameY + 0.38 * S, -0.50 * S],
            [-0.34 * S, L.frameY + 0.52 * S, -0.51 * S],
            [-0.37 * S, L.frameY + 0.56 * S, -0.54 * S]
        ], [0.022 * S, 0.022 * S, 0.024 * S, 0.020 * S], lodSeg(12, 8), lodSeg(8, 6));
        motorUnitGroup.add(markNamedPart(makeMesh('mixer_exhaust_pipe', exhaustGeo, matChrome)));
        exhaustGeo.dispose();

        // E-Stop Control Box (+X rear corner)
        const ctrlBox = makeMesh('mixer_control_box', makeRoundedBox(0.10 * S, 0.12 * S, 0.07 * S, 0.012 * S, 1, 2.5), matFrame);
        ctrlBox.position.set(0.24 * S, L.frameY + 0.28 * S, -0.26 * S);
        const eStopBtn = makeMesh('mixer_estop_button', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.028 * S, 0.024 * S], [0.026 * S, 0.036 * S], [0, 0.038 * S]], 10), matStopRed);
        eStopBtn.rotation.x = Math.PI * 0.5;
        eStopBtn.position.set(0.24 * S, L.frameY + 0.30 * S, -0.22 * S);
        const statusLed = makeMesh('mixer_power_led', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
        statusLed.position.set(0.24 * S, L.frameY + 0.245 * S, -0.224 * S);
        motorUnitGroup.add(ctrlBox, eStopBtn, statusLed);
    } else {
        // Exposed Finned Electric Motor & Belt Pulley Guard
        const motorBarrelGeo = makeLatheProfile([
            [0, -0.17 * S], [0.11 * S, -0.17 * S], [0.13 * S, -0.13 * S],
            [0.13 * S, 0.13 * S], [0.11 * S, 0.17 * S], [0, 0.17 * S]
        ], lodSeg(14, 10));
        motorBarrelGeo.rotateZ(Math.PI * 0.5);
        const motorBarrel = markNamedPart(makeMesh('mixer_electric_motor', motorBarrelGeo, matHood));
        motorBarrel.position.set(-0.04 * S, L.frameY + 0.19 * S, -0.44 * S);
        motorUnitGroup.add(motorBarrel);
        motorBarrelGeo.dispose();

        const finGeo = makeRoundedBox(0.018 * S, 0.28 * S, 0.28 * S, 0.005 * S, 1, 2.5);
        for (let f = -2; f <= 2; f++) {
            const fin = makeMesh(`mixer_motor_fin_${f + 3}`, finGeo, matFrame);
            fin.position.set(-0.04 * S + f * 0.052 * S, L.frameY + 0.19 * S, -0.44 * S);
            motorUnitGroup.add(fin);
        }
        finGeo.dispose();

        const jBox = makeMesh('mixer_motor_junction', makeRoundedBox(0.11 * S, 0.07 * S, 0.11 * S, 0.012 * S, 1, 2.5), matFrame);
        jBox.position.set(-0.04 * S, L.frameY + 0.35 * S, -0.44 * S);
        const beltGuard = makeMesh('mixer_belt_guard', makeRoundedBox(0.07 * S, 0.24 * S, 0.34 * S, 0.022 * S, 2, 2.4), matHood);
        beltGuard.position.set(0.18 * S, L.frameY + 0.24 * S, -0.34 * S);
        const openLed = makeMesh('mixer_open_motor_led', new THREE.SphereGeometry(0.016 * S, 8, 6), matGlow, false);
        openLed.position.set(-0.04 * S, L.frameY + 0.39 * S, -0.44 * S);
        motorUnitGroup.add(jBox, beltGuard, openLed);
    }

    // Drive Shaft Strut bridging motor deck up toward drum cradle
    makeStrutBetween(
        'mixer_drive_conduit',
        [0, L.frameY + 0.18 * S, -0.36 * S],
        [0, L.trunnionY - 0.32 * S, L.trunnionZ - 0.22 * S],
        0.022 * S, matFrame, { embed: 0.03 * S, radialSeg: lodSeg(8, 6), parent: chassisGroup }
    );

    // 5. Articulated Drum Tilt Pivot -> Offset Group -> Cradle Yoke
    const drumTiltPivot = markNamedPart(mountPivotAtLocal('drum_tilt_pivot', chassisGroup, [0, L.trunnionY, L.trunnionZ], {
        role: 'drum_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 55] }
    }));
    const drumTiltOffset = makeOffsetGroup(drumTiltPivot, 'drum_tilt_offset', { rot: [L.drumTiltRad, 0, 0] });

    const cradleRearZ = -L.drumLen * 0.56;
    const yokeArmX = L.rDrum + 0.068 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Trunnion stub spanning from pillow block to U-yoke corner
        makeStrutBetween(
            `mixer_trunnion_stub_${tag}`,
            [sgn * (L.yokeHalfX + 0.02 * S), 0, 0],
            [sgn * yokeArmX, 0, 0],
            0.028 * S, matChrome, { embed: 0.02 * S, radialSeg: lodSeg(10, 6), parent: drumTiltOffset }
        );
        // Side cradle arm sweeping back to rear bearing housing
        makeStrutBetween(
            `mixer_yoke_arm_${tag}`,
            [sgn * yokeArmX, 0, 0.02 * S],
            [sgn * yokeArmX, 0, cradleRearZ + 0.06 * S],
            0.028 * S, matFrame, { embed: 0.022 * S, radialSeg: lodSeg(10, 6), parent: drumTiltOffset }
        );
        makeStrutBetween(
            `mixer_yoke_rear_${tag}`,
            [sgn * yokeArmX, 0, cradleRearZ + 0.06 * S],
            [0, 0, cradleRearZ],
            0.028 * S, matFrame, { embed: 0.024 * S, radialSeg: lodSeg(10, 6), parent: drumTiltOffset }
        );
    }

    // Rear Drum Spindle Bearing Housing
    const spindleHousingGeo = makeLatheProfile([
        [0, -0.07 * S], [0.088 * S, -0.07 * S], [0.098 * S, 0],
        [0.082 * S, 0.09 * S], [0, 0.09 * S]
    ], lodSeg(14, 10));
    spindleHousingGeo.rotateX(Math.PI * 0.5);
    const spindleHousing = markNamedPart(makeMesh('mixer_spindle_housing', spindleHousingGeo, matFrame));
    spindleHousing.position.set(0, 0, cradleRearZ);
    drumTiltOffset.add(spindleHousing);
    spindleHousingGeo.dispose();

    // Optional Side Tilt Handwheel + Ratchet Lock + Discharge Chute
    if (hasPourWheel) {
        const wheelX = L.yokeHalfX + 0.095 * S;
        makeStrutBetween(
            'mixer_handwheel_shaft',
            [L.yokeHalfX - 0.02 * S, 0, 0],
            [wheelX + 0.02 * S, 0, 0],
            0.024 * S, matChrome, { embed: 0.015 * S, radialSeg: lodSeg(10, 6), parent: drumTiltOffset }
        );
        const hwRimGeo = new THREE.TorusGeometry(L.rHandwheel, 0.020 * S, 8, lodSeg(20, 14));
        hwRimGeo.rotateY(Math.PI * 0.5);
        const hwRim = markNamedPart(makeMesh('mixer_tilt_handwheel', hwRimGeo, matFrame));
        hwRim.position.set(wheelX, 0, 0);
        drumTiltOffset.add(hwRim);
        hwRimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.022 * S, L.rHandwheel * 1.94, 0.024 * S, 0.006 * S, 1, 2.5);
        for (let k = 0; k < 2; k++) {
            const sp = makeMesh(`mixer_handwheel_spoke_${k + 1}`, spokeGeo, matFrame);
            sp.position.set(wheelX, 0, 0);
            sp.rotation.x = k * Math.PI * 0.5;
            drumTiltOffset.add(sp);
        }
        spokeGeo.dispose();

        const hwKnob = makeMesh('mixer_handwheel_knob', makeRoundedBox(0.08 * S, 0.032 * S, 0.032 * S, 0.010 * S, 1, 2.5), matRubber);
        hwKnob.position.set(wheelX + 0.045 * S, L.rHandwheel, 0);
        drumTiltOffset.add(hwKnob);

        // Ratchet lock gear plate beside +X trunnion
        const ratchetGeo = makeBeveledExtrude(makeCogPoints(12, 0.115 * S, 0.092 * S, 0.45), 0.024 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 });
        const ratchet = makeMesh('mixer_tilt_ratchet', ratchetGeo, matGear);
        ratchet.position.set(L.yokeHalfX + 0.052 * S, 0, 0);
        drumTiltOffset.add(ratchet);
        ratchetGeo.dispose();

        // Lower discharge splash chute mounted on front frame
        const chutePts = [
            [-0.22 * S, 0.08 * S], [-0.18 * S, 0], [0.18 * S, 0], [0.22 * S, 0.08 * S],
            [0.19 * S, 0.09 * S], [0.15 * S, 0.022 * S], [-0.15 * S, 0.022 * S], [-0.19 * S, 0.09 * S]
        ];
        const chuteGeo = makeBeveledExtrude(chutePts, 0.24 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 });
        const chute = markNamedPart(makeMesh('mixer_discharge_chute', chuteGeo, matHood));
        chute.position.set(0, L.frameY + 0.035 * S, L.frontFootZ - 0.06 * S);
        chute.rotation.x = 0.24;
        chassisGroup.add(chute);
        chuteGeo.dispose();
    }

    // 6. Spinning Mixing Drum (rotor_pivot at local [0, 0, 0] inside drumTiltOffset)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', drumTiltOffset, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const zBot = -L.drumLen * 0.46;
    const zBellyA = -L.drumLen * 0.24;
    const zBellyB = -L.drumLen * 0.02;
    const zMouth = L.drumLen * 0.52;
    const rMouth = L.rDrum * 0.58;

    // Watertight hollow-mouth pear drum lathe profile (revolved around Y, then rotated +90° X to +Z)
    const drumProfile = [
        [0, zBot],
        [L.rDrum * 0.42, zBot],
        [L.rDrum * 0.84, zBot + L.drumLen * 0.09],
        [L.rDrum, zBellyA],
        [L.rDrum, zBellyB],
        [L.rDrum * 0.88, L.drumLen * 0.22],
        [rMouth, zMouth - 0.035 * S],
        [rMouth * 1.07, zMouth],
        [rMouth * 0.94, zMouth + 0.012 * S],
        [rMouth * 0.88, zMouth - 0.03 * S],
        [L.rDrum * 0.88, zBellyB],
        [L.rDrum * 0.88, zBellyA],
        [L.rDrum * 0.40, zBot + 0.06 * S],
        [0, zBot + 0.055 * S]
    ];
    const drumGeo = makeLatheProfile(drumProfile, lodSeg(24, 16));
    drumGeo.rotateX(Math.PI * 0.5);
    const drumMesh = markNamedPart(makeMesh('mixer_rotating_drum', drumGeo, matDrum));
    rotorPivot.add(drumMesh);
    drumGeo.dispose();

    // Exterior Cast-Iron Ring Gear around drum belly (aoAxis: 'radial_z')
    const ringGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(28, L.rDrum + 0.032 * S, L.rDrum - 0.005 * S, 0.48),
        0.068 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const ringGear = markNamedPart(makeMesh('mixer_drum_ring_gear', ringGearGeo, matGear));
    ringGear.position.set(0, 0, (zBellyA + zBellyB) * 0.5);
    rotorPivot.add(ringGear);
    ringGearGeo.dispose();

    // Raised Belly Seam Band & Rivets (chunky 1.5x vinyl hardware)
    const bandGeo = new THREE.TorusGeometry(L.rDrum + 0.008 * S, 0.014 * S, 8, lodSeg(24, 16));
    const bandMesh = makeMesh('mixer_drum_seam_band', bandGeo, matFrame);
    bandMesh.position.set(0, 0, zBellyB + 0.025 * S);
    rotorPivot.add(bandMesh);
    bandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 6, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const riv = makeMesh(`mixer_drum_rivet_${i + 1}`, rivetGeo, matChrome);
        riv.position.set(Math.cos(ang) * (L.rDrum + 0.012 * S), Math.sin(ang) * (L.rDrum + 0.012 * S), zBellyB + 0.025 * S);
        rotorPivot.add(riv);
    }
    rivetGeo.dispose();

    // Internal Helical Mixing Paddles (visible inside open drum mouth)
    const paddleGeo = makeRoundedBox(0.032 * S, L.rDrum * 0.44, L.drumLen * 0.54, 0.008 * S, 1, 2.5);
    for (let p = 0; p < 2; p++) {
        const ang = p * Math.PI;
        const paddle = markNamedPart(makeMesh(`mixer_inner_paddle_${p + 1}`, paddleGeo, matGear));
        paddle.position.set(Math.cos(ang) * (L.rDrum * 0.62), Math.sin(ang) * (L.rDrum * 0.62), L.drumLen * 0.06);
        paddle.rotation.z = ang + Math.PI * 0.5;
        paddle.rotation.y = (p === 0 ? 1 : -1) * 0.28;
        rotorPivot.add(paddle);
    }
    paddleGeo.dispose();

    // Wet Concrete Mix Blob seated inside drum bowl
    const mixGeo = makeSmoothBlob(L.rDrum * 0.66, { wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.1, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.72, seed: 19 });
    const mixMesh = markNamedPart(makeMesh('mixer_concrete_batch', mixGeo, matConcrete));
    mixMesh.position.set(0, 0, zBellyA + 0.08 * S);
    rotorPivot.add(mixMesh);
    mixGeo.dispose();

    // Rear Spindle Shaft bridging drum bottom to cradle bearing
    makeStrutBetween(
        'mixer_drum_spindle',
        [0, 0, zBot + 0.02 * S],
        [0, 0, cradleRearZ],
        0.044 * S, matChrome, { embed: 0.02 * S, radialSeg: lodSeg(12, 8), parent: rotorPivot }
    );

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', chassisGroup, [-0.36 * S, L.frameY + 0.18 * S, -0.44 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', drumTiltOffset, [0, 0, zMouth + 0.04 * S], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(chassisGroup, { name: 'col_mixer_chassis', type: 'box', parentNode: chassisGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_mixer_drum', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    addAutoCollider(motorUnitGroup, { name: 'col_mixer_motor', type: 'box', parentNode: chassisGroup, layer: 'mechanism' });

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