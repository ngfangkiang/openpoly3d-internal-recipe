// Asset: rts_light_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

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
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'tracked_movement'],
    sceneTags: ['tank', 'light_tank', 'rts', 'military', 'tracked', 'armored_vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_vanguard', options: ['olive_vanguard', 'desert_fox', 'arctic_wolf'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.35, max: 2.25, step: 0.15 },
        hasSideSkirts: { type: 'boolean', group: 'structure', default: true },
        recoilRatio: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Recon', values: { colorway: 'olive_vanguard', accentColor: '', barrelLength: 1.75, hasSideSkirts: true, recoilRatio: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Scout', values: { colorway: 'desert_fox', accentColor: '', barrelLength: 1.35, hasSideSkirts: false, recoilRatio: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Long-Gun', values: { colorway: 'olive_vanguard', accentColor: '', barrelLength: 2.25, hasSideSkirts: true, recoilRatio: 0.5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_wolf', accentColor: '#00E5FF', barrelLength: 1.90, hasSideSkirts: true, recoilRatio: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Raider', values: { colorway: 'desert_fox', accentColor: '#FF9E2C', barrelLength: 1.60, hasSideSkirts: false, recoilRatio: 0.25, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_armored_apc', 'rts_radar_command_post', 'rts_supply_truck', 'rts_anti_air_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeCogPoints,
        buildTrackAssembly, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_vanguard', 'desert_fox', 'arctic_wolf'], 'olive_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.35, 2.25, 1.75);
    const hasSideSkirts = options.hasSideSkirts !== undefined ? Boolean(options.hasSideSkirts) : true;
    const recoilRatio = clamp(options.recoilRatio, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasSideSkirts, recoilRatio, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_vanguard: { armor: '#4F623E', armorAlt: '#3C4B30', trim: '#2A2F36', steel: '#5B6470', canvas: '#8E7B56', decalFg: '#F4EBD0', optic: '#00E5FF', headlight: '#FFE2A8' },
        desert_fox: { armor: '#C8A774', armorAlt: '#A88656', trim: '#38322C', steel: '#635C54', canvas: '#7A684C', decalFg: '#2B251F', optic: '#FF9E2C', headlight: '#FFF0C2' },
        arctic_wolf: { armor: '#D2DCE4', armorAlt: '#9AA8B6', trim: '#28303A', steel: '#5E6B78', canvas: '#6C7A86', decalFg: '#1E2834', optic: '#00E5FF', headlight: '#DFF6FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_vanguard;
    const opticHex = resolveHex(accentColor, pal.optic);
    const headlightHex = resolveHex(accentColor, pal.headlight);

    const L = strictLayout({
        S,
        hullW: 1.38 * S,
        hullBotY: 0.30 * S,
        hullTopY: 1.12 * S,
        trackCenterX: 0.94 * S,
        beltW: 0.44 * S,
        beltThick: 0.055 * S,
        rRoadWheel: 0.31 * S,
        rSprocket: 0.30 * S,
        trackCenterY: 0.365 * S,
        trackZFront: 1.44 * S,
        trackZRear: -1.44 * S,
        sponsonBotY: 0.80 * S,
        sponsonTopY: 1.06 * S,
        turretZ: 0.08 * S,
        turretBaseY: 1.18 * S,
        turretW: 1.24 * S,
        turretH: 0.48 * S,
        turretD: 1.34 * S,
        barrelLen: barrelLength * S,
        recoilStroke: 0.24 * S,
        hasSideSkirts
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.10, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmorAlt = makeMat('mat_tank_armor_alt', 'primary_surface', {
        color: pal.armorAlt, roughness: 0.62, metalness: 0.12, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.16, microKind: 'metal'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: '#C89B48', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#21252B', roughness: 0.88, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#3D444E', roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matWheelTire = makeMat('mat_tank_wheel_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_tank_wheel_hub', 'metal_hardware', {
        color: pal.armorAlt, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.70, aoAxis: 'radial_x'
    });
    const matCanvas = makeMat('mat_tank_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#76CBEB', roughness: 0.10, metalness: 0.24, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: headlightHex, roughness: 0.14, metalness: 0.06,
        emissive: headlightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: headlightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: headlightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matOptic = makeMat('mat_tank_optic', 'emissive_core', {
        color: opticHex, roughness: 0.12, metalness: 0.08,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.35,
        nightEmissive: opticHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.16, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDecalInsignia = makeCanvasDecal('mat_tank_insignia', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalFg;
        ctx.beginPath();
        ctx.moveTo(46, h * 0.5);
        ctx.lineTo(110, 42);
        ctx.lineTo(148, 42);
        ctx.lineTo(84, h * 0.5);
        ctx.lineTo(148, h - 42);
        ctx.lineTo(110, h - 42);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(172, 54, 14, h - 108);
        ctx.font = 'bold 132px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', 214, h * 0.54, w - 240);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_vanguard;
        const ox = rHex(applied.accentColor, p.optic);
        const hx = rHex(applied.accentColor, p.headlight);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_alt) matByName.mat_tank_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
        if (matByName.mat_tank_wheel_hub) matByName.mat_tank_wheel_hub.color.set(p.armorAlt);
        if (matByName.mat_tank_canvas) matByName.mat_tank_canvas.color.set(p.canvas);
        if (matByName.mat_tank_optic) {
            matByName.mat_tank_optic.color.set(ox);
            setDayEmissive(matByName.mat_tank_optic, ox, 0.35);
            setNightEmissive(matByName.mat_tank_optic, ox, 1.6);
        }
        if (matByName.mat_tank_headlight) {
            matByName.mat_tank_headlight.color.set(hx);
            setDayEmissive(matByName.mat_tank_headlight, hx, 0.25);
            setNightEmissive(matByName.mat_tank_headlight, hx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullPts = [
        [-1.62 * S, 0.38 * S],
        [1.42 * S, L.hullBotY],
        [1.82 * S, 0.66 * S],
        [1.08 * S, L.hullTopY],
        [-1.72 * S, L.hullTopY],
        [-1.80 * S, 0.84 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullPts, L.hullW, 0.042 * S, {
        axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const glacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.06 * S, 0.64 * S, 0.016 * S, 2, 2.4)), matArmorAlt);
    glacisPlate.position.set(0, 0.90 * S, 1.44 * S);
    glacisPlate.rotation.x = 0.56;
    const driverHood = makeMesh('driver_visor_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.30 * S, 0.022 * S, 2, 2.3)), matArmorAlt);
    driverHood.position.set(0.32 * S, L.hullTopY + 0.05 * S, 1.14 * S);
    const driverOptic = makeMesh('driver_visor_optic', makeRoundedBox(0.28 * S, 0.055 * S, 0.04 * S, 0.010 * S, 1, 2.6), matOptic, false);
    driverOptic.position.set(0.32 * S, L.hullTopY + 0.05 * S, 1.29 * S);
    const towBar = makeMesh('front_tow_bar', makeRoundedBox(1.16 * S, 0.10 * S, 0.12 * S, 0.018 * S, 2, 2.5), matTrim);
    towBar.position.set(0, 0.54 * S, 1.76 * S);
    chassisPivot.add(glacisPlate, driverHood, driverOptic, towBar);

    const shackleGeo = new THREE.TorusGeometry(0.065 * S, 0.022 * S, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`hull_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.24 * S, 3.24 * S, 0.032 * S, 2, 2.4)), matArmor);
        sponson.position.set(sgn * 0.92 * S, 0.93 * S, -0.02 * S);
        const frontGuard = makeMesh(`front_mudguard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.055 * S, 0.42 * S, 0.014 * S, 2, 2.4)), matArmorAlt);
        frontGuard.position.set(sgn * 0.93 * S, 0.86 * S, 1.66 * S);
        frontGuard.rotation.x = 0.42;
        const rearGuard = makeMesh(`rear_mudguard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.055 * S, 0.34 * S, 0.014 * S, 2, 2.4)), matArmorAlt);
        rearGuard.position.set(sgn * 0.93 * S, 0.86 * S, -1.68 * S);
        rearGuard.rotation.x = -0.38;

        const hlHousing = makeMesh(`headlight_housing_${tag}`, makeRoundedBox(0.18 * S, 0.15 * S, 0.16 * S, 0.022 * S, 2, 2.4), matTrim);
        hlHousing.position.set(sgn * 0.84 * S, 1.09 * S, 1.50 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.09 * S, 0.03 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.84 * S, 1.09 * S, 1.58 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.10 * S, 0.06 * S, 0.018 * S, 0.026 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.84 * S, 0.95 * S, -1.64 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.055 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.84 * S, 0.95 * S, -1.67 * S);

        const shackleF = makeMesh(`tow_shackle_f_${tag}`, shackleGeo, matBrass);
        shackleF.position.set(sgn * 0.44 * S, 0.54 * S, 1.84 * S);
        shackleF.rotation.y = Math.PI * 0.5;
        const shackleR = makeMesh(`tow_shackle_r_${tag}`, shackleGeo, matBrass);
        shackleR.position.set(sgn * 0.48 * S, 0.72 * S, -1.80 * S);
        shackleR.rotation.y = Math.PI * 0.5;

        const louver = makeMesh(`engine_louver_${tag}`, makeRecessedPanel(0.46 * S, 0.06 * S, 0.72 * S, 0.028 * S, 0.034 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        louver.position.set(sgn * 0.34 * S, L.hullTopY + 0.018 * S, -1.18 * S);

        const muffler = makeMesh(`exhaust_muffler_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.66 * S, 0.026 * S, 2, 2.4)), matSteel);
        muffler.position.set(sgn * 0.86 * S, 1.10 * S, -1.14 * S);

        chassisPivot.add(sponson, frontGuard, rearGuard, hlHousing, hlLens, tlBezel, tlLens, shackleF, shackleR, louver, muffler);
    }
    shackleGeo.dispose();

    const fuelDrumGeo = makeLatheProfile([[0, -0.34 * S], [0.16 * S, -0.34 * S], [0.175 * S, -0.28 * S], [0.175 * S, 0.28 * S], [0.16 * S, 0.34 * S], [0, 0.34 * S]], 12);
    fuelDrumGeo.rotateZ(Math.PI * 0.5);
    const fuelDrum = makeMesh('rear_spare_fuel_drum', fuelDrumGeo, matArmorAlt);
    fuelDrum.position.set(-0.24 * S, 0.94 * S, -1.84 * S);
    chassisPivot.add(fuelDrum);
    fuelDrumGeo.dispose();
    for (const bx of [-0.42 * S, -0.06 * S]) {
        makeStrutBetween(`fuel_drum_bracket_${bx > -0.24 * S ? 'l' : 'r'}`, [bx, 0.94 * S, -1.66 * S], [bx, 0.94 * S, -1.82 * S], 0.024 * S, matTrim, { parent: chassisPivot });
    }

    const roadWheelGeo = makeLatheProfile([
        [0, -0.17 * S], [L.rRoadWheel * 0.88, -0.17 * S], [L.rRoadWheel, -0.13 * S],
        [L.rRoadWheel, 0.13 * S], [L.rRoadWheel * 0.88, 0.17 * S], [0, 0.17 * S]
    ], 14);
    roadWheelGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, -0.19 * S], [L.rRoadWheel * 0.58, -0.19 * S], [L.rRoadWheel * 0.54, 0.19 * S], [0, 0.19 * S]
    ], 12);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    const sprocketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rSprocket, L.rSprocket * 0.78, 0.44), 0.34 * S, 0.016 * S, { axis: 'x', bevelSegments: 1 }));

    const roadWheelZs = [0.84 * S, 0.28 * S, -0.28 * S, -0.84 * S];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackX = sgn * L.trackCenterX;
        const trackGrp = buildTrackAssembly(`track_${side}`, chassisPivot, L.trackZFront, L.trackZRear, L.trackCenterY, L.rRoadWheel, L.beltW, L.beltThick, 12, matTrackBelt, matTrackPad);
        trackGrp.position.x = trackX;

        const frontSprocketPivot = mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [trackX, L.trackCenterY + 0.04 * S, L.trackZFront], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        frontSprocketPivot.add(makeMesh(`drive_sprocket_${side}`, sprocketGeo, matSteel));
        makeStrutBetween(`sprocket_axle_${side}`, [sgn * 0.64 * S, L.trackCenterY + 0.04 * S, L.trackZFront], [trackX, L.trackCenterY + 0.04 * S, L.trackZFront], 0.065 * S, matTrim, { parent: chassisPivot });

        const rearIdlerPivot = mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [trackX, L.trackCenterY + 0.04 * S, L.trackZRear], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        rearIdlerPivot.add(makeMesh(`rear_idler_${side}`, roadWheelGeo, matWheelTire), makeMesh(`rear_idler_hub_${side}`, hubCapGeo, matWheelHub));
        makeStrutBetween(`idler_axle_${side}`, [sgn * 0.64 * S, L.trackCenterY + 0.04 * S, L.trackZRear], [trackX, L.trackCenterY + 0.04 * S, L.trackZRear], 0.065 * S, matTrim, { parent: chassisPivot });

        for (const [idx, zPos] of roadWheelZs.entries()) {
            const rwPivot = mountPivotAtLocal(`wheel_m${idx + 1}${side}_pivot`, chassisPivot, [trackX, L.trackCenterY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            rwPivot.add(makeMesh(`road_wheel_${side}_${idx + 1}`, roadWheelGeo, matWheelTire), makeMesh(`road_hub_${side}_${idx + 1}`, hubCapGeo, matWheelHub));
            makeStrutBetween(`torsion_arm_${side}_${idx + 1}`, [sgn * 0.64 * S, L.trackCenterY + 0.06 * S, zPos], [trackX, L.trackCenterY, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        }

        if (L.hasSideSkirts) {
            const skirtX = sgn * (L.trackCenterX + L.beltW * 0.5 + 0.052 * S);
            const skirtPlate = makeMesh(`side_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.34 * S, 3.06 * S, 0.014 * S, 2, 2.4)), matArmorAlt);
            skirtPlate.position.set(skirtX, 0.72 * S, -0.02 * S);
            chassisPivot.add(skirtPlate);
            for (const [bIdx, bZ] of [1.02 * S, 0.34 * S, -0.34 * S, -1.02 * S].entries()) {
                const eraBrick = makeMesh(`era_brick_${side}_${bIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.22 * S, 0.56 * S, 0.012 * S, 2, 2.4)), matArmor);
                eraBrick.position.set(skirtX + sgn * 0.042 * S, 0.74 * S, bZ);
                chassisPivot.add(eraBrick);
            }
            for (const bZ of [1.18 * S, 0.0, -1.18 * S]) {
                makeStrutBetween(`skirt_mount_${side}_${bZ > 0 ? 'f' : bZ < 0 ? 'r' : 'm'}`, [sgn * 1.12 * S, 0.88 * S, bZ], [skirtX, 0.82 * S, bZ], 0.028 * S, matTrim, { parent: chassisPivot });
            }
        }
    }
    roadWheelGeo.dispose();
    hubCapGeo.dispose();
    sprocketGeo.dispose();

    const slewRingGeo = makeLatheProfile([[0, -0.02 * S], [0.64 * S, -0.02 * S], [0.64 * S, 0.08 * S], [0, 0.08 * S]], 18);
    const slewRing = makeMesh('turret_slew_ring', slewRingGeo, matTrim);
    slewRing.position.set(0, L.hullTopY, L.turretZ);
    chassisPivot.add(slewRing);
    slewRingGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretCore = markNamedPart(makeMesh('turret_main_armor', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.062 * S, {
        segments: 2, smoothness: 2.3, taper: 0.82, taperAnchor: 'bottom'
    })), matArmor));
    turretCore.position.set(0, L.turretH * 0.5, 0);

    const turretNose = makeMesh('turret_front_wedge', bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.38 * S, 0.44 * S, 0.045 * S, {
        segments: 2, smoothness: 2.3, taper: 0.78, taperAnchor: 'bottom'
    })), matArmor);
    turretNose.position.set(0, 0.22 * S, 0.62 * S);

    const turretBustle = makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.04 * S, 0.36 * S, 0.54 * S, 0.042 * S, {
        segments: 2, smoothness: 2.35, taper: 0.90, taperAnchor: 'bottom'
    })), matArmorAlt);
    turretBustle.position.set(0, 0.26 * S, -0.78 * S);

    const cheekMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheek = makeMesh(`turret_cheek_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.32 * S, 0.96 * S, 0.022 * S, 2, 2.4)), matArmorAlt);
        cheek.position.set(sgn * 0.61 * S, 0.23 * S, -0.04 * S);
        turretPivot.add(cheek);
        cheekMeshes[side] = cheek;
    }
    turretPivot.add(turretCore, turretNose, turretBustle);

    mountSurfaceDecal('decal_turret_l', cheekMeshes.l, matDecalInsignia, [0.56 * S, 0.24 * S], { face: '+x', surfaceOffset: 0.005, conformToSurface: false, parent: turretPivot });
    mountSurfaceDecal('decal_turret_r', cheekMeshes.r, matDecalInsignia, [0.56 * S, 0.24 * S], { face: '-x', surfaceOffset: 0.005, conformToSurface: false, parent: turretPivot });

    const cupolaGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.23 * S, 0.12 * S], [0.20 * S, 0.14 * S], [0, 0.14 * S]], 14);
    const cupolaBase = makeMesh('commander_cupola', cupolaGeo, matArmorAlt);
    cupolaBase.position.set(0.24 * S, L.turretH - 0.02 * S, -0.18 * S);
    turretPivot.add(cupolaBase);
    cupolaGeo.dispose();

    const hatchPivot = mountPivotAtLocal('hatch_pivot', turretPivot, [0.24 * S, L.turretH + 0.11 * S, -0.36 * S], {
        role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-105, 0] }
    });
    const hatchLidGeo = makeLatheProfile([[0, 0], [0.21 * S, 0], [0.20 * S, 0.045 * S], [0, 0.055 * S]], 14);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matArmor);
    hatchLid.position.set(0, 0, 0.18 * S);
    hatchPivot.add(hatchLid);
    hatchLidGeo.dispose();

    const sightBox = makeMesh('gunner_thermal_sight', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.26 * S, 0.024 * S, 2, 2.4)), matTrim);
    sightBox.position.set(-0.28 * S, L.turretH + 0.07 * S, 0.22 * S);
    const sightGlass = makeMesh('gunner_sight_glass', makeRoundedBox(0.16 * S, 0.10 * S, 0.03 * S, 0.010 * S, 1, 2.6), matGlass, false);
    sightGlass.position.set(-0.28 * S, L.turretH + 0.07 * S, 0.35 * S);
    const sightOptic = makeMesh('gunner_sight_core', makeRoundedBox(0.08 * S, 0.06 * S, 0.02 * S, 0.008 * S, 1, 2.6), matOptic, false);
    sightOptic.position.set(-0.28 * S, L.turretH + 0.07 * S, 0.33 * S);
    turretPivot.add(sightBox, sightGlass, sightOptic);

    const smokeGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.22 * S], [0, 0.22 * S]], 8);
    smokeGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [sIdx, yawDeg] of [18, 30, 42].entries()) {
            const tube = makeMesh(`smoke_discharger_${tag}_${sIdx + 1}`, smokeGeo, matSteel);
            tube.position.set(sgn * (0.56 * S + sIdx * 0.035 * S), 0.34 * S, 0.44 * S - sIdx * 0.06 * S);
            tube.rotation.set(-0.42, sgn * THREE.MathUtils.degToRad(yawDeg), 0);
            turretPivot.add(tube);
        }
    }
    smokeGeo.dispose();

    const antBase = makeMesh('antenna_base', makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.016 * S, 1, 2.4), matTrim);
    antBase.position.set(0.38 * S, L.turretH + 0.01 * S, -0.82 * S);
    turretPivot.add(antBase);
    makeStrutBetween('whip_antenna', [0.38 * S, L.turretH + 0.04 * S, -0.82 * S], [0.42 * S, L.turretH + 1.06 * S, -0.92 * S], [0.014 * S, 0.005 * S], matSteel, { parent: turretPivot });
    const antTip = makeMesh('antenna_beacon', new THREE.SphereGeometry(0.024 * S, 8, 6), matOptic, false);
    antTip.position.set(0.42 * S, L.turretH + 1.07 * S, -0.92 * S);
    turretPivot.add(antTip);

    const rackFrame = makeMesh('bustle_stowage_rack', makeRecessedPanel(0.86 * S, 0.22 * S, 0.26 * S, 0.032 * S, 0.16 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    rackFrame.position.set(0, 0.28 * S, -1.16 * S);
    const tarpGeo = makeLatheProfile([[0, -0.34 * S], [0.11 * S, -0.34 * S], [0.125 * S, 0], [0.11 * S, 0.34 * S], [0, 0.34 * S]], 10);
    tarpGeo.rotateZ(Math.PI * 0.5);
    const tarpRoll = makeMesh('bustle_tarp_roll', tarpGeo, matCanvas);
    tarpRoll.position.set(0, 0.34 * S, -1.16 * S);
    turretPivot.add(rackFrame, tarpRoll);
    tarpGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, 0.25 * S, 0.78 * S], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 10] }
    }));

    const mantlet = makeMesh('gun_mantlet_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.24 * S, 0.044 * S, 2, 2.3)), matArmorAlt);
    mantlet.position.set(0, 0, 0.04 * S);
    const coaxGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.34 * S], [0, 0.34 * S]], 8);
    coaxGeo.rotateX(Math.PI * 0.5);
    const coaxMg = makeMesh('coax_mg_barrel', coaxGeo, matSteel);
    coaxMg.position.set(-0.18 * S, 0.02 * S, 0.10 * S);
    barrelPitchPivot.add(mantlet, coaxMg);
    coaxGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.14 * S], {
        role: 'cannon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, -recoilRatio * L.recoilStroke] });

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.18 * S],
        [0.072 * S, 0.22 * S], [0.064 * S, L.barrelLen * 0.40],
        [0.088 * S, L.barrelLen * 0.44], [0.088 * S, L.barrelLen * 0.62],
        [0.056 * S, L.barrelLen * 0.65], [0.050 * S, L.barrelLen], [0, L.barrelLen]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const mainBarrel = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matSteel));
    recoilOffset.add(mainBarrel);
    barrelGeo.dispose();

    const muzzleBrake = makeMesh('muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.24 * S, 0.024 * S, 2, 2.4)), matTrim);
    muzzleBrake.position.set(0, 0, L.barrelLen - 0.04 * S);
    recoilOffset.add(muzzleBrake);

    addSocket('driver_seat', chassisPivot, [0.32 * S, 0.72 * S, 0.96 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilOffset, [0, 0, L.barrelLen + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.24 * S, L.turretH + 0.16 * S, -0.02 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(hullMesh, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretCore, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider(mainBarrel, { name: 'col_tank_barrel', type: 'box', parentNode: recoilOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rRoadWheel.toFixed(4)),
            wheelbase: Number((L.trackZFront - L.trackZRear).toFixed(4))
        }
    });
}