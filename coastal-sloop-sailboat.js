// Asset: coastal_sloop_sailboat | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Coastal cruising sloop with open-cockpit lofted hull, weighted fin keel,
// articulated mainsail boom, optional jib foresail, spoked helm binnacle, and transom rudder.

export const meta = {
    id: 'coastal_sloop_sailboat',
    name: 'Coastal Sloop Sailboat',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'articulated_sail', 'steerable_rudder'],
    sceneTags: ['vehicle', 'boat', 'sailboat', 'maritime', 'sloop', 'watercraft'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'regatta_navy', options: ['regatta_navy', 'mediterranean_crimson', 'emerald_cruiser'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.6, step: 0.2 },
        hasJibSail: { type: 'boolean', group: 'structure', default: true },
        sailTrim: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Regatta Navy Sloop', values: { colorway: 'regatta_navy', accentColor: '', hullLength: 4.8, hasJibSail: true, sailTrim: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Day Sailer', values: { colorway: 'mediterranean_crimson', accentColor: '', hullLength: 4.2, hasJibSail: false, sailTrim: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Emerald Cruiser', values: { colorway: 'emerald_cruiser', accentColor: '', hullLength: 5.6, hasJibSail: true, sailTrim: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Harbor Night Watch', values: { colorway: 'regatta_navy', accentColor: '#FF9E2C', hullLength: 5.0, hasJibSail: true, sailTrim: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mainsail Cat-Rig', values: { colorway: 'mediterranean_crimson', accentColor: '#00E5FF', hullLength: 4.6, hasJibSail: false, sailTrim: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['harbor_wooden_dock', 'coastal_lighthouse_beacon', 'marina_buoy_marker', 'wooden_rowboat_dinghy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeBeveledExtrude, makeFuselageCockpitSection,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['regatta_navy', 'mediterranean_crimson', 'emerald_cruiser'], 'regatta_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.2, 5.6, 4.8);
    const hasJibSail = options.hasJibSail !== undefined ? Boolean(options.hasJibSail) : true;
    const sailTrim = clamp(options.sailTrim, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasJibSail, sailTrim, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        regatta_navy: { hull: '#26497A', stripe: '#EEF5FB', sail: '#FFF8EC', sailAccent: '#C93B4B', cushion: '#D84A52', lantern: '#FF9E2C' },
        mediterranean_crimson: { hull: '#A9323E', stripe: '#FFF6E5', sail: '#FFF7E8', sailAccent: '#2F6FD6', cushion: '#2B5B84', lantern: '#FFBE44' },
        emerald_cruiser: { hull: '#256950', stripe: '#F4E8D1', sail: '#FAF6EE', sailAccent: '#D4A24C', cushion: '#B87A3D', lantern: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.regatta_navy;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const halfL = hullLength * 0.5 * S;
    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL,
        beam: 1.88 * S,
        halfBeam: 0.94 * S,
        keelBotY: 0.0,
        hullBotY: 0.34 * S,
        waterlineY: 0.58 * S,
        cockpitFloorY: 0.72 * S,
        sheerY: 1.08 * S,
        bowSheerY: 1.24 * S,
        sternSheerY: 1.13 * S,
        cockpitRearZ: -halfL + 0.34 * S,
        cockpitFrontZ: -0.06 * S,
        cabinRearZ: 0.04 * S,
        cabinFrontZ: 1.18 * S,
        cabinTopY: 1.44 * S,
        mastZ: 0.46 * S,
        mastHeight: 4.15 * S,
        boomY: 1.98 * S,
        boomLen: Math.min(2.15 * S, halfL * 0.86),
        bowspritLen: 0.62 * S,
        rMastBase: 0.068 * S,
        rMastTop: 0.036 * S,
        rHelmWheel: 0.31 * S,
        rPorthole: 0.095 * S,
        rWinch: 0.058 * S,
        rLifeRing: 0.21 * S,
        hasJibSail: hasJibSail ? 1 : 0
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', { color: pal.hull, roughness: 0.24, metalness: 0.10, hdrClearcoat: 0.75 });
    const matDeck = makeMat('mat_boat_deck', 'secondary_trim', { color: '#EEF3F7', roughness: 0.44, metalness: 0.04 });
    const matTeak = makeMat('mat_boat_teak', 'wood_natural', { color: '#9C6B3F', roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_boat_darkwood', 'wood_natural', { color: '#6E4726', roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matSail = makeMat('mat_boat_sail', 'cloth_accent', { color: pal.sail, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matSailAccent = makeMat('mat_boat_sail_accent', 'cloth_accent', { color: pal.sailAccent, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matCushion = makeMat('mat_boat_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.68, metalness: 0.02, microKind: 'leather' });
    const matSteel = makeMat('mat_boat_steel', 'metal_hardware', { color: '#C4CFD9', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_boat_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_boat_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82 });
    const matLifeRing = makeMat('mat_boat_lifering', 'primary_surface', { color: '#E64A33', roughness: 0.48, metalness: 0.02 });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matMastLight = makeMat('mat_boat_mastlight', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.25, nightEmissive: lanternHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matPortLamp = makeMat('mat_boat_port_lamp', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matStbdLamp = makeMat('mat_boat_stbd_lamp', 'emissive_core', {
        color: '#22E584', roughness: 0.14, metalness: 0.05,
        emissive: '#22E584', emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: '#22E584', dayEmissiveIntensity: 0.22, nightEmissive: '#22E584', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_boat_cabin_glow', 'emissive_core', {
        color: '#FFE0A3', roughness: 0.18, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.08, nightEmissive: lanternHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.regatta_navy;
        const lx = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_sail) matByName.mat_boat_sail.color.set(p.sail);
        if (matByName.mat_boat_sail_accent) matByName.mat_boat_sail_accent.color.set(p.sailAccent);
        if (matByName.mat_boat_cushion) matByName.mat_boat_cushion.color.set(p.cushion);
        if (matByName.mat_boat_mastlight) {
            matByName.mat_boat_mastlight.color.set(lx);
            setDayEmissive(matByName.mat_boat_mastlight, lx, 0.25);
            setNightEmissive(matByName.mat_boat_mastlight, lx, 1.65);
        }
        if (matByName.mat_boat_cabin_glow) {
            setDayEmissive(matByName.mat_boat_cabin_glow, lx, 0.08);
            setNightEmissive(matByName.mat_boat_cabin_glow, lx, 1.15);
        }
    });

    // 1. Primary Single-Root Hull Pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] }
    }));

    // 2. Open-Cockpit Lofted Hull (10-vertex consistent cross-section topology)
    const hullStationsRaw = [
        { z: -L.halfL, halfW: L.halfBeam * 0.64, topY: L.sternSheerY, floorY: L.sternSheerY, bellyY: 0.56 * S, closed: true, crownY: L.sternSheerY + 0.02 * S, bellyRatio: 0.54 },
        { z: L.cockpitRearZ - 0.08 * S, halfW: L.halfBeam * 0.72, topY: L.sternSheerY - 0.01 * S, floorY: L.sternSheerY - 0.01 * S, bellyY: 0.48 * S, closed: true, crownY: L.sternSheerY + 0.01 * S, bellyRatio: 0.50 },
        { z: L.cockpitRearZ, halfW: L.halfBeam * 0.75, topY: L.sternSheerY - 0.02 * S, floorY: L.cockpitFloorY, bellyY: 0.44 * S, closed: false, cockW: L.halfBeam * 0.54, bellyRatio: 0.48 },
        { z: (L.cockpitRearZ + L.cockpitFrontZ) * 0.5, halfW: L.halfBeam * 0.96, topY: L.sheerY, floorY: L.cockpitFloorY, bellyY: L.hullBotY, closed: false, cockW: L.halfBeam * 0.68, bellyRatio: 0.42 },
        { z: L.cockpitFrontZ, halfW: L.halfBeam * 1.0, topY: L.sheerY + 0.01 * S, floorY: L.cockpitFloorY, bellyY: L.hullBotY, closed: false, cockW: L.halfBeam * 0.66, bellyRatio: 0.40 },
        { z: L.cockpitFrontZ + 0.08 * S, halfW: L.halfBeam * 1.0, topY: L.sheerY + 0.02 * S, floorY: L.sheerY + 0.02 * S, bellyY: L.hullBotY, closed: true, crownY: L.sheerY + 0.08 * S, bellyRatio: 0.38 },
        { z: L.halfL * 0.34, halfW: L.halfBeam * 0.90, topY: L.sheerY + 0.06 * S, floorY: L.sheerY + 0.06 * S, bellyY: L.hullBotY + 0.05 * S, closed: true, crownY: L.sheerY + 0.13 * S, bellyRatio: 0.30 },
        { z: L.halfL * 0.70, halfW: L.halfBeam * 0.52, topY: L.sheerY + 0.11 * S, floorY: L.sheerY + 0.11 * S, bellyY: 0.50 * S, closed: true, crownY: L.sheerY + 0.17 * S, bellyRatio: 0.18 },
        { z: L.halfL, halfW: 0.045 * S, topY: L.bowSheerY, floorY: L.bowSheerY, bellyY: 0.78 * S, closed: true, crownY: L.bowSheerY + 0.02 * S, bellyRatio: 0.08 }
    ];
    const hullPath = hullStationsRaw.map((st) => [0, 0, st.z]);
    const hullStations = hullStationsRaw.map((st, idx) => ({
        t: idx / (hullStationsRaw.length - 1),
        profile: makeFuselageCockpitSection(st.halfW, st.topY, st.closed ? st.topY : st.floorY, st.bellyY, st.cockW || st.halfW * 0.6, {
            closed: st.closed,
            crownY: st.crownY,
            chineY: st.bellyY + (st.topY - st.bellyY) * 0.44,
            bellyWidthRatio: st.bellyRatio
        })
    }));
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 30, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('boat_hull_main', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Sweeping Teak Gunwale Rub Rails & Boot-Top Trim
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = hullStationsRaw.map((st) => [sgn * (st.halfW + 0.015 * S), st.topY - 0.01 * S, st.z]);
        const railGeo = makeTaperedTube(railPts, [0.032 * S, 0.038 * S, 0.036 * S, 0.028 * S], 22, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`gunwale_rub_rail_${tag}`, railGeo, matTeak));
        railGeo.dispose();

        const stripePts = hullStationsRaw.slice(0, -1).map((st) => [sgn * (st.halfW * 0.94 + 0.01 * S), st.bellyY + (st.topY - st.bellyY) * 0.52, st.z]);
        const stripeGeo = makeTaperedTube(stripePts, 0.018 * S, 18, 6, { profile: 'strap', normalHint: [0, 1, 0] });
        chassisPivot.add(makeMesh(`hull_sheer_stripe_${tag}`, stripeGeo, matDeck));
        stripeGeo.dispose();
    }

    // 3. Weighted Fin Keel & Torpedo Ballast Bulb (Anchored at y = 0)
    const keelGeo = makeLoftSurface(
        [[0, 0.07 * S, 0.16 * S], [0, L.hullBotY + 0.10 * S, 0.28 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.76 * S },
            { t: 1, profile: 'airfoil', thickness: 0.16 * S, chord: 1.08 * S }
        ],
        { tubularSeg: 6, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    chassisPivot.add(markNamedPart(makeMesh('keel_fin', keelGeo, matIron)));
    keelGeo.dispose();

    const bulbGeo = makeLatheProfile([
        [0, -0.58 * S], [0.048 * S, -0.44 * S], [0.088 * S, -0.14 * S],
        [0.095 * S, 0.18 * S], [0.072 * S, 0.44 * S], [0.028 * S, 0.56 * S], [0, 0.60 * S]
    ], 14);
    bulbGeo.rotateX(Math.PI * 0.5);
    const keelBulb = makeMesh('keel_ballast_bulb', bulbGeo, matIron);
    keelBulb.position.set(0, 0.095 * S, 0.16 * S);
    chassisPivot.add(keelBulb);
    bulbGeo.dispose();

    // 4. Cockpit Sole, Teak Benches, Cushions & Coaming Winches
    const cockpitLen = L.cockpitFrontZ - L.cockpitRearZ;
    const cockpitMidZ = (L.cockpitFrontZ + L.cockpitRearZ) * 0.5;
    const soleMesh = makeMesh('cockpit_teak_sole', makeRoundedBox(L.halfBeam * 0.88, 0.055 * S, cockpitLen - 0.10 * S, 0.012 * S, 2, 2.4), matTeak);
    soleMesh.position.set(0, L.cockpitFloorY + 0.02 * S, cockpitMidZ);
    chassisPivot.add(soleMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const benchX = sgn * (L.halfBeam * 0.50);
        const bench = makeMesh(`cockpit_bench_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, cockpitLen - 0.16 * S, 0.018 * S, 2, 2.4)), matTeak);
        bench.position.set(benchX, L.cockpitFloorY + 0.11 * S, cockpitMidZ);
        const cushion = makeMesh(`cockpit_cushion_${tag}`, makeRoundedBox(0.28 * S, 0.055 * S, cockpitLen - 0.24 * S, 0.022 * S, 2, 2.2), matCushion);
        cushion.position.set(benchX, L.cockpitFloorY + 0.22 * S, cockpitMidZ);
        chassisPivot.add(bench, cushion);

        const winchGeo = makeLatheProfile([
            [0, 0], [L.rWinch * 1.12, 0], [L.rWinch * 1.08, 0.022 * S],
            [L.rWinch * 0.78, 0.042 * S], [L.rWinch * 0.78, 0.088 * S],
            [L.rWinch * 1.05, 0.105 * S], [L.rWinch * 0.96, 0.12 * S], [0, 0.12 * S]
        ], 12);
        const winch = makeMesh(`sheet_winch_${tag}`, winchGeo, matBrass);
        winch.position.set(sgn * (L.halfBeam * 0.78), L.sheerY - 0.01 * S, cockpitMidZ + 0.22 * S);
        chassisPivot.add(winch);
        winchGeo.dispose();
    }

    // 5. Raised Coachroof Cabin House, Companionway Hatch, Skylight & Portholes
    const cabinLen = L.cabinFrontZ - L.cabinRearZ;
    const cabinMidZ = (L.cabinFrontZ + L.cabinRearZ) * 0.5;
    const cabinH = L.cabinTopY - L.sheerY + 0.06 * S;
    const cabinMesh = markNamedPart(makeMesh('cabin_coachroof', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.62, cabinH, cabinLen, 0.08 * S, 3, 2.35, 0.86)), matDeck));
    cabinMesh.position.set(0, L.sheerY + cabinH * 0.44, cabinMidZ);
    chassisPivot.add(cabinMesh);

    const compDoor = makeMesh('companionway_hatch', makeRecessedPanel(0.56 * S, 0.36 * S, 0.08 * S, 0.036 * S, 0.035 * S, 0.008 * S), matDarkWood);
    compDoor.rotation.y = Math.PI;
    compDoor.position.set(0, L.sheerY + 0.14 * S, L.cabinRearZ - 0.02 * S);
    const compHood = makeMesh('companionway_hood', makeRoundedBox(0.62 * S, 0.065 * S, 0.42 * S, 0.016 * S, 2, 2.4), matTeak);
    compHood.position.set(0, L.cabinTopY + 0.02 * S, L.cabinRearZ + 0.22 * S);
    chassisPivot.add(compDoor, compHood);

    const skylightFrame = makeMesh('foredeck_skylight_frame', makeRecessedPanel(0.46 * S, 0.065 * S, 0.44 * S, 0.042 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }), matTeak);
    skylightFrame.position.set(0, L.cabinTopY + 0.025 * S, L.cabinFrontZ - 0.30 * S);
    const skylightGlass = makeMesh('foredeck_skylight_glass', makeRoundedBox(0.36 * S, 0.024 * S, 0.34 * S, 0.006 * S, 1, 2.6), matGlass, false);
    skylightGlass.position.set(0, L.cabinTopY + 0.045 * S, L.cabinFrontZ - 0.30 * S);
    skylightGlass.userData.aoOccluder = false;
    chassisPivot.add(skylightFrame, skylightGlass);

    const portholeBezelGeo = new THREE.TorusGeometry(L.rPorthole, 0.016 * S, 8, 14);
    portholeBezelGeo.rotateY(Math.PI * 0.5);
    const portholePaneGeo = makeLatheProfile([[0, -0.01 * S], [L.rPorthole * 0.92, -0.01 * S], [L.rPorthole * 0.92, 0.012 * S], [0, 0.012 * S]], 12);
    portholePaneGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, pz] of [cabinMidZ - 0.22 * S, cabinMidZ + 0.24 * S].entries()) {
            const px = sgn * (L.beam * 0.295);
            const bezel = makeMesh(`porthole_bezel_${tag}_${idx + 1}`, portholeBezelGeo, matBrass);
            bezel.position.set(px, L.sheerY + cabinH * 0.48, pz);
            const pane = makeMesh(`porthole_pane_${tag}_${idx + 1}`, portholePaneGeo, matCabinGlow, false);
            pane.position.set(px - sgn * 0.006 * S, L.sheerY + cabinH * 0.48, pz);
            chassisPivot.add(bezel, pane);
        }
        const grabGeo = makeTaperedTube([
            [sgn * 0.42 * S, L.cabinTopY - 0.01 * S, L.cabinRearZ + 0.16 * S],
            [sgn * 0.42 * S, L.cabinTopY + 0.075 * S, L.cabinRearZ + 0.22 * S],
            [sgn * 0.42 * S, L.cabinTopY + 0.075 * S, L.cabinFrontZ - 0.20 * S],
            [sgn * 0.42 * S, L.cabinTopY - 0.01 * S, L.cabinFrontZ - 0.14 * S]
        ], 0.017 * S, 12, 8);
        chassisPivot.add(makeMesh(`cabin_handrail_${tag}`, grabGeo, matTeak));
        grabGeo.dispose();

        // Port (Red, +X) & Starboard (Green, -X) Navigation Lamps
        const navHousing = makeMesh(`nav_lamp_housing_${tag}`, makeRoundedBox(0.068 * S, 0.088 * S, 0.11 * S, 0.012 * S, 1, 2.5), matBrass);
        navHousing.position.set(sgn * (L.beam * 0.305), L.sheerY + cabinH * 0.72, L.cabinFrontZ - 0.14 * S);
        const navLens = makeMesh(`nav_lamp_lens_${tag}`, makeRoundedBox(0.044 * S, 0.052 * S, 0.068 * S, 0.010 * S, 1, 2.5), sgn > 0 ? matPortLamp : matStbdLamp, false);
        navLens.position.set(sgn * (L.beam * 0.325), L.sheerY + cabinH * 0.72, L.cabinFrontZ - 0.11 * S);
        chassisPivot.add(navHousing, navLens);
    }
    portholeBezelGeo.dispose();
    portholePaneGeo.dispose();

    // 6. Bowsprit, Bow Pulpit Rails, Fluke Anchor & Cleats
    const bowspritEndZ = L.halfL + L.bowspritLen;
    const bowspritEndY = L.bowSheerY + 0.12 * S;
    const bowspritGeo = makeTaperedTube([
        [0, L.bowSheerY - 0.01 * S, L.halfL - 0.42 * S],
        [0, L.bowSheerY + 0.05 * S, L.halfL + 0.08 * S],
        [0, bowspritEndY, bowspritEndZ]
    ], [0.056 * S, 0.048 * S, 0.032 * S], 10, 10);
    chassisPivot.add(markNamedPart(makeMesh('bowsprit_spar', bowspritGeo, matTeak)));
    bowspritGeo.dispose();

    const anchorPts = [
        [-0.03 * S, 0.18 * S], [0.03 * S, 0.18 * S], [0.035 * S, -0.08 * S],
        [0.14 * S, -0.02 * S], [0.16 * S, -0.06 * S], [0.05 * S, -0.17 * S],
        [0, -0.20 * S], [-0.05 * S, -0.17 * S], [-0.16 * S, -0.06 * S],
        [-0.14 * S, -0.02 * S], [-0.035 * S, -0.08 * S]
    ];
    const anchorMesh = makeMesh('bow_anchor', makeBeveledExtrude(anchorPts, 0.034 * S, 0.008 * S), matIron);
    anchorMesh.position.set(0.08 * S, L.bowSheerY + 0.03 * S, L.halfL + 0.04 * S);
    anchorMesh.rotation.set(0.35, 0.25, -0.2);
    chassisPivot.add(anchorMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pulpitGeo = makeTaperedTube([
            [sgn * (L.halfBeam * 0.46), L.sheerY + 0.09 * S, L.halfL * 0.68],
            [sgn * (L.halfBeam * 0.44), L.sheerY + 0.44 * S, L.halfL * 0.70],
            [sgn * 0.14 * S, L.bowSheerY + 0.36 * S, L.halfL - 0.04 * S],
            [sgn * 0.05 * S, L.bowSheerY + 0.02 * S, L.halfL - 0.08 * S]
        ], 0.015 * S, 14, 8);
        chassisPivot.add(makeMesh(`bow_pulpit_${tag}`, pulpitGeo, matSteel));
        pulpitGeo.dispose();

        const pushpitGeo = makeTaperedTube([
            [sgn * (L.halfBeam * 0.68), L.sternSheerY - 0.02 * S, L.cockpitRearZ + 0.12 * S],
            [sgn * (L.halfBeam * 0.66), L.sternSheerY + 0.36 * S, L.cockpitRearZ + 0.12 * S],
            [sgn * (L.halfBeam * 0.56), L.sternSheerY + 0.38 * S, -L.halfL + 0.04 * S],
            [sgn * (L.halfBeam * 0.54), L.sternSheerY - 0.02 * S, -L.halfL + 0.04 * S]
        ], 0.015 * S, 14, 8);
        chassisPivot.add(makeMesh(`stern_pushpit_${tag}`, pushpitGeo, matSteel));
        pushpitGeo.dispose();
    }

    // 7. Hero Asymmetry: Starboard Life Ring & Port Boarding Ladder
    const ringTorus = new THREE.TorusGeometry(L.rLifeRing, 0.052 * S, 10, 18);
    ringTorus.rotateY(Math.PI * 0.5);
    const lifeRing = markNamedPart(makeMesh('starboard_life_ring', ringTorus, matLifeRing));
    lifeRing.position.set(-(L.halfBeam * 0.68), L.sternSheerY + 0.22 * S, L.cockpitRearZ - 0.04 * S);
    chassisPivot.add(lifeRing);
    ringTorus.dispose();

    const bandGeo = new THREE.TorusGeometry(0.055 * S, 0.012 * S, 6, 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const band = makeMesh(`lifering_strap_${i + 1}`, bandGeo, matDeck);
        band.position.set(0, Math.sin(ang) * L.rLifeRing, Math.cos(ang) * L.rLifeRing);
        band.rotation.x = ang;
        lifeRing.add(band);
    }
    bandGeo.dispose();

    const ladderX = L.halfBeam * 0.36;
    for (const dx of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`boarding_ladder_rail_${dx > 0 ? 'l' : 'r'}`,
            [ladderX + dx, L.sternSheerY + 0.02 * S, -L.halfL - 0.04 * S],
            [ladderX + dx, L.waterlineY + 0.04 * S, -L.halfL - 0.09 * S],
            0.014 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S }
        );
    }
    for (let r = 0; r < 3; r++) {
        const ry = L.waterlineY + 0.12 * S + r * 0.16 * S;
        const rz = -L.halfL - 0.08 * S + r * 0.015 * S;
        makeStrutBetween(`boarding_ladder_rung_${r + 1}`,
            [ladderX - 0.14 * S, ry, rz], [ladderX + 0.14 * S, ry, rz],
            0.013 * S, matTeak, { parent: chassisPivot, embed: 0.015 * S }
        );
    }

    // 8. Pedestal Binnacle, Circular 256px Compass Decal & Articulated Helm Wheel
    const binnacleZ = L.cockpitRearZ + 0.38 * S;
    const binnaclePedGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.11 * S, 0.06 * S], [0.072 * S, 0.12 * S],
        [0.068 * S, 0.56 * S], [0.105 * S, 0.62 * S], [0.11 * S, 0.72 * S], [0, 0.72 * S]
    ], 14);
    const binnacleMesh = markNamedPart(makeMesh('helm_binnacle_pedestal', binnaclePedGeo, matDeck));
    binnacleMesh.position.set(0, L.cockpitFloorY + 0.03 * S, binnacleZ);
    chassisPivot.add(binnacleMesh);
    binnaclePedGeo.dispose();

    const compassDecalMat = makeCanvasDecal('mat_compass_rose_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#182433';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.035;
        ctx.stroke();
        ctx.fillStyle = '#E63946';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.72);
        ctx.lineTo(cx + r * 0.14, cy);
        ctx.lineTo(cx - r * 0.14, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.72);
        ctx.lineTo(cx + r * 0.14, cy);
        ctx.lineTo(cx - r * 0.14, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy - r * 0.80, w * 0.28);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18 });
    mountSurfaceDecal('binnacle_compass_dial', binnacleMesh, compassDecalMat, [0.18 * S, 0.18 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const rudderYawRad = (sailTrim - 0.2) * 0.34;
    const helmWheelPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [0, L.cockpitFloorY + 0.62 * S, binnacleZ - 0.12 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmWheelOffset = makeOffsetGroup(helmWheelPivot, 'helm_wheel_offset', { rot: [0, 0, rudderYawRad * 2.2] });
    const rimGeo = new THREE.TorusGeometry(L.rHelmWheel, 0.022 * S, 8, 20);
    const hubGeo = makeLatheProfile([[0, -0.05 * S], [0.055 * S, -0.05 * S], [0.055 * S, 0.05 * S], [0, 0.05 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    helmWheelOffset.add(makeMesh('helm_wheel_rim', rimGeo, matTeak), makeMesh('helm_wheel_hub', hubGeo, matBrass));
    rimGeo.dispose();
    hubGeo.dispose();
    for (let sp = 0; sp < 6; sp++) {
        const ang = (sp * Math.PI) / 3;
        makeStrutBetween(`helm_wheel_spoke_${sp + 1}`,
            [0, 0, 0], [Math.cos(ang) * (L.rHelmWheel + 0.05 * S), Math.sin(ang) * (L.rHelmWheel + 0.05 * S), 0],
            0.013 * S, matBrass, { parent: helmWheelOffset, embed: 0.01 * S }
        );
    }

    // 9. Tapered Mast, Spreaders, Standing Rigging & Masthead Lantern
    const mastBaseY = L.cabinTopY - 0.10 * S;
    const mastTopY = L.sheerY + L.mastHeight;
    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMastBase * 1.35, 0], [L.rMastBase * 1.35, 0.08 * S],
        [L.rMastBase, 0.14 * S], [L.rMastBase * 0.82, (mastTopY - mastBaseY) * 0.55],
        [L.rMastTop, mastTopY - mastBaseY], [0, mastTopY - mastBaseY]
    ], 14);
    const mastMesh = markNamedPart(makeMesh('main_mast_spar', mastGeo, matSteel));
    mastMesh.position.set(0, mastBaseY, L.mastZ);
    chassisPivot.add(mastMesh);
    mastGeo.dispose();

    const spreaderY = L.sheerY + L.mastHeight * 0.58;
    const spreaderHalfW = 0.68 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tip = [sgn * spreaderHalfW, spreaderY + 0.04 * S, L.mastZ - 0.12 * S];
        const chainplate = [sgn * (L.halfBeam * 0.92), L.sheerY - 0.01 * S, L.mastZ - 0.14 * S];
        makeStrutBetween(`mast_spreader_${tag}`, [0, spreaderY, L.mastZ], tip, [0.022 * S, 0.014 * S], matSteel, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`shroud_upper_${tag}`, [0, mastTopY - 0.14 * S, L.mastZ], tip, 0.008 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`shroud_lower_${tag}`, tip, chainplate, 0.008 * S, matSteel, { parent: chassisPivot, embed: 0.025 * S });
    }
    makeStrutBetween('rigging_forestay', [0, mastTopY - 0.18 * S, L.mastZ + 0.02 * S], [0, bowspritEndY, bowspritEndZ - 0.04 * S], 0.009 * S, matSteel, { parent: chassisPivot, embed: 0.025 * S });
    makeStrutBetween('rigging_backstay', [0, mastTopY - 0.08 * S, L.mastZ - 0.02 * S], [0, L.sternSheerY - 0.01 * S, -L.halfL + 0.04 * S], 0.009 * S, matSteel, { parent: chassisPivot, embed: 0.025 * S });

    const lanternBase = makeMesh('masthead_lantern_cap', makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.5), matBrass);
    lanternBase.position.set(0, mastTopY + 0.02 * S, L.mastZ);
    const lanternLens = makeMesh('masthead_anchor_light', makeRoundedBox(0.062 * S, 0.075 * S, 0.062 * S, 0.018 * S, 2, 2.4), matMastLight, false);
    lanternLens.position.set(0, mastTopY + 0.075 * S, L.mastZ);
    chassisPivot.add(lanternBase, lanternLens);

    // 10. Articulated Boom & Billowing Bermudan Mainsail
    const boomYawRad = -0.14 - sailTrim * 0.72;
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.boomY, L.mastZ - L.rMastBase * 0.9], {
        role: 'sail_boom', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-65, 65] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [0, boomYawRad, 0] });

    const boomSparGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.042 * S, L.boomLen * 0.65], [0.032 * S, L.boomLen], [0, L.boomLen]
    ], 12);
    boomSparGeo.rotateX(-Math.PI * 0.5);
    boomOffset.add(markNamedPart(makeMesh('main_boom_spar', boomSparGeo, matSteel)));
    boomSparGeo.dispose();

    const gooseneck = makeMesh('boom_gooseneck_bracket', makeRoundedBox(0.095 * S, 0.095 * S, 0.11 * S, 0.014 * S, 1, 2.5), matBrass);
    gooseneck.position.set(0, 0, -0.02 * S);
    boomOffset.add(gooseneck);

    const makeCamberProfile = (camberFrac, thickFrac) => {
        const pts = [];
        const segs = 12;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const u = 0.5 * Math.cos(a);
            const t = 0.5 - u;
            const arch = Math.sin(t * Math.PI) * camberFrac;
            const halfT = Math.sin(a) * thickFrac * (0.45 + 0.55 * Math.sin(t * Math.PI));
            pts.push([arch + halfT, u]);
        }
        return pts;
    };

    const sailH = mastTopY - L.boomY - 0.18 * S;
    const sailLevels = [0.0, 0.25, 0.55, 0.82, 1.0];
    const sailChords = [L.boomLen * 0.96, L.boomLen * 0.78, L.boomLen * 0.54, L.boomLen * 0.28, 0.12 * S];
    const sailPath = sailLevels.map((u, idx) => [0, 0.04 * S + u * sailH, -0.04 * S - sailChords[idx] * 0.5]);
    const sailStations = sailLevels.map((u, idx) => {
        const belly = 0.07 + 0.11 * Math.sin(u * Math.PI);
        return {
            t: u,
            profile: makeCamberProfile(belly, 0.016),
            scaleX: sailChords[idx],
            scaleY: sailChords[idx]
        };
    });
    const mainsailGeo = makeLoftSurface(sailPath, sailStations, {
        tubularSeg: 16, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const mainsailMesh = markNamedPart(makeMesh('bermudan_mainsail', mainsailGeo, matSail));
    boomOffset.add(mainsailMesh);
    mainsailGeo.dispose();

    // Mainsail Accent Band & Fiberglass Battens
    for (const [bIdx, frac] of [0.28, 0.56, 0.80].entries()) {
        const chordAtFrac = L.boomLen * (0.96 * (1 - frac) + 0.10 * frac);
        const battenLen = chordAtFrac * 0.76;
        const batten = makeMesh(`mainsail_batten_${bIdx + 1}`, makeRoundedBox(0.024 * S, 0.022 * S, battenLen, 0.006 * S, 1, 2.5), matSailAccent);
        batten.position.set(chordAtFrac * 0.10, 0.04 * S + frac * sailH, -0.06 * S - battenLen * 0.52);
        boomOffset.add(batten);
    }

    // 11. Optional Foresail (Jib Sail — Structure Knob)
    if (hasJibSail) {
        const jibBotZ = bowspritEndZ - 0.10 * S;
        const jibBotY = bowspritEndY + 0.06 * S;
        const jibTopZ = L.mastZ + 0.05 * S;
        const jibTopY = mastTopY - 0.24 * S;
        const jibLevels = [0.0, 0.35, 0.70, 1.0];
        const jibFootChord = (jibBotZ - L.mastZ) * 0.88;
        const jibChords = [jibFootChord, jibFootChord * 0.66, jibFootChord * 0.34, 0.09 * S];
        const jibPath = jibLevels.map((u, idx) => {
            const stayZ = jibBotZ + (jibTopZ - jibBotZ) * u;
            const stayY = jibBotY + (jibTopY - jibBotY) * u;
            return [0.02 * S, stayY, stayZ - jibChords[idx] * 0.5];
        });
        const jibStations = jibLevels.map((u, idx) => ({
            t: u,
            profile: makeCamberProfile(0.08 + 0.09 * Math.sin(u * Math.PI), 0.015),
            scaleX: jibChords[idx],
            scaleY: jibChords[idx]
        }));
        const jibGeo = makeLoftSurface(jibPath, jibStations, {
            tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        chassisPivot.add(markNamedPart(makeMesh('foresail_jib', jibGeo, matSail)));
        jibGeo.dispose();

        const jibClew = [0.06 * S, jibBotY + 0.04 * S, jibBotZ - jibFootChord];
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`jib_sheet_${sgn > 0 ? 'l' : 'r'}`, jibClew,
                [sgn * (L.halfBeam * 0.78), L.sheerY + 0.08 * S, cockpitMidZ + 0.22 * S],
                0.008 * S, matDeck, { parent: chassisPivot, embed: 0.02 * S }
            );
        }
    }

    // 12. Articulated Transom Rudder & Pintle Hinges
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.waterlineY + 0.14 * S, -L.halfL - 0.02 * S], {
        role: 'rudder_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, rudderYawRad, 0] });

    const rudderBladeGeo = makeLoftSurface(
        [[0, -0.58 * S, -0.14 * S], [0, 0.36 * S, -0.10 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.34 * S },
            { t: 1, profile: 'airfoil', thickness: 0.072 * S, chord: 0.26 * S }
        ],
        { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    rudderOffset.add(markNamedPart(makeMesh('rudder_blade', rudderBladeGeo, matDarkWood)));
    rudderBladeGeo.dispose();

    for (const [hIdx, hy] of [-0.08 * S, 0.22 * S].entries()) {
        const pintle = makeMesh(`rudder_pintle_${hIdx + 1}`, makeRoundedBox(0.085 * S, 0.048 * S, 0.14 * S, 0.008 * S, 1, 2.5), matBrass);
        pintle.position.set(0, hy, -0.02 * S);
        rudderOffset.add(pintle);
    }

    // 13. 512px Stern Nameplate & Hull Pennant Decals
    const transomDecalMat = makeCanvasDecal('mat_transom_nameplate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 18, w - 32, h - 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('S/V AURORA', w * 0.5, h * 0.44, w - 64);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('REGATTA 07', w * 0.5, h * 0.74, w - 80);
    }, { width: 512, height: 192, roughness: 0.36 });
    mountSurfaceDecal('stern_nameplate_decal', hullMesh, transomDecalMat, [0.76 * S, 0.28 * S], {
        face: '-z', surfaceOffset: 0.006, offsetUV: [0, 0.06 * S]
    });

    // 14. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.cockpitFloorY + 0.28 * S, binnacleZ - 0.36 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [L.halfBeam * 0.48, L.cockpitFloorY + 0.26 * S, cockpitMidZ + 0.10 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-L.halfBeam * 0.48, L.cockpitFloorY + 0.26 * S, cockpitMidZ + 0.10 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });

    addAutoCollider(hullMesh, { name: 'col_hull_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_keel_fin', type: 'box', parentNode: chassisPivot,
        center: [0, 0.22 * S, 0.20 * S], halfExtents: [0.12 * S, 0.22 * S, 0.58 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_mast_rig', type: 'capsule', parentNode: chassisPivot,
        center: [0, L.sheerY + L.mastHeight * 0.5, L.mastZ], radius: 0.14 * S, height: L.mastHeight, axis: 'y', layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rHelmWheel.toFixed(4)),
            wheelbase: Number((L.length * 0.62).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            beam: Number(L.beam.toFixed(4)),
            mastHeight: Number(L.mastHeight.toFixed(4))
        }
    });
}