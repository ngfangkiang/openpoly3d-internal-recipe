// Asset: hovering_guard_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: float_pivot bobbing hull, coaxial ducted rotor (radial_y AO), optional gyro ring & side pods, 360° dorsal turret with recoil

export const meta = {
    id: 'hovering_guard_drone',
    name: 'Hovering Guard Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.85,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'turret_aim', 'hover_unit', 'pipe_ports'],
    sceneTags: ['drone', 'guard', 'hover', 'security', 'turret', 'scifi', 'space', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'orbital_white',
            options: ['orbital_white', 'tactical_slate', 'hazard_amber']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasSidePods: { type: 'boolean', group: 'structure', default: true },
        hasShieldRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Security Patrol',
            values: {
                colorway: 'orbital_white',
                accentColor: '',
                bladeCount: 6,
                hasSidePods: true,
                hasShieldRing: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Scout Drone',
            values: {
                colorway: 'tactical_slate',
                accentColor: '',
                bladeCount: 4,
                hasSidePods: false,
                hasShieldRing: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy Warden Unit',
            values: {
                colorway: 'hazard_amber',
                accentColor: '',
                bladeCount: 8,
                hasSidePods: true,
                hasShieldRing: true,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Night Recon Interceptor',
            values: {
                colorway: 'tactical_slate',
                accentColor: '#00E5FF',
                bladeCount: 8,
                hasSidePods: false,
                hasShieldRing: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Twin-Pod Striker',
            values: {
                colorway: 'hazard_amber',
                accentColor: '#FF9E2C',
                bladeCount: 4,
                hasSidePods: true,
                hasShieldRing: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'orbital_charging_dock',
        'recon_scout_drone',
        'defense_sentry_turret',
        'cargo_hover_carrier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'hazard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasSidePods = options.hasSidePods !== undefined ? Boolean(options.hasSidePods) : true;
    const hasShieldRing = options.hasShieldRing !== undefined ? Boolean(options.hasShieldRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSidePods, hasShieldRing, nightMode, scale: S });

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
        orbital_white: {
            armor: '#DCE4EC',
            frame: '#3A414A',
            metal: '#B8C4D0',
            trim: '#2F6FD6',
            rubber: '#252932',
            glow: '#00E5FF'
        },
        tactical_slate: {
            armor: '#4A5260',
            frame: '#2B303A',
            metal: '#9AA7B4',
            trim: '#C93B4B',
            rubber: '#1E222A',
            glow: '#FF3B6B'
        },
        hazard_amber: {
            armor: '#D4A24C',
            frame: '#343A44',
            metal: '#C4CCD4',
            trim: '#2E333B',
            rubber: '#22262E',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        chassisY: 0.62 * S,
        rHull: 0.34 * S,
        hullH: 0.42 * S,
        rShroudOuter: 0.37 * S,
        rShroudInner: 0.30 * S,
        shroudYLocal: -0.23 * S,
        rotorYLocal: -0.24 * S,
        rRotor: 0.275 * S,
        gyroYLocal: 0.145 * S,
        rGyroInner: 0.39 * S,
        rGyroOuter: 0.45 * S,
        podX: 0.44 * S,
        podYLocal: -0.04 * S,
        turretYLocal: 0.24 * S,
        barrelYLocal: 0.105 * S,
        barrelLen: 0.30 * S,
        recoilStroke: 0.055 * S,
        skidFootYLocal: -0.44 * S,
        skidRadius: 0.38 * S
    });

    const matArmor = makeMat('mat_drone_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drone_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.46,
        metalness: 0.46,
        hdrMetalness: 0.80
    });
    const matTrim = makeMat('mat_drone_trim', 'cloth_accent', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.12
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.20,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_drone_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matCore = makeMat('mat_drone_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_armor) matByName.mat_drone_armor.color.set(p.armor);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_trim) matByName.mat_drone_trim.color.set(p.trim);
        if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
        if (matByName.mat_drone_rotor) matByName.mat_drone_rotor.color.set(p.metal);
        if (matByName.mat_drone_rubber) matByName.mat_drone_rubber.color.set(p.rubber);
        if (matByName.mat_drone_core) {
            matByName.mat_drone_core.color.set(g);
            setDayEmissive(matByName.mat_drone_core, g, 0.35);
            setNightEmissive(matByName.mat_drone_core, g, 1.55);
        }
    });

    // Single primary structural root: float_pivot (hovering bobbing motion)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.chassisY, 0], {
        role: 'hover_chassis',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.05 * S, bobHz: 0.75 }
    }));

    // Primary armored hull body (watertight lathe profile)
    const hullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.20 * S],
        [0.24 * S, -0.20 * S],
        [0.32 * S, -0.13 * S],
        [L.rHull, -0.02 * S],
        [L.rHull * 0.98, 0.09 * S],
        [0.28 * S, 0.18 * S],
        [0.20 * S, 0.22 * S],
        [0, 0.22 * S]
    ], lodSeg(20, 14)));
    const mainHull = markNamedPart(makeMesh('drone_main_hull', hullGeo, matArmor));
    floatPivot.add(mainHull);
    hullGeo.dispose();

    // Equatorial armored belt collar
    const beltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.31 * S, -0.045 * S],
        [0.355 * S, -0.045 * S],
        [0.365 * S, 0.0],
        [0.355 * S, 0.045 * S],
        [0.31 * S, 0.045 * S],
        [0.31 * S, -0.045 * S]
    ], lodSeg(20, 14)));
    const beltMesh = makeMesh('drone_equator_belt', beltGeo, matFrame);
    floatPivot.add(beltMesh);
    beltGeo.dispose();

    // Upper crown deck plate
    const crownPlate = markNamedPart(makeMesh(
        'drone_crown_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.06 * S, 0.40 * S, 0.018 * S, 2, 2.4)),
        matFrame
    ));
    crownPlate.position.set(0, 0.20 * S, 0);
    floatPivot.add(crownPlate);

    // Front armored visor bezel & recessed optic bay (+Z)
    const visorHood = markNamedPart(makeMesh(
        'drone_front_visor_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.32 * S, 0.20 * S, 0.14 * S, 0.036 * S, 0.05 * S, 0.014 * S, { upAxis: '+z' })),
        matArmor
    ));
    visorHood.position.set(0, 0.02 * S, 0.31 * S);
    floatPivot.add(visorHood);

    const visorBrow = makeMesh(
        'drone_visor_brow',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.055 * S, 0.13 * S, 0.014 * S, 2, 2.4)),
        matTrim
    );
    visorBrow.position.set(0, 0.13 * S, 0.30 * S);
    floatPivot.add(visorBrow);

    // Front unit ID stencil decal
    const matStencil = makeCanvasDecal('mat_drone_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(8, 12, w - 16, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(14, 18, 18, h - 36);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GD-09', w * 0.54, h * 0.52, w - 58);
    }, { width: 256, height: 128, transparent: true });
    mountSurfaceDecal('drone_front_stencil', visorBrow, matStencil, [0.22 * S, 0.044 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: floatPivot
    });

    // Core Pivot: Cyclops optic eye core inside front recessed bay
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0.02 * S, 0.355 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-180, 180] }
    }));
    const eyeRingGeo = makeLatheProfile([
        [0.055 * S, -0.02 * S],
        [0.088 * S, -0.02 * S],
        [0.088 * S, 0.025 * S],
        [0.055 * S, 0.025 * S],
        [0.055 * S, -0.02 * S]
    ], lodSeg(16, 12));
    eyeRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('drone_optic_bezel', eyeRingGeo, matMetal));
    eyeRingGeo.dispose();

    const eyeCoreGeo = new THREE.SphereGeometry(0.056 * S, lodSeg(14, 10), lodSeg(10, 8));
    corePivot.add(makeMesh('drone_optic_core', eyeCoreGeo, matCore, false));
    eyeCoreGeo.dispose();

    const eyeGlassGeo = new THREE.SphereGeometry(0.074 * S, lodSeg(14, 10), lodSeg(10, 8), 0, Math.PI * 2, 0, Math.PI * 0.55);
    eyeGlassGeo.rotateX(Math.PI * 0.5);
    const eyeGlass = makeMesh('drone_optic_glass', eyeGlassGeo, matGlass, false);
    eyeGlass.position.set(0, 0, 0.008 * S);
    corePivot.add(eyeGlass);
    eyeGlassGeo.dispose();

    // Rear power pack, cooling louvers & telemetry charge dial (-Z, back_34 polish)
    const rearPack = markNamedPart(makeMesh(
        'drone_rear_power_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.14 * S, 0.024 * S, 2, 2.4)),
        matFrame
    ));
    rearPack.position.set(0, -0.01 * S, -0.31 * S);
    floatPivot.add(rearPack);

    const finGeo = makeRoundedBox(0.24 * S, 0.026 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`drone_rear_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, -0.08 * S + i * 0.055 * S, -0.385 * S);
        floatPivot.add(fin);
    }
    finGeo.dispose();

    // Asymmetric rear-right data/charge telemetry drum with circular gauge decal
    const dialDrumGeo = makeLatheProfile([
        [0, 0],
        [0.082 * S, 0],
        [0.082 * S, 0.045 * S],
        [0.072 * S, 0.055 * S],
        [0, 0.055 * S]
    ], lodSeg(16, 12));
    dialDrumGeo.rotateX(-Math.PI * 0.5);
    const dialDrum = markNamedPart(makeMesh('drone_rear_dial_housing', dialDrumGeo, matMetal));
    dialDrum.position.set(-0.18 * S, 0.09 * S, -0.30 * S);
    floatPivot.add(dialDrum);
    dialDrumGeo.dispose();

    const matDial = makeCanvasDecal('mat_drone_charge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, -Math.PI * 0.75, Math.PI * 0.35);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('94%', w * 0.5, h * 0.52, w * 0.52);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('drone_charge_dial_decal', dialDrum, matDial, [0.125 * S, 0.125 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: floatPivot
    });

    // Side docking/pipe ports on lower rear flanks
    const portGeo = makeLatheProfile([
        [0.036 * S, 0],
        [0.068 * S, 0],
        [0.068 * S, 0.03 * S],
        [0.052 * S, 0.03 * S],
        [0.052 * S, 0.08 * S],
        [0.036 * S, 0.08 * S],
        [0.036 * S, 0]
    ], lodSeg(12, 10));
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`drone_dock_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matMetal);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.29 * S, -0.02 * S, -0.18 * S);
        floatPivot.add(portMesh);
    }
    portGeo.dispose();

    // Lower ducted hover fan shroud (closed annular lathe profile)
    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShroudInner, -0.09 * S],
        [L.rShroudOuter, -0.08 * S],
        [L.rShroudOuter + 0.015 * S, 0.0],
        [L.rShroudOuter - 0.01 * S, 0.085 * S],
        [L.rShroudInner - 0.01 * S, 0.085 * S],
        [L.rShroudInner, -0.09 * S]
    ], lodSeg(24, 16)));
    const shroudMesh = markNamedPart(makeMesh('drone_hover_shroud', shroudGeo, matFrame));
    shroudMesh.position.set(0, L.shroudYLocal, 0);
    floatPivot.add(shroudMesh);
    shroudGeo.dispose();

    // Glowing ventral repulsor diffuser ring inside shroud
    const diffuserGeo = new THREE.TorusGeometry(L.rShroudInner - 0.015 * S, 0.016 * S, 8, lodSeg(20, 14));
    diffuserGeo.rotateX(Math.PI * 0.5);
    const diffuserMesh = makeMesh('drone_repulsor_ring', diffuserGeo, matCore, false);
    diffuserMesh.position.set(0, L.shroudYLocal - 0.072 * S, 0);
    floatPivot.add(diffuserMesh);
    diffuserGeo.dispose();

    // Coaxial spinning hover rotor (centered at [0, 0, 0] local inside rotor_pivot, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', floatPivot, [0, L.rotorYLocal, 0], {
        role: 'hover_rotor',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.05 * S],
        [0.085 * S, -0.04 * S],
        [0.095 * S, 0.02 * S],
        [0.075 * S, 0.06 * S],
        [0, 0.06 * S]
    ], lodSeg(14, 10));
    rotorPivot.add(markNamedPart(makeMesh('drone_rotor_hub', rotorHubGeo, matRotor)));
    rotorHubGeo.dispose();

    const bladeProfile = [
        [-0.022 * S, 0.0],
        [0.028 * S, 0.0],
        [0.022 * S, L.rRotor - 0.05 * S],
        [-0.016 * S, L.rRotor - 0.05 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladeProfile, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.y = ang;
        const bladeMesh = makeMesh(`drone_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        bladeMesh.rotation.z = -Math.PI * 0.5;
        bladeMesh.rotation.x = 0.28;
        bladeMesh.position.set(0.06 * S, 0, 0);
        bladeHolder.add(bladeMesh);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 3 splayed shock-absorber landing skids (120° apart, grounded cleanly at y = 0)
    const padGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.14 * S, 0.012 * S, 2, 2.4);
    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + Math.PI / 3;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const topPt = [cosA * 0.30 * S, -0.17 * S, sinA * 0.30 * S];
        const footPt = [cosA * L.skidRadius, L.skidFootYLocal + 0.02 * S, sinA * L.skidRadius];
        makeStrutBetween(`drone_landing_strut_${k + 1}`, topPt, footPt, [0.026 * S, 0.020 * S], matFrame, {
            embed: 0.022 * S,
            parent: floatPivot
        });
        const footPad = makeMesh(`drone_landing_pad_${k + 1}`, padGeo, matRubber);
        footPad.position.set(footPt[0], L.skidFootYLocal + 0.021 * S, footPt[2]);
        footPad.rotation.y = -ang + Math.PI * 0.5;
        floatPivot.add(footPad);
    }
    padGeo.dispose();

    // Structural Knob 1: Optional twin side thruster/sensor pods
    if (hasSidePods) {
        const podBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.15 * S],
            [0.072 * S, -0.14 * S],
            [0.095 * S, -0.05 * S],
            [0.092 * S, 0.08 * S],
            [0.068 * S, 0.14 * S],
            [0, 0.15 * S]
        ], lodSeg(14, 10)));
        podBodyGeo.rotateX(Math.PI * 0.5);
        const intakeRingGeo = new THREE.TorusGeometry(0.064 * S, 0.012 * S, 8, lodSeg(14, 10));
        const nozzleGlowGeo = new THREE.CylinderGeometry(0.042 * S, 0.052 * S, 0.024 * S, 10);
        nozzleGlowGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `drone_pod_pylon_${sideTag}`,
                [sgn * 0.31 * S, L.podYLocal, -0.02 * S],
                [sgn * L.podX, L.podYLocal, -0.02 * S],
                [0.032 * S, 0.028 * S],
                matFrame,
                { embed: 0.024 * S, parent: floatPivot }
            );
            const podMesh = markNamedPart(makeMesh(`drone_side_pod_${sideTag}`, podBodyGeo, matArmor));
            podMesh.position.set(sgn * L.podX, L.podYLocal, -0.02 * S);
            floatPivot.add(podMesh);

            const intakeMesh = makeMesh(`drone_pod_intake_${sideTag}`, intakeRingGeo, matMetal);
            intakeMesh.position.set(sgn * L.podX, L.podYLocal, 0.125 * S);
            floatPivot.add(intakeMesh);

            const glowMesh = makeMesh(`drone_pod_thruster_${sideTag}`, nozzleGlowGeo, matCore, false);
            glowMesh.position.set(sgn * L.podX, L.podYLocal, -0.165 * S);
            floatPivot.add(glowMesh);
        }
        podBodyGeo.dispose();
        intakeRingGeo.dispose();
        nozzleGlowGeo.dispose();
    }

    // Structural Knob 2: Optional counter-rotating upper gyro stabilizer ring (anchored via central bearing collar & 3 spokes)
    if (hasShieldRing) {
        const gyroPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, L.gyroYLocal, 0], {
            role: 'gyro_stabilizer',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const bearingGeo = makeLatheProfile([
            [0.24 * S, -0.022 * S],
            [0.295 * S, -0.022 * S],
            [0.295 * S, 0.022 * S],
            [0.24 * S, 0.022 * S],
            [0.24 * S, -0.022 * S]
        ], lodSeg(18, 12));
        gyroPivot.add(makeMesh('drone_gyro_bearing', bearingGeo, matRotor));
        bearingGeo.dispose();

        const outerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGyroInner, -0.024 * S],
            [L.rGyroOuter, -0.020 * S],
            [L.rGyroOuter, 0.020 * S],
            [L.rGyroInner, 0.024 * S],
            [L.rGyroInner, -0.024 * S]
        ], lodSeg(24, 16)));
        gyroPivot.add(markNamedPart(makeMesh('drone_gyro_ring', outerRingGeo, matRotor)));
        outerRingGeo.dispose();

        for (let s = 0; s < 3; s++) {
            const ang = (s / 3) * Math.PI * 2;
            makeStrutBetween(
                `drone_gyro_spoke_${s + 1}`,
                [Math.cos(ang) * 0.275 * S, 0, Math.sin(ang) * 0.275 * S],
                [Math.cos(ang) * (L.rGyroInner + 0.015 * S), 0, Math.sin(ang) * (L.rGyroInner + 0.015 * S)],
                [0.016 * S, 0.014 * S],
                matRotor,
                { embed: 0.016 * S, parent: gyroPivot }
            );
        }

        const bumperGeo = makeRoundedBox(0.095 * S, 0.056 * S, 0.055 * S, 0.012 * S, 1, 2.5);
        for (let n = 0; n < 4; n++) {
            const ang = (n / 4) * Math.PI * 2 + Math.PI * 0.25;
            const bumper = makeMesh(`drone_gyro_bumper_${n + 1}`, bumperGeo, matTrim);
            bumper.position.set(Math.cos(ang) * (L.rGyroOuter - 0.01 * S), 0, Math.sin(ang) * (L.rGyroOuter - 0.01 * S));
            bumper.rotation.y = -ang + Math.PI * 0.5;
            gyroPivot.add(bumper);
        }
        bumperGeo.dispose();
    }

    // 360° Dorsal Guard Turret (unobstructed sweep above hull & gyro ring)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', floatPivot, [0, L.turretYLocal, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.025 * S],
        [0.145 * S, -0.025 * S],
        [0.155 * S, 0.015 * S],
        [0.135 * S, 0.045 * S],
        [0, 0.045 * S]
    ], lodSeg(18, 12));
    turretYawPivot.add(markNamedPart(makeMesh('drone_turret_slew_base', slewRingGeo, matFrame)));
    slewRingGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.125 * S, 0.16 * S, 0.010 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`drone_turret_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor);
        cheek.position.set(sgn * 0.095 * S, 0.08 * S, -0.01 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    // Hero Asymmetry: Left-mounted tactical spotlight & scanner pod (rotates with turret_yaw_pivot -> zero sweep clip)
    const spotPod = markNamedPart(makeMesh(
        'drone_turret_spotlight_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.12 * S, 0.014 * S, 2, 2.4)),
        matFrame
    ));
    spotPod.position.set(0.142 * S, 0.105 * S, 0.02 * S);
    turretYawPivot.add(spotPod);

    const spotLensGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.016 * S, 10);
    spotLensGeo.rotateX(Math.PI * 0.5);
    const spotLens = makeMesh('drone_turret_spotlight_lens', spotLensGeo, matCore, false);
    spotLens.position.set(0.142 * S, 0.105 * S, 0.082 * S);
    turretYawPivot.add(spotLens);
    spotLensGeo.dispose();

    // Barrel Pitch Pivot -> Recoil Pivot (prismatic slide -Z)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.barrelYLocal, 0.01 * S], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 12] }
    }));

    const receiverMesh = markNamedPart(makeMesh(
        'drone_cannon_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.105 * S, 0.21 * S, 0.020 * S, 2, 2.4)),
        matArmor
    ));
    receiverMesh.position.set(0, 0.01 * S, -0.01 * S);
    barrelPitchPivot.add(receiverMesh);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0.01 * S, 0.075 * S], {
        role: 'cannon_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, -0.03 * S],
        [0.036 * S, -0.03 * S],
        [0.034 * S, 0.08 * S],
        [0.026 * S, 0.09 * S],
        [0.026 * S, L.barrelLen - 0.05 * S],
        [0.034 * S, L.barrelLen - 0.04 * S],
        [0.034 * S, L.barrelLen],
        [0, L.barrelLen]
    ], lodSeg(14, 10));
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('drone_pulse_barrel', barrelGeo, matMetal)));
    barrelGeo.dispose();

    const muzzleGlowGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 12);
    const muzzleGlow = makeMesh('drone_muzzle_emitter', muzzleGlowGeo, matCore, false);
    muzzleGlow.position.set(0, 0, L.barrelLen - 0.018 * S);
    recoilPivot.add(muzzleGlow);
    muzzleGlowGeo.dispose();

    // Tertiary hardware rivets on upper crown deck
    const rivetGeo = makeRoundedBox(0.034 * S, 0.020 * S, 0.034 * S, 0.006 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rivet = makeMesh(`drone_crown_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            rivet.position.set(sx * 0.145 * S, 0.232 * S, sz * 0.155 * S);
            floatPivot.add(rivet);
        }
    }
    rivetGeo.dispose();

    // Standard Sockets
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.02 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('thruster_fx', floatPivot, [0, L.shroudYLocal - 0.095 * S, 0], [Math.PI, 0, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('port_a', floatPivot, [-0.37 * S, -0.02 * S, -0.18 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', floatPivot, [0.37 * S, -0.02 * S, -0.18 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    // Analytical Colliders
    addAutoCollider([mainHull, shroudMesh, crownPlate], {
        name: 'col_drone_hull',
        type: 'box',
        parentNode: floatPivot,
        layer: 'mechanism'
    });
    addAutoCollider([turretYawPivot], {
        name: 'col_drone_turret',
        type: 'box',
        parentNode: turretYawPivot,
        layer: 'mechanism'
    });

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