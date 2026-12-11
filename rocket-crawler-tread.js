// Asset: rocket_crawler_tread | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Dual-track heavy aerospace crawler tread pod with spinning drive sprockets,
// tensioner idlers, bogie road wheels, hydraulic jacking turntable, and side telemetry catwalk.

export const meta = {
    id: 'rocket_crawler_tread',
    name: 'Rocket Crawler Tread',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['rocket', 'crawler', 'tread', 'space', 'launch', 'aerospace', 'machinery', 'tracked', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_launch_gray', options: ['nasa_launch_gray', 'apollo_safety_orange', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        grouserCount: { type: 'number', group: 'proportion', default: 24, min: 18, max: 32, step: 2 },
        hasHydraulicDeck: { type: 'boolean', group: 'structure', default: true },
        hasSideWalkway: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Launchpad Crawler Pod',
            values: { colorway: 'nasa_launch_gray', accentColor: '', grouserCount: 24, hasHydraulicDeck: true, hasSideWalkway: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stripped Bogie',
            values: { colorway: 'orbital_white', accentColor: '', grouserCount: 18, hasHydraulicDeck: false, hasSideWalkway: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Saturn-Class Tread',
            values: { colorway: 'apollo_safety_orange', accentColor: '', grouserCount: 32, hasHydraulicDeck: true, hasSideWalkway: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Rollout Active',
            values: { colorway: 'nasa_launch_gray', accentColor: '#FF9E2C', grouserCount: 26, hasHydraulicDeck: true, hasSideWalkway: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Jacking Undercarriage',
            values: { colorway: 'apollo_safety_orange', accentColor: '#00E5FF', grouserCount: 22, hasHydraulicDeck: true, hasSideWalkway: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mobile_launch_tower', 'heavy_lift_rocket_booster', 'cryogenic_fuel_manifold', 'launch_pad_blast_deflector'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, buildTrackAssembly,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_launch_gray', 'apollo_safety_orange', 'orbital_white'], 'nasa_launch_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const grouserCount = clampInt(options.grouserCount, 18, 32, 24);
    const hasHydraulicDeck = options.hasHydraulicDeck !== undefined ? Boolean(options.hasHydraulicDeck) : true;
    const hasSideWalkway = options.hasSideWalkway !== undefined ? Boolean(options.hasSideWalkway) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, grouserCount, hasHydraulicDeck, hasSideWalkway, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        nasa_launch_gray: {
            armor: '#6E7A8A',
            frame: '#343B46',
            sprocket: '#B8C4D0',
            hazard: '#E59A24',
            grouser: '#49525E',
            belt: '#23272F',
            glow: '#FF9E2C'
        },
        apollo_safety_orange: {
            armor: '#D4622A',
            frame: '#333942',
            sprocket: '#C6CFD8',
            hazard: '#F0C038',
            grouser: '#474F5A',
            belt: '#22262E',
            glow: '#00E5FF'
        },
        orbital_white: {
            armor: '#DCE4EC',
            frame: '#3A424E',
            sprocket: '#AEB9C6',
            hazard: '#E05A2B',
            grouser: '#4F5763',
            belt: '#252A32',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_launch_gray;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        zFront: 1.32 * S,
        zRear: -1.32 * S,
        trackX: 0.70 * S,
        beltW: 0.56 * S,
        beltThick: 0.08 * S,
        rDrive: 0.40 * S,
        rIdler: 0.38 * S,
        rRoad: 0.21 * S,
        rReturn: 0.13 * S,
        axleY: 0.49 * S,
        chassisW: 0.86 * S,
        chassisH: 0.54 * S,
        chassisD: 2.48 * S,
        chassisY: 0.58 * S,
        deckY: 0.96 * S,
        deckTopY: 1.18 * S,
        rTurntable: 0.48 * S,
        rTank: 0.125 * S,
        rGauge: 0.095 * S,
        rBeacon: 0.068 * S,
        walkwayX: 1.14 * S,
        grouserCount,
        hasHydraulicDeck,
        hasSideWalkway
    });

    const matArmor = makeMat('mat_crawler_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.58, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_crawler_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.58, metalness: 0.44, hdrMetalness: 0.72
    });
    const matSprocket = makeMat('mat_crawler_sprocket', 'metal_hardware', {
        color: pal.sprocket, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matTurntable = makeMat('mat_crawler_turntable', 'metal_hardware', {
        color: pal.sprocket, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_crawler_chrome', 'metal_hardware', {
        color: '#DDE6EE', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_crawler_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBelt = makeMat('mat_crawler_belt', 'secondary_trim', {
        color: pal.belt, roughness: 0.86, metalness: 0.05, microKind: 'rubber'
    });
    const matGrouser = makeMat('mat_crawler_grouser', 'metal_hardware', {
        color: pal.grouser, roughness: 0.48, metalness: 0.48, hdrMetalness: 0.78
    });
    const matHazard = makeMat('mat_crawler_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.14
    });
    const matGlow = makeMat('mat_crawler_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matRearLamp = makeMat('mat_crawler_rear_lamp', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.08,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.35
    });
    const matGlass = makeMat('mat_crawler_glass', 'glass_clear', {
        color: '#9ED8F6', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });

    const matStencil = makeCanvasDecal('mat_crawler_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 24, 0);
            ctx2d.lineTo(i - 20, h);
            ctx2d.lineTo(i - 44, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(w * 0.12, h * 0.20, w * 0.76, h * 0.60);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.12, h * 0.20, w * 0.76, h * 0.60);
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CT-02 TREAD', w * 0.5, h * 0.44, w * 0.68);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('MAX LOAD 3000T', w * 0.5, h * 0.67, w * 0.68);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.12 });

    const matGauge = makeCanvasDecal('mat_crawler_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B4E';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });

    const matScreen = makeCanvasDecal('mat_crawler_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D151F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2E4A62';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('DRIVE SYNC OK', 24, 46, w - 48);
        const bars = [0.78, 0.84, 0.65, 0.90];
        bars.forEach((v, idx) => {
            const by = 78 + idx * 36;
            ctx2d.fillStyle = '#1E3142';
            ctx2d.fillRect(24, by, w - 48, 22);
            ctx2d.fillStyle = idx === 3 ? '#FF9E2C' : '#3FB950';
            ctx2d.fillRect(24, by, (w - 48) * v, 22);
        });
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('HYD 4200 PSI', 24, 232, w - 48);
    }, { width: 256, height: 256, transparent: false, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_launch_gray;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crawler_armor) matByName.mat_crawler_armor.color.set(p.armor);
        if (matByName.mat_crawler_frame) matByName.mat_crawler_frame.color.set(p.frame);
        if (matByName.mat_crawler_sprocket) matByName.mat_crawler_sprocket.color.set(p.sprocket);
        if (matByName.mat_crawler_turntable) matByName.mat_crawler_turntable.color.set(p.sprocket);
        if (matByName.mat_crawler_hazard) matByName.mat_crawler_hazard.color.set(p.hazard);
        if (matByName.mat_crawler_grouser) matByName.mat_crawler_grouser.color.set(p.grouser);
        if (matByName.mat_crawler_belt) matByName.mat_crawler_belt.color.set(p.belt);
        if (matByName.mat_crawler_beacon) {
            matByName.mat_crawler_beacon.color.set(g);
            setDayEmissive(matByName.mat_crawler_beacon, g, 0.28);
            setNightEmissive(matByName.mat_crawler_beacon, g, 1.55);
        }
    });

    // 1. Primary Structural Chassis & Twin Bogie Side Frames
    const chassisMain = markNamedPart(makeMesh(
        'crawler_chassis_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.045 * S, 2, 2.5)),
        matArmor
    ));
    chassisMain.position.set(0, L.chassisY, 0);
    animGroup.add(chassisMain);

    const lowerSump = makeMesh(
        'crawler_lower_gearbox_sump',
        makeRoundedBox(L.chassisW * 0.82, 0.22 * S, L.chassisD * 0.72, 0.03 * S, 2, 2.4),
        matFrame
    );
    lowerSump.position.set(0, L.chassisY - 0.26 * S, 0);
    animGroup.add(lowerSump);

    // Front & Rear Armored Bumpers with Hazard Stencils
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 1.12, 0.34 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    const frontBumper = markNamedPart(makeMesh('crawler_bumper_front', bumperGeo, matFrame));
    frontBumper.position.set(0, L.chassisY + 0.02 * S, L.chassisD * 0.5 + 0.08 * S);
    const rearBumper = markNamedPart(makeMesh('crawler_bumper_rear', bumperGeo, matFrame));
    rearBumper.position.set(0, L.chassisY + 0.02 * S, -(L.chassisD * 0.5 + 0.08 * S));
    animGroup.add(frontBumper, rearBumper);
    bumperGeo.dispose();

    mountSurfaceDecal('crawler_front_stencil', frontBumper, matStencil, [0.58 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
    mountSurfaceDecal('crawler_rear_stencil', rearBumper, matStencil, [0.54 * S, 0.22 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });

    // Front Tow Shackles & Work Lamps (+Z)
    const shackleGeo = makeRoundedBox(0.08 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    const lampHousingGeo = makeRoundedBox(0.14 * S, 0.10 * S, 0.10 * S, 0.018 * S, 1, 2.5);
    const lampLensGeo = makeRoundedBox(0.10 * S, 0.065 * S, 0.025 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(`crawler_tow_shackle_${tag}`, shackleGeo, matHazard);
        shackle.position.set(sgn * 0.34 * S, L.chassisY - 0.08 * S, L.chassisD * 0.5 + 0.20 * S);
        animGroup.add(shackle);

        const lampBox = makeMesh(`crawler_front_lamp_housing_${tag}`, lampHousingGeo, matFrame);
        lampBox.position.set(sgn * 0.33 * S, L.chassisY + 0.25 * S, L.chassisD * 0.5 + 0.08 * S);
        const lampLens = makeMesh(`crawler_front_lamp_lens_${tag}`, lampLensGeo, matGlow, false);
        lampLens.position.set(sgn * 0.33 * S, L.chassisY + 0.25 * S, L.chassisD * 0.5 + 0.135 * S);
        animGroup.add(lampBox, lampLens);

        const rearBox = makeMesh(`crawler_rear_lamp_housing_${tag}`, lampHousingGeo, matFrame);
        rearBox.position.set(sgn * 0.35 * S, L.chassisY + 0.24 * S, -(L.chassisD * 0.5 + 0.06 * S));
        const rearLens = makeMesh(`crawler_rear_lamp_lens_${tag}`, lampLensGeo, matRearLamp, false);
        rearLens.position.set(sgn * 0.35 * S, L.chassisY + 0.24 * S, -(L.chassisD * 0.5 + 0.115 * S));
        animGroup.add(rearBox, rearLens);
    }
    shackleGeo.dispose();
    lampHousingGeo.dispose();
    lampLensGeo.dispose();

    // Top Deck Inspection Hatches & Bolted Armor Spine (top-down polish)
    const hatchGeo = makeRoundedBox(0.56 * S, 0.055 * S, 0.44 * S, 0.014 * S, 2, 2.5);
    for (const zOff of [-0.82 * S, 0.82 * S]) {
        const hatch = makeMesh(`crawler_top_hatch_${zOff > 0 ? 'f' : 'r'}`, hatchGeo, matFrame);
        hatch.position.set(0, L.chassisY + L.chassisH * 0.5 + 0.022 * S, zOff);
        animGroup.add(hatch);
    }
    hatchGeo.dispose();

    // 2. Twin Crawler Track Belts, Side Bogie Beams, Road Wheels & Return Rollers
    const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.32 * S, 2.18 * S, 0.028 * S, 2, 2.5));
    const roadWheelGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rRoad * 0.92, -0.22 * S], [L.rRoad, -0.18 * S],
        [L.rRoad, -0.06 * S], [L.rRoad * 0.78, -0.04 * S], [L.rRoad * 0.78, 0.04 * S],
        [L.rRoad, 0.06 * S], [L.rRoad, 0.18 * S], [L.rRoad * 0.92, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(14, 10));
    roadWheelGeo.rotateZ(-Math.PI * 0.5);

    const returnRollerGeo = makeLatheProfile([
        [0, -0.20 * S], [L.rReturn, -0.20 * S], [L.rReturn, 0.20 * S], [0, 0.20 * S]
    ], lodSeg(12, 8));
    returnRollerGeo.rotateZ(-Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.065 * S, 0.065 * S], [0, 0.065 * S]
    ], lodSeg(10, 8));

    const tensionCylGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.34 * S], [0.06 * S, 0.36 * S], [0, 0.36 * S]
    ], lodSeg(10, 8));
    tensionCylGeo.rotateX(-Math.PI * 0.5);

    const tensionRodGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.28 * S], [0, 0.28 * S]
    ], lodSeg(10, 8));
    tensionRodGeo.rotateX(-Math.PI * 0.5);

    const roadZPositions = [-0.78 * S, -0.26 * S, 0.26 * S, 0.78 * S];
    const returnZPositions = [-0.54 * S, 0.54 * S];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.trackX;

        const trackGrp = buildTrackAssembly(
            `crawler_track_${tag}`,
            animGroup,
            L.zFront,
            L.zRear,
            L.axleY,
            L.rDrive,
            L.beltW,
            L.beltThick,
            L.grouserCount,
            matBelt,
            matGrouser
        );
        trackGrp.position.x = tx;
        markNamedPart(trackGrp);

        // Outer & Inner Bogie Side Beams bridging into chassis
        const outerBeam = markNamedPart(makeMesh(`crawler_bogie_beam_outer_${tag}`, sideBeamGeo, matArmor));
        outerBeam.position.set(tx + sgn * (L.beltW * 0.30), L.axleY + 0.02 * S, 0);
        animGroup.add(outerBeam);

        const innerBeam = makeMesh(`crawler_bogie_beam_inner_${tag}`, sideBeamGeo, matFrame);
        innerBeam.position.set(tx - sgn * (L.beltW * 0.30), L.axleY + 0.02 * S, 0);
        animGroup.add(innerBeam);

        // Recessed side maintenance louver on outer bogie beam
        const sideVent = makeMesh(
            `crawler_bogie_vent_${tag}`,
            makeRecessedPanel(0.06 * S, 0.16 * S, 0.72 * S, 0.028 * S, 0.025 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        sideVent.position.set(tx + sgn * (L.beltW * 0.30 + 0.072 * S), L.axleY + 0.02 * S, 0);
        animGroup.add(sideVent);

        // Heavy cross-member struts connecting chassis spine to bogie frame
        for (const zStrut of [-0.88 * S, 0, 0.88 * S]) {
            makeStrutBetween(
                `crawler_cross_axle_${tag}_${zStrut === 0 ? 'm' : zStrut > 0 ? 'f' : 'r'}`,
                [sgn * (L.chassisW * 0.42), L.axleY + 0.06 * S, zStrut],
                [tx + sgn * 0.12 * S, L.axleY + 0.02 * S, zStrut],
                0.085 * S,
                matFrame,
                { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
            );
        }

        // Road Wheels (lower run)
        roadZPositions.forEach((rz, idx) => {
            const rw = makeMesh(`crawler_road_wheel_${tag}_${idx + 1}`, roadWheelGeo, matSprocket);
            rw.position.set(tx, L.axleY - L.rDrive + L.rRoad + 0.01 * S, rz);
            animGroup.add(rw);

            const cap = makeMesh(`crawler_road_cap_${tag}_${idx + 1}`, hubCapGeo, matBrass);
            cap.rotation.z = -sgn * Math.PI * 0.5;
            cap.position.set(tx + sgn * (L.beltW * 0.30 + 0.065 * S), L.axleY - L.rDrive + L.rRoad + 0.01 * S, rz);
            animGroup.add(cap);
        });

        // Upper Return Rollers
        returnZPositions.forEach((rz, idx) => {
            const rr = makeMesh(`crawler_return_roller_${tag}_${idx + 1}`, returnRollerGeo, matSprocket);
            rr.position.set(tx, L.axleY + L.rDrive - L.rReturn - 0.01 * S, rz);
            animGroup.add(rr);
        });

        // Rear Hydraulic Track Tensioner Cylinder + Chrome Rod (back-3/4 detail)
        const tCyl = makeMesh(`crawler_tension_cyl_${tag}`, tensionCylGeo, matHazard);
        tCyl.position.set(tx, L.axleY + 0.02 * S, L.zRear + 0.58 * S);
        const tRod = makeMesh(`crawler_tension_rod_${tag}`, tensionRodGeo, matChrome);
        tRod.position.set(tx, L.axleY + 0.02 * S, L.zRear + 0.28 * S);
        animGroup.add(tCyl, tRod);
    }
    sideBeamGeo.dispose();
    roadWheelGeo.dispose();
    returnRollerGeo.dispose();
    hubCapGeo.dispose();
    tensionCylGeo.dispose();
    tensionRodGeo.dispose();

    // 3. Spinning Rotary Pivots: Front Drive Sprockets (`gear_pivot`) & Rear Idler Drums (`rotor_pivot`)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.zFront], {
        role: 'drive_sprocket', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const driveAxleGeo = makeLatheProfile([
        [0, -(L.trackX + 0.30 * S)], [0.095 * S, -(L.trackX + 0.30 * S)],
        [0.095 * S, L.trackX + 0.30 * S], [0, L.trackX + 0.30 * S]
    ], lodSeg(12, 8));
    driveAxleGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('crawler_front_drive_shaft', driveAxleGeo, matSprocket));
    driveAxleGeo.dispose();

    const sprocketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rDrive * 1.02, L.rDrive * 0.80, 0.44),
        0.10 * S,
        0.012 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    const driveHubGeo = makeLatheProfile([
        [0, -0.26 * S], [0.22 * S, -0.26 * S], [0.22 * S, 0.26 * S], [0, 0.26 * S]
    ], lodSeg(12, 8));
    driveHubGeo.rotateZ(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.trackX;
        for (const ringOff of [-0.15 * S, 0.15 * S]) {
            const spr = makeMesh(`crawler_drive_sprocket_${tag}_${ringOff > 0 ? 'o' : 'i'}`, sprocketGeo, matSprocket);
            spr.position.set(tx + ringOff, 0, 0);
            gearPivot.add(spr);
        }
        const dHub = makeMesh(`crawler_drive_hub_${tag}`, driveHubGeo, matFrame);
        dHub.position.set(tx, 0, 0);
        gearPivot.add(dHub);
    }
    sprocketGeo.dispose();
    driveHubGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.zRear], {
        role: 'idler_drum', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const idlerAxleGeo = makeLatheProfile([
        [0, -(L.trackX + 0.28 * S)], [0.085 * S, -(L.trackX + 0.28 * S)],
        [0.085 * S, L.trackX + 0.28 * S], [0, L.trackX + 0.28 * S]
    ], lodSeg(12, 8));
    idlerAxleGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('crawler_rear_idler_shaft', idlerAxleGeo, matSprocket));
    idlerAxleGeo.dispose();

    const idlerDrumGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rIdler * 0.88, -0.24 * S], [L.rIdler, -0.20 * S],
        [L.rIdler, -0.05 * S], [L.rIdler * 0.82, -0.03 * S], [L.rIdler * 0.82, 0.03 * S],
        [L.rIdler, 0.05 * S], [L.rIdler, 0.20 * S], [L.rIdler * 0.88, 0.24 * S], [0, 0.24 * S]
    ], lodSeg(14, 10));
    idlerDrumGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = makeMesh(`crawler_idler_drum_${tag}`, idlerDrumGeo, matSprocket);
        drum.position.set(sgn * L.trackX, 0, 0);
        rotorPivot.add(drum);
    }
    idlerDrumGeo.dispose();

    // 4. Rear Umbilical Manifold & Flanged Pipe Ports (port_a / port_b)
    const manifoldBox = markNamedPart(makeMesh(
        'crawler_rear_manifold',
        makeRoundedBox(0.56 * S, 0.24 * S, 0.20 * S, 0.022 * S, 2, 2.5),
        matFrame
    ));
    manifoldBox.position.set(0, L.chassisY + 0.30 * S, -(L.chassisD * 0.5 - 0.14 * S));
    animGroup.add(manifoldBox);

    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0], [0.125 * S, 0], [0.125 * S, 0.035 * S],
        [0.095 * S, 0.035 * S], [0.095 * S, 0.16 * S], [0.065 * S, 0.16 * S]
    ], lodSeg(12, 8));
    flangeGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`crawler_pipe_port_${sgn > 0 ? 'a' : 'b'}`, flangeGeo, matBrass);
        port.position.set(sgn * 0.17 * S, L.chassisY + 0.30 * S, -(L.chassisD * 0.5 - 0.04 * S));
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 5. Right-Side (-X) Hero Asymmetry: Hydraulic Accumulator Tanks & Braided Conduit
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.85, 0.02 * S], [L.rTank, 0.08 * S],
        [L.rTank, 0.62 * S], [L.rTank * 0.85, 0.68 * S], [0, 0.70 * S]
    ], lodSeg(12, 8));
    tankGeo.rotateX(Math.PI * 0.5);
    const tankStrapGeo = makeRoundedBox(L.rTank * 2.15, L.rTank * 2.15, 0.045 * S, 0.012 * S, 1, 2.5);
    for (let t = 0; t < 2; t++) {
        const ty = L.chassisY + 0.34 * S;
        const tx = -(L.chassisW * 0.5 + 0.08 * S) - t * 0.24 * S;
        const tank = makeMesh(`crawler_hyd_accumulator_${t + 1}`, tankGeo, t === 0 ? matHazard : matArmor);
        tank.position.set(tx, ty, -0.35 * S);
        animGroup.add(tank);

        for (const zBand of [-0.18 * S, 0.18 * S]) {
            const strap = makeMesh(`crawler_tank_strap_${t + 1}_${zBand > 0 ? 'f' : 'r'}`, tankStrapGeo, matFrame);
            strap.position.set(tx, ty, zBand);
            animGroup.add(strap);
        }
    }
    tankGeo.dispose();
    tankStrapGeo.dispose();

    const conduitGeo = makeTaperedTube(
        [
            [-(L.chassisW * 0.5 + 0.08 * S), L.chassisY + 0.34 * S, -0.36 * S],
            [-(L.chassisW * 0.5 + 0.08 * S), L.chassisY + 0.34 * S, -0.82 * S],
            [-0.22 * S, L.chassisY + 0.32 * S, -(L.chassisD * 0.5 - 0.14 * S)]
        ],
        0.028 * S,
        10,
        8
    );
    animGroup.add(makeMesh('crawler_hyd_conduit', conduitGeo, matBrass));
    conduitGeo.dispose();

    // 6. Optional Hydraulic Equalizer Deck & Slew-Ring Turntable (`hasHydraulicDeck`)
    let turretYawPivot = null;
    let deckGroup = null;
    if (L.hasHydraulicDeck) {
        deckGroup = makeGroup('crawler_hydraulic_deck_grp');
        animGroup.add(deckGroup);

        const equalizerBeam = markNamedPart(makeMesh(
            'crawler_equalizer_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.22 * S, 1.18 * S, 0.036 * S, 2, 2.5)),
            matArmor
        ));
        equalizerBeam.position.set(0, L.deckY, 0);
        deckGroup.add(equalizerBeam);

        const jackCylGeo = makeLatheProfile([
            [0, 0], [0.115 * S, 0], [0.115 * S, 0.30 * S], [0.095 * S, 0.32 * S], [0, 0.32 * S]
        ], lodSeg(12, 8));
        const jackRodGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.20 * S], [0, 0.20 * S]
        ], lodSeg(10, 8));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const jx = sx * 0.56 * S;
                const jz = sz * 0.42 * S;
                const cyl = makeMesh(`crawler_jack_cyl_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`, jackCylGeo, matHazard);
                cyl.position.set(jx, L.chassisY + 0.10 * S, jz);
                const rod = makeMesh(`crawler_jack_rod_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`, jackRodGeo, matChrome);
                rod.position.set(jx, L.chassisY + 0.38 * S, jz);
                deckGroup.add(cyl, rod);
            }
        }
        jackCylGeo.dispose();
        jackRodGeo.dispose();

        // Slew-Ring Turntable Pedestal (rotary_mechanism yaw pivot, zero sweep obstruction)
        turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.deckTopY, 0], {
            role: 'slew_turntable', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));

        const slewBaseGeo = makeLatheProfile([
            [0, -0.10 * S], [L.rTurntable * 1.04, -0.10 * S], [L.rTurntable * 1.04, -0.02 * S],
            [L.rTurntable * 0.94, 0.02 * S], [L.rTurntable * 0.98, 0.06 * S],
            [L.rTurntable * 0.98, 0.14 * S], [L.rTurntable * 0.86, 0.18 * S], [0, 0.18 * S]
        ], lodSeg(18, 12));
        turretYawPivot.add(markNamedPart(makeMesh('crawler_slew_turntable', slewBaseGeo, matTurntable)));
        slewBaseGeo.dispose();

        // Radial mounting bolts on turntable top
        const tBoltGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.5);
        for (let b = 0; b < 8; b++) {
            const ang = (b / 8) * Math.PI * 2;
            const bolt = makeMesh(`crawler_slew_bolt_${b + 1}`, tBoltGeo, matFrame);
            bolt.position.set(Math.cos(ang) * L.rTurntable * 0.72, 0.19 * S, Math.sin(ang) * L.rTurntable * 0.72);
            turretYawPivot.add(bolt);
        }
        tBoltGeo.dispose();

        // Center kingpin socket collar
        const kingpinGeo = makeLatheProfile([
            [0, 0.16 * S], [0.16 * S, 0.16 * S], [0.16 * S, 0.24 * S], [0.11 * S, 0.26 * S], [0, 0.26 * S]
        ], lodSeg(12, 8));
        turretYawPivot.add(makeMesh('crawler_kingpin_collar', kingpinGeo, matHazard));
        kingpinGeo.dispose();
    }

    // 7. Optional Left-Side (+X) Asymmetric Maintenance Walkway, Telemetry Console & Warning Beacon
    if (L.hasSideWalkway) {
        const walkwayDeck = markNamedPart(makeMesh(
            'crawler_side_walkway',
            makeRoundedBox(0.34 * S, 0.055 * S, 1.48 * S, 0.012 * S, 1, 2.5),
            matFrame
        ));
        walkwayDeck.position.set(L.walkwayX, L.chassisY + 0.14 * S, 0);
        animGroup.add(walkwayDeck);

        // Support brackets tying walkway into left bogie beam
        for (const zBr of [-0.54 * S, 0, 0.54 * S]) {
            makeStrutBetween(
                `crawler_walkway_brace_${zBr === 0 ? 'm' : zBr > 0 ? 'f' : 'r'}`,
                [L.trackX + L.beltW * 0.30, L.axleY + 0.02 * S, zBr],
                [L.walkwayX + 0.10 * S, L.chassisY + 0.12 * S, zBr],
                0.026 * S,
                matFrame,
                { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }

        // Safety Handrail Stanchions & Top/Mid Rails (strictly outside turntable 360 deg sweep)
        const railX = L.walkwayX + 0.14 * S;
        const railBotY = L.chassisY + 0.16 * S;
        const railTopY = railBotY + 0.44 * S;
        const postGeo = makeRoundedBox(0.028 * S, 0.46 * S, 0.028 * S, 0.006 * S, 1, 2.5);
        for (const zPost of [-0.68 * S, 0, 0.68 * S]) {
            const post = makeMesh(`crawler_rail_post_${zPost === 0 ? 'm' : zPost > 0 ? 'f' : 'r'}`, postGeo, matHazard);
            post.position.set(railX, railBotY + 0.22 * S, zPost);
            animGroup.add(post);
        }
        postGeo.dispose();

        const hRailGeo = makeRoundedBox(0.024 * S, 0.024 * S, 1.40 * S, 0.006 * S, 1, 2.5);
        const topRail = makeMesh('crawler_handrail_top', hRailGeo, matHazard);
        topRail.position.set(railX, railTopY, 0);
        const midRail = makeMesh('crawler_handrail_mid', hRailGeo, matHazard);
        midRail.position.set(railX, railBotY + 0.24 * S, 0);
        animGroup.add(topRail, midRail);
        hRailGeo.dispose();

        // Telemetry Control Box + Screen + Circular Pressure Gauge
        const ctrlBox = markNamedPart(makeMesh(
            'crawler_telemetry_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.36 * S, 0.34 * S, 0.022 * S, 2, 2.5)),
            matArmor
        ));
        ctrlBox.position.set(L.walkwayX - 0.02 * S, L.chassisY + 0.35 * S, 0.36 * S);
        animGroup.add(ctrlBox);

        mountSurfaceDecal('crawler_telemetry_screen', ctrlBox, matScreen, [0.22 * S, 0.20 * S], {
            face: '+x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
        });
        const screenGlass = makeMesh('crawler_telemetry_glass', makeRoundedBox(0.012 * S, 0.21 * S, 0.23 * S, 0.004 * S, 1, 2.5), matGlass, false);
        screenGlass.position.set(L.walkwayX + 0.106 * S, L.chassisY + 0.39 * S, 0.36 * S);
        animGroup.add(screenGlass);

        // Circular Hydraulic Pressure Gauge Bezel on Control Box Front (+Z)
        const gaugeBodyGeo = makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.045 * S], [L.rGauge * 0.92, 0.055 * S], [0, 0.055 * S]
        ], lodSeg(14, 10));
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = makeMesh('crawler_pressure_gauge_body', gaugeBodyGeo, matBrass);
        gaugeBody.position.set(L.walkwayX - 0.02 * S, L.chassisY + 0.38 * S, 0.525 * S);
        animGroup.add(gaugeBody);
        gaugeBodyGeo.dispose();

        mountSurfaceDecal('crawler_pressure_gauge_face', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Warning Beacon Mast on Rear of Walkway
        const mastBaseGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.055 * S, 0.05 * S], [0.032 * S, 0.07 * S],
            [0.032 * S, 0.42 * S], [0.062 * S, 0.45 * S], [0.062 * S, 0.50 * S], [0, 0.50 * S]
        ], lodSeg(10, 8));
        const beaconMast = makeMesh('crawler_beacon_mast', mastBaseGeo, matFrame);
        beaconMast.position.set(L.walkwayX + 0.02 * S, L.chassisY + 0.16 * S, -0.52 * S);
        animGroup.add(beaconMast);
        mastBaseGeo.dispose();

        const beaconLens = markNamedPart(makeMesh(
            'crawler_warning_beacon',
            new THREE.SphereGeometry(L.rBeacon, 10, 8),
            matGlow,
            false
        ));
        beaconLens.position.set(L.walkwayX + 0.02 * S, L.chassisY + 0.70 * S, -0.52 * S);
        animGroup.add(beaconLens);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0.17 * S, L.chassisY + 0.30 * S, -(L.chassisD * 0.5 + 0.12 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.17 * S, L.chassisY + 0.30 * S, -(L.chassisD * 0.5 + 0.12 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    if (turretYawPivot) {
        addSocket('top_stack', turretYawPivot, [0, 0.26 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });
    } else {
        addSocket('top_stack', animGroup, [0, L.chassisY + L.chassisH * 0.5 + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });
    }

    addAutoCollider(animGroup, { name: 'col_crawler_undercarriage', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (turretYawPivot) {
        addAutoCollider(turretYawPivot, { name: 'col_crawler_turntable', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    }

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