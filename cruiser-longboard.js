// Asset: cruiser_longboard | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Single-root chassis_pivot -> front/rear reverse-kingpin trucks + 4 urethane wheels

export const meta = {
    id: 'cruiser_longboard',
    name: 'Cruiser Longboard',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.68,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'carve_steering', 'underglow_lighting'],
    sceneTags: ['vehicle', 'longboard', 'skateboard', 'cruiser', 'street', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'sunset_maple',
            options: ['sunset_maple', 'cyber_carbon', 'mint_cruiser']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        deckLength: {
            type: 'number',
            group: 'proportion',
            default: 1.08,
            min: 0.94,
            max: 1.22,
            step: 0.07
        },
        deckStyle: {
            type: 'select',
            group: 'structure',
            default: 'cruiser',
            options: ['cruiser', 'drop_through', 'pintail']
        },
        hasUnderglow: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Sunset Cruiser',
            values: {
                colorway: 'sunset_maple',
                accentColor: '',
                deckLength: 1.08,
                deckStyle: 'cruiser',
                hasUnderglow: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Mint Street',
            values: {
                colorway: 'mint_cruiser',
                accentColor: '',
                deckLength: 0.94,
                deckStyle: 'cruiser',
                hasUnderglow: false,
                nightMode: false,
                scale: 0.9
            }
        },
        grand_max: {
            label: 'Grand Classic Pintail',
            values: {
                colorway: 'sunset_maple',
                accentColor: '#FF9E2C',
                deckLength: 1.22,
                deckStyle: 'pintail',
                hasUnderglow: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Cyber Night Drop-Through',
            values: {
                colorway: 'cyber_carbon',
                accentColor: '#00E5FF',
                deckLength: 1.08,
                deckStyle: 'drop_through',
                hasUnderglow: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Stealth Downhill Drop',
            values: {
                colorway: 'cyber_carbon',
                accentColor: '#FF3B6B',
                deckLength: 1.15,
                deckStyle: 'drop_through',
                hasUnderglow: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'urban_electric_scooter',
        'street_quarterpipe_ramp',
        'skater_protective_helmet',
        'city_skatepark_rail'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_maple', 'cyber_carbon', 'mint_cruiser'], 'sunset_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 0.94, 1.22, 1.08);
    const deckStyle = pick(options.deckStyle, ['cruiser', 'drop_through', 'pintail'], 'cruiser');
    const hasUnderglow = options.hasUnderglow !== undefined ? Boolean(options.hasUnderglow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLength, deckStyle, hasUnderglow, nightMode, scale: S });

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
        sunset_maple: {
            wood: '#B87B44',
            grip: '#23272E',
            truck: '#C6D0DA',
            wheel: '#FF7849',
            core: '#252A34',
            bushing: '#FF9E2C',
            bearing: '#C93B4B',
            guard: '#2A303A',
            led: '#FF9E2C'
        },
        cyber_carbon: {
            wood: '#303642',
            grip: '#1A1E25',
            truck: '#434B58',
            wheel: '#00C8E6',
            core: '#1D222B',
            bushing: '#FF3B6B',
            bearing: '#D4A24C',
            guard: '#1F242D',
            led: '#00E5FF'
        },
        mint_cruiser: {
            wood: '#C7925B',
            grip: '#262C34',
            truck: '#D4A24C',
            wheel: '#48C9A9',
            core: '#FFF6E5',
            bushing: '#2F6FD6',
            bearing: '#FF8A80',
            guard: '#323A45',
            led: '#48E5C2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunset_maple;
    const ledHex = resolveHex(accentColor, pal.led);
    const wheelHex = resolveHex(accentColor, pal.wheel);
    const isDrop = deckStyle === 'drop_through';
    const isPintail = deckStyle === 'pintail';
    const hasGuards = !isPintail;

    const rWheelVal = 0.048 * S;
    const deckYVal = rWheelVal * 2 + (isDrop ? 0.018 : 0.036) * S;
    const deckThickVal = 0.018 * S;
    const lenVal = deckLength * S;
    const wbVal = lenVal * (isDrop ? 0.72 : 0.66);

    const L = strictLayout({
        S,
        length: lenVal,
        halfL: lenVal * 0.5,
        width: (isPintail ? 0.255 : 0.265) * S,
        halfW: (isPintail ? 0.1275 : 0.1325) * S,
        deckThick: deckThickVal,
        deckY: deckYVal,
        deckTopY: deckYVal + deckThickVal * 0.5,
        deckBotY: deckYVal - deckThickVal * 0.5,
        gripThick: 0.004 * S,
        rWheel: rWheelVal,
        tireW: 0.058 * S,
        wheelbase: wbVal,
        frontAxleZ: wbVal * 0.5,
        rearAxleZ: -wbVal * 0.5,
        trackHalfW: 0.118 * S,
        riserH: (isDrop ? 0.005 : 0.009) * S,
        baseplateH: 0.012 * S,
        baseplateW: 0.064 * S,
        baseplateL: 0.082 * S
    });

    const matWood = makeMat('mat_deck_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.56,
        metalness: 0.04,
        microKind: colorway === 'cyber_carbon' ? 'carbon_weave' : 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matGrip = makeMat('mat_grip_tape', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.92,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matTruck = makeMat('mat_truck_alloy', 'metal_hardware', {
        color: pal.truck,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_steel_axle', 'metal_hardware', {
        color: '#D6DFE8',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94,
        aoAxis: 'radial_x'
    });
    const matHardware = makeMat('mat_deck_hardware', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matWheel = makeMat('mat_urethane_wheel', 'primary_surface', {
        color: wheelHex,
        roughness: 0.34,
        metalness: 0.04,
        hdrClearcoat: 0.45,
        aoAxis: 'radial_x'
    });
    const matWheelCore = makeMat('mat_wheel_core', 'secondary_trim', {
        color: pal.core,
        roughness: 0.46,
        metalness: 0.08,
        aoAxis: 'radial_x'
    });
    const matBearing = makeMat('mat_bearing_shield', 'metal_hardware', {
        color: pal.bearing,
        roughness: 0.22,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matBushing = makeMat('mat_bushing_urethane', 'cloth_accent', {
        color: pal.bushing,
        roughness: 0.42,
        metalness: 0.02
    });
    const matGuard = makeMat('mat_guard_rubber', 'secondary_trim', {
        color: pal.guard,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matLed = makeMat('mat_led_underglow', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matTailLight = makeMat('mat_taillight_led', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.5,
        nightUseAccent: false
    });

    const decalGripMat = makeCanvasDecal('decal_grip_pattern', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.82)';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.08);
        ctx.lineTo(w * 0.5, h * 0.92);
        ctx.stroke();

        ctx.fillStyle = ledHex;
        for (const yFrac of [0.22, 0.78]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * (yFrac - 0.045));
            ctx.lineTo(w * 0.74, h * yFrac);
            ctx.lineTo(w * 0.5, h * (yFrac + 0.02));
            ctx.lineTo(w * 0.26, h * yFrac);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 5;
        ctx.strokeRect(w * 0.14, h * 0.34, w * 0.72, h * 0.32);
    }, { width: 256, height: 512, roughness: 0.86, metalness: 0.04 });

    const decalBottomMat = makeCanvasDecal('decal_deck_artwork', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0.0, '#1D2432');
        grad.addColorStop(0.45, wheelHex);
        grad.addColorStop(0.75, '#FF9E2C');
        grad.addColorStop(1.0, '#1D2432');
        ctx.fillStyle = grad;
        ctx.fillRect(w * 0.12, h * 0.14, w * 0.76, h * 0.72);

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.24, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1D2432';
        for (let i = 0; i < 4; i++) {
            const bandY = h * (0.44 + i * 0.045);
            ctx.fillRect(w * 0.18, bandY, w * 0.64, h * 0.016);
        }

        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.20);
        ctx.lineTo(w * 0.50, h * 0.15);
        ctx.lineTo(w * 0.80, h * 0.20);
        ctx.moveTo(w * 0.20, h * 0.80);
        ctx.lineTo(w * 0.50, h * 0.85);
        ctx.lineTo(w * 0.80, h * 0.80);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CRUISER 42', w * 0.5, h * 0.71, w * 0.66);
    }, { width: 256, height: 512, roughness: 0.36, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_maple;
        const lx = rHex(applied.accentColor, p.led);
        const wx = rHex(applied.accentColor, p.wheel);
        if (matByName.mat_deck_wood) matByName.mat_deck_wood.color.set(p.wood);
        if (matByName.mat_grip_tape) matByName.mat_grip_tape.color.set(p.grip);
        if (matByName.mat_truck_alloy) matByName.mat_truck_alloy.color.set(p.truck);
        if (matByName.mat_urethane_wheel) matByName.mat_urethane_wheel.color.set(wx);
        if (matByName.mat_wheel_core) matByName.mat_wheel_core.color.set(p.core);
        if (matByName.mat_bushing_urethane) matByName.mat_bushing_urethane.color.set(p.bushing);
        if (matByName.mat_bearing_shield) matByName.mat_bearing_shield.color.set(p.bearing);
        if (matByName.mat_guard_rubber) matByName.mat_guard_rubber.color.set(p.guard);
        if (matByName.mat_led_underglow) {
            matByName.mat_led_underglow.color.set(lx);
            setDayEmissive(matByName.mat_led_underglow, lx, 0.28);
            setNightEmissive(matByName.mat_led_underglow, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-14, 14] }
    }));

    const buildDeckOutline = (insetX = 0, insetZ = 0) => {
        const hw = L.halfW - insetX;
        const hl = L.halfL - insetZ;
        if (isPintail) {
            return [
                [0, hl],
                [hw * 0.56, hl * 0.91],
                [hw * 0.90, hl * 0.64],
                [hw, hl * 0.22],
                [hw * 0.94, -hl * 0.24],
                [hw * 0.72, -hl * 0.66],
                [hw * 0.34, -hl * 0.92],
                [0, -hl],
                [-hw * 0.34, -hl * 0.92],
                [-hw * 0.72, -hl * 0.66],
                [-hw * 0.94, -hl * 0.24],
                [-hw, hl * 0.22],
                [-hw * 0.90, hl * 0.64],
                [-hw * 0.56, hl * 0.91]
            ];
        }
        if (isDrop) {
            return [
                [hw * 0.34, hl],
                [hw * 0.54, hl * 0.88],
                [hw * 0.44, hl * 0.66],
                [hw * 0.92, hl * 0.50],
                [hw, hl * 0.20],
                [hw, -hl * 0.20],
                [hw * 0.92, -hl * 0.50],
                [hw * 0.44, -hl * 0.66],
                [hw * 0.54, -hl * 0.88],
                [hw * 0.34, -hl],
                [-hw * 0.34, -hl],
                [-hw * 0.54, -hl * 0.88],
                [-hw * 0.44, -hl * 0.66],
                [-hw * 0.92, -hl * 0.50],
                [-hw, -hl * 0.20],
                [-hw, hl * 0.20],
                [-hw * 0.92, hl * 0.50],
                [-hw * 0.44, hl * 0.66],
                [-hw * 0.54, hl * 0.88],
                [-hw * 0.34, hl]
            ];
        }
        return [
            [hw * 0.42, hl],
            [hw * 0.78, hl * 0.86],
            [hw * 0.72, hl * 0.66],
            [hw * 0.96, hl * 0.44],
            [hw, 0],
            [hw * 0.96, -hl * 0.44],
            [hw * 0.72, -hl * 0.66],
            [hw * 0.78, -hl * 0.86],
            [hw * 0.42, -hl],
            [-hw * 0.42, -hl],
            [-hw * 0.78, -hl * 0.86],
            [-hw * 0.72, -hl * 0.66],
            [-hw * 0.96, -hl * 0.44],
            [-hw, 0],
            [-hw * 0.96, hl * 0.44],
            [-hw * 0.72, hl * 0.66],
            [-hw * 0.78, hl * 0.86],
            [-hw * 0.42, hl]
        ];
    };

    const deckGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(buildDeckOutline(0, 0), L.deckThick, 0.004 * S, {
            axis: 'z',
            cornerRadius: 0.016 * S,
            cornerSegments: 3,
            bevelSegments: 2
        })
    );
    deckGeo.rotateX(Math.PI * 0.5);
    const deckMesh = markNamedPart(makeMesh('longboard_deck', deckGeo, matWood));
    deckMesh.position.set(0, L.deckY, 0);
    chassisPivot.add(deckMesh);
    deckGeo.dispose();

    const gripGeo = makeBeveledExtrude(buildDeckOutline(0.014 * S, 0.018 * S), L.gripThick, 0.0012 * S, {
        axis: 'z',
        cornerRadius: 0.012 * S,
        cornerSegments: 2,
        bevelSegments: 1
    });
    gripGeo.rotateX(Math.PI * 0.5);
    const gripMesh = markNamedPart(makeMesh('grip_tape_pad', gripGeo, matGrip));
    gripMesh.position.set(0, L.deckTopY + L.gripThick * 0.5 + 0.001 * S, 0);
    chassisPivot.add(gripMesh);
    gripGeo.dispose();

    mountSurfaceDecal('decal_grip_top', gripMesh, decalGripMat, [L.width * 0.68, L.length * 0.72], {
        face: '+y',
        surfaceOffset: 0.0042,
        conformToSurface: 'auto',
        parent: chassisPivot
    });

    mountSurfaceDecal('decal_deck_bottom_art', deckMesh, decalBottomMat, [L.width * 0.72, L.length * 0.54], {
        face: '-y',
        surfaceOffset: 0.0042,
        conformToSurface: 'auto',
        parent: chassisPivot
    });

    if (deckStyle === 'cruiser') {
        const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.66, L.deckThick * 0.88, 0.14 * S, 0.006 * S, 2, 2.4));
        const kickMesh = markNamedPart(makeMesh('deck_kicktail', kickGeo, matWood));
        kickMesh.position.set(0, L.deckY + 0.014 * S, -L.halfL + 0.055 * S);
        kickMesh.rotation.x = -0.22;
        chassisPivot.add(kickMesh);
        kickGeo.dispose();
    } else if (isDrop) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseplateW * 1.18, 0.005 * S, L.baseplateL * 1.16, 0.002 * S, 1, 2.5));
        for (const [tag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
            const plate = makeMesh(`drop_through_plate_${tag}`, plateGeo, matTruck);
            plate.position.set(0, L.deckTopY + L.gripThick + 0.004 * S, zPos);
            chassisPivot.add(plate);
        }
        plateGeo.dispose();
    }

    const footstopGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.020 * S, 0.006 * S],
        [0.017 * S, 0.014 * S],
        [0.013 * S, 0.016 * S],
        [0, 0.016 * S]
    ], 12);
    const footstop = markNamedPart(makeMesh('front_footstop_puck', footstopGeo, matBushing));
    footstop.position.set(0.022 * S, L.deckTopY + L.gripThick + 0.001 * S, L.frontAxleZ - 0.028 * S);
    const footstopBolt = makeMesh('front_footstop_bolt', new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.006 * S, 6), matHardware);
    footstopBolt.position.set(0.022 * S, L.deckTopY + L.gripThick + 0.016 * S, L.frontAxleZ - 0.028 * S);
    chassisPivot.add(footstop, footstopBolt);
    footstopGeo.dispose();

    if (hasGuards) {
        const guardGeo = makeRoundedBox(L.width * 0.44, 0.022 * S, 0.032 * S, 0.007 * S, 2, 2.5);
        const noseGuard = markNamedPart(makeMesh('nose_skid_guard', guardGeo, matGuard));
        noseGuard.position.set(0, L.deckY, L.halfL - 0.004 * S);
        const tailGuard = markNamedPart(makeMesh('tail_skid_guard', guardGeo, matGuard));
        tailGuard.position.set(0, L.deckY + (deckStyle === 'cruiser' ? 0.018 * S : 0), -L.halfL + 0.004 * S);
        chassisPivot.add(noseGuard, tailGuard);
        guardGeo.dispose();

        const railGeo = makeRoundedBox(0.014 * S, 0.010 * S, L.wheelbase * 0.56, 0.003 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`deck_slide_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matGuard);
            rail.position.set(sgn * (L.halfW - 0.028 * S), L.deckBotY - 0.004 * S, 0);
            chassisPivot.add(rail);
        }
        railGeo.dispose();
    }

    if (hasUnderglow) {
        const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.46, 0.018 * S, L.wheelbase * 0.36, 0.005 * S, 2, 2.5));
        const batteryPack = markNamedPart(makeMesh('underglow_battery_pack', packGeo, matGuard));
        batteryPack.position.set(0, L.deckBotY - 0.008 * S, -0.02 * S);
        chassisPivot.add(batteryPack);
        packGeo.dispose();

        const portCap = makeMesh('battery_charge_port', makeRoundedBox(0.010 * S, 0.009 * S, 0.024 * S, 0.002 * S, 1, 2.5), matBushing);
        portCap.position.set(L.width * 0.23 + 0.002 * S, L.deckBotY - 0.008 * S, -0.02 * S);
        chassisPivot.add(portCap);

        const barGeo = makeRoundedBox(0.010 * S, 0.007 * S, L.wheelbase * 0.52, 0.0025 * S, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const bar = makeMesh(`underglow_led_bar_${sgn > 0 ? 'l' : 'r'}`, barGeo, matLed, false);
            bar.position.set(sgn * (L.halfW - 0.044 * S), L.deckBotY - 0.004 * S, 0);
            chassisPivot.add(bar);
        }
        barGeo.dispose();

        const podGeo = makeRoundedBox(0.088 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.6);

        const frontPod = makeMesh('nose_headlight_pod', podGeo, matGuard);
        frontPod.position.set(0, L.deckBotY - 0.009 * S, L.frontAxleZ + 0.064 * S);
        const rearPod = makeMesh('tail_light_pod', podGeo, matGuard);
        rearPod.position.set(0, L.deckBotY - 0.009 * S, L.rearAxleZ - 0.064 * S);
        chassisPivot.add(frontPod, rearPod);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fLens = makeMesh(`nose_headlight_lens_${tag}`, lensGeo, matLed, false);
            fLens.position.set(sgn * 0.024 * S, L.deckBotY - 0.009 * S, L.frontAxleZ + 0.078 * S);
            const rLens = makeMesh(`tail_light_lens_${tag}`, lensGeo, matTailLight, false);
            rLens.position.set(sgn * 0.024 * S, L.deckBotY - 0.009 * S, L.rearAxleZ - 0.078 * S);
            chassisPivot.add(fLens, rLens);
        }
        podGeo.dispose();
        lensGeo.dispose();
    }

    const riserGeo = makeRoundedBox(L.baseplateW * 1.04, L.riserH, L.baseplateL * 1.04, 0.0025 * S, 1, 2.5);
    const baseplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseplateW, L.baseplateH, L.baseplateL, 0.003 * S, 2, 2.5));
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.036 * S, 0.006 * S, 2, 2.4));
    const boltHeadGeo = new THREE.CylinderGeometry(0.0046 * S, 0.0046 * S, 0.0045 * S, 6);
    const bushingGeo = makeLatheProfile([
        [0, -0.007 * S],
        [0.013 * S, -0.007 * S],
        [0.014 * S, 0],
        [0.012 * S, 0.007 * S],
        [0, 0.007 * S]
    ], 12);
    const kingpinNutGeo = new THREE.CylinderGeometry(0.0095 * S, 0.0095 * S, 0.008 * S, 6);

    const halfTireW = L.tireW * 0.5;
    const wheelTireGeo = makeLatheProfile([
        [0, -halfTireW],
        [L.rWheel * 0.54, -halfTireW],
        [L.rWheel * 0.54, -halfTireW * 0.76],
        [L.rWheel * 0.90, -halfTireW * 0.98],
        [L.rWheel, -halfTireW * 0.78],
        [L.rWheel, halfTireW * 0.78],
        [L.rWheel * 0.90, halfTireW * 0.98],
        [L.rWheel * 0.54, halfTireW * 0.76],
        [L.rWheel * 0.54, halfTireW],
        [0, halfTireW]
    ], 22);
    wheelTireGeo.rotateZ(Math.PI * 0.5);

    const wheelCoreGeo = makeLatheProfile([
        [0, -halfTireW * 0.78],
        [L.rWheel * 0.54, -halfTireW * 0.78],
        [L.rWheel * 0.54, halfTireW * 0.78],
        [0, halfTireW * 0.78]
    ], 16);
    wheelCoreGeo.rotateZ(Math.PI * 0.5);

    const bearingGeo = makeLatheProfile([
        [0, -halfTireW * 0.84],
        [L.rWheel * 0.30, -halfTireW * 0.84],
        [L.rWheel * 0.30, halfTireW * 0.84],
        [0, halfTireW * 0.84]
    ], 14);
    bearingGeo.rotateZ(Math.PI * 0.5);

    const axleNutGeo = new THREE.CylinderGeometry(L.rWheel * 0.16, L.rWheel * 0.16, 0.009 * S, 6);
    axleNutGeo.rotateZ(Math.PI * 0.5);

    for (const [axleTag, zPos, sgnZ, canSteer] of [['f', L.frontAxleZ, 1, true], ['r', L.rearAxleZ, -1, false]]) {
        const riserY = L.deckBotY - L.riserH * 0.5 + 0.002 * S;
        const bpY = L.deckBotY - L.riserH - L.baseplateH * 0.5 + 0.003 * S;

        const riser = makeMesh(`truck_riser_${axleTag}`, riserGeo, matGuard);
        riser.position.set(0, riserY, zPos);
        const baseplate = markNamedPart(makeMesh(`truck_baseplate_${axleTag}`, baseplateGeo, matTruck));
        baseplate.position.set(0, bpY, zPos);
        chassisPivot.add(riser, baseplate);

        let bIdx = 0;
        for (const bx of [-0.022 * S, 0.022 * S]) {
            for (const bz of [-0.028 * S, 0.028 * S]) {
                bIdx += 1;
                const bolt = makeMesh(`truck_mount_bolt_${axleTag}_${bIdx}`, boltHeadGeo, matHardware);
                bolt.position.set(bx, L.deckTopY + L.gripThick + (isDrop ? 0.007 : 0.002) * S, zPos + bz);
                chassisPivot.add(bolt);
            }
        }

        const yoke = markNamedPart(makeMesh(`truck_hanger_yoke_${axleTag}`, yokeGeo, matTruck));
        yoke.position.set(0, L.rWheel, zPos);
        chassisPivot.add(yoke);

        const pivotTop = [0, bpY - L.baseplateH * 0.3, zPos + sgnZ * 0.028 * S];
        const pivotBot = [0, L.rWheel + 0.004 * S, zPos + sgnZ * 0.006 * S];
        makeStrutBetween(`truck_pivot_cup_${axleTag}`, pivotTop, pivotBot, [0.011 * S, 0.009 * S], matTruck, {
            embed: 0.006 * S,
            radialSeg: 10,
            parent: chassisPivot
        });

        const kpTop = [0, bpY - L.baseplateH * 0.25, zPos - sgnZ * 0.016 * S];
        const kpBot = [0, L.rWheel - 0.020 * S, zPos + sgnZ * 0.004 * S];
        makeStrutBetween(`truck_kingpin_${axleTag}`, kpTop, kpBot, 0.0055 * S, matHardware, {
            embed: 0.006 * S,
            radialSeg: 8,
            parent: chassisPivot
        });

        const bushBoard = makeMesh(`truck_bushing_board_${axleTag}`, bushingGeo, matBushing);
        bushBoard.position.set(0, (bpY + L.rWheel) * 0.5 + 0.004 * S, zPos - sgnZ * 0.008 * S);
        bushBoard.rotation.x = sgnZ * 0.26;
        const bushRoad = makeMesh(`truck_bushing_road_${axleTag}`, bushingGeo, matBushing);
        bushRoad.position.set(0, L.rWheel - 0.012 * S, zPos + sgnZ * 0.001 * S);
        bushRoad.rotation.x = sgnZ * 0.26;
        const kpNut = makeMesh(`truck_kingpin_nut_${axleTag}`, kingpinNutGeo, matHardware);
        kpNut.position.set(0, L.rWheel - 0.021 * S, zPos + sgnZ * 0.004 * S);
        kpNut.rotation.x = sgnZ * 0.26;
        chassisPivot.add(bushBoard, bushRoad, kpNut);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `truck_hanger_arm_${axleTag}${sideTag}`,
                [sgn * 0.018 * S, L.rWheel, zPos],
                [sgn * (L.trackHalfW - halfTireW * 0.85), L.rWheel, zPos],
                [0.013 * S, 0.010 * S],
                matTruck,
                { embed: 0.008 * S, radialSeg: 10, parent: chassisPivot }
            );
        }

        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.0065 * S, matSteel, {
            embed: 0.006 * S,
            radialSeg: 8,
            parent: chassisPivot
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer',
                    axes: ['y'],
                    limitsDeg: { y: [-24, 24] }
                })
                : chassisPivot;

            const wPivot = markNamedPart(mountPivotAtLocal(
                `wheel_${axleTag}${side}_pivot`,
                host,
                canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            ));

            const tireMesh = makeMesh(`wheel_tire_${axleTag}${side}`, wheelTireGeo, matWheel);
            const coreMesh = makeMesh(`wheel_core_${axleTag}${side}`, wheelCoreGeo, matWheelCore);
            const bearingMesh = makeMesh(`wheel_bearing_${axleTag}${side}`, bearingGeo, matBearing);
            const nutMesh = makeMesh(`wheel_axle_nut_${axleTag}${side}`, axleNutGeo, matSteel);
            nutMesh.position.set(sgn * (halfTireW * 0.80 + 0.004 * S), 0, 0);
            wPivot.add(tireMesh, coreMesh, bearingMesh, nutMesh);
        }
    }

    riserGeo.dispose();
    baseplateGeo.dispose();
    yokeGeo.dispose();
    boltHeadGeo.dispose();
    bushingGeo.dispose();
    kingpinNutGeo.dispose();
    wheelTireGeo.dispose();
    wheelCoreGeo.dispose();
    bearingGeo.dispose();
    axleNutGeo.dispose();

    const stanceY = L.deckTopY + L.gripThick + 0.003 * S;
    addSocket('driver_seat', chassisPivot, [0, stanceY, 0], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('foot_front', chassisPivot, [0, stanceY, L.wheelbase * 0.34], [0, 0, 0], { accepts: ['character_foot_ik'] });
    addSocket('foot_rear', chassisPivot, [0, stanceY, -L.wheelbase * 0.34], [0, 0, 0], { accepts: ['character_foot_ik'] });

    addAutoCollider(chassisPivot, { name: 'col_longboard_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number(L.wheelbase.toFixed(4))
        }
    });
}