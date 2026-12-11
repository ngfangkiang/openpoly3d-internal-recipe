// Asset: harbor_speedboat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sculpted deep-V harbor patrol speedboat with recessed open cockpit, articulated twin outboards,
// bow anchor hatch, wraparound marine windshield, 512px hull livery, and optional spinning radar arch.

export const meta = {
    id: 'harbor_speedboat',
    name: 'Harbor Speedboat',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'watercraft', 'harbor_patrol'],
    sceneTags: ['vehicle', 'boat', 'speedboat', 'harbor', 'marine', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_rescue', options: ['harbor_rescue', 'marina_cobalt', 'coast_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.5, max: 6.0, step: 0.25 },
        hasRadarArch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Rescue', values: { colorway: 'harbor_rescue', accentColor: '', hullLength: 5.2, hasRadarArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Runabout', values: { colorway: 'marina_cobalt', accentColor: '', hullLength: 4.5, hasRadarArch: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Patrol Open', values: { colorway: 'harbor_rescue', accentColor: '', hullLength: 6.0, hasRadarArch: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Coast Patrol', values: { colorway: 'coast_stealth', accentColor: '#00E5FF', hullLength: 5.45, hasRadarArch: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Marina Sport Open', values: { colorway: 'marina_cobalt', accentColor: '#FF9E2C', hullLength: 5.0, hasRadarArch: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_dock_crane', 'port_lighthouse_beacon', 'marina_floating_pier', 'harbor_tugboat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, makeLoftSurface, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_rescue', 'marina_cobalt', 'coast_stealth'], 'harbor_rescue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.5, 6.0, 5.2);
    const hasRadarArch = options.hasRadarArch !== undefined ? Boolean(options.hasRadarArch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasRadarArch, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_rescue: { hull: '#F2F6FA', stripe: '#E04826', bottom: '#233142', seat: '#344052', cowl: '#1F2630', light: '#FF9E2C', code: 'HP-07' },
        marina_cobalt: { hull: '#F4F7FB', stripe: '#2563EB', bottom: '#1E293B', seat: '#EFE7D6', cowl: '#1D2430', light: '#00E5FF', code: 'MR-14' },
        coast_stealth: { hull: '#424B57', stripe: '#20262E', bottom: '#171C24', seat: '#2B313B', cowl: '#14181F', light: '#00E5FF', code: 'CG-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_rescue;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beam: 2.08 * S,
        halfW: 1.04 * S,
        keelY: 0.0,
        chineY: 0.36 * S,
        gunwaleY: 0.88 * S,
        cockpitFloorY: 0.34 * S,
        cockpitFrontZ: hullLength * 0.14 * S,
        cockpitRearZ: -hullLength * 0.32 * S,
        cockpitHalfW: 0.76 * S,
        archZ: -hullLength * 0.25 * S,
        archTopY: 2.12 * S,
        transomZ: -hullLength * 0.5 * S,
        outboardSpacingX: 0.34 * S,
        rProp: 0.17 * S,
        rHelm: 0.20 * S,
        rBuoy: 0.23 * S
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', { color: pal.hull, roughness: 0.20, metalness: 0.08, hdrClearcoat: 0.82 });
    const matStripe = makeMat('mat_boat_stripe', 'primary_surface', { color: pal.stripe, roughness: 0.24, metalness: 0.10, hdrClearcoat: 0.70 });
    const matBottom = makeMat('mat_boat_bottom', 'secondary_trim', { color: pal.bottom, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines' });
    const matRubber = makeMat('mat_boat_rubber', 'secondary_trim', { color: '#1F242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matTeak = makeMat('mat_boat_teak', 'wood_natural', { color: '#A57242', roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matSeat = makeMat('mat_boat_seat', 'cloth_accent', { color: pal.seat, roughness: 0.52, metalness: 0.02, microKind: 'leather' });
    const matCowl = makeMat('mat_boat_cowl', 'secondary_trim', { color: pal.cowl, roughness: 0.26, metalness: 0.22, hdrClearcoat: 0.65 });
    const matChrome = makeMat('mat_boat_chrome', 'metal_hardware', { color: '#CED8E2', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matProp = makeMat('mat_boat_prop', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z' });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matBuoy = makeMat('mat_boat_buoy', 'cloth_accent', { color: '#FF5722', roughness: 0.48, metalness: 0.02 });

    const matNavRed = makeMat('mat_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.32, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.12, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.32, nightEmissive: '#00E676', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_boat_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.75 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30, nightEmissive: lightHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matDeckLight = makeMat('mat_deck_light', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.20, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('mat_hull_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.24, w, h * 0.44);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, h * 0.72, w, h * 0.10);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.52, h * 0.46, w * 0.78);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.06, transparent: true });

    const matHelmScreen = makeCanvasDecal('mat_helm_sonar_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E4A68';
        ctx.lineWidth = 3;
        for (let i = 1; i < 4; i++) {
            ctx.beginPath();
            ctx.arc(w * 0.34, h * 0.54, i * 32, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.54);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('28.4 KT', w * 0.60, h * 0.38, w * 0.34);
        ctx.fillStyle = '#94D2FF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('HDG 042', w * 0.60, h * 0.62, w * 0.34);
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(w * 0.60, h * 0.74, w * 0.28, 16);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.35, nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_rescue;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_stripe) matByName.mat_boat_stripe.color.set(p.stripe);
        if (matByName.mat_boat_bottom) matByName.mat_boat_bottom.color.set(p.bottom);
        if (matByName.mat_boat_seat) matByName.mat_boat_seat.color.set(p.seat);
        if (matByName.mat_boat_cowl) matByName.mat_boat_cowl.color.set(p.cowl);
        if (matByName.mat_boat_beacon) {
            matByName.mat_boat_beacon.color.set(lx);
            setDayEmissive(matByName.mat_boat_beacon, lx, 0.30);
            setNightEmissive(matByName.mat_boat_beacon, lx, 1.75);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // Primary Deep-V Hull with Open Recessed Cockpit Bay (10-vertex consistent loft topology)
    const hullPath = [
        [0, 0, L.transomZ],
        [0, 0, L.cockpitRearZ - 0.09 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, -0.55 * S],
        [0, 0, 0.25 * S],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.09 * S],
        [0, 0, L.halfL * 0.64],
        [0, 0, L.halfL * 0.90],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(L.halfW * 0.84, L.gunwaleY - 0.04 * S, L.gunwaleY - 0.04 * S, 0.07 * S, L.cockpitHalfW * 0.90, { closed: true, chineY: 0.30 * S, bellyWidthRatio: 0.56, crownY: L.gunwaleY - 0.02 * S }) },
        { t: 0.16, profile: makeFuselageCockpitSection(L.halfW * 0.89, L.gunwaleY - 0.02 * S, L.gunwaleY - 0.02 * S, 0.04 * S, L.cockpitHalfW * 0.92, { closed: true, chineY: 0.33 * S, bellyWidthRatio: 0.54, crownY: L.gunwaleY }) },
        { t: 0.18, profile: makeFuselageCockpitSection(L.halfW * 0.91, L.gunwaleY, L.cockpitFloorY, 0.02 * S, L.cockpitHalfW * 0.94, { chineY: 0.34 * S, bellyWidthRatio: 0.52 }) },
        { t: 0.39, profile: makeFuselageCockpitSection(L.halfW * 0.99, L.gunwaleY + 0.01 * S, L.cockpitFloorY, 0.00, L.cockpitHalfW, { chineY: 0.36 * S, bellyWidthRatio: 0.48 }) },
        { t: 0.55, profile: makeFuselageCockpitSection(L.halfW * 1.00, L.gunwaleY + 0.04 * S, L.cockpitFloorY, 0.00, L.cockpitHalfW * 0.95, { chineY: 0.38 * S, bellyWidthRatio: 0.42 }) },
        { t: 0.64, profile: makeFuselageCockpitSection(L.halfW * 0.92, L.gunwaleY + 0.06 * S, L.cockpitFloorY, 0.02 * S, L.cockpitHalfW * 0.84, { chineY: 0.40 * S, bellyWidthRatio: 0.34 }) },
        { t: 0.66, profile: makeFuselageCockpitSection(L.halfW * 0.89, L.gunwaleY + 0.07 * S, L.gunwaleY + 0.07 * S, 0.04 * S, L.cockpitHalfW * 0.80, { closed: true, chineY: 0.42 * S, bellyWidthRatio: 0.30, crownY: L.gunwaleY + 0.14 * S }) },
        { t: 0.82, profile: makeFuselageCockpitSection(L.halfW * 0.58, L.gunwaleY + 0.10 * S, L.gunwaleY + 0.10 * S, 0.16 * S, L.cockpitHalfW * 0.45, { closed: true, chineY: 0.48 * S, bellyWidthRatio: 0.18, crownY: L.gunwaleY + 0.16 * S }) },
        { t: 0.95, profile: makeFuselageCockpitSection(L.halfW * 0.22, L.gunwaleY + 0.13 * S, L.gunwaleY + 0.13 * S, 0.38 * S, 0.12 * S, { closed: true, chineY: 0.58 * S, bellyWidthRatio: 0.10, crownY: L.gunwaleY + 0.16 * S }) },
        { t: 1.00, profile: makeFuselageCockpitSection(0.04 * S, L.gunwaleY + 0.14 * S, L.gunwaleY + 0.14 * S, 0.68 * S, 0.02 * S, { closed: true, chineY: 0.74 * S, bellyWidthRatio: 0.08, crownY: L.gunwaleY + 0.15 * S }) }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, { tubularSeg: 28, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const hullMesh = markNamedPart(makeMesh('boat_main_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Keel spine & port/starboard anti-fouling lower spray strakes
    const keelPts = [[0, 0.04 * S, L.transomZ + 0.08 * S], [0, 0.02 * S, -0.4 * S], [0, 0.02 * S, 0.6 * S], [0, 0.16 * S, L.halfL * 0.64], [0, 0.68 * S, L.halfL - 0.03 * S]];
    const keelMesh = makeMesh('hull_keel_guard', makeTaperedTube(keelPts, [0.045 * S, 0.05 * S, 0.048 * S, 0.042 * S, 0.03 * S], 18, 8, { profile: 'd_trim', normalHint: [0, -1, 0] }), matBottom);
    chassisPivot.add(keelMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubPts = [
            [sgn * L.halfW * 0.85, L.gunwaleY - 0.04 * S, L.transomZ + 0.02 * S],
            [sgn * L.halfW * 0.92, L.gunwaleY, L.cockpitRearZ],
            [sgn * L.halfW * 1.00, L.gunwaleY + 0.02 * S, 0.0],
            [sgn * L.halfW * 0.91, L.gunwaleY + 0.06 * S, L.cockpitFrontZ],
            [sgn * L.halfW * 0.59, L.gunwaleY + 0.10 * S, L.halfL * 0.64],
            [sgn * L.halfW * 0.22, L.gunwaleY + 0.13 * S, L.halfL * 0.90],
            [0, L.gunwaleY + 0.14 * S, L.halfL + 0.01 * S]
        ];
        const rubRail = makeMesh(`rub_rail_${tag}`, makeTaperedTube(rubPts, 0.048 * S, 24, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matRubber);
        const strakePts = [
            [sgn * L.halfW * 0.72, 0.30 * S, L.transomZ + 0.10 * S],
            [sgn * L.halfW * 0.84, 0.35 * S, -0.30 * S],
            [sgn * L.halfW * 0.76, 0.39 * S, L.cockpitFrontZ],
            [sgn * L.halfW * 0.44, 0.47 * S, L.halfL * 0.66],
            [sgn * L.halfW * 0.12, 0.59 * S, L.halfL * 0.90]
        ];
        const sprayStrake = makeMesh(`spray_strake_${tag}`, makeTaperedTube(strakePts, [0.042 * S, 0.046 * S, 0.042 * S, 0.034 * S, 0.022 * S], 18, 6, { profile: 'd_trim', normalHint: [sgn, -0.3, 0] }), matBottom);
        const stripePts = [
            [sgn * L.halfW * 0.82, L.gunwaleY - 0.19 * S, L.transomZ + 0.14 * S],
            [sgn * L.halfW * 0.96, L.gunwaleY - 0.16 * S, -0.20 * S],
            [sgn * L.halfW * 0.89, L.gunwaleY - 0.12 * S, L.cockpitFrontZ],
            [sgn * L.halfW * 0.54, L.gunwaleY - 0.06 * S, L.halfL * 0.64],
            [sgn * L.halfW * 0.18, L.gunwaleY + 0.01 * S, L.halfL * 0.88]
        ];
        const accentStripe = makeMesh(`hull_stripe_${tag}`, makeTaperedTube(stripePts, [0.055 * S, 0.062 * S, 0.058 * S, 0.046 * S, 0.026 * S], 18, 6, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0] }), matStripe);
        chassisPivot.add(rubRail, sprayStrake, accentStripe);
    }

    // 512px Livery Decals on Port & Starboard Hull Flanks
    mountSurfaceDecal('hull_livery_l', hullMesh, matHullDecal, [1.35 * S, 0.30 * S], { face: '+x', surfaceOffset: 0.006 * S, offsetUV: [-0.25 * S, 0.08 * S], conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('hull_livery_r', hullMesh, matHullDecal, [1.35 * S, 0.30 * S], { face: '-x', surfaceOffset: 0.006 * S, offsetUV: [0.25 * S, 0.08 * S], conformToSurface: 'auto', parent: chassisPivot });

    // Teak Cockpit Deck & Aft Transom Swim Platform
    const cockpitLen = L.cockpitFrontZ - L.cockpitRearZ - 0.06 * S;
    const teakFloor = makeMesh('cockpit_teak_deck', makeRoundedBox(L.cockpitHalfW * 1.84, 0.04 * S, cockpitLen, 0.012 * S, 2, 2.5), matTeak);
    teakFloor.position.set(0, L.cockpitFloorY + 0.014 * S, (L.cockpitFrontZ + L.cockpitRearZ) * 0.5);
    const swimDeck = makeMesh('transom_swim_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.78, 0.075 * S, 0.42 * S, 0.018 * S, 2, 2.5)), matTeak);
    swimDeck.position.set(0, L.chineY + 0.06 * S, L.transomZ - 0.14 * S);
    chassisPivot.add(teakFloor, swimDeck);

    // Boarding Ladder on Port Swim Platform
    for (const dx of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`ladder_rail_${dx > 0 ? 'l' : 'r'}`, [0.64 * S + dx, L.chineY + 0.06 * S, L.transomZ - 0.31 * S], [0.64 * S + dx, 0.06 * S, L.transomZ - 0.35 * S], 0.016 * S, matChrome, { parent: chassisPivot });
    }
    for (let r = 0; r < 2; r++) {
        const ry = 0.14 * S + r * 0.15 * S;
        makeStrutBetween(`ladder_rung_${r}`, [0.50 * S, ry, L.transomZ - 0.33 * S], [0.78 * S, ry, L.transomZ - 0.33 * S], 0.014 * S, matRubber, { parent: chassisPivot });
    }

    // Articulated Bow Anchor Locker Hatch (hatch_pivot driven by openAmount)
    const hatchZ = L.cockpitFrontZ + 0.56 * S;
    const hatchBaseY = L.gunwaleY + 0.145 * S;
    const hatchRim = makeMesh('bow_hatch_rim', makeRecessedPanel(0.68 * S, 0.055 * S, 0.62 * S, 0.06 * S, 0.032 * S, 0.010 * S, { upAxis: '+y' }), matBottom);
    hatchRim.position.set(0, hatchBaseY - 0.01 * S, hatchZ);
    chassisPivot.add(hatchRim);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, hatchBaseY + 0.018 * S, hatchZ + 0.28 * S], {
        role: 'bow_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 0.95, 0, 0] });
    const hatchLid = makeMesh('bow_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.042 * S, 0.58 * S, 0.014 * S, 2, 2.4)), matHull);
    hatchLid.position.set(0, 0.012 * S, -0.28 * S);
    const hatchHandle = makeMesh('bow_hatch_handle', makeRoundedBox(0.14 * S, 0.022 * S, 0.04 * S, 0.006 * S, 1, 2.5), matChrome);
    hatchHandle.position.set(0, 0.038 * S, -0.50 * S);
    hatchOffset.add(hatchLid, hatchHandle);

    // Bow Pulpit Rail, Anchor Roller & 4 Mooring Cleats
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * L.halfW * 0.78, L.gunwaleY + 0.24 * S, L.cockpitFrontZ + 0.10 * S],
            [sgn * L.halfW * 0.50, L.gunwaleY + 0.28 * S, L.halfL * 0.64],
            [sgn * 0.14 * S, L.gunwaleY + 0.30 * S, L.halfL * 0.92]
        ];
        chassisPivot.add(makeMesh(`bow_pulpit_${tag}`, makeTaperedTube(railPts, 0.018 * S, 12, 8), matChrome));
        makeStrutBetween(`pulpit_post_a_${tag}`, [sgn * L.halfW * 0.78, L.gunwaleY + 0.06 * S, L.cockpitFrontZ + 0.10 * S], railPts[0], 0.016 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`pulpit_post_b_${tag}`, [sgn * L.halfW * 0.50, L.gunwaleY + 0.09 * S, L.halfL * 0.64], railPts[1], 0.016 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`pulpit_post_c_${tag}`, [sgn * 0.14 * S, L.gunwaleY + 0.12 * S, L.halfL * 0.92], railPts[2], 0.016 * S, matChrome, { parent: chassisPivot });

        for (const [cTag, cz, cx] of [['bow', L.halfL * 0.60, L.halfW * 0.56], ['stern', L.transomZ + 0.24 * S, L.halfW * 0.80]]) {
            const cleat = makeMesh(`cleat_${cTag}_${tag}`, makeRoundedBox(0.045 * S, 0.04 * S, 0.16 * S, 0.010 * S, 1, 2.5), matChrome);
            cleat.position.set(sgn * cx, L.gunwaleY + 0.02 * S, cz);
            chassisPivot.add(cleat);
        }
    }
    const anchorRoller = makeMesh('bow_anchor_roller', makeRoundedBox(0.11 * S, 0.08 * S, 0.26 * S, 0.014 * S, 2, 2.4), matChrome);
    anchorRoller.position.set(0, L.gunwaleY + 0.16 * S, L.halfL - 0.04 * S);
    chassisPivot.add(anchorRoller);

    // Wraparound Swept Marine Windshield & Mullions
    const wsBaseY = L.gunwaleY + 0.05 * S;
    const wsTopY = L.gunwaleY + 0.54 * S;
    const wsFrontZ = L.cockpitFrontZ + 0.04 * S;
    const wsTopZ = L.cockpitFrontZ - 0.28 * S;
    const wsRearZ = L.cockpitFrontZ - 0.92 * S;
    const wsHalfW = L.cockpitHalfW + 0.08 * S;

    const frontGlass = makeMesh('windshield_front_glass', makeRoundedBox(wsHalfW * 1.82, 0.56 * S, 0.026 * S, 0.006 * S, 1, 2.5), matGlass, false);
    frontGlass.position.set(0, (wsBaseY + wsTopY) * 0.5, (wsFrontZ + wsTopZ) * 0.5);
    frontGlass.rotation.x = -0.58;
    chassisPivot.add(frontGlass);

    makeStrutBetween('ws_top_header', [-wsHalfW * 0.88, wsTopY, wsTopZ], [wsHalfW * 0.88, wsTopY, wsTopZ], 0.024 * S, matCowl, { parent: chassisPivot });
    makeStrutBetween('ws_center_mullion', [0, wsBaseY + 0.02 * S, wsFrontZ], [0, wsTopY, wsTopZ], 0.020 * S, matCowl, { parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`ws_a_pillar_${tag}`, [sgn * wsHalfW * 0.94, wsBaseY, wsFrontZ - 0.04 * S], [sgn * wsHalfW * 0.88, wsTopY, wsTopZ], 0.026 * S, matCowl, { parent: chassisPivot });
        makeStrutBetween(`ws_side_header_${tag}`, [sgn * wsHalfW * 0.88, wsTopY, wsTopZ], [sgn * wsHalfW * 0.98, wsBaseY + 0.16 * S, wsRearZ], 0.022 * S, matCowl, { parent: chassisPivot });
        const sideGlass = makeMesh(`windshield_side_glass_${tag}`, makeRoundedBox(0.022 * S, 0.34 * S, 0.66 * S, 0.005 * S, 1, 2.5), matGlass, false);
        sideGlass.position.set(sgn * wsHalfW * 0.93, wsBaseY + 0.22 * S, (wsTopZ + wsRearZ) * 0.5 + 0.02 * S);
        sideGlass.rotation.x = 0.22;
        sideGlass.rotation.z = sgn * 0.12;
        chassisPivot.add(sideGlass);
    }

    // Helm Console, Chartplotter Screen, Articulated Steering Wheel & Throttle
    const helmZ = L.cockpitFrontZ - 0.22 * S;
    const helmConsole = makeMesh('helm_console_body', bakeConvexEdgeHighlight(makeRoundedBox(L.cockpitHalfW * 1.72, 0.54 * S, 0.44 * S, 0.04 * S, 2, 2.4)), matHull);
    helmConsole.position.set(0, L.cockpitFloorY + 0.28 * S, helmZ);
    const dashPod = makeMesh('helm_dash_pod', makeRecessedPanel(0.62 * S, 0.28 * S, 0.14 * S, 0.028 * S, 0.04 * S, 0.010 * S), matCowl);
    dashPod.rotation.y = Math.PI;
    dashPod.rotation.x = 0.28;
    dashPod.position.set(-0.34 * S, L.cockpitFloorY + 0.58 * S, helmZ - 0.16 * S);
    const sonarScreen = makeMesh('helm_sonar_screen', makeRoundedBox(0.50 * S, 0.20 * S, 0.02 * S, 0.005 * S, 1, 2.5), matHelmScreen, false);
    sonarScreen.rotation.y = Math.PI;
    sonarScreen.rotation.x = 0.28;
    sonarScreen.position.set(-0.34 * S, L.cockpitFloorY + 0.58 * S, helmZ - 0.22 * S);
    chassisPivot.add(helmConsole, dashPod, sonarScreen);

    const helmPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [-0.34 * S, L.cockpitFloorY + 0.48 * S, helmZ - 0.34 * S], {
        role: 'steering_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmRimGeo = new THREE.TorusGeometry(L.rHelm, 0.022 * S, 8, 20);
    const helmRim = makeMesh('helm_wheel_rim', helmRimGeo, matRubber);
    const helmHubGeo = makeLatheProfile([[0, -0.04 * S], [0.055 * S, -0.04 * S], [0.055 * S, 0.06 * S], [0, 0.06 * S]], 12);
    helmHubGeo.rotateX(Math.PI * 0.5);
    const helmHub = makeMesh('helm_wheel_hub', helmHubGeo, matChrome);
    helmPivot.add(helmRim, helmHub);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
        makeStrutBetween(`helm_spoke_${i}`, [0, 0, 0], [Math.cos(ang) * L.rHelm, Math.sin(ang) * L.rHelm, 0], 0.013 * S, matChrome, { parent: helmPivot });
    }
    helmRimGeo.dispose();
    helmHubGeo.dispose();

    // Starboard Dual Throttle Control Box
    const throttleBase = makeMesh('throttle_box', makeRoundedBox(0.09 * S, 0.14 * S, 0.18 * S, 0.016 * S, 2, 2.5), matCowl);
    throttleBase.position.set(-L.cockpitHalfW + 0.06 * S, L.cockpitFloorY + 0.44 * S, helmZ - 0.34 * S);
    chassisPivot.add(throttleBase);
    for (const dx of [-0.022 * S, 0.022 * S]) {
        makeStrutBetween(`throttle_lever_${dx > 0 ? 'l' : 'r'}`, [-L.cockpitHalfW + 0.06 * S + dx, L.cockpitFloorY + 0.48 * S, helmZ - 0.34 * S], [-L.cockpitHalfW + 0.06 * S + dx, L.cockpitFloorY + 0.62 * S, helmZ - 0.26 * S], 0.012 * S, matChrome, { parent: chassisPivot });
    }

    // Twin Bolstered Captain Chairs & Aft Wraparound Bench
    const seatZ = helmZ - 0.78 * S;
    for (const [sTag, sx] of [['r', -0.36 * S], ['l', 0.36 * S]]) {
        makeStrutBetween(`seat_pedestal_${sTag}`, [sx, L.cockpitFloorY + 0.02 * S, seatZ], [sx, L.cockpitFloorY + 0.28 * S, seatZ], 0.042 * S, matChrome, { parent: chassisPivot });
        const cushion = makeMesh(`captain_seat_base_${sTag}`, makeRoundedBox(0.50 * S, 0.12 * S, 0.48 * S, 0.035 * S, 2, 2.4), matSeat);
        cushion.position.set(sx, L.cockpitFloorY + 0.32 * S, seatZ);
        const backrest = makeMesh(`captain_seat_back_${sTag}`, makeRoundedBox(0.48 * S, 0.52 * S, 0.12 * S, 0.035 * S, 2, 2.4), matSeat);
        backrest.position.set(sx, L.cockpitFloorY + 0.60 * S, seatZ - 0.20 * S);
        backrest.rotation.x = -0.14;
        const headrest = makeMesh(`captain_seat_head_${sTag}`, makeRoundedBox(0.28 * S, 0.16 * S, 0.10 * S, 0.03 * S, 2, 2.4), matStripe);
        headrest.position.set(sx, L.cockpitFloorY + 0.90 * S, seatZ - 0.24 * S);
        chassisPivot.add(cushion, backrest, headrest);
    }

    const aftBench = makeMesh('aft_bench_cushion', makeRoundedBox(L.cockpitHalfW * 1.76, 0.14 * S, 0.48 * S, 0.038 * S, 2, 2.4), matSeat);
    aftBench.position.set(0, L.cockpitFloorY + 0.26 * S, L.cockpitRearZ + 0.28 * S);
    const aftBack = makeMesh('aft_bench_backrest', makeRoundedBox(L.cockpitHalfW * 1.72, 0.36 * S, 0.12 * S, 0.032 * S, 2, 2.4), matSeat);
    aftBack.position.set(0, L.cockpitFloorY + 0.46 * S, L.cockpitRearZ + 0.08 * S);
    chassisPivot.add(aftBench, aftBack);

    // Hero Asymmetry: Port-Side Mounted Orange Life Ring Buoy
    const buoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.058 * S, 10, 18);
    buoyGeo.rotateY(Math.PI * 0.5);
    const buoyMesh = makeMesh('life_ring_buoy', buoyGeo, matBuoy);
    buoyMesh.position.set(L.cockpitHalfW - 0.02 * S, L.gunwaleY - 0.14 * S, L.cockpitRearZ + 0.66 * S);
    buoyMesh.rotation.z = -0.08;
    chassisPivot.add(buoyMesh);
    buoyGeo.dispose();

    // Navigation Lights & Forward Bow Docking Headlights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const navHousing = makeMesh(`nav_housing_${tag}`, makeRoundedBox(0.08 * S, 0.065 * S, 0.14 * S, 0.015 * S, 2, 2.5), matCowl);
        navHousing.position.set(sgn * L.halfW * 0.66, L.gunwaleY + 0.12 * S, L.halfL * 0.56);
        const navLens = makeMesh(`nav_lens_${tag}`, makeRoundedBox(0.055 * S, 0.038 * S, 0.08 * S, 0.008 * S, 1, 2.5), sgn > 0 ? matNavRed : matNavGreen, false);
        navLens.position.set(sgn * (L.halfW * 0.66 + 0.022 * S), L.gunwaleY + 0.12 * S, L.halfL * 0.56 + 0.03 * S);
        const bowLamp = makeMesh(`bow_dock_light_${tag}`, makeRoundedBox(0.14 * S, 0.055 * S, 0.05 * S, 0.010 * S, 1, 2.5), matDeckLight, false);
        bowLamp.position.set(sgn * L.halfW * 0.36, L.gunwaleY + 0.02 * S, L.halfL * 0.78);
        bowLamp.rotation.y = sgn * 0.42;
        chassisPivot.add(navHousing, navLens, bowLamp);
    }

    // Optional Swept Radar Arch, Spinning Radar Scanner, Floodlights & VHF Whip
    if (hasRadarArch) {
        const archPts = [
            [-L.halfW * 0.86, L.gunwaleY - 0.02 * S, L.archZ + 0.18 * S],
            [-L.halfW * 0.76, L.gunwaleY + 0.78 * S, L.archZ - 0.06 * S],
            [-L.halfW * 0.52, L.archTopY, L.archZ - 0.18 * S],
            [0, L.archTopY + 0.06 * S, L.archZ - 0.22 * S],
            [L.halfW * 0.52, L.archTopY, L.archZ - 0.18 * S],
            [L.halfW * 0.76, L.gunwaleY + 0.78 * S, L.archZ - 0.06 * S],
            [L.halfW * 0.86, L.gunwaleY - 0.02 * S, L.archZ + 0.18 * S]
        ];
        const archTube = markNamedPart(makeMesh('radar_arch_frame', makeTaperedTube(archPts, 0.048 * S, 24, 10), matHull));
        const archPod = makeMesh('radar_pedestal_plate', makeRoundedBox(0.54 * S, 0.055 * S, 0.28 * S, 0.014 * S, 2, 2.5), matCowl);
        archPod.position.set(0, L.archTopY + 0.09 * S, L.archZ - 0.22 * S);
        chassisPivot.add(archTube, archPod);

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.archTopY + 0.14 * S, L.archZ - 0.22 * S], {
            role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        }));
        const radarHubGeo = makeLatheProfile([[0, -0.02 * S], [0.09 * S, -0.02 * S], [0.08 * S, 0.07 * S], [0, 0.07 * S]], 12);
        const radarHub = makeMesh('radar_scanner_hub', radarHubGeo, matHull);
        const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.058 * S, 0.11 * S, 0.016 * S, 2, 2.5)), matHull);
        radarBar.position.set(0, 0.08 * S, 0);
        const radarBeacon = makeMesh('radar_beacon_cap', makeRoundedBox(0.10 * S, 0.075 * S, 0.10 * S, 0.022 * S, 2, 2.4), matBeacon, false);
        radarBeacon.position.set(0, 0.14 * S, 0);
        radarPivot.add(radarHub, radarBar, radarBeacon);
        radarHubGeo.dispose();

        for (const sgn of [-1, 1]) {
            const flood = makeMesh(`arch_floodlight_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.07 * S, 0.08 * S, 0.014 * S, 1, 2.5), matDeckLight, false);
            flood.position.set(sgn * 0.44 * S, L.archTopY - 0.02 * S, L.archZ - 0.16 * S);
            chassisPivot.add(flood);
        }
        // Asymmetric Starboard VHF Whip Antenna
        makeStrutBetween('vhf_whip_antenna', [-0.56 * S, L.archTopY + 0.02 * S, L.archZ - 0.18 * S], [-0.66 * S, L.archTopY + 0.88 * S, L.archZ - 0.42 * S], [0.012 * S, 0.005 * S], matChrome, { parent: chassisPivot });
    }

    // Twin Articulated Outboard Motors + Spinning 3-Blade Propellers
    const propHubGeo = makeLatheProfile([[0, -0.06 * S], [0.048 * S, -0.05 * S], [0.052 * S, 0.08 * S], [0.024 * S, 0.12 * S], [0, 0.12 * S]], 12);
    propHubGeo.rotateX(Math.PI * 0.5);
    const propBladeGeo = makeRoundedBox(0.056 * S, L.rProp * 0.92, 0.016 * S, 0.005 * S, 2, 2.5, 0.72);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ox = sgn * L.outboardSpacingX;
        const oz = L.transomZ - 0.20 * S;
        const oy = L.gunwaleY - 0.10 * S;

        makeStrutBetween(`transom_clamp_${side}`, [ox, oy - 0.04 * S, L.transomZ + 0.05 * S], [ox, oy - 0.04 * S, oz + 0.04 * S], 0.048 * S, matChrome, { parent: chassisPivot });
        const obPivot = markNamedPart(mountPivotAtLocal(`outboard_${side}_pivot`, chassisPivot, [ox, oy, oz], {
            role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-30, 30] }
        }));

        const cowl = makeMesh(`outboard_cowl_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.48 * S, 0.065 * S, 2, 2.4, 0.84)), matCowl);
        cowl.position.set(0, 0.14 * S, -0.08 * S);
        const cowlAccent = makeMesh(`outboard_band_${side}`, makeRoundedBox(0.33 * S, 0.06 * S, 0.42 * S, 0.016 * S, 2, 2.5), matStripe);
        cowlAccent.position.set(0, 0.12 * S, -0.08 * S);
        const leg = makeMesh(`outboard_leg_${side}`, makeRoundedBox(0.13 * S, 0.56 * S, 0.24 * S, 0.024 * S, 2, 2.5, 0.85), matCowl);
        leg.position.set(0, -0.28 * S, -0.02 * S);
        const cavPlate = makeMesh(`outboard_cav_plate_${side}`, makeRoundedBox(0.24 * S, 0.022 * S, 0.32 * S, 0.006 * S, 1, 2.5), matBottom);
        cavPlate.position.set(0, -0.44 * S, -0.05 * S);
        const torpedo = makeMesh(`outboard_gearcase_${side}`, makeRoundedBox(0.11 * S, 0.12 * S, 0.34 * S, 0.036 * S, 2, 2.4), matCowl);
        torpedo.position.set(0, -0.58 * S, -0.04 * S);
        const skeg = makeMesh(`outboard_skeg_${side}`, makeRoundedBox(0.026 * S, 0.16 * S, 0.18 * S, 0.006 * S, 1, 2.5), matBottom);
        skeg.position.set(0, -0.70 * S, -0.04 * S);
        obPivot.add(cowl, cowlAccent, leg, cavPlate, torpedo, skeg);

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${side}_pivot`, obPivot, [0, -0.58 * S, -0.22 * S], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${side}`, propHubGeo, matProp));
        for (let b = 0; b < 3; b++) {
            const bladeGroup = makeGroup(`prop_blade_grp_${side}_${b}`);
            bladeGroup.rotation.z = (b * Math.PI * 2) / 3;
            const blade = makeMesh(`prop_blade_${side}_${b}`, propBladeGeo, matProp);
            blade.position.set(0, L.rProp * 0.52, 0);
            blade.rotation.y = 0.48;
            bladeGroup.add(blade);
            propPivot.add(bladeGroup);
        }

        addSocket(`thruster_fx_${side === 'l' ? '1' : '2'}`, obPivot, [0, -0.58 * S, -0.32 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    propHubGeo.dispose();
    propBladeGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [-0.36 * S, L.cockpitFloorY + 0.40 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.36 * S, L.cockpitFloorY + 0.40 * S, seatZ], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(chassisPivot, { name: 'col_hull_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_outboard_stern', type: 'box', parentNode: chassisPivot,
        center: [0, L.gunwaleY - 0.16 * S, L.transomZ - 0.24 * S],
        halfExtents: [0.56 * S, 0.52 * S, 0.26 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.length * 0.72).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            hullBeam: Number(L.beam.toFixed(4))
        }
    });
}