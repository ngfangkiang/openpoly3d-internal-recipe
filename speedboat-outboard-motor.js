// Asset: speedboat_outboard_motor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Marine V8 Outboard Speedboat Motor on Workshop Transom Stand (16C Precision Machinery)
// Features: Concentric Z-Spinning Propeller (radial_z AO), Foldable Tiller Arm, Hydrofoil Kit, 256px RPM Gauge & Racing Decals

export const meta = {
    id: 'speedboat_outboard_motor',
    name: 'Speedboat Outboard Motor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'thruster_mount'],
    sceneTags: ['speedboat', 'motor', 'outboard', 'marine', 'engine', 'propeller', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marine_crimson', options: ['marine_crimson', 'obsidian_racing', 'coastguard_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 3, min: 3, max: 5, step: 1 },
        hasTillerArm: { type: 'boolean', group: 'structure', default: true },
        hasHydrofoil: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Marine Crimson V8',
            values: { colorway: 'marine_crimson', accentColor: '', bladeCount: 3, hasTillerArm: true, hasHydrofoil: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility 3-Blade',
            values: { colorway: 'obsidian_racing', accentColor: '', bladeCount: 3, hasTillerArm: false, hasHydrofoil: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Offshore 5-Blade',
            values: { colorway: 'coastguard_teal', accentColor: '', bladeCount: 5, hasTillerArm: true, hasHydrofoil: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'obsidian_racing', accentColor: '#00E5FF', bladeCount: 4, hasTillerArm: true, hasHydrofoil: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Remote-Helm Hydrofoil',
            values: { colorway: 'coastguard_teal', accentColor: '#FF9E2C', bladeCount: 4, hasTillerArm: false, hasHydrofoil: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['marine_fuel_tank_caddy', 'dockside_winch_crane', 'speedboat_helm_console', 'coastal_buoy_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marine_crimson', 'obsidian_racing', 'coastguard_teal'], 'marine_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 5, 3);
    const hasTillerArm = options.hasTillerArm !== undefined ? Boolean(options.hasTillerArm) : true;
    const hasHydrofoil = options.hasHydrofoil !== undefined ? Boolean(options.hasHydrofoil) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasTillerArm, hasHydrofoil, nightMode, scale: S });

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
        marine_crimson: {
            cowling: '#C93B4B',
            lower: '#3A414A',
            prop: '#D4A24C',
            steel: '#B8C4D0',
            accent: '#FFF6E5',
            wood: '#9C6B3F',
            rubber: '#252932',
            glow: '#FF9E2C'
        },
        obsidian_racing: {
            cowling: '#2C323C',
            lower: '#3E4652',
            prop: '#C8D4E0',
            steel: '#9AA8B8',
            accent: '#E04848',
            wood: '#8A5E36',
            rubber: '#1E222A',
            glow: '#00E5FF'
        },
        coastguard_teal: {
            cowling: '#2B7A78',
            lower: '#363E47',
            prop: '#D4A24C',
            steel: '#C4D0DC',
            accent: '#FF9E2C',
            wood: '#9A693D',
            rubber: '#242930',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.marine_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        standHalfW: 0.34 * S,
        standBackZ: -0.38 * S,
        standFrontZ: 0.28 * S,
        transomY: 0.90 * S,
        transomZ: -0.22 * S,
        motorZ: 0.08 * S,
        panY: 1.01 * S,
        cowlBaseY: 1.05 * S,
        cowlTopY: 1.56 * S,
        propY: 0.31 * S,
        propZ: 0.33 * S,
        rGearcase: 0.088 * S,
        rPropHub: 0.062 * S,
        rPropBlade: 0.205 * S,
        rGauge: 0.072 * S,
        cavPlateY: 0.44 * S
    });

    const matCowling = makeMat('mat_motor_cowling', 'primary_surface', {
        color: pal.cowling, roughness: 0.26, metalness: 0.14,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.14, microKind: 'panel_lines'
    });
    const matLower = makeMat('mat_motor_lower', 'secondary_trim', {
        color: pal.lower, roughness: 0.44, metalness: 0.46,
        hdrMetalness: 0.78, microKind: 'metal'
    });
    const matProp = makeMat('mat_motor_propeller', 'metal_hardware', {
        color: pal.prop, roughness: 0.20, metalness: 0.58,
        hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSteel = makeMat('mat_motor_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_motor_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03,
        microKind: 'rubber'
    });
    const matWood = makeMat('mat_motor_transom_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02,
        microKind: 'wood'
    });
    const matAccent = makeMat('mat_motor_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.46, metalness: 0.06
    });
    const matGlow = makeMat('mat_motor_telemetry_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_motor_rpm_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#E04848';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, Math.PI * 1.9, Math.PI * 2.25);
        ctx2d.stroke();

        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 7 ? '#FF5252' : '#E8F0F8';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.30, cy + Math.sin(ang) * w * 0.30);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.39, cy + Math.sin(ang) * w * 0.39);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM x1000', cx, cy + h * 0.26, w * 0.65);

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.16);
        ctx2d.stroke();

        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matSideStripe = makeCanvasDecal('mat_motor_side_graphic', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.06, h * 0.62);
        ctx2d.lineTo(w * 0.88, h * 0.34);
        ctx2d.lineTo(w * 0.94, h * 0.48);
        ctx2d.lineTo(w * 0.10, h * 0.78);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, h * 0.24);
        ctx2d.lineTo(w * 0.62, h * 0.14);
        ctx2d.lineTo(w * 0.58, h * 0.38);
        ctx2d.lineTo(w * 0.12, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('V8 300', w * 0.17, h * 0.37, w * 0.40);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marine_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_motor_cowling) matByName.mat_motor_cowling.color.set(p.cowling);
        if (matByName.mat_motor_lower) matByName.mat_motor_lower.color.set(p.lower);
        if (matByName.mat_motor_propeller) matByName.mat_motor_propeller.color.set(p.prop);
        if (matByName.mat_motor_steel) matByName.mat_motor_steel.color.set(p.steel);
        if (matByName.mat_motor_accent) matByName.mat_motor_accent.color.set(p.accent);
        if (matByName.mat_motor_telemetry_glow) {
            matByName.mat_motor_telemetry_glow.color.set(g);
            setDayEmissive(matByName.mat_motor_telemetry_glow, g, 0.28);
            setNightEmissive(matByName.mat_motor_telemetry_glow, g, 1.55);
        }
        if (matByName.mat_motor_rpm_gauge) {
            setDayEmissive(matByName.mat_motor_rpm_gauge, g, 0.22);
            setNightEmissive(matByName.mat_motor_rpm_gauge, g, 1.25);
        }
    });

    // --- 1. Workshop Marine Transom Stand ---
    const standGroup = makeGroup('motor_stand_group');
    animGroup.add(standGroup);

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.72 * S, 0.014 * S, 2, 2.5));
    const footGeo = makeRoundedBox(0.092 * S, 0.032 * S, 0.092 * S, 0.012 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const skid = makeMesh(`stand_skid_${tag}`, skidGeo, matLower);
        skid.position.set(sx * L.standHalfW, 0.048 * S, -0.05 * S);
        standGroup.add(skid);

        for (const sz of [-1, 1]) {
            const foot = makeMesh(`stand_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * L.standHalfW, 0.016 * S, sz > 0 ? L.standFrontZ - 0.04 * S : L.standBackZ + 0.04 * S);
            standGroup.add(foot);
        }

        makeStrutBetween(`stand_upright_rear_${tag}`,
            [sx * L.standHalfW, 0.055 * S, L.standBackZ + 0.08 * S],
            [sx * (L.standHalfW - 0.04 * S), L.transomY, L.transomZ],
            0.026 * S, matSteel, { embed: 0.02 * S, radialSeg: 10, parent: standGroup });

        makeStrutBetween(`stand_upright_brace_${tag}`,
            [sx * L.standHalfW, 0.055 * S, L.standFrontZ - 0.06 * S],
            [sx * (L.standHalfW - 0.04 * S), L.transomY - 0.14 * S, L.transomZ],
            0.022 * S, matSteel, { embed: 0.02 * S, radialSeg: 10, parent: standGroup });
    }
    skidGeo.dispose();
    footGeo.dispose();

    const rearCrossbar = makeMesh('stand_rear_crossbar', makeRoundedBox(L.standHalfW * 2.02, 0.048 * S, 0.052 * S, 0.012 * S, 2, 2.5), matLower);
    rearCrossbar.position.set(0, 0.052 * S, L.standBackZ + 0.08 * S);
    const midCrossbar = makeMesh('stand_mid_crossbar', makeRoundedBox((L.standHalfW - 0.03 * S) * 2, 0.042 * S, 0.042 * S, 0.010 * S, 2, 2.5), matSteel);
    midCrossbar.position.set(0, 0.50 * S, L.transomZ - 0.04 * S);
    standGroup.add(rearCrossbar, midCrossbar);

    const transomPlank = markNamedPart(makeMesh('stand_transom_plank', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.22 * S, 0.086 * S, 0.016 * S, 2, 2.5)), matWood));
    transomPlank.position.set(0, L.transomY, L.transomZ);
    standGroup.add(transomPlank);

    const clampCapGeo = makeRoundedBox(0.072 * S, 0.236 * S, 0.102 * S, 0.012 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`stand_transom_cap_${sx > 0 ? 'l' : 'r'}`, clampCapGeo, matLower);
        cap.position.set(sx * (L.standHalfW - 0.04 * S), L.transomY, L.transomZ);
        standGroup.add(cap);
    }
    clampCapGeo.dispose();

    // --- 2. Transom Clamp Bracket & Hydraulic Trim Assembly ---
    const transomSaddle = markNamedPart(makeMesh('motor_transom_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.25 * S, 0.17 * S, 0.022 * S, 2, 2.5)), matLower));
    transomSaddle.position.set(0, L.transomY - 0.01 * S, L.transomZ + 0.06 * S);
    animGroup.add(transomSaddle);

    const screwGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.022 * S],
        [0.014 * S, 0.024 * S], [0.014 * S, 0.11 * S],
        [0.026 * S, 0.115 * S], [0.026 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    const tBarGeo = makeRoundedBox(0.095 * S, 0.020 * S, 0.020 * S, 0.006 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const screw = makeMesh(`motor_clamp_screw_${tag}`, screwGeo, matSteel);
        screw.rotation.x = -Math.PI * 0.5;
        screw.position.set(sx * 0.105 * S, L.transomY - 0.03 * S, L.transomZ - 0.015 * S);
        animGroup.add(screw);

        const tBar = makeMesh(`motor_clamp_handle_${tag}`, tBarGeo, matProp);
        tBar.position.set(sx * 0.105 * S, L.transomY - 0.03 * S, L.transomZ - 0.145 * S);
        animGroup.add(tBar);
    }
    screwGeo.dispose();
    tBarGeo.dispose();

    const swivelTube = makeMesh('motor_swivel_kingpin', makeLatheProfile([
        [0, -0.18 * S], [0.056 * S, -0.18 * S], [0.062 * S, -0.14 * S],
        [0.052 * S, -0.12 * S], [0.052 * S, 0.12 * S],
        [0.064 * S, 0.14 * S], [0.056 * S, 0.18 * S], [0, 0.18 * S]
    ], 14), matLower);
    swivelTube.position.set(0, L.transomY - 0.10 * S, L.transomZ + 0.17 * S);
    animGroup.add(swivelTube);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`motor_trim_cyl_${tag}`,
            [sx * 0.075 * S, L.transomY - 0.13 * S, L.transomZ + 0.11 * S],
            [sx * 0.072 * S, L.transomY - 0.25 * S, L.motorZ - 0.04 * S],
            0.025 * S, matLower, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });
        makeStrutBetween(`motor_trim_rod_${tag}`,
            [sx * 0.072 * S, L.transomY - 0.24 * S, L.motorZ - 0.05 * S],
            [sx * 0.068 * S, L.transomY - 0.34 * S, L.motorZ + 0.02 * S],
            0.015 * S, matSteel, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });
    }

    // --- 3. Sculpted V8 Aero Powerhead Cowling ---
    const cowlGroup = makeGroup('motor_cowling_group');
    animGroup.add(cowlGroup);

    const makeCowlCrossSection = (halfW, botY, topY, crownPinch) => [
        [0, botY],
        [halfW * 0.78, botY + 0.02 * S],
        [halfW, botY + (topY - botY) * 0.34],
        [halfW * 0.94, botY + (topY - botY) * 0.72],
        [halfW * crownPinch, topY - 0.02 * S],
        [0, topY],
        [-halfW * crownPinch, topY - 0.02 * S],
        [-halfW * 0.94, botY + (topY - botY) * 0.72],
        [-halfW, botY + (topY - botY) * 0.34],
        [-halfW * 0.78, botY + 0.02 * S]
    ];

    const cowlPath = [
        [0, 0, L.motorZ - 0.28 * S],
        [0, 0, L.motorZ - 0.18 * S],
        [0, 0, L.motorZ + 0.02 * S],
        [0, 0, L.motorZ + 0.22 * S],
        [0, 0, L.motorZ + 0.32 * S]
    ];
    const cowlStations = [
        { t: 0.00, profile: makeCowlCrossSection(0.11 * S, L.cowlBaseY + 0.06 * S, L.cowlTopY - 0.14 * S, 0.56), scaleX: 1, scaleY: 1 },
        { t: 0.18, profile: makeCowlCrossSection(0.22 * S, L.cowlBaseY, L.cowlTopY - 0.03 * S, 0.62), scaleX: 1, scaleY: 1 },
        { t: 0.55, profile: makeCowlCrossSection(0.25 * S, L.cowlBaseY, L.cowlTopY, 0.64), scaleX: 1, scaleY: 1 },
        { t: 0.85, profile: makeCowlCrossSection(0.22 * S, L.cowlBaseY + 0.01 * S, L.cowlTopY - 0.04 * S, 0.60), scaleX: 1, scaleY: 1 },
        { t: 1.00, profile: makeCowlCrossSection(0.14 * S, L.cowlBaseY + 0.05 * S, L.cowlTopY - 0.12 * S, 0.55), scaleX: 1, scaleY: 1 }
    ];
    const cowlGeo = bakeConvexEdgeHighlight(makeLoftSurface(cowlPath, cowlStations, {
        tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }));
    const cowlingMesh = markNamedPart(makeMesh('motor_aero_cowling', cowlGeo, matCowling));
    cowlGroup.add(cowlingMesh);

    mountSurfaceDecal('motor_graphic_l', cowlingMesh, matSideStripe, [0.40 * S, 0.19 * S], {
        face: '+x', offsetUV: [0.02 * S, 0.02 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: cowlGroup
    });
    mountSurfaceDecal('motor_graphic_r', cowlingMesh, matSideStripe, [0.40 * S, 0.19 * S], {
        face: '-x', offsetUV: [-0.02 * S, 0.02 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: cowlGroup
    });

    const lowerPan = markNamedPart(makeMesh('motor_lower_pan', bakeConvexEdgeHighlight(makeRoundedBox(0.45 * S, 0.12 * S, 0.50 * S, 0.035 * S, 2, 2.5, 1.12)), matLower));
    lowerPan.position.set(0, L.panY, L.motorZ + 0.02 * S);
    cowlGroup.add(lowerPan);

    const gasketRing = makeMesh('motor_cowl_gasket', makeRoundedBox(0.48 * S, 0.026 * S, 0.53 * S, 0.012 * S, 2, 2.5), matRubber);
    gasketRing.position.set(0, L.cowlBaseY + 0.012 * S, L.motorZ + 0.02 * S);
    cowlGroup.add(gasketRing);

    const topScoop = makeMesh('motor_top_intake_scoop', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, 0.34 * S, 0.024 * S, 2, 2.5, 0.84)), matLower);
    topScoop.position.set(0, L.cowlTopY + 0.014 * S, L.motorZ + 0.01 * S);
    cowlGroup.add(topScoop);

    const topVent = makeMesh('motor_top_intake_vent', makeRecessedPanel(0.17 * S, 0.032 * S, 0.22 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }), matRubber);
    topVent.position.set(0, L.cowlTopY + 0.044 * S, L.motorZ + 0.02 * S);
    cowlGroup.add(topVent);

    const aftGrille = makeMesh('motor_aft_louver_panel', makeRecessedPanel(0.21 * S, 0.18 * S, 0.045 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }), matLower);
    aftGrille.position.set(0, L.cowlBaseY + 0.24 * S, L.motorZ + 0.30 * S);
    cowlGroup.add(aftGrille);

    const slatGeo = makeRoundedBox(0.15 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`motor_louver_slat_${i + 1}`, slatGeo, matSteel);
        slat.position.set(0, L.cowlBaseY + 0.185 * S + i * 0.036 * S, L.motorZ + 0.315 * S);
        cowlGroup.add(slat);
    }
    slatGeo.dispose();

    const cowlLatch = makeMesh('motor_cowl_latch', makeRoundedBox(0.088 * S, 0.054 * S, 0.038 * S, 0.010 * S, 1, 2.5), matSteel);
    cowlLatch.position.set(0, L.cowlBaseY + 0.025 * S, L.motorZ + 0.295 * S);
    cowlGroup.add(cowlLatch);

    // --- 4. Hero Asymmetry: Left Telemetry Gauge Pod & Beacon + Right Fuel/Water Ports ---
    const gaugePod = markNamedPart(makeMesh('motor_gauge_pod', makeLatheProfile([
        [0, 0], [L.rGauge * 1.16, 0], [L.rGauge * 1.16, 0.045 * S],
        [L.rGauge * 1.04, 0.068 * S], [0, 0.068 * S]
    ], 16), matLower));
    gaugePod.rotation.x = Math.PI * 0.5;
    gaugePod.position.set(0.18 * S, L.cowlBaseY + 0.09 * S, L.motorZ + 0.27 * S);
    cowlGroup.add(gaugePod);

    const gaugeBezel = makeMesh('motor_gauge_bezel', new THREE.TorusGeometry(L.rGauge * 1.02, 0.011 * S, 8, 18), matSteel);
    gaugeBezel.position.set(0.18 * S, L.cowlBaseY + 0.09 * S, L.motorZ + 0.338 * S);
    cowlGroup.add(gaugeBezel);

    mountSurfaceDecal('motor_rpm_dial', gaugePod, matGaugeDecal, [L.rGauge * 1.82, L.rGauge * 1.82], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: cowlGroup
    });

    const beaconBase = makeMesh('motor_beacon_collar', makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.024 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]
    ], 12), matSteel);
    beaconBase.position.set(0.14 * S, L.cowlTopY - 0.01 * S, L.motorZ - 0.06 * S);
    const beaconDome = makeMesh('motor_status_beacon', new THREE.SphereGeometry(0.034 * S, 12, 8), matGlow, false);
    beaconDome.position.set(0.14 * S, L.cowlTopY + 0.038 * S, L.motorZ - 0.06 * S);
    cowlGroup.add(beaconBase, beaconDome);

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.022 * S],
        [0.028 * S, 0.024 * S], [0.028 * S, 0.072 * S],
        [0.034 * S, 0.074 * S], [0.034 * S, 0.092 * S], [0, 0.092 * S]
    ], 12);
    const fuelPort = makeMesh('motor_fuel_port', portFlangeGeo, matProp);
    fuelPort.rotation.z = Math.PI * 0.5;
    fuelPort.position.set(-0.21 * S, L.panY - 0.01 * S, L.motorZ - 0.06 * S);
    const flushPort = makeMesh('motor_flush_port', portFlangeGeo, matSteel);
    flushPort.rotation.z = Math.PI * 0.5;
    flushPort.position.set(-0.21 * S, L.panY - 0.01 * S, L.motorZ + 0.12 * S);
    cowlGroup.add(fuelPort, flushPort);
    portFlangeGeo.dispose();

    const fuelHoseGeo = makeTaperedTube([
        [-0.27 * S, L.panY - 0.01 * S, L.motorZ - 0.06 * S],
        [-0.31 * S, L.panY - 0.14 * S, L.motorZ - 0.16 * S],
        [-0.25 * S, L.transomY - 0.04 * S, L.transomZ + 0.05 * S]
    ], 0.016 * S, 12, 8);
    animGroup.add(makeMesh('motor_braided_fuel_line', fuelHoseGeo, matRubber));
    fuelHoseGeo.dispose();

    // --- 5. Midsection Drive Shaft Leg & Lower Unit Torpedo Gearcase ---
    const lowerGroup = makeGroup('motor_lower_unit_group');
    animGroup.add(lowerGroup);

    const legGeo = bakeConvexEdgeHighlight(makeLoftSurface([
        [0, L.cavPlateY - 0.02 * S, L.motorZ + 0.02 * S],
        [0, L.cavPlateY + 0.24 * S, L.motorZ + 0.02 * S],
        [0, L.panY + 0.01 * S, L.motorZ + 0.02 * S]
    ], [
        { t: 0.0, profile: 'airfoil', chord: 0.28 * S, thickness: 0.11 * S },
        { t: 0.5, profile: 'airfoil', chord: 0.32 * S, thickness: 0.15 * S },
        { t: 1.0, profile: 'airfoil', chord: 0.38 * S, thickness: 0.22 * S }
    ], { tubularSeg: 10, radialSeg: 12, normalHint: [0, 0, -1], binormalHint: [1, 0, 0], smoothCapNormals: true }));
    const legMesh = markNamedPart(makeMesh('motor_driveshaft_leg', legGeo, matLower));
    lowerGroup.add(legMesh);

    const gearcaseGeo = makeLatheProfile([
        [0, -0.25 * S],
        [L.rGearcase * 0.42, -0.21 * S],
        [L.rGearcase * 0.86, -0.13 * S],
        [L.rGearcase, -0.02 * S],
        [L.rGearcase * 0.96, 0.14 * S],
        [L.rGearcase * 0.82, 0.21 * S],
        [0, 0.21 * S]
    ], 18);
    gearcaseGeo.rotateX(Math.PI * 0.5);
    const gearcaseMesh = markNamedPart(makeMesh('motor_torpedo_gearcase', gearcaseGeo, matLower));
    gearcaseMesh.position.set(0, L.propY, L.motorZ + 0.02 * S);
    lowerGroup.add(gearcaseMesh);

    const skegPts = [
        [-0.08 * S, 0.02 * S],
        [0.11 * S, 0.02 * S],
        [0.09 * S, -0.22 * S],
        [-0.02 * S, -0.23 * S],
        [-0.12 * S, -0.10 * S]
    ];
    const skegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skegPts, 0.028 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    const skegMesh = markNamedPart(makeMesh('motor_lower_skeg', skegGeo, matLower));
    skegMesh.position.set(0, L.propY - 0.02 * S, L.motorZ + 0.02 * S);
    lowerGroup.add(skegMesh);
    skegGeo.dispose();

    const cavPlatePts = [
        [-0.12 * S, -0.14 * S],
        [0.12 * S, -0.14 * S],
        [0.15 * S, 0.22 * S],
        [0.08 * S, 0.28 * S],
        [-0.08 * S, 0.28 * S],
        [-0.15 * S, 0.22 * S]
    ];
    const cavPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cavPlatePts, 0.026 * S, 0.007 * S, { axis: 'y', bevelSegments: 1 }));
    const cavPlate = markNamedPart(makeMesh('motor_antiventilation_plate', cavPlateGeo, matLower));
    cavPlate.position.set(0, L.cavPlateY, L.motorZ + 0.05 * S);
    lowerGroup.add(cavPlate);
    cavPlateGeo.dispose();

    const exhaustRingGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.038 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`motor_exhaust_relief_${sx > 0 ? 'l' : 'r'}`, exhaustRingGeo, matSteel);
        port.rotation.x = Math.PI * 0.5;
        port.position.set(sx * 0.056 * S, L.panY - 0.16 * S, L.motorZ + 0.17 * S);
        lowerGroup.add(port);
    }
    exhaustRingGeo.dispose();

    // --- 6. Optional Hydrofoil Stabilizer Wings & Twin Exhaust Tips ---
    if (hasHydrofoil) {
        const wingPts = [
            [0.00 * S, -0.11 * S],
            [0.21 * S, -0.02 * S],
            [0.23 * S, 0.14 * S],
            [0.15 * S, 0.21 * S],
            [0.00 * S, 0.18 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.022 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 }));
        const tipGeo = makeRoundedBox(0.024 * S, 0.072 * S, 0.15 * S, 0.007 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const wing = makeMesh(`motor_hydrofoil_wing_${tag}`, wingGeo, matCowling);
            wing.position.set(sx * 0.11 * S, L.cavPlateY + 0.006 * S, L.motorZ + 0.07 * S);
            if (sx < 0) wing.rotation.z = Math.PI;
            lowerGroup.add(wing);

            const tip = makeMesh(`motor_hydrofoil_tip_${tag}`, tipGeo, matAccent);
            tip.position.set(sx * 0.32 * S, L.cavPlateY + 0.028 * S, L.motorZ + 0.14 * S);
            tip.rotation.z = -sx * 0.22;
            lowerGroup.add(tip);
        }
        wingGeo.dispose();
        tipGeo.dispose();

        const pipeGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.095 * S], [0.030 * S, 0.105 * S], [0, 0.105 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const pipe = makeMesh(`motor_racing_exhaust_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matSteel);
            pipe.rotation.x = Math.PI * 0.52;
            pipe.position.set(sx * 0.095 * S, L.panY - 0.10 * S, L.motorZ + 0.18 * S);
            lowerGroup.add(pipe);
        }
        pipeGeo.dispose();
    }

    // --- 7. Concentric Z-Spinning Marine Propeller (rotor_pivot) ---
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.propY, L.propZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.10 * S],
        [L.rPropHub * 1.12, -0.10 * S],
        [L.rPropHub * 1.06, -0.05 * S],
        [L.rPropHub, 0.05 * S],
        [L.rPropHub * 0.84, 0.09 * S],
        [0, 0.09 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('motor_prop_hub', hubGeo, matProp)));
    hubGeo.dispose();

    const coneGeo = makeLatheProfile([
        [0, 0.075 * S],
        [L.rPropHub * 0.68, 0.075 * S],
        [L.rPropHub * 0.48, 0.125 * S],
        [L.rPropHub * 0.18, 0.160 * S],
        [0, 0.168 * S]
    ], 14);
    coneGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('motor_prop_cone', coneGeo, matSteel));
    coneGeo.dispose();

    const bladePts = [
        [-0.022 * S, 0.030 * S],
        [0.026 * S, 0.030 * S],
        [0.068 * S, L.rPropBlade * 0.56],
        [0.044 * S, L.rPropBlade * 0.94],
        [-0.008 * S, L.rPropBlade],
        [-0.048 * S, L.rPropBlade * 0.72],
        [-0.036 * S, L.rPropBlade * 0.34]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.015 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < bladeCount; i++) {
        const bladeHolder = makeGroup(`motor_prop_blade_holder_${i + 1}`);
        bladeHolder.rotation.z = (i / bladeCount) * Math.PI * 2;
        const blade = makeMesh(`motor_prop_blade_${i + 1}`, bladeGeo, matProp);
        blade.rotation.y = 0.54;
        blade.rotation.x = 0.08;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // --- 8. Optional Articulated Tiller Steering Arm ---
    if (hasTillerArm) {
        const tillerPivot = markNamedPart(mountPivotAtLocal('tiller_pivot', animGroup, [0.19 * S, L.panY - 0.02 * S, L.motorZ - 0.14 * S], {
            role: 'steering_tiller',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-55, 25] }
        }));
        const tillerOffset = makeOffsetGroup(tillerPivot, 'tiller_offset', { rot: [0.14, 0.24, 0], pos: [0, 0, 0] });

        const tillerKnuckle = makeMesh('motor_tiller_knuckle', makeRoundedBox(0.068 * S, 0.072 * S, 0.085 * S, 0.016 * S, 2, 2.5), matLower);
        tillerOffset.add(tillerKnuckle);

        const armShaftGeo = makeTaperedTube([
            [0, 0, -0.02 * S],
            [0.03 * S, 0.02 * S, -0.20 * S],
            [0.05 * S, 0.04 * S, -0.36 * S]
        ], [0.028 * S, 0.024 * S, 0.022 * S], 10, 10);
        tillerOffset.add(markNamedPart(makeMesh('motor_tiller_arm', armShaftGeo, matLower)));
        armShaftGeo.dispose();

        const gripGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.031 * S, 0.025 * S],
            [0.030 * S, 0.175 * S], [0.026 * S, 0.195 * S], [0, 0.198 * S]
        ], 14);
        gripGeo.rotateX(-Math.PI * 0.5);
        const gripMesh = markNamedPart(makeMesh('motor_throttle_grip', gripGeo, matRubber));
        gripMesh.position.set(0.05 * S, 0.04 * S, -0.35 * S);
        tillerOffset.add(gripMesh);
        gripGeo.dispose();

        const killBtn = makeMesh('motor_kill_switch', makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0, 0.022 * S]
        ], 10), matAccent);
        killBtn.position.set(0.05 * S, 0.066 * S, -0.33 * S);
        tillerOffset.add(killBtn);
    }

    // --- 9. Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, [-0.30 * S, L.panY - 0.01 * S, L.motorZ - 0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.30 * S, L.panY - 0.01 * S, L.motorZ + 0.12 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.propY, L.propZ + 0.18 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(standGroup, { name: 'col_stand_frame', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(cowlGroup, { name: 'col_powerhead_cowling', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([lowerGroup, rotorPivot], { name: 'col_lower_unit_prop', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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