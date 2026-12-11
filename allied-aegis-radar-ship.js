// Asset: allied_aegis_radar_ship | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Allied Aegis Radar Cruiser — flared naval hull, 4x SPY-1D phased arrays, rotating search mast,
// openable VLS missile bay, articulated dual AA turret, glazed 3-sided bridge, and twin screws.

export const meta = {
    id: 'allied_aegis_radar_ship',
    name: 'Allied Aegis Radar Ship',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['naval_warship', 'rotating_radar', 'articulated_turret', 'openable_vls_bay'],
    sceneTags: ['military', 'naval', 'ship', 'aegis', 'radar', 'cruiser', 'allied', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_naval', options: ['allied_naval', 'arctic_fleet', 'stealth_night'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.2, max: 9.6, step: 0.4 },
        hasAftCiws: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Fleet Standard',
            values: { colorway: 'allied_naval', accentColor: '', hullLength: 8.4, hasAftCiws: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Arctic Escort Frigate',
            values: { colorway: 'arctic_fleet', accentColor: '', hullLength: 7.2, hasAftCiws: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Aegis VLS Open',
            values: { colorway: 'allied_naval', accentColor: '', hullLength: 9.6, hasAftCiws: true, openAmount: 1.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Stealth Watch',
            values: { colorway: 'stealth_night', accentColor: '#00E5FF', hullLength: 8.8, hasAftCiws: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Light Scout Cruiser',
            values: { colorway: 'arctic_fleet', accentColor: '#FF9E2C', hullLength: 8.0, hasAftCiws: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'allied_harbor_radar_tower',
        'allied_amphibious_hovercraft',
        'allied_naval_patrol_boat',
        'allied_deck_crew_officer'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_naval', 'arctic_fleet', 'stealth_night'], 'allied_naval');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 7.2, 9.6, 8.4);
    const hasAftCiws = options.hasAftCiws !== undefined ? Boolean(options.hasAftCiws) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasAftCiws, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_naval: {
            hull: '#6B7C8F', upper: '#7E90A4', deck: '#3E4652', keel: '#9B2C32',
            faction: '#2F6FD6', trim: '#2A313C', steel: '#B8C4D0', brass: '#D4A24C',
            radarFace: '#4F5C6B', glow: '#00E5FF'
        },
        arctic_fleet: {
            hull: '#C6D1DC', upper: '#DCE4EC', deck: '#47515E', keel: '#8C3539',
            faction: '#26538D', trim: '#2E3540', steel: '#D2DBE4', brass: '#CFA052',
            radarFace: '#687687', glow: '#FF9E2C'
        },
        stealth_night: {
            hull: '#38404C', upper: '#454F5E', deck: '#242A33', keel: '#6E242B',
            faction: '#2558B0', trim: '#1C2129', steel: '#8B97A6', brass: '#B88D44',
            radarFace: '#2C3440', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_naval;
    const glowHex = resolveHex(accentColor, pal.glow);
    const factionHex = resolveHex(accentColor, pal.faction);

    const halfL = hullLength * 0.5 * S;
    const beam = 2.24 * S;
    const halfBeam = beam * 0.5;
    const hullH = 1.08 * S;
    const deckY = 1.04 * S;

    const L = strictLayout({
        S,
        hullL: hullLength * S,
        halfL,
        beam,
        halfBeam,
        hullH,
        waterlineY: 0.44 * S,
        deckY,
        superW: 1.56 * S,
        superH: 0.92 * S,
        superL: 2.55 * S,
        superZ: -0.18 * S,
        bridgeW: 1.26 * S,
        bridgeH: 0.58 * S,
        bridgeL: 1.18 * S,
        bridgeZ: 0.34 * S,
        mastBaseY: deckY + 0.92 * S + 0.58 * S,
        mastH: 1.48 * S,
        turretZ: halfL * 0.64,
        vlsZ: halfL * 0.36,
        helipadZ: -halfL * 0.64,
        rProp: 0.24 * S,
        propX: 0.42 * S,
        propY: 0.28 * S,
        propZ: -halfL * 0.80,
        rTurret: 0.38 * S,
        rDome: 0.16 * S,
        hasAftCiws
    });

    const matHull = makeMat('mat_ship_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.18,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matUpper = makeMat('mat_ship_upper', 'primary_surface', {
        color: pal.upper, roughness: 0.40, metalness: 0.16,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matKeel = makeMat('mat_ship_keel', 'secondary_trim', {
        color: pal.keel, roughness: 0.62, metalness: 0.06,
        aoBottom: 0.68, aoTop: 1.0
    });
    const matDeck = makeMat('mat_ship_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.86, metalness: 0.04,
        microKind: 'panel_lines'
    });
    const matFaction = makeMat('mat_ship_faction', 'cloth_accent', {
        color: factionHex, roughness: 0.46, metalness: 0.12
    });
    const matTrim = makeMat('mat_ship_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.10,
        microKind: 'carbon_weave'
    });
    const matRadarFace = makeMat('mat_aegis_array', 'secondary_trim', {
        color: pal.radarFace, roughness: 0.34, metalness: 0.36,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_ship_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_aegis_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF3B4B', roughness: 0.16, metalness: 0.05,
        emissive: '#FF3B4B', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#FF3B4B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B4B', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#2EE58D', roughness: 0.16, metalness: 0.05,
        emissive: '#2EE58D', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#2EE58D', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE58D', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matMissile = makeMat('mat_vls_missile', 'primary_surface', {
        color: '#EEF5FB', roughness: 0.36, metalness: 0.12
    });
    const matBoat = makeMat('mat_rhib_boat', 'cloth_accent', {
        color: '#D95338', roughness: 0.56, metalness: 0.04, microKind: 'rubber'
    });

    const decalHelipad = makeCanvasDecal('decal_helipad_mark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.43;
        ctx.strokeStyle = '#F3C64F';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(238, 245, 251, 0.85)';
        ctx.lineWidth = w * 0.018;
        ctx.setLineDash([w * 0.06, w * 0.04]);
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#EEF5FB';
        ctx.font = `900 ${Math.round(w * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H', cx, cy + w * 0.02, w * 0.55);
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.02, transparent: true, polygonOffset: true });

    const decalHullBadge = makeCanvasDecal('decal_allied_aegis', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(w * 0.04, h * 0.16, w * 0.92, h * 0.14);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `900 ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AEGIS 07', w * 0.5, h * 0.62, w * 0.86);
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.05, transparent: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_naval;
        const gx = rHex(applied.accentColor, p.glow);
        const fx = rHex(applied.accentColor, p.faction);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_upper) matByName.mat_ship_upper.color.set(p.upper);
        if (matByName.mat_ship_keel) matByName.mat_ship_keel.color.set(p.keel);
        if (matByName.mat_ship_deck) matByName.mat_ship_deck.color.set(p.deck);
        if (matByName.mat_ship_faction) matByName.mat_ship_faction.color.set(fx);
        if (matByName.mat_aegis_array) matByName.mat_aegis_array.color.set(p.radarFace);
        if (matByName.mat_ship_steel) matByName.mat_ship_steel.color.set(p.steel);
        if (matByName.mat_ship_brass) matByName.mat_ship_brass.color.set(p.brass);
        if (matByName.mat_aegis_glow) {
            matByName.mat_aegis_glow.color.set(gx);
            setDayEmissive(matByName.mat_aegis_glow, gx, 0.35);
            setNightEmissive(matByName.mat_aegis_glow, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'naval_hull_root', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-8, 8] }
    }));

    // 1. Primary Flared Warship Hull (Lower Red Keel + Upper Grey Freeboard)
    const makeHullCrossSection = (wBot, wChine, wDeck, yBot, yChine, yDeck) => [
        [0, yBot],
        [wBot, yBot + 0.02 * S],
        [wChine, yChine],
        [wDeck, yDeck],
        [0, yDeck],
        [-wDeck, yDeck],
        [-wChine, yChine],
        [-wBot, yBot + 0.02 * S]
    ];

    const zStations = [
        -L.halfL,
        -L.halfL * 0.78,
        -L.halfL * 0.30,
        L.halfL * 0.25,
        L.halfL * 0.65,
        L.halfL * 0.88,
        L.halfL
    ];
    const hullPath = zStations.map((z) => [0, 0, z]);

    const keelStations = [
        { t: 0.00, profile: makeHullCrossSection(0.46 * S, 0.72 * S, 0.78 * S, 0.06 * S, 0.24 * S, L.waterlineY) },
        { t: 0.11, profile: makeHullCrossSection(0.56 * S, 0.88 * S, 0.94 * S, 0.02 * S, 0.22 * S, L.waterlineY) },
        { t: 0.35, profile: makeHullCrossSection(0.62 * S, 0.96 * S, 1.02 * S, 0.00 * S, 0.22 * S, L.waterlineY) },
        { t: 0.62, profile: makeHullCrossSection(0.58 * S, 0.92 * S, 0.98 * S, 0.00 * S, 0.22 * S, L.waterlineY) },
        { t: 0.82, profile: makeHullCrossSection(0.32 * S, 0.58 * S, 0.66 * S, 0.02 * S, 0.24 * S, L.waterlineY) },
        { t: 0.94, profile: makeHullCrossSection(0.10 * S, 0.22 * S, 0.28 * S, 0.06 * S, 0.26 * S, L.waterlineY) },
        { t: 1.00, profile: makeHullCrossSection(0.03 * S, 0.05 * S, 0.06 * S, 0.14 * S, 0.30 * S, L.waterlineY) }
    ];
    const keelGeo = makeLoftSurface(hullPath, keelStations, {
        tubularSeg: 20, radialSeg: 8, closed: false, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    chassisPivot.add(markNamedPart(makeMesh('hull_lower_keel', keelGeo, matKeel)));
    keelGeo.dispose();

    const freeboardStations = [
        { t: 0.00, profile: makeHullCrossSection(0.74 * S, 0.84 * S, 0.90 * S, L.waterlineY - 0.02 * S, 0.72 * S, L.deckY) },
        { t: 0.11, profile: makeHullCrossSection(0.90 * S, 1.02 * S, 1.08 * S, L.waterlineY - 0.02 * S, 0.74 * S, L.deckY) },
        { t: 0.35, profile: makeHullCrossSection(0.98 * S, 1.08 * S, L.halfBeam, L.waterlineY - 0.02 * S, 0.76 * S, L.deckY + 0.02 * S) },
        { t: 0.62, profile: makeHullCrossSection(0.94 * S, 1.04 * S, L.halfBeam * 0.98, L.waterlineY - 0.02 * S, 0.78 * S, L.deckY + 0.04 * S) },
        { t: 0.82, profile: makeHullCrossSection(0.62 * S, 0.74 * S, 0.84 * S, L.waterlineY - 0.02 * S, 0.82 * S, L.deckY + 0.10 * S) },
        { t: 0.94, profile: makeHullCrossSection(0.24 * S, 0.34 * S, 0.44 * S, L.waterlineY - 0.02 * S, 0.88 * S, L.deckY + 0.18 * S) },
        { t: 1.00, profile: makeHullCrossSection(0.04 * S, 0.06 * S, 0.08 * S, L.waterlineY - 0.02 * S, 0.94 * S, L.deckY + 0.24 * S) }
    ];
    const upperHullGeo = makeLoftSurface(hullPath, freeboardStations, {
        tubularSeg: 20, radialSeg: 8, closed: false, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    chassisPivot.add(markNamedPart(makeMesh('hull_upper_freeboard', upperHullGeo, matHull)));
    upperHullGeo.dispose();

    // Bulbous sonar bow dome
    const sonarDomeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.05 * S], [0.22 * S, 0.22 * S], [0.20 * S, 0.46 * S], [0.12 * S, 0.64 * S], [0, 0.68 * S]
    ], 12);
    sonarDomeGeo.rotateX(Math.PI * 0.5);
    const sonarDome = makeMesh('bow_sonar_dome', sonarDomeGeo, matKeel);
    sonarDome.position.set(0, 0.22 * S, L.halfL - 0.26 * S);
    chassisPivot.add(sonarDome);
    sonarDomeGeo.dispose();

    // Main Non-Skid Weather Deck & Bow Forecastle Coaming
    const mainDeck = makeMesh('main_weather_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.82, 0.06 * S, L.hullL * 0.72, 0.018 * S, 2, 2.5)), matDeck);
    mainDeck.position.set(0, L.deckY + 0.03 * S, -L.halfL * 0.06);
    chassisPivot.add(mainDeck);

    // Faction Blue Side Stripes along midships hull sheer
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripe = makeMesh(`hull_faction_stripe_${tag}`, makeRoundedBox(0.05 * S, 0.14 * S, L.hullL * 0.44, 0.01 * S, 1, 2.4), matFaction);
        stripe.position.set(sgn * (L.halfBeam - 0.01 * S), L.deckY - 0.14 * S, -0.04 * S);
        chassisPivot.add(stripe);

        const rubRail = makeMesh(`hull_rub_rail_${tag}`, makeRoundedBox(0.065 * S, 0.07 * S, L.hullL * 0.56, 0.014 * S, 1, 2.4), matTrim);
        rubRail.position.set(sgn * (L.halfBeam + 0.005 * S), L.deckY + 0.01 * S, -0.10 * S);
        chassisPivot.add(rubRail);
    }

    // Forecastle Breakwater, Anchor Windlass & Mooring Bollards
    const breakwaterPts = [
        [-0.56 * S, 0], [-0.46 * S, 0.14 * S], [0, 0.34 * S], [0.46 * S, 0.14 * S],
        [0.56 * S, 0], [0.42 * S, -0.06 * S], [0, 0.16 * S], [-0.42 * S, -0.06 * S]
    ];
    const breakwaterGeo = makeBeveledExtrude(breakwaterPts, 0.18 * S, 0.016 * S, { axis: 'y', bevelSegments: 2 });
    const breakwater = makeMesh('bow_breakwater', breakwaterGeo, matUpper);
    breakwater.position.set(0, L.deckY + 0.14 * S, L.halfL * 0.75);
    chassisPivot.add(breakwater);
    breakwaterGeo.dispose();

    const capstanGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.04 * S], [0.07 * S, 0.08 * S],
        [0.07 * S, 0.18 * S], [0.10 * S, 0.22 * S], [0, 0.23 * S]
    ], 10);
    const windlass = makeMesh('bow_anchor_windlass', capstanGeo, matSteel);
    windlass.position.set(0, L.deckY + 0.12 * S, L.halfL * 0.84);
    chassisPivot.add(windlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bollard = makeMesh(`bow_bollard_${tag}`, capstanGeo, matTrim);
        bollard.scale.set(0.62, 0.65, 0.62);
        bollard.position.set(sgn * 0.36 * S, L.deckY + 0.11 * S, L.halfL * 0.80);
        chassisPivot.add(bollard);
    }
    capstanGeo.dispose();

    // 2. Aft Helipad Flight Deck + 512px "H" Marking + Perimeter Lights
    const helipadDeck = makeMesh('aft_helipad_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.74, 0.07 * S, L.hullL * 0.24, 0.018 * S, 2, 2.6)), matDeck);
    helipadDeck.position.set(0, L.deckY + 0.055 * S, L.helipadZ);
    chassisPivot.add(helipadDeck);
    mountSurfaceDecal('helipad_decal_mesh', helipadDeck, decalHelipad, [1.26 * S, 1.26 * S], {
        face: '+y', shape: 'rect', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    for (const [bx, bz, bTag] of [
        [-0.72 * S, L.helipadZ - 0.68 * S, 'rl'], [0.72 * S, L.helipadZ - 0.68 * S, 'rr'],
        [-0.72 * S, L.helipadZ + 0.68 * S, 'fl'], [0.72 * S, L.helipadZ + 0.68 * S, 'fr']
    ]) {
        const beacon = makeMesh(`helipad_beacon_${bTag}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.08 * S, 0.018 * S, 1, 2.4), matGlow, false);
        beacon.position.set(bx, L.deckY + 0.11 * S, bz);
        chassisPivot.add(beacon);
    }

    // 3. Forward VLS Anti-Air Missile Bay + Openable Armored Hatches
    const vlsW = 0.96 * S;
    const vlsL = 0.92 * S;
    const vlsBay = makeMesh('vls_missile_bay', makeRecessedPanel(vlsW, 0.24 * S, vlsL, 0.075 * S, 0.16 * S, 0.014 * S, { upAxis: '+y' }), matTrim);
    vlsBay.position.set(0, L.deckY + 0.13 * S, L.vlsZ);
    chassisPivot.add(vlsBay);

    const missileGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.14 * S], [0.048 * S, 0.19 * S], [0.022 * S, 0.24 * S], [0, 0.26 * S]
    ], 10);
    for (let ix = 0; ix < 4; ix++) {
        for (let iz = 0; iz < 2; iz++) {
            const mx = (-0.27 + ix * 0.18) * S;
            const mz = L.vlsZ + (-0.16 + iz * 0.32) * S;
            const msl = makeMesh(`vls_interceptor_${ix}_${iz}`, missileGeo, matMissile);
            msl.position.set(mx, L.deckY + 0.05 * S, mz);
            chassisPivot.add(msl);
        }
    }
    missileGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hatchPivot = markNamedPart(mountPivotAtLocal(`vls_hatch_${side}_pivot`, chassisPivot, [sgn * (vlsW * 0.45), L.deckY + 0.255 * S, L.vlsZ], {
            role: 'vls_hatch', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-110, 0] : [0, 110] },
            defaultOpenRatio: openAmount
        }));
        const hatchHost = makeOffsetGroup(hatchPivot, `vls_hatch_${side}_offset`, {
            rot: [0, 0, -sgn * openAmount * 1.65]
        });
        const doorLeaf = makeMesh(`vls_door_leaf_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(vlsW * 0.44, 0.045 * S, vlsL * 0.86, 0.010 * S, 2, 2.5)), matUpper);
        doorLeaf.position.set(-sgn * (vlsW * 0.22), 0.02 * S, 0);
        const doorStripe = makeMesh(`vls_door_trim_${side}`, makeRoundedBox(vlsW * 0.36, 0.018 * S, 0.08 * S, 0.005 * S, 1, 2.4), matFaction);
        doorStripe.position.set(-sgn * (vlsW * 0.22), 0.048 * S, 0);
        hatchHost.add(doorLeaf, doorStripe);
    }

    // 4. Forward Elevated Dual AA Naval Turret (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const barbetteGeo = makeLatheProfile([
        [0, 0], [L.rTurret * 1.08, 0], [L.rTurret * 1.02, 0.14 * S], [L.rTurret * 0.94, 0.20 * S], [0, 0.20 * S]
    ], 16);
    const barbette = makeMesh('turret_barbette', barbetteGeo, matUpper);
    barbette.position.set(0, L.deckY + 0.05 * S, L.turretZ);
    chassisPivot.add(barbette);
    barbetteGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.deckY + 0.25 * S, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-145, 145] }
    }));

    const cupola = makeMesh('turret_cupola', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.34 * S, 0.82 * S, 0.055 * S, { segments: 2, smoothness: 2.4, taper: 0.78 })), matUpper);
    cupola.position.set(0, 0.17 * S, -0.04 * S);
    const turretOptic = makeMesh('turret_rangefinder', makeRoundedBox(0.22 * S, 0.11 * S, 0.18 * S, 0.02 * S, 1, 2.4), matTrim);
    turretOptic.position.set(0, 0.37 * S, -0.10 * S);
    const turretLens = makeMesh('turret_optic_lens', makeRoundedBox(0.14 * S, 0.05 * S, 0.03 * S, 0.008 * S, 1, 2.4), matGlow, false);
    turretLens.position.set(0, 0.37 * S, 0.0 * S);
    turretYawPivot.add(cupola, turretOptic, turretLens);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, 0.20 * S, 0.24 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 6] }
    }));
    const mantlet = makeMesh('turret_mantlet', makeRoundedBox(0.42 * S, 0.16 * S, 0.20 * S, 0.03 * S, 2, 2.4), matTrim);
    barrelPitchPivot.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.06 * S], {
        role: 'weapon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.22 * S, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.046 * S, 0.26 * S], [0.036 * S, 0.78 * S],
        [0.048 * S, 0.80 * S], [0.048 * S, 0.88 * S], [0.030 * S, 0.89 * S], [0, 0.89 * S]
    ], 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barrel = makeMesh(`aa_cannon_barrel_${tag}`, barrelGeo, matSteel);
        barrel.position.set(sgn * 0.11 * S, 0, 0);
        recoilPivot.add(barrel);
    }
    barrelGeo.dispose();

    // 5. Iconic Aegis Armored Superstructure + 4x Octagonal SPY-1D Phased Array Panels
    const deckhouse = makeMesh('aegis_deckhouse_main', bakeConvexEdgeHighlight(makeRoundedBox(L.superW, L.superH, L.superL, 0.07 * S, { segments: 2, smoothness: 2.5, taper: 0.86 })), matUpper);
    deckhouse.position.set(0, L.deckY + L.superH * 0.5 + 0.02 * S, L.superZ);
    chassisPivot.add(deckhouse);

    // Mount 512px "AEGIS 07" hull identification badge on both port & starboard superstructure flanks
    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`aegis_badge_${face === '+x' ? 'l' : 'r'}`, deckhouse, decalHullBadge, [1.02 * S, 0.36 * S], {
            face, shape: 'rect', surfaceOffset: 0.006 * S, offsetUV: [0, -0.14 * S], parent: chassisPivot
        });
    }

    // 4 Octagonal SPY-1D Aegis Phased-Array Radar Panels on beveled corner housings
    const octR = 0.25 * S;
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * octR, Math.sin(a) * octR]);
    }
    const spyPanelGeo = makeBeveledExtrude(octPts, 0.075 * S, 0.016 * S, { axis: 'z', bevelSegments: 2 });
    const spyFaceGeo = makeBeveledExtrude(octPts.map(([x, y]) => [x * 0.80, y * 0.80]), 0.03 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });

    const spyMounts = [
        { tag: 'fl', x: 0.56 * S, z: L.superZ + L.superL * 0.43, rotY: Math.PI * 0.22 },
        { tag: 'fr', x: -0.56 * S, z: L.superZ + L.superL * 0.43, rotY: -Math.PI * 0.22 },
        { tag: 'rl', x: 0.56 * S, z: L.superZ - L.superL * 0.43, rotY: Math.PI * 0.78 },
        { tag: 'rr', x: -0.56 * S, z: L.superZ - L.superL * 0.43, rotY: -Math.PI * 0.78 }
    ];
    for (const m of spyMounts) {
        const housing = makeGroup(`spy1d_array_${m.tag}`);
        housing.position.set(m.x, L.deckY + L.superH * 0.62, m.z);
        housing.rotation.y = m.rotY;
        const bezel = makeMesh(`spy1d_bezel_${m.tag}`, spyPanelGeo, matSteel);
        const face = makeMesh(`spy1d_face_${m.tag}`, spyFaceGeo, matRadarFace);
        face.position.z = 0.042 * S;
        const strip = makeMesh(`spy1d_status_${m.tag}`, makeRoundedBox(0.24 * S, 0.028 * S, 0.02 * S, 0.006 * S, 1, 2.4), matGlow, false);
        strip.position.set(0, -octR * 0.52, 0.062 * S);
        housing.add(bezel, face, strip);
        chassisPivot.add(housing);
    }
    spyPanelGeo.dispose();
    spyFaceGeo.dispose();

    // 6. Open-Pillar 3-Sided Glazed Bridge Wheelhouse + Bridge Wings + Interior Tactical Console
    const bridgeBaseY = L.deckY + L.superH + 0.01 * S;
    const bridgeFloor = makeMesh('bridge_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, 0.14 * S, L.bridgeL, 0.025 * S, 2, 2.5)), matUpper);
    bridgeFloor.position.set(0, bridgeBaseY + 0.07 * S, L.bridgeZ);
    const bridgeRoof = makeMesh('bridge_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 1.06, 0.12 * S, L.bridgeL * 1.08, 0.028 * S, 2, 2.5)), matUpper);
    bridgeRoof.position.set(0, bridgeBaseY + L.bridgeH - 0.04 * S, L.bridgeZ + 0.04 * S);
    const bridgeBackWall = makeMesh('bridge_back_bulkhead', makeRoundedBox(L.bridgeW * 0.96, L.bridgeH * 0.76, 0.14 * S, 0.02 * S, 2, 2.4), matUpper);
    bridgeBackWall.position.set(0, bridgeBaseY + L.bridgeH * 0.48, L.bridgeZ - L.bridgeL * 0.44);
    chassisPivot.add(bridgeFloor, bridgeRoof, bridgeBackWall);

    // Bridge corner structural mullions (open 3-sided glazing)
    const winBotY = bridgeBaseY + 0.13 * S;
    const winTopY = bridgeBaseY + L.bridgeH - 0.09 * S;
    const halfBW = L.bridgeW * 0.45;
    const fZ = L.bridgeZ + L.bridgeL * 0.46;
    const rZ = L.bridgeZ - L.bridgeL * 0.36;
    for (const [px, pz, pTag] of [
        [halfBW, fZ, 'fl'], [-halfBW, fZ, 'fr'],
        [halfBW * 0.38, fZ + 0.03 * S, 'cl'], [-halfBW * 0.38, fZ + 0.03 * S, 'cr'],
        [halfBW, rZ, 'rl'], [-halfBW, rZ, 'rr']
    ]) {
        makeStrutBetween(`bridge_pillar_${pTag}`, [px, winBotY, pz], [px, winTopY, pz + (pz > L.bridgeZ ? 0.04 * S : 0)], 0.036 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
    }

    // 3-sided glazed bridge windows (aoOccluder = false so interior stays legible)
    const winH = winTopY - winBotY;
    const winMidY = (winBotY + winTopY) * 0.5;
    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(L.bridgeW * 0.88, winH, 0.026 * S, 0.006 * S, 1, 2.2), matGlass, false);
    frontGlass.position.set(0, winMidY, fZ + 0.02 * S);
    frontGlass.rotation.x = -0.10;
    frontGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`bridge_glass_${tag}`, makeRoundedBox(0.026 * S, winH, L.bridgeL * 0.78, 0.006 * S, 1, 2.2), matGlass, false);
        sideGlass.position.set(sgn * halfBW, winMidY, L.bridgeZ + 0.04 * S);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);

        // Bridge wing platforms + maritime navigation lights (Port Red / Stbd Green)
        const wing = makeMesh(`bridge_wing_${tag}`, makeRoundedBox(0.36 * S, 0.14 * S, 0.44 * S, 0.022 * S, 2, 2.4), matUpper);
        wing.position.set(sgn * (L.bridgeW * 0.5 + 0.16 * S), bridgeBaseY + 0.16 * S, L.bridgeZ + 0.16 * S);
        const navLight = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.10 * S, 0.02 * S, 1, 2.4), sgn > 0 ? matNavPort : matNavStbd, false);
        navLight.position.set(sgn * (L.bridgeW * 0.5 + 0.33 * S), bridgeBaseY + 0.25 * S, L.bridgeZ + 0.28 * S);
        chassisPivot.add(wing, navLight);
    }

    // Bridge interior helm console + radar glow screen + captain chair
    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(0.76 * S, 0.22 * S, 0.26 * S, 0.02 * S, 2, 2.4), matTrim);
    helmConsole.position.set(0, bridgeBaseY + 0.24 * S, L.bridgeZ + 0.24 * S);
    const helmScreen = makeMesh('bridge_tactical_screen', makeRoundedBox(0.46 * S, 0.10 * S, 0.03 * S, 0.008 * S, 1, 2.4), matGlow, false);
    helmScreen.position.set(0, bridgeBaseY + 0.32 * S, L.bridgeZ + 0.18 * S);
    helmScreen.rotation.x = -0.35;
    const captainChair = makeMesh('bridge_captain_seat', makeRoundedBox(0.24 * S, 0.28 * S, 0.22 * S, 0.03 * S, 2, 2.4), matTrim);
    captainChair.position.set(0, bridgeBaseY + 0.26 * S, L.bridgeZ - 0.10 * S);
    chassisPivot.add(helmConsole, helmScreen, captainChair);

    // 7. Twin Stealth Exhaust Funnels (Mack Stacks) Aft of Bridge
    for (const [fz, fTag] of [[L.superZ - 0.42 * S, 'fwd'], [L.superZ - 0.94 * S, 'aft']]) {
        const funnel = makeMesh(`exhaust_funnel_${fTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.62 * S, 0.42 * S, 0.04 * S, { segments: 2, smoothness: 2.4, taper: 0.78 })), matUpper);
        funnel.position.set(0, bridgeBaseY + 0.28 * S, fz);
        const cap = makeMesh(`funnel_cowl_${fTag}`, makeRecessedPanel(0.56 * S, 0.10 * S, 0.30 * S, 0.05 * S, 0.065 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
        cap.position.set(0, bridgeBaseY + 0.61 * S, fz);
        chassisPivot.add(funnel, cap);
    }

    // 8. Primary Tripod Mast + Rotating Aegis Air-Search Radar Array (rotor_pivot)
    const mastZ = L.bridgeZ - 0.14 * S;
    const mastCore = makeMesh('radar_mast_pylon', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.mastH * 0.78, 0.34 * S, 0.035 * S, { segments: 2, smoothness: 2.3, taper: 0.56 })), matUpper);
    mastCore.position.set(0, L.mastBaseY + L.mastH * 0.36, mastZ);
    chassisPivot.add(mastCore);

    // Tripod structural legs + crossyard arms (rigging struts embedded >= 0.025*S)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`mast_tripod_leg_${tag}`, [sgn * 0.42 * S, L.mastBaseY - 0.02 * S, mastZ - 0.28 * S], [sgn * 0.09 * S, L.mastBaseY + L.mastH * 0.64, mastZ], 0.032 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`mast_yardarm_${tag}`, [0, L.mastBaseY + L.mastH * 0.52, mastZ], [sgn * 0.58 * S, L.mastBaseY + L.mastH * 0.58, mastZ], 0.022 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
    }
    makeStrutBetween('mast_tripod_leg_fwd', [0, L.mastBaseY - 0.02 * S, mastZ + 0.32 * S], [0, L.mastBaseY + L.mastH * 0.68, mastZ + 0.04 * S], 0.032 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });

    const radarPedestalGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.14 * S, 0.12 * S], [0.10 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    const radarPedestal = makeMesh('radar_mast_pedestal', radarPedestalGeo, matSteel);
    radarPedestal.position.set(0, L.mastBaseY + L.mastH * 0.72, mastZ);
    chassisPivot.add(radarPedestal);
    radarPedestalGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.mastBaseY + L.mastH * 0.86, mastZ], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    }));

    const radarHub = makeMesh('radar_rotor_hub', makeRoundedBox(0.24 * S, 0.20 * S, 0.24 * S, 0.03 * S, 2, 2.4), matTrim);
    const radarBarMain = makeMesh('aegis_search_radar_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 0.22 * S, 0.14 * S, 0.028 * S, 2, 2.5)), matUpper);
    radarBarMain.position.set(0, 0.06 * S, 0.05 * S);
    const radarWaveguide = makeMesh('aegis_radar_waveguide', makeRoundedBox(1.26 * S, 0.065 * S, 0.045 * S, 0.01 * S, 1, 2.4), matGlow, false);
    radarWaveguide.position.set(0, 0.06 * S, 0.115 * S);
    const radarIffBar = makeMesh('aegis_iff_crossbar', makeRoundedBox(0.76 * S, 0.06 * S, 0.06 * S, 0.012 * S, 1, 2.4), matSteel);
    radarIffBar.position.set(0, 0.22 * S, 0.02 * S);
    rotorPivot.add(radarHub, radarBarMain, radarWaveguide, radarIffBar);

    // 9. Hero Asymmetry: Port-Side Rescue RHIB Boat + Davit Crane
    const rhibX = L.superW * 0.5 + 0.16 * S;
    const rhibY = L.deckY + 0.26 * S;
    const rhibZ = L.superZ - 0.12 * S;
    const rhibHull = makeMesh('port_rhib_boat', makeRoundedBox(0.28 * S, 0.16 * S, 0.78 * S, 0.06 * S, 2, 2.6), matBoat);
    rhibHull.position.set(rhibX, rhibY, rhibZ);
    const rhibDeck = makeMesh('port_rhib_cockpit', makeRoundedBox(0.16 * S, 0.09 * S, 0.44 * S, 0.02 * S, 1, 2.4), matTrim);
    rhibDeck.position.set(rhibX, rhibY + 0.08 * S, rhibZ);
    chassisPivot.add(rhibHull, rhibDeck);
    for (const dz of [-0.26 * S, 0.26 * S]) {
        makeStrutBetween(`rhib_davit_${dz > 0 ? 'fwd' : 'aft'}`, [L.superW * 0.42, L.deckY + 0.14 * S, rhibZ + dz], [rhibX, rhibY + 0.14 * S, rhibZ + dz], 0.024 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
    }

    // 10. Optional Structural Module (`hasAftCiws`): Aft Phalanx CIWS Dome + Twin Satcom Radomes + Decoy Tubes
    if (L.hasAftCiws) {
        const domeGeo = makeLatheProfile([
            [0, 0], [L.rDome * 0.92, 0], [L.rDome, 0.08 * S], [L.rDome * 0.96, 0.22 * S],
            [L.rDome * 0.72, 0.34 * S], [0, 0.38 * S]
        ], 14);
        const ciwsBase = makeMesh('aft_ciws_pedestal', makeRoundedBox(0.46 * S, 0.24 * S, 0.46 * S, 0.03 * S, 2, 2.4), matUpper);
        ciwsBase.position.set(0, bridgeBaseY + 0.12 * S, L.superZ - L.superL * 0.44);
        const ciwsDome = makeMesh('aft_ciws_radome', domeGeo, matMissile);
        ciwsDome.position.set(0, bridgeBaseY + 0.24 * S, L.superZ - L.superL * 0.44);
        const ciwsGun = makeMesh('aft_ciws_gatling', makeRoundedBox(0.08 * S, 0.08 * S, 0.36 * S, 0.016 * S, 1, 2.4), matSteel);
        ciwsGun.position.set(0, bridgeBaseY + 0.34 * S, L.superZ - L.superL * 0.44 - 0.18 * S);
        chassisPivot.add(ciwsBase, ciwsDome, ciwsGun);

        const satGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0], [0.06 * S, 0.08 * S], [0.13 * S, 0.14 * S],
            [0.14 * S, 0.22 * S], [0.09 * S, 0.29 * S], [0, 0.31 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sat = makeMesh(`satcom_radome_${tag}`, satGeo, matMissile);
            sat.position.set(sgn * 0.46 * S, bridgeBaseY + 0.04 * S, L.superZ - 0.68 * S);
            chassisPivot.add(sat);
        }
        domeGeo.dispose();
        satGeo.dispose();

        // Starboard Chaff/Decoy Launcher Tubes (balanced against Port RHIB)
        const decoyBase = makeMesh('stbd_decoy_rack', makeRoundedBox(0.24 * S, 0.20 * S, 0.48 * S, 0.025 * S, 2, 2.4), matTrim);
        decoyBase.position.set(-(L.superW * 0.5 + 0.12 * S), L.deckY + 0.16 * S, L.superZ - 0.12 * S);
        chassisPivot.add(decoyBase);
    }

    // 11. Twin Stern Marine Propellers (propeller_l/r_pivot) & Articulating Rudder (rudder_pivot)
    const propHubGeo = makeLatheProfile([
        [0, -0.08 * S], [0.065 * S, -0.05 * S], [0.075 * S, 0.04 * S], [0.04 * S, 0.10 * S], [0, 0.12 * S]
    ], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.09 * S, L.rProp * 0.92, 0.022 * S, 0.010 * S, 1, 2.4);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const px = sgn * L.propX;
        makeStrutBetween(`prop_shaft_${side}`, [px * 0.85, L.propY + 0.14 * S, L.propZ + 0.72 * S], [px, L.propY, L.propZ], 0.036 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`prop_strut_${side}`, [px * 0.72, L.waterlineY + 0.02 * S, L.propZ + 0.08 * S], [px, L.propY, L.propZ + 0.06 * S], 0.026 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${side}_pivot`, chassisPivot, [px, L.propY, L.propZ], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 90, spinAxis: 'z' }
        }));
        const hub = makeMesh(`prop_hub_${side}`, propHubGeo, matBrass);
        propPivot.add(hub);
        for (let b = 0; b < 4; b++) {
            const ang = (b / 4) * Math.PI * 2;
            const blade = makeMesh(`prop_blade_${side}_${b}`, bladeGeo, matBrass);
            blade.position.set(Math.cos(ang) * L.rProp * 0.52, Math.sin(ang) * L.rProp * 0.52, 0);
            blade.rotation.z = ang - Math.PI * 0.5;
            blade.rotation.y = 0.34 * sgn;
            propPivot.add(blade);
        }
    }
    propHubGeo.dispose();
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.propY + 0.14 * S, -L.halfL * 0.90], {
        role: 'naval_rudder', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('stern_rudder_blade', makeRoundedBox(0.06 * S, 0.36 * S, 0.28 * S, 0.014 * S, 2, 2.4), matKeel);
    rudderBlade.position.set(0, -0.14 * S, -0.08 * S);
    rudderPivot.add(rudderBlade);

    // 12. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, bridgeBaseY + 0.24 * S, L.bridgeZ - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.90 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', chassisPivot, [L.propX, L.propY, L.propZ - 0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-L.propX, L.propY, L.propZ - 0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('top_stack', chassisPivot, [0, L.deckY + 0.10 * S, L.helipadZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_ship_hull', type: 'box', parentNode: chassisPivot,
        center: [0, L.hullH * 0.52, 0], halfExtents: [L.halfBeam * 0.96, L.hullH * 0.52, L.halfL * 0.96],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_ship_superstructure', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY + (L.superH + L.bridgeH) * 0.5, L.superZ + 0.12 * S],
        halfExtents: [L.superW * 0.54, (L.superH + L.bridgeH) * 0.5, L.superL * 0.52],
        layer: 'vehicle'
    });
    addAutoCollider(rotorPivot, { name: 'col_radar_array', type: 'box', parentNode: rotorPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}