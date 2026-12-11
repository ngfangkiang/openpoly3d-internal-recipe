// Asset: hydraulic_door_spreader | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized heavy rescue hydraulic door spreader (Jaws of Life) on rubberized skid rails
// Rig: rotary_mechanism (rear cooling impeller) + articulated twin jaws + telescoping hydraulic links

export const meta = {
    id: 'hydraulic_door_spreader',
    name: 'Hydraulic Door Spreader',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hydraulic_spreader'],
    sceneTags: ['hydraulic', 'spreader', 'rescue', 'emergency', 'firefighter', 'jaws_of_life', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fire_rescue_red', options: ['fire_rescue_red', 'hazard_yellow', 'tactical_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        jawLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        jawSpread: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        hasWorklightKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fire Rescue Standard',
            values: { colorway: 'fire_rescue_red', accentColor: '', jawLength: 1.0, jawSpread: 0.25, hasWorklightKit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Closed Unit',
            values: { colorway: 'hazard_yellow', accentColor: '', jawLength: 0.85, jawSpread: 0.0, hasWorklightKit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Full-Spread Rig',
            values: { colorway: 'tactical_orange', accentColor: '', jawLength: 1.2, jawSpread: 0.85, hasWorklightKit: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Rescue Active',
            values: { colorway: 'fire_rescue_red', accentColor: '#00E5FF', jawLength: 1.05, jawSpread: 0.55, hasWorklightKit: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Hazard Cutter',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', jawLength: 1.1, jawSpread: 0.7, hasWorklightKit: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['fire_rescue_axe_kit', 'portable_hydraulic_pump', 'rescue_airbag_lift_set', 'emergency_command_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fire_rescue_red', 'hazard_yellow', 'tactical_orange'], 'fire_rescue_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const jawLength = clamp(options.jawLength, 0.85, 1.2, 1.0);
    const jawSpread = clamp(options.jawSpread, 0.0, 1.0, 0.25);
    const hasWorklightKit = options.hasWorklightKit !== undefined ? Boolean(options.hasWorklightKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, jawLength, jawSpread, hasWorklightKit, nightMode, scale: S });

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
        fire_rescue_red: { body: '#C93B4B', frame: '#2E343E', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#22262E', glow: '#FFF2CC' },
        hazard_yellow: { body: '#E0A82E', frame: '#2A3038', steel: '#BCC8D4', brass: '#D4A24C', rubber: '#1F232A', glow: '#00E5FF' },
        tactical_orange: { body: '#E35D25', frame: '#323842', steel: '#B5C2CE', brass: '#D8A64E', rubber: '#23272F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.fire_rescue_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        skidH: 0.055 * S,
        skidHalfX: 0.165 * S,
        axisY: 0.235 * S,
        bodyW: 0.275 * S,
        bodyH: 0.215 * S,
        bodyL: 0.44 * S,
        bodyCenterZ: -0.09 * S,
        rBarrel: 0.088 * S,
        packL: 0.19 * S,
        packCenterZ: -0.395 * S,
        rRotor: 0.064 * S,
        clevisZ: 0.22 * S,
        clevisHalfX: 0.078 * S,
        clevisSpanY: 0.082 * S,
        rPin: 0.026 * S,
        ramRestZ: 0.14 * S,
        ramStroke: 0.068 * S,
        jawLen: 0.42 * jawLength * S,
        jawThick: 0.052 * S,
        spreadRad: jawSpread * (36 * Math.PI / 180),
        rGauge: 0.048 * S,
        rHandle: 0.021 * S,
        handleArchY: 0.415 * S
    });

    const matBody = makeMat('mat_spreader_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.36,
        metalness: 0.16,
        hdrMetalness: 0.38,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_spreader_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matSteel = makeMat('mat_spreader_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_spreader_chrome', 'metal_hardware', {
        color: '#DCE4EC',
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.95
    });
    const matBrass = makeMat('mat_spreader_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_spreader_rotor', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_spreader_rubber', 'cloth_accent', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_spreader_glass', 'glass_clear', {
        color: '#D8F0FF',
        roughness: 0.10,
        metalness: 0.10,
        transparent: true,
        opacity: 0.48,
        depthWrite: false
    });
    const matGlow = makeMat('mat_spreader_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_spreader_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.78, Math.PI * 1.45);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 1.68, Math.PI * 2.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('700 BAR', w * 0.5, h * 0.78, w * 0.58);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: '#3FB950',
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });

    const matSpecDecal = makeCanvasDecal('mat_spreader_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B422';
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 6, 36);
            ctx2d.lineTo(i * 44 - 16, 36);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#E6B422';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('RESCUE-700', 30, 118, w - 60);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MAX SPREAD 720 kN', 30, 174, w - 60);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HYDRAULIC DOOR SPREADER', 30, 222, w - 60);
    }, { width: 512, height: 256, transparent: false });

    const matChargeDecal = makeCanvasDecal('mat_spreader_charge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#4B5563';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        const cols = ['#3FB950', '#3FB950', '#3FB950', '#FF9E2C'];
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = cols[i];
            ctx2d.fillRect(28 + i * 52, 34, 38, 60);
        }
    }, {
        width: 256,
        height: 128,
        transparent: false,
        dayEmissive: '#3FB950',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#3FB950',
        nightEmissiveIntensity: 1.20
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fire_rescue_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spreader_body) matByName.mat_spreader_body.color.set(p.body);
        if (matByName.mat_spreader_frame) matByName.mat_spreader_frame.color.set(p.frame);
        if (matByName.mat_spreader_steel) matByName.mat_spreader_steel.color.set(p.steel);
        if (matByName.mat_spreader_glow) {
            matByName.mat_spreader_glow.color.set(g);
            setDayEmissive(matByName.mat_spreader_glow, g, 0.28);
            setNightEmissive(matByName.mat_spreader_glow, g, 1.65);
        }
        if (matByName.mat_spreader_gauge_decal) {
            setDayEmissive(matByName.mat_spreader_gauge_decal, '#3FB950', 0.18);
            setNightEmissive(matByName.mat_spreader_gauge_decal, g, 1.15);
        }
    });

    // 1. Heavy Rubberized Skid Base & Cradle Risers (y = 0 grounded)
    const skidRailGeo = makeRoundedBox(0.056 * S, L.skidH, 0.64 * S, 0.016 * S, 2, 2.5);
    const padGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.095 * S, 0.008 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`spreader_skid_rail_${tag}`, skidRailGeo, matFrame));
        rail.position.set(sgn * L.skidHalfX, L.skidH * 0.5 + 0.012 * S, -0.13 * S);
        animGroup.add(rail);
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`spreader_rubber_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            foot.position.set(sgn * L.skidHalfX, 0.012 * S, -0.13 * S + sz * 0.24 * S);
            animGroup.add(foot);
        }
        const riserF = makeStrutBetween(`spreader_riser_f_${tag}`, [sgn * L.skidHalfX, L.skidH, 0.07 * S], [sgn * 0.095 * S, L.axisY - 0.05 * S, 0.07 * S], [0.024 * S, 0.022 * S], matFrame, { embed: 0.016 * S, parent: animGroup });
        const riserB = makeStrutBetween(`spreader_riser_b_${tag}`, [sgn * L.skidHalfX, L.skidH, -0.34 * S], [sgn * 0.095 * S, L.axisY - 0.05 * S, -0.34 * S], [0.024 * S, 0.022 * S], matFrame, { embed: 0.016 * S, parent: animGroup });
        if (riserF && riserB) {
            riserF.castShadow = true;
            riserB.castShadow = true;
        }
    }
    skidRailGeo.dispose();
    padGeo.dispose();

    const crossBarGeo = makeRoundedBox(L.skidHalfX * 2.0 + 0.02 * S, 0.036 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    for (const [idx, zPos] of [-0.36 * S, 0.09 * S].entries()) {
        const bar = makeMesh(`spreader_skid_crossbar_${idx + 1}`, crossBarGeo, matFrame);
        bar.position.set(0, L.skidH * 0.55 + 0.012 * S, zPos);
        animGroup.add(bar);
    }
    crossBarGeo.dispose();

    // 2. Main Hydraulic Cylinder Barrel & Armored Rescue Shroud
    const barrelGeo = makeLatheProfile([
        [0, -0.26 * S],
        [L.rBarrel * 0.94, -0.26 * S],
        [L.rBarrel, -0.24 * S],
        [L.rBarrel, 0.22 * S],
        [L.rBarrel * 1.08, 0.23 * S],
        [L.rBarrel * 1.08, 0.28 * S],
        [L.rBarrel * 0.72, 0.30 * S],
        [0, 0.30 * S]
    ], 18);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('spreader_hydraulic_barrel', barrelGeo, matFrame));
    barrelMesh.position.set(0, L.axisY, -0.10 * S);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const shroudMesh = markNamedPart(makeMesh(
        'spreader_main_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyL, 0.038 * S, 2, 2.55)),
        matBody
    ));
    shroudMesh.position.set(0, L.axisY, L.bodyCenterZ);
    animGroup.add(shroudMesh);

    // Side Spec Decals & Recessed Cooling Louver Bays
    mountSurfaceDecal('spreader_spec_plate_l', shroudMesh, matSpecDecal, [0.22 * S, 0.11 * S], {
        face: '+x', offsetUV: [0.02 * S, 0.005 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('spreader_spec_plate_r', shroudMesh, matSpecDecal, [0.22 * S, 0.11 * S], {
        face: '-x', offsetUV: [-0.02 * S, 0.005 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const louverL = makeMesh('spreader_louver_l', makeRecessedPanel(0.028 * S, 0.095 * S, 0.13 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '+x' }), matFrame);
    louverL.position.set(L.bodyW * 0.5 + 0.004 * S, L.axisY, L.bodyCenterZ - 0.145 * S);
    const louverR = makeMesh('spreader_louver_r', makeRecessedPanel(0.028 * S, 0.095 * S, 0.13 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '-x' }), matFrame);
    louverR.position.set(-L.bodyW * 0.5 - 0.004 * S, L.axisY, L.bodyCenterZ - 0.145 * S);
    animGroup.add(louverL, louverR);

    // Asymmetric Focal Accents: Right-side Brass Relief Manifold + Left-side Status LED Strip
    const reliefBlock = markNamedPart(makeMesh('spreader_relief_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.105 * S, 0.012 * S, 2, 2.5)), matFrame));
    reliefBlock.position.set(-L.bodyW * 0.5 - 0.022 * S, L.axisY - 0.032 * S, L.bodyCenterZ + 0.12 * S);
    animGroup.add(reliefBlock);

    const valveCapGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.015 * S, 0.028 * S], [0.015 * S, 0.044 * S], [0, 0.044 * S]], 12);
    const reliefValve = makeMesh('spreader_relief_valve_brass', valveCapGeo, matBrass);
    reliefValve.rotation.z = Math.PI * 0.5;
    reliefValve.position.set(-L.bodyW * 0.5 - 0.048 * S, L.axisY - 0.032 * S, L.bodyCenterZ + 0.12 * S);
    animGroup.add(reliefValve);
    valveCapGeo.dispose();

    const statusStrip = makeMesh('spreader_status_led_strip', makeRoundedBox(0.014 * S, 0.020 * S, 0.14 * S, 0.004 * S, 1, 2.4), matGlow, false);
    statusStrip.position.set(L.bodyW * 0.5 + 0.003 * S, L.axisY + 0.072 * S, L.bodyCenterZ + 0.02 * S);
    animGroup.add(statusStrip);

    // Top Manifold Deck, Circular Pressure Gauge & Rear Star-Grip Dead-Man Actuator
    const topDeck = markNamedPart(makeMesh('spreader_top_manifold', makeRoundedBox(0.18 * S, 0.046 * S, 0.24 * S, 0.014 * S, 2, 2.5), matFrame));
    topDeck.position.set(0, L.axisY + L.bodyH * 0.5 + 0.014 * S, L.bodyCenterZ - 0.02 * S);
    animGroup.add(topDeck);

    const gaugePodGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.034 * S],
        [L.rGauge * 1.02, 0.044 * S],
        [0, 0.044 * S]
    ], 18);
    const gaugePod = markNamedPart(makeMesh('spreader_pressure_gauge_pod', gaugePodGeo, matBrass));
    gaugePod.position.set(0.038 * S, L.axisY + L.bodyH * 0.5 + 0.032 * S, L.bodyCenterZ + 0.04 * S);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();

    mountSurfaceDecal('spreader_pressure_dial', gaugePod, matGaugeDecal, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const starGripGeo = makeLatheProfile([
        [0, -0.065 * S],
        [0.028 * S, -0.065 * S],
        [0.036 * S, -0.042 * S],
        [0.036 * S, 0.042 * S],
        [0.028 * S, 0.065 * S],
        [0, 0.065 * S]
    ], 14);
    starGripGeo.rotateX(Math.PI * 0.5);
    const starGrip = markNamedPart(makeMesh('spreader_deadman_throttle', starGripGeo, matRubber));
    starGrip.position.set(-0.042 * S, L.axisY + L.bodyH * 0.5 + 0.058 * S, L.bodyCenterZ - 0.12 * S);
    animGroup.add(starGrip);
    starGripGeo.dispose();

    const throttleNeck = makeStrutBetween('spreader_throttle_neck', [-0.042 * S, L.axisY + L.bodyH * 0.5 + 0.02 * S, L.bodyCenterZ - 0.12 * S], [-0.042 * S, L.axisY + L.bodyH * 0.5 + 0.056 * S, L.bodyCenterZ - 0.12 * S], 0.018 * S, matBrass, { embed: 0.012 * S, parent: animGroup });
    if (throttleNeck) throttleNeck.castShadow = true;

    // 3. Rear Power Pack, Recessed Fan Shroud, Spinning Impeller (rotor_pivot) & Quick-Coupler Ports
    const powerPack = markNamedPart(makeMesh(
        'spreader_rear_power_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.245 * S, 0.20 * S, L.packL, 0.030 * S, 2, 2.55)),
        matFrame
    ));
    powerPack.position.set(0, L.axisY, L.packCenterZ);
    animGroup.add(powerPack);

    mountSurfaceDecal('spreader_charge_display', powerPack, matChargeDecal, [0.11 * S, 0.055 * S], {
        face: '+y', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const fanShroudGeo = makeLatheProfile([
        [L.rRotor * 0.96, 0],
        [L.rRotor * 1.24, 0],
        [L.rRotor * 1.24, 0.042 * S],
        [L.rRotor * 1.08, 0.048 * S],
        [L.rRotor * 0.96, 0.048 * S],
        [L.rRotor * 0.96, 0]
    ], 18);
    fanShroudGeo.rotateX(-Math.PI * 0.5);
    const fanShroud = makeMesh('spreader_rear_fan_shroud', fanShroudGeo, matBody);
    fanShroud.position.set(0, L.axisY + 0.012 * S, L.packCenterZ - L.packL * 0.5 + 0.012 * S);
    animGroup.add(fanShroud);
    fanShroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axisY + 0.012 * S, L.packCenterZ - L.packL * 0.5 - 0.016 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const impellerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, L.rRotor, L.rRotor * 0.62, 0.44), 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('spreader_cooling_impeller', impellerGeo, matRotor)));
    impellerGeo.dispose();

    const rotorHubGeo = makeLatheProfile([[0, -0.020 * S], [0.026 * S, -0.020 * S], [0.026 * S, 0.020 * S], [0, 0.020 * S]], 12);
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('spreader_impeller_hub', rotorHubGeo, matChrome));
    rotorHubGeo.dispose();

    const couplerGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.024 * S, 0.026 * S],
        [0.019 * S, 0.028 * S],
        [0.019 * S, 0.068 * S],
        [0.023 * S, 0.072 * S],
        [0.016 * S, 0.088 * S],
        [0, 0.088 * S]
    ], 12);
    couplerGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const coupler = markNamedPart(makeMesh(`spreader_hyd_coupler_${sgn > 0 ? 'l' : 'r'}`, couplerGeo, matBrass));
        coupler.position.set(sgn * 0.072 * S, L.axisY - 0.058 * S, L.packCenterZ - L.packL * 0.5 + 0.015 * S);
        animGroup.add(coupler);
    }
    couplerGeo.dispose();

    // 4. 360-Degree Ergonomic Rescue Bail Handle
    const bailPts = [
        [-L.bodyW * 0.5 - 0.008 * S, L.axisY + 0.02 * S, L.bodyCenterZ + 0.05 * S],
        [-L.bodyW * 0.5 - 0.065 * S, L.axisY + 0.08 * S, L.bodyCenterZ + 0.05 * S],
        [-L.bodyW * 0.5 - 0.045 * S, L.handleArchY - 0.025 * S, L.bodyCenterZ + 0.03 * S],
        [0, L.handleArchY, L.bodyCenterZ + 0.02 * S],
        [L.bodyW * 0.5 + 0.045 * S, L.handleArchY - 0.025 * S, L.bodyCenterZ + 0.03 * S],
        [L.bodyW * 0.5 + 0.065 * S, L.axisY + 0.08 * S, L.bodyCenterZ + 0.05 * S],
        [L.bodyW * 0.5 + 0.008 * S, L.axisY + 0.02 * S, L.bodyCenterZ + 0.05 * S]
    ];
    const bailHandle = markNamedPart(makeMesh('spreader_bail_handle', makeTaperedTube(bailPts, L.rHandle, 22, 10), matFrame));
    animGroup.add(bailHandle);

    const gripSleeveGeo = makeLatheProfile([[0, -0.085 * S], [L.rHandle * 1.32, -0.085 * S], [L.rHandle * 1.38, -0.065 * S], [L.rHandle * 1.38, 0.065 * S], [L.rHandle * 1.32, 0.085 * S], [0, 0.085 * S]], 12);
    gripSleeveGeo.rotateZ(Math.PI * 0.5);
    const topGripSleeve = makeMesh('spreader_handle_grip_top', gripSleeveGeo, matRubber);
    topGripSleeve.position.set(0, L.handleArchY, L.bodyCenterZ + 0.02 * S);
    animGroup.add(topGripSleeve);
    gripSleeveGeo.dispose();

    const clampGeo = makeRoundedBox(0.036 * S, 0.058 * S, 0.068 * S, 0.010 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const hClamp = makeMesh(`spreader_handle_clamp_${sgn > 0 ? 'l' : 'r'}`, clampGeo, matBrass);
        hClamp.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), L.axisY + 0.02 * S, L.bodyCenterZ + 0.05 * S);
        animGroup.add(hClamp);
    }
    clampGeo.dispose();

    // 5. Front Forged Clevis Yoke, Kingpins & Central Prismatic Hydraulic Ram
    const clevisPlatePts = [
        [-0.108 * S, -0.03 * S],
        [0.108 * S, -0.03 * S],
        [0.122 * S, 0.065 * S],
        [0.095 * S, 0.135 * S],
        [-0.095 * S, 0.135 * S],
        [-0.122 * S, 0.065 * S]
    ];
    const clevisPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clevisPlatePts, 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));
    clevisPlateGeo.rotateX(Math.PI * 0.5);
    for (const [idx, sy] of [-1, 1].entries()) {
        const plate = markNamedPart(makeMesh(`spreader_clevis_plate_${idx === 0 ? 'bot' : 'top'}`, clevisPlateGeo, matFrame));
        plate.position.set(0, L.axisY + sy * (L.clevisSpanY * 0.5 + 0.016 * S), 0.135 * S);
        animGroup.add(plate);
    }
    clevisPlateGeo.dispose();

    const kingpinGeo = makeLatheProfile([
        [0, -0.082 * S],
        [L.rPin * 1.25, -0.082 * S],
        [L.rPin * 1.25, -0.062 * S],
        [L.rPin, -0.058 * S],
        [L.rPin, 0.058 * S],
        [L.rPin * 1.25, 0.062 * S],
        [L.rPin * 1.25, 0.082 * S],
        [0, 0.082 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const pin = markNamedPart(makeMesh(`spreader_kingpin_${sgn > 0 ? 'l' : 'r'}`, kingpinGeo, matBrass));
        pin.position.set(sgn * L.clevisHalfX, L.axisY, L.clevisZ);
        animGroup.add(pin);
    }
    kingpinGeo.dispose();

    const ramSlidePivot = markNamedPart(mountPivotAtLocal('ram_slide_pivot', animGroup, [0, L.axisY, L.ramRestZ], {
        role: 'hydraulic_ram',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.ramStroke] },
        defaultOpenRatio: 0
    }));
    const ramSlideOffset = makeOffsetGroup(ramSlidePivot, 'ram_slide_offset', [0, 0, 0], [0, 0, jawSpread * L.ramStroke]);

    const ramRodGeo = makeLatheProfile([
        [0, -0.14 * S],
        [0.032 * S, -0.14 * S],
        [0.032 * S, 0.03 * S],
        [0, 0.03 * S]
    ], 14);
    ramRodGeo.rotateX(Math.PI * 0.5);
    ramSlideOffset.add(markNamedPart(makeMesh('spreader_ram_rod', ramRodGeo, matChrome)));
    ramRodGeo.dispose();

    const ramYoke = markNamedPart(makeMesh('spreader_ram_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.116 * S, 0.058 * S, 0.062 * S, 0.012 * S, 2, 2.5)), matSteel));
    ramYoke.position.set(0, 0, 0.025 * S);
    ramSlideOffset.add(ramYoke);

    // 6. Articulated Forged Steel Spreader Jaws (jaw_l_pivot & jaw_r_pivot) + Coupled Pistons
    const makeJawArmGeo = (sgn) => {
        const jL = L.jawLen;
        const pts = [
            [sgn * -0.036 * S, -0.028 * S],
            [sgn * 0.046 * S, -0.022 * S],
            [sgn * 0.088 * S, jL * 0.34],
            [sgn * 0.056 * S, jL * 0.72],
            [sgn * 0.012 * S, jL * 0.88],
            [sgn * -0.028 * S, jL * 0.86],
            [sgn * 0.008 * S, jL * 0.58],
            [sgn * 0.018 * S, jL * 0.28],
            [sgn * -0.036 * S, 0.042 * S]
        ];
        if (sgn < 0) pts.reverse();
        const g = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.jawThick, 0.009 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
        g.rotateX(Math.PI * 0.5);
        return g;
    };

    const makeSerratedTipGeo = (sgn) => {
        const tLen = 0.135 * S;
        const pts = [
            [sgn * -0.026 * S, 0],
            [sgn * 0.022 * S, 0],
            [sgn * 0.034 * S, tLen * 0.28],
            [sgn * 0.016 * S, tLen * 0.42],
            [sgn * 0.030 * S, tLen * 0.62],
            [sgn * 0.012 * S, tLen * 0.76],
            [sgn * 0.020 * S, tLen * 0.94],
            [sgn * -0.014 * S, tLen],
            [sgn * -0.026 * S, tLen * 0.55]
        ];
        if (sgn < 0) pts.reverse();
        const g = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.jawThick * 0.86, 0.006 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
        g.rotateX(Math.PI * 0.5);
        return g;
    };

    const jawOffsets = {};
    const tipPinGeo = makeLatheProfile([[0, -0.032 * S], [0.014 * S, -0.032 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]], 10);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jPivot = markNamedPart(mountPivotAtLocal(`jaw_${tag}_pivot`, animGroup, [sgn * L.clevisHalfX, L.axisY, L.clevisZ], {
            role: 'spreader_jaw',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, 42] } : { y: [-42, 0] }
        }));
        const jOffset = makeOffsetGroup(jPivot, `jaw_${tag}_offset`, { rot: [0, sgn * L.spreadRad, 0] });
        jawOffsets[tag] = jOffset;

        const armGeo = makeJawArmGeo(sgn);
        jOffset.add(markNamedPart(makeMesh(`spreader_jaw_arm_${tag}`, armGeo, matSteel)));
        armGeo.dispose();

        const tipGeo = makeSerratedTipGeo(sgn);
        const tipMesh = markNamedPart(makeMesh(`spreader_serrated_tip_${tag}`, tipGeo, matFrame));
        tipMesh.position.set(sgn * -0.004 * S, 0, L.jawLen * 0.80);
        jOffset.add(tipMesh);
        tipGeo.dispose();

        const tipPin = makeMesh(`spreader_tip_lockpin_${tag}`, tipPinGeo, matBrass);
        tipPin.position.set(sgn * -0.004 * S, 0, L.jawLen * 0.835);
        jOffset.add(tipPin);

        const lugMesh = makeMesh(`spreader_jaw_lug_${tag}`, makeRoundedBox(0.038 * S, 0.044 * S, 0.042 * S, 0.008 * S, 1, 2.5), matBody);
        lugMesh.position.set(sgn * 0.068 * S, 0, L.jawLen * 0.30);
        jOffset.add(lugMesh);

        buildTelescopingPiston(
            `jaw_piston_${tag}`,
            ramSlideOffset,
            [sgn * 0.046 * S, 0, 0.025 * S],
            jOffset,
            [sgn * 0.064 * S, 0, L.jawLen * 0.30],
            [0.020 * S, 0.013 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.012 * S, maxStrokeRatio: 1.65 }
        );
    }
    tipPinGeo.dispose();

    // 7. Optional Twin Rescue LED Worklight Kit & Roll-Cage Guard (structure knob)
    if (hasWorklightKit) {
        const podGeo = makeRoundedBox(0.058 * S, 0.046 * S, 0.056 * S, 0.010 * S, 2, 2.5);
        const emitterGeo = makeRoundedBox(0.042 * S, 0.030 * S, 0.010 * S, 0.003 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(0.046 * S, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pod = markNamedPart(makeMesh(`spreader_worklight_pod_${tag}`, podGeo, matFrame));
            pod.position.set(sgn * 0.062 * S, L.axisY + L.clevisSpanY * 0.5 + 0.054 * S, 0.175 * S);
            animGroup.add(pod);

            const emitter = makeMesh(`spreader_worklight_led_${tag}`, emitterGeo, matGlow, false);
            emitter.position.set(sgn * 0.062 * S, L.axisY + L.clevisSpanY * 0.5 + 0.054 * S, 0.202 * S);
            animGroup.add(emitter);

            const lens = makeMesh(`spreader_worklight_lens_${tag}`, lensGeo, matGlass, false);
            lens.position.set(sgn * 0.062 * S, L.axisY + L.clevisSpanY * 0.5 + 0.054 * S, 0.208 * S);
            animGroup.add(lens);
        }
        podGeo.dispose();
        emitterGeo.dispose();
        lensGeo.dispose();

        const guardPts = [
            [-0.105 * S, L.axisY + L.clevisSpanY * 0.5 + 0.022 * S, 0.17 * S],
            [-0.102 * S, L.axisY + L.clevisSpanY * 0.5 + 0.095 * S, 0.17 * S],
            [0.102 * S, L.axisY + L.clevisSpanY * 0.5 + 0.095 * S, 0.17 * S],
            [0.105 * S, L.axisY + L.clevisSpanY * 0.5 + 0.022 * S, 0.17 * S]
        ];
        animGroup.add(markNamedPart(makeMesh('spreader_worklight_guard', makeTaperedTube(guardPts, 0.011 * S, 16, 8), matSteel)));
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.072 * S, L.axisY - 0.058 * S, L.packCenterZ - L.packL * 0.5 - 0.075 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.072 * S, L.axisY - 0.058 * S, L.packCenterZ - L.packL * 0.5 - 0.075 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', jawOffsets.l, [0, 0, L.jawLen * 0.80 + 0.13 * S], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider(animGroup, { name: 'col_spreader_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(jawOffsets.l, { name: 'col_spreader_jaw_l', type: 'box', parentNode: jawOffsets.l, layer: 'mechanism' });
    addAutoCollider(jawOffsets.r, { name: 'col_spreader_jaw_r', type: 'box', parentNode: jawOffsets.r, layer: 'mechanism' });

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