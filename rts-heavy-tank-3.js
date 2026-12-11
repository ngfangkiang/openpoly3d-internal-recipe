// Asset: rts_heavy_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'rts_heavy_tank',
    name: 'RTS Heavy Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'heavy_armor'],
    sceneTags: ['rts', 'tank', 'heavy_armor', 'tracked', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_steel', 'cobalt_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.1, min: 3.7, max: 4.6, step: 0.15 },
        dualCannon: { type: 'boolean', group: 'structure', default: false },
        hasSideSkirts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Olive', values: { colorway: 'olive_drab', accentColor: '', hullLength: 4.1, dualCannon: false, hasSideSkirts: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Striker', values: { colorway: 'desert_sand', accentColor: '', hullLength: 3.7, dualCannon: false, hasSideSkirts: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Mammoth Dual-Barrel', values: { colorway: 'cobalt_vanguard', accentColor: '#FF9E2C', hullLength: 4.6, dualCannon: true, hasSideSkirts: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_steel', accentColor: '#00E5FF', hullLength: 4.1, dualCannon: true, hasSideSkirts: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Siege Twin-Gun', values: { colorway: 'desert_sand', accentColor: '#FF3B6B', hullLength: 4.3, dualCannon: true, hasSideSkirts: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_rocket_artillery', 'rts_armored_apc', 'rts_radar_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildTrackAssembly, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_steel', 'cobalt_vanguard'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.7, 4.6, 4.1);
    const dualCannon = Boolean(options.dualCannon);
    const hasSideSkirts = options.hasSideSkirts !== undefined ? Boolean(options.hasSideSkirts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, dualCannon, hasSideSkirts, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { primary: '#4D5E43', secondary: '#364230', metal: '#3B424B', brass: '#C99A44', canvas: '#7B694D', light: '#FF9E2C', decalBg: '#2C3527', decalFg: '#E8D9B5' },
        desert_sand: { primary: '#C6A979', secondary: '#8E7350', metal: '#3E4248', brass: '#D4A24C', canvas: '#6E553B', light: '#00E5FF', decalBg: '#6B5439', decalFg: '#FFF3D6' },
        arctic_steel: { primary: '#B4C0CB', secondary: '#5D6A78', metal: '#323942', brass: '#BFA054', canvas: '#4F5C6A', light: '#00E5FF', decalBg: '#3D4854', decalFg: '#EEF5FB' },
        cobalt_vanguard: { primary: '#345582', secondary: '#233654', metal: '#373F4A', brass: '#D4A24C', canvas: '#545B66', light: '#FF9E2C', decalBg: '#1D2D46', decalFg: '#F2E5C6' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        hullW: 1.66 * S,
        hullBottomY: 0.36 * S,
        hullDeckY: 1.22 * S,
        trackBeltW: 0.58 * S,
        trackBeltThick: 0.085 * S,
        trackCenterX: 1.16 * S,
        trackCenterY: 0.43 * S,
        trackFrontZ: hullLength * 0.42 * S,
        trackRearZ: -hullLength * 0.42 * S,
        rRoadWheel: 0.33 * S,
        rSprocket: 0.36 * S,
        turretBaseY: 1.24 * S,
        turretZ: -0.10 * S,
        turretW: 1.72 * S,
        turretH: 0.66 * S,
        turretL: 1.98 * S,
        turretFrontZ: 0.92 * S,
        barrelLen: (dualCannon ? 2.48 : 2.86) * S,
        rBarrel: (dualCannon ? 0.092 : 0.115) * S,
        barrelSpacingX: dualCannon ? 0.24 * S : 0,
        recoilStroke: 0.34 * S,
        rCupola: 0.27 * S,
        rFuelDrum: 0.19 * S,
        dualCannon,
        hasSideSkirts
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.primary, roughness: 0.54, metalness: 0.14, hdrClearcoat: 0.18, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.secondary, roughness: 0.64, metalness: 0.12, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_tank_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrackBelt = makeMat('mat_track_belt', 'secondary_trim', {
        color: '#23272D', roughness: 0.88, metalness: 0.06, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTrackPad = makeMat('mat_track_pad', 'metal_hardware', {
        color: '#414852', roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_wheel_hub', 'metal_hardware', {
        color: pal.secondary, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matCanvas = makeMat('mat_tank_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_optic_glass', 'glass_clear', {
        color: '#7EC8E3', roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.65, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_tank_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.20, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const decalCheekMat = makeCanvasDecal('decal_tank_chevron', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = pal.decalFg;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 28, w - 48, h - 56);
        ctx.fillStyle = pal.decalFg;
        ctx.beginPath();
        ctx.moveTo(68, h * 0.5);
        ctx.lineTo(136, 56);
        ctx.lineTo(176, 56);
        ctx.lineTo(108, h * 0.5);
        ctx.lineTo(176, h - 56);
        ctx.lineTo(136, h - 56);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 116px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.66, h * 0.52, w * 0.44);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.primary);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.secondary);
        if (matByName.mat_wheel_hub) matByName.mat_wheel_hub.color.set(p.secondary);
        if (matByName.mat_tank_canvas) matByName.mat_tank_canvas.color.set(p.canvas);
        if (matByName.mat_tank_light) {
            matByName.mat_tank_light.color.set(lx);
            setDayEmissive(matByName.mat_tank_light, lx, 0.25);
            setNightEmissive(matByName.mat_tank_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Primary Armored Sloped Hull (axis: 'x' maps 2D (u, v) -> (-w, v, u), u = +Z forward, v = +Y up)
    const hullProfile = [
        [-L.halfL + 0.16 * S, L.hullBottomY],
        [L.halfL - 0.34 * S, L.hullBottomY],
        [L.halfL, L.hullBottomY + 0.42 * S],
        [L.halfL - 0.58 * S, L.hullDeckY],
        [-L.halfL + 0.12 * S, L.hullDeckY + 0.06 * S],
        [-L.halfL, L.hullDeckY - 0.12 * S],
        [-L.halfL - 0.04 * S, L.hullBottomY + 0.24 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullW, 0.045 * S, {
        axis: 'x', cornerRadius: 0.04 * S, bevelSegments: roleProfile.bevelSegments || 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);

    // Lower Glacis Armor Plate & Heavy Tow Shackles
    const glacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.86, 0.14 * S, 0.62 * S, 0.02 * S, 2, 2.4)), matTrim);
    glacisPlate.position.set(0, L.hullBottomY + 0.66 * S, L.halfL - 0.32 * S);
    glacisPlate.rotation.x = 0.68;
    chassisPivot.add(glacisPlate);

    const lowerLip = makeMesh('lower_glacis_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.92, 0.16 * S, 0.18 * S, 0.022 * S, 2, 2.5)), matMetal);
    lowerLip.position.set(0, L.hullBottomY + 0.34 * S, L.halfL - 0.06 * S);
    chassisPivot.add(lowerLip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.11 * S, 0.15 * S, 0.18 * S, 0.025 * S, 2, 2.4), matMetal);
        shackle.position.set(sgn * 0.54 * S, L.hullBottomY + 0.32 * S, L.halfL + 0.05 * S);
        chassisPivot.add(shackle);

        // Armored Headlight Pods + Brush Guards
        const hlBezel = makeMesh(`headlight_pod_${tag}`, makeRecessedPanel(0.24 * S, 0.16 * S, 0.14 * S, 0.024 * S, 0.042 * S, 0.01 * S), matTrim);
        hlBezel.position.set(sgn * 0.68 * S, L.hullDeckY - 0.16 * S, L.halfL - 0.24 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.09 * S, 0.03 * S, 0.01 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.68 * S, L.hullDeckY - 0.16 * S, L.halfL - 0.18 * S);
        chassisPivot.add(hlBezel, hlLens);

        // Rear Convoy Taillights
        const tlBezel = makeMesh(`taillight_pod_${tag}`, makeRecessedPanel(0.20 * S, 0.12 * S, 0.08 * S, 0.018 * S, 0.028 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.66 * S, L.hullDeckY - 0.18 * S, -L.halfL - 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.13 * S, 0.065 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.66 * S, L.hullDeckY - 0.18 * S, -L.halfL - 0.042 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // Driver Armored Periscope Hood (front-center hull deck)
    const driverHood = makeMesh('driver_visor_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.15 * S, 0.34 * S, 0.022 * S, 2, 2.4)), matTrim);
    driverHood.position.set(0, L.hullDeckY + 0.055 * S, L.halfL - 0.72 * S);
    const driverGlass = makeMesh('driver_periscope_glass', makeRoundedBox(0.32 * S, 0.06 * S, 0.04 * S, 0.008 * S, 1, 2.6), matGlass, false);
    driverGlass.position.set(0, L.hullDeckY + 0.068 * S, L.halfL - 0.55 * S);
    chassisPivot.add(driverHood, driverGlass);

    // Rear Engine Deck Louvers & Twin Armored Exhaust Mufflers (Top-down & Back-3/4 Polish)
    const engineDeck = makeMesh('rear_engine_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.88, 0.11 * S, 0.96 * S, 0.02 * S, 2, 2.4)), matTrim);
    engineDeck.position.set(0, L.hullDeckY + 0.065 * S, -L.halfL + 0.62 * S);
    chassisPivot.add(engineDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`engine_louver_${tag}`, makeRecessedPanel(0.54 * S, 0.06 * S, 0.64 * S, 0.032 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }), matMetal);
        louver.position.set(sgn * 0.38 * S, L.hullDeckY + 0.135 * S, -L.halfL + 0.62 * S);
        chassisPivot.add(louver);

        const muffler = makeMesh(`exhaust_muffler_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, 0.42 * S, 0.03 * S, 2, 2.4)), matMetal);
        muffler.position.set(sgn * 0.62 * S, L.hullDeckY - 0.04 * S, -L.halfL - 0.04 * S);
        const exhaustPipeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.24 * S], [0.042 * S, 0.26 * S], [0, 0.26 * S]], lodSeg(10, 8));
        exhaustPipeGeo.rotateX(-Math.PI * 0.5);
        const exhaustPipe = makeMesh(`exhaust_pipe_${tag}`, exhaustPipeGeo, matMetal);
        exhaustPipe.position.set(sgn * 0.62 * S, L.hullDeckY - 0.04 * S, -L.halfL - 0.20 * S);
        chassisPivot.add(muffler, exhaustPipe);
    }

    // Asymmetric Rear Auxiliary Fuel Drum (mounted on rear-right, -X)
    const drumGeo = makeLatheProfile([
        [0, -0.34 * S], [L.rFuelDrum * 0.94, -0.34 * S], [L.rFuelDrum, -0.30 * S],
        [L.rFuelDrum, 0.30 * S], [L.rFuelDrum * 0.94, 0.34 * S], [0, 0.34 * S]
    ], lodSeg(14, 10));
    drumGeo.rotateZ(Math.PI * 0.5);
    const fuelDrum = makeMesh('aux_fuel_drum', drumGeo, matTrim);
    fuelDrum.position.set(-0.26 * S, L.hullBottomY + 0.42 * S, -L.halfL - 0.16 * S);
    chassisPivot.add(fuelDrum);
    for (const dx of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(`fuel_drum_bracket_${dx > 0 ? 'l' : 'r'}`, [-0.26 * S + dx, L.hullBottomY + 0.42 * S, -L.halfL + 0.06 * S], [-0.26 * S + dx, L.hullBottomY + 0.42 * S, -L.halfL - 0.16 * S], 0.032 * S, matMetal, { parent: chassisPivot });
    }

    // Caterpillar Tracks, Road Wheels, Drive Sprockets, Suspension Arms & Side Skirts
    const roadWheelGeo = makeLatheProfile([
        [0, -0.19 * S], [L.rRoadWheel * 0.88, -0.19 * S], [L.rRoadWheel, -0.14 * S],
        [L.rRoadWheel, 0.14 * S], [L.rRoadWheel * 0.88, 0.19 * S], [0, 0.19 * S]
    ], lodSeg(14, 10));
    roadWheelGeo.rotateZ(Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rRoadWheel * 0.42, -0.22 * S], [L.rRoadWheel * 0.46, -0.18 * S],
        [L.rRoadWheel * 0.46, 0.18 * S], [L.rRoadWheel * 0.42, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(10, 8));
    hubCapGeo.rotateZ(Math.PI * 0.5);

    const trackGroups = [];
    const wheelZList = [];
    const wheelCount = 5;
    for (let i = 0; i < wheelCount; i++) {
        const t = i / (wheelCount - 1);
        wheelZList.push(L.trackRearZ + t * (L.trackFrontZ - L.trackRearZ));
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackAsm = markNamedPart(buildTrackAssembly(
            `track_${side}`, chassisPivot, L.trackFrontZ, L.trackRearZ, L.trackCenterY,
            L.rRoadWheel + 0.02 * S, L.trackBeltW, L.trackBeltThick, 14, matTrackBelt, matTrackPad
        ));
        trackAsm.position.x = sgn * L.trackCenterX;
        trackGroups.push(trackAsm);

        // Top Armored Track Fender + Front/Rear Mudguards
        const fender = makeMesh(`track_fender_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackBeltW + 0.10 * S, 0.10 * S, L.length * 0.94, 0.022 * S, 2, 2.4)), matArmor);
        fender.position.set(sgn * L.trackCenterX, L.trackCenterY + L.rRoadWheel + 0.16 * S, 0);
        chassisPivot.add(fender);

        const mudFront = makeMesh(`mudguard_front_${side}`, makeRoundedBox(L.trackBeltW + 0.08 * S, 0.08 * S, 0.34 * S, 0.016 * S, 2, 2.4), matTrim);
        mudFront.position.set(sgn * L.trackCenterX, L.trackCenterY + L.rRoadWheel + 0.08 * S, L.halfL - 0.02 * S);
        mudFront.rotation.x = 0.52;
        const mudRear = makeMesh(`mudguard_rear_${side}`, makeRoundedBox(L.trackBeltW + 0.08 * S, 0.08 * S, 0.30 * S, 0.016 * S, 2, 2.4), matTrim);
        mudRear.position.set(sgn * L.trackCenterX, L.trackCenterY + L.rRoadWheel + 0.08 * S, -L.halfL + 0.02 * S);
        mudRear.rotation.x = -0.48;
        chassisPivot.add(mudFront, mudRear);

        // Road Wheels & Sprockets (front & rear as standard roll pivots)
        for (let i = 0; i < wheelCount; i++) {
            const wz = wheelZList[i];
            const isFront = i === wheelCount - 1;
            const isRear = i === 0;
            const pivotName = isFront ? `wheel_f${side}_pivot` : (isRear ? `wheel_r${side}_pivot` : `wheel_m${i}_${side}_pivot`);
            const wPivot = mountPivotAtLocal(pivotName, chassisPivot, [sgn * L.trackCenterX, L.trackCenterY, wz], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            const wMesh = makeMesh(`road_wheel_${side}_${i}`, roadWheelGeo, matTrackBelt);
            const hMesh = makeMesh(`wheel_hub_${side}_${i}`, hubCapGeo, isFront || isRear ? matMetal : matWheelHub);
            wPivot.add(wMesh, hMesh);

            makeStrutBetween(`susp_arm_${side}_${i}`, [sgn * (L.hullW * 0.44), L.hullBottomY + 0.16 * S, wz], [sgn * L.trackCenterX, L.trackCenterY, wz], 0.055 * S, matMetal, { parent: chassisPivot });
        }

        // Optional ERA Reactive Armor Side Skirts (Structure Knob)
        if (hasSideSkirts) {
            const skirtCount = 4;
            const skirtSpan = L.length * 0.80;
            const blockL = (skirtSpan / skirtCount) - 0.04 * S;
            for (let b = 0; b < skirtCount; b++) {
                const bz = -skirtSpan * 0.5 + (b + 0.5) * (skirtSpan / skirtCount);
                const eraBlock = makeMesh(`era_skirt_${side}_${b}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.36 * S, blockL, 0.018 * S, 2, 2.4)), matTrim);
                eraBlock.position.set(sgn * (L.trackCenterX + L.trackBeltW * 0.5 + 0.045 * S), L.trackCenterY + L.rRoadWheel - 0.06 * S, bz);
                eraBlock.rotation.z = -sgn * 0.08;
                chassisPivot.add(eraBlock);
            }
        }
    }
    roadWheelGeo.dispose();
    hubCapGeo.dispose();

    // =========================================================================
    // TURRET ASSEMBLY (360-degree Yaw -> Barrel Pitch -> Prismatic Recoil)
    // =========================================================================
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const ringGeo = makeLatheProfile([
        [0, -0.05 * S], [0.76 * S, -0.05 * S], [0.80 * S, 0.03 * S], [0.76 * S, 0.08 * S], [0, 0.08 * S]
    ], lodSeg(18, 12));
    turretPivot.add(makeMesh('turret_slew_ring', ringGeo, matMetal));
    ringGeo.dispose();

    // Sculpted Angular Composite Turret Hull (axis: 'x' -> u = +Z, v = +Y)
    const turretSideProfile = [
        [-L.turretL * 0.52, 0.04 * S],
        [L.turretL * 0.44, 0.04 * S],
        [L.turretL * 0.50, L.turretH * 0.56],
        [L.turretL * 0.30, L.turretH],
        [-L.turretL * 0.46, L.turretH * 0.94],
        [-L.turretL * 0.56, L.turretH * 0.48]
    ];
    const turretBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretSideProfile, L.turretW * 0.78, 0.04 * S, {
        axis: 'x', cornerRadius: 0.035 * S, bevelSegments: 2
    }));
    const turretBody = markNamedPart(makeMesh('turret_main_body', turretBodyGeo, matArmor));
    turretPivot.add(turretBody);

    // Sloped Side Cheek Composite Armor Pods + Decals + Smoke Grenade Launchers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.turretH * 0.78, L.turretL * 0.76, 0.03 * S, 2, 2.4, 0.86)), matArmor);
        cheek.position.set(sgn * (L.turretW * 0.42), L.turretH * 0.48, -0.02 * S);
        cheek.rotation.z = sgn * 0.14;
        turretPivot.add(cheek);

        mountSurfaceDecal(`turret_decal_${tag}`, cheek, decalCheekMat, [0.68 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: turretPivot
        });

        // 3-Tube Smoke Discharger Bank
        const smokeBank = makeGroup(`smoke_bank_${tag}`);
        smokeBank.position.set(sgn * (L.turretW * 0.52), L.turretH * 0.56, L.turretL * 0.24);
        smokeBank.rotation.set(-0.38, sgn * 0.42, 0);
        const tubeGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.036 * S, 0.18 * S], [0, 0.18 * S]], 8);
        tubeGeo.rotateX(Math.PI * 0.5);
        for (let k = -1; k <= 1; k++) {
            const sTube = makeMesh(`smoke_tube_${tag}_${k + 1}`, tubeGeo, matMetal);
            sTube.position.set(k * 0.075 * S, Math.abs(k) * 0.02 * S, 0);
            smokeBank.add(sTube);
        }
        tubeGeo.dispose();
        turretPivot.add(smokeBank);
    }

    // Rear Turret Bustle Stowage Rack + Canvas Tarp Roll (Back-3/4 & Top-Down Detail)
    const bustleRack = makeMesh('turret_bustle_rack', makeRecessedPanel(L.turretW * 0.74, 0.34 * S, 0.42 * S, 0.035 * S, 0.18 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    bustleRack.position.set(0, L.turretH * 0.52, -L.turretL * 0.64);
    const tarpGeo = makeLatheProfile([
        [0, -0.44 * S], [0.12 * S, -0.42 * S], [0.13 * S, 0], [0.12 * S, 0.42 * S], [0, 0.44 * S]
    ], lodSeg(12, 8));
    tarpGeo.rotateZ(Math.PI * 0.5);
    const tarpRoll = makeMesh('bustle_tarp_roll', tarpGeo, matCanvas);
    tarpRoll.position.set(0, L.turretH * 0.68, -L.turretL * 0.66);
    const ammoCrate = makeMesh('bustle_ammo_crate', makeRoundedBox(0.36 * S, 0.20 * S, 0.24 * S, 0.016 * S, 2, 2.4), matBrass);
    ammoCrate.position.set(0.32 * S, L.turretH * 0.62, -L.turretL * 0.54);
    turretPivot.add(bustleRack, tarpRoll, ammoCrate);
    tarpGeo.dispose();

    // Asymmetric Commander's Cupola (+X) + Pintle Machine Gun
    const cupolaBaseGeo = makeLatheProfile([
        [0, 0], [L.rCupola, 0], [L.rCupola * 0.94, 0.18 * S], [L.rCupola * 0.84, 0.21 * S], [0, 0.21 * S]
    ], lodSeg(14, 10));
    const cupolaBase = makeMesh('commander_cupola', cupolaBaseGeo, matTrim);
    cupolaBase.position.set(0.36 * S, L.turretH - 0.02 * S, -0.18 * S);
    const cupolaGlass = makeMesh('cupola_vision_ring', makeLatheProfile([
        [0, 0.07 * S], [L.rCupola * 0.99, 0.07 * S], [L.rCupola * 0.97, 0.13 * S], [0, 0.13 * S]
    ], lodSeg(14, 10)), matGlass, false);
    cupolaGlass.position.copy(cupolaBase.position);
    const cupolaHatch = makeMesh('cupola_hatch', makeRoundedBox(0.38 * S, 0.065 * S, 0.38 * S, 0.02 * S, 2, 2.4), matArmor);
    cupolaHatch.position.set(0.36 * S, L.turretH + 0.21 * S, -0.18 * S);
    turretPivot.add(cupolaBase, cupolaGlass, cupolaHatch);
    cupolaBaseGeo.dispose();

    const mgMount = makeMesh('pintle_mg_mount', makeRoundedBox(0.11 * S, 0.16 * S, 0.26 * S, 0.015 * S, 2, 2.4), matMetal);
    mgMount.position.set(0.38 * S, L.turretH + 0.30 * S, 0.02 * S);
    const mgBarrelGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.44 * S], [0, 0.44 * S]], 8);
    mgBarrelGeo.rotateX(Math.PI * 0.5);
    const mgBarrel = makeMesh('pintle_mg_barrel', mgBarrelGeo, matMetal);
    mgBarrel.position.set(0.38 * S, L.turretH + 0.32 * S, 0.14 * S);
    turretPivot.add(mgMount, mgBarrel);
    mgBarrelGeo.dispose();

    // Gunner Thermal Optic Sight (-X front roof) + Asymmetric Whip Antenna (-X rear)
    const opticHousing = makeMesh('gunner_optic_housing', makeRecessedPanel(0.30 * S, 0.20 * S, 0.26 * S, 0.028 * S, 0.05 * S, 0.01 * S), matTrim);
    opticHousing.position.set(-0.36 * S, L.turretH + 0.08 * S, 0.28 * S);
    const opticLens = makeMesh('gunner_optic_lens', makeRoundedBox(0.20 * S, 0.10 * S, 0.03 * S, 0.008 * S, 1, 2.6), matLight, false);
    opticLens.position.set(-0.36 * S, L.turretH + 0.08 * S, 0.39 * S);
    const antBase = makeMesh('antenna_base', makeRoundedBox(0.10 * S, 0.12 * S, 0.10 * S, 0.016 * S, 1, 2.4), matMetal);
    antBase.position.set(-0.56 * S, L.turretH + 0.03 * S, -0.64 * S);
    const antWhipGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.006 * S, 0.96 * S], [0, 0.96 * S]], 6);
    const antWhip = makeMesh('comm_antenna_whip', antWhipGeo, matMetal);
    antWhip.position.set(-0.56 * S, L.turretH + 0.08 * S, -0.64 * S);
    antWhip.rotation.x = -0.10;
    turretPivot.add(opticHousing, opticLens, antBase, antWhip);
    antWhipGeo.dispose();

    // Barrel Pitch Pivot -> Mantlet -> Prismatic Recoil Pivot -> Cannon Barrel(s)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.turretH * 0.48, L.turretFrontZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 8] }
    }));

    const mantletW = dualCannon ? 0.92 * S : 0.64 * S;
    const mantlet = markNamedPart(makeMesh('gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(mantletW, 0.42 * S, 0.38 * S, 0.04 * S, 2, 2.4)), matTrim));
    mantlet.position.set(0, 0, -0.02 * S);
    barrelPitchPivot.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'gun_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilHost = makeOffsetGroup(recoilPivot, 'recoil_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.48, 0],
        [L.rBarrel * 1.44, L.barrelLen * 0.16],
        [L.rBarrel * 1.15, L.barrelLen * 0.20],
        [L.rBarrel * 1.10, L.barrelLen * 0.42],
        [L.rBarrel * 1.42, L.barrelLen * 0.46],
        [L.rBarrel * 1.42, L.barrelLen * 0.64],
        [L.rBarrel * 1.04, L.barrelLen * 0.68],
        [L.rBarrel * 0.96, L.barrelLen],
        [0, L.barrelLen]
    ], lodSeg(14, 10));
    barrelGeo.rotateX(Math.PI * 0.5);

    const barrelOffsetsX = dualCannon ? [-L.barrelSpacingX, L.barrelSpacingX] : [0];
    for (const [idx, bx] of barrelOffsetsX.entries()) {
        const suffix = dualCannon ? (idx === 0 ? '_r' : '_l') : '';
        const barrelMesh = markNamedPart(makeMesh(`main_cannon_barrel${suffix}`, barrelGeo, matMetal));
        barrelMesh.position.set(bx, 0, 0.08 * S);
        const muzzleBrake = makeMesh(`muzzle_brake${suffix}`, bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 2.55, L.rBarrel * 2.25, 0.34 * S, 0.024 * S, 2, 2.4)), matTrim);
        muzzleBrake.position.set(bx, 0, L.barrelLen + 0.14 * S);
        const muzzleBore = makeMesh(`muzzle_bore${suffix}`, makeRoundedBox(L.rBarrel * 1.18, L.rBarrel * 1.18, 0.04 * S, 0.01 * S, 1, 2.4), matMetal);
        muzzleBore.position.set(bx, 0, L.barrelLen + 0.30 * S);
        recoilHost.add(barrelMesh, muzzleBrake, muzzleBore);
    }
    barrelGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.hullBottomY + 0.42 * S, L.halfL * 0.38], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilHost, [0, 0, L.barrelLen + 0.34 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.38 * S, L.turretH + 0.32 * S, 0.02 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider([hullMesh, ...trackGroups], { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretBody, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_tank_barrel', type: 'box', parentNode: barrelPitchPivot,
        center: [0, 0, L.barrelLen * 0.54], halfExtents: [dualCannon ? 0.38 * S : 0.18 * S, 0.18 * S, L.barrelLen * 0.54],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rRoadWheel.toFixed(4)), wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4)) }
    });
}