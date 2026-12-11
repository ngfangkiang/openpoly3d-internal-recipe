// Asset: security_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Autonomous quad-rotor security drone with 360° gimbal camera, ducted guards & tactical spotlight pod.

export const meta = {
    id: 'security_drone',
    name: 'Autonomous Security Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'surveillance_gimbal', 'hover_patrol'],
    sceneTags: ['drone', 'security', 'surveillance', 'quadcopter', 'sci_fi', 'patrol', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_white', options: ['tactical_white', 'stealth_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasRotorGuards: { type: 'boolean', group: 'structure', default: true },
        hasSpotlightPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Patrol Unit',
            values: { colorway: 'tactical_white', accentColor: '', bladeCount: 3, hasRotorGuards: true, hasSpotlightPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Recon Micro',
            values: { colorway: 'stealth_slate', accentColor: '', bladeCount: 2, hasRotorGuards: false, hasSpotlightPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Riot Enforcer',
            values: { colorway: 'hazard_amber', accentColor: '', bladeCount: 4, hasRotorGuards: true, hasSpotlightPod: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Alert Scanner',
            values: { colorway: 'stealth_slate', accentColor: '#FF3B6B', bladeCount: 3, hasRotorGuards: true, hasSpotlightPod: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Interceptor Open-Rotor',
            values: { colorway: 'tactical_white', accentColor: '#00E5FF', bladeCount: 4, hasRotorGuards: false, hasSpotlightPod: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_comms_relay', 'security_charging_dock', 'patrol_sentry_turret', 'biometric_airlock_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_white', 'stealth_slate', 'hazard_amber'], 'tactical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 2, 4, 3);
    const hasRotorGuards = options.hasRotorGuards !== undefined ? Boolean(options.hasRotorGuards) : true;
    const hasSpotlightPod = options.hasSpotlightPod !== undefined ? Boolean(options.hasSpotlightPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasRotorGuards, hasSpotlightPod, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_white: { hull: '#DCE4EC', frame: '#2E3440', metal: '#9AA7B6', trim: '#252B36', glow: '#00E5FF', stripe: '#2F6FD6' },
        stealth_slate: { hull: '#38404D', frame: '#1F242D', metal: '#8390A0', trim: '#171B22', glow: '#FF3B6B', stripe: '#4A5568' },
        hazard_amber: { hull: '#E59F28', frame: '#2B3038', metal: '#A6B2C0', trim: '#1E2228', glow: '#FF9E2C', stripe: '#22262E' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyY: 0.34 * S,
        bodyHalfW: 0.20 * S,
        bodyHalfL: 0.27 * S,
        bodyH: 0.16 * S,
        armX: 0.41 * S,
        armZ: 0.36 * S,
        rotorY: 0.085 * S,
        rRotor: 0.195 * S,
        rGuard: 0.228 * S,
        rNacelle: 0.052 * S,
        rHub: 0.036 * S,
        skidX: 0.24 * S,
        skidL: 0.44 * S,
        skidH: 0.030 * S,
        gimbalDropY: 0.115 * S,
        gimbalZ: 0.06 * S,
        rGimbal: 0.068 * S,
        rLens: 0.036 * S,
        lensFrontZ: 0.095 * S
    });

    const matHull = makeMat('mat_drone_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.38, metalness: 0.12, hdrClearcoat: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drone_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.64, metalness: 0.18, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotorBlade = makeMat('mat_drone_blade', 'metal_hardware', {
        color: pal.trim, roughness: 0.34, metalness: 0.24, aoAxis: 'radial_y'
    });
    const matRotorHub = makeMat('mat_drone_hub', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#4AA8D8', roughness: 0.08, metalness: 0.22,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRear = makeMat('mat_drone_nav_rear', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.16, metalness: 0.08,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.35
    });

    const matTopStencil = makeCanvasDecal('mat_drone_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.14);
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.12, h * 0.34, w * 0.76, h * 0.34);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.14, h * 0.36, w * 0.72, h * 0.30);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC-04', w * 0.5, h * 0.51, w * 0.64);
        ctx2d.fillStyle = '#E59F28';
        for (let i = 0; i < 4; i++) {
            const x0 = w * (0.18 + i * 0.18);
            ctx2d.beginPath();
            ctx2d.moveTo(x0, h * 0.86);
            ctx2d.lineTo(x0 + w * 0.08, h * 0.74);
            ctx2d.lineTo(x0 + w * 0.14, h * 0.74);
            ctx2d.lineTo(x0 + w * 0.06, h * 0.86);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 256, transparent: true, roughness: 0.42 });

    const matNoseVisor = makeCanvasDecal('mat_drone_visor_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.12, h * 0.38, w * 0.76, h * 0.24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(w * 0.42, h * 0.42, w * 0.16, h * 0.16);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_hull) matByName.mat_drone_hull.color.set(p.hull);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
        if (matByName.mat_drone_hub) matByName.mat_drone_hub.color.set(p.metal);
        if (matByName.mat_drone_blade) matByName.mat_drone_blade.color.set(p.trim);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.35);
            setNightEmissive(matByName.mat_drone_glow, g, 1.55);
        }
        if (matByName.mat_drone_visor_ui) {
            setDayEmissive(matByName.mat_drone_visor_ui, g, 0.30);
            setNightEmissive(matByName.mat_drone_visor_ui, g, 1.45);
        }
    });

    // Single structural root pivot under animGroup
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.bodyY, 0], {
        role: 'chassis_root', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.04 * S, 0.06 * S] }
    }));

    // Primary sculpted fuselage carapace (lofted along Z)
    const sRear = [[-0.65, -0.42], [0.65, -0.42], [0.85, 0.05], [0.58, 0.56], [-0.58, 0.56], [-0.85, 0.05]];
    const sMid = [[-0.82, -0.48], [0.82, -0.48], [1.0, 0.06], [0.76, 0.64], [-0.76, 0.64], [-1.0, 0.06]];
    const sFront = [[-0.56, -0.36], [0.56, -0.36], [0.72, 0.04], [0.48, 0.44], [-0.48, 0.44], [-0.72, 0.04]];

    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 0, -L.bodyHalfL], [0, 0.008 * S, -0.06 * S], [0, 0.004 * S, 0.12 * S], [0, -0.012 * S, L.bodyHalfL]],
        [
            { t: 0.0, profile: sRear, scaleX: 0.145 * S, scaleY: 0.115 * S },
            { t: 0.36, profile: sMid, scaleX: L.bodyHalfW, scaleY: L.bodyH * 0.88 },
            { t: 0.72, profile: sMid, scaleX: L.bodyHalfW * 0.94, scaleY: L.bodyH * 0.82 },
            { t: 1.0, profile: sFront, scaleX: 0.135 * S, scaleY: 0.105 * S }
        ],
        { tubularSeg: 14, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    ));
    const mainHull = markNamedPart(makeMesh('drone_main_hull', hullGeo, matHull));
    chassisPivot.add(mainHull);

    // Lower armored avionics belly core
    const bellyCore = markNamedPart(makeMesh(
        'drone_belly_core',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.095 * S, 0.40 * S, 0.024 * S, 2, 2.4)),
        matFrame
    ));
    bellyCore.position.set(0, -0.055 * S, -0.01 * S);
    chassisPivot.add(bellyCore);

    // Dorsal recessed battery bay & top armor cap
    const dorsalCap = markNamedPart(makeMesh(
        'drone_dorsal_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.048 * S, 0.32 * S, 0.018 * S, 2, 2.45)),
        matHull
    ));
    dorsalCap.position.set(0, 0.092 * S, -0.02 * S);
    chassisPivot.add(dorsalCap);

    mountSurfaceDecal('drone_top_stencil', dorsalCap, matTopStencil, [0.19 * S, 0.19 * S], {
        face: '+y', offsetUV: [0, 0.01 * S], surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const batteryPack = makeMesh(
        'drone_battery_pack',
        makeRecessedPanel(0.16 * S, 0.036 * S, 0.13 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }),
        matFrame
    );
    batteryPack.position.set(0, 0.105 * S, -0.17 * S);
    chassisPivot.add(batteryPack);

    // Front optical sensor brow & nose visor
    const noseBezel = markNamedPart(makeMesh(
        'drone_nose_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, 0.055 * S, 0.014 * S, 2, 2.5)),
        matFrame
    ));
    noseBezel.position.set(0, 0.004 * S, L.bodyHalfL - 0.008 * S);
    chassisPivot.add(noseBezel);

    mountSurfaceDecal('drone_nose_sensor_strip', noseBezel, matNoseVisor, [0.115 * S, 0.034 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    // Side cooling intake louvers (+X and -X)
    for (const sx of [-1, 1]) {
        const intake = makeMesh(
            `drone_side_intake_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.032 * S, 0.068 * S, 0.18 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matFrame
        );
        intake.position.set(sx * (L.bodyHalfW - 0.008 * S), 0.006 * S, -0.01 * S);
        chassisPivot.add(intake);
    }

    // Rear heat-sink fins, charging port & rear nav beacons (back_34 detail)
    const rearPanel = makeMesh(
        'drone_rear_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.088 * S, 0.042 * S, 0.012 * S, 2, 2.5)),
        matFrame
    );
    rearPanel.position.set(0, -0.004 * S, -L.bodyHalfL + 0.005 * S);
    chassisPivot.add(rearPanel);

    const finGeo = makeRoundedBox(0.12 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`drone_rear_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(0, -0.026 * S + f * 0.024 * S, -L.bodyHalfL - 0.014 * S);
        chassisPivot.add(fin);
    }
    finGeo.dispose();

    const chargePortGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.014 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    chargePortGeo.rotateX(-Math.PI * 0.5);
    const chargePort = makeMesh('drone_charge_port', chargePortGeo, matMetal);
    chargePort.position.set(0, -0.052 * S, -L.bodyHalfL + 0.018 * S);
    chassisPivot.add(chargePort);
    chargePortGeo.dispose();

    const navGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const rearLed = makeMesh(`drone_rear_nav_${sx > 0 ? 'l' : 'r'}`, navGeo, matNavRear, false);
        rearLed.position.set(sx * 0.068 * S, 0.036 * S, -L.bodyHalfL - 0.006 * S);
        chassisPivot.add(rearLed);
    }
    navGeo.dispose();

    // Landing skids & angled shock-absorbing struts (grounded cleanly at y = 0)
    const skidLocalY = -L.bodyY + L.skidH * 0.5;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.skidH, L.skidL, 0.010 * S, 2, 2.5));
    const padGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.072 * S, 0.008 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`drone_skid_${tag}`, skidGeo, matFrame));
        skid.position.set(sx * L.skidX, skidLocalY, -0.01 * S);
        chassisPivot.add(skid);

        for (const sz of [-1, 1]) {
            const footPad = makeMesh(`drone_skid_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            footPad.position.set(sx * L.skidX, skidLocalY - 0.004 * S, -0.01 * S + sz * (L.skidL * 0.42));
            chassisPivot.add(footPad);

            makeStrutBetween(
                `drone_skid_strut_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [sx * 0.115 * S, -0.068 * S, -0.01 * S + sz * 0.125 * S],
                [sx * L.skidX, skidLocalY + 0.008 * S, -0.01 * S + sz * 0.145 * S],
                [0.015 * S, 0.013 * S], matMetal, { embed: 0.018 * S, parent: chassisPivot }
            );
        }
    }
    skidGeo.dispose();
    padGeo.dispose();

    // 4 Quad-Rotor Outrigger Arms, Motor Nacelles, Spinning Rotors & Optional Ducted Guards
    const nacelleGeo = makeLatheProfile([
        [0, -0.052 * S], [0.028 * S, -0.052 * S], [L.rNacelle * 0.88, -0.038 * S],
        [L.rNacelle, -0.012 * S], [L.rNacelle, 0.028 * S], [L.rNacelle * 0.78, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const hubCapGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rHub, -0.016 * S], [L.rHub * 0.92, 0.012 * S], [L.rHub * 0.42, 0.032 * S], [0, 0.038 * S]
    ], 14);
    const bladePts = [
        [0.018 * S, -0.014 * S], [L.rRotor * 0.45, -0.022 * S], [L.rRotor * 0.88, -0.017 * S],
        [L.rRotor, -0.004 * S], [L.rRotor, 0.006 * S], [L.rRotor * 0.84, 0.018 * S],
        [L.rRotor * 0.40, 0.020 * S], [0.018 * S, 0.012 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.008 * S, 0.0025 * S, { axis: 'y', bevelSegments: 1 });
    const collarGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.068 * S, 0.012 * S, 1, 2.4);

    const rotors = [
        { tag: 'fl', sx: 1, sz: 1, spinSign: 1 },
        { tag: 'fr', sx: -1, sz: 1, spinSign: -1 },
        { tag: 'rl', sx: 1, sz: -1, spinSign: -1 },
        { tag: 'rr', sx: -1, sz: -1, spinSign: 1 }
    ];

    for (let idx = 0; idx < rotors.length; idx++) {
        const { tag, sx, sz, spinSign } = rotors[idx];
        const rx = sx * L.armX;
        const rz = sz * L.armZ;
        const rootX = sx * 0.14 * S;
        const rootZ = sz * 0.14 * S;

        // Main carbon outrigger boom + lower diagonal brace
        makeStrutBetween(
            `drone_arm_main_${tag}`,
            [rootX, 0.020 * S, rootZ],
            [rx, L.rotorY - 0.036 * S, rz],
            [0.026 * S, 0.020 * S], matFrame, { embed: 0.024 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `drone_arm_brace_${tag}`,
            [rootX, -0.044 * S, rootZ],
            [rx, L.rotorY - 0.052 * S, rz],
            [0.013 * S, 0.011 * S], matMetal, { embed: 0.018 * S, parent: chassisPivot }
        );

        const armCollar = makeMesh(`drone_arm_collar_${tag}`, collarGeo, matHull);
        armCollar.position.set(sx * 0.175 * S, 0.018 * S, sz * 0.165 * S);
        armCollar.rotation.y = Math.atan2(rx - rootX, rz - rootZ);
        chassisPivot.add(armCollar);

        // Motor nacelle housing
        const nacelle = markNamedPart(makeMesh(`drone_nacelle_${tag}`, nacelleGeo, matHull));
        nacelle.position.set(rx, L.rotorY - 0.042 * S, rz);
        chassisPivot.add(nacelle);

        // Localized nav ring LED under motor nacelle
        const navRingGeo = new THREE.TorusGeometry(L.rNacelle * 0.86, 0.007 * S, 6, 14);
        navRingGeo.rotateX(Math.PI * 0.5);
        const navRing = makeMesh(`drone_nacelle_led_${tag}`, navRingGeo, sz > 0 ? matGlow : matNavRear, false);
        navRing.position.set(rx, L.rotorY - 0.068 * S, rz);
        chassisPivot.add(navRing);
        navRingGeo.dispose();

        // Continuous rotary pivot centered at [0, 0, 0] for zero eccentricity
        const rotorPivot = markNamedPart(mountPivotAtLocal(`rotor_${tag}_pivot`, chassisPivot, [rx, L.rotorY + 0.016 * S, rz], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: spinSign * 180, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const hubCap = makeMesh(`drone_hub_${tag}`, hubCapGeo, matRotorHub);
        rotorPivot.add(hubCap);

        for (let b = 0; b < bladeCount; b++) {
            const ang = (b / bladeCount) * Math.PI * 2;
            const blade = makeMesh(`drone_blade_${tag}_${b + 1}`, bladeGeo, matRotorBlade);
            blade.rotation.y = ang;
            blade.rotation.x = spinSign * 0.16;
            rotorPivot.add(blade);
        }

        // Optional protective ducted rotor guard ring (outside blade sweep)
        if (hasRotorGuards) {
            const guardRingGeo = new THREE.TorusGeometry(L.rGuard, 0.013 * S, 8, 22);
            guardRingGeo.rotateX(Math.PI * 0.5);
            const guardRing = makeMesh(`drone_guard_ring_${tag}`, guardRingGeo, matFrame);
            guardRing.position.set(rx, L.rotorY + 0.012 * S, rz);
            chassisPivot.add(guardRing);
            guardRingGeo.dispose();

            for (let g = 0; g < 3; g++) {
                const gAng = (g / 3) * Math.PI * 2 + Math.atan2(rz, rx);
                makeStrutBetween(
                    `drone_guard_strut_${tag}_${g + 1}`,
                    [rx, L.rotorY - 0.042 * S, rz],
                    [rx + Math.cos(gAng) * L.rGuard, L.rotorY + 0.008 * S, rz + Math.sin(gAng) * L.rGuard],
                    [0.009 * S, 0.008 * S], matMetal, { embed: 0.012 * S, parent: chassisPivot }
                );
            }
        }

        addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [rx, L.rotorY - 0.092 * S, rz], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }
    nacelleGeo.dispose();
    hubCapGeo.dispose();
    bladeGeo.dispose();
    collarGeo.dispose();

    // Underbelly 360° Surveillance Gimbal (turret_yaw_pivot -> barrel_pitch_pivot)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, -L.gimbalDropY, L.gimbalZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.032 * S], [0.046 * S, 0.042 * S], [0, 0.042 * S]
    ], 14);
    const slewRing = makeMesh('drone_gimbal_slew', slewRingGeo, matMetal);
    slewRing.position.set(0, 0.022 * S, 0);
    turretYaw.add(slewRing);
    slewRingGeo.dispose();

    const yokeBridge = makeMesh('drone_gimbal_yoke', makeRoundedBox(0.155 * S, 0.020 * S, 0.054 * S, 0.006 * S, 1, 2.4), matFrame);
    yokeBridge.position.set(0, 0.016 * S, 0);
    turretYaw.add(yokeBridge);

    const cheekGeo = makeRoundedBox(0.018 * S, 0.088 * S, 0.048 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`drone_gimbal_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sx * 0.070 * S, -0.024 * S, 0);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, -0.046 * S, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 25] }
    }));

    const camHousing = markNamedPart(makeMesh(
        'drone_camera_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.098 * S, 0.125 * S, 0.024 * S, 2, 2.4)),
        matHull
    ));
    barrelPitch.add(camHousing);

    const lensBarrelGeo = makeLatheProfile([
        [0, 0], [L.rLens * 1.18, 0], [L.rLens * 1.18, 0.024 * S],
        [L.rLens * 1.04, 0.036 * S], [L.rLens * 0.88, 0.036 * S], [0, 0.028 * S]
    ], 16);
    lensBarrelGeo.rotateX(Math.PI * 0.5);
    const lensBarrel = makeMesh('drone_lens_barrel', lensBarrelGeo, matMetal);
    lensBarrel.position.set(0, -0.004 * S, 0.052 * S);
    barrelPitch.add(lensBarrel);
    lensBarrelGeo.dispose();

    const lensGlass = makeMesh('drone_lens_glass', new THREE.SphereGeometry(L.rLens * 0.82, 14, 10), matGlass, false);
    lensGlass.scale.set(1, 1, 0.42);
    lensGlass.position.set(0, -0.004 * S, 0.082 * S);
    barrelPitch.add(lensGlass);

    const scannerEye = makeMesh('drone_scanner_eye', new THREE.SphereGeometry(0.015 * S, 10, 8), matGlow, false);
    scannerEye.position.set(0, -0.004 * S, 0.072 * S);
    barrelPitch.add(scannerEye);

    const thermalDot = makeMesh('drone_thermal_sensor', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 10), matFrame);
    thermalDot.rotation.x = Math.PI * 0.5;
    thermalDot.position.set(0.038 * S, 0.024 * S, 0.058 * S);
    barrelPitch.add(thermalDot);

    // Hero Asymmetry: Tactical Spotlight Pod + Comms Antenna Mast (strictly clear of rotor & gimbal sweeps)
    if (hasSpotlightPod) {
        const podMount = makeMesh('drone_spotlight_mount', makeRoundedBox(0.042 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, 2.4), matMetal);
        podMount.position.set(-L.bodyHalfW - 0.012 * S, 0.006 * S, 0.02 * S);
        chassisPivot.add(podMount);

        const spotBodyGeo = makeLatheProfile([
            [0, -0.052 * S], [0.024 * S, -0.052 * S], [0.034 * S, -0.024 * S],
            [0.038 * S, 0.044 * S], [0.030 * S, 0.052 * S], [0, 0.052 * S]
        ], 14);
        spotBodyGeo.rotateX(Math.PI * 0.5);
        const spotBody = markNamedPart(makeMesh('drone_spotlight_pod', spotBodyGeo, matFrame));
        spotBody.position.set(-L.bodyHalfW - 0.042 * S, 0.006 * S, 0.032 * S);
        chassisPivot.add(spotBody);
        spotBodyGeo.dispose();

        const spotLens = makeMesh('drone_spotlight_lens', new THREE.SphereGeometry(0.026 * S, 12, 8), matGlow, false);
        spotLens.scale.set(1, 1, 0.35);
        spotLens.position.set(-L.bodyHalfW - 0.042 * S, 0.006 * S, 0.084 * S);
        chassisPivot.add(spotLens);

        const antBase = makeMesh('drone_antenna_base', makeRoundedBox(0.032 * S, 0.028 * S, 0.038 * S, 0.006 * S, 1, 2.4), matMetal);
        antBase.position.set(-0.095 * S, 0.118 * S, -0.145 * S);
        chassisPivot.add(antBase);

        makeStrutBetween(
            'drone_comms_antenna',
            [-0.095 * S, 0.125 * S, -0.145 * S],
            [-0.105 * S, 0.285 * S, -0.195 * S],
            [0.009 * S, 0.004 * S], matFrame, { embed: 0.012 * S, parent: chassisPivot }
        );
        const antTip = makeMesh('drone_antenna_tip', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
        antTip.position.set(-0.105 * S, 0.288 * S, -0.196 * S);
        chassisPivot.add(antTip);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', barrelPitch, [0, -0.004 * S, L.lensFrontZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', chassisPivot, [0, -0.052 * S, -L.bodyHalfL - 0.008 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([mainHull, bellyCore], { name: 'col_drone_chassis', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_drone_envelope', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(camHousing, { name: 'col_drone_gimbal', type: 'sphere', parentNode: turretYaw, layer: 'mechanism' });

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