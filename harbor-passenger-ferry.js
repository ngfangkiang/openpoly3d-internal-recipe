// Asset: harbor_passenger_ferry | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Double-chine Ro-Ro harbor ferry with articulated bow ramp, glazed wheelhouse, twin props, rudder & spinning radar.

export const meta = {
    id: 'harbor_passenger_ferry',
    name: 'Harbor Passenger Ferry',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'water',
        clearanceRadius: 5.2,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_ramp', 'passenger_transit', 'water_vessel'],
    sceneTags: ['ferry', 'boat', 'ship', 'harbor', 'port', 'maritime', 'transport', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'coastal_marina',
            options: ['coastal_marina', 'nordic_crimson', 'emerald_express']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.2, max: 9.6, step: 0.6 },
        hasUpperCanopy: { type: 'boolean', group: 'structure', default: true },
        rampOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coastal Marina',
            values: { colorway: 'coastal_marina', accentColor: '', hullLength: 8.4, hasUpperCanopy: true, rampOpen: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Commuter',
            values: { colorway: 'emerald_express', accentColor: '', hullLength: 7.2, hasUpperCanopy: false, rampOpen: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Ro-Ro Unloading',
            values: { colorway: 'coastal_marina', accentColor: '', hullLength: 9.6, hasUpperCanopy: true, rampOpen: 0.75, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Harbor Crossing',
            values: { colorway: 'nordic_crimson', accentColor: '#FF9E2C', hullLength: 8.4, hasUpperCanopy: false, rampOpen: 0.25, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Deck Express',
            values: { colorway: 'nordic_crimson', accentColor: '#00E5FF', hullLength: 9.0, hasUpperCanopy: false, rampOpen: 0.75, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['port_quay_dock', 'harbor_tugboat', 'container_gantry_crane', 'coastal_lighthouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_marina', 'nordic_crimson', 'emerald_express'], 'coastal_marina');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 7.2, 9.6, 8.4);
    const hasUpperCanopy = options.hasUpperCanopy !== undefined ? Boolean(options.hasUpperCanopy) : true;
    const rampOpen = clamp(options.rampOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasUpperCanopy, rampOpen, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        coastal_marina: {
            hull: '#EEF5FB',
            lowerHull: '#B23A48',
            livery: '#2F6FD6',
            trim: '#2A313C',
            deck: '#3A414A',
            wood: '#A67244',
            brass: '#D4A24C',
            lifeboat: '#F26419',
            beacon: '#FF9E2C'
        },
        nordic_crimson: {
            hull: '#F7F4EC',
            lowerHull: '#434A54',
            livery: '#C93B4B',
            trim: '#252B33',
            deck: '#383E46',
            wood: '#9C6B3F',
            brass: '#D4A24C',
            lifeboat: '#FF9E2C',
            beacon: '#FF9E2C'
        },
        emerald_express: {
            hull: '#F0F6F4',
            lowerHull: '#2D3A45',
            livery: '#2D8A68',
            trim: '#232A30',
            deck: '#363E45',
            wood: '#A87648',
            brass: '#D9A74A',
            lifeboat: '#E85D2A',
            beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_marina;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beam: 3.36 * S,
        halfW: 1.68 * S,
        keelY: 0.0,
        chineY: 0.44 * S,
        mainDeckY: 1.08 * S,
        bulwarkTopY: 1.72 * S,
        cabinW: 2.66 * S,
        cabinH: 1.24 * S,
        cabinLen: hullLength * 0.46 * S,
        cabinZ: -hullLength * 0.07 * S,
        upperDeckY: 2.34 * S,
        bridgeW: 2.28 * S,
        bridgeH: 1.06 * S,
        bridgeLen: 1.66 * S,
        bridgeZ: hullLength * 0.07 * S,
        bridgeHeadroom: 1.02 * S,
        bridgeRoofY: 3.42 * S,
        bowRampZ: hullLength * 0.455 * S,
        rampW: 1.78 * S,
        rampH: 1.18 * S,
        rProp: 0.24 * S,
        propX: 0.58 * S,
        propY: 0.30 * S,
        propZ: -hullLength * 0.43 * S,
        rFender: 0.14 * S,
        rBollard: 0.065 * S,
        rLifeRing: 0.22 * S,
        rFunnel: 0.24 * S,
        rMast: 0.06 * S,
        rWheelHelm: 0.20 * S,
        radarY: 4.38 * S,
        radarZ: hullLength * 0.07 * S,
        hasUpperCanopy: hasUpperCanopy ? 1 : 0
    });

    const matHull = makeMat('mat_ferry_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.28, metalness: 0.08, hdrClearcoat: 0.65, microKind: 'panel_lines'
    });
    const matLowerHull = makeMat('mat_ferry_lower_hull', 'secondary_trim', {
        color: pal.lowerHull, roughness: 0.56, metalness: 0.06, weathering: 'subtle'
    });
    const matLivery = makeMat('mat_ferry_livery', 'cloth_accent', {
        color: pal.livery, roughness: 0.32, metalness: 0.10, hdrClearcoat: 0.55
    });
    const matTrim = makeMat('mat_ferry_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
    });
    const matDeck = makeMat('mat_ferry_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.86, metalness: 0.04, microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_ferry_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matSteel = makeMat('mat_ferry_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ferry_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_ferry_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matLifeboat = makeMat('mat_ferry_lifeboat', 'primary_surface', {
        color: pal.lifeboat, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matGlass = makeMat('mat_ferry_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.16, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matCabinGlow = makeMat('mat_ferry_cabin_glow', 'emissive_core', {
        color: '#2A3340', roughness: 0.45, metalness: 0.04,
        emissive: '#FFE0A3', emissiveIntensity: nightMode ? 1.15 : 0.05,
        dayEmissive: '#FFE0A3', dayEmissiveIntensity: 0.05,
        nightEmissive: '#FFE0A3', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_ferry_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_ferry_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_ferry_nav_stbd', 'emissive_core', {
        color: '#22E568', roughness: 0.16, metalness: 0.05,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.28,
        nightEmissive: '#22E568', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const decalNameplate = makeCanvasDecal('decal_ferry_nameplate', (ctx, w, h) => {
        ctx.fillStyle = '#1E2530';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FERRY 04 • HARBOR LINE', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 128, roughness: 0.36, transparent: false });

    const decalDeckLanes = makeCanvasDecal('decal_ferry_lanes', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFD166';
        ctx.lineWidth = 14;
        ctx.setLineDash([34, 24]);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 24);
        ctx.lineTo(w * 0.5, h - 24);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.strokeRect(26, 20, w - 52, h - 40);
        ctx.fillStyle = '#FFD166';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('RO-RO BAY', w * 0.5, h * 0.22, w - 90);
    }, { width: 512, height: 512, roughness: 0.82, transparent: true });

    const decalRampHazard = makeCanvasDecal('decal_ramp_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFB703';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 32, 0);
            ctx.lineTo(i - 28, h);
            ctx.lineTo(i - 60, h);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 96, roughness: 0.74, transparent: false });

    const decalRadarMfd = makeCanvasDecal('decal_bridge_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        for (const r of [56, 112, 168]) {
            ctx.beginPath();
            ctx.arc(w * 0.34, h * 0.5, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('HDG 042', w * 0.62, h * 0.36, w * 0.34);
        ctx.fillStyle = '#22E568';
        ctx.fillText('SPD 14KT', w * 0.62, h * 0.62, w * 0.34);
    }, {
        width: 512, height: 256, roughness: 0.22, transparent: false,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_marina;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_ferry_hull) matByName.mat_ferry_hull.color.set(p.hull);
        if (matByName.mat_ferry_lower_hull) matByName.mat_ferry_lower_hull.color.set(p.lowerHull);
        if (matByName.mat_ferry_livery) matByName.mat_ferry_livery.color.set(p.livery);
        if (matByName.mat_ferry_lifeboat) matByName.mat_ferry_lifeboat.color.set(p.lifeboat);
        if (matByName.mat_ferry_beacon) {
            matByName.mat_ferry_beacon.color.set(bx);
            setDayEmissive(matByName.mat_ferry_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_ferry_beacon, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    const makeHullSection = (wTop, wChine, wKeel, yKeel, yChine, yTop) => [
        [0, yKeel],
        [wKeel, yKeel + 0.04 * S],
        [wChine, yChine],
        [wTop, yTop - 0.12 * S],
        [wTop * 0.94, yTop],
        [0, yTop],
        [-wTop * 0.94, yTop],
        [-wTop, yTop - 0.12 * S],
        [-wChine, yChine],
        [-wKeel, yKeel + 0.04 * S]
    ];

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.72],
        [0, 0, -L.halfL * 0.25],
        [0, 0, L.halfL * 0.35],
        [0, 0, L.halfL * 0.76],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.0, profile: makeHullSection(L.halfW * 0.84, L.halfW * 0.72, L.halfW * 0.50, L.keelY + 0.10 * S, L.chineY + 0.08 * S, L.mainDeckY) },
        { t: 0.16, profile: makeHullSection(L.halfW * 0.96, L.halfW * 0.86, L.halfW * 0.62, L.keelY, L.chineY, L.mainDeckY) },
        { t: 0.40, profile: makeHullSection(L.halfW, L.halfW * 0.90, L.halfW * 0.66, L.keelY, L.chineY, L.mainDeckY) },
        { t: 0.68, profile: makeHullSection(L.halfW, L.halfW * 0.88, L.halfW * 0.64, L.keelY, L.chineY, L.mainDeckY) },
        { t: 0.88, profile: makeHullSection(L.halfW * 0.80, L.halfW * 0.66, L.halfW * 0.44, L.keelY + 0.08 * S, L.chineY + 0.08 * S, L.mainDeckY + 0.04 * S) },
        { t: 1.0, profile: makeHullSection(L.halfW * 0.62, L.halfW * 0.48, L.halfW * 0.30, L.keelY + 0.26 * S, L.chineY + 0.20 * S, L.mainDeckY + 0.08 * S) }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMesh = markNamedPart(makeMesh('ferry_main_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const lowerStations = [
        { t: 0.0, profile: makeHullSection(L.halfW * 0.74, L.halfW * 0.72, L.halfW * 0.50, L.keelY + 0.08 * S, L.chineY + 0.04 * S, L.chineY + 0.12 * S) },
        { t: 0.18, profile: makeHullSection(L.halfW * 0.89, L.halfW * 0.87, L.halfW * 0.63, L.keelY - 0.01 * S, L.chineY, L.chineY + 0.08 * S) },
        { t: 0.68, profile: makeHullSection(L.halfW * 0.91, L.halfW * 0.89, L.halfW * 0.65, L.keelY - 0.01 * S, L.chineY, L.chineY + 0.08 * S) },
        { t: 0.88, profile: makeHullSection(L.halfW * 0.69, L.halfW * 0.67, L.halfW * 0.45, L.keelY + 0.06 * S, L.chineY + 0.06 * S, L.chineY + 0.14 * S) },
        { t: 1.0, profile: makeHullSection(L.halfW * 0.50, L.halfW * 0.49, L.halfW * 0.31, L.keelY + 0.24 * S, L.chineY + 0.18 * S, L.chineY + 0.24 * S) }
    ];
    const lowerHullGeo = makeLoftSurface(hullPts, lowerStations, {
        tubularSeg: 16, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    chassisPivot.add(makeMesh('ferry_antifouling_hull', lowerHullGeo, matLowerHull));
    lowerHullGeo.dispose();

    const rubRailGeo = makeRoundedBox(0.11 * S, 0.14 * S, L.length * 0.78, 0.03 * S, 2, 2.4);
    const liveryStripeGeo = makeRoundedBox(0.05 * S, 0.18 * S, L.length * 0.74, 0.014 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'port' : 'stbd';
        const rail = makeMesh(`rub_rail_${tag}`, rubRailGeo, matTrim);
        rail.position.set(sgn * (L.halfW + 0.02 * S), L.mainDeckY - 0.14 * S, -0.14 * S);
        const stripe = makeMesh(`hull_livery_stripe_${tag}`, liveryStripeGeo, matLivery);
        stripe.position.set(sgn * (L.halfW - 0.01 * S), L.mainDeckY - 0.36 * S, -0.16 * S);
        chassisPivot.add(rail, stripe);
    }
    rubRailGeo.dispose();
    liveryStripeGeo.dispose();

    const carDeckPad = makeMesh(
        'main_vehicle_deck_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.82, 0.04 * S, L.length * 0.84, 0.012 * S, 2, 2.6)),
        matDeck
    );
    carDeckPad.position.set(0, L.mainDeckY + 0.015 * S, -0.06 * S);
    chassisPivot.add(carDeckPad);
    mountSurfaceDecal('decal_ro_ro_lanes', carDeckPad, decalDeckLanes, [L.beam * 0.68, L.length * 0.36], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -L.length * 0.20]
    });

    const bulwarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.66 * S, L.length * 0.86, 0.028 * S, 2, 2.4));
    const capRailGeo = makeRoundedBox(0.18 * S, 0.065 * S, L.length * 0.87, 0.018 * S, 2, 2.4);
    const bowCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.96 * S, 0.86 * S, 0.032 * S, 2, 2.4));
    const fenderGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rFender * 0.85, -0.22 * S], [L.rFender, -0.14 * S],
        [L.rFender, 0.14 * S], [L.rFender * 0.85, 0.22 * S], [0, 0.22 * S]
    ], 10);
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.35, 0], [L.rBollard * 1.35, 0.04 * S],
        [L.rBollard * 0.82, 0.06 * S], [L.rBollard * 0.82, 0.22 * S],
        [L.rBollard * 1.18, 0.25 * S], [L.rBollard * 1.18, 0.29 * S], [0, 0.29 * S]
    ], 10);
    const lifeRingGeo = new THREE.TorusGeometry(L.rLifeRing, 0.055 * S, 8, 16);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'port' : 'stbd';
        const bw = makeMesh(`bulwark_${tag}`, bulwarkGeo, matHull);
        bw.position.set(sgn * (L.halfW - 0.16 * S), L.mainDeckY + 0.32 * S, -0.16 * S);
        const cap = makeMesh(`bulwark_cap_${tag}`, capRailGeo, matWood);
        cap.position.set(sgn * (L.halfW - 0.16 * S), L.bulwarkTopY - 0.02 * S, -0.16 * S);
        const cheek = makeMesh(`bow_ramp_cheek_${tag}`, bowCheekGeo, matLivery);
        cheek.position.set(sgn * (L.rampW * 0.5 + 0.14 * S), L.mainDeckY + 0.46 * S, L.bowRampZ - 0.44 * S);
        chassisPivot.add(bw, cap, cheek);

        for (let i = 0; i < 3; i++) {
            const fz = (-0.30 + i * 0.28) * L.length;
            const fender = makeMesh(`rubber_fender_${tag}_${i + 1}`, fenderGeo, matTrim);
            fender.position.set(sgn * (L.halfW + L.rFender * 0.65), L.mainDeckY - 0.26 * S, fz);
            chassisPivot.add(fender);
        }
        for (const [bIdx, bz] of [L.halfL * 0.66, -L.halfL * 0.82].entries()) {
            const bollard = makeMesh(`mooring_bollard_${tag}_${bIdx + 1}`, bollardGeo, matTrim);
            bollard.position.set(sgn * (L.halfW - 0.34 * S), L.mainDeckY + 0.02 * S, bz);
            chassisPivot.add(bollard);
        }
        const ring = makeMesh(`life_ring_${tag}`, lifeRingGeo, matLifeboat);
        ring.rotation.y = Math.PI * 0.5;
        ring.position.set(sgn * (L.halfW - 0.05 * S), L.mainDeckY + 0.42 * S, L.cabinZ + 0.10 * S);
        chassisPivot.add(ring);
    }
    bulwarkGeo.dispose();
    capRailGeo.dispose();
    bowCheekGeo.dispose();
    fenderGeo.dispose();
    bollardGeo.dispose();
    lifeRingGeo.dispose();

    const sternBulwark = makeMesh(
        'stern_transom_bulwark',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.80, 0.62 * S, 0.16 * S, 0.028 * S, 2, 2.4)),
        matHull
    );
    sternBulwark.position.set(0, L.mainDeckY + 0.30 * S, -L.halfL + 0.18 * S);
    chassisPivot.add(sternBulwark);
    mountSurfaceDecal('decal_stern_nameplate', sternBulwark, decalNameplate, [1.52 * S, 0.34 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    const bowRampPivot = markNamedPart(mountPivotAtLocal('bow_ramp_pivot', chassisPivot, [0, L.mainDeckY + 0.04 * S, L.bowRampZ], {
        role: 'ramp_hinge', axes: ['x'], limitsDeg: { x: [0, 82] }, defaultOpenRatio: 0
    }));
    const rampHost = makeOffsetGroup(bowRampPivot, 'bow_ramp_offset', { rot: [rampOpen * 1.28, 0, 0] });
    const rampPlate = markNamedPart(makeMesh(
        'bow_ramp_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampH, 0.11 * S, 0.022 * S, 2, 2.5)),
        matDeck
    ));
    rampPlate.position.set(0, L.rampH * 0.5, 0);
    rampHost.add(rampPlate);
    mountSurfaceDecal('decal_bow_ramp_hazard', rampPlate, decalRampHazard, [L.rampW * 0.88, 0.18 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, L.rampH * 0.34]
    });

    const rampRibGeo = makeRoundedBox(L.rampW * 0.86, 0.035 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const rib = makeMesh(`ramp_traction_rib_${i + 1}`, rampRibGeo, matSteel);
        rib.position.set(0, (0.18 + i * 0.20) * S, -0.056 * S);
        rampHost.add(rib);
    }
    rampRibGeo.dispose();

    const rampCurbGeo = makeRoundedBox(0.09 * S, L.rampH * 0.96, 0.18 * S, 0.018 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = makeMesh(`ramp_curb_${tag}`, rampCurbGeo, matLivery);
        curb.position.set(sgn * (L.rampW * 0.5 - 0.03 * S), L.rampH * 0.48, -0.02 * S);
        rampHost.add(curb);
        buildTelescopingPiston(
            `ramp_piston_${tag}`,
            chassisPivot,
            [sgn * (L.rampW * 0.5 + 0.12 * S), L.mainDeckY + 0.84 * S, L.bowRampZ - 0.52 * S],
            rampHost,
            [sgn * (L.rampW * 0.5 + 0.02 * S), L.rampH * 0.66, -0.02 * S],
            [0.034 * S, 0.020 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.3 }
        );
    }
    rampCurbGeo.dispose();

    const cabinGroup = makeGroup('passenger_cabin_group');
    chassisPivot.add(cabinGroup);

    const cabinCore = markNamedPart(makeMesh(
        'passenger_cabin_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.cabinH, L.cabinLen, 0.08 * S, 2, 2.35)),
        matHull
    ));
    cabinCore.position.set(0, L.mainDeckY + L.cabinH * 0.5, L.cabinZ);
    cabinGroup.add(cabinCore);

    const cabinBand = makeMesh(
        'cabin_livery_band',
        makeRoundedBox(L.cabinW + 0.03 * S, 0.26 * S, L.cabinLen + 0.03 * S, 0.04 * S, 2, 2.4),
        matLivery
    );
    cabinBand.position.set(0, L.mainDeckY + 0.28 * S, L.cabinZ);
    cabinGroup.add(cabinBand);

    const winLen = L.cabinLen * 0.21;
    const winH = 0.48 * S;
    const winBackGeo = makeRoundedBox(0.022 * S, winH - 0.06 * S, winLen - 0.06 * S, 0.006 * S, 1, 2.6);
    const winGlassGeo = makeRoundedBox(0.018 * S, winH - 0.05 * S, winLen - 0.05 * S, 0.006 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'port' : 'stbd';
        const frameGeo = makeRecessedPanel(0.08 * S, winH, winLen, 0.032 * S, 0.048 * S, 0.010 * S, {
            upAxis: sgn > 0 ? '+x' : '-x'
        });
        for (let i = 0; i < 3; i++) {
            const wz = L.cabinZ + (i - 1) * (winLen + 0.16 * S);
            const wy = L.mainDeckY + 0.78 * S;
            const wx = sgn * (L.cabinW * 0.5 + 0.01 * S);
            const wf = makeMesh(`cabin_win_frame_${tag}_${i + 1}`, frameGeo, matTrim);
            wf.position.set(wx, wy, wz);
            const wb = makeMesh(`cabin_win_glow_${tag}_${i + 1}`, winBackGeo, matCabinGlow, false);
            wb.position.set(sgn * (L.cabinW * 0.5 + 0.012 * S), wy, wz);
            const wg = makeMesh(`cabin_win_glass_${tag}_${i + 1}`, winGlassGeo, matGlass, false);
            wg.position.set(sgn * (L.cabinW * 0.5 + 0.034 * S), wy, wz);
            cabinGroup.add(wf, wb, wg);
        }
        frameGeo.dispose();
    }
    winBackGeo.dispose();
    winGlassGeo.dispose();

    const aftDoorAlcove = makeMesh(
        'aft_cabin_door_alcove',
        makeRecessedPanel(0.76 * S, 0.96 * S, 0.14 * S, 0.04 * S, 0.09 * S, 0.012 * S, { upAxis: '-z' }),
        matTrim
    );
    aftDoorAlcove.position.set(-0.36 * S, L.mainDeckY + 0.50 * S, L.cabinZ - L.cabinLen * 0.5 - 0.02 * S);
    cabinGroup.add(aftDoorAlcove);

    const stairRailP1 = [0.68 * S, L.mainDeckY + 0.06 * S, L.cabinZ - L.cabinLen * 0.5 - 0.86 * S];
    const stairRailP2 = [0.68 * S, L.upperDeckY + 0.06 * S, L.cabinZ - L.cabinLen * 0.5 - 0.06 * S];
    makeStrutBetween('aft_stair_stringer_l', stairRailP1, stairRailP2, 0.04 * S, matSteel, { parent: cabinGroup });
    makeStrutBetween(
        'aft_stair_stringer_r',
        [1.14 * S, L.mainDeckY + 0.06 * S, L.cabinZ - L.cabinLen * 0.5 - 0.86 * S],
        [1.14 * S, L.upperDeckY + 0.06 * S, L.cabinZ - L.cabinLen * 0.5 - 0.06 * S],
        0.04 * S, matSteel, { parent: cabinGroup }
    );
    const stepGeo = makeRoundedBox(0.46 * S, 0.045 * S, 0.16 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const f = (i + 0.5) / 5;
        const step = makeMesh(`aft_stair_step_${i + 1}`, stepGeo, matDeck);
        step.position.set(
            0.91 * S,
            L.mainDeckY + 0.12 * S + f * (L.upperDeckY - L.mainDeckY - 0.14 * S),
            L.cabinZ - L.cabinLen * 0.5 - 0.82 * S + f * 0.76 * S
        );
        cabinGroup.add(step);
    }
    stepGeo.dispose();

    const upperDeckFloor = markNamedPart(makeMesh(
        'upper_promenade_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.24 * S, 0.12 * S, L.cabinLen + 0.34 * S, 0.035 * S, 2, 2.4)),
        matWood
    ));
    upperDeckFloor.position.set(0, L.upperDeckY - 0.04 * S, L.cabinZ);
    chassisPivot.add(upperDeckFloor);

    const railH = 0.56 * S;
    const deckMinZ = L.cabinZ - (L.cabinLen + 0.24 * S) * 0.5;
    const deckMaxZ = L.cabinZ + (L.cabinLen + 0.24 * S) * 0.5;
    const deckHalfW = (L.cabinW + 0.14 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'port' : 'stbd';
        makeStrutBetween(
            `upper_rail_top_${tag}`,
            [sgn * deckHalfW, L.upperDeckY + railH, deckMinZ],
            [sgn * deckHalfW, L.upperDeckY + railH, deckMaxZ],
            0.024 * S, matSteel, { parent: chassisPivot }
        );
        makeStrutBetween(
            `upper_rail_mid_${tag}`,
            [sgn * deckHalfW, L.upperDeckY + railH * 0.52, deckMinZ],
            [sgn * deckHalfW, L.upperDeckY + railH * 0.52, deckMaxZ],
            0.016 * S, matSteel, { parent: chassisPivot }
        );
        for (let i = 0; i < 4; i++) {
            const pz = deckMinZ + (i / 3) * (deckMaxZ - deckMinZ);
            makeStrutBetween(
                `upper_stanchion_${tag}_${i + 1}`,
                [sgn * deckHalfW, L.upperDeckY, pz],
                [sgn * deckHalfW, L.upperDeckY + railH, pz],
                0.020 * S, matSteel, { parent: chassisPivot }
            );
        }
    }
    makeStrutBetween(
        'upper_rail_aft_top',
        [-deckHalfW, L.upperDeckY + railH, deckMinZ],
        [deckHalfW * 0.35, L.upperDeckY + railH, deckMinZ],
        0.024 * S, matSteel, { parent: chassisPivot }
    );

    const bridgeGroup = makeGroup('wheelhouse_bridge_group');
    chassisPivot.add(bridgeGroup);

    const bridgeBase = markNamedPart(makeMesh(
        'wheelhouse_lower_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, 0.44 * S, L.bridgeLen, 0.055 * S, 2, 2.35)),
        matHull
    ));
    bridgeBase.position.set(0, L.upperDeckY + 0.22 * S, L.bridgeZ);
    bridgeGroup.add(bridgeBase);

    const bridgeRoof = markNamedPart(makeMesh(
        'wheelhouse_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.26 * S, 0.14 * S, L.bridgeLen + 0.28 * S, 0.045 * S, 2, 2.3)),
        matHull
    ));
    bridgeRoof.position.set(0, L.bridgeRoofY, L.bridgeZ + 0.04 * S);
    bridgeGroup.add(bridgeRoof);

    const bridgeVisor = makeMesh(
        'wheelhouse_front_visor',
        makeRoundedBox(L.bridgeW + 0.16 * S, 0.06 * S, 0.32 * S, 0.015 * S, 2, 2.4),
        matLivery
    );
    bridgeVisor.rotation.x = 0.22;
    bridgeVisor.position.set(0, L.bridgeRoofY - 0.04 * S, L.bridgeZ + L.bridgeLen * 0.5 + 0.20 * S);
    bridgeGroup.add(bridgeVisor);

    const brBackWall = makeMesh(
        'wheelhouse_back_bulkhead',
        makeRoundedBox(L.bridgeW - 0.08 * S, L.bridgeH - 0.36 * S, 0.12 * S, 0.02 * S, 2, 2.4),
        matHull
    );
    brBackWall.position.set(0, L.upperDeckY + 0.44 * S + (L.bridgeH - 0.36 * S) * 0.5, L.bridgeZ - L.bridgeLen * 0.5 + 0.08 * S);
    bridgeGroup.add(brBackWall);

    const brFrontZ = L.bridgeZ + L.bridgeLen * 0.5 - 0.06 * S;
    const brRearZ = L.bridgeZ - L.bridgeLen * 0.5 + 0.08 * S;
    const brHalfW = L.bridgeW * 0.5 - 0.08 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'port' : 'stbd';
        makeStrutBetween(
            `bridge_pillar_f_${tag}`,
            [sgn * brHalfW, L.upperDeckY + 0.40 * S, brFrontZ],
            [sgn * (brHalfW - 0.06 * S), L.bridgeRoofY - 0.04 * S, brFrontZ - 0.12 * S],
            0.045 * S, matTrim, { parent: bridgeGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            `bridge_pillar_m_${tag}`,
            [sgn * brHalfW, L.upperDeckY + 0.40 * S, L.bridgeZ - 0.10 * S],
            [sgn * (brHalfW - 0.04 * S), L.bridgeRoofY - 0.04 * S, L.bridgeZ - 0.10 * S],
            0.038 * S, matTrim, { parent: bridgeGroup, embed: 0.03 * S }
        );
        const wing = makeMesh(`bridge_wing_${tag}`, makeRoundedBox(0.36 * S, 0.36 * S, 0.54 * S, 0.03 * S, 2, 2.4), matHull);
        wing.position.set(sgn * (L.bridgeW * 0.5 + 0.14 * S), L.upperDeckY + 0.24 * S, L.bridgeZ + 0.26 * S);
        const navBox = makeMesh(`nav_light_housing_${tag}`, makeRoundedBox(0.14 * S, 0.12 * S, 0.18 * S, 0.02 * S, 1, 2.5), matTrim);
        navBox.position.set(sgn * (L.bridgeW * 0.5 + 0.28 * S), L.bridgeRoofY + 0.02 * S, L.bridgeZ + 0.36 * S);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.6), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (L.bridgeW * 0.5 + 0.29 * S), L.bridgeRoofY + 0.02 * S, L.bridgeZ + 0.45 * S);
        bridgeGroup.add(wing, navBox, navLens);
    }
    makeStrutBetween(
        'bridge_pillar_center',
        [0, L.upperDeckY + 0.40 * S, brFrontZ],
        [0, L.bridgeRoofY - 0.04 * S, brFrontZ - 0.12 * S],
        0.034 * S, matTrim, { parent: bridgeGroup, embed: 0.03 * S }
    );

    const winBridgeH = L.bridgeRoofY - (L.upperDeckY + 0.42 * S);
    const frontGlass = makeMesh('bridge_windshield_glass', makeRoundedBox(L.bridgeW - 0.18 * S, winBridgeH, 0.022 * S, 0.008 * S, 1, 2.6), matGlass, false);
    frontGlass.rotation.x = -0.18;
    frontGlass.position.set(0, L.upperDeckY + 0.42 * S + winBridgeH * 0.5, brFrontZ - 0.05 * S);
    frontGlass.userData.aoOccluder = false;
    bridgeGroup.add(frontGlass);

    const sideBridgeGlassGeo = makeRoundedBox(0.022 * S, winBridgeH, L.bridgeLen - 0.28 * S, 0.008 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const sg = makeMesh(`bridge_side_glass_${sgn > 0 ? 'port' : 'stbd'}`, sideBridgeGlassGeo, matGlass, false);
        sg.position.set(sgn * (brHalfW - 0.02 * S), L.upperDeckY + 0.42 * S + winBridgeH * 0.5, L.bridgeZ - 0.02 * S);
        sg.userData.aoOccluder = false;
        bridgeGroup.add(sg);
    }
    sideBridgeGlassGeo.dispose();

    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(1.24 * S, 0.52 * S, 0.44 * S, 0.035 * S, 2, 2.4), matTrim);
    helmConsole.position.set(0, L.upperDeckY + 0.34 * S, brFrontZ - 0.34 * S);
    helmConsole.userData.aoOccluder = false;
    bridgeGroup.add(helmConsole);
    mountSurfaceDecal('decal_bridge_radar_screen', helmConsole, decalRadarMfd, [0.46 * S, 0.22 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-0.24 * S, 0]
    });

    const helmWheelGeo = new THREE.TorusGeometry(L.rWheelHelm, 0.024 * S, 6, 14);
    const helmWheel = makeMesh('bridge_helm_wheel', helmWheelGeo, matWood);
    helmWheel.rotation.x = -0.35;
    helmWheel.position.set(0.18 * S, L.upperDeckY + 0.64 * S, brFrontZ - 0.56 * S);
    helmWheel.userData.aoOccluder = false;
    const captainChair = makeMesh('bridge_captain_seat', makeRoundedBox(0.42 * S, 0.56 * S, 0.40 * S, 0.04 * S, 2, 2.4), matLivery);
    captainChair.position.set(0.18 * S, L.upperDeckY + 0.36 * S, L.bridgeZ - 0.28 * S);
    captainChair.userData.aoOccluder = false;
    bridgeGroup.add(helmWheel, captainChair);
    helmWheelGeo.dispose();

    const funnelGeo = makeLatheProfile([
        [0, 0], [L.rFunnel * 1.12, 0], [L.rFunnel * 1.04, 0.86 * S],
        [L.rFunnel * 0.92, 1.04 * S], [0, 1.04 * S]
    ], 14, [0.76, 1.0, 1.32]);
    const funnelCowlGeo = makeLatheProfile([
        [0, 0], [L.rFunnel * 0.98, 0], [L.rFunnel * 0.94, 0.22 * S], [0, 0.22 * S]
    ], 14, [0.78, 1.0, 1.34]);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'port' : 'stbd';
        const fn = makeMesh(`smokestack_funnel_${tag}`, funnelGeo, matLivery);
        fn.rotation.x = -0.14;
        fn.position.set(sgn * 0.56 * S, L.bridgeRoofY + 0.02 * S, L.bridgeZ - 0.44 * S);
        const cowl = makeMesh(`smokestack_cowl_${tag}`, funnelCowlGeo, matTrim);
        cowl.rotation.x = -0.14;
        cowl.position.set(sgn * 0.56 * S, L.bridgeRoofY + 0.96 * S, L.bridgeZ - 0.58 * S);
        chassisPivot.add(fn, cowl);
    }
    funnelGeo.dispose();
    funnelCowlGeo.dispose();

    makeStrutBetween(
        'radar_mast_post',
        [0, L.bridgeRoofY + 0.02 * S, L.radarZ],
        [0, L.radarY - 0.04 * S, L.radarZ],
        [L.rMast * 1.25, L.rMast * 0.85], matSteel, { parent: chassisPivot, embed: 0.04 * S }
    );
    makeStrutBetween(
        'radar_mast_brace_l',
        [0.44 * S, L.bridgeRoofY + 0.04 * S, L.radarZ - 0.14 * S],
        [0, L.radarY - 0.36 * S, L.radarZ],
        0.024 * S, matSteel, { parent: chassisPivot, embed: 0.03 * S }
    );
    makeStrutBetween(
        'radar_mast_brace_r',
        [-0.44 * S, L.bridgeRoofY + 0.04 * S, L.radarZ - 0.14 * S],
        [0, L.radarY - 0.36 * S, L.radarZ],
        0.024 * S, matSteel, { parent: chassisPivot, embed: 0.03 * S }
    );
    const mastBeacon = makeMesh('masthead_beacon_light', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.03 * S, 2, 2.5), matBeacon, false);
    mastBeacon.position.set(0, L.radarY + 0.18 * S, L.radarZ);
    chassisPivot.add(mastBeacon);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.radarY, L.radarZ], {
        role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.09 * S, 0.14 * S, 0.024 * S, 2, 2.4)), matHull);
    const radarPedestal = makeMesh('radar_scanner_hub', makeRoundedBox(0.22 * S, 0.16 * S, 0.22 * S, 0.03 * S, 2, 2.4), matTrim);
    radarBar.position.set(0, 0.05 * S, 0);
    radarPivot.add(radarPedestal, radarBar);

    const davitZ1 = L.cabinZ - 0.32 * S;
    const davitZ2 = L.cabinZ - 1.24 * S;
    for (const [dIdx, dz] of [davitZ1, davitZ2].entries()) {
        const davitGeo = makeTaperedTube([
            [-deckHalfW + 0.16 * S, L.upperDeckY + 0.02 * S, dz],
            [-deckHalfW + 0.10 * S, L.upperDeckY + 0.72 * S, dz],
            [-deckHalfW - 0.24 * S, L.upperDeckY + 0.94 * S, dz],
            [-deckHalfW - 0.38 * S, L.upperDeckY + 0.82 * S, dz]
        ], 0.036 * S, 10, 8);
        chassisPivot.add(makeMesh(`lifeboat_davit_${dIdx + 1}`, davitGeo, matSteel));
        davitGeo.dispose();
    }
    const lifeboatPts = [
        [-deckHalfW - 0.34 * S, L.upperDeckY + 0.56 * S, davitZ2 - 0.24 * S],
        [-deckHalfW - 0.34 * S, L.upperDeckY + 0.56 * S, (davitZ1 + davitZ2) * 0.5],
        [-deckHalfW - 0.34 * S, L.upperDeckY + 0.56 * S, davitZ1 + 0.24 * S]
    ];
    const lifeboatGeo = makeLoftSurface(lifeboatPts, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.10 * S, scaleY: 0.12 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.26 * S, scaleY: 0.34 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.10 * S, scaleY: 0.12 * S }
    ], { tubularSeg: 12, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    chassisPivot.add(markNamedPart(makeMesh('starboard_rescue_lifeboat', lifeboatGeo, matLifeboat)));
    lifeboatGeo.dispose();

    const searchlightBase = makeMesh('port_searchlight_post', makeRoundedBox(0.14 * S, 0.28 * S, 0.14 * S, 0.02 * S, 1, 2.5), matSteel);
    searchlightBase.position.set(L.bridgeW * 0.36, L.bridgeRoofY + 0.18 * S, L.bridgeZ + 0.56 * S);
    const searchlightHead = makeMesh('port_searchlight_lens', makeRoundedBox(0.18 * S, 0.16 * S, 0.22 * S, 0.03 * S, 2, 2.4), matBeacon, false);
    searchlightHead.position.set(L.bridgeW * 0.36, L.bridgeRoofY + 0.34 * S, L.bridgeZ + 0.62 * S);
    chassisPivot.add(searchlightBase, searchlightHead);

    const raftGeo = makeLatheProfile([
        [0, -0.26 * S], [0.16 * S, -0.24 * S], [0.18 * S, -0.16 * S],
        [0.18 * S, 0.16 * S], [0.16 * S, 0.24 * S], [0, 0.26 * S]
    ], 10);
    raftGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const raft = makeMesh(`liferaft_canister_${i + 1}`, raftGeo, matHull);
        raft.position.set(deckHalfW - 0.28 * S, L.upperDeckY + 0.20 * S, L.cabinZ - 0.55 * S - i * 0.54 * S);
        chassisPivot.add(raft);
    }
    raftGeo.dispose();

    if (hasUpperCanopy) {
        const canopyLen = L.cabinLen * 0.52;
        const canopyZ = deckMinZ + canopyLen * 0.5 + 0.16 * S;
        const canopyY = L.upperDeckY + 1.06 * S;
        const canopyRoof = markNamedPart(makeMesh(
            'upper_sundeck_canopy',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW - 0.12 * S, 0.09 * S, canopyLen, 0.03 * S, 2, 2.4)),
            matLivery
        ));
        canopyRoof.position.set(0, canopyY, canopyZ);
        chassisPivot.add(canopyRoof);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'port' : 'stbd';
            for (const [pIdx, pz] of [canopyZ - canopyLen * 0.42, canopyZ + canopyLen * 0.42].entries()) {
                makeStrutBetween(
                    `canopy_post_${tag}_${pIdx + 1}`,
                    [sgn * (L.cabinW * 0.44), L.upperDeckY, pz],
                    [sgn * (L.cabinW * 0.44), canopyY, pz],
                    0.030 * S, matSteel, { parent: chassisPivot, embed: 0.03 * S }
                );
            }
        }

        const benchGeo = makeRoundedBox(0.46 * S, 0.26 * S, 0.96 * S, 0.03 * S, 2, 2.4);
        for (const [bIdx, bx] of [-0.62 * S, 0.62 * S].entries()) {
            const bench = makeMesh(`promenade_bench_${bIdx + 1}`, benchGeo, matWood);
            bench.position.set(bx, L.upperDeckY + 0.16 * S, canopyZ);
            chassisPivot.add(bench);
        }
        benchGeo.dispose();
    } else {
        const skylightGeo = makeRoundedBox(0.58 * S, 0.16 * S, 0.64 * S, 0.03 * S, 2, 2.4);
        for (const [sIdx, sx] of [-0.56 * S, 0.56 * S].entries()) {
            const sk = makeMesh(`deck_skylight_hatch_${sIdx + 1}`, skylightGeo, matTrim);
            sk.position.set(sx, L.upperDeckY + 0.08 * S, deckMinZ + 0.78 * S);
            chassisPivot.add(sk);
        }
        skylightGeo.dispose();
    }

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.keelY + 0.34 * S, -L.halfL + 0.42 * S], {
        role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('stern_rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.52 * S, 0.46 * S, 0.02 * S, 2, 2.4)), matLowerHull);
    rudderBlade.position.set(0, 0, -0.14 * S);
    rudderPivot.add(rudderBlade);
    makeStrutBetween('rudder_stock_shaft', [0, L.keelY + 0.34 * S, -L.halfL + 0.42 * S], [0, L.mainDeckY - 0.12 * S, -L.halfL + 0.42 * S], 0.045 * S, matSteel, { parent: chassisPivot });

    const propHubGeo = makeLatheProfile([
        [0, -0.09 * S], [0.065 * S, -0.08 * S], [0.075 * S, 0.04 * S], [0.04 * S, 0.12 * S], [0, 0.14 * S]
    ], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.09 * S, L.rProp * 0.92, 0.022 * S, 0.010 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `prop_shaft_${tag}`,
            [sgn * L.propX, L.propY + 0.14 * S, L.propZ + 0.86 * S],
            [sgn * L.propX, L.propY, L.propZ],
            0.036 * S, matSteel, { parent: chassisPivot, embed: 0.04 * S }
        );
        makeStrutBetween(
            `prop_strut_${tag}`,
            [sgn * (L.propX + 0.16 * S), L.chineY + 0.06 * S, L.propZ + 0.14 * S],
            [sgn * L.propX, L.propY, L.propZ + 0.12 * S],
            0.026 * S, matSteel, { parent: chassisPivot, embed: 0.03 * S }
        );
        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${tag}_pivot`, chassisPivot, [sgn * L.propX, L.propY, L.propZ], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 140, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${tag}`, propHubGeo, matBrass));
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const bladeHolder = makeGroup(`prop_blade_holder_${tag}_${b + 1}`);
            bladeHolder.rotation.z = ang;
            const blade = makeMesh(`prop_blade_${tag}_${b + 1}`, bladeGeo, matBrass);
            blade.position.set(0, L.rProp * 0.52, 0);
            blade.rotation.y = sgn * 0.42;
            bladeHolder.add(blade);
            propPivot.add(bladeHolder);
        }
    }
    propHubGeo.dispose();
    bladeGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0.18 * S, L.upperDeckY + 0.36 * S, L.bridgeZ - 0.28 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('passenger_seat_1', chassisPivot, [-0.62 * S, L.upperDeckY + 0.28 * S, deckMinZ + 0.72 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['character_rider']
    });
    addSocket('passenger_seat_2', chassisPivot, [0.62 * S, L.upperDeckY + 0.28 * S, deckMinZ + 0.72 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['character_rider']
    });
    addSocket('cargo_slot_1', chassisPivot, [-0.52 * S, L.mainDeckY + 0.04 * S, L.halfL * 0.46], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cargo_slot_2', chassisPivot, [0.52 * S, L.mainDeckY + 0.04 * S, L.halfL * 0.46], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(hullMesh, { name: 'col_ferry_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(cabinGroup, { name: 'col_ferry_cabin', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bridgeGroup, { name: 'col_ferry_bridge', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(rampHost, { name: 'col_bow_ramp', type: 'box', parentNode: rampHost, layer: 'vehicle' });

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
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.length * 0.72).toFixed(4)),
            envelopeLength: Number(L.length.toFixed(4)),
            cabinClearance: Number(L.bridgeHeadroom.toFixed(4))
        }
    });
}