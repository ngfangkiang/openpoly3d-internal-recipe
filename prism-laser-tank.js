// Asset: prism_laser_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tracked hero prism laser tank with elevated trunnion turret, rotating faceted crystal core,
// telescoping elevation pistons, 512px tactical livery decals, and overcharged mirror array.

export const meta = {
    id: 'prism_laser_tank',
    name: 'Prism Laser Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.6,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'rotating_turret', 'energy_weapon', 'tracked_vehicle'],
    sceneTags: ['tank', 'prism', 'laser', 'military', 'scifi', 'tracked', 'turret'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'allied_cobalt',
            options: ['allied_cobalt', 'desert_mirage', 'obsidian_volt']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.10, min: 3.70, max: 4.50, step: 0.20 },
        hasSideCapacitors: { type: 'boolean', group: 'structure', default: true },
        prismTier: { type: 'select', group: 'structure', default: 'standard', options: ['standard', 'overcharged'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Prism Tank',
            values: {
                colorway: 'allied_cobalt',
                accentColor: '',
                hullLength: 4.10,
                hasSideCapacitors: true,
                prismTier: 'standard',
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Recon Light Prism',
            values: {
                colorway: 'desert_mirage',
                accentColor: '',
                hullLength: 3.70,
                hasSideCapacitors: false,
                prismTier: 'standard',
                nightMode: false,
                scale: 0.90
            }
        },
        grand_max: {
            label: 'Overcharged Siege Prism',
            values: {
                colorway: 'allied_cobalt',
                accentColor: '#00E5FF',
                hullLength: 4.50,
                hasSideCapacitors: true,
                prismTier: 'overcharged',
                nightMode: false,
                scale: 1.10
            }
        },
        night_or_state: {
            label: 'Night Volt Strike',
            values: {
                colorway: 'obsidian_volt',
                accentColor: '#FF3B6B',
                hullLength: 4.10,
                hasSideCapacitors: true,
                prismTier: 'overcharged',
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Desert Stripped Hull',
            values: {
                colorway: 'desert_mirage',
                accentColor: '#FF9E2C',
                hullLength: 4.30,
                hasSideCapacitors: false,
                prismTier: 'overcharged',
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'tracked_rocket_artillery',
        'mobile_radar_command_apc',
        'laser_defense_pillbox',
        'armored_energy_supply_truck'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
        buildTrackAssembly, buildVehicleWheel, buildElevatedTurret,
        buildTelescopingPiston, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_cobalt', 'desert_mirage', 'obsidian_volt'], 'allied_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.70, 4.50, 4.10);
    const hasSideCapacitors = options.hasSideCapacitors !== undefined ? Boolean(options.hasSideCapacitors) : true;
    const prismTier = pick(options.prismTier, ['standard', 'overcharged'], 'standard');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasSideCapacitors, prismTier, nightMode, scale: S });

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
        allied_cobalt: {
            armor: '#4A6FA5',
            armorAlt: '#D8E2EC',
            trim: '#2D343E',
            brass: '#D4A24C',
            crystal: '#8FD3F4',
            beam: '#00E5FF',
            unitCode: 'PR-07'
        },
        desert_mirage: {
            armor: '#C9A875',
            armorAlt: '#8B7355',
            trim: '#35312D',
            brass: '#C8923E',
            crystal: '#FFE4A3',
            beam: '#FF9E2C',
            unitCode: 'MR-14'
        },
        obsidian_volt: {
            armor: '#323946',
            armorAlt: '#525C6B',
            trim: '#1D2129',
            brass: '#B8C4D0',
            crystal: '#FFB3C6',
            beam: '#FF3B6B',
            unitCode: 'OV-99'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_cobalt;
    const beamHex = resolveHex(accentColor, pal.beam);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        halfLen: hullLength * 0.5 * S,
        innerHullW: 1.56 * S,
        totalW: 2.44 * S,
        groundY: 0.24 * S,
        deckY: 1.04 * S,
        glacisNoseY: 0.68 * S,
        trackX: 0.98 * S,
        beltW: 0.44 * S,
        beltThick: 0.055 * S,
        rWheel: 0.34 * S,
        yTrackCenter: 0.395 * S,
        zTrackFront: hullLength * 0.37 * S,
        zTrackRear: -hullLength * 0.37 * S,
        turretZ: -0.14 * S,
        rPrism: 0.165 * S,
        prismLen: 0.68 * S,
        emitterLen: (prismTier === 'overcharged' ? 1.56 : 1.34) * S,
        hasSideCapacitors,
        isOvercharged: prismTier === 'overcharged'
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.16,
        hdrClearcoat: 0.24,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matArmorAlt = makeMat('mat_tank_armor_alt', 'primary_surface', {
        color: pal.armorAlt,
        roughness: 0.46,
        metalness: 0.12,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.58,
        metalness: 0.28,
        microKind: 'metal'
    });
    const matTrackBelt = makeMat('mat_track_belt', 'secondary_trim', {
        color: '#22262D',
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_track_pad', 'metal_hardware', {
        color: '#3D444F',
        roughness: 0.72,
        metalness: 0.34,
        microKind: 'metal'
    });
    const matWheelTire = makeMat('mat_wheel_tire', 'secondary_trim', {
        color: '#20242B',
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matWheelRim = makeMat('mat_wheel_rim', 'metal_hardware', {
        color: '#6E7886',
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_prism_steel', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_prism_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matPrismGlass = makeMat('mat_prism_glass', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.08,
        metalness: 0.14,
        transparent: true,
        opacity: 0.58,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matPrismCore = makeMat('mat_prism_core', 'emissive_core', {
        color: beamHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: beamHex,
        emissiveIntensity: nightMode ? 1.85 : 0.55,
        dayEmissive: beamHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: beamHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: '#FFF6E5',
        roughness: 0.12,
        metalness: 0.04,
        emissive: '#FFF6E5',
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6E5',
        nightEmissiveIntensity: 1.55,
        nightUseAccent: false
    });
    const matTaillight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.04,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.40,
        nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('decal_prism_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.72, h * 0.56);
        ctx.lineTo(w * 0.28, h * 0.56);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = beamHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.62, h * 0.50);
        ctx.lineTo(w * 0.38, h * 0.50);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitCode, w * 0.5, h * 0.78, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.45, metalness: 0.08 });

    const matHazardDecal = makeCanvasDecal('decal_hv_warning', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#20242C';
        ctx.fillRect(16, 48, w - 32, h - 96);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 54, w - 44, h - 108);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV PRISM', w * 0.5, h * 0.5, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_cobalt;
        const bx = rHex(applied.accentColor, p.beam);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_alt) matByName.mat_tank_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_prism_brass) matByName.mat_prism_brass.color.set(p.brass);
        if (matByName.mat_prism_glass) matByName.mat_prism_glass.color.set(p.crystal);
        if (matByName.mat_prism_core) {
            matByName.mat_prism_core.color.set(bx);
            setDayEmissive(matByName.mat_prism_core, bx, 0.55);
            setNightEmissive(matByName.mat_prism_core, bx, 1.85);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Main sloped armored hull via beveled side-profile extrusion (u -> +Z, v -> +Y)
    const hullProfile = [
        [-L.halfLen * 0.94, L.groundY + 0.14 * S],
        [-L.halfLen * 0.78, L.groundY],
        [L.halfLen * 0.76, L.groundY],
        [L.halfLen * 0.98, L.glacisNoseY - 0.14 * S],
        [L.halfLen * 0.96, L.glacisNoseY + 0.04 * S],
        [L.halfLen * 0.42, L.deckY],
        [-L.halfLen * 0.88, L.deckY],
        [-L.halfLen * 0.98, L.deckY - 0.22 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.innerHullW, 0.045 * S, {
        axis: 'x',
        cornerRadius: 0.05 * S,
        bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Raised upper turret deck plate + front glacis applique armor
    const upperDeck = makeMesh(
        'hull_upper_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerHullW * 0.88, 0.09 * S, L.hullLen * 0.56, 0.022 * S, 2, 2.4)),
        matArmorAlt
    );
    upperDeck.position.set(0, L.deckY + 0.03 * S, -0.14 * S);
    chassisPivot.add(upperDeck);

    const glacisPlate = makeMesh(
        'front_glacis_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerHullW * 0.78, 0.06 * S, 0.74 * S, 0.018 * S, 2, 2.5)),
        matArmorAlt
    );
    glacisPlate.position.set(0, L.glacisNoseY + 0.18 * S, L.halfLen * 0.68);
    glacisPlate.rotation.x = 0.34;
    chassisPivot.add(glacisPlate);

    mountSurfaceDecal('hull_front_emblem', glacisPlate, matHullDecal, [0.44 * S, 0.44 * S], {
        face: '+y',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: glacisPlate
    });

    // Asymmetric front-left driver armored viewport cupola & hatch (+X)
    const driverCupola = makeMesh(
        'driver_cupola_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.52 * S, 0.028 * S, 2, 2.3)),
        matArmor
    );
    driverCupola.position.set(0.36 * S, L.deckY + 0.07 * S, L.halfLen * 0.36);
    const driverVisor = makeMesh(
        'driver_periscope_bay',
        makeRecessedPanel(0.32 * S, 0.09 * S, 0.08 * S, 0.018 * S, 0.035 * S, 0.008 * S),
        matTrim
    );
    driverVisor.position.set(0.36 * S, L.deckY + 0.09 * S, L.halfLen * 0.36 + 0.25 * S);
    const driverGlass = makeMesh(
        'driver_periscope_glass',
        makeRoundedBox(0.24 * S, 0.05 * S, 0.025 * S, 0.006 * S, 1, 2.5),
        matPrismGlass,
        false
    );
    driverGlass.position.set(0.36 * S, L.deckY + 0.09 * S, L.halfLen * 0.36 + 0.265 * S);
    const driverHatchGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.17 * S, 0.045 * S],
        [0.12 * S, 0.06 * S],
        [0, 0.06 * S]
    ], lodSeg(14, 10));
    const driverHatch = makeMesh('driver_hatch_lid', driverHatchGeo, matTrim);
    driverHatch.position.set(0.36 * S, L.deckY + 0.145 * S, L.halfLen * 0.33);
    driverHatchGeo.dispose();
    chassisPivot.add(driverCupola, driverVisor, driverGlass, driverHatch);

    // Asymmetric front-right laser rangefinder sensor pod (-X)
    const sensorPod = makeMesh(
        'front_sensor_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.34 * S, 0.024 * S, 2, 2.4)),
        matTrim
    );
    sensorPod.position.set(-0.42 * S, L.deckY + 0.06 * S, L.halfLen * 0.36);
    const sensorLensGeo = makeLatheProfile([
        [0, 0],
        [0.055 * S, 0],
        [0.055 * S, 0.04 * S],
        [0.042 * S, 0.05 * S],
        [0, 0.05 * S]
    ], 12);
    sensorLensGeo.rotateX(Math.PI * 0.5);
    const sensorLens = makeMesh('front_sensor_lens', sensorLensGeo, matPrismCore, false);
    sensorLens.position.set(-0.42 * S, L.deckY + 0.065 * S, L.halfLen * 0.36 + 0.16 * S);
    sensorLensGeo.dispose();
    chassisPivot.add(sensorPod, sensorLens);

    // Rear engine deck louvered vents, twin exhausts, and rear stowage canister (back_34 + top_down polish)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const radVent = makeMesh(
            `engine_radiator_${tag}`,
            makeRecessedPanel(0.46 * S, 0.07 * S, 0.62 * S, 0.028 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' }),
            matTrim
        );
        radVent.position.set(sgn * 0.38 * S, L.deckY + 0.05 * S, -L.halfLen * 0.66);
        chassisPivot.add(radVent);

        const exhaust = makeMesh(
            `rear_exhaust_muffler_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.18 * S, 0.025 * S, 2, 2.4)),
            matTrim
        );
        exhaust.position.set(sgn * 0.44 * S, L.deckY - 0.18 * S, -L.halfLen * 0.95);
        chassisPivot.add(exhaust);

        // Front headlights & rear taillights + tow shackles
        const hlBezel = makeMesh(
            `headlight_bezel_${tag}`,
            makeRecessedPanel(0.22 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S),
            matTrim
        );
        hlBezel.position.set(sgn * 0.60 * S, L.glacisNoseY + 0.02 * S, L.halfLen * 0.94);
        const hlLens = makeMesh(
            `headlight_lens_${tag}`,
            makeRoundedBox(0.16 * S, 0.065 * S, 0.024 * S, 0.008 * S, 1, 2.5),
            matHeadlight,
            false
        );
        hlLens.position.set(sgn * 0.60 * S, L.glacisNoseY + 0.02 * S, L.halfLen * 0.97);

        const tlLens = makeMesh(
            `taillight_lens_${tag}`,
            makeRoundedBox(0.18 * S, 0.065 * S, 0.03 * S, 0.008 * S, 1, 2.5),
            matTaillight,
            false
        );
        tlLens.position.set(sgn * 0.62 * S, L.deckY - 0.34 * S, -L.halfLen * 0.97);

        const towHook = makeMesh(
            `front_tow_shackle_${tag}`,
            makeRoundedBox(0.08 * S, 0.09 * S, 0.14 * S, 0.016 * S, 1, 2.4),
            matSteel
        );
        towHook.position.set(sgn * 0.48 * S, L.groundY + 0.18 * S, L.halfLen * 0.94);
        chassisPivot.add(hlBezel, hlLens, tlLens, towHook);
    }

    // Asymmetric rear-right spare power cell drum (-X rear)
    const spareCellGeo = makeLatheProfile([
        [0, 0],
        [0.11 * S, 0],
        [0.125 * S, 0.04 * S],
        [0.125 * S, 0.48 * S],
        [0.11 * S, 0.52 * S],
        [0, 0.52 * S]
    ], lodSeg(12, 8));
    spareCellGeo.rotateZ(Math.PI * 0.5);
    const spareCell = makeMesh('rear_spare_cell', spareCellGeo, matBrass);
    spareCell.position.set(0.26 * S, L.deckY - 0.36 * S, -L.halfLen * 0.98);
    spareCellGeo.dispose();
    chassisPivot.add(spareCell);

    // ---- 2. Tracked Running Gear, Armored Fenders & Side Capacitor Pods ----
    const fenderProfile = [
        [-L.halfLen * 0.96, L.yTrackCenter + L.rWheel + 0.04 * S],
        [-L.halfLen * 0.88, L.yTrackCenter + L.rWheel + 0.16 * S],
        [L.halfLen * 0.86, L.yTrackCenter + L.rWheel + 0.16 * S],
        [L.halfLen * 0.98, L.yTrackCenter + L.rWheel - 0.02 * S],
        [L.halfLen * 0.92, L.yTrackCenter + L.rWheel - 0.06 * S],
        [L.halfLen * 0.80, L.yTrackCenter + L.rWheel + 0.085 * S],
        [-L.halfLen * 0.82, L.yTrackCenter + L.rWheel + 0.085 * S],
        [-L.halfLen * 0.90, L.yTrackCenter + L.rWheel - 0.02 * S]
    ];
    const fenderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fenderProfile, L.beltW + 0.14 * S, 0.022 * S, {
        axis: 'x',
        cornerRadius: 0.024 * S,
        bevelSegments: 2
    }));

    const sprocketPts = makeCogPoints(10, L.rWheel * 0.92, L.rWheel * 0.74, 0.46);
    const sprocketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sprocketPts, L.beltW * 0.62, 0.015 * S, {
        axis: 'x',
        bevelSegments: 1
    }));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackAsm = buildTrackAssembly(
            `track_${side}`,
            chassisPivot,
            L.zTrackFront,
            L.zTrackRear,
            L.yTrackCenter,
            L.rWheel,
            L.beltW,
            L.beltThick,
            12,
            matTrackBelt,
            matTrackPad
        );
        trackAsm.position.x = sgn * L.trackX;

        const fender = makeMesh(`track_fender_${side}`, fenderGeo, matArmor);
        fender.position.x = sgn * L.trackX;
        chassisPivot.add(fender);

        // Front idler + rear drive sprocket + mid road wheels with mechanical axle bridges
        const wheelPositions = [
            [`f${side}`, L.zTrackFront, false],
            [`r${side}`, L.zTrackRear, true]
        ];
        for (const [wTag, zPos, isSprocket] of wheelPositions) {
            makeStrutBetween(
                `axle_bridge_${wTag}`,
                [sgn * (L.innerHullW * 0.45), L.yTrackCenter, zPos],
                [sgn * L.trackX, L.yTrackCenter, zPos],
                0.065 * S,
                matTrim,
                { embed: 0.03 * S, parent: chassisPivot }
            );
            const wPivot = mountPivotAtLocal(`wheel_${wTag}_pivot`, chassisPivot, [sgn * L.trackX, L.yTrackCenter, zPos], {
                role: 'wheel_roll',
                axes: ['x'],
                limitsDeg: { x: [-360, 360] }
            });
            if (isSprocket) {
                const spMesh = makeMesh(`drive_sprocket_${wTag}`, sprocketGeo, matWheelRim);
                wPivot.add(spMesh);
            } else {
                buildVehicleWheel(`idler_wheel_${wTag}`, wPivot, {
                    scale: S,
                    wheelR: L.rWheel * 0.90,
                    tireW: L.beltW * 0.72,
                    side,
                    spokeCount: 5
                }, { tire: matWheelTire, rim: matWheelRim, rotor: matTrim, caliper: matBrass });
            }
        }

        // Mid suspension bogie wheels
        for (const [idx, zFrac] of [-0.34, 0.0, 0.34].entries()) {
            const zMid = zFrac * (L.zTrackFront - L.zTrackRear) * 0.5;
            makeStrutBetween(
                `bogie_arm_${side}_${idx}`,
                [sgn * (L.innerHullW * 0.46), L.yTrackCenter + 0.06 * S, zMid],
                [sgn * L.trackX, L.yTrackCenter - 0.04 * S, zMid],
                0.045 * S,
                matTrim,
                { embed: 0.025 * S, parent: chassisPivot }
            );
            const bogieHost = makeOffsetGroup(chassisPivot, `bogie_wheel_host_${side}_${idx}`, {
                pos: [sgn * L.trackX, L.yTrackCenter - 0.04 * S, zMid]
            });
            buildVehicleWheel(`road_wheel_${side}_${idx}`, bogieHost, {
                scale: S,
                wheelR: L.rWheel * 0.78,
                tireW: L.beltW * 0.68,
                side,
                spokeCount: 5
            }, { tire: matWheelTire, rim: matWheelRim, rotor: matTrim, caliper: matTrim });
        }

        // Optional Side Capacitor Pods + Cryo-Conduits (structure knob)
        if (L.hasSideCapacitors) {
            const podX = sgn * (L.trackX + L.beltW * 0.48 + 0.09 * S);
            const podY = L.yTrackCenter + L.rWheel + 0.02 * S;
            const capPod = makeMesh(
                `side_capacitor_pod_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.28 * S, L.hullLen * 0.44, 0.026 * S, 2, 2.3)),
                matArmorAlt
            );
            capPod.position.set(podX, podY, -0.06 * S);
            chassisPivot.add(capPod);

            const capGlow = makeMesh(
                `side_capacitor_strip_${side}`,
                makeRoundedBox(0.03 * S, 0.055 * S, L.hullLen * 0.30, 0.008 * S, 1, 2.4),
                matPrismCore,
                false
            );
            capGlow.position.set(podX + sgn * 0.095 * S, podY + 0.02 * S, -0.06 * S);
            chassisPivot.add(capGlow);

            // Brass conduit linking side capacitor to main hull
            const conduitGeo = makeTaperedTube([
                [podX - sgn * 0.04 * S, podY + 0.11 * S, -0.22 * S],
                [sgn * (L.innerHullW * 0.56), L.deckY + 0.04 * S, -0.22 * S],
                [sgn * (L.innerHullW * 0.42), L.deckY + 0.02 * S, -0.22 * S]
            ], 0.028 * S, 10, 8);
            chassisPivot.add(makeMesh(`capacitor_conduit_${side}`, conduitGeo, matBrass));
            conduitGeo.dispose();
        }
    }
    fenderGeo.dispose();
    sprocketGeo.dispose();

    // ---- 3. Elevated Prism Turret & Twin Trunnion Cradle ----
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.deckY + 0.06 * S,
        turretZ: L.turretZ,
        driverSeatTopY: L.deckY + 0.18 * S,
        frontDeckY: L.deckY + 0.06 * S,
        barrelOffsetZ: 0.16 * S,
        trunnionHeight: 0.36 * S,
        cradleHalfW: 0.36 * S,
        recoilStroke: 0.18 * S,
        maxDepressDeg: 10
    }, { frame: matTrim, trim: matSteel, armor: matArmor });

    const { turretYaw, barrelPitch, recoilPivot } = turret;

    // Turret armored bustle housing behind the trunnion cradle
    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.44 * S, 0.88 * S, 0.045 * S, 2, 2.2, 0.88));
    const turretBustle = markNamedPart(makeMesh('turret_bustle_armor', bustleGeo, matArmor));
    turretBustle.position.set(0, 0.24 * S, -0.54 * S);
    turretYaw.add(turretBustle);
    bustleGeo.dispose();

    mountSurfaceDecal('turret_hv_decal_l', turretBustle, matHazardDecal, [0.42 * S, 0.20 * S], {
        face: '+x',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: turretBustle
    });
    mountSurfaceDecal('turret_hv_decal_r', turretBustle, matHazardDecal, [0.42 * S, 0.20 * S], {
        face: '-x',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: turretBustle
    });

    // Turret rear power-pack & twin heat-sink fins
    const powerPack = makeMesh(
        'turret_power_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.30 * S, 0.28 * S, 0.03 * S, 2, 2.4)),
        matTrim
    );
    powerPack.position.set(0, 0.26 * S, -1.04 * S);
    turretYaw.add(powerPack);

    const bustleCore = makeMesh(
        'turret_capacitor_window',
        makeRoundedBox(0.56 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.5),
        matPrismCore,
        false
    );
    bustleCore.position.set(0, 0.28 * S, -1.18 * S);
    turretYaw.add(bustleCore);

    // Asymmetric turret accessories (zero TURRET_SWEEP_CLIP since they ride on turretYaw)
    const hatchBaseGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.22 * S, 0.07 * S],
        [0.18 * S, 0.09 * S],
        [0, 0.09 * S]
    ], lodSeg(14, 10));
    const commanderHatch = makeMesh('commander_turret_hatch', hatchBaseGeo, matArmorAlt);
    commanderHatch.position.set(0.24 * S, 0.45 * S, -0.50 * S);
    hatchBaseGeo.dispose();
    turretYaw.add(commanderHatch);

    // Left-side comms whip antenna (+X)
    const antBase = makeMesh('comms_antenna_base', makeRoundedBox(0.09 * S, 0.12 * S, 0.09 * S, 0.015 * S, 1, 2.4), matTrim);
    antBase.position.set(0.46 * S, 0.47 * S, -0.82 * S);
    const antWhipGeo = makeTaperedTube([
        [0.46 * S, 0.50 * S, -0.82 * S],
        [0.48 * S, 0.96 * S, -0.88 * S],
        [0.50 * S, 1.32 * S, -0.98 * S]
    ], [0.016 * S, 0.010 * S, 0.005 * S], 8, 6);
    const antWhip = makeMesh('comms_antenna_whip', antWhipGeo, matSteel);
    antWhipGeo.dispose();
    turretYaw.add(antBase, antWhip);

    // Right-side optical targeter pod (-X)
    const targeterPod = makeMesh(
        'turret_targeter_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.28 * S, 0.025 * S, 2, 2.4)),
        matArmorAlt
    );
    targeterPod.position.set(-0.36 * S, 0.52 * S, -0.44 * S);
    const targeterLens = makeMesh(
        'turret_targeter_lens',
        makeRoundedBox(0.14 * S, 0.10 * S, 0.03 * S, 0.008 * S, 1, 2.5),
        matPrismCore,
        false
    );
    targeterLens.position.set(-0.36 * S, 0.52 * S, -0.295 * S);
    turretYaw.add(targeterPod, targeterLens);

    // ---- 4. Prism Emitter Cradle, Rotating Crystal Core & Recoil Shroud ----
    const receiverW = Math.min(0.62 * S, turret.cradleInnerHalfW * 1.82);
    const receiver = markNamedPart(makeMesh(
        'prism_receiver_breech',
        bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.34 * S, 0.64 * S, 0.035 * S, 2, 2.3)),
        matArmor
    ));
    receiver.position.set(0, 0.02 * S, 0.06 * S);
    barrelPitch.add(receiver);

    // Twin hydraulic elevation pistons bridging turretYaw -> barrelPitch
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        buildTelescopingPiston(
            `elevation_piston_${side}`,
            turretYaw,
            [sgn * (turret.cradleInnerHalfW + 0.045 * S), 0.12 * S, 0.32 * S],
            barrelPitch,
            [sgn * (turret.cradleInnerHalfW + 0.045 * S), -0.06 * S, 0.44 * S],
            [0.030 * S, 0.018 * S],
            { cylinder: matTrim, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 1.8 }
        );
    }

    // Standard energy core pivot for the faceted spinning prism crystal
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitch, [0, 0.04 * S, 0.62 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z' }
    }));

    // Faceted outer refractive prism crystal + inner glowing plasma filament
    const prismOuterRaw = makeLatheProfile([
        [0, -L.prismLen * 0.5],
        [L.rPrism * 0.72, -L.prismLen * 0.34],
        [L.rPrism, -L.prismLen * 0.08],
        [L.rPrism, L.prismLen * 0.14],
        [L.rPrism * 0.58, L.prismLen * 0.40],
        [0, L.prismLen * 0.54]
    ], 6);
    prismOuterRaw.rotateX(Math.PI * 0.5);
    const prismOuterGeo = bakeConvexEdgeHighlight(makeFaceted(prismOuterRaw), 0.14);
    const prismCrystalMesh = markNamedPart(makeMesh('prism_crystal_shell', prismOuterGeo, matPrismGlass, false));
    prismOuterGeo.dispose();

    const prismInnerRaw = makeLatheProfile([
        [0, -L.prismLen * 0.40],
        [L.rPrism * 0.48, -L.prismLen * 0.14],
        [L.rPrism * 0.52, L.prismLen * 0.12],
        [0, L.prismLen * 0.42]
    ], 6);
    prismInnerRaw.rotateX(Math.PI * 0.5);
    const prismCoreMesh = makeMesh('prism_crystal_core', prismInnerRaw, matPrismCore, false);
    prismInnerRaw.dispose();
    corePivot.add(prismCrystalMesh, prismCoreMesh);

    // 3-prong brass emitter cage around crystal (mounted on recoilPivot so it slides back on fire)
    const ringGeo = new THREE.TorusGeometry(L.rPrism * 1.38, 0.026 * S, 8, lodSeg(18, 12));
    for (const [idx, zRing] of [0.36 * S, 0.64 * S, 0.96 * S].entries()) {
        const focusRing = makeMesh(`prism_focus_ring_${idx}`, ringGeo, idx === 1 ? matBrass : matSteel);
        focusRing.position.set(0, 0.04 * S, zRing);
        recoilPivot.add(focusRing);
    }
    ringGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const rRail = L.rPrism * 1.44;
        const rx = Math.cos(ang) * rRail;
        const ry = 0.04 * S + Math.sin(ang) * rRail;
        makeStrutBetween(
            `emitter_guide_rail_${i}`,
            [rx, ry, 0.24 * S],
            [rx * 0.86, 0.04 * S + Math.sin(ang) * rRail * 0.86, L.emitterLen],
            [0.026 * S, 0.018 * S],
            matSteel,
            { embed: 0.02 * S, parent: recoilPivot }
        );
    }

    // Front collimating emitter nozzle & glowing aperture lens
    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.16 * S, 0.06 * S],
        [0.14 * S, 0.20 * S],
        [0.095 * S, 0.24 * S],
        [0, 0.24 * S]
    ], lodSeg(12, 8));
    nozzleGeo.rotateX(Math.PI * 0.5);
    const nozzleMesh = markNamedPart(makeMesh('prism_emitter_nozzle', nozzleGeo, matTrim));
    nozzleMesh.position.set(0, 0.04 * S, L.emitterLen - 0.14 * S);
    nozzleGeo.dispose();

    const apertureRingGeo = new THREE.TorusGeometry(0.092 * S, 0.016 * S, 6, 12);
    const apertureRing = makeMesh('prism_aperture_glow', apertureRingGeo, matPrismCore, false);
    apertureRing.position.set(0, 0.04 * S, L.emitterLen + 0.105 * S);
    apertureRingGeo.dispose();
    recoilPivot.add(nozzleMesh, apertureRing);

    // Overcharged Tier: twin parabolic mirror fins + dorsal stabilizer crown + turret vent fins
    if (L.isOvercharged) {
        const finProfile = [
            [0.34 * S, 0.02 * S],
            [1.18 * S, 0.06 * S],
            [1.26 * S, 0.22 * S],
            [0.98 * S, 0.28 * S],
            [0.42 * S, 0.18 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finProfile, 0.036 * S, 0.008 * S, {
            axis: 'x',
            cornerRadius: 0.015 * S,
            bevelSegments: 1
        }));
        for (const [tag, rotZ] of [['top', 0], ['bot', Math.PI]]) {
            const mirrorFin = makeMesh(`overcharge_mirror_fin_${tag}`, finGeo, matArmorAlt);
            mirrorFin.position.set(0, 0.04 * S + (rotZ === 0 ? 0.19 * S : -0.19 * S), 0);
            mirrorFin.rotation.z = rotZ;
            recoilPivot.add(mirrorFin);
        }
        finGeo.dispose();

        // Dorsal mini-prism stabilizer crown on receiver
        const crownRaw = makeLatheProfile([
            [0, 0],
            [0.08 * S, 0.05 * S],
            [0.06 * S, 0.20 * S],
            [0, 0.26 * S]
        ], 6);
        const crownGeo = bakeConvexEdgeHighlight(makeFaceted(crownRaw), 0.12);
        const crownMesh = makeMesh('overcharge_stabilizer_prism', crownGeo, matPrismCore, false);
        crownMesh.position.set(0, 0.20 * S, 0.12 * S);
        crownGeo.dispose();
        barrelPitch.add(crownMesh);

        // Twin angled side heat-sink wings on turret bustle
        for (const sgn of [-1, 1]) {
            const wing = makeMesh(
                `turret_heatsink_wing_${sgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.56 * S, 0.02 * S, 2, 2.4)),
                matBrass
            );
            wing.position.set(sgn * 0.65 * S, 0.28 * S, -0.62 * S);
            wing.rotation.z = sgn * -0.22;
            turretYaw.add(wing);
        }
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0.36 * S, L.groundY + 0.36 * S, L.halfLen * 0.32], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', recoilPivot, [0, 0.04 * S, L.emitterLen + 0.12 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('pintle_mount', turretYaw, [0.24 * S, 0.54 * S, -0.50 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'prop_small']
    });

    addAutoCollider(chassisPivot, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_tank_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });
    addAutoCollider(recoilPivot, { name: 'col_prism_emitter', type: 'box', parentNode: recoilPivot, layer: 'vehicle' });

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
            wheelbase: Number((L.zTrackFront - L.zTrackRear).toFixed(4))
        }
    });
}