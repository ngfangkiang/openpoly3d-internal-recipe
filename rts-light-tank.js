// Asset: rts_light_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Tracked RTS Light Tank
// Zero-Dependency Modular Recipe — Compile via scripts/pack.mjs

export const meta = {
    id: 'rts_light_tank',
    name: 'RTS Light Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'tracked_mobility', 'cannon_recoil'],
    sceneTags: ['tank', 'military', 'rts', 'tracked', 'armored_vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_vanguard', options: ['olive_vanguard', 'desert_fox', 'arctic_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 3.60, min: 3.20, max: 4.00, step: 0.20 },
        hasSideSkirts: { type: 'boolean', group: 'structure', default: true },
        hasRearFuelDrums: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Recon',
            values: { colorway: 'olive_vanguard', accentColor: '', hullLength: 3.60, hasSideSkirts: true, hasRearFuelDrums: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Stripped',
            values: { colorway: 'desert_fox', accentColor: '', hullLength: 3.20, hasSideSkirts: false, hasRearFuelDrums: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Heavy Skirmisher',
            values: { colorway: 'olive_vanguard', accentColor: '#FF9E2C', hullLength: 4.00, hasSideSkirts: true, hasRearFuelDrums: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Recon',
            values: { colorway: 'arctic_recon', accentColor: '#00E5FF', hullLength: 3.60, hasSideSkirts: true, hasRearFuelDrums: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Raider',
            values: { colorway: 'desert_fox', accentColor: '#FF3B6B', hullLength: 3.80, hasSideSkirts: false, hasRearFuelDrums: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_heavy_battle_tank', 'rts_armored_apc', 'rts_radar_command_post', 'rts_anti_air_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, buildTrackAssembly,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCogPoints, makeStrutBetween, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_vanguard', 'desert_fox', 'arctic_recon'], 'olive_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.20, 4.00, 3.60);
    const hasSideSkirts = options.hasSideSkirts !== undefined ? Boolean(options.hasSideSkirts) : true;
    const hasRearFuelDrums = options.hasRearFuelDrums !== undefined ? Boolean(options.hasRearFuelDrums) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasSideSkirts, hasRearFuelDrums, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_vanguard: { armor: '#4E6244', dark: '#31383F', wheel: '#3F4B3B', faction: '#2F6FD6', optic: '#00E5FF' },
        desert_fox: { armor: '#C6A97B', dark: '#4A4238', wheel: '#6E5E49', faction: '#D97724', optic: '#FF9E2C' },
        arctic_recon: { armor: '#D2DCE4', dark: '#3A4450', wheel: '#566473', faction: '#2F6FD6', optic: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_vanguard;
    const factionHex = resolveHex(accentColor, pal.faction);
    const opticHex = resolveHex(accentColor, pal.optic);

    const hullL = hullLength * S;
    const halfL = hullL * 0.5;
    const rRoadWheel = 0.27 * S;
    const trackBeltThick = 0.055 * S;
    const wheelY = rRoadWheel + trackBeltThick;
    const zFrontSprocket = halfL - 0.34 * S;
    const zRearIdler = -halfL + 0.36 * S;

    const L = strictLayout({
        S,
        hullL,
        halfL,
        hullW: 1.56 * S,
        fenderOuterX: 1.24 * S,
        trackCenterX: 0.98 * S,
        trackW: 0.42 * S,
        trackBeltThick,
        rRoadWheel,
        rSprocket: 0.25 * S,
        wheelY,
        bellyY: 0.34 * S,
        deckY: 1.10 * S,
        zFrontSprocket,
        zRearIdler,
        turretZ: 0.08 * S,
        turretW: 1.34 * S,
        turretH: 0.54 * S,
        turretL: 1.48 * S,
        mantletLocalY: 0.27 * S,
        mantletLocalZ: 0.72 * S,
        rBarrel: 0.068 * S,
        barrelLen: 1.88 * S,
        recoilStroke: 0.24 * S,
        cupolaX: 0.28 * S,
        cupolaZ: -0.14 * S,
        cupolaTopY: 0.64 * S,
        driverHatchZ: halfL - 0.72 * S
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.14,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDark = makeMat('mat_tank_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.72, metalness: 0.12, microKind: 'metal'
    });
    const matFaction = makeMat('mat_tank_faction', 'cloth_accent', {
        color: factionHex, roughness: 0.44, metalness: 0.08
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#22262D', roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#49515C', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRoadWheel = makeMat('mat_tank_wheel', 'metal_hardware', {
        color: pal.wheel, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.80, aoAxis: 'radial_x'
    });
    const matWheelRubber = makeMat('mat_tank_wheel_rubber', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: '#7A8594', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matOptic = makeMat('mat_tank_optic', 'emissive_core', {
        color: opticHex, roughness: 0.10, metalness: 0.12,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.30,
        nightEmissive: opticHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.08,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalUnitMat = makeCanvasDecal('mat_tank_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = factionHex;
        ctx.fillRect(18, h * 0.22, 46, h * 0.56);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(84, h * 0.22);
        ctx.lineTo(136, h * 0.50);
        ctx.lineTo(84, h * 0.78);
        ctx.lineTo(106, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 116px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LT-04', 158, h * 0.52, w - 180);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_vanguard;
        const fx = rHex(applied.accentColor, p.faction);
        const ox = rHex(applied.accentColor, p.optic);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_dark) matByName.mat_tank_dark.color.set(p.dark);
        if (matByName.mat_tank_wheel) matByName.mat_tank_wheel.color.set(p.wheel);
        if (matByName.mat_tank_faction) matByName.mat_tank_faction.color.set(fx);
        if (matByName.mat_tank_optic) {
            matByName.mat_tank_optic.color.set(ox);
            setDayEmissive(matByName.mat_tank_optic, ox, 0.30);
            setNightEmissive(matByName.mat_tank_optic, ox, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const hullPts = [
        [-L.halfL + 0.16 * S, L.bellyY],
        [L.halfL - 0.36 * S, L.bellyY],
        [L.halfL + 0.04 * S, L.bellyY + 0.34 * S],
        [L.halfL - 0.42 * S, L.deckY],
        [-L.halfL + 0.06 * S, L.deckY],
        [-L.halfL - 0.04 * S, L.deckY - 0.24 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullPts, L.hullW, 0.036 * S, {
        axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const glacisPlate = makeMesh(
        'front_glacis_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.78, 0.06 * S, 0.58 * S, 0.014 * S, 2, 2.4)),
        matDark
    );
    glacisPlate.position.set(0, L.deckY - 0.16 * S, L.halfL - 0.20 * S);
    glacisPlate.rotation.x = 0.62;
    chassisPivot.add(glacisPlate);

    const driverHood = makeMesh(
        'driver_viewport_housing',
        makeRecessedPanel(0.46 * S, 0.18 * S, 0.28 * S, 0.032 * S, 0.06 * S, 0.012 * S),
        matArmor
    );
    driverHood.position.set(0, L.deckY + 0.06 * S, L.driverHatchZ + 0.12 * S);
    const driverLens = makeMesh(
        'driver_periscope_lens',
        makeRoundedBox(0.32 * S, 0.065 * S, 0.03 * S, 0.008 * S, 1, 2.6),
        matOptic,
        false
    );
    driverLens.position.set(0, L.deckY + 0.06 * S, L.driverHatchZ + 0.24 * S);
    chassisPivot.add(driverHood, driverLens);

    const factionStripe = makeMesh(
        'front_faction_band',
        makeRoundedBox(L.hullW * 0.82, 0.025 * S, 0.14 * S, 0.006 * S, 1, 2.6),
        matFaction
    );
    factionStripe.position.set(0, L.deckY + 0.008 * S, L.halfL - 0.52 * S);
    chassisPivot.add(factionStripe);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const fender = makeMesh(
            `track_fender_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + 0.14 * S, 0.08 * S, L.hullL + 0.06 * S, 0.018 * S, 2, 2.4)),
            matArmor
        );
        fender.position.set(sgn * L.trackCenterX, L.wheelY + L.rRoadWheel + 0.13 * S, 0.02 * S);
        chassisPivot.add(fender);

        const frontFlap = makeMesh(
            `mudflap_front_${tag}`,
            makeRoundedBox(L.trackW + 0.08 * S, 0.24 * S, 0.045 * S, 0.01 * S, 1, 2.6),
            matDark
        );
        frontFlap.position.set(sgn * L.trackCenterX, L.wheelY + L.rRoadWheel + 0.01 * S, L.halfL + 0.08 * S);
        frontFlap.rotation.x = -0.34;
        const rearFlap = makeMesh(
            `mudflap_rear_${tag}`,
            makeRoundedBox(L.trackW + 0.08 * S, 0.24 * S, 0.045 * S, 0.01 * S, 1, 2.6),
            matDark
        );
        rearFlap.position.set(sgn * L.trackCenterX, L.wheelY + L.rRoadWheel + 0.01 * S, -L.halfL - 0.03 * S);
        rearFlap.rotation.x = 0.26;
        chassisPivot.add(frontFlap, rearFlap);

        const hlGuard = makeMesh(
            `headlight_guard_${tag}`,
            makeRecessedPanel(0.22 * S, 0.16 * S, 0.16 * S, 0.022 * S, 0.045 * S, 0.008 * S),
            matDark
        );
        hlGuard.position.set(sgn * (L.trackCenterX - 0.04 * S), L.wheelY + L.rRoadWheel + 0.24 * S, L.halfL - 0.16 * S);
        const hlLens = makeMesh(
            `headlight_lens_${tag}`,
            makeRoundedBox(0.14 * S, 0.085 * S, 0.03 * S, 0.008 * S, 1, 2.6),
            matOptic,
            false
        );
        hlLens.position.set(sgn * (L.trackCenterX - 0.04 * S), L.wheelY + L.rRoadWheel + 0.24 * S, L.halfL - 0.08 * S);
        chassisPivot.add(hlGuard, hlLens);

        const tlBezel = makeMesh(
            `taillight_bezel_${tag}`,
            makeRecessedPanel(0.20 * S, 0.12 * S, 0.08 * S, 0.02 * S, 0.03 * S, 0.006 * S),
            matDark
        );
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.hullW * 0.36), L.deckY - 0.14 * S, -L.halfL - 0.01 * S);
        const tlLens = makeMesh(
            `taillight_lens_${tag}`,
            makeRoundedBox(0.13 * S, 0.06 * S, 0.024 * S, 0.006 * S, 1, 2.6),
            matTailLight,
            false
        );
        tlLens.position.set(sgn * (L.hullW * 0.36), L.deckY - 0.14 * S, -L.halfL - 0.04 * S);
        chassisPivot.add(tlBezel, tlLens);

        const towHook = makeMesh(
            `tow_shackle_${tag}`,
            makeRoundedBox(0.09 * S, 0.11 * S, 0.16 * S, 0.018 * S, 1, 2.4),
            matSteel
        );
        towHook.position.set(sgn * 0.44 * S, L.bellyY + 0.20 * S, L.halfL - 0.02 * S);
        chassisPivot.add(towHook);

        const louver = makeMesh(
            `engine_louver_${tag}`,
            makeRecessedPanel(0.54 * S, 0.065 * S, 0.78 * S, 0.035 * S, 0.032 * S, 0.01 * S, { upAxis: '+y' }),
            matDark
        );
        louver.position.set(sgn * 0.38 * S, L.deckY + 0.02 * S, -L.halfL + 0.62 * S);
        chassisPivot.add(louver);

        const muffler = makeMesh(
            `exhaust_muffler_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.56 * S, 0.036 * S, 2, 2.2)),
            matDark
        );
        muffler.position.set(sgn * (L.hullW * 0.5 + 0.05 * S), L.deckY - 0.08 * S, -L.halfL + 0.58 * S);
        const exhaustPipeGeo = makeTaperedTube([
            [sgn * (L.hullW * 0.5 + 0.05 * S), L.deckY - 0.08 * S, -L.halfL + 0.34 * S],
            [sgn * (L.hullW * 0.5 + 0.06 * S), L.deckY - 0.06 * S, -L.halfL + 0.06 * S],
            [sgn * (L.hullW * 0.5 + 0.10 * S), L.deckY - 0.12 * S, -L.halfL - 0.06 * S]
        ], [0.044 * S, 0.042 * S, 0.038 * S], 8, 8);
        chassisPivot.add(muffler, makeMesh(`exhaust_pipe_${tag}`, exhaustPipeGeo, matSteel));
        exhaustPipeGeo.dispose();

        if (hasSideSkirts) {
            const skirtCount = 3;
            const skirtSpan = L.hullL * 0.80;
            const plateL = (skirtSpan / skirtCount) - 0.04 * S;
            for (let i = 0; i < skirtCount; i++) {
                const zPlate = -skirtSpan * 0.5 + (i + 0.5) * (skirtSpan / skirtCount) + 0.04 * S;
                const skirt = makeMesh(
                    `side_skirt_${tag}_${i + 1}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.36 * S, plateL, 0.016 * S, 2, 2.4)),
                    i === 1 ? matFaction : matArmor
                );
                skirt.position.set(sgn * (L.fenderOuterX - 0.01 * S), L.wheelY + 0.22 * S, zPlate);
                chassisPivot.add(skirt);
            }
        }
    }

    if (hasRearFuelDrums) {
        const drumGeo = makeLatheProfile([
            [0, -0.34 * S], [0.15 * S, -0.34 * S], [0.17 * S, -0.30 * S],
            [0.17 * S, 0.30 * S], [0.15 * S, 0.34 * S], [0, 0.34 * S]
        ], 12);
        drumGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const drum = makeMesh(`rear_fuel_drum_${tag}`, drumGeo, matDark);
            drum.position.set(sgn * 0.42 * S, L.deckY - 0.22 * S, -L.halfL - 0.20 * S);
            chassisPivot.add(drum);
            makeStrutBetween(
                `fuel_drum_mount_${tag}`,
                [sgn * 0.42 * S, L.deckY - 0.22 * S, -L.halfL + 0.04 * S],
                [sgn * 0.42 * S, L.deckY - 0.22 * S, -L.halfL - 0.20 * S],
                0.036 * S, matSteel, { parent: chassisPivot }
            );
        }
        drumGeo.dispose();
    }

    const sprocketPts = makeCogPoints(10, L.rSprocket, L.rSprocket * 0.78, 0.48);
    const sprocketGeo = makeBeveledExtrude(sprocketPts, L.trackW * 0.78, 0.016 * S, { axis: 'x', bevelSegments: 1 });
    const hubCapGeo = makeBeveledExtrude(makeCogPoints(6, L.rSprocket * 0.44, L.rSprocket * 0.38, 0.5), L.trackW * 0.90, 0.012 * S, { axis: 'x', bevelSegments: 1 });
    const roadWheelPts = makeCogPoints(12, L.rRoadWheel * 0.92, L.rRoadWheel * 0.89, 0.5);
    const roadWheelRimGeo = makeBeveledExtrude(roadWheelPts, L.trackW * 0.72, 0.018 * S, { axis: 'x', bevelSegments: 1 });
    const roadWheelTireGeo = makeBeveledExtrude(makeCogPoints(14, L.rRoadWheel, L.rRoadWheel * 0.96, 0.5), L.trackW * 0.64, 0.014 * S, { axis: 'x', bevelSegments: 1 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackGrp = buildTrackAssembly(
            `track_${side}`, chassisPivot, L.zFrontSprocket, L.zRearIdler,
            L.wheelY, L.rRoadWheel, L.trackW, L.trackBeltThick, 12, matTrackBelt, matTrackPad
        );
        trackGrp.position.x = sgn * L.trackCenterX;

        const wFrontPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [sgn * L.trackCenterX, L.wheelY, L.zFrontSprocket], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wFrontPivot.add(makeMesh(`drive_sprocket_f${side}`, sprocketGeo, matRoadWheel));
        wFrontPivot.add(makeMesh(`sprocket_hub_f${side}`, hubCapGeo, matSteel));
        makeStrutBetween(
            `sprocket_axle_f${side}`,
            [sgn * (L.hullW * 0.44), L.wheelY, L.zFrontSprocket],
            [sgn * L.trackCenterX, L.wheelY, L.zFrontSprocket],
            0.055 * S, matDark, { parent: chassisPivot }
        );

        const wRearPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackCenterX, L.wheelY, L.zRearIdler], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wRearPivot.add(makeMesh(`idler_wheel_r${side}`, roadWheelTireGeo, matWheelRubber));
        wRearPivot.add(makeMesh(`idler_rim_r${side}`, roadWheelRimGeo, matRoadWheel));
        wRearPivot.add(makeMesh(`idler_hub_r${side}`, hubCapGeo, matSteel));
        makeStrutBetween(
            `idler_axle_r${side}`,
            [sgn * (L.hullW * 0.44), L.wheelY, L.zRearIdler],
            [sgn * L.trackCenterX, L.wheelY, L.zRearIdler],
            0.055 * S, matDark, { parent: chassisPivot }
        );

        const roadCount = 4;
        for (let i = 0; i < roadCount; i++) {
            const frac = (i + 1) / (roadCount + 1);
            const zW = L.zRearIdler + frac * (L.zFrontSprocket - L.zRearIdler);
            const rwTire = makeMesh(`road_wheel_tire_${side}_${i + 1}`, roadWheelTireGeo, matWheelRubber);
            const rwRim = makeMesh(`road_wheel_rim_${side}_${i + 1}`, roadWheelRimGeo, matRoadWheel);
            const rwHub = makeMesh(`road_wheel_hub_${side}_${i + 1}`, hubCapGeo, matSteel);
            rwTire.position.set(sgn * L.trackCenterX, L.wheelY, zW);
            rwRim.position.set(sgn * L.trackCenterX, L.wheelY, zW);
            rwHub.position.set(sgn * L.trackCenterX, L.wheelY, zW);
            chassisPivot.add(rwTire, rwRim, rwHub);
            makeStrutBetween(
                `torsion_arm_${side}_${i + 1}`,
                [sgn * (L.hullW * 0.44), L.wheelY + 0.06 * S, zW - 0.08 * S],
                [sgn * (L.trackCenterX - 0.06 * S), L.wheelY, zW],
                0.042 * S, matDark, { parent: chassisPivot }
            );
        }
    }
    sprocketGeo.dispose();
    hubCapGeo.dispose();
    roadWheelRimGeo.dispose();
    roadWheelTireGeo.dispose();

    const turretRingGeo = makeLatheProfile([
        [0, -0.02 * S], [0.56 * S, -0.02 * S], [0.58 * S, 0.05 * S], [0.54 * S, 0.08 * S], [0, 0.08 * S]
    ], 18);
    const turretRing = makeMesh('turret_slew_ring', turretRingGeo, matDark);
    turretRing.position.set(0, L.deckY - 0.01 * S, L.turretZ);
    chassisPivot.add(turretRing);
    turretRingGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.deckY + 0.05 * S, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretL, 0.085 * S, {
        segments: 2, smoothness: 2.3, taper: 0.80, taperAnchor: 'bottom'
    }));
    const turretBody = markNamedPart(makeMesh('turret_armored_shell', turretBodyGeo, matArmor));
    turretBody.position.set(0, L.turretH * 0.5, 0);
    turretPivot.add(turretBody);
    turretBodyGeo.dispose();

    const bustleMesh = makeMesh(
        'turret_rear_bustle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.84, L.turretH * 0.72, 0.44 * S, 0.045 * S, 2, 2.4)),
        matDark
    );
    bustleMesh.position.set(0, L.turretH * 0.56, -L.turretL * 0.5 - 0.14 * S);
    turretPivot.add(bustleMesh);

    const turretBand = makeMesh(
        'turret_faction_band',
        makeRoundedBox(L.turretW * 0.96, 0.085 * S, 0.34 * S, 0.014 * S, 1, 2.5),
        matFaction
    );
    turretBand.position.set(0, L.turretH * 0.66, -0.18 * S);
    turretPivot.add(turretBand);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        mountSurfaceDecal(`turret_unit_decal_${tag}`, turretBody, decalUnitMat, [0.56 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S]
        });
    }

    const mantletHousing = makeMesh(
        'gun_mantlet_housing',
        makeRecessedPanel(0.56 * S, 0.34 * S, 0.24 * S, 0.045 * S, 0.06 * S, 0.016 * S),
        matDark
    );
    mantletHousing.position.set(0, L.mantletLocalY, L.mantletLocalZ - 0.04 * S);
    turretPivot.add(mantletHousing);

    const cupolaGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.25 * S, 0.11 * S], [0.22 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    const cupolaMesh = makeMesh('commander_cupola', cupolaGeo, matArmor);
    cupolaMesh.position.set(L.cupolaX, L.turretH - 0.02 * S, L.cupolaZ);
    turretPivot.add(cupolaMesh);
    cupolaGeo.dispose();

    for (const angDeg of [-60, 0, 60]) {
        const rad = THREE.MathUtils.degToRad(angDeg);
        const vp = makeMesh(`cupola_vision_${angDeg}`, makeRoundedBox(0.07 * S, 0.042 * S, 0.03 * S, 0.006 * S, 1, 2.6), matOptic, false);
        vp.position.set(L.cupolaX + Math.sin(rad) * 0.24 * S, L.turretH + 0.06 * S, L.cupolaZ + Math.cos(rad) * 0.24 * S);
        vp.rotation.y = rad;
        turretPivot.add(vp);
    }

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [L.cupolaX, L.cupolaTopY, L.cupolaZ - 0.20 * S], {
        role: 'commander_hatch', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-0.12, 0, 0] });
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [0.21 * S, 0], [0.22 * S, 0.036 * S], [0.19 * S, 0.052 * S], [0, 0.052 * S]
    ], 14);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matDark);
    hatchLid.position.set(0, 0, 0.20 * S);
    hatchOffset.add(hatchLid);
    hatchLidGeo.dispose();

    const thermalBox = makeMesh(
        'gunner_thermal_sight',
        makeRecessedPanel(0.22 * S, 0.20 * S, 0.24 * S, 0.028 * S, 0.045 * S, 0.01 * S),
        matDark
    );
    thermalBox.position.set(-0.32 * S, L.turretH + 0.07 * S, 0.28 * S);
    const thermalLens = makeMesh(
        'gunner_thermal_lens',
        makeRoundedBox(0.14 * S, 0.11 * S, 0.028 * S, 0.008 * S, 1, 2.6),
        matOptic,
        false
    );
    thermalLens.position.set(-0.32 * S, L.turretH + 0.07 * S, 0.39 * S);
    turretPivot.add(thermalBox, thermalLens);

    const smokeTubeGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.036 * S, 0.16 * S], [0.026 * S, 0.16 * S], [0, 0.13 * S]
    ], 8);
    smokeTubeGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const tube = makeMesh(`smoke_discharger_${i + 1}`, smokeTubeGeo, matSteel);
        tube.position.set(-L.turretW * 0.48 - 0.02 * S, L.turretH * 0.62 + i * 0.025 * S, 0.36 * S - i * 0.06 * S);
        tube.rotation.set(-0.42, -0.35 - i * 0.16, 0);
        turretPivot.add(tube);
    }
    smokeTubeGeo.dispose();

    const antennaGeo = makeTaperedTube([
        [0.44 * S, L.turretH - 0.02 * S, -L.turretL * 0.5 - 0.14 * S],
        [0.46 * S, L.turretH + 0.56 * S, -L.turretL * 0.5 - 0.22 * S],
        [0.50 * S, L.turretH + 1.12 * S, -L.turretL * 0.5 - 0.36 * S]
    ], [0.022 * S, 0.012 * S, 0.006 * S], 10, 6);
    const antennaBase = makeMesh('antenna_mount_base', makeRoundedBox(0.09 * S, 0.10 * S, 0.09 * S, 0.016 * S, 1, 2.4), matDark);
    antennaBase.position.set(0.44 * S, L.turretH + 0.02 * S, -L.turretL * 0.5 - 0.14 * S);
    const antennaTip = makeMesh('antenna_beacon_tip', makeRoundedBox(0.04 * S, 0.04 * S, 0.04 * S, 0.014 * S, 1, 2.2), matOptic, false);
    antennaTip.position.set(0.50 * S, L.turretH + 1.12 * S, -L.turretL * 0.5 - 0.36 * S);
    turretPivot.add(antennaBase, makeMesh('whip_antenna', antennaGeo, matSteel), antennaTip);
    antennaGeo.dispose();

    const ammoBox = makeMesh(
        'turret_stowage_crate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.44 * S, 0.018 * S, 1, 2.4)),
        matBrass
    );
    ammoBox.position.set(-L.turretW * 0.5 - 0.06 * S, L.turretH * 0.54, -0.26 * S);
    turretPivot.add(ammoBox);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.mantletLocalY, L.mantletLocalZ], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-28, 8] }
    }));

    const mantletShield = makeMesh(
        'mantlet_armored_rotor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.24 * S, 0.22 * S, 0.036 * S, 2, 2.3)),
        matArmor
    );
    mantletShield.position.set(0, 0, 0.06 * S);
    const coaxGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.32 * S], [0, 0.32 * S]], 8);
    coaxGeo.rotateX(Math.PI * 0.5);
    const coaxMg = makeMesh('coaxial_mg_barrel', coaxGeo, matSteel);
    coaxMg.position.set(0.14 * S, 0.02 * S, 0.10 * S);
    barrelPitchPivot.add(mantletShield, coaxMg);
    coaxGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, 0.04 * S],
        [L.rBarrel * 1.45, 0.04 * S],
        [L.rBarrel * 1.38, 0.36 * S],
        [L.rBarrel * 1.06, 0.42 * S],
        [L.rBarrel * 1.02, 0.86 * S],
        [L.rBarrel * 1.48, 0.92 * S],
        [L.rBarrel * 1.48, 1.24 * S],
        [L.rBarrel * 0.94, 1.30 * S],
        [L.rBarrel * 0.88, L.barrelLen - 0.24 * S],
        [0, L.barrelLen - 0.24 * S]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const mainBarrel = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matArmor));
    barrelGeo.dispose();

    const muzzleBrake = makeMesh(
        'cannon_muzzle_brake',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 2.9, L.rBarrel * 2.4, 0.28 * S, 0.02 * S, 2, 2.4)),
        matDark
    );
    muzzleBrake.position.set(0, 0, L.barrelLen - 0.14 * S);
    const boreRingGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.95, 0], [L.rBarrel * 0.95, 0.04 * S], [L.rBarrel * 0.58, 0.04 * S], [0, 0.02 * S]
    ], 12);
    boreRingGeo.rotateX(Math.PI * 0.5);
    const boreRing = makeMesh('cannon_muzzle_collar', boreRingGeo, matSteel);
    boreRing.position.set(0, 0, L.barrelLen - 0.02 * S);
    boreRingGeo.dispose();
    recoilPivot.add(mainBarrel, muzzleBrake, boreRing);

    addSocket('driver_seat', chassisPivot, [0, L.deckY - 0.14 * S, L.driverHatchZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [-0.26 * S, L.turretH + 0.04 * S, -0.06 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretPivot, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rRoadWheel.toFixed(4)),
            wheelbase: Number((L.zFrontSprocket - L.zRearIdler).toFixed(4))
        }
    });
}