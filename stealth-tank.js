// Asset: stealth_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Faceted low-observable stealth MBT with tracked suspension, reactive skirts, and articulated rail-shrouded turret.

export const meta = {
    id: 'stealth_tank',
    name: 'Stealth Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'cannon_recoil'],
    sceneTags: ['tank', 'stealth', 'armor', 'military', 'tracked', 'heavy_tactical_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_stealth', options: ['obsidian_stealth', 'arctic_ghost', 'desert_viper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.4, min: 4.0, max: 4.8, step: 0.2 },
        hasReactiveSkirts: { type: 'boolean', group: 'structure', default: true },
        hasSensorPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Phantom', values: { colorway: 'obsidian_stealth', accentColor: '', hullLength: 4.4, hasReactiveSkirts: true, hasSensorPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Light', values: { colorway: 'desert_viper', accentColor: '', hullLength: 4.0, hasReactiveSkirts: false, hasSensorPod: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Siege Spec', values: { colorway: 'obsidian_stealth', accentColor: '', hullLength: 4.8, hasReactiveSkirts: true, hasSensorPod: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Blackout', values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', hullLength: 4.4, hasReactiveSkirts: true, hasSensorPod: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Striker', values: { colorway: 'arctic_ghost', accentColor: '#FF9E2C', hullLength: 4.2, hasReactiveSkirts: false, hasSensorPod: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_recon_drone', 'mobile_radar_truck', 'armored_ammo_crate', 'modular_concrete_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTrackAssembly, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_stealth', 'arctic_ghost', 'desert_viper'], 'obsidian_stealth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.0, 4.8, 4.4);
    const hasReactiveSkirts = options.hasReactiveSkirts !== undefined ? Boolean(options.hasReactiveSkirts) : true;
    const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasReactiveSkirts, hasSensorPod, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_stealth: { armor: '#2A303A', armorAlt: '#38404E', trim: '#191D24', metal: '#6E7887', accent: '#00E5FF', stencil: '#A9C2D6' },
        arctic_ghost: { armor: '#DCE4EC', armorAlt: '#B6C3D0', trim: '#2E3642', metal: '#7D8A99', accent: '#FF9E2C', stencil: '#2A323D' },
        desert_viper: { armor: '#B89F74', armorAlt: '#947C55', trim: '#322B22', metal: '#6B6257', accent: '#FF9E2C', stencil: '#2D251C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_stealth;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        hullHalfL: hullLength * 0.5 * S,
        hullW: 2.38 * S,
        hullHalfW: 1.19 * S,
        hullBotY: 0.34 * S,
        hullDeckY: 1.14 * S,
        trackCenterX: 1.06 * S,
        trackW: 0.44 * S,
        trackCenterY: 0.40 * S,
        rRoadWheel: 0.33 * S,
        rSprocket: 0.31 * S,
        trackFrontZ: hullLength * 0.38 * S,
        trackRearZ: -hullLength * 0.38 * S,
        turretZ: -0.14 * S,
        turretBaseY: 1.16 * S,
        turretH: 0.54 * S,
        turretW: 1.88 * S,
        turretLen: 2.34 * S,
        barrelY: 0.28 * S,
        barrelPivotZ: 0.92 * S,
        barrelLen: 2.45 * S,
        recoilStroke: 0.28 * S,
        hasReactiveSkirts,
        hasSensorPod
    });

    const sHullNose = [
        [-0.78 * S, 0.56 * S], [0.78 * S, 0.56 * S],
        [0.90 * S, 0.68 * S], [0.76 * S, 0.78 * S],
        [-0.76 * S, 0.78 * S], [-0.90 * S, 0.68 * S]
    ];
    const sHullGlacis = [
        [-0.84 * S, L.hullBotY], [0.84 * S, L.hullBotY],
        [L.hullHalfW, 0.80 * S], [0.96 * S, L.hullDeckY],
        [-0.96 * S, L.hullDeckY], [-L.hullHalfW, 0.80 * S]
    ];
    const sHullMid = [
        [-0.84 * S, L.hullBotY], [0.84 * S, L.hullBotY],
        [L.hullHalfW, 0.82 * S], [0.98 * S, L.hullDeckY],
        [-0.98 * S, L.hullDeckY], [-L.hullHalfW, 0.82 * S]
    ];
    const sHullRear = [
        [-0.82 * S, L.hullBotY + 0.04 * S], [0.82 * S, L.hullBotY + 0.04 * S],
        [L.hullHalfW - 0.04 * S, 0.84 * S], [0.94 * S, L.hullDeckY - 0.02 * S],
        [-0.94 * S, L.hullDeckY - 0.02 * S], [-(L.hullHalfW - 0.04 * S), 0.84 * S]
    ];
    const sHullTail = [
        [-0.74 * S, 0.52 * S], [0.74 * S, 0.52 * S],
        [0.98 * S, 0.80 * S], [0.82 * S, 1.04 * S],
        [-0.82 * S, 1.04 * S], [-0.98 * S, 0.80 * S]
    ];

    const sTurretFront = [
        [-0.44 * S, 0.04 * S], [0.44 * S, 0.04 * S],
        [0.54 * S, 0.24 * S], [0.38 * S, L.turretH - 0.04 * S],
        [-0.38 * S, L.turretH - 0.04 * S], [-0.54 * S, 0.24 * S]
    ];
    const sTurretMid = [
        [-0.78 * S, 0.0], [0.78 * S, 0.0],
        [L.turretW * 0.5, 0.26 * S], [0.64 * S, L.turretH],
        [-0.64 * S, L.turretH], [-L.turretW * 0.5, 0.26 * S]
    ];
    const sTurretBustle = [
        [-0.72 * S, 0.05 * S], [0.72 * S, 0.05 * S],
        [0.84 * S, 0.28 * S], [0.60 * S, L.turretH - 0.02 * S],
        [-0.60 * S, L.turretH - 0.02 * S], [-0.84 * S, 0.28 * S]
    ];
    const sTurretRear = [
        [-0.58 * S, 0.14 * S], [0.58 * S, 0.14 * S],
        [0.66 * S, 0.30 * S], [0.50 * S, L.turretH - 0.06 * S],
        [-0.50 * S, L.turretH - 0.06 * S], [-0.66 * S, 0.30 * S]
    ];

    const sBarrelBase = [
        [-0.12 * S, -0.10 * S], [0.12 * S, -0.10 * S],
        [0.16 * S, 0.0], [0.11 * S, 0.12 * S],
        [-0.11 * S, 0.12 * S], [-0.16 * S, 0.0]
    ];
    const sBarrelMid = [
        [-0.095 * S, -0.08 * S], [0.095 * S, -0.08 * S],
        [0.125 * S, 0.0], [0.085 * S, 0.095 * S],
        [-0.085 * S, 0.095 * S], [-0.125 * S, 0.0]
    ];
    const sBarrelTip = [
        [-0.072 * S, -0.062 * S], [0.072 * S, -0.062 * S],
        [0.095 * S, 0.0], [0.066 * S, 0.072 * S],
        [-0.066 * S, 0.072 * S], [-0.095 * S, 0.0]
    ];

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.52, metalness: 0.22,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmorAlt = makeMat('mat_tank_armor_alt', 'primary_surface', {
        color: pal.armorAlt, roughness: 0.58, metalness: 0.18,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_tank_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#3A414C', roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWheelHub = makeMat('mat_tank_wheel_hub', 'metal_hardware', {
        color: pal.metal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matWheelTire = makeMat('mat_tank_wheel_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matOptic = makeMat('mat_tank_optic', 'glass_clear', {
        color: '#5CC8E8', roughness: 0.10, metalness: 0.28,
        transparent: true, opacity: 0.72, side: THREE.FrontSide, depthWrite: false
    });
    const matEmissive = makeMat('mat_tank_emissive', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.32,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF3238', roughness: 0.16, metalness: 0.05,
        emissive: '#FF3238', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3238', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3238', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalStencil = makeCanvasDecal('decal_stealth_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(42, h * 0.5);
        ctx.lineTo(106, h * 0.22);
        ctx.lineTo(148, h * 0.22);
        ctx.lineTo(84, h * 0.5);
        ctx.lineTo(148, h * 0.78);
        ctx.lineTo(106, h * 0.78);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.fillRect(166, h * 0.28, 12, h * 0.44);
        ctx.fillStyle = pal.stencil;
        ctx.font = '700 68px monospace';
        ctx.textBaseline = 'middle';
        ctx.fillText('ST-09', 198, h * 0.44, 290);
        ctx.font = '600 28px monospace';
        ctx.fillText('PHANTOM // LOW-OBS', 198, h * 0.74, 290);
    }, { width: 512, height: 192, roughness: 0.55, metalness: 0.1, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_stealth;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_alt) matByName.mat_tank_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_metal) matByName.mat_tank_metal.color.set(p.metal);
        if (matByName.mat_tank_wheel_hub) matByName.mat_tank_wheel_hub.color.set(p.metal);
        if (matByName.mat_tank_emissive) {
            matByName.mat_tank_emissive.color.set(ax);
            setDayEmissive(matByName.mat_tank_emissive, ax, 0.32);
            setNightEmissive(matByName.mat_tank_emissive, ax, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, 0, -L.hullHalfL],
            [0, 0, -L.hullHalfL + 0.38 * S],
            [0, 0, 0],
            [0, 0, L.hullHalfL - 0.76 * S],
            [0, 0, L.hullHalfL]
        ],
        [
            { t: 0.0, profile: sHullTail },
            { t: 0.12, profile: sHullRear },
            { t: 0.52, profile: sHullMid },
            { t: 0.80, profile: sHullGlacis },
            { t: 1.0, profile: sHullNose }
        ],
        { tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
    ));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const bellyPlate = makeMesh('hull_belly_skid', bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.10 * S, L.hullLen * 0.78, 0.02 * S, 2, 2.5)), matTrim);
    bellyPlate.position.set(0, L.hullBotY + 0.02 * S, 0);
    const frontPlow = makeMesh('front_glacis_wedge', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.16 * S, 0.30 * S, 0.02 * S, 2, 2.4)), matArmorAlt);
    frontPlow.position.set(0, 0.58 * S, L.hullHalfL - 0.16 * S);
    frontPlow.rotation.x = 0.42;
    const driverHatch = makeMesh('driver_hatch_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.06 * S, 0.46 * S, 0.014 * S, 2, 2.5)), matArmorAlt);
    driverHatch.position.set(0, L.hullDeckY + 0.015 * S, L.hullHalfL - 1.04 * S);
    const periscopeBezel = makeMesh('driver_periscope_housing', makeRecessedPanel(0.42 * S, 0.12 * S, 0.14 * S, 0.024 * S, 0.04 * S, 0.008 * S), matTrim);
    periscopeBezel.position.set(0, L.hullDeckY + 0.055 * S, L.hullHalfL - 0.84 * S);
    const periscopeGlass = makeMesh('driver_periscope_glass', makeRoundedBox(0.32 * S, 0.065 * S, 0.03 * S, 0.008 * S, 1, 2.5), matOptic, false);
    periscopeGlass.position.set(0, L.hullDeckY + 0.055 * S, L.hullHalfL - 0.79 * S);
    chassisPivot.add(bellyPlate, frontPlow, driverHatch, periscopeBezel, periscopeGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlHousing = makeMesh(`headlight_housing_${tag}`, makeRecessedPanel(0.26 * S, 0.11 * S, 0.12 * S, 0.02 * S, 0.036 * S, 0.006 * S), matTrim);
        hlHousing.position.set(sgn * 0.68 * S, 0.76 * S, L.hullHalfL - 0.16 * S);
        hlHousing.rotation.x = -0.22;
        const hlLens = makeMesh(`headlight_strip_${tag}`, makeRoundedBox(0.19 * S, 0.048 * S, 0.025 * S, 0.006 * S, 1, 2.6), matEmissive, false);
        hlLens.position.set(sgn * 0.68 * S, 0.76 * S, L.hullHalfL - 0.11 * S);
        hlLens.rotation.x = -0.22;

        const shackleGeo = makeTaperedTube([
            [sgn * 0.44 * S, 0.58 * S, L.hullHalfL - 0.08 * S],
            [sgn * 0.44 * S, 0.56 * S, L.hullHalfL + 0.07 * S],
            [sgn * 0.52 * S, 0.56 * S, L.hullHalfL + 0.09 * S],
            [sgn * 0.52 * S, 0.58 * S, L.hullHalfL - 0.08 * S]
        ], 0.024 * S, 10, 6);
        const shackle = makeMesh(`front_tow_shackle_${tag}`, shackleGeo, matMetal);
        shackleGeo.dispose();

        const exhHousing = makeMesh(`rear_exhaust_shroud_${tag}`, makeRecessedPanel(0.46 * S, 0.20 * S, 0.12 * S, 0.028 * S, 0.05 * S, 0.008 * S), matTrim);
        exhHousing.rotation.y = Math.PI;
        exhHousing.position.set(sgn * 0.44 * S, 0.84 * S, -L.hullHalfL + 0.05 * S);
        const exhBaffle = makeMesh(`rear_exhaust_baffle_${tag}`, makeRoundedBox(0.36 * S, 0.04 * S, 0.06 * S, 0.008 * S, 1, 2.5), matMetal);
        exhBaffle.position.set(sgn * 0.44 * S, 0.84 * S, -L.hullHalfL + 0.02 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.20 * S, 0.09 * S, 0.06 * S, 0.016 * S, 0.025 * S, 0.005 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, 0.90 * S, -L.hullHalfL + 0.09 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.042 * S, 0.02 * S, 0.005 * S, 1, 2.5), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, 0.90 * S, -L.hullHalfL + 0.068 * S);

        const stowBox = makeMesh(`rear_sponson_box_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.20 * S, 0.62 * S, 0.016 * S, 2, 2.5)), matArmorAlt);
        stowBox.position.set(sgn * 0.86 * S, L.hullDeckY + 0.08 * S, -L.hullHalfL + 0.62 * S);

        chassisPivot.add(hlHousing, hlLens, shackle, exhHousing, exhBaffle, tlBezel, tlLens, stowBox);
    }

    const deckLouver = makeMesh('engine_deck_louver', makeRecessedPanel(1.24 * S, 0.08 * S, 0.82 * S, 0.04 * S, 0.045 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    deckLouver.position.set(0, L.hullDeckY - 0.005 * S, -L.hullHalfL + 0.74 * S);
    chassisPivot.add(deckLouver);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`engine_louver_fin_${i + 1}`, makeRoundedBox(1.12 * S, 0.026 * S, 0.08 * S, 0.006 * S, 1, 2.4), matMetal);
        fin.position.set(0, L.hullDeckY + 0.004 * S, -L.hullHalfL + (0.48 + i * 0.17) * S);
        fin.rotation.x = 0.25;
        chassisPivot.add(fin);
    }
    const rearPintle = makeMesh('rear_tow_pintle', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.12 * S, 0.14 * S, 0.016 * S, 2, 2.4)), matMetal);
    rearPintle.position.set(0, 0.64 * S, -L.hullHalfL + 0.02 * S);
    chassisPivot.add(rearPintle);

    const trackL = markNamedPart(buildTrackAssembly('track_l', chassisPivot, L.trackFrontZ, L.trackRearZ, L.trackCenterY, L.rRoadWheel, L.trackW, 0.052 * S, 14, matTrackBelt, matTrackPad));
    trackL.position.x = L.trackCenterX;
    const trackR = markNamedPart(buildTrackAssembly('track_r', chassisPivot, L.trackFrontZ, L.trackRearZ, L.trackCenterY, L.rRoadWheel, L.trackW, 0.052 * S, 14, matTrackBelt, matTrackPad));
    trackR.position.x = -L.trackCenterX;

    const roadWheelTireGeo = makeLatheProfile([
        [0, -0.17 * S], [L.rRoadWheel * 0.72, -0.17 * S], [L.rRoadWheel * 0.94, -0.14 * S],
        [L.rRoadWheel * 0.94, 0.14 * S], [L.rRoadWheel * 0.72, 0.17 * S], [0, 0.17 * S]
    ], 14);
    roadWheelTireGeo.rotateZ(Math.PI * 0.5);
    const roadWheelHubGeo = makeLatheProfile([
        [0, -0.19 * S], [L.rRoadWheel * 0.56, -0.19 * S], [L.rRoadWheel * 0.62, -0.12 * S],
        [L.rRoadWheel * 0.62, 0.12 * S], [L.rRoadWheel * 0.56, 0.19 * S], [0, 0.19 * S]
    ], 12);
    roadWheelHubGeo.rotateZ(Math.PI * 0.5);

    const sprocketGeo = makeLatheProfile([
        [0, -0.19 * S], [L.rSprocket * 0.88, -0.19 * S], [L.rSprocket * 0.96, -0.12 * S],
        [L.rSprocket * 0.96, 0.12 * S], [L.rSprocket * 0.88, 0.19 * S], [0, 0.19 * S]
    ], 12);
    sprocketGeo.rotateZ(Math.PI * 0.5);

    const wheelZList = [];
    const wheelCount = 5;
    for (let i = 0; i < wheelCount; i++) {
        const t = i / (wheelCount - 1);
        wheelZList.push(L.trackRearZ * 0.82 + t * (L.trackFrontZ * 0.82 - L.trackRearZ * 0.82));
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wx = sgn * L.trackCenterX;

        const frontIdlerPivot = mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [wx, L.trackCenterY + 0.05 * S, L.trackFrontZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        frontIdlerPivot.add(makeMesh(`idler_wheel_f${side}`, sprocketGeo, matWheelHub));
        makeStrutBetween(`idler_axle_f${side}`, [sgn * 0.72 * S, L.trackCenterY + 0.06 * S, L.trackFrontZ], [wx, L.trackCenterY + 0.05 * S, L.trackFrontZ], 0.055 * S, matTrim, { parent: chassisPivot });

        const rearDrivePivot = mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [wx, L.trackCenterY + 0.05 * S, L.trackRearZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        rearDrivePivot.add(makeMesh(`drive_sprocket_r${side}`, sprocketGeo, matWheelHub));
        makeStrutBetween(`drive_axle_r${side}`, [sgn * 0.72 * S, L.trackCenterY + 0.06 * S, L.trackRearZ], [wx, L.trackCenterY + 0.05 * S, L.trackRearZ], 0.06 * S, matTrim, { parent: chassisPivot });

        for (let i = 0; i < wheelZList.length; i++) {
            const wz = wheelZList[i];
            const rwPivot = mountPivotAtLocal(`wheel_m${i + 1}${side}_pivot`, chassisPivot, [wx, L.trackCenterY - 0.03 * S, wz], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            rwPivot.add(
                makeMesh(`roadwheel_tire_${i + 1}_${side}`, roadWheelTireGeo, matWheelTire),
                makeMesh(`roadwheel_hub_${i + 1}_${side}`, roadWheelHubGeo, matWheelHub)
            );
            makeStrutBetween(`suspension_arm_${i + 1}_${side}`, [sgn * 0.74 * S, L.hullBotY + 0.14 * S, wz - 0.08 * S], [wx - sgn * 0.06 * S, L.trackCenterY - 0.03 * S, wz], 0.042 * S, matTrim, { parent: chassisPivot });
        }
    }
    roadWheelTireGeo.dispose();
    roadWheelHubGeo.dispose();
    sprocketGeo.dispose();

    if (L.hasReactiveSkirts) {
        const skirtPts = [
            [-L.hullHalfL + 0.14 * S, 0.50 * S],
            [L.hullHalfL - 0.16 * S, 0.50 * S],
            [L.hullHalfL - 0.04 * S, 0.84 * S],
            [-L.hullHalfL + 0.06 * S, 0.88 * S]
        ];
        const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skirtPts, 0.09 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const skirtX = sgn * (L.trackCenterX + L.trackW * 0.5 + 0.075 * S);
            const skirt = makeMesh(`stealth_side_skirt_${side}`, skirtGeo, matArmor);
            skirt.position.set(skirtX, 0, 0);
            chassisPivot.add(skirt);

            makeStrutBetween(`skirt_brace_f_${side}`, [sgn * 0.96 * S, 0.82 * S, L.hullHalfL * 0.45], [skirtX - sgn * 0.03 * S, 0.76 * S, L.hullHalfL * 0.45], 0.045 * S, matTrim, { parent: chassisPivot });
            makeStrutBetween(`skirt_brace_r_${side}`, [sgn * 0.96 * S, 0.82 * S, -L.hullHalfL * 0.45], [skirtX - sgn * 0.03 * S, 0.76 * S, -L.hullHalfL * 0.45], 0.045 * S, matTrim, { parent: chassisPivot });

            for (let k = 0; k < 4; k++) {
                const ez = (-0.98 + k * 0.66) * S;
                const era = makeMesh(`era_panel_${k + 1}_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.26 * S, 0.54 * S, 0.012 * S, 2, 2.5)), matArmorAlt);
                era.position.set(skirtX + sgn * 0.06 * S, 0.70 * S, ez);
                chassisPivot.add(era);
            }

            const frontFender = makeMesh(`front_fender_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + 0.14 * S, 0.07 * S, 0.42 * S, 0.014 * S, 2, 2.4)), matArmorAlt);
            frontFender.position.set(sgn * L.trackCenterX, 0.84 * S, L.trackFrontZ + 0.20 * S);
            frontFender.rotation.x = 0.28;
            chassisPivot.add(frontFender);
        }
        skirtGeo.dispose();
    }

    const turretRingGeo = makeLatheProfile([
        [0, -0.04 * S], [0.84 * S, -0.04 * S], [0.88 * S, 0.01 * S],
        [0.84 * S, 0.05 * S], [0, 0.05 * S]
    ], 18);
    const turretRing = makeMesh('turret_slew_collar', turretRingGeo, matTrim);
    turretRing.position.set(0, L.hullDeckY - 0.01 * S, L.turretZ);
    chassisPivot.add(turretRing);
    turretRingGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, 0, -L.turretLen * 0.56],
            [0, 0, -L.turretLen * 0.36],
            [0, 0, L.turretLen * 0.08],
            [0, 0, L.turretLen * 0.44]
        ],
        [
            { t: 0.0, profile: sTurretRear },
            { t: 0.24, profile: sTurretBustle },
            { t: 0.66, profile: sTurretMid },
            { t: 1.0, profile: sTurretFront }
        ],
        { tubularSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
    ));
    const turretShell = markNamedPart(makeMesh('turret_stealth_shell', turretGeo, matArmor));
    turretPivot.add(turretShell);
    turretGeo.dispose();

    const bustleRack = makeMesh('turret_bustle_rack', makeRecessedPanel(1.06 * S, 0.24 * S, 0.22 * S, 0.03 * S, 0.06 * S, 0.01 * S), matTrim);
    bustleRack.rotation.y = Math.PI;
    bustleRack.position.set(0, 0.32 * S, -L.turretLen * 0.56 - 0.04 * S);
    turretPivot.add(bustleRack);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheek = makeMesh(`turret_cheek_plate_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.28 * S, 1.02 * S, 0.014 * S, 2, 2.5)), matArmorAlt);
        cheek.position.set(sgn * (L.turretW * 0.46), 0.27 * S, -0.12 * S);
        cheek.rotation.z = sgn * 0.28;
        turretPivot.add(cheek);

        mountSurfaceDecal(`turret_stencil_${side}`, cheek, decalStencil, [0.58 * S, 0.20 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: turretPivot
        });
    }

    const cmdCupola = makeMesh('commander_cupola_base', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.11 * S, 0.54 * S, 0.03 * S, 2, 2.4)), matArmorAlt);
    cmdCupola.position.set(0.32 * S, L.turretH + 0.03 * S, -0.18 * S);
    const cmdHatch = makeMesh('commander_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.05 * S, 0.42 * S, 0.02 * S, 2, 2.4)), matTrim);
    cmdHatch.position.set(0.32 * S, L.turretH + 0.095 * S, -0.18 * S);
    turretPivot.add(cmdCupola, cmdHatch);

    for (const [tag, px, pz, ry] of [['f', 0.32 * S, 0.06 * S, 0], ['l', 0.56 * S, -0.18 * S, Math.PI * 0.5], ['r', 0.08 * S, -0.18 * S, -Math.PI * 0.5]]) {
        const vis = makeMesh(`cupola_optic_${tag}`, makeRoundedBox(0.14 * S, 0.045 * S, 0.04 * S, 0.008 * S, 1, 2.5), matOptic, false);
        vis.position.set(px, L.turretH + 0.055 * S, pz);
        vis.rotation.y = ry;
        turretPivot.add(vis);
    }

    const loaderHatch = makeMesh('loader_flush_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.045 * S, 0.44 * S, 0.018 * S, 2, 2.4)), matArmorAlt);
    loaderHatch.position.set(-0.32 * S, L.turretH + 0.015 * S, -0.22 * S);
    turretPivot.add(loaderHatch);

    if (L.hasSensorPod) {
        const podPedestal = makeMesh('sensor_pod_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matTrim);
        podPedestal.position.set(-0.34 * S, L.turretH + 0.09 * S, 0.26 * S);
        const podHead = makeMesh('sensor_eoir_head', makeRecessedPanel(0.30 * S, 0.20 * S, 0.28 * S, 0.03 * S, 0.05 * S, 0.01 * S), matArmorAlt);
        podHead.position.set(-0.34 * S, L.turretH + 0.24 * S, 0.28 * S);
        const podLens = makeMesh('sensor_thermal_lens', makeRoundedBox(0.16 * S, 0.10 * S, 0.03 * S, 0.01 * S, 1, 2.5), matOptic, false);
        podLens.position.set(-0.34 * S, L.turretH + 0.24 * S, 0.405 * S);
        const podLaser = makeMesh('sensor_laser_core', makeRoundedBox(0.05 * S, 0.05 * S, 0.025 * S, 0.006 * S, 1, 2.5), matEmissive, false);
        podLaser.position.set(-0.24 * S, L.turretH + 0.24 * S, 0.405 * S);
        turretPivot.add(podPedestal, podHead, podLens, podLaser);

        const whipGeo = makeTaperedTube([
            [-0.50 * S, L.turretH - 0.02 * S, -0.86 * S],
            [-0.54 * S, L.turretH + 0.52 * S, -0.98 * S],
            [-0.58 * S, L.turretH + 1.04 * S, -1.14 * S]
        ], [0.024 * S, 0.014 * S, 0.006 * S], 10, 6);
        const whip = makeMesh('stealth_comms_mast', whipGeo, matMetal);
        whipGeo.dispose();
        turretPivot.add(whip);

        const smokeTubeGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.18 * S], [0, 0.18 * S]], 8);
        smokeTubeGeo.rotateX(Math.PI * 0.5);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rack = makeMesh(`smoke_pod_base_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.14 * S, 0.24 * S, 0.014 * S, 2, 2.4)), matTrim);
            rack.position.set(sgn * 0.78 * S, 0.34 * S, 0.42 * S);
            rack.rotation.y = sgn * 0.28;
            turretPivot.add(rack);
            for (let tIdx = 0; tIdx < 3; tIdx++) {
                const tube = makeMesh(`smoke_tube_${tIdx + 1}_${side}`, smokeTubeGeo, matMetal);
                tube.position.set(sgn * (0.82 + tIdx * 0.015) * S, (0.36 + (tIdx === 1 ? 0.03 : 0)) * S, (0.36 + tIdx * 0.06) * S);
                tube.rotation.set(-0.38, sgn * 0.32, 0);
                turretPivot.add(tube);
            }
        }
        smokeTubeGeo.dispose();
    }

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.barrelY, L.barrelPivotZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 8] }
    }));

    const mantlet = makeMesh('gun_mantlet_armor', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.36 * S, 0.024 * S, 2, 2.5)), matArmorAlt);
    mantlet.position.set(0, 0, 0.02 * S);
    barrelPitchPivot.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'cannon_recoil', kind: 'prismatic_slide', axes: ['z'], slideAxis: [0, 0, -1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, 0] });

    const barrelShroudGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, 0, 0.08 * S],
            [0, 0, L.barrelLen * 0.46],
            [0, 0, L.barrelLen - 0.24 * S]
        ],
        [
            { t: 0.0, profile: sBarrelBase },
            { t: 0.48, profile: sBarrelMid },
            { t: 1.0, profile: sBarrelTip }
        ],
        { tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
    ));
    const barrelShroud = markNamedPart(makeMesh('stealth_barrel_shroud', barrelShroudGeo, matArmor));
    recoilOffset.add(barrelShroud);
    barrelShroudGeo.dispose();

    const innerBoreGeo = makeLatheProfile([[0, 0.10 * S], [0.052 * S, 0.10 * S], [0.052 * S, L.barrelLen], [0, L.barrelLen]], 10);
    innerBoreGeo.rotateX(Math.PI * 0.5);
    const innerBore = makeMesh('cannon_inner_barrel', innerBoreGeo, matMetal);
    recoilOffset.add(innerBore);
    innerBoreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const railGlow = makeMesh(`barrel_capacitor_strip_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.028 * S, L.barrelLen * 0.54, 0.004 * S, 1, 2.5), matEmissive, false);
        railGlow.position.set(sgn * 0.118 * S, 0.01 * S, L.barrelLen * 0.42);
        recoilOffset.add(railGlow);
    }

    const muzzleBrake = makeMesh('stealth_muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.17 * S, 0.30 * S, 0.016 * S, 2, 2.4)), matTrim);
    muzzleBrake.position.set(0, 0, L.barrelLen - 0.10 * S);
    const muzzleTipCap = makeMesh('muzzle_bore_ring', makeRecessedPanel(0.15 * S, 0.13 * S, 0.06 * S, 0.025 * S, 0.03 * S, 0.006 * S), matMetal);
    muzzleTipCap.position.set(0, 0, L.barrelLen + 0.04 * S);
    recoilOffset.add(muzzleBrake, muzzleTipCap);

    addSocket('driver_seat', chassisPivot, [0, L.hullBotY + 0.34 * S, L.hullHalfL - 1.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.32 * S, L.turretH + 0.13 * S, -0.18 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider([hullMesh, trackL, trackR], { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretShell, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider(barrelShroud, { name: 'col_tank_barrel', type: 'box', parentNode: recoilPivot, layer: 'vehicle' });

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
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}