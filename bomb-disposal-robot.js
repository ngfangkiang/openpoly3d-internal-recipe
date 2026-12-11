// Asset: bomb_disposal_robot | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle (Tracked EOD Robot)
// License: MIT

export const meta = {
    id: 'bomb_disposal_robot',
    name: 'Bomb Disposal Robot',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'robotic_manipulator', 'eod_disruptor'],
    sceneTags: ['robot', 'eod', 'bomb_disposal', 'emergency_rescue', 'tracked_vehicle', 'tactical_rover'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'hazard_rescue',
            options: ['hazard_rescue', 'tactical_eod', 'cobalt_police']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomExtension: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasDisruptorCannon: { type: 'boolean', group: 'structure', default: true },
        hasSensorMast: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard EOD Unit',
            values: {
                colorway: 'hazard_rescue',
                accentColor: '',
                boomExtension: 1.0,
                hasDisruptorCannon: true,
                hasSensorMast: true,
                openAmount: 0.25,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Recon Rover',
            values: {
                colorway: 'tactical_eod',
                accentColor: '',
                boomExtension: 0.85,
                hasDisruptorCannon: false,
                hasSensorMast: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy Ordnance Rig',
            values: {
                colorway: 'hazard_rescue',
                accentColor: '',
                boomExtension: 1.25,
                hasDisruptorCannon: true,
                hasSensorMast: true,
                openAmount: 0.85,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Night Breach EOD',
            values: {
                colorway: 'cobalt_police',
                accentColor: '#00E5FF',
                boomExtension: 1.05,
                hasDisruptorCannon: true,
                hasSensorMast: true,
                openAmount: 0.5,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Tactical Spec-Ops EOD',
            values: {
                colorway: 'tactical_eod',
                accentColor: '#FF9E2C',
                boomExtension: 1.15,
                hasDisruptorCannon: true,
                hasSensorMast: false,
                openAmount: 0.5,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'eod_blast_containment_vessel',
        'tactical_bomb_suit_specialist',
        'mobile_eod_command_van',
        'portable_xray_scanner_case'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, buildTrackAssembly, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_rescue', 'tactical_eod', 'cobalt_police'], 'hazard_rescue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomExtension = clamp(options.boomExtension, 0.85, 1.25, 1.0);
    const hasDisruptorCannon = options.hasDisruptorCannon !== undefined ? Boolean(options.hasDisruptorCannon) : true;
    const hasSensorMast = options.hasSensorMast !== undefined ? Boolean(options.hasSensorMast) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        boomExtension,
        hasDisruptorCannon,
        hasSensorMast,
        openAmount,
        nightMode,
        scale: S
    });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft',
        rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_rescue: {
            armor: '#E59A28',
            chassis: '#2A303A',
            frame: '#3D4654',
            steel: '#B8C4D0',
            track: '#1D2128',
            pad: '#2E343E',
            danger: '#C93B4B',
            glow: '#00E5FF',
            beacon: '#FF9E2C'
        },
        tactical_eod: {
            armor: '#4A5644',
            chassis: '#222724',
            frame: '#363D38',
            steel: '#9EA8A2',
            track: '#1A1E1C',
            pad: '#292E2B',
            danger: '#D4A24C',
            glow: '#3FB950',
            beacon: '#FF9E2C'
        },
        cobalt_police: {
            armor: '#2F6FD6',
            chassis: '#202632',
            frame: '#343E4E',
            steel: '#C4D0DC',
            track: '#1A1E26',
            pad: '#2A303C',
            danger: '#E63946',
            glow: '#00E5FF',
            beacon: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_rescue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boomExtension,
        openAmount,
        hasDisruptorCannon,
        hasSensorMast,
        hullL: 1.28 * S,
        hullW: 0.72 * S,
        hullH: 0.34 * S,
        groundClearance: 0.12 * S,
        rWheel: 0.16 * S,
        tireW: 0.15 * S,
        frontAxleZ: 0.44 * S,
        midAxleZ: 0.0,
        rearAxleZ: -0.44 * S,
        trackX: 0.46 * S,
        trackBeltW: 0.17 * S,
        trackBeltThick: 0.032 * S,
        deckY: 0.46 * S,
        turretZ: 0.16 * S,
        turretR: 0.24 * S,
        turretH: 0.12 * S,
        boomBaseY: 0.58 * S,
        boomLen1: 0.56 * S * boomExtension,
        boomLen2: 0.48 * S * boomExtension,
        wristLen: 0.16 * S,
        mastX: -0.24 * S,
        mastZ: -0.36 * S,
        mastH: 0.52 * S
    });

    // Materials (5-Tier PBR Roughness Ladder with >= 0.24 spread & radial_x on wheels)
    const matArmor = makeMat('mat_eod_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.28,
        metalness: 0.22,
        hdrClearcoat: 0.55,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matChassis = makeMat('mat_eod_chassis', 'secondary_trim', {
        color: pal.chassis,
        roughness: 0.64,
        metalness: 0.28,
        hdrMetalness: 0.56,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_eod_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_eod_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matWheelMetal = makeMat('mat_eod_wheel_metal', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.85,
        aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_eod_wheel_hub', 'metal_hardware', {
        color: pal.armor,
        roughness: 0.28,
        metalness: 0.30,
        aoAxis: 'radial_x'
    });
    const matTrackBelt = makeMat('mat_eod_track_belt', 'secondary_trim', {
        color: pal.track,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_eod_track_pad', 'secondary_trim', {
        color: pal.pad,
        roughness: 0.82,
        metalness: 0.08,
        microKind: 'rubber'
    });
    const matDanger = makeMat('mat_eod_danger', 'cloth_accent', {
        color: pal.danger,
        roughness: 0.36,
        metalness: 0.14
    });
    const matLens = makeMat('mat_eod_optic_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.08,
        metalness: 0.20,
        transparent: true,
        opacity: 0.62,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matGlow = makeMat('mat_eod_sensor_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_eod_beacon', 'emissive_core', {
        color: pal.beacon,
        roughness: 0.14,
        metalness: 0.06,
        emissive: pal.beacon,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.beacon,
        dayEmissiveIntensity: 0.35,
        nightEmissive: pal.beacon,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: false
    });

    // Decals (512px EOD Hazard Plate & Rear Telemetry Screen)
    const matSideDecal = makeCanvasDecal('mat_eod_side_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        // Hazard stripes on left bar
        ctx.fillStyle = '#FF9E2C';
        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.moveTo(28, 30 + i * 42);
            ctx.lineTo(84, 30 + i * 42);
            ctx.lineTo(64, 52 + i * 42);
            ctx.lineTo(28, 52 + i * 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('EOD-07', 106, h * 0.42, w - 130);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('BOMB SQUAD', 106, h * 0.72, w - 130);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

    const matScreenDecal = makeCanvasDecal('mat_eod_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.35)';
        ctx.lineWidth = 3;
        for (let x = 48; x < w - 24; x += 48) {
            ctx.beginPath(); ctx.moveTo(x, 16); ctx.lineTo(x, h - 16); ctx.stroke();
        }
        for (let y = 48; y < h - 24; y += 48) {
            ctx.beginPath(); ctx.moveTo(16, y); ctx.lineTo(w - 16, y); ctx.stroke();
        }
        ctx.strokeStyle = '#3FB950';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(28, h * 0.62);
        ctx.lineTo(90, h * 0.58);
        ctx.lineTo(130, h * 0.30);
        ctx.lineTo(175, h * 0.74);
        ctx.lineTo(220, h * 0.48);
        ctx.lineTo(w - 28, h * 0.48);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ARM: ACTIVE', 28, 46, w - 56);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_eod_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141820';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FF3B6B';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.2, Math.PI * 0.35);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.76, h * 0.30);
        ctx.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_rescue;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eod_armor) matByName.mat_eod_armor.color.set(p.armor);
        if (matByName.mat_eod_chassis) matByName.mat_eod_chassis.color.set(p.chassis);
        if (matByName.mat_eod_frame) matByName.mat_eod_frame.color.set(p.frame);
        if (matByName.mat_eod_steel) matByName.mat_eod_steel.color.set(p.steel);
        if (matByName.mat_eod_wheel_metal) matByName.mat_eod_wheel_metal.color.set(p.frame);
        if (matByName.mat_eod_wheel_hub) matByName.mat_eod_wheel_hub.color.set(p.armor);
        if (matByName.mat_eod_danger) matByName.mat_eod_danger.color.set(p.danger);
        if (matByName.mat_eod_sensor_glow) {
            matByName.mat_eod_sensor_glow.color.set(gx);
            setDayEmissive(matByName.mat_eod_sensor_glow, gx, 0.32);
            setNightEmissive(matByName.mat_eod_sensor_glow, gx, 1.55);
        }
        if (matByName.mat_eod_beacon) {
            matByName.mat_eod_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_eod_beacon, p.beacon, 0.35);
            setNightEmissive(matByName.mat_eod_beacon, p.beacon, 1.65);
        }
    });

    // 1. Primary Single-Root Kinematic Node: chassis_pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // Main Lower Tub & Sloped Upper Armored Deck
    const lowerTubGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.hullW,
        L.hullH * 0.62,
        L.hullL,
        0.036 * S,
        { segments: 2, smoothness: 2.45, taper: 1.06, taperAnchor: 'bottom' }
    ));
    const lowerTub = markNamedPart(makeMesh('eod_lower_hull', lowerTubGeo, matChassis));
    lowerTub.position.set(0, L.groundClearance + L.hullH * 0.31, 0);
    chassisPivot.add(lowerTub);

    const upperDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.hullW * 0.94,
        L.hullH * 0.46,
        L.hullL * 0.92,
        0.032 * S,
        { segments: 2, smoothness: 2.5, taper: 0.90, taperAnchor: 'bottom' }
    ));
    const upperDeck = markNamedPart(makeMesh('eod_upper_armor_deck', upperDeckGeo, matArmor));
    upperDeck.position.set(0, L.groundClearance + L.hullH * 0.78, -0.02 * S);
    chassisPivot.add(upperDeck);

    // Mount Side Livery Decals on unobstructed outer sides of upperDeck
    mountSurfaceDecal('eod_livery_l', upperDeck, matSideDecal, [0.36 * S, 0.11 * S], {
        face: '+x',
        offsetUV: [-0.06 * S, 0],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: chassisPivot
    });
    mountSurfaceDecal('eod_livery_r', upperDeck, matSideDecal, [0.36 * S, 0.11 * S], {
        face: '-x',
        offsetUV: [0.06 * S, 0],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: chassisPivot
    });

    // Front Dozer / Stabilizer Blade & Recessed LED Floodlight Grille
    const frontBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.96, 0.11 * S, 0.12 * S, 0.022 * S, 2, 2.5));
    const frontBumper = makeMesh('eod_front_bumper', frontBumperGeo, matFrame);
    frontBumper.position.set(0, L.groundClearance + 0.08 * S, L.hullL * 0.5 + 0.03 * S);
    chassisPivot.add(frontBumper);

    const frontGrille = makeMesh(
        'eod_front_sensor_recess',
        makeRecessedPanel(L.hullW * 0.62, 0.11 * S, 0.07 * S, 0.018 * S, 0.028 * S, 0.006 * S, { face: '+z' }),
        matChassis
    );
    frontGrille.position.set(0, L.groundClearance + 0.24 * S, L.hullL * 0.48);
    chassisPivot.add(frontGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ledPod = makeMesh(
            `eod_front_headlight_${tag}`,
            makeRoundedBox(0.11 * S, 0.052 * S, 0.028 * S, 0.008 * S, 1, 2.6),
            matGlow,
            false
        );
        ledPod.position.set(sgn * 0.14 * S, L.groundClearance + 0.24 * S, L.hullL * 0.495);

        const towShackle = makeMesh(
            `eod_tow_shackle_${tag}`,
            new THREE.TorusGeometry(0.034 * S, 0.011 * S, 8, 14),
            matDanger
        );
        towShackle.rotation.y = Math.PI * 0.5;
        towShackle.position.set(sgn * 0.24 * S, L.groundClearance + 0.08 * S, L.hullL * 0.5 + 0.085 * S);
        chassisPivot.add(ledPod, towShackle);
    }

    // Rear Battery Pack, Recessed Cooling Louvers & Telemetry Panel
    const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.84, 0.22 * S, 0.16 * S, 0.026 * S, 2, 2.5));
    const rearPack = markNamedPart(makeMesh('eod_rear_battery_pack', rearPackGeo, matChassis));
    rearPack.position.set(0, L.groundClearance + 0.24 * S, -L.hullL * 0.48 - 0.04 * S);
    chassisPivot.add(rearPack);

    mountSurfaceDecal('eod_rear_telemetry_screen', rearPack, matScreenDecal, [0.15 * S, 0.13 * S], {
        face: '-z',
        offsetUV: [-0.12 * S, 0.01 * S],
        surfaceOffset: 0.0045,
        parent: chassisPivot
    });

    // Circular Pressure/Battery Dial on Rear Right
    const dialHousingGeo = makeLatheProfile([
        [0, 0],
        [0.062 * S, 0],
        [0.062 * S, 0.028 * S],
        [0, 0.028 * S]
    ], 16);
    dialHousingGeo.rotateX(-Math.PI * 0.5);
    const dialHousing = makeMesh('eod_rear_dial_bezel', dialHousingGeo, matSteel);
    dialHousing.position.set(-0.14 * S, L.groundClearance + 0.24 * S, -L.hullL * 0.48 - 0.115 * S);
    chassisPivot.add(dialHousing);

    mountSurfaceDecal('eod_rear_pressure_gauge', dialHousing, matGaugeDecal, [0.105 * S, 0.105 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tailLight = makeMesh(
            `eod_rear_taillight_${tag}`,
            makeRoundedBox(0.085 * S, 0.038 * S, 0.024 * S, 0.007 * S, 1, 2.6),
            matDanger,
            false
        );
        tailLight.position.set(sgn * 0.23 * S, L.groundClearance + 0.15 * S, -L.hullL * 0.48 - 0.115 * S);
        chassisPivot.add(tailLight);

        // Side recessed vent scoop using upAxis: '+x' / '-x'
        const sideVent = makeMesh(
            `eod_side_vent_${tag}`,
            makeRecessedPanel(0.045 * S, 0.095 * S, 0.26 * S, 0.014 * S, 0.022 * S, 0.005 * S, {
                upAxis: sgn > 0 ? '+x' : '-x'
            }),
            matChassis
        );
        sideVent.position.set(sgn * (L.hullW * 0.49), L.groundClearance + 0.18 * S, 0.04 * S);
        chassisPivot.add(sideVent);
    }

    // 2. Heavy Caterpillar Track Assemblies & 6 Drive/Bogie Wheels
    const wheelRimGeo = makeLatheProfile([
        [0, -L.tireW * 0.48],
        [L.rWheel * 0.82, -L.tireW * 0.48],
        [L.rWheel * 0.82, -L.tireW * 0.32],
        [L.rWheel * 0.56, -L.tireW * 0.24],
        [L.rWheel * 0.56, L.tireW * 0.24],
        [L.rWheel * 0.82, L.tireW * 0.32],
        [L.rWheel * 0.82, L.tireW * 0.48],
        [0, L.tireW * 0.48]
    ], 16);
    wheelRimGeo.rotateZ(-Math.PI * 0.5);

    const wheelCapGeo = makeLatheProfile([
        [0, -L.tireW * 0.52],
        [L.rWheel * 0.34, -L.tireW * 0.52],
        [L.rWheel * 0.34, L.tireW * 0.52],
        [0, L.tireW * 0.52]
    ], 12);
    wheelCapGeo.rotateZ(-Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const xTrack = sgn * L.trackX;

        // Track belt with molded rubber grousers
        const trackGroup = buildTrackAssembly(
            `eod_track_belt_${side}`,
            chassisPivot,
            L.frontAxleZ,
            L.rearAxleZ,
            L.rWheel,
            L.rWheel,
            L.trackBeltW,
            L.trackBeltThick,
            14,
            matTrackBelt,
            matTrackPad
        );
        trackGroup.position.x = xTrack;
        markNamedPart(trackGroup);

        // Armored Side Track Sponson / Bogie Beam connecting hull to track
        const bogieBeam = makeMesh(
            `eod_bogie_beam_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.11 * S, (L.frontAxleZ - L.rearAxleZ) + 0.12 * S, 0.02 * S, 2, 2.5)),
            matFrame
        );
        bogieBeam.position.set(xTrack, L.rWheel, 0);
        chassisPivot.add(bogieBeam);

        const trackFender = makeMesh(
            `eod_track_fender_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trackBeltW + 0.03 * S, 0.036 * S, (L.frontAxleZ - L.rearAxleZ) + 0.24 * S, 0.012 * S, 2, 2.5)),
            matArmor
        );
        trackFender.position.set(xTrack, L.rWheel * 2 + 0.052 * S, 0);
        chassisPivot.add(trackFender);

        // Mechanical axle bridges from lower hull into bogie beam (embedded >= 0.025m)
        for (const [aTag, zAxle] of [['f', L.frontAxleZ], ['m', L.midAxleZ], ['r', L.rearAxleZ]]) {
            makeStrutBetween(
                `eod_axle_bridge_${aTag}${side}`,
                [sgn * (L.hullW * 0.44), L.rWheel, zAxle],
                [xTrack, L.rWheel, zAxle],
                0.042 * S,
                matFrame,
                { embed: 0.025 * S, parent: chassisPivot }
            );
        }

        // Front Sprocket, Mid Bogie, and Rear Idler Wheel Pivots
        for (const [wTag, zPos] of [['f', L.frontAxleZ], ['m', L.midAxleZ], ['r', L.rearAxleZ]]) {
            const wPivot = markNamedPart(mountPivotAtLocal(
                `wheel_${wTag}${side}_pivot`,
                chassisPivot,
                [xTrack, L.rWheel, zPos],
                { role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            ));
            wPivot.add(
                makeMesh(`eod_wheel_rim_${wTag}${side}`, wheelRimGeo, matWheelMetal),
                makeMesh(`eod_wheel_hub_${wTag}${side}`, wheelCapGeo, matWheelHub)
            );
        }
    }
    wheelRimGeo.dispose();
    wheelCapGeo.dispose();

    // 3. Asymmetric Rear-Left Telemetry Mast + Pan/Tilt Camera & Strobe Beacon (Strictly outside turret sweep!)
    if (hasSensorMast) {
        const mastBase = makeMesh(
            'eod_mast_pedestal',
            makeLatheProfile([
                [0, 0],
                [0.068 * S, 0],
                [0.058 * S, 0.08 * S],
                [0, 0.08 * S]
            ], 12),
            matFrame
        );
        mastBase.position.set(L.mastX, L.deckY - 0.015 * S, L.mastZ);
        chassisPivot.add(mastBase);

        const mastPost = makeStrutBetween(
            'eod_sensor_mast_post',
            [L.mastX, L.deckY + 0.05 * S, L.mastZ],
            [L.mastX, L.deckY + L.mastH, L.mastZ],
            [0.032 * S, 0.024 * S],
            matSteel,
            { embed: 0.02 * S, parent: chassisPivot }
        );
        markNamedPart(mastPost);

        const mastCrossbar = makeMesh(
            'eod_mast_crossbar',
            makeRoundedBox(0.24 * S, 0.036 * S, 0.05 * S, 0.01 * S, 1, 2.5),
            matFrame
        );
        mastCrossbar.position.set(L.mastX, L.deckY + L.mastH, L.mastZ);
        chassisPivot.add(mastCrossbar);

        // Strobe Warning Beacon on outboard mast tip
        const beaconBase = makeMesh(
            'eod_beacon_socket',
            makeLatheProfile([
                [0, 0],
                [0.042 * S, 0],
                [0.036 * S, 0.035 * S],
                [0, 0.035 * S]
            ], 10),
            matChassis
        );
        beaconBase.position.set(L.mastX - 0.085 * S, L.deckY + L.mastH + 0.012 * S, L.mastZ);
        const beaconDome = markNamedPart(makeMesh(
            'eod_strobe_beacon',
            new THREE.SphereGeometry(0.038 * S, 12, 10),
            matBeacon,
            false
        ));
        beaconDome.position.set(L.mastX - 0.085 * S, L.deckY + L.mastH + 0.058 * S, L.mastZ);
        chassisPivot.add(beaconBase, beaconDome);

        // Mast Stereo Camera Pod on inboard mast tip
        const mastCamPod = markNamedPart(makeMesh(
            'eod_mast_camera_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.095 * S, 0.014 * S, 2, 2.5)),
            matArmor
        ));
        mastCamPod.position.set(L.mastX + 0.065 * S, L.deckY + L.mastH + 0.042 * S, L.mastZ + 0.01 * S);
        const mastCamLens = makeMesh(
            'eod_mast_camera_lens',
            makeRoundedBox(0.075 * S, 0.036 * S, 0.02 * S, 0.006 * S, 1, 2.6),
            matGlow,
            false
        );
        mastCamLens.position.set(L.mastX + 0.065 * S, L.deckY + L.mastH + 0.042 * S, L.mastZ + 0.052 * S);
        chassisPivot.add(mastCamPod, mastCamLens);

        // Coiled Armored Telemetry Whip Antenna on Right Rear Corner (Asymmetric counterpart)
        const whipGeo = makeTaperedTube(
            [
                [0.24 * S, L.deckY - 0.01 * S, -0.38 * S],
                [0.25 * S, L.deckY + 0.24 * S, -0.40 * S],
                [0.26 * S, L.deckY + 0.48 * S, -0.43 * S]
            ],
            [0.018 * S, 0.011 * S, 0.006 * S],
            8,
            8
        );
        chassisPivot.add(makeMesh('eod_telemetry_whip_antenna', whipGeo, matFrame));
    }

    // 4. Slew-Ring Turret & Multi-Link Articulated Robotic Manipulator Arm (Nested Parent -> Child Chain)
    const slewRingBase = makeMesh(
        'eod_slew_ring_pedestal',
        makeLatheProfile([
            [0, -0.02 * S],
            [L.turretR * 1.06, -0.02 * S],
            [L.turretR * 1.02, 0.045 * S],
            [0, 0.045 * S]
        ], 20),
        matFrame
    );
    slewRingBase.position.set(0, L.deckY, L.turretZ);
    chassisPivot.add(slewRingBase);

    const turretPivot = markNamedPart(mountPivotAtLocal(
        'turret_pivot',
        chassisPivot,
        [0, L.deckY + 0.04 * S, L.turretZ],
        { role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-165, 165] } }
    ));

    const turretHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.turretR * 1.65,
        L.turretH,
        L.turretR * 1.75,
        0.028 * S,
        2,
        2.5
    ));
    const turretHousing = markNamedPart(makeMesh('eod_turret_housing', turretHousingGeo, matArmor));
    turretHousing.position.set(0, L.turretH * 0.5, 0);
    turretPivot.add(turretHousing);

    // Shoulder Trunnion Cheeks on Turret
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(
            `eod_turret_trunnion_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.14 * S, 0.16 * S, 0.016 * S, 2, 2.5)),
            matFrame
        );
        cheek.position.set(sgn * 0.11 * S, L.turretH + 0.045 * S, -0.04 * S);
        turretPivot.add(cheek);
    }

    // Link 1: Lower Boom Pivot (Shoulder Pitch)
    const boomPivot = markNamedPart(mountPivotAtLocal(
        'boom_pivot',
        turretPivot,
        [0, L.turretH + 0.06 * S, -0.04 * S],
        { role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 45] } }
    ));
    // Sink rest pose angle into boomOffset so boom_pivot stays strictly zeroed [0,0,0]
    const boomRestPitch = -0.42 - openAmount * 0.22;
    const boomHost = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [boomRestPitch, 0, 0], pos: [0, 0, 0] });

    const shoulderDrumGeo = makeLatheProfile([
        [0, -0.135 * S],
        [0.068 * S, -0.135 * S],
        [0.068 * S, 0.135 * S],
        [0, 0.135 * S]
    ], 14);
    shoulderDrumGeo.rotateZ(-Math.PI * 0.5);
    boomHost.add(makeMesh('eod_shoulder_joint_drum', shoulderDrumGeo, matSteel));

    const lowerBoomArm = markNamedPart(makeMesh(
        'eod_lower_boom_arm',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, L.boomLen1, 0.022 * S, 2, 2.5)),
        matArmor
    ));
    lowerBoomArm.position.set(0, 0.01 * S, L.boomLen1 * 0.5);
    boomHost.add(lowerBoomArm);

    // Armored Cable Guide Rail along Lower Boom
    const cableGuide = makeMesh(
        'eod_boom_cable_rail',
        makeRoundedBox(0.045 * S, 0.032 * S, L.boomLen1 * 0.82, 0.008 * S, 1, 2.5),
        matChassis
    );
    cableGuide.position.set(0, 0.078 * S, L.boomLen1 * 0.48);
    boomHost.add(cableGuide);

    // Coupled Hydraulic Actuator (Turret Deck -> Lower Boom) via buildTelescopingPiston
    buildTelescopingPiston(
        'boom_lift_piston',
        turretPivot,
        [0, L.turretH * 0.65, 0.15 * S],
        boomHost,
        [0, -0.045 * S, L.boomLen1 * 0.46],
        [0.032 * S, 0.020 * S],
        { cylinder: matFrame, rod: matSteel },
        { maxStrokeRatio: 2.2 }
    );

    // Link 2: Forearm Elbow Pivot (Nested inside boomHost at end of Lower Boom)
    const forearmPivot = markNamedPart(mountPivotAtLocal(
        'forearm_pivot',
        boomHost,
        [0, 0.01 * S, L.boomLen1],
        { role: 'elbow_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 75] } }
    ));
    const elbowRestPitch = 0.68 + openAmount * 0.18;
    const forearmHost = makeOffsetGroup(forearmPivot, 'forearm_offset', { rot: [elbowRestPitch, 0, 0], pos: [0, 0, 0] });

    const elbowDrumGeo = makeLatheProfile([
        [0, -0.085 * S],
        [0.058 * S, -0.085 * S],
        [0.058 * S, 0.085 * S],
        [0, 0.085 * S]
    ], 14);
    elbowDrumGeo.rotateZ(-Math.PI * 0.5);
    forearmHost.add(makeMesh('eod_elbow_joint_drum', elbowDrumGeo, matSteel));

    const upperForearm = markNamedPart(makeMesh(
        'eod_upper_forearm',
        bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.098 * S, L.boomLen2, 0.018 * S, 2, 2.5)),
        matArmor
    ));
    upperForearm.position.set(0, 0, L.boomLen2 * 0.5);
    forearmHost.add(upperForearm);

    // Coupled Hydraulic Actuator across Elbow (Lower Boom -> Forearm)
    buildTelescopingPiston(
        'elbow_curl_piston',
        boomHost,
        [0, 0.068 * S, L.boomLen1 * 0.62],
        forearmHost,
        [0, 0.055 * S, L.boomLen2 * 0.34],
        [0.026 * S, 0.016 * S],
        { cylinder: matFrame, rod: matSteel },
        { maxStrokeRatio: 2.2 }
    );

    // Optional Coaxial Recoilless Water-Jet Disruptor Cannon + Laser Sight on Forearm
    let recoilPivot = null;
    if (hasDisruptorCannon) {
        const disruptorBracket = makeMesh(
            'eod_disruptor_mount',
            makeRoundedBox(0.082 * S, 0.055 * S, 0.18 * S, 0.012 * S, 1, 2.5),
            matFrame
        );
        disruptorBracket.position.set(0, 0.068 * S, L.boomLen2 * 0.52);
        forearmHost.add(disruptorBracket);

        recoilPivot = markNamedPart(mountPivotAtLocal(
            'recoil_pivot',
            forearmHost,
            [0, 0.108 * S, L.boomLen2 * 0.55],
            {
                role: 'barrel_recoil',
                kind: 'prismatic_slide',
                order: 'XYZ',
                axes: ['z'],
                limitsMeters: { z: [-0.08 * S, 0] }
            }
        ));
        const recoilHost = makeOffsetGroup(recoilPivot, 'recoil_offset', [0, 0, 0], [0, 0, 0]);

        const barrelGeo = makeLatheProfile([
            [0, -0.18 * S],
            [0.032 * S, -0.18 * S],
            [0.032 * S, 0.06 * S],
            [0.024 * S, 0.08 * S],
            [0.024 * S, 0.24 * S],
            [0.034 * S, 0.24 * S],
            [0.034 * S, 0.28 * S],
            [0, 0.28 * S]
        ], 14);
        barrelGeo.rotateX(Math.PI * 0.5);
        const disruptorBarrel = markNamedPart(makeMesh('eod_disruptor_barrel', barrelGeo, matSteel));
        recoilHost.add(disruptorBarrel);

        const laserPod = makeMesh(
            'eod_disruptor_laser_pod',
            makeRoundedBox(0.034 * S, 0.028 * S, 0.095 * S, 0.006 * S, 1, 2.5),
            matDanger
        );
        laserPod.position.set(0.038 * S, 0, 0.08 * S);
        const laserLens = makeMesh(
            'eod_disruptor_laser_emitter',
            new THREE.SphereGeometry(0.011 * S, 8, 8),
            matGlow,
            false
        );
        laserLens.position.set(0.038 * S, 0, 0.13 * S);
        recoilHost.add(laserPod, laserLens);
    }

    // Link 3: Wrist Roll Pivot & Inspection Camera (Nested at end of Forearm)
    const wristPivot = markNamedPart(mountPivotAtLocal(
        'wrist_pivot',
        forearmHost,
        [0, 0, L.boomLen2],
        { role: 'wrist_roll', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] } }
    ));

    const wristCollarGeo = makeLatheProfile([
        [0, 0],
        [0.054 * S, 0],
        [0.054 * S, 0.065 * S],
        [0.068 * S, 0.075 * S],
        [0.068 * S, L.wristLen],
        [0, L.wristLen]
    ], 14);
    wristCollarGeo.rotateX(Math.PI * 0.5);
    const wristCollar = markNamedPart(makeMesh('eod_wrist_rotator', wristCollarGeo, matFrame));
    wristPivot.add(wristCollar);

    // Wrist Close-Up EOD Inspection Camera & Spotlight
    const wristCamHousing = makeMesh(
        'eod_wrist_camera_housing',
        makeRoundedBox(0.076 * S, 0.048 * S, 0.075 * S, 0.01 * S, 1, 2.5),
        matChassis
    );
    wristCamHousing.position.set(0, 0.068 * S, L.wristLen * 0.62);
    const wristCamLens = makeMesh(
        'eod_wrist_camera_lens',
        new THREE.SphereGeometry(0.018 * S, 10, 8),
        matLens,
        false
    );
    wristCamLens.position.set(0, 0.068 * S, L.wristLen * 0.98);
    const wristLight = makeMesh(
        'eod_wrist_spotlight',
        makeRoundedBox(0.048 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    wristLight.position.set(0, 0.088 * S, L.wristLen * 0.95);
    wristPivot.add(wristCamHousing, wristCamLens, wristLight);

    // Link 4: Opposing Articulated Pincer Claws (claw_l_pivot & claw_r_pivot)
    const jawProfile = [
        [0, 0],
        [0.036 * S, 0.01 * S],
        [0.052 * S, 0.095 * S],
        [0.022 * S, 0.185 * S],
        [0.004 * S, 0.175 * S],
        [0.020 * S, 0.095 * S],
        [0, 0.035 * S]
    ];
    const jawBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawProfile, 0.042 * S, 0.006 * S, {
        axis: 'y',
        bevelSegments: 2
    }));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const clawPivot = markNamedPart(mountPivotAtLocal(
            `claw_${side}_pivot`,
            wristPivot,
            [sgn * 0.042 * S, 0, L.wristLen - 0.01 * S],
            {
                role: 'gripper_jaw',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: side === 'l' ? { y: [-8, 42] } : { y: [-42, 8] }
            }
        ));
        const jawOpenRad = sgn * (0.12 + openAmount * 0.45);
        const clawHost = makeOffsetGroup(clawPivot, `claw_${side}_offset`, { rot: [0, jawOpenRad, 0], pos: [0, 0, 0] });

        const jawGeo = side === 'l' ? jawBaseGeo.clone() : jawBaseGeo.clone().scale(-1, 1, 1);
        if (side === 'r') {
            // Re-orient winding safely via positive scale Equivalent or symmetric Box/Tube
            jawGeo.dispose();
        }
        // Build zero-negative-scale sculpted claw finger using makeTaperedTube so normals & winding stay 100% pure!
        const fingerGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            [
                [0, 0, -0.012 * S],
                [sgn * 0.028 * S, 0, 0.055 * S],
                [sgn * 0.032 * S, 0, 0.125 * S],
                [sgn * 0.008 * S, 0, 0.185 * S]
            ],
            [0.024 * S, 0.022 * S, 0.018 * S, 0.012 * S],
            8,
            8,
            { profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0] }
        ));
        const clawFinger = makeMesh(`eod_claw_finger_${side}`, fingerGeo, matSteel);

        const gripPad = makeMesh(
            `eod_claw_rubber_pad_${side}`,
            makeRoundedBox(0.012 * S, 0.034 * S, 0.075 * S, 0.004 * S, 1, 2.4),
            matDanger
        );
        gripPad.position.set(sgn * 0.014 * S, 0, 0.135 * S);
        gripPad.rotation.y = -sgn * 0.24;

        clawHost.add(clawFinger, gripPad);
    }
    jawBaseGeo.dispose();

    // 5. Standard Hardware Interface Sockets & Physics Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.02 * S, -0.18 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('claw_tip', wristPivot, [0, 0, L.wristLen + 0.15 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });
    addSocket(
        'turret_muzzle',
        recoilPivot || forearmPivot,
        recoilPivot ? [0, 0, 0.28 * S] : [0, 0.08 * S, L.boomLen2],
        [0, 0, 0],
        { accepts: ['vfx_muzzle'] }
    );

    addAutoCollider(chassisPivot, {
        name: 'col_eod_hull',
        type: 'box',
        parentNode: chassisPivot,
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_eod_lower_boom',
        type: 'box',
        parentNode: boomPivot,
        center: [0, 0.02 * S, L.boomLen1 * 0.5],
        rot: [boomRestPitch, 0, 0],
        halfExtents: [0.075 * S, 0.075 * S, L.boomLen1 * 0.5],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_eod_forearm',
        type: 'box',
        parentNode: forearmPivot,
        center: [0, 0.03 * S, L.boomLen2 * 0.55],
        rot: [elbowRestPitch, 0, 0],
        halfExtents: [0.068 * S, 0.075 * S, L.boomLen2 * 0.55],
        layer: 'vehicle'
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
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}