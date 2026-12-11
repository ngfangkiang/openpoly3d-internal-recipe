// Asset: rts_siege_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Tracked heavy RTS siege tank with 4 fold-out hydraulic stabilizer outriggers,
// elevated 360-degree armored turret, recoiling siege shock cannon, and modular ERA armor.

export const meta = {
    id: 'rts_siege_tank',
    name: 'RTS Siege Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'articulated_turret', 'deployable_outriggers'],
    sceneTags: ['tank', 'siege', 'rts', 'military', 'tracked', 'armored'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_steel', options: ['terran_steel', 'olive_vanguard', 'desert_storm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.85, step: 0.25 },
        hasReactiveArmor: { type: 'boolean', group: 'structure', default: true },
        siegeDeploy: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terran Standard', values: { colorway: 'terran_steel', accentColor: '', barrelLength: 2.35, hasReactiveArmor: true, siegeDeploy: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Assault', values: { colorway: 'olive_vanguard', accentColor: '', barrelLength: 1.85, hasReactiveArmor: false, siegeDeploy: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Full Siege Deployed', values: { colorway: 'terran_steel', accentColor: '', barrelLength: 2.85, hasReactiveArmor: true, siegeDeploy: 1.0, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Artillery Ops', values: { colorway: 'terran_steel', accentColor: '#00E5FF', barrelLength: 2.35, hasReactiveArmor: true, siegeDeploy: 0.75, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Recon Mode', values: { colorway: 'desert_storm', accentColor: '#FF9E2C', barrelLength: 2.6, hasReactiveArmor: false, siegeDeploy: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_command_bunker', 'armored_supply_apc', 'mobile_radar_truck', 'heavy_combat_mech'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        buildTrackAssembly, buildElevatedTurret,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_steel', 'olive_vanguard', 'desert_storm'], 'terran_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.85, 2.85, 2.35);
    const hasReactiveArmor = options.hasReactiveArmor !== undefined ? Boolean(options.hasReactiveArmor) : true;
    const siegeDeploy = clamp(options.siegeDeploy, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasReactiveArmor, siegeDeploy, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terran_steel: { hull: '#5A6776', armorAlt: '#38414C', trim: '#252B33', frame: '#48525E', brass: '#D4A24C', stripe: '#E8A832', light: '#00E5FF' },
        olive_vanguard: { hull: '#4F6347', armorAlt: '#354330', trim: '#232A22', frame: '#464E44', brass: '#C89B42', stripe: '#E2B448', light: '#FF9E2C' },
        desert_storm: { hull: '#B9A179', armorAlt: '#7C6A4E', trim: '#2C2721', frame: '#554E45', brass: '#D4A24C', stripe: '#C93B4B', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_steel;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        hullLen: 3.86 * S,
        hullW: 1.64 * S,
        hullBotY: 0.34 * S,
        hullTopY: 1.18 * S,
        rWheel: 0.34 * S,
        rRoller: 0.25 * S,
        trackW: 0.56 * S,
        trackOffsetX: 1.12 * S,
        zTrackFront: 1.48 * S,
        zTrackRear: -1.48 * S,
        turretZ: -0.14 * S,
        turretW: 1.66 * S,
        turretH: 0.64 * S,
        turretLen: 1.96 * S,
        barrelLen: barrelLength * S,
        rBarrelBase: 0.115 * S,
        rBarrelTip: 0.072 * S,
        rCupola: 0.26 * S,
        hasReactiveArmor,
        siegeDeploy
    });

    const matHull = makeMat('mat_tank_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.44, microKind: 'panel_lines'
    });
    const matArmorAlt = makeMat('mat_tank_armor_alt', 'secondary_trim', {
        color: pal.armorAlt, roughness: 0.54, metalness: 0.28, hdrMetalness: 0.52, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.14, microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_tank_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_tank_chrome', 'metal_hardware', {
        color: '#C8D3DE', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTrack = makeMat('mat_tank_track', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'secondary_trim', {
        color: '#343B44', roughness: 0.76, metalness: 0.22
    });
    const matWheelTire = makeMat('mat_tank_wheel_tire', 'secondary_trim', {
        color: '#1F2329', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelRim = makeMat('mat_tank_wheel_rim', 'metal_hardware', {
        color: pal.frame, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_tank_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalUnitMat = makeCanvasDecal('decal_unit_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(28, 36);
        ctx.lineTo(116, 36);
        ctx.lineTo(156, h * 0.5);
        ctx.lineTo(116, h - 36);
        ctx.lineTo(28, h - 36);
        ctx.lineTo(68, h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 118px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SG-04', 178, h * 0.52, w - 200);
        ctx.strokeStyle = 'rgba(238, 245, 251, 0.72)';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08 });

    const decalHazardMat = makeCanvasDecal('decal_hazard_stripe', (ctx, w, h) => {
        ctx.fillStyle = '#22262C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E8A832';
        for (let x = -h; x < w + h; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 32, h);
            ctx.lineTo(x + 32 + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#181B20';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 128, roughness: 0.58, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_steel;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tank_hull) matByName.mat_tank_hull.color.set(p.hull);
        if (matByName.mat_tank_armor_alt) matByName.mat_tank_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
        if (matByName.mat_tank_wheel_rim) matByName.mat_tank_wheel_rim.color.set(p.frame);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_tank_light) {
            matByName.mat_tank_light.color.set(lx);
            setDayEmissive(matByName.mat_tank_light, lx, 0.32);
            setNightEmissive(matByName.mat_tank_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullProfile = [
        [-L.hullLen * 0.48, L.hullBotY + 0.08 * S],
        [-L.hullLen * 0.42, L.hullBotY],
        [L.hullLen * 0.38, L.hullBotY],
        [L.hullLen * 0.50, L.hullBotY + 0.24 * S],
        [L.hullLen * 0.44, L.hullTopY - 0.14 * S],
        [L.hullLen * 0.24, L.hullTopY],
        [-L.hullLen * 0.44, L.hullTopY],
        [-L.hullLen * 0.50, L.hullTopY - 0.22 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullW, 0.032 * S, {
        axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);

    const upperDeck = makeMesh('hull_upper_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.94, 0.08 * S, L.hullLen * 0.66, 0.018 * S, 2, 2.5)), matArmorAlt);
    upperDeck.position.set(0, L.hullTopY - 0.01 * S, -0.22 * S);
    chassisPivot.add(upperDeck);

    const bellyPlate = makeMesh('hull_belly_plate', makeRoundedBox(L.hullW * 0.92, 0.10 * S, L.hullLen * 0.78, 0.016 * S, 2, 2.5), matTrim);
    bellyPlate.position.set(0, L.hullBotY + 0.03 * S, -0.04 * S);
    chassisPivot.add(bellyPlate);

    const driverHood = makeMesh('driver_viewport_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.16 * S, 0.34 * S, 0.022 * S, 2, 2.4)), matArmorAlt);
    driverHood.position.set(0, L.hullTopY + 0.03 * S, 1.18 * S);
    const driverVisor = makeMesh('driver_periscope_glass', makeRoundedBox(0.36 * S, 0.072 * S, 0.06 * S, 0.012 * S, 1, 2.6), matGlass, false);
    driverVisor.position.set(0, L.hullTopY + 0.045 * S, 1.34 * S);
    chassisPivot.add(driverHood, driverVisor);

    const frontBumper = makeMesh('front_ram_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.96, 0.18 * S, 0.22 * S, 0.024 * S, 2, 2.4)), matFrame);
    frontBumper.position.set(0, L.hullBotY + 0.24 * S, L.hullLen * 0.49);
    chassisPivot.add(frontBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.085 * S, 0.13 * S, 0.15 * S, 0.016 * S, 1, 2.5), matBrass);
        shackle.position.set(sgn * 0.56 * S, L.hullBotY + 0.22 * S, L.hullLen * 0.52);

        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.14 * S, 0.09 * S, 0.022 * S, 0.04 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, L.hullTopY - 0.24 * S, L.hullLen * 0.455);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.075 * S, 0.025 * S, 0.008 * S, 1, 2.8), matLight, false);
        hlLens.position.set(sgn * 0.64 * S, L.hullTopY - 0.24 * S, L.hullLen * 0.455 + 0.036 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.12 * S, 0.08 * S, 0.020 * S, 0.034 * S, 0.007 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.60 * S, L.hullTopY - 0.24 * S, -L.hullLen * 0.485);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.064 * S, 0.022 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.60 * S, L.hullTopY - 0.24 * S, -L.hullLen * 0.485 - 0.032 * S);

        const radBay = makeMesh(`engine_radiator_${tag}`, makeRecessedPanel(0.56 * S, 0.07 * S, 0.72 * S, 0.032 * S, 0.038 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        radBay.position.set(sgn * 0.40 * S, L.hullTopY + 0.032 * S, -1.36 * S);

        chassisPivot.add(shackle, hlBezel, hlLens, tlBezel, tlLens, radBay);
    }

    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0.015 * S], [0.105 * S, 0.14 * S], [0.105 * S, 0.46 * S],
        [0.068 * S, 0.50 * S], [0.068 * S, 0.62 * S], [0, 0.62 * S]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const muffler = makeMesh(`exhaust_muffler_${tag}`, mufflerGeo, matFrame);
        muffler.position.set(sgn * 0.52 * S, L.hullTopY - 0.40 * S, -L.hullLen * 0.42);
        chassisPivot.add(muffler);
    }
    mufflerGeo.dispose();

    const rearBulkhead = makeMesh('rear_engine_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.92, 0.36 * S, 0.14 * S, 0.020 * S, 2, 2.5)), matArmorAlt);
    rearBulkhead.position.set(0, L.hullBotY + 0.26 * S, -L.hullLen * 0.475);
    chassisPivot.add(rearBulkhead);
    mountSurfaceDecal('decal_rear_hazard', rearBulkhead, decalHazardMat, [0.96 * S, 0.20 * S], { face: '-z', surfaceOffset: 0.005 });

    const driveWheelGeo = makeLatheProfile([
        [0, -L.trackW * 0.42], [L.rWheel * 0.92, -L.trackW * 0.42], [L.rWheel * 0.96, -L.trackW * 0.30],
        [L.rWheel * 0.96, L.trackW * 0.30], [L.rWheel * 0.92, L.trackW * 0.42], [0, L.trackW * 0.42]
    ], 14);
    driveWheelGeo.rotateZ(Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([
        [0, -L.trackW * 0.47], [L.rWheel * 0.52, -L.trackW * 0.47], [L.rWheel * 0.58, -L.trackW * 0.36],
        [L.rWheel * 0.58, L.trackW * 0.36], [L.rWheel * 0.52, L.trackW * 0.47], [0, L.trackW * 0.47]
    ], 12);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    const rollerGeo = makeLatheProfile([
        [0, -L.trackW * 0.38], [L.rRoller, -L.trackW * 0.38], [L.rRoller, L.trackW * 0.38], [0, L.trackW * 0.38]
    ], 12);
    rollerGeo.rotateZ(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackX = sgn * L.trackOffsetX;
        const trackAsm = markNamedPart(buildTrackAssembly(
            `track_${side}`, chassisPivot, L.zTrackFront, L.zTrackRear, L.rWheel, L.rWheel,
            L.trackW, 0.055 * S, 12, matTrack, matTrackPad
        ));
        trackAsm.position.x = trackX;

        const fender = makeMesh(`track_fender_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + 0.10 * S, 0.14 * S, 3.32 * S, 0.022 * S, 2, 2.5)), matHull);
        fender.position.set(trackX, L.rWheel * 2 + 0.13 * S, 0);
        const sponson = makeMesh(`track_sponson_${side}`, makeRoundedBox(0.32 * S, 0.34 * S, 2.90 * S, 0.020 * S, 2, 2.5), matArmorAlt);
        sponson.position.set(sgn * (L.hullW * 0.5 + 0.08 * S), L.rWheel + 0.16 * S, 0);
        chassisPivot.add(fender, sponson);

        for (const [axleTag, zPos] of [['f', L.zTrackFront], ['r', L.zTrackRear]]) {
            makeStrutBetween(`track_axle_${axleTag}${side}`, [sgn * L.hullW * 0.42, L.rWheel, zPos], [trackX, L.rWheel, zPos], 0.068 * S, matFrame, { parent: chassisPivot });
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [trackX, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            wPivot.add(
                makeMesh(`sprocket_drum_${axleTag}${side}`, driveWheelGeo, matWheelTire),
                makeMesh(`sprocket_hub_${axleTag}${side}`, hubCapGeo, matWheelRim)
            );
        }

        for (let i = 0; i < 3; i++) {
            const zMid = (-0.82 + i * 0.82) * S;
            const roller = makeMesh(`bogie_roller_${side}_${i}`, rollerGeo, matWheelRim);
            roller.position.set(trackX, L.rRoller + 0.05 * S, zMid);
            chassisPivot.add(roller);
            makeStrutBetween(`bogie_arm_${side}_${i}`, [sgn * L.hullW * 0.42, L.rWheel + 0.04 * S, zMid], [trackX, L.rRoller + 0.05 * S, zMid], 0.042 * S, matFrame, { parent: chassisPivot });
        }

        if (L.hasReactiveArmor) {
            for (let i = 0; i < 4; i++) {
                const zBlock = (-1.14 + i * 0.76) * S;
                const skirt = makeMesh(`era_skirt_${side}_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.34 * S, 0.66 * S, 0.016 * S, 2, 2.5)), matArmorAlt);
                skirt.position.set(sgn * (L.trackOffsetX + L.trackW * 0.5 + 0.055 * S), L.rWheel + 0.24 * S, zBlock);
                chassisPivot.add(skirt);
            }
        }
    }
    driveWheelGeo.dispose();
    hubCapGeo.dispose();
    rollerGeo.dispose();

    if (L.hasReactiveArmor) {
        for (let i = -1; i <= 1; i++) {
            const eraGlacis = makeMesh(`era_glacis_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.14 * S, 0.26 * S, 0.016 * S, 2, 2.4)), matArmorAlt);
            eraGlacis.position.set(i * 0.48 * S, L.hullBotY + 0.50 * S, L.hullLen * 0.455);
            eraGlacis.rotation.x = 0.52;
            chassisPivot.add(eraGlacis);
        }
    }

    const outriggerArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.72 * S, 0.022 * S, 2, 2.5));
    const outriggerSpadeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.12 * S, 0.34 * S, 0.018 * S, 2, 2.5));
    const outriggerSpecs = [
        ['fl', 1, 1, L.trackOffsetX + L.trackW * 0.46, 1.56 * S],
        ['fr', -1, 1, -(L.trackOffsetX + L.trackW * 0.46), 1.56 * S],
        ['rl', 1, -1, L.trackOffsetX + L.trackW * 0.46, -1.56 * S],
        ['rr', -1, -1, -(L.trackOffsetX + L.trackW * 0.46), -1.56 * S]
    ];
    for (const [oTag, sgnX, sgnZ, px, pz] of outriggerSpecs) {
        const bracket = makeMesh(`outrigger_bracket_${oTag}`, makeRoundedBox(0.22 * S, 0.28 * S, 0.28 * S, 0.02 * S, 2, 2.5), matFrame);
        bracket.position.set(px - sgnX * 0.06 * S, L.rWheel + 0.34 * S, pz - sgnZ * 0.08 * S);
        chassisPivot.add(bracket);

        const oPivot = markNamedPart(mountPivotAtLocal(`outrigger_${oTag}_pivot`, chassisPivot, [px, L.rWheel + 0.34 * S, pz], {
            role: 'stabilizer_leg', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-45, 45], y: [-55, 55] }, defaultOpenRatio: siegeDeploy
        }));
        const yawOut = sgnX * sgnZ * (0.18 + siegeDeploy * 0.56);
        const pitchDown = sgnZ * (0.10 + siegeDeploy * 0.58);
        const oOff = makeOffsetGroup(oPivot, `outrigger_${oTag}_offset`, { rot: [pitchDown, yawOut, 0] });

        const arm = makeMesh(`outrigger_arm_${oTag}`, outriggerArmGeo, matHull);
        arm.position.set(0, -0.04 * S, sgnZ * 0.34 * S);
        const pistonRod = makeMesh(`outrigger_piston_${oTag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.42 * S, 0.014 * S, 1, 2.4), matChrome);
        pistonRod.position.set(0, 0.08 * S, sgnZ * 0.24 * S);
        const spade = makeMesh(`outrigger_spade_${oTag}`, outriggerSpadeGeo, matTrim);
        spade.position.set(0, -0.14 * S, sgnZ * 0.66 * S);
        oOff.add(arm, pistonRod, spade);
    }
    outriggerArmGeo.dispose();
    outriggerSpadeGeo.dispose();

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.hullTopY,
        turretZ: L.turretZ,
        frontDeckY: L.hullTopY + 0.08 * S,
        maxDepressDeg: 8,
        barrelOffsetZ: 0.46 * S,
        trunnionHeight: 0.34 * S,
        cradleHalfW: 0.38 * S,
        recoilStroke: 0.34 * S
    }, { frame: matFrame, trim: matTrim, armor: matHull });

    const { turretYaw, barrelPitch, recoilPivot } = turret;
    markNamedPart(turretYaw);
    markNamedPart(barrelPitch);
    markNamedPart(recoilPivot);

    const turretMain = markNamedPart(makeMesh('turret_armor_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretLen, 0.055 * S, 2, 2.4, 0.86)), matHull));
    turretMain.position.set(0, L.turretH * 0.5 + 0.02 * S, -0.06 * S);
    turretYaw.add(turretMain);

    const turretBustle = makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.84, L.turretH * 0.72, 0.64 * S, 0.036 * S, 2, 2.4)), matArmorAlt);
    turretBustle.position.set(0, L.turretH * 0.56, -L.turretLen * 0.56);
    const bustleRack = makeMesh('turret_stowage_rack', makeRecessedPanel(L.turretW * 0.72, 0.22 * S, 0.26 * S, 0.026 * S, 0.16 * S, 0.008 * S, { upAxis: '+y' }), matFrame);
    bustleRack.position.set(0, L.turretH * 0.56, -L.turretLen * 0.82);
    turretYaw.add(turretBustle, bustleRack);

    const turretRoofPlate = makeMesh('turret_roof_plate', makeRoundedBox(L.turretW * 0.74, 0.07 * S, L.turretLen * 0.72, 0.018 * S, 2, 2.5), matArmorAlt);
    turretRoofPlate.position.set(0, L.turretH + 0.03 * S, -0.10 * S);
    turretYaw.add(turretRoofPlate);

    mountSurfaceDecal('decal_turret_l', turretMain, decalUnitMat, [0.76 * S, 0.36 * S], { face: '+x', surfaceOffset: 0.005 });
    mountSurfaceDecal('decal_turret_r', turretMain, decalUnitMat, [0.76 * S, 0.36 * S], { face: '-x', surfaceOffset: 0.005 });

    const cupolaBaseGeo = makeLatheProfile([
        [0, 0], [L.rCupola, 0], [L.rCupola * 0.96, 0.15 * S], [L.rCupola * 0.84, 0.19 * S], [0, 0.19 * S]
    ], 14);
    const cupolaBase = makeMesh('commander_cupola', cupolaBaseGeo, matArmorAlt);
    cupolaBase.position.set(-0.36 * S, L.turretH + 0.03 * S, -0.18 * S);
    turretYaw.add(cupolaBase);
    cupolaBaseGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretYaw, [-0.36 * S, L.turretH + 0.21 * S, -0.38 * S], {
        role: 'commander_hatch', axes: ['x'], limitsDeg: { x: [-110, 0] }
    }));
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [L.rCupola * 0.82, 0], [L.rCupola * 0.78, 0.055 * S], [0, 0.055 * S]
    ], 14);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matHull);
    hatchLid.position.set(0, 0, 0.20 * S);
    hatchPivot.add(hatchLid);
    hatchLidGeo.dispose();

    const sensorPod = makeMesh('targeting_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.38 * S, 0.024 * S, 2, 2.4)), matTrim);
    sensorPod.position.set(0.46 * S, L.turretH + 0.14 * S, 0.22 * S);
    const sensorLens = makeMesh('targeting_sensor_lens', makeRoundedBox(0.18 * S, 0.12 * S, 0.04 * S, 0.012 * S, 1, 2.8), matLight, false);
    sensorLens.position.set(0.46 * S, L.turretH + 0.14 * S, 0.41 * S);
    turretYaw.add(sensorPod, sensorLens);

    const antennaWhipGeo = makeTaperedTube([
        [0, 0, 0], [0.02 * S, 0.45 * S, -0.04 * S], [0.05 * S, 0.96 * S, -0.14 * S]
    ], [0.022 * S, 0.013 * S, 0.006 * S], 8, 6);
    const antennaBase = makeMesh('comms_antenna_base', makeRoundedBox(0.11 * S, 0.12 * S, 0.11 * S, 0.016 * S, 1, 2.5), matFrame);
    antennaBase.position.set(0.56 * S, L.turretH + 0.04 * S, -0.78 * S);
    const antennaWhip = makeMesh('comms_antenna_whip', antennaWhipGeo, matTrim);
    antennaWhip.position.set(0.56 * S, L.turretH + 0.08 * S, -0.78 * S);
    turretYaw.add(antennaBase, antennaWhip);
    antennaWhipGeo.dispose();

    if (L.hasReactiveArmor) {
        const smokeTubeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.20 * S], [0, 0.20 * S]], 8);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cheekEra = makeMesh(`turret_cheek_era_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.36 * S, 0.72 * S, 0.018 * S, 2, 2.4)), matArmorAlt);
            cheekEra.position.set(sgn * (L.turretW * 0.5 + 0.02 * S), L.turretH * 0.52, 0.22 * S);
            turretYaw.add(cheekEra);
            for (let k = 0; k < 3; k++) {
                const tube = makeMesh(`smoke_discharger_${tag}_${k}`, smokeTubeGeo, matFrame);
                tube.position.set(sgn * (L.turretW * 0.5 + 0.06 * S), L.turretH * 0.68, 0.38 * S - k * 0.11 * S);
                tube.rotation.set(0.65, sgn * 0.25, -sgn * 0.45);
                turretYaw.add(tube);
            }
        }
        smokeTubeGeo.dispose();
    }

    const pitchOff = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [-siegeDeploy * 0.22, 0, 0] });
    const mantletW = Math.min(turret.cradleInnerHalfW * 1.84, 0.68 * S);
    const mantlet = markNamedPart(makeMesh('cannon_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(mantletW, 0.38 * S, 0.52 * S, 0.032 * S, 2, 2.4)), matArmorAlt));
    mantlet.position.set(0, 0, 0.14 * S);
    pitchOff.add(mantlet);

    const recoilBufferGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.56 * S], [0.038 * S, 0.56 * S], [0.038 * S, 0.72 * S], [0, 0.72 * S]
    ], 10);
    recoilBufferGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const buf = makeMesh(`recoil_cylinder_${sgn > 0 ? 'l' : 'r'}`, recoilBufferGeo, matChrome);
        buf.position.set(sgn * 0.18 * S, -0.10 * S, 0.22 * S);
        pitchOff.add(buf);
    }
    recoilBufferGeo.dispose();

    const recoilOff = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { pos: [0, 0, -siegeDeploy * 0.04 * S] });
    const barrelProfile = [
        [0, 0],
        [L.rBarrelBase * 1.32, 0],
        [L.rBarrelBase * 1.32, L.barrelLen * 0.24],
        [L.rBarrelBase, L.barrelLen * 0.26],
        [L.rBarrelBase * 0.94, L.barrelLen * 0.48],
        [L.rBarrelBase * 1.24, L.barrelLen * 0.51],
        [L.rBarrelBase * 1.24, L.barrelLen * 0.64],
        [L.rBarrelTip * 1.06, L.barrelLen * 0.67],
        [L.rBarrelTip, L.barrelLen * 0.96],
        [L.rBarrelTip * 0.76, L.barrelLen],
        [0, L.barrelLen]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('siege_main_barrel', barrelGeo, matFrame));
    barrelMesh.position.set(0, 0.02 * S, 0.16 * S);
    barrelGeo.dispose();

    const muzzleBrake = markNamedPart(makeMesh('siege_muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.34 * S, 0.022 * S, 2, 2.5)), matArmorAlt));
    muzzleBrake.position.set(0, 0.02 * S, 0.16 * S + L.barrelLen + 0.08 * S);

    const muzzleBore = makeMesh('siege_muzzle_bore', makeRoundedBox(0.11 * S, 0.11 * S, 0.06 * S, 0.016 * S, 1, 2.6), matTrim);
    muzzleBore.position.set(0, 0.02 * S, 0.16 * S + L.barrelLen + 0.24 * S);

    const barrelRails = makeMesh('siege_barrel_shroud', makeRoundedBox(0.20 * S, 0.08 * S, L.barrelLen * 0.34, 0.016 * S, 2, 2.5), matHull);
    barrelRails.position.set(0, 0.12 * S, 0.16 * S + L.barrelLen * 0.22);

    recoilOff.add(barrelMesh, muzzleBrake, muzzleBore, barrelRails);

    addSocket('driver_seat', chassisPivot, [0, L.hullBotY + 0.42 * S, 0.86 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilOff, [0, 0.02 * S, 0.16 * S + L.barrelLen + 0.28 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretYaw, [-0.36 * S, L.turretH + 0.28 * S, 0.02 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_tank_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });
    addAutoCollider(recoilPivot, { name: 'col_tank_barrel', type: 'box', parentNode: recoilPivot, layer: 'vehicle' });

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