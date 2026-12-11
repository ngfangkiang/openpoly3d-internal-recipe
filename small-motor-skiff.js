// Asset: small_motor_skiff | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Open-cockpit V-hull utility motor skiff with articulated outboard motor, spinning prop, bow locker & bimini canopy.

export const meta = {
    id: 'small_motor_skiff',
    name: 'Small Motor Skiff',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_hatch', 'steerable_outboard'],
    sceneTags: ['vehicle', 'boat', 'skiff', 'watercraft', 'maritime', 'harbor', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_white', options: ['harbor_white', 'rescue_orange', 'coastal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 3.95, min: 3.4, max: 4.5, step: 0.25 },
        hasSunCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Utility Skiff', values: { colorway: 'harbor_white', accentColor: '', hullLength: 3.95, hasSunCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Runabout', values: { colorway: 'coastal_teal', accentColor: '', hullLength: 3.4, hasSunCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Rescue Skiff Open', values: { colorway: 'rescue_orange', accentColor: '', hullLength: 4.5, hasSunCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harbor Patrol', values: { colorway: 'harbor_white', accentColor: '#FF9E2C', hullLength: 4.2, hasSunCanopy: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Deck Rescue', values: { colorway: 'rescue_orange', accentColor: '#00E5FF', hullLength: 3.7, hasSunCanopy: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_wooden_dock', 'coastal_buoy_beacon', 'maritime_fishing_crate', 'harbor_lifebuoy_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeFuselageCockpitSection, makeTaperedTube, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_white', 'rescue_orange', 'coastal_teal'], 'harbor_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.4, 4.5, 3.95);
    const hasSunCanopy = options.hasSunCanopy !== undefined ? Boolean(options.hasSunCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasSunCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_white: { hull: '#F2F6FA', stripe: '#22579A', canopy: '#2B5B84', motor: '#2A313B', cushion: '#C93B4B', light: '#FF9E2C' },
        rescue_orange: { hull: '#E85D2A', stripe: '#FFF6E5', canopy: '#262C36', motor: '#252B33', cushion: '#252B33', light: '#00E5FF' },
        coastal_teal: { hull: '#2E7D7B', stripe: '#E8C57B', canopy: '#EFE6D5', motor: '#303842', cushion: '#D47A3C', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_white;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const beam = 1.68 * S;
    const halfW = beam * 0.5;

    const L = strictLayout({
        S,
        length: len,
        halfL,
        width: beam,
        halfW,
        floorY: 0.20 * S,
        gunwaleSternY: 0.64 * S,
        gunwaleMidY: 0.68 * S,
        gunwaleFwdY: 0.74 * S,
        gunwaleBowY: 0.84 * S,
        cockpitRearZ: -halfL + 0.20 * S,
        cockpitFrontZ: halfL * 0.50,
        midBenchZ: 0.08 * S,
        aftBenchZ: -halfL * 0.62,
        consoleZ: -halfL * 0.14,
        consoleX: -0.22 * S,
        canopyTopY: 1.78 * S,
        motorMountY: 0.60 * S,
        motorZ: -halfL - 0.05 * S,
        rProp: 0.13 * S,
        rSteerWheel: 0.16 * S,
        rBuoy: 0.22 * S,
        hasSunCanopy,
        openAmount
    });

    const matHull = makeMat('mat_skiff_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.24, metalness: 0.08, hdrClearcoat: 0.75, hdrClearcoatRoughness: 0.18
    });
    const matTrim = makeMat('mat_skiff_trim', 'secondary_trim', {
        color: '#2B313B', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMotor = makeMat('mat_skiff_motor', 'secondary_trim', {
        color: pal.motor, roughness: 0.30, metalness: 0.22, hdrClearcoat: 0.55
    });
    const matWood = makeMat('mat_skiff_teak', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_skiff_wood_dark', 'wood_natural', {
        color: '#6E4726', roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matChrome = makeMat('mat_skiff_chrome', 'metal_hardware', {
        color: '#CFD8E2', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matMetal = makeMat('mat_skiff_metal', 'metal_hardware', {
        color: '#6E7784', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_skiff_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matCanopy = makeMat('mat_skiff_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCushion = makeMat('mat_skiff_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.48, metalness: 0.02, microKind: 'leather'
    });
    const matBuoyRed = makeMat('mat_skiff_buoy_red', 'cloth_accent', {
        color: '#D93B3B', roughness: 0.52, metalness: 0.02
    });
    const matBuoyWhite = makeMat('mat_skiff_buoy_white', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matRope = makeMat('mat_skiff_rope', 'cloth_accent', {
        color: '#C8AE82', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_skiff_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matSpotlight = makeMat('mat_skiff_spotlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_skiff_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.2,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_skiff_nav_stbd', 'emissive_core', {
        color: '#22E568', roughness: 0.14, metalness: 0.05,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.2,
        nightEmissive: '#22E568', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matSternLight = makeMat('mat_skiff_stern_light', 'emissive_core', {
        color: '#FFF2C8', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF2C8', emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: '#FFF2C8', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFF2C8', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('mat_skiff_hull_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.58, w, h * 0.22);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, h * 0.82, w, h * 0.06);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SK-042', w * 0.5, h * 0.34, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.06, transparent: true });

    const matDashDecal = makeCanvasDecal('mat_skiff_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3B4E';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#0D2638';
        ctx.fillRect(28, 28, 220, 200);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(138, 128, 66, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(138, 128);
        ctx.lineTo(182, 92);
        ctx.stroke();
        for (const cx of [320, 434]) {
            ctx.beginPath();
            ctx.arc(cx, 128, 48, 0, Math.PI * 2);
            ctx.fillStyle = '#1C2430';
            ctx.fill();
            ctx.strokeStyle = '#B8C4D0';
            ctx.lineWidth = 5;
            ctx.stroke();
            ctx.strokeStyle = '#FF9E2C';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx, 128);
            ctx.lineTo(cx + 24, 96);
            ctx.stroke();
        }
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SONAR 14.2m', 138, 214, 200);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.08, transparent: false,
        emissive: '#00C8E8', emissiveIntensity: nightMode ? 0.85 : 0.14,
        dayEmissive: '#00C8E8', dayEmissiveIntensity: 0.14,
        nightEmissive: '#00C8E8', nightEmissiveIntensity: 0.85, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_white;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_skiff_hull) matByName.mat_skiff_hull.color.set(p.hull);
        if (matByName.mat_skiff_canopy) matByName.mat_skiff_canopy.color.set(p.canopy);
        if (matByName.mat_skiff_motor) matByName.mat_skiff_motor.color.set(p.motor);
        if (matByName.mat_skiff_cushion) matByName.mat_skiff_cushion.color.set(p.cushion);
        if (matByName.mat_skiff_spotlight) {
            matByName.mat_skiff_spotlight.color.set(lx);
            setDayEmissive(matByName.mat_skiff_spotlight, lx, 0.22);
            setNightEmissive(matByName.mat_skiff_spotlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Open-cockpit V-hull loft using uniform 10-vertex fuselage cockpit sections
    const zStern = -L.halfL;
    const zBow = L.halfL;
    const zToT = (z) => (z - zStern) / (zBow - zStern);

    const hullStations = [
        { t: zToT(zStern), profile: makeFuselageCockpitSection(L.halfW * 0.82, L.gunwaleSternY, L.gunwaleSternY, 0.05 * S, L.halfW * 0.68, { chineY: 0.20 * S, bellyWidthRatio: 0.60, closed: true, crownY: L.gunwaleSternY }) },
        { t: zToT(zStern + 0.14 * S), profile: makeFuselageCockpitSection(L.halfW * 0.85, L.gunwaleSternY, L.gunwaleSternY, 0.04 * S, L.halfW * 0.70, { chineY: 0.19 * S, bellyWidthRatio: 0.62, closed: true, crownY: L.gunwaleSternY }) },
        { t: zToT(L.cockpitRearZ), profile: makeFuselageCockpitSection(L.halfW * 0.88, L.gunwaleSternY + 0.01 * S, L.floorY, 0.03 * S, L.halfW * 0.73, { chineY: 0.18 * S, sillWidth: 0.085 * S, bellyWidthRatio: 0.62 }) },
        { t: zToT(-L.halfL * 0.34), profile: makeFuselageCockpitSection(L.halfW, L.gunwaleMidY, L.floorY, 0.0, L.halfW * 0.84, { chineY: 0.17 * S, sillWidth: 0.09 * S, bellyWidthRatio: 0.60 }) },
        { t: zToT(L.halfL * 0.16), profile: makeFuselageCockpitSection(L.halfW * 0.96, L.gunwaleFwdY, L.floorY, 0.01 * S, L.halfW * 0.80, { chineY: 0.19 * S, sillWidth: 0.09 * S, bellyWidthRatio: 0.54 }) },
        { t: zToT(L.cockpitFrontZ), profile: makeFuselageCockpitSection(L.halfW * 0.78, L.gunwaleBowY - 0.05 * S, L.floorY + 0.02 * S, 0.05 * S, L.halfW * 0.62, { chineY: 0.25 * S, sillWidth: 0.085 * S, bellyWidthRatio: 0.42 }) },
        { t: zToT(L.cockpitFrontZ + 0.08 * S), profile: makeFuselageCockpitSection(L.halfW * 0.74, L.gunwaleBowY - 0.03 * S, L.gunwaleBowY - 0.03 * S, 0.07 * S, L.halfW * 0.56, { chineY: 0.27 * S, bellyWidthRatio: 0.38, closed: true, crownY: L.gunwaleBowY - 0.02 * S }) },
        { t: zToT(L.halfL * 0.82), profile: makeFuselageCockpitSection(L.halfW * 0.42, L.gunwaleBowY + 0.02 * S, L.gunwaleBowY + 0.02 * S, 0.20 * S, L.halfW * 0.28, { chineY: 0.39 * S, bellyWidthRatio: 0.22, closed: true, crownY: L.gunwaleBowY + 0.03 * S }) },
        { t: zToT(zBow), profile: makeFuselageCockpitSection(0.055 * S, L.gunwaleBowY + 0.07 * S, L.gunwaleBowY + 0.07 * S, 0.42 * S, 0.03 * S, { chineY: 0.54 * S, bellyWidthRatio: 0.14, closed: true, crownY: L.gunwaleBowY + 0.08 * S }) }
    ];

    const hullGeo = makeLoftSurface([[0, 0, zStern], [0, 0, zBow]], hullStations, {
        tubularSeg: lodSeg(34, 20), radialSeg: 10, closed: true,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMain = markNamedPart(makeMesh('skiff_hull_main', hullGeo, matHull));
    chassisPivot.add(hullMain);
    hullGeo.dispose();

    // Keel skeg runner & hull registration decals
    const keelPts = [
        [0, 0.05 * S, zStern + 0.12 * S],
        [0, 0.015 * S, -L.halfL * 0.35],
        [0, 0.025 * S, L.halfL * 0.25],
        [0, 0.14 * S, L.halfL * 0.72],
        [0, 0.42 * S, zBow - 0.02 * S]
    ];
    chassisPivot.add(makeMesh('hull_keel_skeg', makeTaperedTube(keelPts, [0.036 * S, 0.042 * S, 0.04 * S, 0.032 * S, 0.022 * S], lodSeg(18, 10), 6, { profile: 'rect', aspect: 1.5, normalHint: [0, 1, 0] }), matTrim));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * L.halfW * 0.83, L.gunwaleSternY, zStern + 0.02 * S],
            [sgn * L.halfW * 1.005, L.gunwaleMidY, -L.halfL * 0.32],
            [sgn * L.halfW * 0.965, L.gunwaleFwdY, L.halfL * 0.16],
            [sgn * L.halfW * 0.77, L.gunwaleBowY - 0.03 * S, L.cockpitFrontZ + 0.04 * S],
            [sgn * L.halfW * 0.43, L.gunwaleBowY + 0.02 * S, L.halfL * 0.82],
            [sgn * 0.05 * S, L.gunwaleBowY + 0.07 * S, zBow + 0.01 * S]
        ];
        chassisPivot.add(makeMesh(`gunwale_rubrail_${tag}`, makeTaperedTube(railPts, 0.034 * S, lodSeg(22, 12), 7, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matTrim));

        mountSurfaceDecal(`hull_reg_decal_${tag}`, hullMain, matHullDecal, [1.18 * S, 0.28 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, offsetUV: [0.10 * S, -0.04 * S],
            conformToSurface: 'auto', parent: chassisPivot
        });
    }

    // Bow stainless stem cap & mooring cleat
    const bowCap = makeMesh('bow_stem_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.16 * S, 0.022 * S, 2, 2.4)), matChrome);
    bowCap.position.set(0, L.gunwaleBowY + 0.045 * S, zBow - 0.06 * S);
    const cleatBase = makeMesh('bow_cleat_base', makeRoundedBox(0.06 * S, 0.035 * S, 0.12 * S, 0.008 * S, 1, 2.6), matChrome);
    cleatBase.position.set(0, L.gunwaleBowY + 0.045 * S, zBow - 0.24 * S);
    const cleatHorn = makeMesh('bow_cleat_horn', makeRoundedBox(0.036 * S, 0.026 * S, 0.22 * S, 0.008 * S, 1, 2.6), matChrome);
    cleatHorn.position.set(0, L.gunwaleBowY + 0.072 * S, zBow - 0.24 * S);
    chassisPivot.add(bowCap, cleatBase, cleatHorn);

    // 2. Teak cockpit floorboards & benches
    const floorLen = (L.cockpitFrontZ - L.cockpitRearZ) * 0.90;
    const floorCenterZ = (L.cockpitFrontZ + L.cockpitRearZ) * 0.5;
    for (let i = -2; i <= 2; i++) {
        const plankW = 0.175 * S;
        const plank = makeMesh(`cockpit_plank_${i + 3}`, makeRoundedBox(plankW, 0.022 * S, floorLen, 0.005 * S, 1, 2.6), i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(i * 0.195 * S, L.floorY + 0.011 * S, floorCenterZ);
        chassisPivot.add(plank);
    }

    const midBench = markNamedPart(makeMesh('bench_mid_thwart', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.055 * S, 0.34 * S, 0.012 * S, 2, 2.5)), matWood));
    midBench.position.set(0, L.floorY + 0.30 * S, L.midBenchZ);
    const aftBench = markNamedPart(makeMesh('bench_aft_helm', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.055 * S, 0.38 * S, 0.012 * S, 2, 2.5)), matWood));
    aftBench.position.set(0, L.floorY + 0.30 * S, L.aftBenchZ);
    const aftCushion = makeMesh('aft_seat_cushion', makeRoundedBox(0.56 * S, 0.068 * S, 0.34 * S, 0.024 * S, 2, 2.3), matCushion);
    aftCushion.position.set(L.consoleX, L.floorY + 0.352 * S, L.aftBenchZ);
    chassisPivot.add(midBench, aftBench, aftCushion);

    for (const [bTag, bz, spanX] of [['mid', L.midBenchZ, L.halfW * 0.74], ['aft', L.aftBenchZ, L.halfW * 0.68]]) {
        for (const sgn of [-1, 1]) {
            const leg = makeMesh(`bench_knee_${bTag}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.07 * S, 0.31 * S, 0.24 * S, 0.01 * S, 1, 2.5), matHull);
            leg.position.set(sgn * spanX, L.floorY + 0.15 * S, bz);
            chassisPivot.add(leg);
        }
    }

    // 3. Articulated Bow Storage Locker (Recessed well + hinged teak lid)
    const lockerZ = L.cockpitFrontZ + 0.34 * S;
    const lockerW = 0.56 * S;
    const lockerD = 0.38 * S;
    const lockerWell = makeMesh('bow_locker_well', makeRecessedPanel(lockerW, 0.07 * S, lockerD, 0.036 * S, 0.045 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    lockerWell.position.set(0, L.gunwaleBowY - 0.012 * S, lockerZ);
    chassisPivot.add(lockerWell);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', chassisPivot, [0, L.gunwaleBowY + 0.024 * S, lockerZ - lockerD * 0.46], {
        role: 'hatch_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const lidPanel = makeMesh('bow_locker_lid', bakeConvexEdgeHighlight(makeRoundedBox(lockerW * 0.94, 0.032 * S, lockerD * 0.92, 0.009 * S, 2, 2.5)), matWood);
    lidPanel.position.set(0, 0.014 * S, lockerD * 0.46);
    const lidLatch = makeMesh('bow_locker_latch', makeRoundedBox(0.08 * S, 0.022 * S, 0.045 * S, 0.006 * S, 1, 2.6), matChrome);
    lidLatch.position.set(0, 0.034 * S, lockerD * 0.80);
    lidOffset.add(lidPanel, lidLatch);
    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`bow_locker_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.6), matChrome);
        hinge.position.set(sgn * 0.16 * S, 0.01 * S, 0);
        lidOffset.add(hinge);
    }

    // 4. Compact Helm Console (Starboard-offset pedestal, gauge decal, windscreen, steering wheel & throttle)
    const consoleGrp = makeGroup('helm_console_group');
    consoleGrp.position.set(L.consoleX, L.floorY, L.consoleZ);
    chassisPivot.add(consoleGrp);

    const consoleBase = markNamedPart(makeMesh('helm_console_body', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.66 * S, 0.42 * S, 0.04 * S, 2, 2.4, 0.90)), matHull));
    consoleBase.position.set(0, 0.33 * S, 0);
    const dashBezel = makeMesh('helm_dash_bezel', makeRecessedPanel(0.46 * S, 0.24 * S, 0.06 * S, 0.022 * S, 0.032 * S, 0.007 * S), matTrim);
    dashBezel.position.set(0, 0.56 * S, -0.18 * S);
    dashBezel.rotation.set(-0.34, Math.PI, 0);
    const dashScreen = makeMesh('helm_dash_screen', makeRoundedBox(0.38 * S, 0.18 * S, 0.014 * S, 0.004 * S, 1, 2.6), matDashDecal, false);
    dashScreen.position.set(0, 0.562 * S, -0.194 * S);
    dashScreen.rotation.set(-0.34, Math.PI, 0);
    consoleGrp.add(consoleBase, dashBezel, dashScreen);

    const screenGlass = makeMesh('helm_windscreen', makeRoundedBox(0.50 * S, 0.30 * S, 0.022 * S, 0.01 * S, 2, 2.6), matGlass, false);
    screenGlass.position.set(0, 0.78 * S, 0.04 * S);
    screenGlass.rotation.x = -0.32;
    const grabPts = [
        [-0.27 * S, 0.65 * S, 0.06 * S],
        [-0.27 * S, 0.96 * S, -0.02 * S],
        [0, 0.98 * S, -0.03 * S],
        [0.27 * S, 0.96 * S, -0.02 * S],
        [0.27 * S, 0.65 * S, 0.06 * S]
    ];
    const grabRail = makeMesh('helm_grab_rail', makeTaperedTube(grabPts, 0.015 * S, lodSeg(16, 10), 6), matChrome);
    consoleGrp.add(screenGlass, grabRail);

    // Steering column + wheel + side throttle
    const steerHub = makeMesh('steer_column', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.034 * S, 0.14 * S], [0, 0.14 * S]], 10), matTrim);
    steerHub.position.set(0.04 * S, 0.46 * S, -0.19 * S);
    steerHub.rotation.x = -1.24;
    consoleGrp.add(steerHub);

    const wheelGrp = makeGroup('helm_steering_wheel');
    wheelGrp.position.set(0.04 * S, 0.50 * S, -0.32 * S);
    wheelGrp.rotation.x = 0.32;
    const wheelRimGeo = new THREE.TorusGeometry(L.rSteerWheel, 0.017 * S, 8, lodSeg(20, 14));
    wheelGrp.add(makeMesh('steer_wheel_rim', wheelRimGeo, matChrome));
    wheelRimGeo.dispose();
    wheelGrp.add(makeMesh('steer_wheel_cap', makeRoundedBox(0.068 * S, 0.068 * S, 0.042 * S, 0.018 * S, 1, 2.2), matTrim));
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
        makeStrutBetween(`steer_spoke_${k}`, [0, 0, 0], [Math.cos(ang) * L.rSteerWheel, Math.sin(ang) * L.rSteerWheel, 0], 0.010 * S, matChrome, { parent: wheelGrp });
    }
    consoleGrp.add(wheelGrp);

    const throtBox = makeMesh('throttle_housing', makeRoundedBox(0.065 * S, 0.13 * S, 0.11 * S, 0.012 * S, 1, 2.5), matChrome);
    throtBox.position.set(-0.29 * S, 0.54 * S, -0.04 * S);
    const throtArm = makeMesh('throttle_lever', makeRoundedBox(0.018 * S, 0.17 * S, 0.022 * S, 0.005 * S, 1, 2.5), matChrome);
    throtArm.position.set(-0.33 * S, 0.62 * S, 0.01 * S);
    throtArm.rotation.x = 0.32;
    const throtKnob = makeMesh('throttle_knob', makeRoundedBox(0.055 * S, 0.042 * S, 0.042 * S, 0.016 * S, 1, 2.2), matCushion);
    throtKnob.position.set(-0.335 * S, 0.70 * S, 0.036 * S);
    consoleGrp.add(throtBox, throtArm, throtKnob);

    // 5. Articulated Outboard Motor (motor_steer_pivot -> prop_rotor_pivot)
    const transomPlate = makeMesh('transom_clamp_plate', makeRoundedBox(0.42 * S, 0.24 * S, 0.036 * S, 0.008 * S, 1, 2.6), matMetal);
    transomPlate.position.set(0, L.motorMountY - 0.05 * S, zStern - 0.006 * S);
    chassisPivot.add(transomPlate);

    const motorSteerPivot = markNamedPart(mountPivotAtLocal('motor_steer_pivot', chassisPivot, [0, L.motorMountY, L.motorZ], {
        role: 'rudder_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));

    const clampBracket = makeMesh('outboard_clamp_bracket', makeRoundedBox(0.24 * S, 0.18 * S, 0.16 * S, 0.018 * S, 2, 2.5), matMetal);
    clampBracket.position.set(0, -0.02 * S, -0.02 * S);
    const motorCowl = markNamedPart(makeMesh('outboard_cowling', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.38 * S, 0.46 * S, 0.065 * S, 2, 2.3, 0.88)), matMotor));
    motorCowl.position.set(0, 0.22 * S, -0.15 * S);
    const motorCap = makeMesh('outboard_cowl_cap', makeRoundedBox(0.26 * S, 0.065 * S, 0.36 * S, 0.024 * S, 2, 2.4), matHull);
    motorCap.position.set(0, 0.415 * S, -0.15 * S);
    const motorVent = makeMesh('outboard_rear_vent', makeRecessedPanel(0.18 * S, 0.12 * S, 0.04 * S, 0.016 * S, 0.02 * S, 0.005 * S), matTrim);
    motorVent.rotation.y = Math.PI;
    motorVent.position.set(0, 0.26 * S, -0.372 * S);
    const motorLeg = makeMesh('outboard_mid_leg', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.48 * S, 0.20 * S, 0.026 * S, 2, 2.4, 0.84)), matMotor);
    motorLeg.position.set(0, -0.22 * S, -0.14 * S);
    const cavPlate = makeMesh('outboard_cavitation_plate', makeRoundedBox(0.26 * S, 0.024 * S, 0.30 * S, 0.008 * S, 1, 2.6), matMetal);
    cavPlate.position.set(0, -0.34 * S, -0.17 * S);
    const lowerSkeg = makeMesh('outboard_lower_skeg', makeRoundedBox(0.026 * S, 0.18 * S, 0.16 * S, 0.006 * S, 1, 2.5, 0.72), matMetal);
    lowerSkeg.position.set(0, -0.52 * S, -0.14 * S);

    const gearcaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0.02 * S], [0.056 * S, 0.14 * S], [0.042 * S, 0.26 * S], [0, 0.29 * S]], 12);
    gearcaseGeo.rotateX(Math.PI * 0.5);
    const gearcase = makeMesh('outboard_gearcase', gearcaseGeo, matMetal);
    gearcase.position.set(0, -0.45 * S, -0.26 * S);
    gearcaseGeo.dispose();

    const tillerPts = [[0.10 * S, 0.08 * S, -0.02 * S], [0.14 * S, 0.14 * S, 0.26 * S], [0.14 * S, 0.16 * S, 0.48 * S]];
    const tillerArm = makeMesh('outboard_tiller_arm', makeTaperedTube(tillerPts, [0.024 * S, 0.022 * S, 0.028 * S], 10, 8), matTrim);
    motorSteerPivot.add(clampBracket, motorCowl, motorCap, motorVent, motorLeg, cavPlate, lowerSkeg, gearcase, tillerArm);

    // Spinning 3-blade brass propeller
    const propPivot = markNamedPart(mountPivotAtLocal('prop_rotor_pivot', motorSteerPivot, [0, -0.45 * S, -0.28 * S], {
        role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 420, spinAxis: 'z' }
    }));
    const propHubGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.038 * S, 0.08 * S], [0, 0.11 * S]], 10);
    propHubGeo.rotateX(-Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_hub', propHubGeo, matBrass));
    propHubGeo.dispose();
    const bladeGeo = makeRoundedBox(0.068 * S, L.rProp, 0.016 * S, 0.006 * S, 1, 2.4, 1.18);
    for (let b = 0; b < 3; b++) {
        const bGrp = makeGroup(`prop_blade_mount_${b}`);
        bGrp.rotation.z = (b * Math.PI * 2) / 3;
        const blade = makeMesh(`propeller_blade_${b}`, bladeGeo, matBrass);
        blade.position.set(0, L.rProp * 0.56, -0.03 * S);
        blade.rotation.y = 0.42;
        bGrp.add(blade);
        propPivot.add(bGrp);
    }
    bladeGeo.dispose();

    // 6. Toggleable Bimini Sun Canopy (Structure Knob)
    if (L.hasSunCanopy) {
        const canopyGrp = markNamedPart(makeGroup('bimini_canopy_group'));
        chassisPivot.add(canopyGrp);
        const archHalfW = L.halfW * 0.90;
        const archBaseY = L.gunwaleMidY - 0.01 * S;
        const archFwdZ = 0.24 * S;
        const archRearZ = -1.04 * S;
        for (const [aTag, az] of [['fwd', archFwdZ], ['aft', archRearZ]]) {
            const pts = [
                [-archHalfW, archBaseY, az],
                [-archHalfW * 0.94, L.canopyTopY - 0.10 * S, az],
                [0, L.canopyTopY, az],
                [archHalfW * 0.94, L.canopyTopY - 0.10 * S, az],
                [archHalfW, archBaseY, az]
            ];
            canopyGrp.add(makeMesh(`bimini_arch_${aTag}`, makeTaperedTube(pts, 0.018 * S, lodSeg(18, 10), 6), matChrome));
            for (const sgn of [-1, 1]) {
                const foot = makeMesh(`bimini_mount_${aTag}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.04 * S, 0.08 * S, 0.008 * S, 1, 2.6), matChrome);
                foot.position.set(sgn * archHalfW, archBaseY, az);
                canopyGrp.add(foot);
            }
        }
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`bimini_side_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * archHalfW * 0.92, L.canopyTopY - 0.08 * S, archFwdZ], [sgn * archHalfW * 0.92, L.canopyTopY - 0.08 * S, archRearZ], 0.015 * S, matChrome, { parent: canopyGrp });
            makeStrutBetween(`bimini_rear_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * archHalfW * 0.90, L.canopyTopY - 0.12 * S, archRearZ], [sgn * L.halfW * 0.84, L.gunwaleSternY, zStern + 0.22 * S], 0.013 * S, matChrome, { parent: canopyGrp });
        }
        const clothGeo = makeSubdividedSheet(archHalfW * 1.92, (archFwdZ - archRearZ) * 1.04, 0.016 * S, {
            segX: 10, segY: 8, wrapCurvX: 0.42, centered: true
        });
        clothGeo.rotateX(Math.PI * 0.5);
        const cloth = makeMesh('bimini_canvas_top', clothGeo, matCanopy);
        cloth.receiveShadow = false;
        cloth.position.set(0, L.canopyTopY + 0.012 * S, (archFwdZ + archRearZ) * 0.5);
        canopyGrp.add(cloth);
        clothGeo.dispose();
    }

    // 7. Hero Asymmetry & Maritime Equipment (Port rod + tackle crate, Starboard lifebuoy, Stern fuel tank + hose, Foredeck rope)
    // Port side: fishing rod holder + rod + wooden tackle crate
    const rodTube = makeMesh('port_rod_holder', makeRoundedBox(0.055 * S, 0.24 * S, 0.055 * S, 0.022 * S, 1, 2.2), matChrome);
    rodTube.position.set(L.halfW * 0.88, L.gunwaleMidY + 0.06 * S, -0.58 * S);
    rodTube.rotation.set(-0.42, 0, -0.26);
    const rodPts = [
        [L.halfW * 0.88, L.gunwaleMidY + 0.04 * S, -0.58 * S],
        [L.halfW * 1.06, L.gunwaleMidY + 0.52 * S, -0.82 * S],
        [L.halfW * 1.24, L.gunwaleMidY + 0.96 * S, -1.08 * S]
    ];
    const fishingRod = makeMesh('port_fishing_rod', makeTaperedTube(rodPts, [0.016 * S, 0.011 * S, 0.005 * S], 12, 6), matTrim);
    const tackleCrate = makeMesh('port_tackle_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.30 * S, 0.014 * S, 2, 2.5)), matWoodDark);
    tackleCrate.position.set(0.32 * S, L.floorY + 0.135 * S, 0.52 * S);
    tackleCrate.rotation.y = 0.09;
    const crateLid = makeMesh('port_tackle_crate_lid', makeRoundedBox(0.44 * S, 0.032 * S, 0.32 * S, 0.008 * S, 1, 2.6), matWood);
    crateLid.position.set(0.32 * S, L.floorY + 0.262 * S, 0.52 * S);
    crateLid.rotation.y = 0.09;
    chassisPivot.add(rodTube, fishingRod, tackleCrate, crateLid);

    // Starboard side: iconic red-and-white lifebuoy mounted on outer gunwale
    const buoyGrp = makeGroup('starboard_lifebuoy_group');
    buoyGrp.position.set(-L.halfW * 1.02, L.gunwaleMidY - 0.14 * S, 0.28 * S);
    buoyGrp.rotation.y = Math.PI * 0.5;
    const buoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.062 * S, 10, lodSeg(20, 14));
    buoyGrp.add(makeMesh('lifebuoy_ring', buoyGeo, matBuoyRed));
    buoyGeo.dispose();
    const bandGeo = new THREE.TorusGeometry(0.065 * S, 0.012 * S, 6, 12);
    for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) * 0.5;
        const band = makeMesh(`lifebuoy_band_${k}`, bandGeo, matBuoyWhite);
        band.position.set(Math.cos(a) * L.rBuoy, Math.sin(a) * L.rBuoy, 0);
        band.rotation.set(Math.PI * 0.5, a, 0);
        buoyGrp.add(band);
    }
    bandGeo.dispose();
    makeStrutBetween('lifebuoy_bracket', [0, L.rBuoy * 0.65, 0], [0, L.rBuoy * 0.65, 0.11 * S], 0.016 * S, matChrome, { parent: buoyGrp });
    chassisPivot.add(buoyGrp);

    // Stern portable red marine fuel tank + braided fuel hose into outboard
    const fuelTank = makeMesh('stern_fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.24 * S, 0.28 * S, 0.03 * S, 2, 2.4)), matBuoyRed);
    fuelTank.position.set(0.36 * S, L.floorY + 0.135 * S, zStern + 0.42 * S);
    const fuelCap = makeMesh('stern_fuel_cap', makeRoundedBox(0.065 * S, 0.04 * S, 0.065 * S, 0.02 * S, 1, 2.2), matTrim);
    fuelCap.position.set(0.42 * S, L.floorY + 0.268 * S, zStern + 0.42 * S);
    const hosePts = [
        [0.32 * S, L.floorY + 0.25 * S, zStern + 0.34 * S],
        [0.24 * S, L.gunwaleSternY + 0.05 * S, zStern + 0.10 * S],
        [0.10 * S, L.motorMountY + 0.08 * S, L.motorZ - 0.04 * S]
    ];
    const fuelHose = makeMesh('stern_fuel_hose', makeTaperedTube(hosePts, 0.014 * S, 12, 6), matTrim);
    chassisPivot.add(fuelTank, fuelCap, fuelHose);

    // Coiled mooring rope on foredeck (port-forward)
    const ropeGeo = new THREE.TorusGeometry(0.11 * S, 0.024 * S, 7, 16);
    ropeGeo.rotateX(Math.PI * 0.5);
    for (let r = 0; r < 2; r++) {
        const coil = makeMesh(`foredeck_rope_${r}`, ropeGeo, matRope);
        coil.position.set(0.24 * S, L.gunwaleBowY + 0.024 * S + r * 0.036 * S, L.halfL * 0.72);
        chassisPivot.add(coil);
    }
    ropeGeo.dispose();

    // 8. Navigation Lights, Bow Spotlight & Stern Anchor Mast (Night Mode Ready)
    const spotHousing = makeMesh('bow_spotlight_housing', makeRoundedBox(0.12 * S, 0.085 * S, 0.095 * S, 0.022 * S, 2, 2.4), matChrome);
    spotHousing.position.set(0, L.gunwaleBowY + 0.11 * S, zBow - 0.14 * S);
    const spotLens = makeMesh('bow_spotlight_lens', makeRoundedBox(0.09 * S, 0.055 * S, 0.02 * S, 0.01 * S, 1, 2.6), matSpotlight, false);
    spotLens.position.set(0, L.gunwaleBowY + 0.11 * S, zBow - 0.09 * S);
    chassisPivot.add(spotHousing, spotLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'port' : 'stbd';
        const navBox = makeMesh(`nav_lamp_shroud_${tag}`, makeRoundedBox(0.062 * S, 0.055 * S, 0.085 * S, 0.012 * S, 1, 2.5), matChrome);
        navBox.position.set(sgn * L.halfW * 0.50, L.gunwaleBowY + 0.048 * S, L.halfL * 0.74);
        const navLens = makeMesh(`nav_lamp_lens_${tag}`, makeRoundedBox(0.042 * S, 0.034 * S, 0.048 * S, 0.008 * S, 1, 2.6), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (L.halfW * 0.50 + 0.016 * S), L.gunwaleBowY + 0.048 * S, L.halfL * 0.74 + 0.022 * S);
        chassisPivot.add(navBox, navLens);
    }

    const sternPoleTopY = L.gunwaleSternY + 0.62 * S;
    makeStrutBetween('stern_light_pole', [L.halfW * 0.76, L.gunwaleSternY - 0.02 * S, zStern + 0.14 * S], [L.halfW * 0.76, sternPoleTopY, zStern + 0.14 * S], 0.014 * S, matChrome, { parent: chassisPivot });
    const sternGlobe = makeMesh('stern_anchor_light', makeRoundedBox(0.068 * S, 0.082 * S, 0.068 * S, 0.026 * S, 2, 2.2), matSternLight, false);
    sternGlobe.position.set(L.halfW * 0.76, sternPoleTopY + 0.042 * S, zStern + 0.14 * S);
    const sternCap = makeMesh('stern_light_cap', makeRoundedBox(0.082 * S, 0.02 * S, 0.082 * S, 0.008 * S, 1, 2.4), matTrim);
    sternCap.position.set(L.halfW * 0.76, sternPoleTopY + 0.088 * S, zStern + 0.14 * S);
    chassisPivot.add(sternGlobe, sternCap);

    // 9. Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [L.consoleX, L.floorY + 0.39 * S, L.aftBenchZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0, L.floorY + 0.33 * S, L.midBenchZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cargo_slot_1', chassisPivot, [-0.24 * S, L.floorY + 0.03 * S, 0.54 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_wake', propPivot, [0, 0, -0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullMain, { name: 'col_skiff_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(motorSteerPivot, { name: 'col_outboard_motor', type: 'box', parentNode: motorSteerPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.width.toFixed(4)),
            propRadius: Number(L.rProp.toFixed(4))
        }
    });
}