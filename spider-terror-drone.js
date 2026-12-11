// Asset: spider_terror_drone | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: 4-legged autonomous anti-armor arachnid killer drone with rotating rail-stinger turret,
// articulated pincer mandibles, hydraulic knee pistons, ventral rotary cutter, and 512px tactical stencils.

export const meta = {
    id: 'spider_terror_drone',
    name: 'Spider Terror Drone',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'rotating_turret', 'articulated_walker', 'hunter_killer_drone'],
    sceneTags: ['mech', 'spider', 'drone', 'terror_drone', 'walker', 'military', 'tactical', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soviet_crimson', options: ['soviet_crimson', 'obsidian_stealth', 'desert_wasp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasShockPods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Hunter', values: { colorway: 'soviet_crimson', accentColor: '', legSpread: 1.0, hasShockPods: true, openAmount: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Stalker', values: { colorway: 'obsidian_stealth', accentColor: '', legSpread: 0.85, hasShockPods: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege Arachnid', values: { colorway: 'desert_wasp', accentColor: '', legSpread: 1.2, hasShockPods: true, openAmount: 0.6, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ambush', values: { colorway: 'obsidian_stealth', accentColor: '#FF3B6B', legSpread: 1.05, hasShockPods: true, openAmount: 0.85, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Recon', values: { colorway: 'desert_wasp', accentColor: '#00E5FF', legSpread: 1.15, hasShockPods: false, openAmount: 0.45, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['combat_supply_crate', 'anti_armor_landmine', 'tactical_radar_drone', 'mobile_command_apc'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCogPoints, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soviet_crimson', 'obsidian_stealth', 'desert_wasp'], 'soviet_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const hasShockPods = options.hasShockPods !== undefined ? Boolean(options.hasShockPods) : true;
    const openAmount = clamp(options.openAmount, 0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, hasShockPods, openAmount, nightMode, scale: S });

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
        soviet_crimson: { armor: '#9E2B33', trim: '#343A44', frame: '#262B33', chrome: '#C2CCD6', rubber: '#22252A', glow: '#FF3B6B', stripe: '#E8A838', code: 'TD-09' },
        obsidian_stealth: { armor: '#38404C', trim: '#222730', frame: '#1C2028', chrome: '#AEB8C4', rubber: '#181A1F', glow: '#00E5FF', stripe: '#D4A24C', code: 'NX-44' },
        desert_wasp: { armor: '#C49A52', trim: '#3B3630', frame: '#2C2A27', chrome: '#B8C2CC', rubber: '#232220', glow: '#FF9E2C', stripe: '#22252A', code: 'DW-17' }
    };
    const pal = PALETTES[colorway] || PALETTES.soviet_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 0.92 * S,
        hullW: 1.08 * S,
        hullH: 0.36 * S,
        hullD: 1.28 * S,
        rCoxa: 0.54 * S,
        rKnee: 1.08 * S * legSpread,
        rFoot: 1.46 * S * legSpread,
        kneeLiftY: 0.34 * S,
        footPadH: 0.10 * S,
        turretZ: -0.06 * S,
        turretY: 0.36 * S,
        rSlew: 0.31 * S,
        barrelLen: 1.05 * S,
        rSaw: 0.24 * S
    });

    const matArmor = makeMat('mat_drone_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.25,
        metalness: 0.24,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_drone_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.34,
        microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_drone_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_drone_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#1A2430',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.48,
        depthWrite: false
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_drone_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            const x0 = 40 + i * 74;
            ctx.beginPath();
            ctx.moveTo(x0, 40);
            ctx.lineTo(x0 + 36, 40);
            ctx.lineTo(x0 + 14, 96);
            ctx.lineTo(x0 - 22, 96);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 124px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.56, w - 96);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('HUNTER // ANTI-ARMOR', w * 0.5, h * 0.80, w - 96);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soviet_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_armor) matByName.mat_drone_armor.color.set(p.armor);
        if (matByName.mat_drone_trim) matByName.mat_drone_trim.color.set(p.trim);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_chrome) matByName.mat_drone_chrome.color.set(p.chrome);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.40);
            setNightEmissive(matByName.mat_drone_glow, g, 1.65);
        }
    });

    // ---- 1. Chassis Core & Arachnid Carapace ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-14, 14], y: [-16, 16], z: [-14, 14] }
    }));

    const hullCore = markNamedPart(makeMesh(
        'drone_hull_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.90, L.hullH * 0.78, L.hullD * 0.88, 0.045 * S, 2, 2.55)),
        matFrame
    ));
    chassisPivot.add(hullCore);

    const upperCarapace = markNamedPart(makeMesh(
        'drone_upper_carapace',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH * 0.62, L.hullD * 0.94, 0.055 * S, 2, 2.45, { taper: 0.88, taperAnchor: 'bottom' })),
        matArmor
    ));
    upperCarapace.position.set(0, L.hullH * 0.24, 0);
    chassisPivot.add(upperCarapace);

    const bellySkid = makeMesh(
        'drone_belly_skid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.74, L.hullH * 0.26, L.hullD * 0.78, 0.03 * S, 2, 2.5, { taper: 1.12, taperAnchor: 'bottom' })),
        matTrim
    );
    bellySkid.position.set(0, -L.hullH * 0.40, 0.02 * S);
    chassisPivot.add(bellySkid);

    const frontGlacis = makeMesh(
        'drone_front_glacis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.68, L.hullH * 0.42, 0.24 * S, 0.035 * S, 2, 2.5)),
        matArmor
    );
    frontGlacis.position.set(0, 0.02 * S, L.hullD * 0.44);
    frontGlacis.rotation.x = 0.22;
    chassisPivot.add(frontGlacis);

    // Front Tri-Eye Terror Sensor Bank
    const sensorHousing = markNamedPart(makeMesh(
        'drone_sensor_housing',
        makeRecessedPanel(0.46 * S, 0.16 * S, 0.11 * S, 0.024 * S, 0.05 * S, 0.008 * S, { upAxis: '+z' }),
        matTrim
    ));
    sensorHousing.position.set(0, 0.03 * S, L.hullD * 0.52);
    chassisPivot.add(sensorHousing);

    const sensorGlass = makeMesh(
        'drone_sensor_glass',
        makeRoundedBox(0.40 * S, 0.105 * S, 0.018 * S, 0.006 * S, 1, 2.4),
        matGlass,
        false
    );
    sensorGlass.position.set(0, 0.03 * S, L.hullD * 0.562);
    chassisPivot.add(sensorGlass);

    const eyeOffsets = [[0, 0.03 * S, 0.042 * S], [-0.125 * S, 0.035 * S, 0.026 * S], [0.125 * S, 0.035 * S, 0.026 * S]];
    for (const [i, [ex, ey, rEye]] of eyeOffsets.entries()) {
        const eyeGeo = makeLatheProfile([[0, 0], [rEye, 0], [rEye * 0.92, 0.026 * S], [0, 0.032 * S]], 12);
        eyeGeo.rotateX(Math.PI * 0.5);
        const eyeMesh = makeMesh(`drone_terror_eye_${i}`, eyeGeo, matGlow, false);
        eyeMesh.position.set(ex, ey, L.hullD * 0.528);
        chassisPivot.add(eyeMesh);
    }

    // Side Cooling Louvers & Cheek Armor
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(
            `hull_side_louver_${tag}`,
            makeRecessedPanel(0.08 * S, 0.15 * S, 0.44 * S, 0.02 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        louver.position.set(sgn * (L.hullW * 0.50), 0.02 * S, -0.02 * S);
        chassisPivot.add(louver);

        const cheekPlate = makeMesh(
            `hull_cheek_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.18 * S, 0.34 * S, 0.02 * S, 2, 2.5)),
            matArmor
        );
        cheekPlate.position.set(sgn * (L.hullW * 0.44), 0.01 * S, L.hullD * 0.32);
        cheekPlate.rotation.y = -sgn * 0.30;
        chassisPivot.add(cheekPlate);
    }

    // Rear Reactor Bustle & Twin Exhaust Vents (Back-3/4 Polish)
    const rearReactor = markNamedPart(makeMesh(
        'drone_rear_reactor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.72, L.hullH * 0.68, 0.28 * S, 0.04 * S, 2, 2.5)),
        matTrim
    ));
    rearReactor.position.set(0, 0.03 * S, -L.hullD * 0.48);
    chassisPivot.add(rearReactor);

    const rearVent = makeMesh(
        'drone_rear_vent_grille',
        makeRecessedPanel(0.48 * S, 0.16 * S, 0.09 * S, 0.022 * S, 0.045 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    );
    rearVent.position.set(0, 0.04 * S, -L.hullD * 0.60);
    chassisPivot.add(rearVent);

    const reactorCoreBar = makeMesh(
        'drone_rear_reactor_glow',
        makeRoundedBox(0.32 * S, 0.045 * S, 0.025 * S, 0.008 * S, 1, 2.4),
        matGlow,
        false
    );
    reactorCoreBar.position.set(0, 0.04 * S, -L.hullD * 0.618);
    chassisPivot.add(reactorCoreBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const exhaustGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.14 * S], [0.044 * S, 0.14 * S], [0, 0.11 * S]], 12);
        exhaustGeo.rotateX(-Math.PI * 0.5);
        const exhaust = makeMesh(`rear_exhaust_${tag}`, exhaustGeo, matChrome);
        exhaust.position.set(sgn * 0.25 * S, -0.05 * S, -L.hullD * 0.56);
        chassisPivot.add(exhaust);
        addSocket(`thruster_fx_${tag}`, chassisPivot, [sgn * 0.25 * S, -0.05 * S, -L.hullD * 0.72], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }

    // Ventral Rotary Electro-Cutter Saw (Signature Terror Drone Underbelly Weapon)
    const sawPivot = markNamedPart(mountPivotAtLocal('rotor_saw_pivot', chassisPivot, [0, -L.hullH * 0.54, 0.18 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y' }
    }));
    const sawDropOffset = makeOffsetGroup(sawPivot, 'saw_drop_offset', { pos: [0, -openAmount * 0.06 * S, 0] });
    const sawHubGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.07 * S, 0.10 * S], [0, 0.10 * S]], 12);
    const sawHub = makeMesh('ventral_saw_hub', sawHubGeo, matFrame);
    sawHub.position.set(0, -0.02 * S, 0);
    const sawBlade = makeMesh(
        'ventral_saw_blade',
        makeBeveledExtrude(makeCogPoints(12, L.rSaw, L.rSaw * 0.76, 0.44), 0.022 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }),
        matChrome
    );
    sawBlade.position.set(0, -0.04 * S, 0);
    sawDropOffset.add(sawHub, sawBlade);

    // ---- 2. Articulated Front Terror Pincer Mandibles ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mandiblePivot = markNamedPart(mountPivotAtLocal(`mandible_${tag}_pivot`, chassisPivot, [sgn * 0.30 * S, -0.07 * S, L.hullD * 0.44], {
            role: 'mandible_clamp', order: 'YXZ', axes: ['y'], limitsDeg: { y: sgn > 0 ? [-12, 42] : [-42, 12] }
        }));
        const mOffset = makeOffsetGroup(mandiblePivot, `mandible_${tag}_offset`, { rot: [0, sgn * openAmount * 0.46, 0] });
        const knuckle = makeMesh(`mandible_knuckle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matFrame);
        const bladeGeo = makeTaperedTube(
            [[0, 0, 0.02 * S], [sgn * 0.08 * S, -0.01 * S, 0.18 * S], [sgn * 0.05 * S, -0.02 * S, 0.36 * S], [-sgn * 0.06 * S, -0.025 * S, 0.48 * S]],
            [0.044 * S, 0.038 * S, 0.028 * S, 0.008 * S],
            12,
            8,
            { profile: 'blade_lock', aspect: 0.65, normalHint: [0, 1, 0] }
        );
        const bladeMesh = makeMesh(`mandible_blade_${tag}`, bakeConvexEdgeHighlight(bladeGeo), matChrome);
        const guardMesh = makeMesh(`mandible_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.07 * S, 0.22 * S, 0.016 * S, 2, 2.5)), matArmor);
        guardMesh.position.set(sgn * 0.065 * S, 0.02 * S, 0.16 * S);
        guardMesh.rotation.y = sgn * 0.18;
        mOffset.add(knuckle, bladeMesh, guardMesh);
    }

    // ---- 3. Four Articulated Mechanical Spider Legs + Hydraulic Knee Pistons ----
    let sampleLegLen = 1.15 * S;
    const legLayout = [['l', 1, 42], ['l', 2, 132], ['r', 1, -42], ['r', 2, -132]];
    for (const [side, idx, degA] of legLayout) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad);
        const cz = Math.cos(rad);
        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, -0.03 * S, cz * L.rCoxa],
            kneePos: [sx * L.rKnee, L.kneeLiftY, cz * L.rKnee],
            footPos: [sx * L.rFoot, -L.hipY + L.footPadH * 0.5, cz * L.rFoot]
        });
        sampleLegLen = leg.legLength;

        const coxaDrumGeo = makeLatheProfile([[0, -0.10 * S], [0.11 * S, -0.10 * S], [0.12 * S, 0], [0.11 * S, 0.10 * S], [0, 0.10 * S]], 12);
        const coxaDrum = makeMesh(`coxa_drum_${side}${idx}`, coxaDrumGeo, matFrame);
        const coxaArmor = makeMesh(`coxa_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.16 * S, 0.20 * S, 0.03 * S, 2, 2.5)), matTrim);
        coxaArmor.position.set(0, 0.03 * S, 0.02 * S);
        leg.coxaPivot.add(coxaDrum, coxaArmor);

        makeStrutBetween(`femur_frame_${side}${idx}`, [0, 0, 0], leg.femurEndLocal, [0.078 * S, 0.064 * S], matFrame, { parent: leg.femurHost });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(
            `femur_armor_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.14 * S, leg.femurLength * 0.72, 0.028 * S, 2, 2.55)),
            matArmor
        );
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.042 * S, leg.femurEndLocal[2] * 0.5);
        femurArmor.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor);

        const kneeDrumGeo = makeLatheProfile([[0, -0.095 * S], [0.088 * S, -0.095 * S], [0.094 * S, 0], [0.088 * S, 0.095 * S], [0, 0.095 * S]], 12);
        kneeDrumGeo.rotateZ(Math.PI * 0.5);
        const kneeDrum = makeMesh(`knee_drum_${side}${idx}`, kneeDrumGeo, matFrame);
        const kneeCap = makeMesh(`knee_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, 0.20 * S, 0.032 * S, 2, 2.55)), matArmor);
        kneeCap.position.set(0, 0.05 * S, 0.04 * S);
        leg.kneePivot.add(kneeDrum, kneeCap);

        makeStrutBetween(`tibia_frame_${side}${idx}`, [0, 0, 0], leg.footEndLocal, [0.066 * S, 0.046 * S], matFrame, { parent: leg.kneePivot });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaArmor = makeMesh(
            `tibia_armor_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, leg.tibiaLength * 0.54, 0.14 * S, 0.024 * S, 2, 2.55)),
            matArmor
        );
        tibiaArmor.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.5 + 0.04 * S, leg.footEndLocal[2] * 0.5 + 0.048 * S);
        tibiaArmor.rotation.x = -tibiaTilt;

        const footRubber = makeMesh(
            `foot_pad_${side}${idx}`,
            makeRoundedBox(0.22 * S, L.footPadH, 0.28 * S, 0.024 * S, 2, 2.45),
            matRubber
        );
        footRubber.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);

        const footToeClaw = makeMesh(
            `foot_claw_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.07 * S, 0.15 * S, 0.018 * S, 2, 2.5)),
            matChrome
        );
        footToeClaw.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.01 * S, leg.footEndLocal[2] + 0.15 * S);

        const footHeelSpur = makeMesh(
            `foot_heel_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.065 * S, 0.10 * S, 0.015 * S, 2, 2.5)),
            matTrim
        );
        footHeelSpur.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.01 * S, leg.footEndLocal[2] - 0.13 * S);
        leg.kneePivot.add(tibiaArmor, footRubber, footToeClaw, footHeelSpur);

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost,
            [0, leg.femurEndLocal[1] * 0.46 - 0.075 * S, leg.femurEndLocal[2] * 0.46],
            leg.kneePivot,
            [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.034 * S, 0.020 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }

    // ---- 4. Dorsal Slew Ring & Rotating Rail-Stinger Turret ----
    const slewRingGeo = makeLatheProfile([[0, 0], [L.rSlew, 0], [L.rSlew, 0.055 * S], [L.rSlew * 0.86, 0.085 * S], [0, 0.085 * S]], 18);
    const slewRing = makeMesh('turret_slew_ring', slewRingGeo, matFrame);
    slewRing.position.set(0, L.hullH * 0.50 - 0.015 * S, L.turretZ);
    chassisPivot.add(slewRing);

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretHousing = markNamedPart(makeMesh(
        'turret_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.70 * S, 0.28 * S, 0.84 * S, 0.048 * S, 2, 2.5, { taper: 0.84, taperAnchor: 'bottom' })),
        matArmor
    ));
    turretYaw.add(turretHousing);

    const turretTopHatch = makeMesh(
        'turret_top_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.05 * S, 0.48 * S, 0.018 * S, 2, 2.5)),
        matTrim
    );
    turretTopHatch.position.set(0, 0.155 * S, -0.06 * S);
    turretYaw.add(turretTopHatch);

    // 512px Stencil Decal mounted cleanly on unobstructed turret roof hatch
    mountSurfaceDecal('turret_unit_decal', turretTopHatch, matUnitDecal, [0.36 * S, 0.36 * S], {
        face: '+y',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: turretYaw
    });

    // Asymmetric Right Laser Target Designator Pod
    const opticPod = markNamedPart(makeMesh(
        'turret_target_pod',
        makeRecessedPanel(0.16 * S, 0.13 * S, 0.22 * S, 0.022 * S, 0.045 * S, 0.008 * S, { upAxis: '+z' }),
        matTrim
    ));
    opticPod.position.set(0.24 * S, 0.19 * S, 0.16 * S);
    const opticLensGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.024 * S], [0, 0.028 * S]], 10);
    opticLensGeo.rotateX(Math.PI * 0.5);
    const opticLens = makeMesh('turret_target_lens', opticLensGeo, matGlow, false);
    opticLens.position.set(0.24 * S, 0.19 * S, 0.24 * S);
    turretYaw.add(opticPod, opticLens);

    // Asymmetric Left Tactical Comms Whip Antenna (rotates with turret -> zero sweep clip)
    const mastBase = makeMesh('turret_mast_base', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.5), matFrame);
    mastBase.position.set(-0.26 * S, 0.16 * S, -0.26 * S);
    const mastWhip = makeMesh(
        'turret_comms_whip',
        makeTaperedTube([[0, 0, 0], [-0.02 * S, 0.24 * S, -0.04 * S], [-0.04 * S, 0.48 * S, -0.09 * S]], [0.016 * S, 0.010 * S, 0.005 * S], 8, 6),
        matFrame
    );
    mastWhip.position.set(-0.26 * S, 0.19 * S, -0.26 * S);
    const mastBeacon = makeMesh('turret_mast_beacon', makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.4), matGlow, false);
    mastBeacon.position.set(-0.30 * S, 0.67 * S, -0.35 * S);
    turretYaw.add(mastBase, mastWhip, mastBeacon);

    // Turret Rear Ammo Bustle Vent
    const turretVent = makeMesh(
        'turret_rear_bustle_vent',
        makeRecessedPanel(0.42 * S, 0.14 * S, 0.09 * S, 0.02 * S, 0.04 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    );
    turretVent.position.set(0, 0.01 * S, -0.43 * S);
    turretYaw.add(turretVent);

    // ---- 5. Main Rail-Stinger Cannon (Pitch + Recoil Slide) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.02 * S, 0.36 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-32, 10] }
    }));
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.20 * S, 0] }
    }));

    const barrelMantlet = makeMesh('barrel_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.22 * S, 0.026 * S, 2, 2.5)), matTrim);
    barrelMantlet.position.set(0, 0, 0.06 * S);
    const barrelShroud = makeMesh('barrel_rail_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, L.barrelLen * 0.62, 0.02 * S, 2, 2.55)), matArmor);
    barrelShroud.position.set(0, 0.01 * S, L.barrelLen * 0.36);

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.046 * S, L.barrelLen * 0.88],
        [0.064 * S, L.barrelLen * 0.90], [0.064 * S, L.barrelLen],
        [0.036 * S, L.barrelLen], [0, L.barrelLen - 0.02 * S]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const mainBarrel = markNamedPart(makeMesh('main_stinger_barrel', barrelGeo, matChrome));

    const barrelGlowStrip = makeMesh('barrel_rail_glow', makeRoundedBox(0.022 * S, 0.022 * S, L.barrelLen * 0.52, 0.005 * S, 1, 2.4), matGlow, false);
    barrelGlowStrip.position.set(0, 0.072 * S, L.barrelLen * 0.38);
    recoilPivot.add(barrelMantlet, barrelShroud, mainBarrel, barrelGlowStrip);

    // Optional Twin Side EMP / Micro-Missile Shock Pods
    if (hasShockPods) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`shock_pod_pylon_${tag}`, [sgn * 0.30 * S, 0.02 * S, -0.02 * S], [sgn * 0.45 * S, 0.05 * S, -0.02 * S], [0.04 * S, 0.035 * S], matFrame, { parent: turretYaw });
            const pod = markNamedPart(makeMesh(
                `shock_pod_${tag}`,
                makeRecessedPanel(0.20 * S, 0.22 * S, 0.40 * S, 0.026 * S, 0.075 * S, 0.01 * S, { upAxis: '+z' }),
                matArmor
            ));
            pod.position.set(sgn * 0.49 * S, 0.05 * S, -0.02 * S);
            turretYaw.add(pod);
            for (const wy of [-0.042 * S, 0.042 * S]) {
                const capGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.04 * S], [0, 0.06 * S]], 10);
                capGeo.rotateX(Math.PI * 0.5);
                const warhead = makeMesh(`shock_warhead_${tag}_${wy > 0 ? 't' : 'b'}`, capGeo, matChrome);
                warhead.position.set(sgn * 0.49 * S, 0.05 * S + wy, 0.14 * S);
                turretYaw.add(warhead);
            }
        }
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.06 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(chassisPivot, { name: 'col_drone_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_drone_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(sampleLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            stridePhaseCount: 4
        }
    });
}