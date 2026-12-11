// Asset: heavy_battle_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'heavy_battle_tank',
    name: 'Heavy Battle Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'elevating_cannon', 'openable_hatch'],
    sceneTags: ['tank', 'heavy_armor', 'military', 'tracked', 'battle_tank'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_armor', options: ['olive_armor', 'desert_sand', 'arctic_camo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.85, step: 0.25 },
        hasReactiveArmor: { type: 'boolean', group: 'structure', default: true },
        hatchOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Main Battle', values: { colorway: 'olive_armor', accentColor: '', barrelLength: 2.35, hasReactiveArmor: true, hatchOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Desert Stripped', values: { colorway: 'desert_sand', accentColor: '', barrelLength: 1.85, hasReactiveArmor: false, hatchOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Siege Open', values: { colorway: 'olive_armor', accentColor: '', barrelLength: 2.85, hasReactiveArmor: true, hatchOpen: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Recon', values: { colorway: 'arctic_camo', accentColor: '#00E5FF', barrelLength: 2.1, hasReactiveArmor: true, hatchOpen: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Long-Barrel', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', barrelLength: 2.6, hasReactiveArmor: false, hatchOpen: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_armored_apc', 'military_radar_truck', 'field_artillery_howitzer', 'sandbag_bunker_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCogPoints, makeStrutBetween, buildTrackAssembly,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_armor', 'desert_sand', 'arctic_camo'], 'olive_armor');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.85, 2.85, 2.35);
    const hasReactiveArmor = options.hasReactiveArmor !== undefined ? Boolean(options.hasReactiveArmor) : true;
    const hatchOpen = clamp(options.hatchOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasReactiveArmor, hatchOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_armor: { hull: '#4B5B3E', trim: '#2E352B', era: '#3F4D34', steel: '#4A525C', optic: '#FF9E2C', decal: '#E8DFC5' },
        desert_sand: { hull: '#C4A676', trim: '#5E4D36', era: '#B29260', steel: '#4E545C', optic: '#FF9E2C', decal: '#2C261E' },
        arctic_camo: { hull: '#C7D3DC', trim: '#465463', era: '#9AAAB8', steel: '#3C444F', optic: '#00E5FF', decal: '#24303C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_armor;
    const opticHex = resolveHex(accentColor, pal.optic);

    const L = strictLayout({
        S,
        hullL: 4.12 * S,
        hullW: 1.62 * S,
        totalW: 2.54 * S,
        hullBotY: 0.34 * S,
        hullTopY: 1.16 * S,
        engineDeckY: 1.24 * S,
        rWheel: 0.34 * S,
        rRoadWheel: 0.28 * S,
        yTrackCenter: 0.388 * S,
        trackZFront: 1.64 * S,
        trackZRear: -1.64 * S,
        trackHalfW: 1.03 * S,
        beltW: 0.44 * S,
        beltThick: 0.048 * S,
        skirtX: 1.29 * S,
        turretBaseY: 1.16 * S,
        turretZ: 0.08 * S,
        turretH: 0.62 * S,
        turretW: 1.78 * S,
        turretL: 1.98 * S,
        mantletLocalY: 0.36 * S,
        mantletLocalZ: 0.96 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.072 * S,
        rCupola: 0.28 * S,
        rDrum: 0.21 * S,
        recoilStroke: 0.34 * S,
        hasReactiveArmor: hasReactiveArmor ? 1 : 0
    });

    const matHull = makeMat('mat_tank_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matEra = makeMat('mat_tank_era', 'primary_surface', {
        color: pal.era, roughness: 0.62, metalness: 0.12, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'metal'
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#22262B', roughness: 0.90, metalness: 0.04, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#3A4048', roughness: 0.72, metalness: 0.36, hdrMetalness: 0.65
    });
    const matRoadTire = makeMat('mat_tank_road_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_tank_wheel_hub', 'metal_hardware', {
        color: pal.hull, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.55, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: '#B88D44', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: '#FFF4D6', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D6', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF4D6', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matOptic = makeMat('mat_tank_optic', 'emissive_core', {
        color: opticHex, roughness: 0.12, metalness: 0.12,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.35, nightEmissive: opticHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalTacticalMat = makeCanvasDecal('mat_tank_tactical_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decal;
        ctx.fillStyle = pal.decal;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.68);
        ctx.lineTo(w * 0.34, h * 0.26);
        ctx.lineTo(w * 0.54, h * 0.68);
        ctx.stroke();
        ctx.font = 'bold 160px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.58, h * 0.52, w * 0.36);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.05 });

    const decalDeckMat = makeCanvasDecal('mat_tank_deck_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, 0);
            ctx.lineTo(i * 64 + 30, 0);
            ctx.lineTo(i * 64 - 20, h);
            ctx.lineTo(i * 64 - 50, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
        ctx.fillStyle = '#E8DFC5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HOT EXHAUST', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_armor;
        const ox = rHex(applied.accentColor, p.optic);
        if (matByName.mat_tank_hull) matByName.mat_tank_hull.color.set(p.hull);
        if (matByName.mat_tank_wheel_hub) matByName.mat_tank_wheel_hub.color.set(p.hull);
        if (matByName.mat_tank_era) matByName.mat_tank_era.color.set(p.era);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
        if (matByName.mat_tank_optic) {
            matByName.mat_tank_optic.color.set(ox);
            setDayEmissive(matByName.mat_tank_optic, ox, 0.35);
            setNightEmissive(matByName.mat_tank_optic, ox, 1.35);
        }
    });

    // ---- 1. Single-Root Chassis Pivot & Sloped Armored Hull ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullProfile2D = [
        [-2.02 * S, L.hullBotY + 0.14 * S],
        [-1.82 * S, L.hullBotY],
        [1.56 * S, L.hullBotY],
        [2.06 * S, L.hullBotY + 0.34 * S],
        [1.98 * S, L.hullTopY - 0.16 * S],
        [1.16 * S, L.hullTopY],
        [-0.92 * S, L.hullTopY],
        [-1.08 * S, L.engineDeckY],
        [-1.96 * S, L.engineDeckY],
        [-2.06 * S, L.hullTopY - 0.10 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile2D, L.hullW, 0.042 * S, {
        axis: 'x', cornerRadius: 0.05 * S, bevelSegments: 2, creaseDeg: 32
    }));
    const hullMesh = markNamedPart(makeMesh('tank_armored_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const glacisPlate = makeMesh('upper_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.88, 0.075 * S, 0.78 * S, 0.016 * S, 2, 2.5)), matEra);
    glacisPlate.position.set(0, L.hullTopY - 0.10 * S, 1.56 * S);
    glacisPlate.rotation.x = 0.21;
    chassisPivot.add(glacisPlate);

    const driverHood = makeMesh('driver_periscope_hood', makeRecessedPanel(0.46 * S, 0.16 * S, 0.34 * S, 0.03 * S, 0.05 * S, 0.012 * S), matTrim);
    driverHood.position.set(0, L.hullTopY + 0.055 * S, 1.24 * S);
    const driverOptic = makeMesh('driver_periscope_optic', makeRoundedBox(0.32 * S, 0.055 * S, 0.04 * S, 0.008 * S, 1, 2.6), matOptic, false);
    driverOptic.position.set(0, L.hullTopY + 0.065 * S, 1.39 * S);
    chassisPivot.add(driverHood, driverOptic);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const radGrille = makeMesh(`engine_radiator_${tag}`, makeRecessedPanel(0.62 * S, 0.08 * S, 0.72 * S, 0.036 * S, 0.042 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        radGrille.position.set(sgn * 0.38 * S, L.engineDeckY + 0.028 * S, -1.48 * S);
        chassisPivot.add(radGrille);

        const exhaustGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.22 * S], [0.055 * S, 0.26 * S], [0, 0.26 * S]], 10);
        exhaustGeo.rotateX(-Math.PI * 0.5);
        const exhaustPipe = makeMesh(`exhaust_muffler_${tag}`, exhaustGeo, matSteel);
        exhaustPipe.position.set(sgn * 0.46 * S, L.hullTopY - 0.16 * S, -1.98 * S);
        chassisPivot.add(exhaustPipe);
        exhaustGeo.dispose();

        const hlHousing = makeMesh(`headlight_housing_${tag}`, makeRecessedPanel(0.24 * S, 0.15 * S, 0.18 * S, 0.025 * S, 0.04 * S, 0.01 * S), matTrim);
        hlHousing.position.set(sgn * 0.94 * S, L.hullTopY - 0.18 * S, 1.88 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.085 * S, 0.03 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.94 * S, L.hullTopY - 0.18 * S, 1.965 * S);
        const tlHousing = makeMesh(`taillight_housing_${tag}`, makeRecessedPanel(0.20 * S, 0.12 * S, 0.12 * S, 0.02 * S, 0.032 * S, 0.008 * S), matTrim);
        tlHousing.rotation.y = Math.PI;
        tlHousing.position.set(sgn * 0.96 * S, L.hullTopY - 0.14 * S, -1.96 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.13 * S, 0.062 * S, 0.026 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.96 * S, L.hullTopY - 0.14 * S, -2.018 * S);
        chassisPivot.add(hlHousing, hlLens, tlHousing, tlLens);

        const towF = makeMesh(`tow_shackle_f_${tag}`, makeRoundedBox(0.085 * S, 0.11 * S, 0.18 * S, 0.018 * S, 1, 2.4), matSteel);
        towF.position.set(sgn * 0.56 * S, L.hullBotY + 0.24 * S, 2.02 * S);
        const towR = makeMesh(`tow_shackle_r_${tag}`, makeRoundedBox(0.085 * S, 0.11 * S, 0.16 * S, 0.018 * S, 1, 2.4), matSteel);
        towR.position.set(sgn * 0.54 * S, L.hullBotY + 0.24 * S, -2.02 * S);
        chassisPivot.add(towF, towR);
    }

    const deckPlate = makeMesh('rear_deck_stencil_plate', makeRoundedBox(1.18 * S, 0.024 * S, 0.24 * S, 0.005 * S, 1, 2.4), matTrim);
    deckPlate.position.set(0, L.engineDeckY + 0.014 * S, -1.02 * S);
    chassisPivot.add(deckPlate);
    mountSurfaceDecal('decal_engine_warning', deckPlate, decalDeckMat, [1.08 * S, 0.20 * S], { face: '+y', surfaceOffset: 0.0045 });

    // ---- 2. Track Assemblies, Drive Sprockets, Road Wheels & Side Skirts ----
    const sprocketGeo = makeBeveledExtrude(makeCogPoints(12, L.rWheel * 0.94, L.rWheel * 0.78, 0.45), L.beltW * 0.74, 0.018 * S, { axis: 'x', bevelSegments: 1 });
    const roadWheelGeo = makeLatheProfile([
        [0, -L.beltW * 0.34], [L.rRoadWheel, -L.beltW * 0.34], [L.rRoadWheel, L.beltW * 0.34], [0, L.beltW * 0.34]
    ], 14);
    roadWheelGeo.rotateZ(Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([
        [0, -L.beltW * 0.38], [L.rRoadWheel * 0.58, -L.beltW * 0.38], [L.rRoadWheel * 0.64, -L.beltW * 0.22],
        [L.rRoadWheel * 0.64, L.beltW * 0.22], [L.rRoadWheel * 0.58, L.beltW * 0.38], [0, L.beltW * 0.38]
    ], 10);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    const roadWheelZs = [-1.04 * S, -0.52 * S, 0.0, 0.52 * S, 1.04 * S];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackGrp = buildTrackAssembly(
            `track_${side}`, chassisPivot,
            L.trackZFront, L.trackZRear, L.yTrackCenter, L.rWheel, L.beltW, L.beltThick, 12,
            matTrackBelt, matTrackPad
        );
        trackGrp.position.x = sgn * L.trackHalfW;

        for (const [endTag, zEnd] of [['f', L.trackZFront], ['r', L.trackZRear]]) {
            const wPivot = mountPivotAtLocal(`wheel_${endTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.yTrackCenter, zEnd], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            wPivot.add(makeMesh(`sprocket_${endTag}${side}`, sprocketGeo, matWheelHub));
            makeStrutBetween(`drive_axle_${endTag}${side}`, [sgn * (L.hullW * 0.45), L.yTrackCenter, zEnd], [sgn * L.trackHalfW, L.yTrackCenter, zEnd], 0.065 * S, matSteel, { parent: chassisPivot });
        }

        for (let i = 0; i < roadWheelZs.length; i++) {
            const rz = roadWheelZs[i];
            const rwY = L.yTrackCenter - 0.055 * S;
            const rw = makeMesh(`road_wheel_${side}_${i + 1}`, roadWheelGeo, matRoadTire);
            rw.position.set(sgn * L.trackHalfW, rwY, rz);
            const hub = makeMesh(`road_hub_${side}_${i + 1}`, hubCapGeo, matWheelHub);
            hub.position.set(sgn * L.trackHalfW, rwY, rz);
            chassisPivot.add(rw, hub);
            makeStrutBetween(`suspension_arm_${side}_${i + 1}`, [sgn * (L.hullW * 0.46), L.hullBotY + 0.08 * S, rz - 0.08 * S], [sgn * L.trackHalfW, rwY, rz], 0.042 * S, matSteel, { parent: chassisPivot });
        }

        const fenderTop = makeMesh(`fender_top_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.09 * S, 3.92 * S, 0.02 * S, 2, 2.5)), matHull);
        fenderTop.position.set(sgn * (L.trackHalfW + 0.02 * S), L.hullTopY - 0.24 * S, 0);
        const sideSkirt = makeMesh(`side_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.42 * S, 3.62 * S, 0.016 * S, 2, 2.5)), matHull);
        sideSkirt.position.set(sgn * L.skirtX, L.hullTopY - 0.45 * S, 0);
        const mudFlapF = makeMesh(`mudflap_f_${side}`, makeRoundedBox(0.52 * S, 0.28 * S, 0.06 * S, 0.012 * S, 1, 2.4), matTrim);
        mudFlapF.position.set(sgn * (L.trackHalfW + 0.02 * S), L.hullTopY - 0.36 * S, 1.98 * S);
        mudFlapF.rotation.x = -0.35;
        const mudFlapR = makeMesh(`mudflap_r_${side}`, makeRoundedBox(0.52 * S, 0.26 * S, 0.06 * S, 0.012 * S, 1, 2.4), matTrim);
        mudFlapR.position.set(sgn * (L.trackHalfW + 0.02 * S), L.hullTopY - 0.36 * S, -1.96 * S);
        mudFlapR.rotation.x = 0.28;
        chassisPivot.add(fenderTop, sideSkirt, mudFlapF, mudFlapR);

        if (hasReactiveArmor) {
            for (let b = 0; b < 5; b++) {
                const bz = -1.24 * S + b * 0.62 * S;
                const brick = makeMesh(`era_skirt_${side}_${b + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.30 * S, 0.54 * S, 0.016 * S, 1, 2.6)), matEra);
                brick.position.set(sgn * (L.skirtX + 0.055 * S), L.hullTopY - 0.44 * S, bz);
                chassisPivot.add(brick);
            }
        }
    }
    sprocketGeo.dispose();
    roadWheelGeo.dispose();
    hubCapGeo.dispose();

    if (hasReactiveArmor) {
        const drumGeo = makeLatheProfile([
            [0, -0.34 * S], [L.rDrum, -0.34 * S], [L.rDrum, 0.34 * S], [0, 0.34 * S]
        ], 12);
        drumGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const drum = makeMesh(`rear_fuel_drum_${tag}`, drumGeo, matEra);
            drum.position.set(sgn * 0.48 * S, L.engineDeckY - 0.02 * S, -2.18 * S);
            chassisPivot.add(drum);
            makeStrutBetween(`drum_bracket_${tag}_a`, [sgn * 0.24 * S, L.engineDeckY - 0.16 * S, -1.94 * S], [sgn * 0.24 * S, L.engineDeckY - 0.02 * S, -2.18 * S], 0.028 * S, matSteel, { parent: chassisPivot });
            makeStrutBetween(`drum_bracket_${tag}_b`, [sgn * 0.72 * S, L.engineDeckY - 0.16 * S, -1.94 * S], [sgn * 0.72 * S, L.engineDeckY - 0.02 * S, -2.18 * S], 0.028 * S, matSteel, { parent: chassisPivot });
        }
        drumGeo.dispose();
    }

    // ---- 3. Turret Yaw Pivot, Sloped Turret Armor & Asymmetry ----
    const turretRingGeo = makeLatheProfile([[0, 0], [0.88 * S, 0], [0.88 * S, 0.10 * S], [0.82 * S, 0.12 * S], [0, 0.12 * S]], 16);
    const turretRing = makeMesh('turret_slew_ring', turretRingGeo, matSteel);
    turretRing.position.set(0, L.turretBaseY - 0.04 * S, L.turretZ);
    chassisPivot.add(turretRing);
    turretRingGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY + 0.06 * S, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretPlan2D = [
        [-0.78 * S, -1.04 * S],
        [0.78 * S, -1.04 * S],
        [0.92 * S, -0.18 * S],
        [0.86 * S, 0.56 * S],
        [0.44 * S, 0.96 * S],
        [-0.44 * S, 0.96 * S],
        [-0.86 * S, 0.56 * S],
        [-0.92 * S, -0.18 * S]
    ];
    const turretMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretPlan2D, L.turretH, 0.065 * S, {
        axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2, creaseDeg: 32
    }));
    const turretMain = markNamedPart(makeMesh('turret_main_armor', turretMainGeo, matHull));
    turretMain.position.set(0, L.turretH * 0.5, 0);
    turretPivot.add(turretMain);
    turretMainGeo.dispose();

    const turretRoofCap = makeMesh('turret_roof_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.34 * S, 0.09 * S, 1.48 * S, 0.022 * S, 2, 2.5)), matHull);
    turretRoofCap.position.set(0, L.turretH + 0.02 * S, -0.08 * S);
    turretPivot.add(turretRoofCap);

    // Side turret cheek armor plates & decals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.44 * S, 0.92 * S, 0.016 * S, 2, 2.5)), matHull);
        cheek.position.set(sgn * 0.90 * S, L.turretH * 0.52, -0.22 * S);
        turretPivot.add(cheek);
        mountSurfaceDecal(`decal_turret_${tag}`, cheek, decalTacticalMat, [0.56 * S, 0.28 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 });

        if (hasReactiveArmor) {
            const frontEra = makeMesh(`turret_era_front_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.12 * S, 0.018 * S, 1, 2.6)), matEra);
            frontEra.position.set(sgn * 0.66 * S, L.turretH * 0.52, 0.78 * S);
            frontEra.rotation.y = sgn * -0.56;
            turretPivot.add(frontEra);

            const smokeRack = makeGroup(`smoke_discharger_${tag}`);
            smokeRack.position.set(sgn * 0.94 * S, L.turretH * 0.62, 0.42 * S);
            smokeRack.rotation.y = sgn * 0.35;
            const tubeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.22 * S], [0, 0.22 * S]], 8);
            tubeGeo.rotateX(Math.PI * 0.36);
            for (let t = 0; t < 3; t++) {
                const tube = makeMesh(`smoke_tube_${tag}_${t + 1}`, tubeGeo, matSteel);
                tube.position.set(0, (t - 1) * 0.045 * S, (t - 1) * 0.075 * S);
                smokeRack.add(tube);
            }
            tubeGeo.dispose();
            turretPivot.add(smokeRack);
        }
    }

    // Rear turret bustle rack & stowage crate (back-3/4 focal detail)
    const bustleBase = makeMesh('turret_bustle_floor', makeRoundedBox(1.42 * S, 0.055 * S, 0.46 * S, 0.012 * S, 1, 2.5), matTrim);
    bustleBase.position.set(0, 0.16 * S, -1.24 * S);
    turretPivot.add(bustleBase);
    makeStrutBetween('bustle_rail_top', [-0.68 * S, 0.46 * S, -1.44 * S], [0.68 * S, 0.46 * S, -1.44 * S], 0.022 * S, matSteel, { parent: turretPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bustle_post_${tag}`, [sgn * 0.68 * S, 0.16 * S, -1.44 * S], [sgn * 0.68 * S, 0.46 * S, -1.44 * S], 0.022 * S, matSteel, { parent: turretPivot });
        makeStrutBetween(`bustle_side_${tag}`, [sgn * 0.68 * S, 0.46 * S, -1.02 * S], [sgn * 0.68 * S, 0.46 * S, -1.44 * S], 0.022 * S, matSteel, { parent: turretPivot });
    }
    const stowageCrate = makeMesh('turret_stowage_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.28 * S, 0.34 * S, 0.02 * S, 2, 2.5)), matTrim);
    stowageCrate.position.set(0.28 * S, 0.31 * S, -1.23 * S);
    const ammoBox = makeMesh('turret_ammo_box', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.28 * S, 0.016 * S, 1, 2.5)), matEra);
    ammoBox.position.set(-0.34 * S, 0.28 * S, -1.23 * S);
    turretPivot.add(stowageCrate, ammoBox);

    // Hero Asymmetry: Commander Cupola + Hinged Hatch (+X Left) & Whip Antenna (-X Right)
    const cupolaGeo = makeLatheProfile([[0, 0], [L.rCupola, 0], [L.rCupola * 0.94, 0.14 * S], [0, 0.14 * S]], 14);
    const cupolaRing = makeMesh('commander_cupola', cupolaGeo, matHull);
    cupolaRing.position.set(0.36 * S, L.turretH + 0.04 * S, -0.18 * S);
    turretPivot.add(cupolaRing);
    cupolaGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [0.36 * S, L.turretH + 0.17 * S, -0.18 * S - L.rCupola * 0.88], {
        role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-110, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-hatchOpen * 1.65, 0, 0] });
    const hatchLidGeo = makeLatheProfile([[0, 0], [L.rCupola * 0.92, 0], [L.rCupola * 0.86, 0.055 * S], [0, 0.055 * S]], 14);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matEra);
    hatchLid.position.set(0, 0, L.rCupola * 0.88);
    const hatchHandle = makeMesh('commander_hatch_handle', makeRoundedBox(0.14 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.4), matSteel);
    hatchHandle.position.set(0, 0.065 * S, L.rCupola * 1.38);
    hatchOffset.add(hatchLid, hatchHandle);
    hatchLidGeo.dispose();

    const citvPod = makeMesh('commander_thermal_sight', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.26 * S, 0.025 * S, 2, 2.5)), matTrim);
    citvPod.position.set(0.42 * S, L.turretH + 0.15 * S, 0.36 * S);
    const citvLens = makeMesh('commander_thermal_lens', makeRoundedBox(0.15 * S, 0.10 * S, 0.035 * S, 0.008 * S, 1, 2.6), matOptic, false);
    citvLens.position.set(0.42 * S, L.turretH + 0.16 * S, 0.485 * S);
    const loaderHatch = makeMesh('loader_hatch', makeRoundedBox(0.42 * S, 0.065 * S, 0.42 * S, 0.018 * S, 1, 2.5), matEra);
    loaderHatch.position.set(-0.38 * S, L.turretH + 0.075 * S, -0.14 * S);
    const gunnerOpticHood = makeMesh('gunner_primary_sight', makeRecessedPanel(0.28 * S, 0.20 * S, 0.30 * S, 0.03 * S, 0.055 * S, 0.012 * S), matHull);
    gunnerOpticHood.position.set(-0.42 * S, L.turretH + 0.12 * S, 0.46 * S);
    const gunnerGlass = makeMesh('gunner_sight_glass', makeRoundedBox(0.18 * S, 0.11 * S, 0.03 * S, 0.006 * S, 1, 2.6), matGlass, false);
    gunnerGlass.position.set(-0.42 * S, L.turretH + 0.12 * S, 0.595 * S);
    turretPivot.add(citvPod, citvLens, loaderHatch, gunnerOpticHood, gunnerGlass);

    const antBase = makeMesh('radio_antenna_base', makeRoundedBox(0.12 * S, 0.12 * S, 0.12 * S, 0.02 * S, 1, 2.4), matSteel);
    antBase.position.set(-0.62 * S, L.turretH + 0.07 * S, -0.82 * S);
    turretPivot.add(antBase);
    makeStrutBetween('radio_whip_antenna', [-0.62 * S, L.turretH + 0.10 * S, -0.82 * S], [-0.68 * S, L.turretH + 1.38 * S, -0.96 * S], [0.016 * S, 0.006 * S], matTrim, { parent: turretPivot });

    // ---- 4. Gun Mantlet, Barrel Pitch & Prismatic Recoil Cannon ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.mantletLocalY, L.mantletLocalZ], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-22, 8] }
    }));

    const mantletShield = makeMesh('gun_mantlet_armor', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.42 * S, 0.34 * S, 0.045 * S, 2, 2.5)), matHull);
    mantletShield.position.set(0, 0, 0.02 * S);
    const coaxMg = makeMesh('coaxial_mg_barrel', makeRoundedBox(0.045 * S, 0.045 * S, 0.36 * S, 0.01 * S, 1, 2.4), matSteel);
    coaxMg.position.set(0.24 * S, 0.02 * S, 0.24 * S);
    barrelPitchPivot.add(mantletShield, coaxMg);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.12 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, 1]
    }));

    const bLen = L.barrelLen;
    const barrelProfile = [
        [0, -0.14 * S],
        [L.rBarrel * 1.48, -0.14 * S],
        [L.rBarrel * 1.48, 0.26 * S],
        [L.rBarrel * 1.18, 0.32 * S],
        [L.rBarrel * 1.12, bLen * 0.36],
        [L.rBarrel * 1.56, bLen * 0.40],
        [L.rBarrel * 1.56, bLen * 0.56],
        [L.rBarrel * 1.02, bLen * 0.60],
        [L.rBarrel * 0.94, bLen * 0.92],
        [L.rBarrel * 1.24, bLen * 0.94],
        [L.rBarrel * 1.24, bLen],
        [L.rBarrel * 0.64, bLen],
        [L.rBarrel * 0.64, bLen - 0.10 * S],
        [0, bLen - 0.10 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const cannonBarrel = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matHull));
    recoilPivot.add(cannonBarrel);
    barrelGeo.dispose();

    const muzzleCollar = makeMesh('muzzle_brake_collar', makeRoundedBox(L.rBarrel * 2.55, L.rBarrel * 2.15, 0.22 * S, 0.018 * S, 2, 2.5), matSteel);
    muzzleCollar.position.set(0, 0, bLen - 0.12 * S);
    const mrsPost = makeMesh('muzzle_reference_sensor', makeRoundedBox(0.028 * S, 0.11 * S, 0.036 * S, 0.006 * S, 1, 2.4), matBrass);
    mrsPost.position.set(0, L.rBarrel * 1.38, bLen - 0.05 * S);
    recoilPivot.add(muzzleCollar, mrsPost);

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.hullBotY + 0.36 * S, 0.92 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, bLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.36 * S, L.turretH + 0.20 * S, 0.14 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addCollider({
        name: 'col_tank_hull', type: 'box', parentNode: chassisPivot,
        center: [0, (L.hullTopY + 0.08 * S) * 0.5, 0],
        halfExtents: [L.totalW * 0.52, (L.hullTopY + 0.08 * S) * 0.5, L.hullL * 0.51],
        layer: 'vehicle'
    });
    addAutoCollider(turretMain, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_tank_barrel', type: 'capsule', parentNode: recoilPivot,
        center: [0, 0, bLen * 0.5], radius: L.rBarrel * 1.5, height: bLen, axis: 'z', layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.trackZFront - L.trackZRear).toFixed(4))
        }
    });
}