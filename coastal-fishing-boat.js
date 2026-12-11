// Asset: coastal_fishing_boat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Coastal Trawler Fishing Boat: Lofted Flared Hull, Open-Pillar Glazed Wheelhouse, Articulated Rudder, Propeller & Aft Fishing Boom
// Rig: wheeled_vehicle | Single-root chassis_pivot -> rudder_pivot, propeller_pivot, helm_wheel_pivot, radar_pivot, boom_pivot

export const meta = {
    id: 'coastal_fishing_boat',
    name: 'Coastal Fishing Boat',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'maritime_vessel', 'articulated_rudder', 'spinning_propeller', 'swiveling_crane'],
    sceneTags: ['boat', 'fishing_boat', 'trawler', 'vessel', 'harbor', 'maritime', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_blue', options: ['harbor_blue', 'crimson_trawler', 'emerald_cutter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasFishingBoom: { type: 'boolean', group: 'structure', default: true },
        hasRadarMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Blue Trawler', values: { colorway: 'harbor_blue', accentColor: '', hullLength: 5.4, hasFishingBoom: true, hasRadarMast: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Day Skiff', values: { colorway: 'emerald_cutter', accentColor: '', hullLength: 4.8, hasFishingBoom: false, hasRadarMast: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Deep-Sea Trawler', values: { colorway: 'crimson_trawler', accentColor: '', hullLength: 6.2, hasFishingBoom: true, hasRadarMast: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harbor Cutter', values: { colorway: 'harbor_blue', accentColor: '#FF9E2C', hullLength: 5.4, hasFishingBoom: true, hasRadarMast: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Radar Cruiser', values: { colorway: 'crimson_trawler', accentColor: '#00E5FF', hullLength: 5.8, hasFishingBoom: false, hasRadarMast: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_wooden_dock', 'coastal_lighthouse_tower', 'fishing_tackle_crate', 'maritime_buoy_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_blue', 'crimson_trawler', 'emerald_cutter'], 'harbor_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.2, 5.4);
    const hasFishingBoom = options.hasFishingBoom !== undefined ? Boolean(options.hasFishingBoom) : true;
    const hasRadarMast = options.hasRadarMast !== undefined ? Boolean(options.hasRadarMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasFishingBoom, hasRadarMast, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_blue: { hull: '#2B5B8C', lower: '#8C332B', cabin: '#F5EFE2', trim: '#2A313C', accent: '#E86A33', lamp: '#FF9E2C', code: 'MY-402' },
        crimson_trawler: { hull: '#A9323C', lower: '#2B323D', cabin: '#F4ECDD', trim: '#242933', accent: '#E5A93B', lamp: '#FFB347', code: 'KL-718' },
        emerald_cutter: { hull: '#2F6F58', lower: '#7B342C', cabin: '#F2EFE6', trim: '#25302D', accent: '#E07A38', lamp: '#FFD166', code: 'PG-209' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_blue;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const beam = 2.18 * S;
    const halfW = beam * 0.5;

    const L = strictLayout({
        S, len, halfL, beam, halfW,
        keelY: 0.08 * S,
        deckY: 0.72 * S,
        gunwaleY: 1.06 * S,
        bowSheerY: 1.38 * S,
        cabinZ: 0.42 * S,
        cabinW: 1.32 * S,
        cabinD: 1.46 * S,
        cabinBaseY: 0.70 * S,
        cabinBeltY: 1.50 * S,
        cabinRoofY: 2.34 * S,
        rProp: 0.22 * S,
        propY: 0.30 * S,
        propZ: -halfL + 0.14 * S,
        rudderY: 0.38 * S,
        rudderZ: -halfL - 0.10 * S,
        gantryZ: -halfL * 0.46,
        gantryTopY: 2.32 * S,
        hasFishingBoom,
        hasRadarMast
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', { color: pal.hull, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.48 });
    const matLower = makeMat('mat_boat_lower', 'secondary_trim', { color: pal.lower, roughness: 0.56, metalness: 0.04 });
    const matCabin = makeMat('mat_boat_cabin', 'primary_surface', { color: pal.cabin, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.32 });
    const matWood = makeMat('mat_boat_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matDarkWood = makeMat('mat_boat_darkwood', 'wood_natural', { color: '#6E4726', roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matTrim = makeMat('mat_boat_trim', 'secondary_trim', { color: pal.trim, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matSteel = makeMat('mat_boat_steel', 'metal_hardware', { color: '#B4C0CC', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_boat_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBuoy = makeMat('mat_boat_buoy', 'cloth_accent', { color: pal.accent, roughness: 0.48, metalness: 0.02 });
    const matRope = makeMat('mat_boat_rope', 'cloth_accent', { color: '#CBB282', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket' });
    const matFish = makeMat('mat_boat_fish', 'organic_skin', { color: '#7FA6C4', roughness: 0.28, metalness: 0.14 });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matLamp = makeMat('mat_boat_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.04,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28, nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_boat_nav_port', 'emissive_core', {
        color: '#E63946', roughness: 0.14, metalness: 0.04,
        emissive: '#E63946', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#E63946', dayEmissiveIntensity: 0.22, nightEmissive: '#E63946', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_boat_nav_stbd', 'emissive_core', {
        color: '#2ECC71', roughness: 0.14, metalness: 0.04,
        emissive: '#2ECC71', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#2ECC71', dayEmissiveIntensity: 0.22, nightEmissive: '#2ECC71', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('mat_boat_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(24, 34, w - 48, 12);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(24, 52, w - 48, 8);
        ctx.font = 'bold 76px sans-serif';
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.62, w - 64);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.02 });

    const matSonarDecal = makeCanvasDecal('mat_boat_sonar', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', { bgColor: '#12263A', primaryColor: '#56CFE1', accentColor: '#FF9E2C', transparentBg: false });
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = 'bold 28px monospace';
        ctx.fillStyle = '#00E5FF';
        ctx.textAlign = 'center';
        ctx.fillText('DEPTH 24m', w * 0.5, h - 24, w - 32);
    }, {
        width: 256, height: 256, roughness: 0.2, metalness: 0.05, transparent: false,
        dayEmissive: '#16697A', dayEmissiveIntensity: 0.25, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_blue;
        const lx = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_lower) matByName.mat_boat_lower.color.set(p.lower);
        if (matByName.mat_boat_cabin) matByName.mat_boat_cabin.color.set(p.cabin);
        if (matByName.mat_boat_buoy) matByName.mat_boat_buoy.color.set(p.accent);
        if (matByName.mat_boat_lamp) {
            matByName.mat_boat_lamp.color.set(lx);
            setDayEmissive(matByName.mat_boat_lamp, lx, 0.28);
            setNightEmissive(matByName.mat_boat_lamp, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const makeHullCrossSection = (hw, keelY, chineY, gunY, deckY, closed) => {
        const chW = hw * 0.86;
        const botW = hw * 0.42;
        const inW = Math.max(0.02 * S, hw - 0.11 * S);
        const topInY = closed ? gunY - 0.02 * S : deckY;
        return [
            [-inW, topInY],
            [-hw, gunY],
            [-chW, chineY],
            [-botW, keelY + 0.06 * S],
            [0, keelY],
            [botW, keelY + 0.06 * S],
            [chW, chineY],
            [hw, gunY],
            [inW, topInY],
            [0, topInY]
        ];
    };

    const sSternClosed = makeHullCrossSection(L.halfW * 0.82, L.keelY + 0.14 * S, 0.50 * S, L.gunwaleY - 0.04 * S, L.deckY, true);
    const sSternOpen = makeHullCrossSection(L.halfW * 0.84, L.keelY + 0.12 * S, 0.48 * S, L.gunwaleY - 0.03 * S, L.deckY, false);
    const sAftMid = makeHullCrossSection(L.halfW * 0.96, L.keelY + 0.02 * S, 0.44 * S, L.gunwaleY, L.deckY, false);
    const sMid = makeHullCrossSection(L.halfW, L.keelY, 0.44 * S, L.gunwaleY + 0.03 * S, L.deckY, false);
    const sForeMid = makeHullCrossSection(L.halfW * 0.82, L.keelY + 0.05 * S, 0.50 * S, L.gunwaleY + 0.14 * S, L.deckY + 0.04 * S, false);
    const sBowShoulder = makeHullCrossSection(L.halfW * 0.42, L.keelY + 0.24 * S, 0.68 * S, L.bowSheerY - 0.08 * S, L.deckY + 0.18 * S, true);
    const sBowTip = makeHullCrossSection(0.055 * S, 0.58 * S, 0.94 * S, L.bowSheerY, L.bowSheerY - 0.03 * S, true);

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL + 0.16 * S],
        [0, 0, -L.halfL * 0.48],
        [0, 0, 0.05 * S],
        [0, 0, L.halfL * 0.46],
        [0, 0, L.halfL * 0.82],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.0, profile: sSternClosed },
        { t: 0.06, profile: sSternOpen },
        { t: 0.26, profile: sAftMid },
        { t: 0.51, profile: sMid },
        { t: 0.73, profile: sForeMid },
        { t: 0.91, profile: sBowShoulder },
        { t: 1.0, profile: sBowTip }
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 28, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    }));
    const hullMesh = markNamedPart(makeMesh('boat_hull_shell', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const lowerPts = [
        [0, 0, -L.halfL + 0.06 * S],
        [0, 0, -L.halfL * 0.45],
        [0, 0, 0.05 * S],
        [0, 0, L.halfL * 0.46],
        [0, 0, L.halfL * 0.84],
        [0, 0, L.halfL * 0.96]
    ];
    const makeLowerSlice = (hw, kY, topY) => [
        [-hw, topY], [-hw * 0.88, kY + 0.18 * S], [-hw * 0.44, kY + 0.05 * S],
        [0, kY], [hw * 0.44, kY + 0.05 * S], [hw * 0.88, kY + 0.18 * S], [hw, topY], [0, topY + 0.02 * S]
    ];
    const lowerHullGeo = makeLoftSurface(lowerPts, [
        { t: 0.0, profile: makeLowerSlice(L.halfW * 0.74, L.keelY + 0.12 * S, 0.48 * S) },
        { t: 0.28, profile: makeLowerSlice(L.halfW * 0.86, L.keelY + 0.01 * S, 0.44 * S) },
        { t: 0.52, profile: makeLowerSlice(L.halfW * 0.90, L.keelY - 0.01 * S, 0.44 * S) },
        { t: 0.74, profile: makeLowerSlice(L.halfW * 0.74, L.keelY + 0.04 * S, 0.49 * S) },
        { t: 0.92, profile: makeLowerSlice(L.halfW * 0.34, L.keelY + 0.24 * S, 0.64 * S) },
        { t: 1.0, profile: makeLowerSlice(0.05 * S, 0.52 * S, 0.74 * S) }
    ], { tubularSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const lowerHullMesh = makeMesh('boat_hull_antifoul', lowerHullGeo, matLower);
    chassisPivot.add(lowerHullMesh);
    lowerHullGeo.dispose();

    const keelSkeg = makeMesh('hull_keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, L.len * 0.68, 0.025 * S, 2, 2.4)), matLower);
    keelSkeg.position.set(0, 0.12 * S, -0.14 * S);
    chassisPivot.add(keelSkeg);

    const deckPlankGeo = makeRoundedBox(L.beam * 0.82, 0.06 * S, L.len * 0.74, 0.014 * S, 2, 2.4);
    const deckMesh = markNamedPart(makeMesh('boat_teak_deck', deckPlankGeo, matWood));
    deckMesh.position.set(0, L.deckY, -0.18 * S);
    chassisPivot.add(deckMesh);
    deckPlankGeo.dispose();

    const foreDeckPts = [
        [-L.halfW * 0.72, L.halfL * 0.42],
        [-L.halfW * 0.44, L.halfL * 0.78],
        [0, L.halfL * 0.95],
        [L.halfW * 0.44, L.halfL * 0.78],
        [L.halfW * 0.72, L.halfL * 0.42]
    ];
    const foreDeckGeo = makeBeveledExtrude(foreDeckPts, 0.07 * S, 0.014 * S, { axis: 'y', cornerRadius: 0.04 * S });
    const foreDeckMesh = makeMesh('boat_foredeck_cap', foreDeckGeo, matDarkWood);
    foreDeckMesh.position.set(0, L.gunwaleY + 0.04 * S, 0);
    chassisPivot.add(foreDeckMesh);
    foreDeckGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * L.halfW * 0.84, L.gunwaleY - 0.02 * S, -L.halfL + 0.04 * S],
            [sgn * L.halfW * 0.97, L.gunwaleY + 0.01 * S, -L.halfL * 0.45],
            [sgn * (L.halfW + 0.015 * S), L.gunwaleY + 0.04 * S, 0.06 * S],
            [sgn * L.halfW * 0.84, L.gunwaleY + 0.15 * S, L.halfL * 0.46],
            [sgn * L.halfW * 0.44, L.bowSheerY - 0.07 * S, L.halfL * 0.82],
            [sgn * 0.04 * S, L.bowSheerY + 0.01 * S, L.halfL + 0.01 * S]
        ];
        const railGeo = makeTaperedTube(railPts, 0.052 * S, 24, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true });
        chassisPivot.add(makeMesh(`gunwale_rubrail_${tag}`, railGeo, matDarkWood));
        railGeo.dispose();

        const bumperPts = railPts.map((p) => [p[0] + sgn * 0.032 * S, p[1] - 0.08 * S, p[2]]);
        const bumperGeo = makeTaperedTube(bumperPts, 0.032 * S, 20, 8, { profile: 'round', capEnds: true });
        chassisPivot.add(makeMesh(`hull_rubber_fender_strip_${tag}`, bumperGeo, matTrim));
        bumperGeo.dispose();
    }

    const bowPost = makeMesh('bow_bumper_pad', makeRoundedBox(0.16 * S, 0.34 * S, 0.16 * S, 0.038 * S, 2, 2.5), matTrim);
    bowPost.position.set(0, L.bowSheerY - 0.16 * S, L.halfL - 0.01 * S);
    bowPost.rotation.x = -0.22;
    chassisPivot.add(bowPost);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        mountSurfaceDecal(`hull_livery_${tag}`, hullMesh, matHullDecal, [0.88 * S, 0.30 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.008 * S,
            offsetUV: [sgn * 0.92 * S, 0.08 * S],
            conformToSurface: 'auto',
            parent: chassisPivot
        });
    }

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.025 * S], [0.038 * S, 0.03 * S],
        [0.038 * S, 0.12 * S], [0.058 * S, 0.13 * S], [0.058 * S, 0.155 * S], [0, 0.16 * S]
    ], 10);
    const bollardCoords = [
        [L.halfW * 0.72, L.gunwaleY - 0.01 * S, -L.halfL + 0.30 * S],
        [-L.halfW * 0.72, L.gunwaleY - 0.01 * S, -L.halfL + 0.30 * S],
        [L.halfW * 0.44, L.gunwaleY + 0.16 * S, L.halfL * 0.66],
        [-L.halfW * 0.44, L.gunwaleY + 0.16 * S, L.halfL * 0.66]
    ];
    for (const [idx, [bx, by, bz]] of bollardCoords.entries()) {
        const bMesh = makeMesh(`mooring_bollard_${idx + 1}`, bollardGeo, matBrass);
        bMesh.position.set(bx, by, bz);
        chassisPivot.add(bMesh);
    }
    bollardGeo.dispose();

    const cabinBaseH = L.cabinBeltY - L.cabinBaseY;
    const cabinLower = markNamedPart(makeMesh('wheelhouse_lower_body', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, cabinBaseH, L.cabinD, 0.05 * S, 2, 2.4)), matCabin));
    cabinLower.position.set(0, L.cabinBaseY + cabinBaseH * 0.5, L.cabinZ);
    chassisPivot.add(cabinLower);

    const cabinTrimBand = makeMesh('wheelhouse_trim_band', makeRoundedBox(L.cabinW + 0.03 * S, 0.09 * S, L.cabinD + 0.03 * S, 0.02 * S, 2, 2.4), matHull);
    cabinTrimBand.position.set(0, L.cabinBeltY - 0.05 * S, L.cabinZ);
    chassisPivot.add(cabinTrimBand);

    const portholeGeo = new THREE.TorusGeometry(0.14 * S, 0.024 * S, 8, 16);
    portholeGeo.rotateY(Math.PI * 0.5);
    const portholeGlassGeo = new THREE.CylinderGeometry(0.125 * S, 0.125 * S, 0.02 * S, 14);
    portholeGlassGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.cabinW * 0.5 + 0.012 * S);
        const py = L.cabinBaseY + cabinBaseH * 0.52;
        const pz = L.cabinZ + 0.24 * S;
        const pRing = makeMesh(`cabin_porthole_ring_${tag}`, portholeGeo, matBrass);
        pRing.position.set(px, py, pz);
        const pGlass = makeMesh(`cabin_porthole_glass_${tag}`, portholeGlassGeo, matGlass, false);
        pGlass.position.set(px - sgn * 0.008 * S, py, pz);
        pGlass.userData.aoOccluder = false;
        chassisPivot.add(pRing, pGlass);
    }
    portholeGeo.dispose();
    portholeGlassGeo.dispose();

    const ghHalfW = L.cabinW * 0.46;
    const ghFrontBotZ = L.cabinZ + L.cabinD * 0.45;
    const ghFrontTopZ = L.cabinZ + L.cabinD * 0.35;
    const ghRearZ = L.cabinZ - L.cabinD * 0.45;
    const ghTopY = L.cabinRoofY;

    const pillarCoords = [
        ['fl', [ghHalfW, L.cabinBeltY - 0.03 * S, ghFrontBotZ], [ghHalfW * 0.94, ghTopY + 0.02 * S, ghFrontTopZ]],
        ['fr', [-ghHalfW, L.cabinBeltY - 0.03 * S, ghFrontBotZ], [-ghHalfW * 0.94, ghTopY + 0.02 * S, ghFrontTopZ]],
        ['rl', [ghHalfW, L.cabinBeltY - 0.03 * S, ghRearZ], [ghHalfW * 0.94, ghTopY + 0.02 * S, ghRearZ]],
        ['rr', [-ghHalfW, L.cabinBeltY - 0.03 * S, ghRearZ], [-ghHalfW * 0.94, ghTopY + 0.02 * S, ghRearZ]],
        ['fc', [0, L.cabinBeltY - 0.03 * S, ghFrontBotZ], [0, ghTopY + 0.02 * S, ghFrontTopZ]]
    ];
    for (const [ptag, pA, pB] of pillarCoords) {
        makeStrutBetween(`wheelhouse_pillar_${ptag}`, pA, pB, ptag === 'fc' ? 0.026 * S : 0.042 * S, matCabin, { embed: 0.025 * S, parent: chassisPivot });
    }

    const frontWinH = Math.hypot(ghTopY - L.cabinBeltY, ghFrontBotZ - ghFrontTopZ);
    const frontWinTilt = Math.atan2(ghFrontBotZ - ghFrontTopZ, ghTopY - L.cabinBeltY);
    const frontGlass = makeMesh('wheelhouse_windshield', makeRoundedBox(ghHalfW * 1.92, frontWinH * 0.96, 0.022 * S, 0.006 * S, 1, 2.2), matGlass, false);
    frontGlass.position.set(0, (L.cabinBeltY + ghTopY) * 0.5, (ghFrontBotZ + ghFrontTopZ) * 0.5);
    frontGlass.rotation.x = -frontWinTilt;
    frontGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass);

    const sideWinLen = (ghFrontTopZ + ghFrontBotZ) * 0.5 - ghRearZ;
    const sideWinH = ghTopY - L.cabinBeltY;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sGlass = makeMesh(`wheelhouse_side_glass_${tag}`, makeRoundedBox(0.022 * S, sideWinH * 0.94, sideWinLen * 0.96, 0.006 * S, 1, 2.2), matGlass, false);
        sGlass.position.set(sgn * (ghHalfW * 0.97), (L.cabinBeltY + ghTopY) * 0.5, (ghFrontTopZ + ghRearZ) * 0.5);
        sGlass.userData.aoOccluder = false;
        chassisPivot.add(sGlass);
    }

    const roofW = L.cabinW + 0.16 * S;
    const roofD = L.cabinD + 0.24 * S;
    const roofCap = markNamedPart(makeMesh('wheelhouse_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(roofW, 0.11 * S, roofD, 0.036 * S, 2, 2.4)), matCabin));
    roofCap.position.set(0, L.cabinRoofY + 0.045 * S, L.cabinZ + 0.04 * S);
    const roofStripe = makeMesh('wheelhouse_roof_trim', makeRoundedBox(roofW + 0.02 * S, 0.036 * S, roofD + 0.02 * S, 0.012 * S, 2, 2.4), matHull);
    roofStripe.position.set(0, L.cabinRoofY + 0.02 * S, L.cabinZ + 0.04 * S);
    chassisPivot.add(roofCap, roofStripe);

    const roofLamp = makeMesh('wheelhouse_bow_spotlight', makeLatheProfile([[0, 0], [0.065 * S, 0.01 * S], [0.082 * S, 0.08 * S], [0.072 * S, 0.12 * S], [0, 0.12 * S]], 12), matBrass);
    roofLamp.rotation.x = Math.PI * 0.5;
    roofLamp.position.set(0, L.cabinRoofY + 0.15 * S, L.cabinZ + roofD * 0.44);
    const roofLampLens = makeMesh('wheelhouse_bow_spotlight_lens', new THREE.CylinderGeometry(0.068 * S, 0.068 * S, 0.02 * S, 12), matLamp, false);
    roofLampLens.rotation.x = Math.PI * 0.5;
    roofLampLens.position.set(0, L.cabinRoofY + 0.15 * S, L.cabinZ + roofD * 0.44 + 0.12 * S);
    makeStrutBetween('spotlight_stem', [0, L.cabinRoofY + 0.08 * S, L.cabinZ + roofD * 0.44], [0, L.cabinRoofY + 0.15 * S, L.cabinZ + roofD * 0.44], 0.02 * S, matBrass, { parent: chassisPivot });
    chassisPivot.add(roofLamp, roofLampLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const navBox = makeMesh(`nav_light_housing_${tag}`, makeRoundedBox(0.09 * S, 0.11 * S, 0.13 * S, 0.018 * S, 1, 2.2), matTrim);
        navBox.position.set(sgn * (roofW * 0.5 + 0.025 * S), L.cabinRoofY + 0.05 * S, L.cabinZ + 0.24 * S);
        const navBulb = makeMesh(`nav_light_lens_${tag}`, new THREE.SphereGeometry(0.036 * S, 10, 8), sgn > 0 ? matNavPort : matNavStbd, false);
        navBulb.position.set(sgn * (roofW * 0.5 + 0.038 * S), L.cabinRoofY + 0.05 * S, L.cabinZ + 0.29 * S);
        chassisPivot.add(navBox, navBulb);
    }

    const consoleMesh = makeMesh('helm_console', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.72, 0.46 * S, 0.36 * S, 0.03 * S, 2, 2.4)), matDarkWood);
    consoleMesh.position.set(0, L.cabinBeltY - 0.16 * S, ghFrontBotZ - 0.24 * S);
    chassisPivot.add(consoleMesh);

    mountSurfaceDecal('helm_sonar_screen', consoleMesh, matSonarDecal, [0.24 * S, 0.20 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        offsetUV: [0.18 * S, 0.08 * S],
        parent: chassisPivot
    });

    const helmPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [-0.14 * S, L.cabinBeltY + 0.04 * S, ghFrontBotZ - 0.48 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmRimGeo = new THREE.TorusGeometry(0.18 * S, 0.022 * S, 8, 18);
    const helmHubGeo = makeLatheProfile([[0, -0.04 * S], [0.045 * S, -0.04 * S], [0.05 * S, 0.04 * S], [0, 0.05 * S]], 10);
    helmHubGeo.rotateX(Math.PI * 0.5);
    helmPivot.add(makeMesh('helm_wheel_rim', helmRimGeo, matDarkWood), makeMesh('helm_wheel_hub', helmHubGeo, matBrass));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        makeStrutBetween(`helm_spoke_${i + 1}`, [0, 0, 0], [Math.cos(ang) * 0.22 * S, Math.sin(ang) * 0.22 * S, 0], 0.012 * S, matWood, { parent: helmPivot });
    }
    helmRimGeo.dispose();
    helmHubGeo.dispose();
    makeStrutBetween('helm_column', [-0.14 * S, L.cabinBeltY - 0.02 * S, ghFrontBotZ - 0.34 * S], [-0.14 * S, L.cabinBeltY + 0.04 * S, ghFrontBotZ - 0.47 * S], 0.026 * S, matBrass, { parent: chassisPivot });

    const seatBase = makeMesh('captain_seat_base', makeRoundedBox(0.36 * S, 0.14 * S, 0.36 * S, 0.03 * S, 2, 2.4), matTrim);
    seatBase.position.set(-0.14 * S, L.deckY + 0.36 * S, L.cabinZ - 0.18 * S);
    const seatBack = makeMesh('captain_seat_back', makeRoundedBox(0.36 * S, 0.42 * S, 0.10 * S, 0.03 * S, 2, 2.4), matTrim);
    seatBack.position.set(-0.14 * S, L.deckY + 0.58 * S, L.cabinZ - 0.34 * S);
    makeStrutBetween('captain_seat_pedestal', [-0.14 * S, L.deckY, L.cabinZ - 0.18 * S], [-0.14 * S, L.deckY + 0.34 * S, L.cabinZ - 0.18 * S], 0.042 * S, matSteel, { parent: chassisPivot });
    chassisPivot.add(seatBase, seatBack);

    const cabinDomeLight = makeMesh('cabin_interior_lamp', new THREE.SphereGeometry(0.055 * S, 10, 8), matLamp, false);
    cabinDomeLight.position.set(0, L.cabinRoofY - 0.03 * S, L.cabinZ);
    chassisPivot.add(cabinDomeLight);

    const funnelGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.13 * S, 0.12 * S], [0.105 * S, 0.14 * S],
        [0.10 * S, 0.68 * S], [0.12 * S, 0.72 * S], [0.12 * S, 0.78 * S], [0, 0.78 * S]
    ], 14);
    const funnel = markNamedPart(makeMesh('exhaust_smokestack', funnelGeo, matSteel));
    funnel.position.set(-0.36 * S, L.cabinRoofY + 0.06 * S, L.cabinZ - 0.42 * S);
    const funnelBand = makeMesh('exhaust_smokestack_band', new THREE.CylinderGeometry(0.112 * S, 0.112 * S, 0.11 * S, 14), matBuoy);
    funnelBand.position.set(-0.36 * S, L.cabinRoofY + 0.58 * S, L.cabinZ - 0.42 * S);
    chassisPivot.add(funnel, funnelBand);
    funnelGeo.dispose();

    const buoyRing = markNamedPart(makeMesh('lifebuoy_ring', new THREE.TorusGeometry(0.24 * S, 0.062 * S, 10, 20), matBuoy));
    buoyRing.rotation.y = Math.PI * 0.5;
    buoyRing.position.set(L.cabinW * 0.5 + 0.055 * S, L.cabinBaseY + 0.44 * S, L.cabinZ - 0.24 * S);
    chassisPivot.add(buoyRing);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const strap = makeMesh(`lifebuoy_strap_${i + 1}`, makeRoundedBox(0.135 * S, 0.06 * S, 0.08 * S, 0.01 * S, 1, 2.2), matCabin);
        strap.position.set(L.cabinW * 0.5 + 0.055 * S, L.cabinBaseY + 0.44 * S + Math.sin(ang) * 0.24 * S, L.cabinZ - 0.24 * S + Math.cos(ang) * 0.24 * S);
        strap.rotation.x = -ang;
        chassisPivot.add(strap);
    }

    const fenderGeo = makeLatheProfile([
        [0, -0.20 * S], [0.075 * S, -0.17 * S], [0.092 * S, -0.10 * S],
        [0.092 * S, 0.10 * S], [0.075 * S, 0.17 * S], [0, 0.20 * S]
    ], 12);
    for (const [idx, [fx, fz]] of [[L.halfW + 0.04 * S, 0.35 * S], [L.halfW * 0.96 + 0.04 * S, -0.95 * S], [-(L.halfW + 0.04 * S), -0.35 * S]].entries()) {
        const fMesh = makeMesh(`hull_hanging_fender_${idx + 1}`, fenderGeo, matTrim);
        fMesh.position.set(fx, L.gunwaleY - 0.28 * S, fz);
        makeStrutBetween(`fender_lanyard_${idx + 1}`, [fx * 0.96, L.gunwaleY + 0.02 * S, fz], [fx, L.gunwaleY - 0.10 * S, fz], 0.012 * S, matRope, { parent: chassisPivot });
        chassisPivot.add(fMesh);
    }
    fenderGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(0.18 * S, 0.036 * S, 8, 16);
    coilGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const cMesh = makeMesh(`foredeck_rope_coil_${i + 1}`, coilGeo, matRope);
        cMesh.position.set(0.24 * S, L.gunwaleY + 0.11 * S + i * 0.052 * S, L.halfL * 0.62);
        cMesh.scale.setScalar(1.0 - i * 0.08);
        chassisPivot.add(cMesh);
    }
    coilGeo.dispose();

    const crateMesh = markNamedPart(makeMesh('aft_fish_crate', makeRecessedPanel(0.66 * S, 0.34 * S, 0.48 * S, 0.04 * S, 0.26 * S, 0.01 * S, { upAxis: '+y' }), matWood));
    crateMesh.position.set(0.36 * S, L.deckY + 0.19 * S, -L.halfL * 0.56);
    crateMesh.rotation.y = 0.16;
    chassisPivot.add(crateMesh);

    const fishGeo = makeLatheProfile([
        [0, -0.15 * S], [0.052 * S, -0.11 * S], [0.056 * S, 0.02 * S],
        [0.028 * S, 0.11 * S], [0.048 * S, 0.17 * S], [0, 0.18 * S]
    ], 8, [0.65, 1.0, 1.0]);
    fishGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const fMesh = makeMesh(`crate_catch_fish_${i + 1}`, fishGeo, matFish);
        fMesh.position.set(0.36 * S + (i - 1.5) * 0.11 * S, L.deckY + 0.26 * S + (i % 2) * 0.03 * S, -L.halfL * 0.56 + (rand() - 0.5) * 0.08 * S);
        fMesh.rotation.set(0.12, (i - 1.5) * 0.38, 0.25);
        chassisPivot.add(fMesh);
    }
    fishGeo.dispose();

    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', chassisPivot, [0, L.propY, L.propZ], {
        role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z' }
    }));
    makeStrutBetween('propeller_shaft', [0, L.propY + 0.06 * S, L.propZ + 0.52 * S], [0, L.propY, L.propZ + 0.02 * S], 0.034 * S, matBrass, { parent: chassisPivot });
    const propHubGeo = makeLatheProfile([[0, -0.08 * S], [0.055 * S, -0.05 * S], [0.062 * S, 0.05 * S], [0, 0.08 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_hub', propHubGeo, matBrass));
    propHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.085 * S, L.rProp * 0.92, 0.022 * S, 0.01 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const bGroup = makeOffsetGroup(propPivot, `prop_blade_${i + 1}_offset`, { rot: [0, 0, ang] });
        const bMesh = makeMesh(`propeller_blade_${i + 1}`, bladeGeo, matBrass);
        bMesh.position.set(0, L.rProp * 0.50, 0);
        bMesh.rotation.y = 0.42;
        bGroup.add(bMesh);
    }
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.rudderY, L.rudderZ], {
        role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    makeStrutBetween('rudder_stock', [0, L.rudderY - 0.16 * S, L.rudderZ], [0, L.deckY + 0.04 * S, L.rudderZ], 0.028 * S, matSteel, { parent: chassisPivot });
    const rudderBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.44 * S, 0.34 * S, 0.016 * S, 2, 2.4));
    const rudderBlade = makeMesh('rudder_blade', rudderBladeGeo, matLower);
    rudderBlade.position.set(0, 0, -0.14 * S);
    rudderPivot.add(rudderBlade);
    rudderBladeGeo.dispose();

    if (hasRadarMast) {
        const mastBaseY = L.cabinRoofY + 0.08 * S;
        const mastTopY = L.cabinRoofY + 0.82 * S;
        const mastZ = L.cabinZ - 0.02 * S;
        makeStrutBetween('radar_mast_main', [0, mastBaseY, mastZ], [0, mastTopY, mastZ], [0.036 * S, 0.026 * S], matSteel, { parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`radar_mast_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.24 * S, mastBaseY, mastZ - 0.14 * S], [0, mastTopY - 0.18 * S, mastZ], 0.018 * S, matSteel, { parent: chassisPivot });
        }
        makeStrutBetween('radar_crossbar', [-0.32 * S, mastTopY - 0.22 * S, mastZ], [0.32 * S, mastTopY - 0.22 * S, mastZ], 0.018 * S, matSteel, { parent: chassisPivot });
        makeStrutBetween('vhf_whip_antenna', [0.28 * S, mastTopY - 0.22 * S, mastZ], [0.30 * S, mastTopY + 0.46 * S, mastZ - 0.06 * S], [0.012 * S, 0.005 * S], matSteel, { parent: chassisPivot });

        const mastHeadLight = makeMesh('masthead_anchor_light', new THREE.SphereGeometry(0.042 * S, 10, 8), matLamp, false);
        mastHeadLight.position.set(-0.28 * S, mastTopY - 0.16 * S, mastZ);
        chassisPivot.add(mastHeadLight);

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastTopY + 0.04 * S, mastZ], {
            role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        }));
        const radarPedestal = makeMesh('radar_scanner_hub', makeRoundedBox(0.18 * S, 0.09 * S, 0.16 * S, 0.024 * S, 2, 2.4), matCabin);
        const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.065 * S, 0.11 * S, 0.02 * S, 2, 2.4)), matCabin);
        radarBar.position.set(0, 0.055 * S, 0);
        radarPivot.add(radarPedestal, radarBar);
    }

    let boomPivot = null;
    if (hasFishingBoom) {
        const gX = L.halfW * 0.72;
        makeStrutBetween('gantry_leg_l', [gX, L.deckY, L.gantryZ], [gX * 0.76, L.gantryTopY, L.gantryZ - 0.12 * S], 0.044 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween('gantry_leg_r', [-gX, L.deckY, L.gantryZ], [-gX * 0.76, L.gantryTopY, L.gantryZ - 0.12 * S], 0.044 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween('gantry_crossbeam', [-gX * 0.78, L.gantryTopY, L.gantryZ - 0.12 * S], [gX * 0.78, L.gantryTopY, L.gantryZ - 0.12 * S], 0.042 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });

        const winchGeo = makeLatheProfile([
            [0, -0.18 * S], [0.16 * S, -0.18 * S], [0.16 * S, -0.14 * S], [0.11 * S, -0.13 * S],
            [0.11 * S, 0.13 * S], [0.16 * S, 0.14 * S], [0.16 * S, 0.18 * S], [0, 0.18 * S]
        ], 12);
        winchGeo.rotateZ(Math.PI * 0.5);
        const winchMesh = markNamedPart(makeMesh('deck_hoist_winch', winchGeo, matBrass));
        winchMesh.position.set(-0.34 * S, L.deckY + 0.22 * S, L.gantryZ + 0.36 * S);
        makeStrutBetween('winch_stand_l', [-0.16 * S, L.deckY, L.gantryZ + 0.36 * S], [-0.16 * S, L.deckY + 0.22 * S, L.gantryZ + 0.36 * S], 0.028 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween('winch_stand_r', [-0.52 * S, L.deckY, L.gantryZ + 0.36 * S], [-0.52 * S, L.deckY + 0.22 * S, L.gantryZ + 0.36 * S], 0.028 * S, matTrim, { parent: chassisPivot });
        chassisPivot.add(winchMesh);
        winchGeo.dispose();

        boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.gantryTopY - 0.02 * S, L.gantryZ - 0.12 * S], {
            role: 'crane_boom', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-45, 45] }
        }));
        const boomOffset = makeOffsetGroup(boomPivot, 'boom_rest_offset', { rot: [0.18, 0.14, 0] });
        const boomLen = 1.48 * S;
        makeStrutBetween('fishing_boom_spar', [0, 0, 0], [0, 0.22 * S, -boomLen], [0.044 * S, 0.030 * S], matSteel, { embed: 0.02 * S, parent: boomOffset });
        const pulley = makeMesh('boom_tip_pulley', makeRoundedBox(0.08 * S, 0.16 * S, 0.12 * S, 0.02 * S, 1, 2.2), matBrass);
        pulley.position.set(0, 0.14 * S, -boomLen + 0.06 * S);
        makeStrutBetween('boom_hoist_line', [0, 0.12 * S, -boomLen + 0.06 * S], [0, -0.58 * S, -boomLen + 0.06 * S], 0.014 * S, matRope, { parent: boomOffset });
        const netBundle = makeMesh('boom_hanging_buoy_net', makeRoundedBox(0.28 * S, 0.24 * S, 0.28 * S, 0.08 * S, 2, 2.4), matBuoy);
        netBundle.position.set(0, -0.68 * S, -boomLen + 0.06 * S);
        boomOffset.add(pulley, netBundle);

        addSocket('claw_tip', boomOffset, [0, -0.80 * S, -boomLen + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        addCollider({
            name: 'col_fishing_boom', type: 'box', parentNode: boomPivot,
            center: [0, 0.10 * S, -boomLen * 0.5], halfExtents: [0.16 * S, 0.16 * S, boomLen * 0.52],
            rot: [0.18, 0.14, 0], layer: 'vehicle'
        });
    }

    addSocket('driver_seat', chassisPivot, [-0.14 * S, L.deckY + 0.44 * S, L.cabinZ - 0.16 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [-0.36 * S, L.deckY + 0.04 * S, -L.halfL * 0.54], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_boat_hull', type: 'box', parentNode: chassisPivot,
        center: [0, 0.58 * S, 0], halfExtents: [L.halfW, 0.54 * S, L.halfL], layer: 'vehicle'
    });
    addCollider({
        name: 'col_wheelhouse', type: 'box', parentNode: chassisPivot,
        center: [0, (L.cabinBaseY + L.cabinRoofY) * 0.5, L.cabinZ],
        halfExtents: [L.cabinW * 0.54, (L.cabinRoofY - L.cabinBaseY) * 0.52, L.cabinD * 0.54], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            hullLength: Number(L.len.toFixed(4)),
            beamWidth: Number(L.beam.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4))
        }
    });
}