// Asset: soviet_apocalypse_twin_cannon | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy twin-cannon tracked main battle tank with optional AA missile pods & front ramming dozer.
// Rig: wheeled_vehicle (chassis_pivot -> wheel_fl/fr/rl/rr_pivot + turret_pivot -> barrel_pitch_pivot -> recoil_pivot + commander_hatch_pivot).

export const meta = {
    id: 'soviet_apocalypse_twin_cannon',
    name: 'Soviet Apocalypse Twin Cannon',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'twin_heavy_cannon'],
    sceneTags: ['tank', 'military', 'soviet', 'heavy_armor', 'twin_cannon', 'tracked_vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_guard', options: ['red_guard', 'winter_front', 'iron_curtain'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.95, max: 2.75, step: 0.2 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        hasDozerBlade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Guard Heavy', values: { colorway: 'red_guard', accentColor: '', barrelLength: 2.35, hasMissilePods: true, hasDozerBlade: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Assault', values: { colorway: 'iron_curtain', accentColor: '', barrelLength: 1.95, hasMissilePods: false, hasDozerBlade: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Apocalypse Siege', values: { colorway: 'red_guard', accentColor: '', barrelLength: 2.75, hasMissilePods: true, hasDozerBlade: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Iron Curtain', values: { colorway: 'iron_curtain', accentColor: '#FF3B30', barrelLength: 2.55, hasMissilePods: true, hasDozerBlade: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Winter Breacher', values: { colorway: 'winter_front', accentColor: '#FF9E2C', barrelLength: 2.15, hasMissilePods: false, hasDozerBlade: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['soviet_tesla_coil_tower', 'heavy_armored_apc', 'military_radar_outpost', 'anti_tank_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        buildTrackAssembly, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_guard', 'winter_front', 'iron_curtain'], 'red_guard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.95, 2.75, 2.35);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const hasDozerBlade = options.hasDozerBlade !== undefined ? Boolean(options.hasDozerBlade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasMissilePods, hasDozerBlade, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_guard: { armor: '#4B5842', trim: '#2B302C', red: '#B8292F', wheel: '#3E4838', light: '#FFE4A3' },
        winter_front: { armor: '#DCE3E8', trim: '#39414A', red: '#C93B4B', wheel: '#4A525C', light: '#00E5FF' },
        iron_curtain: { armor: '#2E333B', trim: '#1C2026', red: '#D62828', wheel: '#363C45', light: '#FF4D4D' }
    };
    const pal = PALETTES[colorway] || PALETTES.red_guard;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        hullLen: 4.15 * S,
        hullHalfL: 2.075 * S,
        hullW: 2.10 * S,
        hullBotY: 0.36 * S,
        hullTopY: 1.24 * S,
        rWheel: 0.38 * S,
        rRoadWheel: 0.31 * S,
        trackBeltW: 0.56 * S,
        trackBeltThick: 0.075 * S,
        trackX: 1.26 * S,
        frontSprocketZ: 1.72 * S,
        rearIdlerZ: -1.72 * S,
        turretBaseY: 1.28 * S,
        turretZ: -0.06 * S,
        turretW: 1.88 * S,
        turretH: 0.72 * S,
        turretD: 2.16 * S,
        barrelPitchY: 0.36 * S,
        barrelPitchZ: 0.96 * S,
        barrelSpacingX: 0.32 * S,
        barrelLen: barrelLength * S,
        rBarrelBase: 0.105 * S,
        rBarrelTip: 0.078 * S,
        recoilStroke: 0.34 * S,
        hasMissilePods,
        hasDozerBlade
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', { color: pal.armor, roughness: 0.58, metalness: 0.22, hdrMetalness: 0.38, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.30, hdrMetalness: 0.55, microKind: 'metal' });
    const matTrack = makeMat('mat_tank_track', 'secondary_trim', { color: '#22262B', roughness: 0.86, metalness: 0.14, microKind: 'rubber' });
    const matWheel = makeMat('mat_tank_wheel', 'metal_hardware', { color: pal.wheel, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.72, aoAxis: 'radial_x' });
    const matWheelRubber = makeMat('mat_tank_wheel_rubber', 'secondary_trim', { color: '#1E2126', roughness: 0.88, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x' });
    const matGunMetal = makeMat('mat_tank_gunmetal', 'metal_hardware', { color: '#464E58', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matRed = makeMat('mat_tank_red', 'cloth_accent', { color: pal.red, roughness: 0.46, metalness: 0.14 });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', { color: '#C89B4B', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', { color: '#7BC8E6', roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_tank_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.20, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDecal = makeCanvasDecal('mat_tank_insignia', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#B8292F';
        ctx.fillRect(16, h * 0.42, w - 32, h * 0.16);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(16, h * 0.37, w - 32, h * 0.035);
        ctx.fillRect(16, h * 0.595, w - 32, h * 0.035);
        const cx = w * 0.28;
        const cy = h * 0.50;
        const rOuter = h * 0.31;
        const rInner = rOuter * 0.42;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rr = i % 2 === 0 ? rOuter : rInner;
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = '#D62828';
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#E6B84C';
        ctx.stroke();
        ctx.fillStyle = '#F2EFE9';
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('042', w * 0.48, h * 0.52, w * 0.46);
    }, { width: 512, height: 256, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_guard;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_red) matByName.mat_tank_red.color.set(p.red);
        if (matByName.mat_tank_wheel) matByName.mat_tank_wheel.color.set(p.wheel);
        if (matByName.mat_tank_light) {
            matByName.mat_tank_light.color.set(lx);
            setDayEmissive(matByName.mat_tank_light, lx, 0.25);
            setNightEmissive(matByName.mat_tank_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Sloped Heavy Armored Hull (extruded along X so u -> +Z, v -> +Y)
    const hullProfile = [
        [-L.hullHalfL + 0.16 * S, L.hullBotY],
        [L.hullHalfL - 0.30 * S, L.hullBotY],
        [L.hullHalfL + 0.08 * S, L.hullBotY + 0.34 * S],
        [L.hullHalfL - 0.56 * S, L.hullTopY],
        [-L.hullHalfL + 0.18 * S, L.hullTopY],
        [-L.hullHalfL - 0.06 * S, L.hullTopY - 0.24 * S],
        [-L.hullHalfL - 0.04 * S, L.hullBotY + 0.20 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullW, 0.045 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.04 * S }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const glacisPlate = makeMesh('front_glacis_appliqué', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.84, 0.08 * S, 0.66 * S, 0.018 * S, 2, 2.4)), matTrim);
    glacisPlate.position.set(0, L.hullBotY + 0.62 * S, L.hullHalfL - 0.26 * S);
    glacisPlate.rotation.x = 0.66;
    chassisPivot.add(glacisPlate);

    const driverBezel = makeMesh('driver_viewport_bezel', makeRecessedPanel(0.46 * S, 0.18 * S, 0.10 * S, 0.03 * S, 0.045 * S, 0.008 * S), matTrim);
    driverBezel.position.set(0, L.hullTopY - 0.14 * S, L.hullHalfL - 0.52 * S);
    driverBezel.rotation.x = -0.35;
    const driverGlass = makeMesh('driver_viewport_glass', makeRoundedBox(0.36 * S, 0.095 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlass, false);
    driverGlass.position.set(0, L.hullTopY - 0.14 * S, L.hullHalfL - 0.49 * S);
    driverGlass.rotation.x = -0.35;
    chassisPivot.add(driverBezel, driverGlass);

    // Rear Engine Deck Louvers, Exhausts & External Soviet Fuel Drums
    const engineGrille = makeMesh('rear_engine_louver', makeRecessedPanel(1.36 * S, 0.09 * S, 0.86 * S, 0.06 * S, 0.045 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
    engineGrille.position.set(0, L.hullTopY + 0.02 * S, -1.36 * S);
    chassisPivot.add(engineGrille);

    const rDrum = 0.21 * S;
    const drumGeo = makeLatheProfile([
        [0, -0.38 * S], [rDrum * 0.92, -0.38 * S], [rDrum, -0.34 * S],
        [rDrum, -0.14 * S], [rDrum * 1.06, -0.12 * S], [rDrum, -0.10 * S],
        [rDrum, 0.10 * S], [rDrum * 1.06, 0.12 * S], [rDrum, 0.14 * S],
        [rDrum, 0.34 * S], [rDrum * 0.92, 0.38 * S], [0, 0.38 * S]
    ], 12);
    drumGeo.rotateZ(Math.PI * 0.5);
    const exhaustGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.075 * S, 0.04 * S], [0.075 * S, 0.28 * S], [0.052 * S, 0.28 * S], [0.052 * S, 0.20 * S], [0, 0.20 * S]], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = makeMesh(`rear_fuel_drum_${tag}`, drumGeo, matArmor);
        drum.position.set(sgn * 0.48 * S, L.hullTopY - 0.12 * S, -L.hullHalfL - 0.20 * S);
        chassisPivot.add(drum);
        makeStrutBetween(`fuel_drum_bracket_${tag}`, [sgn * 0.48 * S, L.hullTopY - 0.24 * S, -L.hullHalfL + 0.06 * S], [sgn * 0.48 * S, L.hullTopY - 0.12 * S, -L.hullHalfL - 0.20 * S], 0.036 * S, matTrim, { parent: chassisPivot });

        const muffler = makeMesh(`exhaust_muffler_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.56 * S, 0.025 * S, 2, 2.4)), matTrim);
        muffler.position.set(sgn * 0.84 * S, L.hullTopY + 0.06 * S, -1.56 * S);
        const pipe = makeMesh(`exhaust_pipe_${tag}`, exhaustGeo, matGunMetal);
        pipe.position.set(sgn * 0.84 * S, L.hullTopY + 0.08 * S, -1.82 * S);
        chassisPivot.add(muffler, pipe);

        const hlHousing = makeMesh(`headlight_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.18 * S, 0.02 * S, 2, 2.4)), matTrim);
        hlHousing.position.set(sgn * 0.82 * S, L.hullTopY - 0.10 * S, L.hullHalfL - 0.44 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.15 * S, 0.10 * S, 0.04 * S, 0.01 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.82 * S, L.hullTopY - 0.10 * S, L.hullHalfL - 0.34 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.09 * S, 0.04 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.86 * S, L.hullTopY - 0.26 * S, -L.hullHalfL - 0.04 * S);
        const towHook = makeMesh(`front_tow_hook_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 0.22 * S, 0.02 * S, 2, 2.4)), matBrass);
        towHook.position.set(sgn * 0.68 * S, L.hullBotY + 0.28 * S, L.hullHalfL + 0.06 * S);
        chassisPivot.add(hlHousing, hlLens, tlLens, towHook);
    }
    drumGeo.dispose();
    exhaustGeo.dispose();

    // 2. Heavy Twin Track Assemblies, Sponson Armor Skirts & Road Wheels
    const sprocketGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rWheel * 0.88, -0.22 * S], [L.rWheel * 0.94, -0.14 * S],
        [L.rWheel * 0.72, -0.12 * S], [L.rWheel * 0.72, 0.12 * S],
        [L.rWheel * 0.94, 0.14 * S], [L.rWheel * 0.88, 0.22 * S], [0, 0.22 * S]
    ], 12);
    sprocketGeo.rotateZ(Math.PI * 0.5);
    const roadWheelGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rRoadWheel * 0.84, -0.18 * S], [L.rRoadWheel * 0.84, 0.18 * S], [0, 0.18 * S]
    ], 12);
    roadWheelGeo.rotateZ(Math.PI * 0.5);
    const roadRimGeo = makeLatheProfile([
        [L.rRoadWheel * 0.82, -0.16 * S], [L.rRoadWheel, -0.16 * S], [L.rRoadWheel, 0.16 * S], [L.rRoadWheel * 0.82, 0.16 * S]
    ], 12);
    roadRimGeo.rotateZ(Math.PI * 0.5);

    makeStrutBetween('axle_bridge_front', [-L.trackX, L.rWheel, L.frontSprocketZ], [L.trackX, L.rWheel, L.frontSprocketZ], 0.08 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('axle_bridge_rear', [-L.trackX, L.rWheel, L.rearIdlerZ], [L.trackX, L.rWheel, L.rearIdlerZ], 0.08 * S, matTrim, { parent: chassisPivot });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackHost = makeGroup(`track_pod_${side}`);
        trackHost.position.set(sgn * L.trackX, 0, 0);
        chassisPivot.add(trackHost);

        buildTrackAssembly(
            `track_belt_${side}`, trackHost,
            L.frontSprocketZ, L.rearIdlerZ, L.rWheel, L.rWheel,
            L.trackBeltW, L.trackBeltThick, 12, matTrack, matTrim
        );

        const skirt = markNamedPart(makeMesh(`side_armor_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * S, 4.18 * S, 0.025 * S, 2, 2.4)), matArmor));
        skirt.position.set(sgn * (L.trackX + L.trackBeltW * 0.52), L.rWheel + 0.34 * S, 0);
        const topGuard = makeMesh(`track_top_guard_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackBeltW + 0.14 * S, 0.12 * S, 4.24 * S, 0.02 * S, 2, 2.4)), matTrim);
        topGuard.position.set(sgn * L.trackX, L.rWheel * 2 + L.trackBeltThick + 0.05 * S, 0);
        const redStripe = makeMesh(`skirt_red_trim_${side}`, makeRoundedBox(0.04 * S, 0.10 * S, 3.80 * S, 0.008 * S, 1, 2.5), matRed);
        redStripe.position.set(sgn * (L.trackX + L.trackBeltW * 0.52 + 0.065 * S), L.rWheel + 0.42 * S, 0);
        chassisPivot.add(skirt, topGuard, redStripe);

        for (const [endTag, zPos] of [['f', L.frontSprocketZ], ['r', L.rearIdlerZ]]) {
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${endTag}${side}_pivot`, chassisPivot, [sgn * L.trackX, L.rWheel, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            wPivot.add(makeMesh(`sprocket_${endTag}${side}`, sprocketGeo, matWheel));
        }

        const roadZs = [-1.08 * S, -0.36 * S, 0.36 * S, 1.08 * S];
        for (const [idx, zPos] of roadZs.entries()) {
            const rwHub = makeMesh(`road_wheel_hub_${side}_${idx}`, roadWheelGeo, matWheel);
            rwHub.position.set(sgn * L.trackX, L.rRoadWheel + L.trackBeltThick * 0.85, zPos);
            const rwTire = makeMesh(`road_wheel_rim_${side}_${idx}`, roadRimGeo, matWheelRubber);
            rwTire.position.set(sgn * L.trackX, L.rRoadWheel + L.trackBeltThick * 0.85, zPos);
            chassisPivot.add(rwHub, rwTire);
        }
    }
    sprocketGeo.dispose();
    roadWheelGeo.dispose();
    roadRimGeo.dispose();

    // Optional Front Spiked Ramming Dozer Blade
    if (L.hasDozerBlade) {
        const blade = markNamedPart(makeMesh('front_dozer_blade', bakeConvexEdgeHighlight(makeRoundedBox(2.96 * S, 0.56 * S, 0.16 * S, 0.025 * S, 2, 2.4)), matTrim));
        blade.position.set(0, 0.42 * S, L.hullHalfL + 0.42 * S);
        blade.rotation.x = -0.26;
        chassisPivot.add(blade);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`dozer_arm_${tag}`, [sgn * 0.82 * S, 0.50 * S, L.hullHalfL - 0.10 * S], [sgn * 0.88 * S, 0.44 * S, L.hullHalfL + 0.38 * S], 0.065 * S, matGunMetal, { parent: chassisPivot });
        }
        const toothX = [-1.12 * S, -0.38 * S, 0.38 * S, 1.12 * S];
        for (const [idx, tx] of toothX.entries()) {
            const tooth = makeMesh(`dozer_tooth_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.28 * S, 0.015 * S, 1, 2.2)), matRed);
            tooth.position.set(tx, 0.22 * S, L.hullHalfL + 0.52 * S);
            tooth.rotation.x = 0.24;
            chassisPivot.add(tooth);
        }
    }

    // 3. Heavy Cast-Armor Rotating Turret
    const turretRing = makeMesh('turret_slew_ring', makeLatheProfile([
        [0, 0], [0.84 * S, 0], [0.88 * S, 0.04 * S], [0.84 * S, 0.12 * S], [0, 0.12 * S]
    ], 16), matTrim);
    turretRing.position.set(0, L.hullTopY - 0.03 * S, L.turretZ);
    chassisPivot.add(turretRing);

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretMain = markNamedPart(makeMesh('turret_cast_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.09 * S, 2, 2.3, 0.84)), matArmor));
    turretMain.position.set(0, L.turretH * 0.5, -0.06 * S);
    const turretBustle = makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.78, L.turretH * 0.74, 0.62 * S, 0.06 * S, 2, 2.4)), matTrim);
    turretBustle.position.set(0, L.turretH * 0.52, -L.turretD * 0.5 - 0.18 * S);
    const turretRoofCap = makeMesh('turret_roof_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.74, 0.09 * S, L.turretD * 0.74, 0.025 * S, 2, 2.5)), matArmor);
    turretRoofCap.position.set(0, L.turretH + 0.02 * S, -0.08 * S);
    turretPivot.add(turretMain, turretBustle, turretRoofCap);

    // Side Cheek Armor Plates + 512px Soviet Red Star Tactical Insignia Decals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * S, 1.32 * S, 0.022 * S, 2, 2.4)), matArmor);
        cheek.position.set(sgn * (L.turretW * 0.49), L.turretH * 0.48, -0.06 * S);
        turretPivot.add(cheek);
        mountSurfaceDecal(`turret_insignia_${tag}`, cheek, matDecal, [0.92 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: turretPivot
        });
    }

    // Asymmetric Commander Cupola (+X) with Hinged Hatch + Loader Hatch & Whip Antenna (-X)
    const rCupola = 0.29 * S;
    const cupolaBase = makeMesh('commander_cupola', makeLatheProfile([
        [0, 0], [rCupola * 1.06, 0], [rCupola, 0.04 * S], [rCupola, 0.22 * S], [rCupola * 0.90, 0.25 * S], [0, 0.25 * S]
    ], 12), matTrim);
    cupolaBase.position.set(0.42 * S, L.turretH + 0.04 * S, -0.26 * S);
    const cupolaOptic = makeMesh('cupola_periscope_glass', makeRoundedBox(0.24 * S, 0.08 * S, 0.06 * S, 0.01 * S, 1, 2.5), matGlass, false);
    cupolaOptic.position.set(0.42 * S, L.turretH + 0.18 * S, -0.26 * S + rCupola - 0.01 * S);
    turretPivot.add(cupolaBase, cupolaOptic);

    const hatchPivot = markNamedPart(mountPivotAtLocal('commander_hatch_pivot', turretPivot, [0.42 * S, L.turretH + 0.29 * S, -0.26 * S - rCupola * 0.85], {
        role: 'hatch_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
    }));
    const hatchOff = makeOffsetGroup(hatchPivot, 'commander_hatch_offset', { rot: [0, 0, 0] });
    const hatchLid = makeMesh('commander_hatch_lid', makeLatheProfile([
        [0, 0], [rCupola * 0.96, 0], [rCupola * 0.92, 0.06 * S], [0, 0.075 * S]
    ], 12), matArmor);
    hatchLid.position.set(0, 0, rCupola * 0.85);
    hatchOff.add(hatchLid);

    const loaderHatch = makeMesh('loader_hatch_lid', makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.22 * S, 0.06 * S], [0, 0.07 * S]
    ], 12), matTrim);
    loaderHatch.position.set(-0.42 * S, L.turretH + 0.05 * S, -0.26 * S);
    const antennaMast = makeMesh('turret_whip_antenna', makeTaperedTube([
        [-0.58 * S, L.turretH + 0.04 * S, -0.84 * S],
        [-0.60 * S, L.turretH + 0.72 * S, -0.92 * S],
        [-0.63 * S, L.turretH + 1.38 * S, -1.04 * S]
    ], [0.024 * S, 0.014 * S, 0.006 * S], 10, 6), matGunMetal);
    turretPivot.add(loaderHatch, antennaMast);

    // Optional Twin Side-Mounted AA Missile Pods (Iconic Apocalypse Tank Weaponry)
    if (L.hasMissilePods) {
        const warheadGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.058 * S, 0.14 * S], [0.032 * S, 0.24 * S], [0, 0.29 * S]
        ], 8);
        warheadGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podGroup = makeGroup(`aa_missile_pod_${tag}`);
            podGroup.position.set(sgn * (L.turretW * 0.58 + 0.14 * S), L.turretH * 0.74, -0.58 * S);
            podGroup.rotation.x = -0.34;
            turretPivot.add(podGroup);

            const podBody = markNamedPart(makeMesh(`missile_pod_box_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.38 * S, 0.72 * S, 0.03 * S, 2, 2.4)), matTrim));
            const podFace = makeMesh(`missile_pod_face_${tag}`, makeRecessedPanel(0.32 * S, 0.32 * S, 0.08 * S, 0.025 * S, 0.04 * S, 0.008 * S), matArmor);
            podFace.position.set(0, 0, 0.34 * S);
            podGroup.add(podBody, podFace);

            const cellCoords = [[-0.085 * S, 0.085 * S], [0.085 * S, 0.085 * S], [-0.085 * S, -0.085 * S], [0.085 * S, -0.085 * S]];
            for (const [idx, [cx, cy]] of cellCoords.entries()) {
                const warhead = makeMesh(`missile_warhead_${tag}_${idx}`, warheadGeo, matRed);
                warhead.position.set(cx, cy, 0.26 * S);
                podGroup.add(warhead);
            }
            makeStrutBetween(`missile_pod_pylon_${tag}`, [sgn * (L.turretW * 0.42), L.turretH * 0.62, -0.56 * S], [sgn * (L.turretW * 0.58 + 0.08 * S), L.turretH * 0.72, -0.58 * S], 0.055 * S, matGunMetal, { parent: turretPivot });
        }
        warheadGeo.dispose();
    }

    // 4. Twin 155mm Heavy Cannons (barrel_pitch_pivot -> recoil_pivot)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.barrelPitchY, L.barrelPitchZ], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-26, 6] }
    }));

    const mantlet = markNamedPart(makeMesh('twin_gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, 0.44 * S, 0.46 * S, 0.05 * S, 2, 2.4)), matTrim));
    mantlet.position.set(0, 0, 0.04 * S);
    barrelPitchPivot.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrelBase * 1.24, 0],
        [L.rBarrelBase * 1.24, 0.36 * S],
        [L.rBarrelBase, 0.42 * S],
        [L.rBarrelBase * 0.94, L.barrelLen * 0.46],
        [L.rBarrelBase * 1.28, L.barrelLen * 0.49],
        [L.rBarrelBase * 1.28, L.barrelLen * 0.64],
        [L.rBarrelTip * 1.06, L.barrelLen * 0.67],
        [L.rBarrelTip, L.barrelLen - 0.24 * S],
        [L.rBarrelTip * 1.38, L.barrelLen - 0.22 * S],
        [L.rBarrelTip * 1.38, L.barrelLen],
        [L.rBarrelTip * 0.64, L.barrelLen],
        [L.rBarrelTip * 0.64, L.barrelLen - 0.18 * S],
        [0, L.barrelLen - 0.18 * S]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);

    const recupGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.68 * S], [0.036 * S, 0.72 * S], [0, 0.72 * S]
    ], 10);
    recupGeo.rotateX(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bx = sgn * L.barrelSpacingX;
        const barrel = markNamedPart(makeMesh(`heavy_cannon_barrel_${side}`, barrelGeo, matGunMetal));
        barrel.position.set(bx, 0.02 * S, 0.16 * S);
        const recup = makeMesh(`recoil_recuperator_${side}`, recupGeo, matBrass);
        recup.position.set(bx, -0.11 * S, 0.16 * S);
        const muzzleBand = makeMesh(`muzzle_crimson_band_${side}`, makeRoundedBox(L.rBarrelTip * 2.95, L.rBarrelTip * 2.2, 0.14 * S, 0.015 * S, 1, 2.5), matRed);
        muzzleBand.position.set(bx, 0.02 * S, 0.16 * S + L.barrelLen - 0.12 * S);
        recoilPivot.add(barrel, recup, muzzleBand);
    }
    barrelGeo.dispose();
    recupGeo.dispose();

    // 5. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.hullBotY + 0.42 * S, 0.82 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0.02 * S, 0.16 * S + L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.42 * S, L.turretH + 0.30 * S, 0.12 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addCollider({
        name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, 0.64 * S, 0], halfExtents: [L.trackX + L.trackBeltW * 0.58, 0.64 * S, L.hullHalfL + (L.hasDozerBlade ? 0.28 * S : 0.08 * S)]
    });
    addCollider({
        name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle',
        center: [0, L.turretH * 0.52, -0.18 * S], halfExtents: [L.turretW * (L.hasMissilePods ? 0.74 : 0.54), L.turretH * 0.58, L.turretD * 0.62]
    });
    addCollider({
        name: 'col_twin_barrels', type: 'box', parentNode: recoilPivot, layer: 'vehicle',
        center: [0, 0.02 * S, 0.16 * S + L.barrelLen * 0.5], halfExtents: [L.barrelSpacingX + L.rBarrelBase * 1.4, 0.18 * S, L.barrelLen * 0.5]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontSprocketZ - L.rearIdlerZ).toFixed(4))
        }
    });
}