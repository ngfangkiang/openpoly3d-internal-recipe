// Asset: twin_engine_speedboat | Pack: airport_port | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'twin_engine_speedboat',
    name: 'Twin Engine Speedboat',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'watercraft', 'twin_outboard'],
    sceneTags: ['vehicle', 'boat', 'speedboat', 'watercraft', 'maritime', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marina_white', options: ['marina_white', 'racing_crimson', 'coast_guard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasWakeTower: { type: 'boolean', group: 'structure', default: true },
        outboardTrim: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marina Sport', values: { colorway: 'marina_white', accentColor: '', hullLength: 5.4, hasWakeTower: true, outboardTrim: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Racer', values: { colorway: 'racing_crimson', accentColor: '', hullLength: 4.8, hasWakeTower: false, outboardTrim: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Offshore Trim', values: { colorway: 'marina_white', accentColor: '', hullLength: 6.2, hasWakeTower: true, outboardTrim: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Coast Guard Night', values: { colorway: 'coast_guard', accentColor: '#00E5FF', hullLength: 5.6, hasWakeTower: true, outboardTrim: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Offshore GT', values: { colorway: 'racing_crimson', accentColor: '#FF9E2C', hullLength: 5.8, hasWakeTower: false, outboardTrim: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['harbor_floating_dock', 'marine_fuel_station', 'coast_guard_buoy', 'jet_ski_watercraft'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marina_white', 'racing_crimson', 'coast_guard'], 'marina_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.2, 5.4);
    const hasWakeTower = options.hasWakeTower !== undefined ? Boolean(options.hasWakeTower) : true;
    const outboardTrim = clamp(options.outboardTrim, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasWakeTower, outboardTrim, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        marina_white: { hull: '#F2F6FA', stripe: '#1F5FA8', cowl: '#242A34', upholstery: '#F0E6D6', trim: '#28303B', accent: '#00E5FF', badge: 'GT-350' },
        racing_crimson: { hull: '#C93B4B', stripe: '#1E232B', cowl: '#1D2129', upholstery: '#2B303A', trim: '#20242C', accent: '#FF9E2C', badge: 'APEX-R' },
        coast_guard: { hull: '#EEF3F8', stripe: '#E85D2A', cowl: '#262E3A', upholstery: '#333C4A', trim: '#232A35', accent: '#00E5FF', badge: 'CG-700' }
    };
    const pal = PALETTES[colorway] || PALETTES.marina_white;
    const accentHex = resolveHex(accentColor, pal.accent);

    const len = hullLength * S;
    const beam = 2.12 * S;
    const halfBeam = beam * 0.5;
    const transomZ = -len * 0.46;
    const bowZ = len * 0.54;
    const cockpitRearZ = transomZ + 0.78 * S;
    const cockpitFrontZ = len * 0.14;

    const L = strictLayout({
        S, length: len, beam, halfBeam, transomZ, bowZ,
        cockpitRearZ, cockpitFrontZ, cockpitHalfW: halfBeam * 0.77,
        deckFloorY: 0.40 * S, gunwaleAftY: 0.92 * S, gunwaleMidY: 0.96 * S, gunwaleFwdY: 1.02 * S,
        engineOffsetX: 0.37 * S, engineZ: transomZ - 0.30 * S, enginePivotY: 0.78 * S,
        rProp: 0.18 * S, rSteerWheel: 0.17 * S, rSpeaker: 0.115 * S,
        hasWakeTower, outboardTrim
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', { color: pal.hull, roughness: 0.18, metalness: 0.10, hdrClearcoat: 0.85, clearcoatRoughness: 0.10 });
    const matStripe = makeMat('mat_boat_stripe', 'primary_surface', { color: pal.stripe, roughness: 0.22, metalness: 0.14, hdrClearcoat: 0.75 });
    const matCowl = makeMat('mat_outboard_cowl', 'secondary_trim', { color: pal.cowl, roughness: 0.24, metalness: 0.22, hdrClearcoat: 0.65 });
    const matTrim = makeMat('mat_boat_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave' });
    const matRubber = makeMat('mat_boat_rubber', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matTeak = makeMat('mat_boat_teak', 'wood_natural', { color: '#A87443', roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matUpholstery = makeMat('mat_boat_upholstery', 'cloth_accent', { color: pal.upholstery, roughness: 0.50, metalness: 0.02, microKind: 'leather' });
    const matChrome = makeMat('mat_boat_chrome', 'metal_hardware', { color: '#CFD9E3', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matProp = makeMat('mat_boat_prop', 'metal_hardware', { color: '#C2CDD8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', { color: '#6FB8DC', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matDockLight = makeMat('mat_boat_docklight', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.28, nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.25, nightEmissive: '#00E676', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavWhite = makeMat('mat_nav_white', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.04,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.6 : 0.2,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.2, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('decal_hull_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(16, h * 0.72);
        ctx.lineTo(w - 28, h * 0.24);
        ctx.lineTo(w - 16, h * 0.44);
        ctx.lineTo(28, h * 0.84);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.fillRect(42, h * 0.86, w * 0.56, 8);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(pal.badge, 48, h * 0.56, w - 96);
    }, { width: 512, height: 128, roughness: 0.25, metalness: 0.10 });

    const matHelmMfd = makeCanvasDecal('decal_helm_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0B131E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A52';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const drawGauge = (cx, cy, r, label, val) => {
            ctx.beginPath();
            ctx.arc(cx, cy, r, Math.PI * 0.75, Math.PI * 2.25);
            ctx.strokeStyle = '#2A4B66';
            ctx.lineWidth = 10;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, cy, r, Math.PI * 0.75, Math.PI * 1.85);
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 10;
            ctx.stroke();
            ctx.fillStyle = '#E6F4FF';
            ctx.font = 'bold 28px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(val, cx, cy + 8, r * 1.6);
            ctx.fillStyle = '#7AA8C7';
            ctx.font = 'bold 16px sans-serif';
            ctx.fillText(label, cx, cy + r * 0.72, r * 1.6);
        };
        drawGauge(w * 0.24, h * 0.52, 56, 'PORT RPM', '5400');
        drawGauge(w * 0.50, h * 0.52, 62, 'KNOTS', '58.4');
        drawGauge(w * 0.76, h * 0.52, 56, 'STBD RPM', '5400');
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.16,
        dayEmissive: '#356D8F', dayEmissiveIntensity: 0.35,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matCowlDecal = makeCanvasDecal('decal_cowl_v8', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, 20, w - 32, 18);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('350', w * 0.5, 102, w - 36);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('TWIN V8', w * 0.5, 138, w - 36);
    }, { width: 256, height: 160, roughness: 0.26, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marina_white;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_stripe) matByName.mat_boat_stripe.color.set(p.stripe);
        if (matByName.mat_outboard_cowl) matByName.mat_outboard_cowl.color.set(p.cowl);
        if (matByName.mat_boat_upholstery) matByName.mat_boat_upholstery.color.set(p.upholstery);
        if (matByName.mat_boat_docklight) {
            matByName.mat_boat_docklight.color.set(ax);
            setDayEmissive(matByName.mat_boat_docklight, ax, 0.28);
            setNightEmissive(matByName.mat_boat_docklight, ax, 1.55);
        }
        if (matByName.decal_helm_mfd) {
            setNightEmissive(matByName.decal_helm_mfd, ax, 1.15);
        }
    });

    // 1. Primary Single-Root Chassis Pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 2. Sculpted Deep-V Planing Hull with Open Cockpit Tub
    const hullPath = [
        [0, 0, L.transomZ],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, (L.cockpitRearZ + L.cockpitFrontZ) * 0.5],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, L.bowZ - 0.96 * S],
        [0, 0, L.bowZ - 0.26 * S],
        [0, 0, L.bowZ]
    ];
    const hullStations = [
        { t: 0.0, profile: makeFuselageCockpitSection(L.halfBeam * 0.88, L.gunwaleAftY, null, 0.06 * S, L.cockpitHalfW * 0.9, { chineY: 0.34 * S, bellyWidthRatio: 0.22, closed: true, crownY: L.gunwaleAftY + 0.03 * S }) },
        { t: 0.14, profile: makeFuselageCockpitSection(L.halfBeam * 0.96, L.gunwaleAftY + 0.02 * S, null, 0.02 * S, L.cockpitHalfW * 0.96, { chineY: 0.35 * S, bellyWidthRatio: 0.20, closed: true, crownY: L.gunwaleAftY + 0.06 * S }) },
        { t: 0.16, profile: makeFuselageCockpitSection(L.halfBeam * 0.97, L.gunwaleAftY + 0.03 * S, L.deckFloorY, 0.01 * S, L.cockpitHalfW, { chineY: 0.36 * S, bellyWidthRatio: 0.18 }) },
        { t: 0.44, profile: makeFuselageCockpitSection(L.halfBeam, L.gunwaleMidY, L.deckFloorY, 0.0, L.cockpitHalfW, { chineY: 0.38 * S, bellyWidthRatio: 0.16 }) },
        { t: 0.64, profile: makeFuselageCockpitSection(L.halfBeam * 0.95, L.gunwaleFwdY, L.deckFloorY, 0.04 * S, L.cockpitHalfW * 0.92, { chineY: 0.42 * S, bellyWidthRatio: 0.14 }) },
        { t: 0.66, profile: makeFuselageCockpitSection(L.halfBeam * 0.93, L.gunwaleFwdY + 0.01 * S, null, 0.06 * S, L.cockpitHalfW * 0.9, { chineY: 0.44 * S, bellyWidthRatio: 0.12, closed: true, crownY: L.gunwaleFwdY + 0.08 * S }) },
        { t: 0.82, profile: makeFuselageCockpitSection(L.halfBeam * 0.60, L.gunwaleFwdY + 0.08 * S, null, 0.22 * S, L.cockpitHalfW * 0.55, { chineY: 0.62 * S, bellyWidthRatio: 0.08, closed: true, crownY: L.gunwaleFwdY + 0.14 * S }) },
        { t: 0.95, profile: makeFuselageCockpitSection(L.halfBeam * 0.18, L.gunwaleFwdY + 0.13 * S, null, 0.56 * S, L.cockpitHalfW * 0.16, { chineY: 0.84 * S, bellyWidthRatio: 0.04, closed: true, crownY: L.gunwaleFwdY + 0.16 * S }) },
        { t: 1.0, profile: makeFuselageCockpitSection(L.halfBeam * 0.03, L.gunwaleFwdY + 0.14 * S, null, 0.84 * S, L.cockpitHalfW * 0.02, { chineY: 0.98 * S, bellyWidthRatio: 0.02, closed: true, crownY: L.gunwaleFwdY + 0.15 * S }) }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, { tubularSeg: 24, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const hullMesh = markNamedPart(makeMesh('boat_deepv_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Keel strake skeg along lower centerline
    const keelStrake = makeMesh('hull_keel_strake', makeRoundedBox(0.08 * S, 0.08 * S, L.length * 0.62, 0.02 * S, 2, 2.4), matStripe);
    keelStrake.position.set(0, 0.045 * S, L.transomZ + L.length * 0.36);
    chassisPivot.add(keelStrake);

    // Port & Starboard Rub Rails + Side Livery Plates
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * L.halfBeam * 0.89, L.gunwaleAftY, L.transomZ + 0.04 * S],
            [sgn * L.halfBeam * 0.98, L.gunwaleAftY + 0.03 * S, L.cockpitRearZ],
            [sgn * (L.halfBeam + 0.015 * S), L.gunwaleMidY, (L.cockpitRearZ + L.cockpitFrontZ) * 0.5],
            [sgn * L.halfBeam * 0.96, L.gunwaleFwdY, L.cockpitFrontZ],
            [sgn * L.halfBeam * 0.61, L.gunwaleFwdY + 0.08 * S, L.bowZ - 0.96 * S],
            [sgn * L.halfBeam * 0.19, L.gunwaleFwdY + 0.13 * S, L.bowZ - 0.26 * S],
            [0, L.gunwaleFwdY + 0.14 * S, L.bowZ + 0.01 * S]
        ];
        const rail = makeMesh(`rub_rail_${tag}`, makeTaperedTube(railPts, 0.032 * S, 18, 6, { profile: 'd_trim', aspect: 1.25 }), matRubber);
        chassisPivot.add(rail);

        // Hull flank livery carrier plate (clean side stripe + model badge)
        const flankPlate = makeMesh(`hull_livery_band_${tag}`, makeRoundedBox(0.026 * S, 0.24 * S, 1.85 * S, 0.008 * S, 1, 2.4), matStripe);
        flankPlate.position.set(sgn * (L.halfBeam - 0.012 * S), 0.66 * S, (L.cockpitRearZ + L.cockpitFrontZ) * 0.42);
        chassisPivot.add(flankPlate);
        mountSurfaceDecal(`livery_decal_${tag}`, flankPlate, matHullDecal, [1.72 * S, 0.21 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Navigation Lights (Port = +X Red, Starboard = -X Green)
        const navBezel = makeMesh(`nav_bezel_${tag}`, makeRoundedBox(0.065 * S, 0.055 * S, 0.16 * S, 0.012 * S, 2, 2.4), matChrome);
        navBezel.position.set(sgn * L.halfBeam * 0.68, L.gunwaleFwdY + 0.075 * S, L.bowZ - 1.08 * S);
        const navLens = makeMesh(`nav_lens_${tag}`, makeRoundedBox(0.038 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.6), sgn > 0 ? matNavRed : matNavGreen, false);
        navLens.position.set(sgn * (L.halfBeam * 0.68 + 0.022 * S), L.gunwaleFwdY + 0.075 * S, L.bowZ - 1.06 * S);
        chassisPivot.add(navBezel, navLens);

        // Bow Recessed LED Docking Spotlights
        const dockBezel = makeMesh(`bow_dock_bezel_${tag}`, makeRecessedPanel(0.055 * S, 0.095 * S, 0.20 * S, 0.016 * S, 0.026 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        dockBezel.position.set(sgn * L.halfBeam * 0.34, 0.88 * S, L.bowZ - 0.56 * S);
        dockBezel.rotation.y = sgn * 0.42;
        const dockLens = makeMesh(`bow_dock_lens_${tag}`, makeRoundedBox(0.024 * S, 0.055 * S, 0.13 * S, 0.006 * S, 1, 2.6), matDockLight, false);
        dockLens.position.set(sgn * (L.halfBeam * 0.34 + 0.018 * S), 0.88 * S, L.bowZ - 0.55 * S);
        dockLens.rotation.y = sgn * 0.42;
        chassisPivot.add(dockBezel, dockLens);

        // Fore & Aft Stainless Marine Cleats
        for (const [cTag, cz, cx] of [['fwd', L.bowZ - 0.82 * S, L.halfBeam * 0.54], ['aft', L.transomZ + 0.22 * S, L.halfBeam * 0.84]]) {
            const cleatBase = makeMesh(`cleat_base_${cTag}_${tag}`, makeRoundedBox(0.045 * S, 0.028 * S, 0.11 * S, 0.006 * S, 1, 2.4), matChrome);
            cleatBase.position.set(sgn * cx, (cTag === 'fwd' ? L.gunwaleFwdY + 0.10 * S : L.gunwaleAftY + 0.028 * S), cz);
            const cleatHorn = makeMesh(`cleat_horn_${cTag}_${tag}`, makeRoundedBox(0.036 * S, 0.022 * S, 0.19 * S, 0.008 * S, 1, 2.4), matChrome);
            cleatHorn.position.set(sgn * cx, cleatBase.position.y + 0.026 * S, cz);
            chassisPivot.add(cleatBase, cleatHorn);
        }

        // Foredeck Stainless Bow Grab Rails
        const bowRailPts = [
            [sgn * L.halfBeam * 0.72, L.gunwaleFwdY + 0.02 * S, L.cockpitFrontZ + 0.24 * S],
            [sgn * L.halfBeam * 0.66, L.gunwaleFwdY + 0.14 * S, L.cockpitFrontZ + 0.38 * S],
            [sgn * L.halfBeam * 0.44, L.gunwaleFwdY + 0.19 * S, L.bowZ - 0.92 * S],
            [sgn * L.halfBeam * 0.18, L.gunwaleFwdY + 0.22 * S, L.bowZ - 0.38 * S],
            [sgn * L.halfBeam * 0.15, L.gunwaleFwdY + 0.13 * S, L.bowZ - 0.32 * S]
        ];
        chassisPivot.add(makeMesh(`bow_grab_rail_${tag}`, makeTaperedTube(bowRailPts, 0.017 * S, 14, 6), matChrome));
    }

    // 3. Teak Decking, Foredeck Anchor Locker & Aft Swim Platform
    const cockpitLen = L.cockpitFrontZ - L.cockpitRearZ;
    const teakFloor = markNamedPart(makeMesh('cockpit_teak_floor', makeRoundedBox(L.cockpitHalfW * 1.94, 0.036 * S, cockpitLen * 0.96, 0.01 * S, 1, 2.4), matTeak));
    teakFloor.position.set(0, L.deckFloorY + 0.012 * S, (L.cockpitRearZ + L.cockpitFrontZ) * 0.5);
    chassisPivot.add(teakFloor);

    const foreTeak = makeMesh('foredeck_teak_inlay', makeRoundedBox(0.56 * S, 0.032 * S, 1.15 * S, 0.012 * S, 2, 2.4, 0.42), matTeak);
    foreTeak.position.set(0, L.gunwaleFwdY + 0.105 * S, L.cockpitFrontZ + 0.88 * S);
    foreTeak.rotation.x = -0.065;
    const anchorHatch = makeMesh('bow_anchor_hatch', makeRoundedBox(0.38 * S, 0.036 * S, 0.36 * S, 0.014 * S, 2, 2.4), matHull);
    anchorHatch.position.set(0, L.gunwaleFwdY + 0.132 * S, L.bowZ - 0.54 * S);
    anchorHatch.rotation.x = -0.05;
    const bowRoller = makeMesh('bow_anchor_roller', makeRoundedBox(0.11 * S, 0.065 * S, 0.24 * S, 0.012 * S, 2, 2.4), matChrome);
    bowRoller.position.set(0, L.gunwaleFwdY + 0.155 * S, L.bowZ - 0.08 * S);
    chassisPivot.add(foreTeak, anchorHatch, bowRoller);

    // Aft Swim Platform + Asymmetric Starboard Boarding Ladder
    const swimPlat = markNamedPart(makeMesh('aft_swim_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.88, 0.11 * S, 0.44 * S, 0.025 * S, 2, 2.4)), matHull));
    swimPlat.position.set(0, 0.44 * S, L.transomZ - 0.16 * S);
    const swimTeak = makeMesh('swim_platform_teak', makeRoundedBox(L.beam * 0.80, 0.028 * S, 0.34 * S, 0.01 * S, 1, 2.4), matTeak);
    swimTeak.position.set(0, 0.498 * S, L.transomZ - 0.17 * S);
    chassisPivot.add(swimPlat, swimTeak);

    // Hero Asymmetry #1: Starboard (-X) Fold-Up Stainless Boarding Ladder
    const ladderX1 = -L.halfBeam * 0.72;
    const ladderX2 = -L.halfBeam * 0.50;
    makeStrutBetween('ladder_rail_outer', [ladderX1, 0.48 * S, L.transomZ - 0.28 * S], [ladderX1, 0.86 * S, L.transomZ - 0.14 * S], 0.016 * S, matChrome, { parent: chassisPivot });
    makeStrutBetween('ladder_rail_inner', [ladderX2, 0.48 * S, L.transomZ - 0.28 * S], [ladderX2, 0.86 * S, L.transomZ - 0.14 * S], 0.016 * S, matChrome, { parent: chassisPivot });
    for (const [idx, ly] of [0.58 * S, 0.74 * S].entries()) {
        const rung = makeMesh(`ladder_rung_${idx + 1}`, makeRoundedBox(Math.abs(ladderX1 - ladderX2) + 0.02 * S, 0.022 * S, 0.055 * S, 0.008 * S, 1, 2.4), matRubber);
        rung.position.set((ladderX1 + ladderX2) * 0.5, ly, L.transomZ - 0.24 * S + idx * 0.06 * S);
        chassisPivot.add(rung);
    }

    // 4. Wrap-Around Raked Sport Windshield
    const wsBaseY = L.gunwaleFwdY + 0.01 * S;
    const wsTopY = wsBaseY + 0.44 * S;
    const wsFrontZ = L.cockpitFrontZ + 0.14 * S;
    const wsTopZ = L.cockpitFrontZ - 0.24 * S;
    const wsHalfW = L.cockpitHalfW + 0.05 * S;
    const wsTopHalfW = L.cockpitHalfW - 0.04 * S;

    const wsFrameBot = makeMesh('windshield_coaming', makeRoundedBox(wsHalfW * 2.04, 0.055 * S, 0.10 * S, 0.015 * S, 2, 2.4), matTrim);
    wsFrameBot.position.set(0, wsBaseY + 0.01 * S, wsFrontZ);
    const wsHeader = makeMesh('windshield_header', makeRoundedBox(wsTopHalfW * 2.02, 0.048 * S, 0.065 * S, 0.014 * S, 2, 2.4), matChrome);
    wsHeader.position.set(0, wsTopY, wsTopZ);
    const wsCenterGlass = markNamedPart(makeMesh('windshield_front_glass', makeRoundedBox(wsTopHalfW * 1.96, 0.54 * S, 0.026 * S, 0.008 * S, 1, 2.4), matGlass, false));
    wsCenterGlass.position.set(0, (wsBaseY + wsTopY) * 0.5, (wsFrontZ + wsTopZ) * 0.5);
    wsCenterGlass.rotation.x = -0.68;
    chassisPivot.add(wsFrameBot, wsHeader, wsCenterGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`ws_pillar_a_${tag}`, [sgn * wsHalfW, wsBaseY, wsFrontZ], [sgn * wsTopHalfW, wsTopY, wsTopZ], 0.024 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`ws_side_top_${tag}`, [sgn * wsTopHalfW, wsTopY, wsTopZ], [sgn * wsHalfW, wsBaseY + 0.14 * S, wsTopZ - 0.72 * S], 0.022 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`ws_side_bot_${tag}`, [sgn * wsHalfW, wsBaseY, wsFrontZ], [sgn * wsHalfW, wsBaseY, wsTopZ - 0.74 * S], 0.022 * S, matTrim, { parent: chassisPivot });
        const sideGlassPts = [[0, 0], [0.88 * S, 0], [0.68 * S, 0.36 * S], [0.06 * S, 0.14 * S]];
        const sideGlass = makeMesh(`windshield_side_glass_${tag}`, makeBeveledExtrude(sideGlassPts, 0.02 * S, 0.004 * S, { axis: 'x' }), matGlass, false);
        sideGlass.position.set(sgn * (wsHalfW - 0.01 * S), wsBaseY + 0.01 * S, wsTopZ - 0.72 * S);
        chassisPivot.add(sideGlass);
    }

    // 5. Starboard Helm Console, MFD, Steering Wheel, Dual Throttles & Seats
    const helmX = -0.36 * S;
    const helmZ = L.cockpitFrontZ - 0.18 * S;
    const helmConsole = markNamedPart(makeMesh('helm_console_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.56 * S, 0.44 * S, 0.05 * S, 2, 2.3)), matHull));
    helmConsole.position.set(helmX, L.deckFloorY + 0.28 * S, helmZ);
    const helmVisor = makeMesh('helm_glare_shield', makeRoundedBox(0.62 * S, 0.16 * S, 0.34 * S, 0.03 * S, 2, 2.4), matTrim);
    helmVisor.position.set(helmX, L.deckFloorY + 0.56 * S, helmZ + 0.04 * S);
    const helmMfdPanel = makeMesh('helm_mfd_bezel', makeRoundedBox(0.46 * S, 0.18 * S, 0.05 * S, 0.012 * S, 1, 2.4), matTrim);
    helmMfdPanel.position.set(helmX, L.deckFloorY + 0.48 * S, helmZ - 0.19 * S);
    helmMfdPanel.rotation.x = 0.26;
    chassisPivot.add(helmConsole, helmVisor, helmMfdPanel);
    mountSurfaceDecal('helm_mfd_screen', helmMfdPanel, matHelmMfd, [0.42 * S, 0.15 * S], { face: '-z', surfaceOffset: 0.0045 });

    // Articulated Marine Steering Wheel (Starboard Helm)
    const steerCol = makeMesh('helm_steer_column', makeRoundedBox(0.11 * S, 0.11 * S, 0.18 * S, 0.025 * S, 2, 2.4), matTrim);
    steerCol.position.set(helmX, L.deckFloorY + 0.40 * S, helmZ - 0.24 * S);
    steerCol.rotation.x = 0.32;
    chassisPivot.add(steerCol);

    const steerWheelPivot = markNamedPart(mountPivotAtLocal('steer_wheel_pivot', chassisPivot, [helmX, L.deckFloorY + 0.38 * S, helmZ - 0.33 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const steerWheelOffset = makeOffsetGroup(steerWheelPivot, 'steer_wheel_offset', { rot: [0.32, 0, 0] });
    const rimGeo = new THREE.TorusGeometry(L.rSteerWheel, 0.022 * S, 8, 20);
    steerWheelOffset.add(makeMesh('steer_wheel_rim', rimGeo, matRubber));
    rimGeo.dispose();
    const hubGeo = makeLatheProfile([[0, -0.025 * S], [0.052 * S, -0.025 * S], [0.048 * S, 0.03 * S], [0, 0.03 * S]], 10);
    hubGeo.rotateX(Math.PI * 0.5);
    steerWheelOffset.add(makeMesh('steer_wheel_hub', hubGeo, matChrome));
    hubGeo.dispose();
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
        makeStrutBetween(`steer_spoke_${i + 1}`, [0, 0, 0], [Math.cos(ang) * L.rSteerWheel, Math.sin(ang) * L.rSteerWheel, 0], 0.013 * S, matChrome, { parent: steerWheelOffset });
    }

    // Twin Engine Throttle Control Levers on Starboard Coaming
    const throttleBase = makeMesh('throttle_control_base', makeRoundedBox(0.10 * S, 0.09 * S, 0.22 * S, 0.018 * S, 2, 2.4), matChrome);
    throttleBase.position.set(-L.cockpitHalfW + 0.04 * S, L.deckFloorY + 0.38 * S, helmZ - 0.22 * S);
    chassisPivot.add(throttleBase);
    const throttlePivot = markNamedPart(mountPivotAtLocal('throttle_pivot', chassisPivot, [-L.cockpitHalfW + 0.04 * S, L.deckFloorY + 0.42 * S, helmZ - 0.22 * S], {
        role: 'throttle_lever', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    for (const [idx, dx] of [-0.022 * S, 0.022 * S].entries()) {
        makeStrutBetween(`throttle_stem_${idx + 1}`, [dx, 0, 0], [dx, 0.14 * S, 0.04 * S], 0.009 * S, matChrome, { parent: throttlePivot });
        const knob = makeMesh(`throttle_knob_${idx + 1}`, makeRoundedBox(0.032 * S, 0.032 * S, 0.055 * S, 0.01 * S, 1, 2.4), matRubber);
        knob.position.set(dx, 0.15 * S, 0.045 * S);
        throttlePivot.add(knob);
    }

    // Port Passenger Console + Grab Handle + Asymmetric Starboard VHF Whip Antenna
    const portConsole = makeMesh('port_glovebox_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.48 * S, 0.38 * S, 0.045 * S, 2, 2.3)), matHull);
    portConsole.position.set(0.38 * S, L.deckFloorY + 0.24 * S, helmZ);
    chassisPivot.add(portConsole);
    makeStrutBetween('port_grab_handle', [0.18 * S, L.deckFloorY + 0.48 * S, helmZ - 0.16 * S], [0.54 * S, L.deckFloorY + 0.48 * S, helmZ - 0.16 * S], 0.016 * S, matChrome, { parent: chassisPivot });

    // Hero Asymmetry #2: Starboard Whip VHF Radio Antenna
    const antBase = makeMesh('vhf_antenna_mount', makeRoundedBox(0.055 * S, 0.055 * S, 0.08 * S, 0.012 * S, 1, 2.4), matChrome);
    antBase.position.set(-L.halfBeam * 0.90, L.gunwaleMidY + 0.02 * S, L.cockpitFrontZ - 0.62 * S);
    chassisPivot.add(antBase);
    makeStrutBetween('vhf_antenna_whip', [-L.halfBeam * 0.90, L.gunwaleMidY + 0.03 * S, L.cockpitFrontZ - 0.62 * S], [-L.halfBeam * 0.94, L.gunwaleMidY + 1.18 * S, L.cockpitFrontZ - 0.94 * S], [0.012 * S, 0.004 * S], matHull, { parent: chassisPivot });

    // Twin Captain & Co-Pilot Bolster Seats
    const seatZ = helmZ - 0.66 * S;
    for (const [tag, sx] of [['helm', helmX], ['copilot', 0.36 * S]]) {
        const ped = makeMesh(`seat_pedestal_${tag}`, makeLatheProfile([[0, 0], [0.11 * S, 0], [0.045 * S, 0.04 * S], [0.045 * S, 0.24 * S], [0.09 * S, 0.26 * S], [0, 0.26 * S]], 10), matChrome);
        ped.position.set(sx, L.deckFloorY + 0.01 * S, seatZ);
        const cushion = makeMesh(`seat_cushion_${tag}`, makeRoundedBox(0.46 * S, 0.11 * S, 0.46 * S, 0.04 * S, 2, 2.3), matUpholstery);
        cushion.position.set(sx, L.deckFloorY + 0.30 * S, seatZ);
        const backrest = makeMesh(`seat_back_${tag}`, makeRoundedBox(0.46 * S, 0.56 * S, 0.11 * S, 0.04 * S, 2, 2.3), matUpholstery);
        backrest.position.set(sx, L.deckFloorY + 0.58 * S, seatZ - 0.20 * S);
        backrest.rotation.x = -0.16;
        const stripeTrim = makeMesh(`seat_bolster_stripe_${tag}`, makeRoundedBox(0.16 * S, 0.44 * S, 0.125 * S, 0.025 * S, 1, 2.4), matStripe);
        stripeTrim.position.set(sx, L.deckFloorY + 0.58 * S, seatZ - 0.195 * S);
        stripeTrim.rotation.x = -0.16;
        chassisPivot.add(ped, cushion, backrest, stripeTrim);
    }

    // Aft Lounge Bench & Sunpad
    const aftBench = markNamedPart(makeMesh('aft_lounge_bench', makeRoundedBox(L.cockpitHalfW * 1.88, 0.14 * S, 0.48 * S, 0.045 * S, 2, 2.3), matUpholstery));
    aftBench.position.set(0, L.deckFloorY + 0.24 * S, L.cockpitRearZ + 0.26 * S);
    const aftBenchBase = makeMesh('aft_lounge_base', makeRoundedBox(L.cockpitHalfW * 1.82, 0.24 * S, 0.42 * S, 0.02 * S, 2, 2.4), matHull);
    aftBenchBase.position.set(0, L.deckFloorY + 0.11 * S, L.cockpitRearZ + 0.24 * S);
    const aftBackrest = makeMesh('aft_lounge_backrest', makeRoundedBox(L.cockpitHalfW * 1.86, 0.34 * S, 0.13 * S, 0.04 * S, 2, 2.3), matUpholstery);
    aftBackrest.position.set(0, L.deckFloorY + 0.45 * S, L.cockpitRearZ + 0.06 * S);
    aftBackrest.rotation.x = -0.18;
    const sunpad = markNamedPart(makeMesh('aft_sunpad_cushion', makeRoundedBox(L.halfBeam * 1.66, 0.10 * S, 0.62 * S, 0.04 * S, 2, 2.3), matUpholstery));
    sunpad.position.set(0, L.gunwaleAftY + 0.055 * S, L.transomZ + 0.38 * S);
    chassisPivot.add(aftBench, aftBenchBase, aftBackrest, sunpad);

    // Subtle Cockpit Footwell Accent Light Strip (Localized Emissive)
    const deckGlow = makeMesh('cockpit_footwell_led', makeRoundedBox(L.cockpitHalfW * 1.64, 0.024 * S, 0.03 * S, 0.008 * S, 1, 2.6), matDockLight, false);
    deckGlow.position.set(0, L.deckFloorY + 0.065 * S, L.cockpitRearZ + 0.46 * S);
    chassisPivot.add(deckGlow);

    // 6. Conditional Structure Knob: Swept Wakeboard / Radar Arch Tower
    if (L.hasWakeTower) {
        const archZBase = L.cockpitRearZ + 0.12 * S;
        const archZTop = L.cockpitRearZ + 0.62 * S;
        const archTopY = L.gunwaleMidY + 1.18 * S;
        const archTopHalfW = L.halfBeam * 0.72;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const legPts = [
                [sgn * L.halfBeam * 0.90, L.gunwaleAftY - 0.02 * S, archZBase],
                [sgn * L.halfBeam * 0.88, L.gunwaleAftY + 0.56 * S, archZBase + 0.24 * S],
                [sgn * archTopHalfW, archTopY, archZTop]
            ];
            chassisPivot.add(makeMesh(`wake_tower_leg_${tag}`, makeTaperedTube(legPts, 0.038 * S, 12, 8), matTrim));
            makeStrutBetween(`wake_tower_brace_${tag}`, [sgn * L.halfBeam * 0.92, L.gunwaleMidY - 0.02 * S, archZBase + 0.66 * S], [sgn * L.halfBeam * 0.86, L.gunwaleAftY + 0.66 * S, archZBase + 0.30 * S], 0.026 * S, matTrim, { parent: chassisPivot });

            // Tower Speaker Pods
            const spkGeo = makeLatheProfile([[0, -0.14 * S], [L.rSpeaker * 0.68, -0.13 * S], [L.rSpeaker, -0.02 * S], [L.rSpeaker, 0.11 * S], [0, 0.11 * S]], 12);
            spkGeo.rotateX(Math.PI * 0.5);
            const spk = makeMesh(`tower_speaker_${tag}`, spkGeo, matCowl);
            spk.position.set(sgn * 0.42 * S, archTopY - 0.12 * S, archZTop - 0.02 * S);
            const grille = makeMesh(`tower_speaker_grille_${tag}`, makeLatheProfile([[0, 0], [L.rSpeaker * 0.86, 0], [L.rSpeaker * 0.86, 0.018 * S], [0, 0.018 * S]], 12), matChrome);
            grille.rotation.x = -Math.PI * 0.5;
            grille.position.set(sgn * 0.42 * S, archTopY - 0.12 * S, archZTop - 0.14 * S);
            chassisPivot.add(spk, grille);
            spkGeo.dispose();
        }
        const archCross = markNamedPart(makeMesh('wake_tower_crossbar', makeRoundedBox(archTopHalfW * 2.04, 0.075 * S, 0.14 * S, 0.028 * S, 2, 2.4), matTrim));
        archCross.position.set(0, archTopY, archZTop);
        const radarDome = makeMesh('tower_radar_dome', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.25 * S, 0.05 * S], [0.21 * S, 0.13 * S], [0.08 * S, 0.16 * S], [0, 0.16 * S]], 14), matHull);
        radarDome.position.set(0, archTopY + 0.03 * S, archZTop + 0.02 * S);
        const mastLight = makeMesh('tower_anchor_light', makeRoundedBox(0.055 * S, 0.075 * S, 0.055 * S, 0.018 * S, 2, 2.4), matNavWhite, false);
        mastLight.position.set(0, archTopY + 0.25 * S, archZTop - 0.02 * S);
        makeStrutBetween('tower_light_stalk', [0, archTopY + 0.14 * S, archZTop - 0.02 * S], [0, archTopY + 0.23 * S, archZTop - 0.02 * S], 0.012 * S, matChrome, { parent: chassisPivot });
        chassisPivot.add(archCross, radarDome, mastLight);
    } else {
        const aftSpoiler = markNamedPart(makeMesh('aft_racing_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.halfBeam * 1.64, 0.065 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matStripe));
        aftSpoiler.position.set(0, L.gunwaleAftY + 0.16 * S, L.transomZ + 0.14 * S);
        aftSpoiler.rotation.x = 0.12;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`spoiler_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.halfBeam * 0.68, L.gunwaleAftY + 0.01 * S, L.transomZ + 0.18 * S], [sgn * L.halfBeam * 0.68, L.gunwaleAftY + 0.15 * S, L.transomZ + 0.14 * S], 0.024 * S, matTrim, { parent: chassisPivot });
        }
        const sternMast = makeMesh('stern_anchor_light', makeRoundedBox(0.048 * S, 0.065 * S, 0.048 * S, 0.015 * S, 1, 2.4), matNavWhite, false);
        sternMast.position.set(0, L.gunwaleAftY + 0.36 * S, L.transomZ + 0.12 * S);
        makeStrutBetween('stern_mast_pole', [0, L.gunwaleAftY + 0.16 * S, L.transomZ + 0.12 * S], [0, L.gunwaleAftY + 0.34 * S, L.transomZ + 0.12 * S], 0.012 * S, matChrome, { parent: chassisPivot });
        chassisPivot.add(aftSpoiler, sternMast);
    }

    // 7. Twin Articulated V8 Outboard Engines + Counter-Rotating Propellers + Hydraulic Trim Pistons
    const transomBracket = makeMesh('transom_engine_bracket', makeRoundedBox(L.engineOffsetX * 2.55, 0.32 * S, 0.22 * S, 0.025 * S, 2, 2.4), matTrim);
    transomBracket.position.set(0, L.enginePivotY - 0.06 * S, L.transomZ - 0.08 * S);
    chassisPivot.add(transomBracket);

    const trimRad = L.outboardTrim * 0.58; // Positive X tilts lower unit aft/upward (+Z top tilts down, -Y lower unit lifts up)
    const torpedoGeo = makeLatheProfile([
        [0, -0.22 * S], [0.065 * S, -0.20 * S], [0.088 * S, -0.06 * S],
        [0.082 * S, 0.14 * S], [0.045 * S, 0.24 * S], [0, 0.27 * S]
    ], 12);
    torpedoGeo.rotateX(Math.PI * 0.5);

    const bladePts = [[0, 0], [0.032 * S, 0.01 * S], [0.072 * S, 0.10 * S], [0.042 * S, L.rProp], [0.008 * S, L.rProp * 0.94], [-0.012 * S, 0.04 * S]];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.012 * S, 0.003 * S, { axis: 'z' });

    const enginePivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ex = sgn * L.engineOffsetX;

        const clampBracket = makeMesh(`outboard_clamp_${side}`, makeRoundedBox(0.22 * S, 0.26 * S, 0.16 * S, 0.02 * S, 2, 2.4), matChrome);
        clampBracket.position.set(ex, L.enginePivotY - 0.04 * S, L.transomZ - 0.18 * S);
        chassisPivot.add(clampBracket);

        const engPivot = markNamedPart(mountPivotAtLocal(`engine_${side}_pivot`, chassisPivot, [ex, L.enginePivotY, L.engineZ], {
            role: 'outboard_trim_steer', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-5, 38], y: [-30, 30] }
        }));
        enginePivots[side] = engPivot;
        const engHost = makeOffsetGroup(engPivot, `engine_${side}_offset`, { rot: [-trimRad, 0, 0] });

        // Aerodynamic V8 Cowling
        const cowlBody = markNamedPart(makeMesh(`outboard_cowl_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.52 * S, 0.56 * S, 0.085 * S, 3, 2.3, 0.84)), matCowl));
        cowlBody.position.set(0, 0.34 * S, -0.06 * S);
        const cowlCap = makeMesh(`outboard_cap_${side}`, makeRoundedBox(0.30 * S, 0.09 * S, 0.46 * S, 0.035 * S, 2, 2.4), matStripe);
        cowlCap.position.set(0, 0.60 * S, -0.04 * S);
        const cowlVent = makeMesh(`outboard_vent_${side}`, makeRecessedPanel(0.22 * S, 0.14 * S, 0.05 * S, 0.016 * S, 0.024 * S, 0.005 * S), matTrim);
        cowlVent.rotation.y = Math.PI;
        cowlVent.position.set(0, 0.46 * S, -0.33 * S);
        engHost.add(cowlBody, cowlCap, cowlVent);
        mountSurfaceDecal(`cowl_badge_${side}`, cowlBody, matCowlDecal, [0.24 * S, 0.16 * S], { face: '-z', surfaceOffset: 0.005, offsetUV: [0, -0.06 * S] });

        // Midsection Leg, Anti-Cavitation Plate, Torpedo Gearcase & Skeg
        const midLeg = makeMesh(`outboard_leg_${side}`, makeRoundedBox(0.16 * S, 0.54 * S, 0.24 * S, 0.03 * S, 2, 2.4), matCowl);
        midLeg.position.set(0, -0.14 * S, -0.02 * S);
        const cavPlate = makeMesh(`outboard_cav_plate_${side}`, makeRoundedBox(0.28 * S, 0.026 * S, 0.36 * S, 0.008 * S, 1, 2.4), matTrim);
        cavPlate.position.set(0, -0.36 * S, -0.04 * S);
        const torpedo = makeMesh(`outboard_gearcase_${side}`, torpedoGeo, matCowl);
        torpedo.position.set(0, -0.52 * S, -0.02 * S);
        const skegPts = [[0, 0], [0.18 * S, 0], [0.12 * S, -0.20 * S], [0.02 * S, -0.18 * S]];
        const skeg = makeMesh(`outboard_skeg_${side}`, makeBeveledExtrude(skegPts, 0.024 * S, 0.004 * S, { axis: 'x' }), matCowl);
        skeg.position.set(0, -0.54 * S, -0.10 * S);
        engHost.add(midLeg, cavPlate, torpedo, skeg);

        // Coupled Hydraulic Trim Piston (Chassis -> Outboard Midsection)
        buildTelescopingPiston(
            `trim_piston_${side}`,
            chassisPivot, [ex, L.enginePivotY - 0.18 * S, L.transomZ - 0.14 * S],
            engHost, [0, -0.24 * S, 0.09 * S],
            [0.024 * S, 0.015 * S],
            { cylinder: matTrim, chrome: matChrome },
            { maxStrokeRatio: 2.2 }
        );

        // Counter-Rotating 3-Blade Stainless Propeller
        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${side}_pivot`, engHost, [0, -0.52 * S, -0.25 * S], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: side === 'l' ? 180 : -180, spinAxis: 'z' }
        }));
        const propHub = makeMesh(`prop_hub_${side}`, makeLatheProfile([[0, -0.06 * S], [0.045 * S, -0.05 * S], [0.052 * S, 0.05 * S], [0, 0.06 * S]], 10), matProp);
        propHub.rotation.x = Math.PI * 0.5;
        propPivot.add(propHub);
        for (let b = 0; b < 3; b++) {
            const bGroup = makeGroup(`prop_blade_${side}_${b + 1}_grp`);
            bGroup.rotation.z = (b * Math.PI * 2) / 3;
            const blade = makeMesh(`prop_blade_${side}_${b + 1}`, bladeGeo, matProp);
            blade.rotation.y = sgn * 0.48;
            bGroup.add(blade);
            propPivot.add(bGroup);
        }
    }
    torpedoGeo.dispose();
    bladeGeo.dispose();

    // 8. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [helmX, L.deckFloorY + 0.36 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.36 * S, L.deckFloorY + 0.36 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', enginePivots.l, [0, -0.52 * S, -0.36 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', enginePivots.r, [0, -0.52 * S, -0.36 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullMesh, { name: 'col_hull_main', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_twin_outboards', type: 'box', parentNode: chassisPivot,
        center: [0, L.enginePivotY + 0.06 * S, L.engineZ - 0.10 * S],
        halfExtents: [L.engineOffsetX + 0.22 * S, 0.62 * S, 0.34 * S],
        layer: 'vehicle'
    });
    if (L.hasWakeTower) {
        addCollider({
            name: 'col_wake_tower', type: 'box', parentNode: chassisPivot,
            center: [0, L.gunwaleMidY + 0.65 * S, L.cockpitRearZ + 0.38 * S],
            halfExtents: [L.halfBeam * 0.90, 0.65 * S, 0.42 * S],
            layer: 'vehicle'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.bowZ - L.engineZ).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            beam: Number(L.beam.toFixed(4)),
            propRadius: Number(L.rProp.toFixed(4))
        }
    });
}