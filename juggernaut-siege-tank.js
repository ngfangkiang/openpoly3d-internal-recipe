// Asset: juggernaut_siege_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy tracked siege tank with twin track pods, sloped glacis hull, elevated trunnion turret, telescoping siege spades, and 512px tactical livery.

export const meta = {
    id: 'juggernaut_siege_tank',
    name: 'Juggernaut Siege Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'siege_cannon'],
    sceneTags: ['tank', 'siege', 'armor', 'military', 'tracked', 'heavy_tactical_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.5, min: 4.0, max: 5.0, step: 0.25 },
        hasSiegeKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frontline Siege', values: { colorway: 'olive_drab', accentColor: '', hullLength: 4.5, hasSiegeKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Assault', values: { colorway: 'desert_sand', accentColor: '', hullLength: 4.0, hasSiegeKit: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Deployed Juggernaut', values: { colorway: 'olive_drab', accentColor: '', hullLength: 5.0, hasSiegeKit: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_slate', accentColor: '#00E5FF', hullLength: 4.25, hasSiegeKit: true, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Recon', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', hullLength: 4.75, hasSiegeKit: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_apc_carrier', 'mobile_radar_truck', 'heavy_artillery_bunker', 'tactical_command_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildTrackAssembly, buildElevatedTurret, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.0, 5.0, 4.5);
    const hasSiegeKit = options.hasSiegeKit !== undefined ? Boolean(options.hasSiegeKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasSiegeKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { hull: '#4F5E43', trim: '#32383D', wheel: '#434F3A', accent: '#FF9E2C', stripe: '#D4A24C' },
        desert_sand: { hull: '#C2A679', trim: '#4F4438', wheel: '#967E59', accent: '#FF9E2C', stripe: '#5A3A22' },
        arctic_slate: { hull: '#5F6E7E', trim: '#2A333E', wheel: '#4A5766', accent: '#00E5FF', stripe: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const accentHex = resolveHex(accentColor, pal.accent);

    const len = hullLength * S;
    const rWheel = 0.44 * S;
    const beltThick = 0.06 * S;
    const trackCenterY = rWheel + beltThick;
    const trackTopY = trackCenterY + rWheel + beltThick;

    const L = strictLayout({
        S,
        length: len,
        halfL: len * 0.5,
        hullW: 1.84 * S,
        sponsonW: 2.86 * S,
        bellyY: 0.36 * S,
        hullTopY: 1.38 * S,
        fenderY: trackTopY + 0.045 * S,
        rWheel,
        beltW: 0.56 * S,
        beltThick,
        trackCenterX: 1.24 * S,
        trackCenterY,
        trackTopY,
        zTrackFront: len * 0.40,
        zTrackRear: -len * 0.40,
        turretZ: -0.14 * S,
        barrelLen: 2.65 * S,
        rBarrel: 0.115 * S,
        rCupola: 0.34 * S,
        rDrum: 0.21 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matHull = makeMat('mat_tank_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.62, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.18, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.06, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#3A414A', roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWheelRim = makeMat('mat_tank_wheel_rim', 'metal_hardware', {
        color: pal.wheel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matWheelTire = makeMat('mat_tank_wheel_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matMetal = makeMat('mat_tank_metal', 'metal_hardware', {
        color: '#6E7782', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_tank_chrome', 'metal_hardware', {
        color: '#D4DDE6', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matOptic = makeMat('mat_tank_optic', 'glass_clear', {
        color: '#48C9F0', roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.72, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAccentCore = makeMat('mat_tank_accent_core', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.08,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35, nightEmissive: accentHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matDecalInsignia = makeCanvasDecal('mat_tank_insignia', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(28, 36, 44, h - 72);
        ctx2d.fillRect(88, 36, 18, h - 72);
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(148, h * 0.72);
        ctx2d.lineTo(192, h * 0.28);
        ctx2d.lineTo(236, h * 0.72);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('JUG-01', 260, h * 0.44, 224);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('HEAVY SIEGE', 260, h * 0.74, 224);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_tank_hull) matByName.mat_tank_hull.color.set(p.hull);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_wheel_rim) matByName.mat_tank_wheel_rim.color.set(p.wheel);
        if (matByName.mat_tank_accent_core) {
            matByName.mat_tank_accent_core.color.set(ax);
            setDayEmissive(matByName.mat_tank_accent_core, ax, 0.35);
            setNightEmissive(matByName.mat_tank_accent_core, ax, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Primary Hull (sloped armored glacis extruded along X)
    const hullProfile = [
        [-L.halfL + 0.14 * S, L.bellyY],
        [L.halfL - 0.32 * S, L.bellyY],
        [L.halfL + 0.04 * S, L.bellyY + 0.44 * S],
        [L.halfL - 0.42 * S, L.hullTopY],
        [-L.halfL + 0.18 * S, L.hullTopY],
        [-L.halfL - 0.06 * S, L.hullTopY - 0.34 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullW, 0.04 * S, {
        axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2
    }));
    const hullMain = markNamedPart(makeMesh('tank_hull_main', hullGeo, matHull));
    chassisPivot.add(hullMain);

    // Upper Hull Sponson Deck & Track Fenders (clears top of tracks by >= 45mm)
    const sponsonDeck = makeMesh('hull_sponson_deck', bakeConvexEdgeHighlight(makeRoundedBox(
        L.sponsonW, 0.24 * S, L.length * 0.88, 0.035 * S, 2, L.smoothness
    )), matHull);
    sponsonDeck.position.set(0, L.fenderY + 0.12 * S, -0.02 * S);
    chassisPivot.add(sponsonDeck);

    // Front Glacis Armor Plate, Driver Periscope Hood & Headlights
    const glacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(
        L.hullW * 0.82, 0.09 * S, 0.64 * S, 0.02 * S, 2, L.smoothness
    )), matTrim);
    glacisPlate.position.set(0, L.hullTopY - 0.22 * S, L.halfL - 0.26 * S);
    glacisPlate.rotation.x = 0.72;
    chassisPivot.add(glacisPlate);

    const driverHood = makeMesh('driver_viewport_hood', bakeConvexEdgeHighlight(makeRoundedBox(
        0.54 * S, 0.16 * S, 0.32 * S, 0.025 * S, 2, L.smoothness
    )), matHull);
    driverHood.position.set(0.32 * S, L.hullTopY + 0.055 * S, L.halfL - 0.68 * S);
    const driverSlit = makeMesh('driver_optic_slit', makeRoundedBox(0.36 * S, 0.055 * S, 0.04 * S, 0.008 * S, 1, 2.5), matOptic, false);
    driverSlit.position.set(0.32 * S, L.hullTopY + 0.065 * S, L.halfL - 0.51 * S);
    chassisPivot.add(driverHood, driverSlit);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fenderFront = makeMesh(`fender_guard_f_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(
            L.beltW + 0.08 * S, 0.07 * S, 0.34 * S, 0.016 * S, 2, L.smoothness
        )), matTrim);
        fenderFront.position.set(sgn * L.trackCenterX, L.fenderY - 0.04 * S, L.zTrackFront + 0.44 * S);
        fenderFront.rotation.x = 0.58;

        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.15 * S, 0.12 * S, 0.024 * S, 0.045 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * (L.trackCenterX - 0.06 * S), L.fenderY + 0.12 * S, L.length * 0.44);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.075 * S, 0.03 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * (L.trackCenterX - 0.06 * S), L.fenderY + 0.12 * S, L.length * 0.44 + 0.055 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.12 * S, 0.08 * S, 0.02 * S, 0.035 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.trackCenterX - 0.06 * S), L.fenderY + 0.12 * S, -L.length * 0.44);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.15 * S, 0.065 * S, 0.025 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.trackCenterX - 0.06 * S), L.fenderY + 0.12 * S, -L.length * 0.44 - 0.038 * S);

        const towShackle = makeMesh(`tow_shackle_f_${tag}`, makeRoundedBox(0.10 * S, 0.14 * S, 0.16 * S, 0.02 * S, 1, 2.4), matMetal);
        towShackle.position.set(sgn * 0.56 * S, L.bellyY + 0.34 * S, L.halfL - 0.02 * S);

        chassisPivot.add(fenderFront, hlBezel, hlLens, tlBezel, tlLens, towShackle);
    }

    // Rear Engine Deck (Radiator Louvers, Dual Exhaust Mufflers, External Fuel Drums)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const radGrille = makeMesh(`engine_radiator_${tag}`, makeRecessedPanel(0.68 * S, 0.08 * S, 0.92 * S, 0.04 * S, 0.045 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
        radGrille.position.set(sgn * 0.48 * S, L.hullTopY + 0.03 * S, -L.halfL + 0.72 * S);
        chassisPivot.add(radGrille);

        const mufflerGeo = makeLatheProfile([
            [0, -0.34 * S], [0.11 * S, -0.34 * S], [0.13 * S, -0.28 * S],
            [0.13 * S, 0.28 * S], [0.11 * S, 0.34 * S], [0, 0.34 * S]
        ], 10);
        mufflerGeo.rotateX(Math.PI * 0.5);
        const muffler = makeMesh(`exhaust_muffler_${tag}`, mufflerGeo, matMetal);
        muffler.position.set(sgn * 0.78 * S, L.hullTopY - 0.14 * S, -L.halfL - 0.08 * S);
        mufflerGeo.dispose();

        const ventGlow = makeMesh(`exhaust_heat_vent_${tag}`, makeRoundedBox(0.14 * S, 0.06 * S, 0.05 * S, 0.01 * S, 1, 2.5), matAccentCore, false);
        ventGlow.position.set(sgn * 0.78 * S, L.hullTopY - 0.14 * S, -L.halfL - 0.40 * S);
        chassisPivot.add(muffler, ventGlow);
    }

    const drumGeo = makeLatheProfile([
        [0, -0.34 * S], [L.rDrum * 0.92, -0.34 * S], [L.rDrum, -0.28 * S],
        [L.rDrum, 0.28 * S], [L.rDrum * 0.92, 0.34 * S], [0, 0.34 * S]
    ], 12);
    drumGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fuelDrum = makeMesh(`rear_fuel_drum_${tag}`, drumGeo, matHull);
        fuelDrum.position.set(sgn * 0.42 * S, L.hullTopY - 0.12 * S, -L.halfL - 0.18 * S);
        makeStrutBetween(`fuel_drum_mount_${tag}`, [sgn * 0.42 * S, L.hullTopY - 0.12 * S, -L.halfL + 0.08 * S], [sgn * 0.42 * S, L.hullTopY - 0.12 * S, -L.halfL - 0.18 * S], 0.04 * S, matTrim, { parent: chassisPivot });
        chassisPivot.add(fuelDrum);
    }
    drumGeo.dispose();

    // Twin Heavy Track Assemblies + Articulated Drive/Idler Wheels + Suspension Axles
    const trackL = buildTrackAssembly('track_l', chassisPivot, L.zTrackFront, L.zTrackRear, L.trackCenterY, L.rWheel, L.beltW, L.beltThick, 12, matTrackBelt, matTrackPad);
    trackL.position.x = L.trackCenterX;
    const trackR = buildTrackAssembly('track_r', chassisPivot, L.zTrackFront, L.zTrackRear, L.trackCenterY, L.rWheel, L.beltW, L.beltThick, 12, matTrackBelt, matTrackPad);
    trackR.position.x = -L.trackCenterX;

    const wheelOuterGeo = makeLatheProfile([
        [0, -L.beltW * 0.44], [L.rWheel * 0.88, -L.beltW * 0.44], [L.rWheel * 0.92, -L.beltW * 0.36],
        [L.rWheel * 0.92, L.beltW * 0.36], [L.rWheel * 0.88, L.beltW * 0.44], [0, L.beltW * 0.44]
    ], 14);
    wheelOuterGeo.rotateZ(Math.PI * 0.5);
    const wheelHubGeo = makeLatheProfile([
        [0, -L.beltW * 0.48], [L.rWheel * 0.56, -L.beltW * 0.48], [L.rWheel * 0.62, -L.beltW * 0.32],
        [L.rWheel * 0.62, L.beltW * 0.32], [L.rWheel * 0.56, L.beltW * 0.48], [0, L.beltW * 0.48]
    ], 12);
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    const axleZs = [L.zTrackFront, L.zTrackFront * 0.34, -L.zTrackFront * 0.34, L.zTrackRear];
    for (const [idx, zPos] of axleZs.entries()) {
        makeStrutBetween(`suspension_axle_${idx}`, [-L.trackCenterX, L.trackCenterY, zPos], [L.trackCenterX, L.trackCenterY, zPos], 0.065 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const isFront = idx === 0;
            const isRear = idx === axleZs.length - 1;
            if (isFront || isRear) {
                const wName = isFront ? `wheel_f${side}_pivot` : `wheel_r${side}_pivot`;
                const wPivot = mountPivotAtLocal(wName, chassisPivot, [sgn * L.trackCenterX, L.trackCenterY, zPos], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                wPivot.add(
                    makeMesh(`drive_tire_${idx}_${side}`, wheelOuterGeo, matWheelTire),
                    makeMesh(`drive_hub_${idx}_${side}`, wheelHubGeo, matWheelRim)
                );
            } else {
                const rwTire = makeMesh(`roadwheel_tire_${idx}_${side}`, wheelOuterGeo, matWheelTire);
                rwTire.position.set(sgn * L.trackCenterX, L.trackCenterY - 0.02 * S, zPos);
                const rwHub = makeMesh(`roadwheel_hub_${idx}_${side}`, wheelHubGeo, matWheelRim);
                rwHub.position.set(sgn * L.trackCenterX, L.trackCenterY - 0.02 * S, zPos);
                chassisPivot.add(rwTire, rwHub);
            }
        }
    }
    wheelOuterGeo.dispose();
    wheelHubGeo.dispose();

    // Optional Siege Kit: ERA Side Skirts, Front Dozer Ram & Rear Telescoping Siege Spades
    if (hasSiegeKit) {
        const skirtX = L.trackCenterX + L.beltW * 0.5 + 0.065 * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const skirtRail = makeMesh(`era_skirt_rail_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(
                0.08 * S, 0.34 * S, L.length * 0.78, 0.016 * S, 2, L.smoothness
            )), matTrim);
            skirtRail.position.set(sgn * skirtX, L.trackCenterY + 0.24 * S, 0);
            chassisPivot.add(skirtRail);

            for (let b = 0; b < 5; b++) {
                const bz = -L.length * 0.30 + b * (L.length * 0.15);
                const eraBlock = makeMesh(`era_brick_${side}_${b}`, bakeConvexEdgeHighlight(makeRoundedBox(
                    0.075 * S, 0.26 * S, 0.54 * S, 0.014 * S, 1, 2.4
                )), matHull);
                eraBlock.position.set(sgn * (skirtX + 0.055 * S), L.trackCenterY + 0.24 * S, bz);
                chassisPivot.add(eraBlock);
            }
        }

        // Front Armored Dozer Ram Blade
        const dozerBlade = makeMesh('front_dozer_blade', bakeConvexEdgeHighlight(makeRoundedBox(
            L.sponsonW * 0.94, 0.44 * S, 0.14 * S, 0.024 * S, 2, L.smoothness
        )), matTrim);
        dozerBlade.position.set(0, L.bellyY + 0.14 * S, L.halfL + 0.28 * S);
        dozerBlade.rotation.x = -0.32;
        chassisPivot.add(dozerBlade);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`dozer_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.72 * S, L.bellyY + 0.20 * S, L.halfL - 0.16 * S], [sgn * 0.88 * S, L.bellyY + 0.14 * S, L.halfL + 0.24 * S], 0.055 * S, matMetal, { parent: chassisPivot });
        }

        // Rear Hinged Siege Stabilizer Spades + Coupled Telescoping Hydraulic Pistons
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const spadePivot = markNamedPart(mountPivotAtLocal(`spade_${side}_pivot`, chassisPivot, [sgn * 0.88 * S, L.bellyY + 0.22 * S, -L.halfL + 0.04 * S], {
                role: 'siege_stabilizer', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 30] }
            }));
            const spadeHost = makeOffsetGroup(spadePivot, `spade_${side}_offset`, { rot: [-0.45 + openAmount * 0.85, 0, 0] });
            const spadeArm = makeMesh(`spade_arm_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(
                0.22 * S, 0.16 * S, 0.56 * S, 0.02 * S, 2, L.smoothness
            )), matTrim);
            spadeArm.position.set(0, 0, -0.26 * S);
            const spadeShoe = makeMesh(`spade_shoe_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(
                0.52 * S, 0.36 * S, 0.12 * S, 0.02 * S, 2, L.smoothness
            )), matMetal);
            spadeShoe.position.set(0, -0.10 * S, -0.52 * S);
            spadeShoe.rotation.x = 0.25;
            spadeHost.add(spadeArm, spadeShoe);

            buildTelescopingPiston(
                `spade_piston_${side}`,
                chassisPivot, [sgn * 0.88 * S, L.hullTopY - 0.14 * S, -L.halfL + 0.04 * S],
                spadeHost, [0, 0.08 * S, -0.40 * S],
                [0.042 * S, 0.026 * S],
                { cylinder: matTrim, rod: matChrome },
                { maxStrokeRatio: 2.1 }
            );
        }
    }

    // Elevated Turret & Heavy Siege Cannon Assembly
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.hullTopY,
        turretZ: L.turretZ,
        frontDeckY: L.hullTopY,
        barrelOffsetZ: 0.38 * S,
        trunnionHeight: 0.36 * S,
        cradleHalfW: 0.34 * S,
        recoilStroke: 0.42 * S,
        maxDepressDeg: 8
    }, { frame: matTrim, trim: matMetal, armor: matHull });

    const turretYaw = markNamedPart(turret.turretYaw);
    const barrelPitch = markNamedPart(turret.barrelPitch);
    const recoilPivot = markNamedPart(turret.recoilPivot);

    // Sculpted Heavy Faceted Turret Armor Housing (open front cradle bay)
    const turretRearBustle = markNamedPart(makeMesh('turret_bustle_core', bakeConvexEdgeHighlight(makeRoundedBox(
        1.56 * S, 0.62 * S, 1.34 * S, 0.06 * S, 2, L.smoothness, 0.90
    )), matHull));
    turretRearBustle.position.set(0, 0.34 * S, -0.54 * S);
    turretYaw.add(turretRearBustle);

    const turretRoofDeck = makeMesh('turret_roof_plate', bakeConvexEdgeHighlight(makeRoundedBox(
        1.42 * S, 0.10 * S, 1.56 * S, 0.03 * S, 2, L.smoothness
    )), matHull);
    turretRoofDeck.position.set(0, 0.64 * S, -0.36 * S);
    turretYaw.add(turretRoofDeck);

    let turretCheekL = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheek = makeMesh(`turret_cheek_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(
            0.46 * S, 0.56 * S, 1.08 * S, 0.05 * S, 2, L.smoothness, 0.92
        )), matHull);
        cheek.position.set(sgn * 0.64 * S, 0.32 * S, 0.04 * S);
        cheek.rotation.y = sgn * -0.14;
        if (side === 'l') turretCheekL = cheek;

        // 3-Tube Smoke Grenade Launcher Cluster
        for (let m = 0; m < 3; m++) {
            const smokeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.22 * S], [0, 0.22 * S]], 8);
            smokeGeo.rotateX(Math.PI * 0.5);
            const tube = makeMesh(`smoke_launcher_${side}_${m}`, smokeGeo, matMetal);
            tube.position.set(sgn * (0.86 * S + m * 0.015 * S), 0.42 * S + m * 0.035 * S, 0.32 * S - m * 0.08 * S);
            tube.rotation.set(-0.38, sgn * 0.28, 0);
            turretYaw.add(tube);
            smokeGeo.dispose();
        }
        turretYaw.add(cheek);
    }

    // Rear Bustle Stowage Basket & Spare Armor Rack (Back-3/4 Focal)
    const bustleRack = makeMesh('turret_stowage_rack', makeRecessedPanel(1.26 * S, 0.34 * S, 0.32 * S, 0.045 * S, 0.20 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    bustleRack.position.set(0, 0.40 * S, -1.34 * S);
    const ammoCrate = makeMesh('bustle_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.22 * S, 0.018 * S, 1, 2.4)), matBrass);
    ammoCrate.position.set(-0.22 * S, 0.44 * S, -1.34 * S);
    turretYaw.add(bustleRack, ammoCrate);

    // Mount 512px Tactical Unit Stencil Decal on Turret Left Cheek & Rear Bustle
    if (turretCheekL) {
        mountSurfaceDecal('turret_insignia_l', turretCheekL, matDecalInsignia, [0.76 * S, 0.38 * S], {
            face: '+x', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });
    }

    // Hero Asymmetry Left Roof (+X): Commander Cupola + Hinged Hatch + Panoramic Sight
    const cupolaGeo = makeLatheProfile([
        [0, 0], [L.rCupola, 0], [L.rCupola * 0.94, 0.14 * S], [L.rCupola * 0.88, 0.16 * S], [0, 0.16 * S]
    ], 14);
    const cupola = makeMesh('commander_cupola', cupolaGeo, matTrim);
    cupola.position.set(0.38 * S, 0.68 * S, -0.38 * S);
    cupolaGeo.dispose();
    turretYaw.add(cupola);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretYaw, [0.38 * S, 0.84 * S, -0.38 * S - L.rCupola * 0.82], {
        role: 'commander_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
    }));
    const hatchHost = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [L.rCupola * 0.84, 0], [L.rCupola * 0.78, 0.065 * S], [0, 0.065 * S]
    ], 12);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matHull);
    hatchLid.position.set(0, 0, L.rCupola * 0.82);
    hatchLidGeo.dispose();
    hatchHost.add(hatchLid);

    // Hero Asymmetry Right Roof (-X): Coaxial Missile Pod + Tall Whip Antenna (rotates with turret)
    const missilePod = makeMesh('turret_missile_pod', bakeConvexEdgeHighlight(makeRoundedBox(
        0.42 * S, 0.30 * S, 0.64 * S, 0.03 * S, 2, L.smoothness
    )), matTrim);
    missilePod.position.set(-0.56 * S, 0.86 * S, -0.44 * S);
    const missileFace = makeMesh('missile_pod_face', makeRecessedPanel(0.34 * S, 0.22 * S, 0.08 * S, 0.025 * S, 0.045 * S, 0.008 * S), matMetal);
    missileFace.position.set(-0.56 * S, 0.86 * S, -0.10 * S);
    const sensorHead = makeMesh('turret_sensor_mast', bakeConvexEdgeHighlight(makeRoundedBox(
        0.24 * S, 0.24 * S, 0.26 * S, 0.025 * S, 2, L.smoothness
    )), matHull);
    sensorHead.position.set(-0.46 * S, 0.80 * S, 0.14 * S);
    const sensorLens = makeMesh('turret_sensor_lens', makeRoundedBox(0.16 * S, 0.12 * S, 0.04 * S, 0.01 * S, 1, 2.5), matOptic, false);
    sensorLens.position.set(-0.46 * S, 0.80 * S, 0.27 * S);
    turretYaw.add(missilePod, missileFace, sensorHead, sensorLens);

    makeStrutBetween('turret_antenna_whip', [-0.66 * S, 0.66 * S, -1.04 * S], [-0.74 * S, 1.92 * S, -1.22 * S], [0.022 * S, 0.008 * S], matMetal, { parent: turretYaw });
    const antennaBeacon = makeMesh('antenna_beacon_tip', makeRoundedBox(0.05 * S, 0.07 * S, 0.05 * S, 0.015 * S, 1, 2.5), matAccentCore, false);
    antennaBeacon.position.set(-0.74 * S, 1.94 * S, -1.22 * S);
    turretYaw.add(antennaBeacon);

    // Gun Mantlet & Breech (strictly <= turret.cradleInnerHalfW * 1.9)
    const mantletW = Math.min(0.62 * S, turret.cradleInnerHalfW * 1.85);
    const gunMantlet = makeMesh('cannon_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(
        mantletW, 0.42 * S, 0.56 * S, 0.045 * S, 2, L.smoothness
    )), matTrim);
    gunMantlet.position.set(0, 0, 0.16 * S);
    barrelPitch.add(gunMantlet);

    // Heavy Siege Barrel + Bore Evacuator + Slotted Muzzle Brake on recoilPivot
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, -openAmount * 0.24 * S] });
    const barrelProfile = [
        [0, 0],
        [L.rBarrel * 1.48, 0],
        [L.rBarrel * 1.42, 0.62 * S],
        [L.rBarrel * 1.16, 0.66 * S],
        [L.rBarrel * 1.12, 1.18 * S],
        [L.rBarrel * 1.52, 1.24 * S],
        [L.rBarrel * 1.52, 1.66 * S],
        [L.rBarrel * 1.04, 1.72 * S],
        [L.rBarrel * 0.96, L.barrelLen - 0.36 * S],
        [L.rBarrel * 1.34, L.barrelLen - 0.34 * S],
        [L.rBarrel * 1.34, L.barrelLen],
        [0, L.barrelLen]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const siegeBarrel = markNamedPart(makeMesh('siege_main_barrel', barrelGeo, matMetal));
    barrelGeo.dispose();

    const muzzleBrake = makeMesh('siege_muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(
        0.38 * S, 0.28 * S, 0.44 * S, 0.03 * S, 2, L.smoothness
    )), matTrim);
    muzzleBrake.position.set(0, 0, L.barrelLen - 0.18 * S);

    const coilRingA = makeMesh('barrel_cooling_coil_a', makeRoundedBox(0.32 * S, 0.24 * S, 0.06 * S, 0.012 * S, 1, 2.5), matAccentCore, false);
    coilRingA.position.set(0, 0, 0.94 * S);
    const coilRingB = makeMesh('barrel_cooling_coil_b', makeRoundedBox(0.30 * S, 0.22 * S, 0.06 * S, 0.012 * S, 1, 2.5), matAccentCore, false);
    coilRingB.position.set(0, 0, 1.88 * S);

    const recupGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.72 * S], [0, 0.72 * S]], 10);
    recupGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const recup = makeMesh(`recoil_recuperator_${sgn > 0 ? 'l' : 'r'}`, recupGeo, matChrome);
        recup.position.set(sgn * 0.18 * S, -0.10 * S, 0.06 * S);
        recoilOffset.add(recup);
    }
    recupGeo.dispose();
    recoilOffset.add(siegeBarrel, muzzleBrake, coilRingA, coilRingB);

    // Hardware Interface Sockets & Tight Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0.32 * S, L.bellyY + 0.48 * S, L.halfL - 0.92 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilOffset, [0, 0, L.barrelLen + 0.06 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretYaw, [0.38 * S, 0.86 * S, -0.02 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });
    addSocket('thruster_fx_1', chassisPivot, [0.78 * S, L.hullTopY - 0.14 * S, -L.halfL - 0.44 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.78 * S, L.hullTopY - 0.14 * S, -L.halfL - 0.44 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([hullMain, sponsonDeck, trackL, trackR], { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([turretRearBustle, turretRoofDeck], { name: 'col_tank_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });
    addAutoCollider([gunMantlet, siegeBarrel, muzzleBrake], { name: 'col_tank_barrel', type: 'box', parentNode: barrelPitch, layer: 'vehicle' });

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