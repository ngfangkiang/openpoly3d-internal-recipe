// Asset: iron_vanguard_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (Tracked MBT + Articulated Turret)
// Features: Sloped composite hull, dual buildTrackAssembly, 360° turret, pitching/recoiling 120mm cannon, openable hatch, ERA kit

export const meta = {
    id: 'iron_vanguard_tank',
    name: 'Iron Vanguard Battle Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'articulated_turret', 'tracked_chassis', 'openable_hatch'],
    sceneTags: ['tank', 'military', 'armored', 'tracked', 'heavy_tactical_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_wolf'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.3, min: 3.8, max: 4.8, step: 0.2 },
        hasReactiveArmor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Vanguard',
            values: { colorway: 'olive_drab', accentColor: '', chassisLength: 4.3, hasReactiveArmor: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout Hull',
            values: { colorway: 'desert_sand', accentColor: '', chassisLength: 3.8, hasReactiveArmor: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Siege Open',
            values: { colorway: 'olive_drab', accentColor: '', chassisLength: 4.8, hasReactiveArmor: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Arctic Night Ops',
            values: { colorway: 'arctic_wolf', accentColor: '#00E5FF', chassisLength: 4.4, hasReactiveArmor: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Stripped',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', chassisLength: 4.2, hasReactiveArmor: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_apc_carrier', 'military_radar_truck', 'field_command_bunker', 'heavy_artillery_howitzer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCogPoints, makeTaperedTube, makeStrutBetween, buildTrackAssembly,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_wolf'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.8, 4.8, 4.3);
    const hasReactiveArmor = options.hasReactiveArmor !== undefined ? Boolean(options.hasReactiveArmor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasReactiveArmor, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4F5D46', armorDark: '#364030', trim: '#2A2F33', cloth: '#6E634C', brass: '#C89B46', optic: '#FF9E2C' },
        desert_sand: { armor: '#C8B088', armorDark: '#9A835E', trim: '#3B352E', cloth: '#7A6347', brass: '#D4A24C', optic: '#FF9E2C' },
        arctic_wolf: { armor: '#CBD6DF', armorDark: '#7C8B98', trim: '#29313A', cloth: '#54616E', brass: '#B8C4D0', optic: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const opticHex = resolveHex(accentColor, pal.optic);

    const L = strictLayout({
        S,
        hullL: chassisLength * S,
        hullHalfL: chassisLength * 0.5 * S,
        hullW: 1.72 * S,
        hullHalfW: 0.86 * S,
        groundY: 0.28 * S,
        hullDeckY: 1.14 * S,
        engineDeckY: 1.22 * S,
        trackX: 1.12 * S,
        trackW: 0.52 * S,
        beltThick: 0.055 * S,
        rRoadWheel: 0.30 * S,
        rSprocket: 0.29 * S,
        trackCenterY: 0.355 * S,
        zTrackFront: chassisLength * 0.41 * S,
        zTrackRear: -chassisLength * 0.41 * S,
        turretZ: 0.12 * S,
        turretBaseY: 1.14 * S,
        turretH: 0.64 * S,
        turretW: 1.88 * S,
        turretL: 2.18 * S,
        mantletY: 0.34 * S,
        mantletZ: 0.96 * S,
        barrelLen: 2.68 * S,
        recoilStroke: 0.26 * S,
        hasReactiveArmor
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.58, metalness: 0.14,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmorDark = makeMat('mat_tank_armor_dark', 'secondary_trim', {
        color: pal.armorDark, roughness: 0.68, metalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.12, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: '#6E7782', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_tank_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#22262B', roughness: 0.90, metalness: 0.04, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#343A40', roughness: 0.64, metalness: 0.42
    });
    const matRoadTire = makeMat('mat_tank_road_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_tank_wheel_hub', 'metal_hardware', {
        color: pal.armorDark, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matCloth = makeMat('mat_tank_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matOpticGlass = makeMat('mat_tank_optic_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.24,
        transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: opticHex, roughness: 0.12, metalness: 0.06,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.28,
        nightEmissive: opticHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDecalInsignia = makeCanvasDecal('mat_tank_insignia_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.fillStyle = '#FFF6E5';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.74);
        ctx.lineTo(w * 0.30, h * 0.26);
        ctx.lineTo(w * 0.46, h * 0.74);
        ctx.stroke();
        ctx.fillRect(w * 0.52, h * 0.28, w * 0.34, 14);
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.69, h * 0.62, w * 0.34);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08, transparent: true });

    const matDecalHazard = makeCanvasDecal('mat_tank_deck_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 246, 229, 0.92)';
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.92)';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VANGUARD-07', w * 0.5, h * 0.52, w - 96);
    }, { width: 512, height: 192, roughness: 0.65, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const ox = rHex(applied.accentColor, p.optic);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_dark) matByName.mat_tank_armor_dark.color.set(p.armorDark);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_cloth) matByName.mat_tank_cloth.color.set(p.cloth);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_tank_wheel_hub) matByName.mat_tank_wheel_hub.color.set(p.armorDark);
        if (matByName.mat_tank_headlight) {
            matByName.mat_tank_headlight.color.set(ox);
            setDayEmissive(matByName.mat_tank_headlight, ox, 0.28);
            setNightEmissive(matByName.mat_tank_headlight, ox, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Sloped Armored Hull (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u -> +Z)
    const hullProfile2D = [
        [-L.hullHalfL + 0.22 * S, L.groundY],
        [L.hullHalfL - 0.52 * S, L.groundY],
        [L.hullHalfL, L.groundY + 0.42 * S],
        [L.hullHalfL - 0.88 * S, L.hullDeckY],
        [-L.hullHalfL + 1.18 * S, L.hullDeckY],
        [-L.hullHalfL + 0.96 * S, L.engineDeckY],
        [-L.hullHalfL + 0.08 * S, L.engineDeckY - 0.04 * S],
        [-L.hullHalfL, L.groundY + 0.46 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile2D, L.hullW, 0.032 * S, {
        axis: 'x', cornerRadius: 0.04 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Front Glacis Composite Applique Plate & Driver Armored Periscope Hood
    const glacisPlate = makeMesh(
        'glacis_armor_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.78, 0.085 * S, 0.62 * S, 0.018 * S, 2, 2.4)),
        matArmorDark
    );
    glacisPlate.position.set(0, L.hullDeckY - 0.22 * S, L.hullHalfL - 0.46 * S);
    glacisPlate.rotation.x = 0.44;
    chassisPivot.add(glacisPlate);

    const driverHood = makeMesh(
        'driver_viewport_hood',
        makeRecessedPanel(0.42 * S, 0.16 * S, 0.28 * S, 0.035 * S, 0.05 * S, 0.012 * S),
        matArmorDark
    );
    driverHood.position.set(0, L.hullDeckY + 0.055 * S, L.hullHalfL - 0.96 * S);
    const driverGlass = makeMesh(
        'driver_periscope_glass',
        makeRoundedBox(0.30 * S, 0.065 * S, 0.03 * S, 0.008 * S, 1, 2.6),
        matOpticGlass,
        false
    );
    driverGlass.position.set(0, L.hullDeckY + 0.06 * S, L.hullHalfL - 0.84 * S);
    chassisPivot.add(driverHood, driverGlass);

    // Side Track Fenders / Sponsons + Headlights + Taillights + Tow Hooks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fender = makeMesh(
            `track_fender_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + 0.14 * S, 0.11 * S, L.hullL * 0.94, 0.022 * S, 2, 2.4)),
            matArmor
        );
        fender.position.set(sgn * L.trackX, L.hullDeckY - 0.26 * S, 0);
        chassisPivot.add(fender);

        const mudguardF = makeMesh(
            `front_mudguard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + 0.10 * S, 0.22 * S, 0.08 * S, 0.016 * S, 2, 2.4)),
            matArmorDark
        );
        mudguardF.position.set(sgn * L.trackX, L.hullDeckY - 0.36 * S, L.hullHalfL * 0.94 + 0.04 * S);
        mudguardF.rotation.x = -0.32;
        chassisPivot.add(mudguardF);

        const hlHousing = makeMesh(
            `headlight_guard_${tag}`,
            makeRecessedPanel(0.24 * S, 0.16 * S, 0.14 * S, 0.024 * S, 0.042 * S, 0.01 * S),
            matTrim
        );
        hlHousing.position.set(sgn * (L.hullHalfW + 0.18 * S), L.hullDeckY - 0.12 * S, L.hullHalfL * 0.82);
        const hlLens = makeMesh(
            `headlight_lens_${tag}`,
            makeRoundedBox(0.16 * S, 0.095 * S, 0.03 * S, 0.008 * S, 1, 2.6),
            matHeadlight,
            false
        );
        hlLens.position.set(sgn * (L.hullHalfW + 0.18 * S), L.hullDeckY - 0.12 * S, L.hullHalfL * 0.82 + 0.055 * S);
        chassisPivot.add(hlHousing, hlLens);

        const tlHousing = makeMesh(
            `taillight_guard_${tag}`,
            makeRecessedPanel(0.22 * S, 0.13 * S, 0.09 * S, 0.02 * S, 0.032 * S, 0.008 * S),
            matTrim
        );
        tlHousing.rotation.y = Math.PI;
        tlHousing.position.set(sgn * (L.hullHalfW + 0.18 * S), L.hullDeckY - 0.15 * S, -L.hullHalfL * 0.92);
        const tlLens = makeMesh(
            `taillight_lens_${tag}`,
            makeRoundedBox(0.15 * S, 0.075 * S, 0.026 * S, 0.008 * S, 1, 2.6),
            matTaillight,
            false
        );
        tlLens.position.set(sgn * (L.hullHalfW + 0.18 * S), L.hullDeckY - 0.15 * S, -L.hullHalfL * 0.92 - 0.042 * S);
        chassisPivot.add(tlHousing, tlLens);

        const towHook = makeMesh(
            `front_tow_shackle_${tag}`,
            makeRoundedBox(0.10 * S, 0.16 * S, 0.22 * S, 0.022 * S, 2, 2.4),
            matDarkIron
        );
        towHook.position.set(sgn * 0.56 * S, L.groundY + 0.30 * S, L.hullHalfL - 0.06 * S);
        chassisPivot.add(towHook);
    }

    // Rear Engine Deck Louver Grille & Twin Armored Exhaust Mufflers (Back-3/4 & Top-Down Detail)
    const engineGrille = makeMesh(
        'rear_engine_grille',
        makeRecessedPanel(1.26 * S, 0.10 * S, 0.78 * S, 0.055 * S, 0.05 * S, 0.012 * S, { upAxis: '+y' }),
        matTrim
    );
    engineGrille.position.set(0, L.engineDeckY + 0.025 * S, -L.hullHalfL + 0.56 * S);
    chassisPivot.add(engineGrille);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(
            `engine_louver_${i + 1}`,
            makeRoundedBox(1.12 * S, 0.032 * S, 0.08 * S, 0.006 * S, 1, 2.5),
            matDarkIron
        );
        louver.position.set(0, L.engineDeckY + 0.035 * S, -L.hullHalfL + 0.30 * S + i * 0.17 * S);
        louver.rotation.x = 0.25;
        chassisPivot.add(louver);
    }

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.04 * S],
        [0.105 * S, 0.42 * S], [0.075 * S, 0.46 * S], [0, 0.46 * S]
    ], 12);
    exhaustGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const muffler = makeMesh(`rear_exhaust_muffler_${tag}`, exhaustGeo, matDarkIron);
        muffler.position.set(sgn * 0.24 * S, L.engineDeckY - 0.18 * S, -L.hullHalfL - 0.03 * S);
        chassisPivot.add(muffler);
    }
    exhaustGeo.dispose();

    // 2. Dual Track Assemblies, Drive Sprockets, Front Idlers & Road Wheels
    const sprocketGeo = makeBeveledExtrude(makeCogPoints(12, L.rSprocket, L.rSprocket * 0.80, 0.44), L.trackW * 0.74, 0.014 * S, {
        axis: 'x', bevelSegments: 1
    });
    const idlerGeo = makeLatheProfile([
        [0, -L.trackW * 0.38], [L.rSprocket * 0.90, -L.trackW * 0.38],
        [L.rSprocket * 0.94, -L.trackW * 0.22], [L.rSprocket * 0.78, 0],
        [L.rSprocket * 0.94, L.trackW * 0.22], [L.rSprocket * 0.90, L.trackW * 0.38],
        [0, L.trackW * 0.38]
    ], 16);
    idlerGeo.rotateZ(-Math.PI * 0.5);

    const roadWheelTireGeo = makeLatheProfile([
        [0, -L.trackW * 0.36], [L.rRoadWheel * 0.94, -L.trackW * 0.36],
        [L.rRoadWheel, -L.trackW * 0.24], [L.rRoadWheel, L.trackW * 0.24],
        [L.rRoadWheel * 0.94, L.trackW * 0.36], [0, L.trackW * 0.36]
    ], 16);
    roadWheelTireGeo.rotateZ(-Math.PI * 0.5);

    const roadWheelHubGeo = makeLatheProfile([
        [0, -L.trackW * 0.42], [L.rRoadWheel * 0.62, -L.trackW * 0.42],
        [L.rRoadWheel * 0.66, -L.trackW * 0.30], [L.rRoadWheel * 0.66, L.trackW * 0.30],
        [L.rRoadWheel * 0.62, L.trackW * 0.42], [0, L.trackW * 0.42]
    ], 14);
    roadWheelHubGeo.rotateZ(-Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackGrp = buildTrackAssembly(
            `track_${side}`, chassisPivot,
            L.zTrackFront, L.zTrackRear, L.trackCenterY, L.rRoadWheel,
            L.trackW, L.beltThick, 12, matTrackBelt, matTrackPad
        );
        trackGrp.position.x = sgn * L.trackX;

        // Front Idler (wheel_fl_pivot / wheel_fr_pivot)
        const flPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [sgn * L.trackX, L.trackCenterY + 0.04 * S, L.zTrackFront], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        flPivot.add(makeMesh(`idler_wheel_f${side}`, idlerGeo, matWheelHub));
        makeStrutBetween(`idler_axle_f${side}`, [sgn * (L.hullHalfW - 0.04 * S), L.trackCenterY + 0.04 * S, L.zTrackFront], [sgn * L.trackX, L.trackCenterY + 0.04 * S, L.zTrackFront], 0.065 * S, matDarkIron, { parent: chassisPivot });

        // Rear Drive Sprocket (wheel_rl_pivot / wheel_rr_pivot)
        const rlPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackX, L.trackCenterY + 0.04 * S, L.zTrackRear], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        rlPivot.add(makeMesh(`drive_sprocket_r${side}`, sprocketGeo, matSteel));
        makeStrutBetween(`sprocket_axle_r${side}`, [sgn * (L.hullHalfW - 0.04 * S), L.trackCenterY + 0.04 * S, L.zTrackRear], [sgn * L.trackX, L.trackCenterY + 0.04 * S, L.zTrackRear], 0.075 * S, matDarkIron, { parent: chassisPivot });

        // 4 Intermediate Road Wheels with Torsion-Bar Axles
        const spanZ = (L.zTrackFront - L.zTrackRear) * 0.74;
        for (let i = 0; i < 4; i++) {
            const zW = -spanZ * 0.5 + (spanZ / 3) * i;
            const rwTire = makeMesh(`road_wheel_tire_${side}${i + 1}`, roadWheelTireGeo, matRoadTire);
            rwTire.position.set(sgn * L.trackX, L.trackCenterY, zW);
            const rwHub = makeMesh(`road_wheel_hub_${side}${i + 1}`, roadWheelHubGeo, matWheelHub);
            rwHub.position.set(sgn * L.trackX, L.trackCenterY, zW);
            chassisPivot.add(rwTire, rwHub);
            makeStrutBetween(
                `torsion_arm_${side}${i + 1}`,
                [sgn * (L.hullHalfW - 0.04 * S), L.trackCenterY + 0.06 * S, zW],
                [sgn * L.trackX, L.trackCenterY, zW],
                0.052 * S, matDarkIron, { parent: chassisPivot }
            );
        }
    }
    sprocketGeo.dispose();
    idlerGeo.dispose();
    roadWheelTireGeo.dispose();
    roadWheelHubGeo.dispose();

    // Optional Reactive Armor Side Skirts & External Rear Fuel Drums (Structure Knob)
    if (L.hasReactiveArmor) {
        const eraSkirtLen = L.hullL * 0.78;
        const eraTileCount = 5;
        const tileL = (eraSkirtLen - 0.08 * S) / eraTileCount;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const skirtX = sgn * (L.trackX + L.trackW * 0.5 + 0.075 * S);
            const skirtBacking = makeMesh(
                `era_skirt_rail_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.38 * S, eraSkirtLen, 0.014 * S, 2, 2.4)),
                matTrim
            );
            skirtBacking.position.set(skirtX - sgn * 0.025 * S, L.hullDeckY - 0.46 * S, 0);
            chassisPivot.add(skirtBacking);

            for (let i = 0; i < eraTileCount; i++) {
                const zT = -eraSkirtLen * 0.5 + tileL * (i + 0.5) + 0.04 * S;
                const tile = makeMesh(
                    `era_block_${tag}_${i + 1}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.32 * S, tileL * 0.88, 0.016 * S, 2, 2.5)),
                    matArmorDark
                );
                tile.position.set(skirtX + sgn * 0.022 * S, L.hullDeckY - 0.46 * S, zT);
                chassisPivot.add(tile);
            }
        }

        const drumGeo = makeLatheProfile([
            [0, -0.34 * S], [0.18 * S, -0.34 * S], [0.20 * S, -0.30 * S],
            [0.20 * S, -0.10 * S], [0.215 * S, -0.08 * S], [0.215 * S, 0.08 * S],
            [0.20 * S, 0.10 * S], [0.20 * S, 0.30 * S], [0.18 * S, 0.34 * S], [0, 0.34 * S]
        ], 16);
        drumGeo.rotateZ(-Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const drum = makeMesh(`rear_fuel_drum_${tag}`, drumGeo, matArmorDark);
            drum.position.set(sgn * 0.50 * S, L.engineDeckY - 0.22 * S, -L.hullHalfL - 0.22 * S);
            chassisPivot.add(drum);
            makeStrutBetween(`drum_bracket_${tag}`, [sgn * 0.50 * S, L.engineDeckY - 0.22 * S, -L.hullHalfL + 0.04 * S], [sgn * 0.50 * S, L.engineDeckY - 0.22 * S, -L.hullHalfL - 0.18 * S], 0.042 * S, matTrim, { parent: chassisPivot });
        }
        drumGeo.dispose();
    }

    // 3. Articulated Armored Turret (turret_pivot)
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    // Slew Ring Collar embedded into hull deck
    const slewGeo = makeLatheProfile([
        [0, -0.04 * S], [0.84 * S, -0.04 * S], [0.88 * S, 0.02 * S],
        [0.82 * S, 0.10 * S], [0, 0.10 * S]
    ], 20);
    turretPivot.add(makeMesh('turret_slew_ring', slewGeo, matDarkIron));
    slewGeo.dispose();

    // Wedge-Shaped Composite Turret Body (axis: 'y' extrudes vertically, 2D (x, y) -> (x, z))
    const turretPlan2D = [
        [-0.64 * S, -1.16 * S],
        [0.64 * S, -1.16 * S],
        [0.94 * S, -0.22 * S],
        [0.86 * S, 0.52 * S],
        [0.44 * S, 1.02 * S],
        [-0.44 * S, 1.02 * S],
        [-0.86 * S, 0.52 * S],
        [-0.94 * S, -0.22 * S]
    ];
    const turretGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretPlan2D, L.turretH, 0.05 * S, {
        axis: 'y', cornerRadius: 0.06 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const turretMesh = markNamedPart(makeMesh('tank_turret_body', turretGeo, matArmor));
    turretMesh.position.set(0, L.turretH * 0.5 + 0.04 * S, 0);
    turretPivot.add(turretMesh);
    turretGeo.dispose();

    // Angled Turret Cheek Armor Panels + Livery Decals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(
            `turret_cheek_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.turretH * 0.78, 0.88 * S, 0.022 * S, 2, 2.4)),
            matArmorDark
        );
        cheek.position.set(sgn * 0.90 * S, L.turretH * 0.52 + 0.04 * S, 0.04 * S);
        cheek.rotation.y = sgn * 0.12;
        turretPivot.add(cheek);

        mountSurfaceDecal(`turret_insignia_${tag}`, cheek, matDecalInsignia, [0.56 * S, 0.28 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: turretPivot
        });
    }

    // Top-Down Stencil Decal on Rear Turret Roof
    mountSurfaceDecal('turret_roof_stencil', turretMesh, matDecalHazard, [0.84 * S, 0.30 * S], {
        face: '+y', offsetUV: [0, 0.58 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: turretPivot
    });

    // Rear Turret Bustle Rack & Rolled Camo Tarp (Back-3/4 Focal Massing)
    const bustleCage = makeMesh(
        'turret_bustle_rack',
        makeRecessedPanel(1.16 * S, 0.34 * S, 0.42 * S, 0.045 * S, 0.28 * S, 0.012 * S, { upAxis: '+y' }),
        matTrim
    );
    bustleCage.position.set(0, L.turretH * 0.54 + 0.04 * S, -1.28 * S);
    turretPivot.add(bustleCage);

    const tarpGeo = makeLatheProfile([
        [0, -0.46 * S], [0.11 * S, -0.46 * S], [0.13 * S, -0.38 * S],
        [0.125 * S, 0], [0.13 * S, 0.38 * S], [0.11 * S, 0.46 * S], [0, 0.46 * S]
    ], 14);
    tarpGeo.rotateZ(-Math.PI * 0.5);
    const tarpRoll = makeMesh('bustle_camo_tarp', tarpGeo, matCloth);
    tarpRoll.position.set(0, L.turretH * 0.68 + 0.08 * S, -1.28 * S);
    turretPivot.add(tarpRoll);
    tarpGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`tarp_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.28 * S, 0.28 * S, 0.008 * S, 1, 2.4), matBrass);
        strap.position.set(sgn * 0.26 * S, L.turretH * 0.68 + 0.08 * S, -1.28 * S);
        turretPivot.add(strap);
    }

    // Asymmetric Turret Roof: Commander Cupola + Openable Hatch (+X) & Gunner Thermal Sight (-X)
    const cupolaBaseGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.35 * S, 0.04 * S],
        [0.32 * S, 0.16 * S], [0.27 * S, 0.16 * S], [0.27 * S, 0.04 * S], [0, 0.04 * S]
    ], 16);
    const cupolaBase = makeMesh('commander_cupola_ring', cupolaBaseGeo, matArmorDark);
    cupolaBase.position.set(0.38 * S, L.turretH + 0.02 * S, -0.18 * S);
    turretPivot.add(cupolaBase);
    cupolaBaseGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [0.38 * S, L.turretH + 0.18 * S, -0.48 * S], {
        role: 'commander_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: 0
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.65, 0, 0] });
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [0.30 * S, 0], [0.31 * S, 0.03 * S], [0.24 * S, 0.075 * S], [0, 0.085 * S]
    ], 16);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matArmor);
    hatchLid.position.set(0, 0, 0.30 * S);
    const hatchHandle = makeMesh('hatch_grab_handle', makeRoundedBox(0.18 * S, 0.035 * S, 0.035 * S, 0.008 * S, 1, 2.4), matDarkIron);
    hatchHandle.position.set(0, 0.09 * S, 0.44 * S);
    hatchOffset.add(hatchLid, hatchHandle);
    hatchLidGeo.dispose();

    // Gunner Thermal Sight Housing (-X Asymmetric Focal Point)
    const sightBox = makeMesh(
        'gunner_thermal_sight',
        makeRecessedPanel(0.36 * S, 0.24 * S, 0.34 * S, 0.035 * S, 0.06 * S, 0.012 * S),
        matArmorDark
    );
    sightBox.position.set(-0.46 * S, L.turretH + 0.12 * S, 0.34 * S);
    const sightLens = makeMesh(
        'gunner_sight_optic',
        makeRoundedBox(0.24 * S, 0.13 * S, 0.032 * S, 0.01 * S, 1, 2.6),
        matHeadlight,
        false
    );
    sightLens.position.set(-0.46 * S, L.turretH + 0.12 * S, 0.48 * S);
    turretPivot.add(sightBox, sightLens);

    // Whip Radio Antenna mounted on Turret Bustle (+X rear, rotates with turret -> zero sweep clip)
    const antBase = makeMesh('radio_antenna_base', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.02 * S, 1, 2.4), matDarkIron);
    antBase.position.set(0.58 * S, L.turretH + 0.06 * S, -0.96 * S);
    const antWhip = makeMesh(
        'radio_antenna_whip',
        makeTaperedTube([[0.58 * S, L.turretH + 0.10 * S, -0.96 * S], [0.60 * S, L.turretH + 0.72 * S, -1.04 * S], [0.64 * S, L.turretH + 1.32 * S, -1.20 * S]], [0.016 * S, 0.010 * S, 0.005 * S], 10, 6),
        matSteel
    );
    turretPivot.add(antBase, antWhip);

    // Twin 3-Tube Smoke Grenade Dischargers on Turret Cheeks
    const smokeTubeGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.18 * S], [0.026 * S, 0.18 * S], [0, 0.14 * S]
    ], 10);
    smokeTubeGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rackGrp = makeGroup(`smoke_rack_${tag}`);
        rackGrp.position.set(sgn * 0.80 * S, L.turretH * 0.58 + 0.08 * S, 0.56 * S);
        rackGrp.rotation.set(-0.42, sgn * 0.34, 0);
        for (let k = -1; k <= 1; k++) {
            const tube = makeMesh(`smoke_launcher_${tag}_${k + 2}`, smokeTubeGeo, matDarkIron);
            tube.position.set(k * 0.078 * S, Math.abs(k) * 0.015 * S, 0);
            rackGrp.add(tube);
        }
        turretPivot.add(rackGrp);
    }
    smokeTubeGeo.dispose();

    // 4. Articulated Main Cannon (barrel_pitch_pivot -> recoil_pivot)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.mantletY + 0.04 * S, L.mantletZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 8] }
    }));

    const mantlet = makeMesh(
        'cannon_mantlet_shield',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.36 * S, 0.34 * S, 0.045 * S, 2, 2.4)),
        matArmorDark
    );
    mantlet.position.set(0, 0, 0.04 * S);
    const coaxPort = makeMesh('coax_mg_shroud', makeRoundedBox(0.08 * S, 0.08 * S, 0.24 * S, 0.015 * S, 1, 2.4), matDarkIron);
    coaxPort.position.set(-0.22 * S, 0.02 * S, 0.18 * S);
    barrelPitchPivot.add(mantlet, coaxPort);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, 0] });

    // Multi-stage 120mm Smoothbore Barrel with Bore Evacuator & Muzzle Brake (Lathe +Y rotated -> +Z)
    const barrelGeo = makeLatheProfile([
        [0, 0.05 * S],
        [0.125 * S, 0.05 * S],
        [0.125 * S, 0.42 * S],
        [0.095 * S, 0.48 * S],
        [0.092 * S, 0.96 * S],
        [0.132 * S, 1.04 * S],
        [0.132 * S, 1.48 * S],
        [0.084 * S, 1.56 * S],
        [0.074 * S, L.barrelLen - 0.26 * S],
        [0.112 * S, L.barrelLen - 0.22 * S],
        [0.112 * S, L.barrelLen],
        [0.062 * S, L.barrelLen],
        [0.062 * S, L.barrelLen - 0.16 * S],
        [0, L.barrelLen - 0.16 * S]
    ], 18);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('main_120mm_barrel', barrelGeo, matSteel));
    recoilOffset.add(barrelMesh);
    barrelGeo.dispose();

    const muzzleCollar = makeMesh(
        'muzzle_brake_baffle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S, 0.21 * S, 0.22 * S, 0.028 * S, 2, 2.5)),
        matDarkIron
    );
    muzzleCollar.position.set(0, 0, L.barrelLen - 0.11 * S);
    recoilOffset.add(muzzleCollar);

    // 5. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.groundY + 0.46 * S, L.hullHalfL - 1.15 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', recoilOffset, [0, 0, L.barrelLen + 0.02 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('pintle_mount', turretPivot, [0.42 * S, L.turretH + 0.20 * S, 0.16 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });

    addCollider({
        name: 'col_tank_hull', type: 'box', parentNode: chassisPivot,
        center: [0, (L.hullDeckY + 0.04 * S) * 0.5, 0],
        halfExtents: [L.trackX + L.trackW * 0.55, (L.hullDeckY + 0.04 * S) * 0.5, L.hullHalfL],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tank_turret', type: 'box', parentNode: turretPivot,
        center: [0, L.turretH * 0.5 + 0.06 * S, -0.10 * S],
        halfExtents: [L.turretW * 0.5, L.turretH * 0.54, L.turretL * 0.54],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tank_barrel', type: 'capsule', parentNode: barrelPitchPivot,
        center: [0, 0, L.barrelLen * 0.52],
        radius: 0.13 * S, height: L.barrelLen, axis: 'z',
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
            wheelRadius: Number(L.rRoadWheel.toFixed(4)),
            wheelbase: Number((L.zTrackFront - L.zTrackRear).toFixed(4))
        }
    });
}