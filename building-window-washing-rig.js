// Asset: building_window_washing_rig | Pack: construction | OpenPoly3D V1.0 Recipe
// Blueprint: Suspended BMU window-washing gondola cradle with dual traction hoist gears,
// operator control console, facade guide rollers, overhead debris canopy, and cleaning kit.

export const meta = {
    id: 'building_window_washing_rig',
    name: 'Building Window Washing Rig',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'work_platform'],
    sceneTags: ['construction', 'gondola', 'window_washer', 'hoist', 'scaffold', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'steel_municipal', 'industrial_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        platformWidth: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.0, step: 0.3 },
        hasOverheadCanopy: { type: 'boolean', group: 'structure', default: true },
        hasCleaningKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Hazard Gondola',
            values: { colorway: 'hazard_yellow', accentColor: '', platformWidth: 2.4, hasOverheadCanopy: true, hasCleaningKit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Cradle',
            values: { colorway: 'steel_municipal', accentColor: '', platformWidth: 1.8, hasOverheadCanopy: false, hasCleaningKit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Dual-Operator Rig',
            values: { colorway: 'industrial_orange', accentColor: '', platformWidth: 3.0, hasOverheadCanopy: true, hasCleaningKit: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Illuminated',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', platformWidth: 2.4, hasOverheadCanopy: true, hasCleaningKit: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Municipal Service Rig',
            values: { colorway: 'steel_municipal', accentColor: '#FF9E2C', platformWidth: 2.1, hasOverheadCanopy: false, hasCleaningKit: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rooftop_davit_crane_anchor', 'industrial_pressure_washer_cart', 'scissor_lift_platform', 'construction_safety_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'steel_municipal', 'industrial_orange'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const platformWidth = clamp(options.platformWidth, 1.8, 3.0, 2.4);
    const hasOverheadCanopy = options.hasOverheadCanopy !== undefined ? Boolean(options.hasOverheadCanopy) : true;
    const hasCleaningKit = options.hasCleaningKit !== undefined ? Boolean(options.hasCleaningKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, platformWidth, hasOverheadCanopy, hasCleaningKit, nightMode, scale: S });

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
        hazard_yellow: { frame: '#E5A823', aluminum: '#C4CDD6', darkSteel: '#343B44', gear: '#D4A24C', rubber: '#262A30', bucket: '#2B7AC9', glow: '#FF9E2C' },
        steel_municipal: { frame: '#3B6E9C', aluminum: '#CFD8E0', darkSteel: '#2E3540', gear: '#B8C4D0', rubber: '#252930', bucket: '#E07A2F', glow: '#00E5FF' },
        industrial_orange: { frame: '#D95D2B', aluminum: '#C2CBD4', darkSteel: '#323842', gear: '#D4A24C', rubber: '#24282E', bucket: '#3B8C5A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckW = platformWidth * S;
    const L = strictLayout({
        S,
        deckW,
        halfW: deckW * 0.5,
        deckD: 0.86 * S,
        halfD: 0.43 * S,
        footH: 0.10 * S,
        deckH: 0.14 * S,
        deckCenterY: 0.16 * S,
        deckTopY: 0.23 * S,
        toeH: 0.16 * S,
        midRailY: 0.72 * S,
        topRailY: 1.22 * S,
        stirrupX: deckW * 0.5 + 0.12 * S,
        hoistY: 1.38 * S,
        sheaveY: 1.88 * S,
        shackleY: 2.24 * S,
        canopyY: 2.02 * S,
        rPost: 0.028 * S,
        rRail: 0.020 * S,
        rGear: 0.18 * S,
        rDrum: 0.105 * S,
        rSheave: 0.095 * S,
        rRoller: 0.095 * S,
        rBucketTop: 0.155 * S,
        rBucketBot: 0.115 * S,
        hasOverheadCanopy,
        hasCleaningKit
    });

    const sm = roleProfile.smoothness || 2.4;
    const matFrame = makeMat('mat_rig_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.38, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matAluminum = makeMat('mat_rig_aluminum', 'secondary_trim', {
        color: pal.aluminum, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matDarkSteel = makeMat('mat_rig_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matGear = makeMat('mat_rig_hoist_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_rig_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBucket = makeMat('mat_rig_bucket', 'cloth_accent', {
        color: pal.bucket, roughness: 0.46, metalness: 0.04
    });
    const matWater = makeMat('mat_rig_soapy_water', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12
    });
    const matPolycarb = makeMat('mat_rig_canopy_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matStopRed = makeMat('mat_rig_stop_red', 'cloth_accent', {
        color: '#D63844', roughness: 0.34, metalness: 0.06
    });
    const matGlow = makeMat('mat_rig_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rig_frame) matByName.mat_rig_frame.color.set(p.frame);
        if (matByName.mat_rig_aluminum) matByName.mat_rig_aluminum.color.set(p.aluminum);
        if (matByName.mat_rig_dark_steel) matByName.mat_rig_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_rig_hoist_gear) matByName.mat_rig_hoist_gear.color.set(p.gear);
        if (matByName.mat_rig_bucket) matByName.mat_rig_bucket.color.set(p.bucket);
        if (matByName.mat_rig_beacon) {
            matByName.mat_rig_beacon.color.set(g);
            setDayEmissive(matByName.mat_rig_beacon, g, 0.32);
            setNightEmissive(matByName.mat_rig_beacon, g, 1.65);
        }
    });

    // ---- 1. Grounded Rubber Bumper Casters & Main Aluminum Platform Deck ----
    const footGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.025 * S], [0.056 * S, 0.075 * S],
        [0.064 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    const footPadX = L.halfW - 0.16 * S;
    const footPadZ = L.halfD - 0.13 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`rig_bumper_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * footPadX, 0, sz * footPadZ);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const deckChassis = markNamedPart(makeMesh(
        'rig_platform_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.024 * S, 2, sm)),
        matAluminum
    ));
    deckChassis.position.set(0, L.deckCenterY, 0);
    animGroup.add(deckChassis);

    const underBeamGeo = makeRoundedBox(L.deckW - 0.14 * S, 0.055 * S, 0.065 * S, 0.01 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const beam = makeMesh(`rig_under_beam_${sz > 0 ? 'f' : 'b'}`, underBeamGeo, matDarkSteel);
        beam.position.set(0, L.deckCenterY - L.deckH * 0.5 - 0.015 * S, sz * (L.halfD - 0.13 * S));
        animGroup.add(beam);
    }
    underBeamGeo.dispose();

    const treadCount = Math.max(5, Math.round(platformWidth * 3));
    const treadStep = (L.deckW - 0.34 * S) / (treadCount - 1);
    const treadGeo = makeRoundedBox(0.048 * S, 0.018 * S, L.deckD - 0.14 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < treadCount; i++) {
        const tx = -(L.deckW - 0.34 * S) * 0.5 + i * treadStep;
        const rib = makeMesh(`rig_deck_tread_${i + 1}`, treadGeo, matDarkSteel);
        rib.position.set(tx, L.deckTopY + 0.005 * S, 0);
        animGroup.add(rib);
    }
    treadGeo.dispose();

    // ---- 2. Perimeter Toe-Boards (Kick Plates) & Hazard Decals ----
    const toeFront = markNamedPart(makeMesh(
        'rig_toe_board_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.02 * S, L.toeH, 0.036 * S, 0.008 * S, 1, 2.5)),
        matFrame
    ));
    toeFront.position.set(0, L.deckTopY + L.toeH * 0.5 - 0.012 * S, L.halfD + 0.004 * S);
    animGroup.add(toeFront);

    const toeBack = markNamedPart(makeMesh(
        'rig_toe_board_back',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.02 * S, L.toeH, 0.036 * S, 0.008 * S, 1, 2.5)),
        matFrame
    ));
    toeBack.position.set(0, L.deckTopY + L.toeH * 0.5 - 0.012 * S, -(L.halfD + 0.004 * S));
    animGroup.add(toeBack);

    const toeSideGeo = makeRoundedBox(0.036 * S, L.toeH, L.deckD - 0.036 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const toeSide = makeMesh(`rig_toe_board_${sx > 0 ? 'l' : 'r'}`, toeSideGeo, matFrame);
        toeSide.position.set(sx * (L.halfW + 0.004 * S), L.deckTopY + L.toeH * 0.5 - 0.012 * S, 0);
        animGroup.add(toeSide);
    }
    toeSideGeo.dispose();

    const matHazardStrip = makeCanvasDecal('mat_rig_hazard_strip', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8B224';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2229';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW - h * 0.65, h);
            ctx2d.lineTo(x - h * 0.65, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.30, h * 0.16, w * 0.40, h * 0.68);
        ctx2d.strokeStyle = '#E8B224';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.31, h * 0.20, w * 0.38, h * 0.60);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MAX LOAD 500 KG', w * 0.5, h * 0.52, w * 0.34);
    }, { width: 512, height: 96, roughness: 0.52 });
    mountSurfaceDecal('rig_hazard_decal_front', toeFront, matHazardStrip, [L.deckW * 0.88, L.toeH * 0.72], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('rig_hazard_decal_back', toeBack, matHazardStrip, [L.deckW * 0.88, L.toeH * 0.72], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 3. Tubular Safety Guardrail Cage ----
    const postXs = [-L.halfW + 0.06 * S, 0, L.halfW - 0.06 * S];
    const postZs = [-L.halfD + 0.05 * S, L.halfD - 0.05 * S];
    for (let xi = 0; xi < postXs.length; xi++) {
        for (let zi = 0; zi < postZs.length; zi++) {
            const px = postXs[xi];
            const pz = postZs[zi];
            makeStrutBetween(
                `rig_rail_post_${xi}_${zi}`,
                [px, L.deckTopY - 0.015 * S, pz],
                [px, L.topRailY, pz],
                L.rPost,
                matAluminum,
                { embed: 0.01 * S, radialSeg: 10, parent: animGroup }
            );
            const cap = makeMesh(`rig_post_cap_${xi}_${zi}`, new THREE.SphereGeometry(L.rPost * 1.06, 8, 6), matDarkSteel);
            cap.position.set(px, L.topRailY + 0.004 * S, pz);
            animGroup.add(cap);
        }
    }

    const railSpanX = L.halfW - 0.06 * S;
    const railSpanZ = L.halfD - 0.05 * S;
    for (const [tag, ry] of [['top', L.topRailY - 0.02 * S], ['mid', L.midRailY]]) {
        for (const [zTag, pz] of [['f', railSpanZ], ['b', -railSpanZ]]) {
            makeStrutBetween(`rig_rail_${tag}_${zTag}`, [-railSpanX, ry, pz], [railSpanX, ry, pz], L.rRail, matFrame, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
        }
        for (const [xTag, px] of [['l', -railSpanX], ['r', railSpanX]]) {
            makeStrutBetween(`rig_rail_${tag}_side_${xTag}`, [px, ry, -railSpanZ], [px, ry, railSpanZ], L.rRail, matFrame, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
        }
    }

    // ---- 4. Dual Side A-Frame Hoist Stirrup Towers & Traction Winches ----
    const cogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 })
    );
    const drumGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rDrum * 1.24, -0.095 * S], [L.rDrum * 1.24, -0.075 * S],
        [L.rDrum, -0.075 * S], [L.rDrum, 0.075 * S], [L.rDrum * 1.24, 0.075 * S],
        [L.rDrum * 1.24, 0.095 * S], [0, 0.095 * S]
    ], 16);
    drumGeo.rotateX(Math.PI * 0.5);

    const sheaveGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rSheave, -0.042 * S], [L.rSheave, -0.022 * S],
        [L.rSheave * 0.72, 0], [L.rSheave, 0.022 * S], [L.rSheave, 0.042 * S],
        [0, 0.042 * S]
    ], 14);
    sheaveGeo.rotateX(Math.PI * 0.5);

    const shackleRingGeo = new THREE.TorusGeometry(0.052 * S, 0.016 * S, 8, 14);
    const hoistHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.32 * S, 0.025 * S, 2, sm));
    const motorCapGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.02 * S], [0.105 * S, 0.16 * S],
        [0.088 * S, 0.19 * S], [0, 0.19 * S]
    ], 12);

    const matDialGauge = makeCanvasDecal('mat_rig_load_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.75, Math.PI * 1.85); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 1.85, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 12, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.1 });

    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        const sx = sgn * L.stirrupX;
        const deckEdgeX = sgn * (L.halfW - 0.04 * S);

        // Stirrup base saddle bolted to deck side
        const saddle = makeMesh(`rig_stirrup_saddle_${sideTag}`, makeRoundedBox(0.18 * S, 0.16 * S, 0.56 * S, 0.018 * S, 1, 2.5), matDarkSteel);
        saddle.position.set(sgn * (L.halfW + 0.04 * S), L.deckCenterY + 0.02 * S, 0);
        animGroup.add(saddle);

        // A-frame twin slanted legs from deck saddle up to upper yoke
        for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
            makeStrutBetween(
                `rig_stirrup_leg_${sideTag}_${zTag}`,
                [deckEdgeX + sgn * 0.06 * S, L.deckCenterY + 0.02 * S, sz * (L.halfD - 0.10 * S)],
                [sx, L.sheaveY, sz * 0.075 * S],
                0.032 * S,
                matFrame,
                { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
            );
        }

        // Cross-tie brace at hoist height
        makeStrutBetween(
            `rig_stirrup_tie_${sideTag}`,
            [sx, L.hoistY, -0.22 * S],
            [sx, L.hoistY, 0.22 * S],
            0.024 * S,
            matDarkSteel,
            { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );

        // Traction hoist gearbox housing
        const housing = markNamedPart(makeMesh(`rig_hoist_housing_${sideTag}`, hoistHousingGeo, matDarkSteel));
        housing.position.set(sx, L.hoistY, -0.02 * S);
        animGroup.add(housing);

        // Side electric drive motor cylinder mounted outward
        const motor = makeMesh(`rig_hoist_motor_${sideTag}`, motorCapGeo, matFrame);
        motor.rotation.z = -sgn * Math.PI * 0.5;
        motor.position.set(sx + sgn * 0.11 * S, L.hoistY, -0.02 * S);
        animGroup.add(motor);

        // Load tension gauge bezel + circular decal on outer-front of left hoist
        if (sideTag === 'l') {
            const gaugeHost = makeMesh('rig_gauge_body_l', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0, 0.04 * S]], 16), matAluminum);
            gaugeHost.rotation.x = Math.PI * 0.5;
            gaugeHost.position.set(sx - 0.02 * S, L.hoistY + 0.18 * S, 0.10 * S);
            animGroup.add(gaugeHost);
            mountSurfaceDecal('rig_load_gauge_decal', gaugeHost, matDialGauge, [0.115 * S, 0.115 * S], {
                face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
            });
        }

        // Rotary hoist traction gear + cable drum pivot (left = gear_pivot, right = rotor_pivot)
        const pivotName = sideTag === 'l' ? 'gear_pivot' : 'rotor_pivot';
        const hoistPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx, L.hoistY, 0.185 * S], {
            role: 'hoist_winch_drive',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: sideTag === 'l' ? 14 : -14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gearMesh = markNamedPart(makeMesh(`rig_hoist_gear_${sideTag}`, cogGeo, matGear));
        gearMesh.position.set(0, 0, 0.045 * S);
        const drumMesh = makeMesh(`rig_hoist_drum_${sideTag}`, drumGeo, matGear);
        drumMesh.position.set(0, 0, -0.035 * S);
        const axleCap = makeMesh(`rig_hoist_cap_${sideTag}`, new THREE.CylinderGeometry(0.055 * S, 0.055 * S, 0.16 * S, 10), matDarkSteel);
        axleCap.rotation.x = Math.PI * 0.5;
        hoistPivot.add(gearMesh, drumMesh, axleCap);

        // Upper pulley yoke & grooved sheave wheel
        const yoke = makeMesh(`rig_sheave_yoke_${sideTag}`, makeRoundedBox(0.18 * S, 0.18 * S, 0.22 * S, 0.02 * S, 1, 2.5), matDarkSteel);
        yoke.position.set(sx, L.sheaveY, 0);
        animGroup.add(yoke);

        const sheave = makeMesh(`rig_upper_sheave_${sideTag}`, sheaveGeo, matAluminum);
        sheave.position.set(sx, L.sheaveY + 0.02 * S, 0.02 * S);
        animGroup.add(sheave);

        // Twin tensioned braided steel hoist cables rising from winch to upper rigging shackle
        makeStrutBetween(`rig_hoist_cable_main_${sideTag}`, [sx, L.hoistY + 0.12 * S, 0.10 * S], [sx, L.shackleY, 0.02 * S], 0.013 * S, matAluminum, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`rig_hoist_cable_safety_${sideTag}`, [sx, L.hoistY + 0.10 * S, -0.08 * S], [sx, L.shackleY - 0.04 * S, -0.05 * S], 0.010 * S, matDarkSteel, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

        // Forged top rigging collar & shackle ring
        const collar = makeMesh(`rig_cable_collar_${sideTag}`, makeLatheProfile([[0, 0], [0.042 * S, 0], [0.034 * S, 0.09 * S], [0, 0.09 * S]], 10), matDarkSteel);
        collar.position.set(sx, L.shackleY - 0.04 * S, 0.02 * S);
        const shackle = makeMesh(`rig_cable_shackle_${sideTag}`, shackleRingGeo, matGear);
        shackle.position.set(sx, L.shackleY + 0.075 * S, 0.02 * S);
        animGroup.add(collar, shackle);
    }

    cogGeo.dispose();
    drumGeo.dispose();
    sheaveGeo.dispose();
    shackleRingGeo.dispose();
    hoistHousingGeo.dispose();
    motorCapGeo.dispose();

    // ---- 5. Asymmetric Operator Control Console (+Z Front Rail) & Safety Beacon ----
    const consoleX = 0.28 * S;
    const consoleBox = markNamedPart(makeMesh(
        'rig_control_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.34 * S, 0.22 * S, 0.035 * S, 0.025 * S, 0.014 * S, { upAxis: '+z' })),
        matDarkSteel
    ));
    consoleBox.position.set(consoleX, L.topRailY - 0.14 * S, L.halfD + 0.08 * S);
    animGroup.add(consoleBox);

    // Mounting clamps bridging console to front rail
    makeStrutBetween('rig_console_clamp_l', [consoleX - 0.14 * S, L.topRailY - 0.02 * S, railSpanZ], [consoleX - 0.14 * S, L.topRailY - 0.02 * S, L.halfD + 0.04 * S], 0.02 * S, matAluminum, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('rig_console_clamp_r', [consoleX + 0.14 * S, L.topRailY - 0.02 * S, railSpanZ], [consoleX + 0.14 * S, L.topRailY - 0.02 * S, L.halfD + 0.04 * S], 0.02 * S, matAluminum, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

    const matConsoleUI = makeCanvasDecal('mat_rig_console_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#10151C';
        ctx2d.fillRect(24, 24, w - 48, h * 0.36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(24, 24, w - 48, h * 0.36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BMU HOIST SYNC OK', w * 0.5, 76, w - 72);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.beginPath(); ctx2d.arc(w * 0.25, h * 0.68, 22, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#E5A823';
        ctx2d.beginPath(); ctx2d.arc(w * 0.50, h * 0.68, 22, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#D63844';
        ctx2d.beginPath(); ctx2d.arc(w * 0.75, h * 0.68, 26, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#CFD8E0';
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText('UP', w * 0.25, h * 0.88, 70);
        ctx2d.fillText('LEVEL', w * 0.50, h * 0.88, 80);
        ctx2d.fillText('E-STOP', w * 0.75, h * 0.88, 90);
    }, { width: 384, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('rig_console_decal', consoleBox, matConsoleUI, [0.33 * S, 0.25 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.025 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Physical red Emergency Stop mushroom button & joystick on top of console
    const eStopStem = makeMesh('rig_estop_stem', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.04 * S, 8), matAluminum);
    eStopStem.position.set(consoleX + 0.11 * S, L.topRailY + 0.04 * S, L.halfD + 0.08 * S);
    const eStopCap = makeMesh('rig_estop_cap', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.042 * S, 0.018 * S], [0.032 * S, 0.032 * S], [0, 0.032 * S]], 12), matStopRed);
    eStopCap.position.set(consoleX + 0.11 * S, L.topRailY + 0.055 * S, L.halfD + 0.08 * S);
    const joyStick = makeMesh('rig_hoist_joystick', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.012 * S, 0.08 * S], [0.026 * S, 0.105 * S], [0, 0.118 * S]], 10), matRubber);
    joyStick.position.set(consoleX - 0.10 * S, L.topRailY + 0.025 * S, L.halfD + 0.08 * S);
    animGroup.add(eStopStem, eStopCap, joyStick);

    // Asymmetric Strobe Safety Beacon on right stirrup yoke
    const beaconX = L.stirrupX;
    const beaconBase = makeMesh('rig_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.045 * S], [0.048 * S, 0.065 * S], [0, 0.065 * S]], 12), matDarkSteel);
    beaconBase.position.set(beaconX, L.sheaveY + 0.085 * S, 0.06 * S);
    const beaconDome = markNamedPart(makeMesh('rig_safety_beacon', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.050 * S, 0.075 * S], [0.032 * S, 0.105 * S], [0, 0.112 * S]], 12), matGlow, false));
    beaconDome.position.set(beaconX, L.sheaveY + 0.145 * S, 0.06 * S);
    animGroup.add(beaconBase, beaconDome);

    // ---- 6. Back-3/4 Details (-Z): Facade Guide Rollers & Rear Junction Box ----
    const rollerGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rRoller, -0.055 * S], [L.rRoller * 1.04, 0],
        [L.rRoller, 0.055 * S], [0, 0.055 * S]
    ], 14);
    for (const [rTag, sgn] of [['l', -1], ['r', 1]]) {
        const rx = sgn * (L.halfW - 0.24 * S);
        makeStrutBetween(
            `rig_roller_arm_${rTag}`,
            [rx, L.deckCenterY + 0.01 * S, -L.halfD + 0.04 * S],
            [rx, L.deckCenterY + 0.01 * S, -(L.halfD + 0.16 * S)],
            0.026 * S,
            matDarkSteel,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        const roller = markNamedPart(makeMesh(`rig_facade_roller_${rTag}`, rollerGeo, matRubber));
        roller.position.set(rx, L.deckCenterY + 0.01 * S, -(L.halfD + 0.16 * S));
        animGroup.add(roller);
        const rollerHub = makeMesh(`rig_roller_hub_${rTag}`, new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.125 * S, 10), matFrame);
        rollerHub.position.set(rx, L.deckCenterY + 0.01 * S, -(L.halfD + 0.16 * S));
        animGroup.add(rollerHub);
    }
    rollerGeo.dispose();

    // Rear electrical junction box
    const jBox = markNamedPart(makeMesh('rig_rear_junction_box', makeRoundedBox(0.32 * S, 0.28 * S, 0.14 * S, 0.018 * S, 1, 2.5), matDarkSteel));
    jBox.position.set(0.36 * S, L.midRailY - 0.08 * S, -(L.halfD + 0.05 * S));
    animGroup.add(jBox);

    const matVoltDecal = makeCanvasDecal('mat_rig_volt_warn', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8B224';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#181C22';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('240V HOIST', w * 0.5, h * 0.44, w - 40);
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CAUTION', w * 0.5, h * 0.74, w - 40);
    }, { width: 256, height: 192, roughness: 0.5 });
    mountSurfaceDecal('rig_volt_decal', jBox, matVoltDecal, [0.24 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 7. Optional Structure: Overhead Safety Debris Canopy ----
    let canopyGroup = null;
    if (L.hasOverheadCanopy) {
        canopyGroup = makeMesh(
            'rig_canopy_visor',
            bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.30 * S, 0.036 * S, L.deckD + 0.16 * S, 0.012 * S, 1, 2.4)),
            matPolycarb
        );
        canopyGroup.position.set(0, L.canopyY, 0);
        animGroup.add(canopyGroup);

        // Perimeter canopy frame rails & support risers from stirrup yokes
        const cHalfW = L.halfW + 0.15 * S;
        const cHalfD = L.halfD + 0.08 * S;
        for (const [zTag, cz] of [['f', cHalfD], ['b', -cHalfD]]) {
            makeStrutBetween(`rig_canopy_beam_${zTag}`, [-cHalfW, L.canopyY - 0.022 * S, cz], [cHalfW, L.canopyY - 0.022 * S, cz], 0.022 * S, matFrame, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
        }
        for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
            const sx = sgn * L.stirrupX;
            makeStrutBetween(`rig_canopy_riser_${sideTag}`, [sx, L.sheaveY + 0.04 * S, -0.02 * S], [sx, L.canopyY - 0.02 * S, -0.02 * S], 0.028 * S, matDarkSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`rig_canopy_rib_${sideTag}`, [sx, L.canopyY - 0.022 * S, -cHalfD], [sx, L.canopyY - 0.022 * S, cHalfD], 0.022 * S, matFrame, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
        }

        // Under-canopy LED work light bar (front edge)
        const lightHousing = makeMesh('rig_worklight_housing', makeRoundedBox(0.68 * S, 0.045 * S, 0.068 * S, 0.01 * S, 1, 2.5), matDarkSteel);
        lightHousing.position.set(0, L.canopyY - 0.055 * S, cHalfD - 0.05 * S);
        const lightLens = makeMesh('rig_worklight_lens', makeRoundedBox(0.60 * S, 0.022 * S, 0.048 * S, 0.005 * S, 1, 2.4), matGlow, false);
        lightLens.position.set(0, L.canopyY - 0.075 * S, cHalfD - 0.05 * S);
        animGroup.add(lightHousing, lightLens);
    }

    // ---- 8. Optional Structure: Window Cleaning Kit (Bucket, Squeegee & Cable Reel) ----
    if (L.hasCleaningKit) {
        const bx = -L.halfW * 0.56;
        const bz = 0.04 * S;
        const bH = 0.34 * S;

        // Closed double-walled bucket lathe profile + opaque soapy water surface
        const bucketGeo = makeLatheProfile([
            [0, 0], [L.rBucketBot, 0], [L.rBucketTop, bH], [L.rBucketTop + 0.014 * S, bH],
            [L.rBucketTop + 0.014 * S, bH - 0.024 * S], [L.rBucketTop - 0.014 * S, bH - 0.024 * S],
            [L.rBucketBot - 0.014 * S, 0.02 * S], [0, 0.02 * S]
        ], 16);
        const bucket = markNamedPart(makeMesh('rig_wash_bucket', bucketGeo, matBucket));
        bucket.position.set(bx, L.deckTopY - 0.008 * S, bz);
        animGroup.add(bucket);
        bucketGeo.dispose();

        const waterDisk = makeMesh('rig_bucket_water', makeLatheProfile([[0, 0], [L.rBucketTop - 0.028 * S, 0], [L.rBucketTop - 0.028 * S, 0.018 * S], [0, 0.018 * S]], 14), matWater);
        waterDisk.position.set(bx, L.deckTopY + bH * 0.72, bz);
        animGroup.add(waterDisk);

        // Squeegee holster tube mounted to front-left post + diagonal long-handle squeegee
        const holstX = -L.halfW + 0.14 * S;
        const holstZ = L.halfD - 0.10 * S;
        const holster = makeMesh('rig_squeegee_holster', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.32 * S], [0.032 * S, 0.32 * S], [0.032 * S, 0.02 * S], [0, 0.02 * S]], 12), matDarkSteel);
        holster.position.set(holstX, L.midRailY - 0.16 * S, holstZ);
        animGroup.add(holster);

        makeStrutBetween(
            'rig_squeegee_pole',
            [holstX, L.midRailY - 0.12 * S, holstZ],
            [holstX + 0.16 * S, L.topRailY + 0.34 * S, holstZ - 0.06 * S],
            0.014 * S,
            matAluminum,
            { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
        );
        const sqHead = markNamedPart(makeMesh('rig_squeegee_blade', makeRoundedBox(0.38 * S, 0.055 * S, 0.032 * S, 0.008 * S, 1, 2.5), matRubber));
        sqHead.position.set(holstX + 0.16 * S, L.topRailY + 0.35 * S, holstZ - 0.06 * S);
        sqHead.rotation.z = -0.22;
        animGroup.add(sqHead);

        // Rear-left coiled power umbilical cable reel
        const reelX = -0.44 * S;
        const reelY = L.midRailY - 0.06 * S;
        const reelZ = -(L.halfD + 0.08 * S);
        const reelHub = makeMesh('rig_cable_reel_hub', makeLatheProfile([[0, -0.05 * S], [0.15 * S, -0.05 * S], [0.15 * S, -0.035 * S], [0.085 * S, -0.035 * S], [0.085 * S, 0.035 * S], [0.15 * S, 0.035 * S], [0.15 * S, 0.05 * S], [0, 0.05 * S]], 14), matFrame);
        reelHub.rotation.x = Math.PI * 0.5;
        reelHub.position.set(reelX, reelY, reelZ);
        const cableCoil = makeMesh('rig_cable_coil', makeTaperedTube([
            [reelX - 0.10 * S, reelY, reelZ],
            [reelX, reelY + 0.105 * S, reelZ],
            [reelX + 0.10 * S, reelY, reelZ],
            [reelX, reelY - 0.105 * S, reelZ]
        ], 0.028 * S, 16, 8, { closed: true }), matRubber);
        animGroup.add(reelHub, cableCoil);
    }

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.stirrupX, L.shackleY + 0.08 * S, 0.02 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.stirrupX, L.shackleY + 0.08 * S, 0.02 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('prop_deck_slot', animGroup, [0, L.deckTopY + 0.01 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([deckChassis, toeFront, toeBack], { name: 'col_rig_platform', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_rig_envelope', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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