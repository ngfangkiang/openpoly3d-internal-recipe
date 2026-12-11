// Asset: pilot_harbor_boat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (single-root chassis_pivot)
// Maritime pilot launch with deep-V lofted hull, glazed 3-sided wheelhouse, twin props, rudder & spinning radar

export const meta = {
    id: 'pilot_harbor_boat',
    name: 'Pilot Harbor Boat',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'watercraft_pilot', 'openable_doors'],
    sceneTags: ['boat', 'harbor', 'pilot', 'maritime', 'port', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pilot_orange', options: ['pilot_orange', 'coast_white', 'harbor_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasRadarArch: { type: 'boolean', group: 'structure', default: true },
        hasBowBumper: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'International Pilot',
            values: { colorway: 'pilot_orange', accentColor: '', hullLength: 5.4, hasRadarArch: true, hasBowBumper: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Harbor Launch',
            values: { colorway: 'coast_white', accentColor: '', hullLength: 4.8, hasRadarArch: false, hasBowBumper: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Offshore Pilot',
            values: { colorway: 'pilot_orange', accentColor: '', hullLength: 6.2, hasRadarArch: true, hasBowBumper: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Harbor Patrol',
            values: { colorway: 'harbor_navy', accentColor: '#FF9E2C', hullLength: 5.6, hasRadarArch: true, hasBowBumper: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Coast Rescue Open-Bow',
            values: { colorway: 'coast_white', accentColor: '#00E5FF', hullLength: 5.2, hasRadarArch: true, hasBowBumper: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['harbor_gantry_crane', 'port_navigation_buoy', 'tugboat_harbor_assist', 'dockside_container_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pilot_orange', 'coast_white', 'harbor_navy'], 'pilot_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.2, 5.4);
    const hasRadarArch = options.hasRadarArch !== undefined ? Boolean(options.hasRadarArch) : true;
    const hasBowBumper = options.hasBowBumper !== undefined ? Boolean(options.hasBowBumper) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasRadarArch, hasBowBumper, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pilot_orange: {
            hull: '#1E3554', lowerHull: '#9E3232', cabin: '#F06424', roof: '#F5F7FA',
            deck: '#586472', trim: '#252B33', brass: '#D4A24C', beacon: '#FF9E2C', stripe: '#F5F7FA'
        },
        coast_white: {
            hull: '#EEF4FA', lowerHull: '#B8333C', cabin: '#F4F7FB', roof: '#E04832',
            deck: '#62707E', trim: '#232933', brass: '#CFA04E', beacon: '#00E5FF', stripe: '#E04832'
        },
        harbor_navy: {
            hull: '#243447', lowerHull: '#6E2B2B', cabin: '#E8B339', roof: '#EEF3F7',
            deck: '#4D5866', trim: '#1E232B', brass: '#D6A852', beacon: '#FF9E2C', stripe: '#E8B339'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pilot_orange;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const beam = 2.16 * S;
    const halfB = beam * 0.5;

    const L = strictLayout({
        S, length: len, halfL, beam, halfB,
        keelY: 0.18 * S,
        chineY: 0.48 * S,
        deckY: 1.02 * S,
        cabinFrontZ: 0.92 * S,
        cabinRearZ: -1.12 * S,
        cabinW: 1.46 * S,
        cabinHalfW: 0.73 * S,
        cabinBaseH: 0.56 * S,
        cabinSillY: 1.54 * S,
        roofY: 2.30 * S,
        roofW: 1.38 * S,
        roofLen: 2.16 * S,
        rProp: 0.19 * S,
        rBollard: 0.048 * S,
        rFender: 0.088 * S,
        rMast: 0.036 * S,
        rBuoy: 0.22 * S,
        propZ: -halfL + 0.36 * S,
        propX: 0.36 * S,
        propY: 0.25 * S,
        rudderZ: -halfL + 0.06 * S,
        archBaseZ: -0.92 * S,
        archTopY: 3.16 * S,
        hasRadarArch,
        hasBowBumper
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.30, metalness: 0.10, hdrClearcoat: 0.65,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matAntiFoul = makeMat('mat_boat_antifoul', 'secondary_trim', {
        color: pal.lowerHull, roughness: 0.52, metalness: 0.04, weathering: 'subtle'
    });
    const matCabin = makeMat('mat_boat_cabin', 'primary_surface', {
        color: pal.cabin, roughness: 0.28, metalness: 0.08, hdrClearcoat: 0.72
    });
    const matRoof = makeMat('mat_boat_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.34, metalness: 0.06
    });
    const matDeck = makeMat('mat_boat_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_boat_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_boat_steel', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_boat_iron', 'metal_hardware', {
        color: '#3A424D', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBronze = makeMat('mat_boat_bronze', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matRope = makeMat('mat_boat_rope', 'cloth_accent', {
        color: '#D8C29A', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matLifebuoy = makeMat('mat_boat_lifebuoy', 'cloth_accent', {
        color: '#FF5A1F', roughness: 0.42, metalness: 0.02
    });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_boat_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_boat_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_boat_nav_stbd', 'emissive_core', {
        color: '#22E568', roughness: 0.14, metalness: 0.04,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.28,
        nightEmissive: '#22E568', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matSearchLens = makeMat('mat_boat_searchlight', 'emissive_core', {
        color: '#FFF4D2', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF4D2', emissiveIntensity: nightMode ? 1.80 : 0.22,
        dayEmissive: '#FFF4D2', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFF4D2', nightEmissiveIntensity: 1.80, nightUseAccent: false
    });

    const decalPilotSide = makeCanvasDecal('decal_pilot_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#19222D';
        ctx.fillRect(14, 24, w - 28, h - 48);
        ctx.strokeStyle = '#F5F7FA';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 30, w - 40, h - 60);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 94px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PILOT', w * 0.42, h * 0.52, w * 0.62);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 58px monospace';
        ctx.fillText('P-07', w * 0.82, h * 0.52, w * 0.26);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.04 });

    const decalCompass = makeCanvasDecal('decal_maritime_emblem', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: '#1E3554', primaryColor: '#EEF5FB', accentColor: '#D4A24C', transparentBg: false
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.12 });

    const decalHelmMfd = makeCanvasDecal('decal_helm_radar_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#091924';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1D5B73';
        ctx.lineWidth = 3;
        for (const r of [34, 68, 100]) {
            ctx.beginPath();
            ctx.arc(w * 0.30, h * 0.52, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.52);
        ctx.lineTo(w * 0.30 + 78, h * 0.52 - 54);
        ctx.stroke();
        ctx.fillStyle = '#22E568';
        ctx.beginPath();
        ctx.arc(w * 0.30 + 42, h * 0.52 - 28, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('HDG 042 DEG', w * 0.56, h * 0.30, w * 0.40);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('SPD 18.4 KN', w * 0.56, h * 0.54, w * 0.40);
        ctx.fillStyle = '#22E568';
        ctx.fillText('DEP 14.2 M', w * 0.56, h * 0.78, w * 0.40);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.06,
        dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.20
    });

    const decalSternName = makeCanvasDecal('decal_stern_name', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HARBOR PILOT 07', w * 0.5, h * 0.5, w * 0.90);
    }, { width: 512, height: 96, roughness: 0.38, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pilot_orange;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_antifoul) matByName.mat_boat_antifoul.color.set(p.lowerHull);
        if (matByName.mat_boat_cabin) matByName.mat_boat_cabin.color.set(p.cabin);
        if (matByName.mat_boat_roof) matByName.mat_boat_roof.color.set(p.roof);
        if (matByName.mat_boat_deck) matByName.mat_boat_deck.color.set(p.deck);
        if (matByName.mat_boat_bronze) matByName.mat_boat_bronze.color.set(p.brass);
        if (matByName.mat_boat_beacon) {
            matByName.mat_boat_beacon.color.set(bx);
            setDayEmissive(matByName.mat_boat_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_boat_beacon, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    function makeHullSection(halfW, chineW, keelY, chineY, deckY, sheerLift) {
        const topY = deckY + sheerLift;
        return [
            [0, keelY],
            [chineW * 0.54, keelY + (chineY - keelY) * 0.44],
            [chineW, chineY],
            [halfW * 0.98, chineY + (topY - chineY) * 0.56],
            [halfW, topY],
            [0, topY + 0.035 * S],
            [-halfW, topY],
            [-halfW * 0.98, chineY + (topY - chineY) * 0.56],
            [-chineW, chineY],
            [-chineW * 0.54, keelY + (chineY - keelY) * 0.44]
        ];
    }

    const hullPath = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.52],
        [0, 0, L.halfL * 0.08],
        [0, 0, L.halfL * 0.58],
        [0, 0, L.halfL * 0.88],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: makeHullSection(L.halfB * 0.86, L.halfB * 0.76, L.keelY + 0.12 * S, L.chineY + 0.05 * S, L.deckY, 0.0) },
        { t: 0.24, profile: makeHullSection(L.halfB * 0.96, L.halfB * 0.85, L.keelY + 0.03 * S, L.chineY + 0.01 * S, L.deckY, 0.02 * S) },
        { t: 0.54, profile: makeHullSection(L.halfB * 1.00, L.halfB * 0.88, L.keelY, L.chineY, L.deckY, 0.06 * S) },
        { t: 0.79, profile: makeHullSection(L.halfB * 0.72, L.halfB * 0.54, L.keelY + 0.10 * S, L.chineY + 0.14 * S, L.deckY, 0.17 * S) },
        { t: 0.94, profile: makeHullSection(L.halfB * 0.26, L.halfB * 0.15, L.keelY + 0.30 * S, L.chineY + 0.34 * S, L.deckY, 0.27 * S) },
        { t: 1.00, profile: makeHullSection(0.032 * S, 0.018 * S, L.chineY + 0.40 * S, L.chineY + 0.46 * S, L.deckY, 0.32 * S) }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMesh = markNamedPart(makeMesh('boat_main_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const lowerStations = [
        { t: 0.00, profile: makeHullSection(L.halfB * 0.77, L.halfB * 0.73, L.keelY + 0.11 * S, L.chineY + 0.04 * S, L.chineY + 0.12 * S, 0.0) },
        { t: 0.24, profile: makeHullSection(L.halfB * 0.86, L.halfB * 0.82, L.keelY + 0.02 * S, L.chineY, L.chineY + 0.11 * S, 0.01 * S) },
        { t: 0.54, profile: makeHullSection(L.halfB * 0.89, L.halfB * 0.85, L.keelY - 0.01 * S, L.chineY - 0.01 * S, L.chineY + 0.11 * S, 0.02 * S) },
        { t: 0.79, profile: makeHullSection(L.halfB * 0.56, L.halfB * 0.51, L.keelY + 0.09 * S, L.chineY + 0.13 * S, L.chineY + 0.22 * S, 0.04 * S) },
        { t: 0.94, profile: makeHullSection(L.halfB * 0.16, L.halfB * 0.13, L.keelY + 0.29 * S, L.chineY + 0.33 * S, L.chineY + 0.39 * S, 0.05 * S) },
        { t: 1.00, profile: makeHullSection(0.024 * S, 0.015 * S, L.chineY + 0.39 * S, L.chineY + 0.44 * S, L.chineY + 0.48 * S, 0.06 * S) }
    ];
    const lowerHullGeo = makeLoftSurface(hullPath, lowerStations, {
        tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    chassisPivot.add(makeMesh('boat_antifoul_hull', lowerHullGeo, matAntiFoul));
    lowerHullGeo.dispose();

    const keelSkeg = makeMesh('boat_keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.24 * S, L.length * 0.58, 0.018 * S, 2, 2.4)), matAntiFoul);
    keelSkeg.position.set(0, L.keelY + 0.02 * S, -0.35 * S);
    chassisPivot.add(keelSkeg);

    const aftDeck = makeMesh('aft_work_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.78, 0.08 * S, L.halfL - 0.95 * S, 0.016 * S, 2, 2.5)), matDeck);
    aftDeck.position.set(0, L.deckY + 0.03 * S, -L.halfL + (L.halfL - 0.95 * S) * 0.5 + 0.08 * S);
    const foreDeck = makeMesh('fore_non_skid_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.62, 0.07 * S, L.halfL - 1.15 * S, 0.016 * S, 2, 2.5, 0.62)), matDeck);
    foreDeck.position.set(0, L.deckY + 0.14 * S, L.cabinFrontZ + (L.halfL - 1.15 * S) * 0.5 - 0.06 * S);
    foreDeck.rotation.x = -0.10;
    const sternPlatform = makeMesh('stern_boarding_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.74, 0.085 * S, 0.34 * S, 0.018 * S, 2, 2.5)), matDeck);
    sternPlatform.position.set(0, L.chineY + 0.22 * S, -L.halfL - 0.13 * S);
    const sternBracketL = makeStrutBetween('stern_plat_strut_l', [0.56 * S, L.chineY + 0.08 * S, -L.halfL + 0.06 * S], [0.56 * S, L.chineY + 0.20 * S, -L.halfL - 0.22 * S], 0.024 * S, matSteel, { parent: chassisPivot });
    const sternBracketR = makeStrutBetween('stern_plat_strut_r', [-0.56 * S, L.chineY + 0.08 * S, -L.halfL + 0.06 * S], [-0.56 * S, L.chineY + 0.20 * S, -L.halfL - 0.22 * S], 0.024 * S, matSteel, { parent: chassisPivot });
    chassisPivot.add(aftDeck, foreDeck, sternPlatform, sternBracketL, sternBracketR);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * L.halfB * 0.87, L.deckY + 0.01 * S, -L.halfL + 0.02 * S],
            [sgn * L.halfB * 0.97, L.deckY + 0.03 * S, -L.halfL * 0.50],
            [sgn * L.halfB * 1.01, L.deckY + 0.07 * S, L.halfL * 0.08],
            [sgn * L.halfB * 0.74, L.deckY + 0.18 * S, L.halfL * 0.58],
            [sgn * L.halfB * 0.28, L.deckY + 0.28 * S, L.halfL * 0.88],
            [sgn * 0.04 * S, L.deckY + 0.33 * S, L.halfL + 0.01 * S]
        ];
        const rubGeo = makeTaperedTube(railPts, L.rFender, 18, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`hull_rub_rail_${tag}`, rubGeo, matRubber));
        rubGeo.dispose();

        const sideWalk = makeMesh(`side_walkway_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.055 * S, 2.30 * S, 0.012 * S, 2, 2.5)), matDeck);
        sideWalk.position.set(sgn * (L.cabinHalfW + 0.13 * S), L.deckY + 0.04 * S, -0.08 * S);
        chassisPivot.add(sideWalk);
    }

    const transomPlate = makeMesh('transom_nameplate_host', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.68, 0.22 * S, 0.05 * S, 0.01 * S, 2, 2.5)), matHull);
    transomPlate.position.set(0, L.deckY - 0.14 * S, -L.halfL + 0.015 * S);
    chassisPivot.add(transomPlate);
    mountSurfaceDecal('decal_stern_plate', transomPlate, decalSternName, [L.beam * 0.58, 0.14 * S], { face: '-z', surfaceOffset: 0.0045 });

    const cabinBase = markNamedPart(makeMesh('wheelhouse_base', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.cabinBaseH, L.cabinFrontZ - L.cabinRearZ, 0.045 * S, 2, 2.4)), matCabin));
    cabinBase.position.set(0, L.deckY + L.cabinBaseH * 0.5 - 0.03 * S, (L.cabinFrontZ + L.cabinRearZ) * 0.5);
    chassisPivot.add(cabinBase);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        mountSurfaceDecal(`decal_pilot_${tag}`, cabinBase, decalPilotSide, [1.26 * S, 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, offsetUV: [0, 0.02 * S]
        });
    }

    const aftBulkhead = makeMesh('cabin_aft_bulkhead', makeRecessedPanel(L.cabinW * 0.94, L.roofY - L.cabinSillY + 0.06 * S, 0.18 * S, 0.16 * S, 0.14 * S, 0.014 * S, { upAxis: '-z' }), matCabin);
    aftBulkhead.position.set(0, (L.cabinSillY + L.roofY) * 0.5, L.cabinRearZ + 0.09 * S);
    aftBulkhead.userData.aoOccluder = false;
    chassisPivot.add(aftBulkhead);

    const doorW = 0.58 * S;
    const doorH = 1.08 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_aft_pivot', chassisPivot, [doorW * 0.5, L.deckY + 0.12 * S + doorH * 0.5, L.cabinRearZ - 0.01 * S], {
        role: 'cabin_door', axes: ['y'], limitsDeg: { y: [0, 110] }
    }));
    const doorHost = makeOffsetGroup(doorPivot, 'door_aft_offset', { rot: [0, 0.14, 0] });
    const doorLeaf = makeMesh('cabin_aft_door_leaf', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.048 * S, 0.014 * S, 2, 2.5)), matRoof);
    doorLeaf.position.set(-doorW * 0.5, 0, 0);
    const doorPortholeRim = makeMesh('door_porthole_rim', new THREE.TorusGeometry(0.13 * S, 0.018 * S, 8, 16), matSteel);
    doorPortholeRim.position.set(-doorW * 0.5, 0.22 * S, -0.026 * S);
    const doorPortholeGlass = makeMesh('door_porthole_glass', new THREE.CylinderGeometry(0.12 * S, 0.12 * S, 0.02 * S, 14), matGlass, false);
    doorPortholeGlass.rotation.x = Math.PI * 0.5;
    doorPortholeGlass.position.set(-doorW * 0.5, 0.22 * S, -0.018 * S);
    const doorHandle = makeMesh('door_dog_handle', makeRoundedBox(0.10 * S, 0.026 * S, 0.045 * S, 0.008 * S, 1, 2.5), matSteel);
    doorHandle.position.set(-doorW + 0.09 * S, -0.04 * S, -0.036 * S);
    doorHost.add(doorLeaf, doorPortholeRim, doorPortholeGlass, doorHandle);

    const browFrontZ = L.cabinFrontZ + 0.14 * S;
    const pillarSpecs = [
        ['pillar_fl', [L.cabinHalfW - 0.06 * S, L.cabinSillY - 0.04 * S, L.cabinFrontZ - 0.06 * S], [L.roofW * 0.5 - 0.06 * S, L.roofY + 0.02 * S, browFrontZ - 0.08 * S]],
        ['pillar_fr', [-(L.cabinHalfW - 0.06 * S), L.cabinSillY - 0.04 * S, L.cabinFrontZ - 0.06 * S], [-(L.roofW * 0.5 - 0.06 * S), L.roofY + 0.02 * S, browFrontZ - 0.08 * S]],
        ['pillar_fc', [0, L.cabinSillY - 0.04 * S, L.cabinFrontZ - 0.04 * S], [0, L.roofY + 0.02 * S, browFrontZ - 0.06 * S]],
        ['pillar_ml', [L.cabinHalfW - 0.06 * S, L.cabinSillY - 0.04 * S, -0.10 * S], [L.roofW * 0.5 - 0.06 * S, L.roofY + 0.02 * S, -0.10 * S]],
        ['pillar_mr', [-(L.cabinHalfW - 0.06 * S), L.cabinSillY - 0.04 * S, -0.10 * S], [-(L.roofW * 0.5 - 0.06 * S), L.roofY + 0.02 * S, -0.10 * S]],
        ['pillar_rl', [L.cabinHalfW - 0.06 * S, L.cabinSillY - 0.04 * S, L.cabinRearZ + 0.08 * S], [L.roofW * 0.5 - 0.06 * S, L.roofY + 0.02 * S, L.cabinRearZ + 0.08 * S]],
        ['pillar_rr', [-(L.cabinHalfW - 0.06 * S), L.cabinSillY - 0.04 * S, L.cabinRearZ + 0.08 * S], [-(L.roofW * 0.5 - 0.06 * S), L.roofY + 0.02 * S, L.cabinRearZ + 0.08 * S]]
    ];
    for (const [pName, pA, pB] of pillarSpecs) {
        makeStrutBetween(pName, pA, pB, 0.036 * S, matRubber, { embed: 0.02 * S, parent: chassisPivot });
    }

    const wsH = Math.hypot(L.roofY - L.cabinSillY, browFrontZ - L.cabinFrontZ);
    const wsTilt = -Math.atan2(browFrontZ - L.cabinFrontZ, L.roofY - L.cabinSillY);
    const frontGlass = makeMesh('wheelhouse_windshield', makeRoundedBox(L.cabinW - 0.14 * S, wsH, 0.024 * S, 0.006 * S, 1, 2.5), matGlass, false);
    frontGlass.position.set(0, (L.cabinSillY + L.roofY) * 0.5, (L.cabinFrontZ + browFrontZ) * 0.5 - 0.06 * S);
    frontGlass.rotation.x = wsTilt;
    frontGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`wheelhouse_glass_${tag}`, makeRoundedBox(0.024 * S, L.roofY - L.cabinSillY, L.cabinFrontZ - L.cabinRearZ - 0.18 * S, 0.006 * S, 1, 2.5), matGlass, false);
        sideGlass.position.set(sgn * (L.cabinHalfW - 0.055 * S), (L.cabinSillY + L.roofY) * 0.5, (L.cabinFrontZ + L.cabinRearZ) * 0.5);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);
    }

    const cabinRoof = markNamedPart(makeMesh('wheelhouse_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.12 * S, L.roofLen + 0.24 * S, 0.036 * S, 2, 2.4)), matRoof));
    cabinRoof.position.set(0, L.roofY + 0.05 * S, (L.cabinFrontZ + L.cabinRearZ) * 0.5 + 0.08 * S);
    const roofHatch = makeMesh('roof_escape_hatch', makeRecessedPanel(0.54 * S, 0.07 * S, 0.50 * S, 0.05 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }), matSteel);
    roofHatch.position.set(0, L.roofY + 0.125 * S, 0.34 * S);
    chassisPivot.add(cabinRoof, roofHatch);

    mountSurfaceDecal('decal_roof_emblem', cabinRoof, decalCompass, [0.46 * S, 0.46 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.44 * S]
    });

    const helmDash = makeMesh('helm_console_dash', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW - 0.22 * S, 0.34 * S, 0.42 * S, 0.024 * S, 2, 2.5)), matRubber);
    helmDash.position.set(0, L.cabinSillY - 0.12 * S, L.cabinFrontZ - 0.28 * S);
    const helmMfdHost = makeMesh('helm_mfd_bezel', makeRecessedPanel(0.46 * S, 0.24 * S, 0.06 * S, 0.022 * S, 0.024 * S, 0.006 * S, { upAxis: '-z' }), matDarkIron);
    helmMfdHost.position.set(-0.22 * S, L.cabinSillY + 0.05 * S, L.cabinFrontZ - 0.32 * S);
    helmMfdHost.rotation.x = 0.28;
    chassisPivot.add(helmDash, helmMfdHost);
    mountSurfaceDecal('decal_helm_screen', helmMfdHost, decalHelmMfd, [0.40 * S, 0.19 * S], { face: '-z', insideRecess: true, recessDepth: 0.020 * S });

    const helmWheel = makeMesh('helm_steering_wheel', new THREE.TorusGeometry(0.14 * S, 0.018 * S, 8, 16), matSteel);
    helmWheel.position.set(-0.24 * S, L.cabinSillY - 0.02 * S, L.cabinFrontZ - 0.50 * S);
    helmWheel.rotation.x = -0.35;
    const helmHub = makeStrutBetween('helm_column', [-0.24 * S, L.cabinSillY - 0.08 * S, L.cabinFrontZ - 0.34 * S], [-0.24 * S, L.cabinSillY - 0.02 * S, L.cabinFrontZ - 0.50 * S], 0.026 * S, matDarkIron, { parent: chassisPivot });
    const throttleLever = makeStrutBetween('helm_throttle_lever', [-0.02 * S, L.cabinSillY - 0.04 * S, L.cabinFrontZ - 0.36 * S], [-0.02 * S, L.cabinSillY + 0.10 * S, L.cabinFrontZ - 0.30 * S], 0.014 * S, matSteel, { parent: chassisPivot });
    const throttleKnob = makeMesh('helm_throttle_knob', makeRoundedBox(0.06 * S, 0.032 * S, 0.032 * S, 0.010 * S, 1, 2.4), matLifebuoy);
    throttleKnob.position.set(-0.02 * S, L.cabinSillY + 0.11 * S, L.cabinFrontZ - 0.30 * S);
    chassisPivot.add(helmWheel, helmHub, throttleLever, throttleKnob);

    for (const [tag, seatX] of [['pilot', -0.24 * S], ['nav', 0.28 * S]]) {
        const seatPed = makeMesh(`seat_pedestal_${tag}`, new THREE.CylinderGeometry(0.055 * S, 0.085 * S, 0.32 * S, 10), matDarkIron);
        seatPed.position.set(seatX, L.deckY + 0.18 * S, -0.08 * S);
        const seatBase = makeMesh(`seat_cushion_${tag}`, makeRoundedBox(0.40 * S, 0.10 * S, 0.42 * S, 0.024 * S, 2, 2.4), matRubber);
        seatBase.position.set(seatX, L.deckY + 0.36 * S, -0.08 * S);
        const seatBack = makeMesh(`seat_backrest_${tag}`, makeRoundedBox(0.38 * S, 0.52 * S, 0.10 * S, 0.024 * S, 2, 2.4), matRubber);
        seatBack.position.set(seatX, L.deckY + 0.62 * S, -0.26 * S);
        seatBack.rotation.x = -0.10;
        chassisPivot.add(seatPed, seatBase, seatBack);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'port' : 'stbd';
        const navBox = makeMesh(`nav_light_box_${tag}`, makeRoundedBox(0.10 * S, 0.10 * S, 0.14 * S, 0.014 * S, 2, 2.5), matRubber);
        navBox.position.set(sgn * (L.roofW * 0.5 + 0.04 * S), L.roofY + 0.06 * S, 0.62 * S);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.05 * S, 0.065 * S, 0.085 * S, 0.010 * S, 1, 2.5), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (L.roofW * 0.5 + 0.085 * S), L.roofY + 0.06 * S, 0.64 * S);
        chassisPivot.add(navBox, navLens);

        makeStrutBetween(`roof_grab_rail_${tag}`, [sgn * (L.roofW * 0.44), L.roofY + 0.16 * S, 0.72 * S], [sgn * (L.roofW * 0.44), L.roofY + 0.16 * S, -0.78 * S], 0.016 * S, matSteel, { parent: chassisPivot });
        for (const rz of [0.68 * S, -0.04 * S, -0.74 * S]) {
            makeStrutBetween(`roof_rail_post_${tag}_${rz > 0 ? 'f' : rz < -0.4 ? 'r' : 'm'}`, [sgn * (L.roofW * 0.44), L.roofY + 0.08 * S, rz], [sgn * (L.roofW * 0.44), L.roofY + 0.16 * S, rz], 0.014 * S, matSteel, { parent: chassisPivot });
        }
    }

    const searchPivot = markNamedPart(mountPivotAtLocal('searchlight_pivot', chassisPivot, [-0.42 * S, L.roofY + 0.14 * S, browFrontZ - 0.16 * S], {
        role: 'searchlight_pan', axes: ['y'], limitsDeg: { y: [-75, 75] }
    }));
    const searchPed = makeMesh('searchlight_pedestal', new THREE.CylinderGeometry(0.036 * S, 0.052 * S, 0.12 * S, 10), matSteel);
    searchPed.position.set(0, 0.04 * S, 0);
    const searchHousing = makeMesh('searchlight_housing', makeRoundedBox(0.16 * S, 0.15 * S, 0.20 * S, 0.042 * S, 2, 2.4), matRoof);
    searchHousing.position.set(0, 0.13 * S, 0.02 * S);
    const searchLens = makeMesh('searchlight_lens', new THREE.CylinderGeometry(0.062 * S, 0.062 * S, 0.024 * S, 14), matSearchLens, false);
    searchLens.rotation.x = Math.PI * 0.5;
    searchLens.position.set(0, 0.13 * S, 0.12 * S);
    searchPivot.add(searchPed, searchHousing, searchLens);

    const lifebuoy = makeMesh('stbd_solas_lifebuoy', new THREE.TorusGeometry(L.rBuoy, 0.055 * S, 10, 20), matLifebuoy);
    lifebuoy.rotation.y = Math.PI * 0.5;
    lifebuoy.position.set(-(L.cabinHalfW + 0.058 * S), L.deckY + 0.34 * S, -0.78 * S);
    const liferaft = makeMesh('port_liferaft_canister', makeRoundedBox(0.24 * S, 0.20 * S, 0.56 * S, 0.065 * S, 2, 2.3), matRoof);
    liferaft.position.set(L.cabinHalfW + 0.09 * S, L.deckY + 0.16 * S, -0.74 * S);
    const hornGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.01 * S], [0.030 * S, 0.14 * S], [0.056 * S, 0.22 * S], [0, 0.22 * S]], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    const airHorn = makeMesh('roof_marine_horn', hornGeo, matSteel);
    airHorn.position.set(0.38 * S, L.roofY + 0.16 * S, browFrontZ - 0.28 * S);
    const hornPost = makeStrutBetween('roof_horn_post', [0.38 * S, L.roofY + 0.08 * S, browFrontZ - 0.20 * S], [0.38 * S, L.roofY + 0.16 * S, browFrontZ - 0.20 * S], 0.014 * S, matSteel, { parent: chassisPivot });
    chassisPivot.add(lifebuoy, liferaft, airHorn, hornPost);
    hornGeo.dispose();

    if (hasRadarArch) {
        const archHalfW = L.roofW * 0.46;
        const archTopZ = L.archBaseZ - 0.22 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`radar_arch_leg_${tag}`, [sgn * archHalfW, L.roofY + 0.04 * S, L.archBaseZ], [sgn * (archHalfW * 0.68), L.archTopY, archTopZ], L.rMast * 1.35, matRoof, { embed: 0.025 * S, parent: chassisPivot });
        }
        const archBeam = makeMesh('radar_arch_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(archHalfW * 1.44, 0.10 * S, 0.24 * S, 0.026 * S, 2, 2.5)), matRoof);
        archBeam.position.set(0, L.archTopY, archTopZ);
        const radarPed = makeMesh('radar_pedestal', makeRoundedBox(0.24 * S, 0.16 * S, 0.22 * S, 0.032 * S, 2, 2.4), matRoof);
        radarPed.position.set(0, L.archTopY + 0.11 * S, archTopZ);
        chassisPivot.add(archBeam, radarPed);

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.archTopY + 0.22 * S, archTopZ], {
            role: 'radar_scanner', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        }));
        const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.085 * S, 0.11 * S, 0.024 * S, 2, 2.4)), matRoof);
        const radarTipL = makeMesh('radar_tip_l', makeRoundedBox(0.08 * S, 0.088 * S, 0.114 * S, 0.016 * S, 1, 2.4), matCabin);
        radarTipL.position.set(0.42 * S, 0, 0);
        const radarTipR = makeMesh('radar_tip_r', makeRoundedBox(0.08 * S, 0.088 * S, 0.114 * S, 0.016 * S, 1, 2.4), matCabin);
        radarTipR.position.set(-0.42 * S, 0, 0);
        radarPivot.add(radarBar, radarTipL, radarTipR);

        const mastPost = makeStrutBetween('masthead_pole', [0, L.archTopY + 0.04 * S, archTopZ - 0.10 * S], [0, L.archTopY + 0.56 * S, archTopZ - 0.16 * S], 0.018 * S, matSteel, { parent: chassisPivot });
        const strobeBeacon = makeMesh('masthead_amber_strobe', new THREE.CylinderGeometry(0.048 * S, 0.056 * S, 0.11 * S, 12), matBeacon, false);
        strobeBeacon.position.set(0, L.archTopY + 0.60 * S, archTopZ - 0.16 * S);
        const vhfWhip = makeStrutBetween('vhf_whip_antenna', [archHalfW * 0.58, L.archTopY + 0.02 * S, archTopZ], [archHalfW * 0.64, L.archTopY + 0.88 * S, archTopZ - 0.14 * S], [0.012 * S, 0.005 * S], matSteel, { parent: chassisPivot });
        const sternLight = makeMesh('stern_mast_light', makeRoundedBox(0.08 * S, 0.07 * S, 0.06 * S, 0.014 * S, 1, 2.5), matSearchLens, false);
        sternLight.position.set(0, L.archTopY + 0.02 * S, archTopZ - 0.14 * S);
        chassisPivot.add(mastPost, strobeBeacon, vhfWhip, sternLight);
    }

    if (hasBowBumper) {
        const pushKnee = makeMesh('bow_rubber_push_knee', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.64 * S, 0.24 * S, 0.055 * S, 2, 2.3)), matRubber);
        pushKnee.position.set(0, L.deckY + 0.06 * S, L.halfL + 0.03 * S);
        pushKnee.rotation.x = 0.26;
        chassisPivot.add(pushKnee);

        const railBowZ = L.halfL - 0.18 * S;
        const railMidZ = L.cabinFrontZ + 0.18 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const topBow = [sgn * 0.26 * S, L.deckY + 0.72 * S, railBowZ];
            const topMid = [sgn * 0.64 * S, L.deckY + 0.64 * S, railMidZ];
            makeStrutBetween(`bow_handrail_top_${tag}`, topMid, topBow, 0.018 * S, matSteel, { parent: chassisPivot });
            makeStrutBetween(`bow_stanchion_f_${tag}`, [sgn * 0.24 * S, L.deckY + 0.24 * S, railBowZ], topBow, 0.015 * S, matSteel, { parent: chassisPivot });
            makeStrutBetween(`bow_stanchion_m_${tag}`, [sgn * 0.62 * S, L.deckY + 0.14 * S, railMidZ], topMid, 0.015 * S, matSteel, { parent: chassisPivot });
        }
        makeStrutBetween('bow_handrail_cross', [-0.26 * S, L.deckY + 0.72 * S, railBowZ], [0.26 * S, L.deckY + 0.72 * S, railBowZ], 0.018 * S, matSteel, { parent: chassisPivot });

        const hawserCoil = makeMesh('foredeck_hawser_coil', new THREE.TorusGeometry(0.18 * S, 0.048 * S, 8, 18), matRope);
        hawserCoil.rotation.x = Math.PI * 0.5;
        hawserCoil.position.set(0.24 * S, L.deckY + 0.22 * S, L.cabinFrontZ + 0.72 * S);
        chassisPivot.add(hawserCoil);
    }

    const towBittBase = makeMesh('aft_tow_bitt_base', makeRoundedBox(0.32 * S, 0.06 * S, 0.26 * S, 0.012 * S, 2, 2.5), matDarkIron);
    towBittBase.position.set(0, L.deckY + 0.09 * S, -L.halfL + 0.56 * S);
    const towPostL = makeMesh('aft_tow_bitt_l', new THREE.CylinderGeometry(L.rBollard, L.rBollard * 1.15, 0.34 * S, 10), matDarkIron);
    towPostL.position.set(0.08 * S, L.deckY + 0.26 * S, -L.halfL + 0.56 * S);
    const towPostR = makeMesh('aft_tow_bitt_r', new THREE.CylinderGeometry(L.rBollard, L.rBollard * 1.15, 0.34 * S, 10), matDarkIron);
    towPostR.position.set(-0.08 * S, L.deckY + 0.26 * S, -L.halfL + 0.56 * S);
    const towCross = makeMesh('aft_tow_bitt_cross', new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.38 * S, 8), matSteel);
    towCross.rotation.z = Math.PI * 0.5;
    towCross.position.set(0, L.deckY + 0.34 * S, -L.halfL + 0.56 * S);
    chassisPivot.add(towBittBase, towPostL, towPostR, towCross);

    for (const [tag, cx, cz] of [
        ['bow_l', 0.34 * S, L.halfL - 0.56 * S],
        ['bow_r', -0.34 * S, L.halfL - 0.56 * S],
        ['aft_l', L.halfB * 0.74, -L.halfL + 0.28 * S],
        ['aft_r', -L.halfB * 0.74, -L.halfL + 0.28 * S]
    ]) {
        const cleat = makeMesh(`deck_cleat_${tag}`, makeRoundedBox(0.06 * S, 0.055 * S, 0.16 * S, 0.012 * S, 1, 2.5), matSteel);
        cleat.position.set(cx, L.deckY + (cz > 0 ? 0.24 * S : 0.09 * S), cz);
        chassisPivot.add(cleat);
    }

    const rudderStock = makeStrutBetween('rudder_stock_shaft', [0, L.keelY + 0.32 * S, L.rudderZ], [0, L.keelY + 0.02 * S, L.rudderZ], 0.026 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
    chassisPivot.add(rudderStock);
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.keelY + 0.08 * S, L.rudderZ], {
        role: 'boat_rudder', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('rudder_hydrofoil_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.32 * S, 0.28 * S, 0.012 * S, 2, 2.4)), matAntiFoul);
    rudderBlade.position.set(0, -0.06 * S, -0.10 * S);
    rudderPivot.add(rudderBlade);

    const bladeGeo = makeRoundedBox(0.085 * S, L.rProp * 0.92, 0.024 * S, 0.010 * S, 1, 2.5);
    const hubGeo = makeLatheProfile([[0, -0.06 * S], [0.052 * S, -0.04 * S], [0.058 * S, 0.04 * S], [0, 0.07 * S]], 10);
    hubGeo.rotateX(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`prop_shaft_${side}`, [sgn * L.propX, L.chineY + 0.08 * S, L.propZ + 0.72 * S], [sgn * L.propX, L.propY, L.propZ], 0.024 * S, matSteel, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`prop_p_strut_${side}`, [sgn * L.propX, L.chineY + 0.04 * S, L.propZ + 0.14 * S], [sgn * L.propX, L.propY, L.propZ + 0.08 * S], 0.020 * S, matDarkIron, { embed: 0.02 * S, parent: chassisPivot });
        const pPivot = markNamedPart(mountPivotAtLocal(`prop_${side}_pivot`, chassisPivot, [sgn * L.propX, L.propY, L.propZ], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 240, spinAxis: 'z' }
        }));
        pPivot.add(makeMesh(`prop_hub_${side}`, hubGeo, matBronze));
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) / 2;
            const bHost = makeGroup(`prop_blade_host_${side}_${b}`);
            bHost.rotation.z = ang;
            const blade = makeMesh(`prop_blade_${side}_${b}`, bladeGeo, matBronze);
            blade.position.set(0, L.rProp * 0.54, 0);
            blade.rotation.y = sgn * 0.42;
            bHost.add(blade);
            pPivot.add(bHost);
        }
    }
    bladeGeo.dispose();
    hubGeo.dispose();

    addSocket('driver_seat', chassisPivot, [-0.24 * S, L.deckY + 0.44 * S, -0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.28 * S, L.deckY + 0.44 * S, -0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', chassisPivot, [L.propX, L.propY, L.propZ - 0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-L.propX, L.propY, L.propZ - 0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.12 * S, -0.35 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(hullMesh, { name: 'col_boat_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_boat_wheelhouse', type: 'box', parentNode: chassisPivot,
        center: [0, (L.deckY + L.roofY) * 0.5, (L.cabinFrontZ + L.cabinRearZ) * 0.5],
        halfExtents: [L.cabinHalfW + 0.04 * S, (L.roofY - L.deckY) * 0.5 + 0.06 * S, (L.cabinFrontZ - L.cabinRearZ) * 0.5 + 0.06 * S],
        layer: 'vehicle'
    });
    if (hasRadarArch) {
        addCollider({
            name: 'col_boat_radar_arch', type: 'box', parentNode: chassisPivot,
            center: [0, (L.roofY + L.archTopY) * 0.5 + 0.10 * S, L.archBaseZ - 0.16 * S],
            halfExtents: [L.roofW * 0.48, (L.archTopY - L.roofY) * 0.5 + 0.16 * S, 0.28 * S],
            layer: 'vehicle'
        });
    }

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
            wheelbase: Number((L.length * 0.62).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.beam.toFixed(4))
        }
    });
}