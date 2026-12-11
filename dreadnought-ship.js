// Asset: dreadnought_ship | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Stylized-Hero Naval Warship

export const meta = {
    id: 'dreadnought_ship',
    name: 'Dreadnought Battleship',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 6.4,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'turret_aim', 'naval_warship'],
    sceneTags: ['ship', 'dreadnought', 'battleship', 'warship', 'naval', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'imperial_slate',
            options: ['imperial_slate', 'arctic_dazzle', 'iron_obsidian']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 11.6, min: 10.0, max: 13.2, step: 0.8 },
        hasAftSuperTurret: { type: 'boolean', group: 'structure', default: true },
        turretSweep: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Dreadnought',
            values: { colorway: 'imperial_slate', accentColor: '', hullLength: 11.6, hasAftSuperTurret: true, turretSweep: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cruiser',
            values: { colorway: 'arctic_dazzle', accentColor: '', hullLength: 10.0, hasAftSuperTurret: false, turretSweep: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Flagship Broadside',
            values: { colorway: 'imperial_slate', accentColor: '', hullLength: 13.2, hasAftSuperTurret: true, turretSweep: 0.5, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Patrol',
            values: { colorway: 'iron_obsidian', accentColor: '#FF9E2C', hullLength: 12.4, hasAftSuperTurret: true, turretSweep: -0.25, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Destroyer Broadside',
            values: { colorway: 'arctic_dazzle', accentColor: '#00E5FF', hullLength: 10.8, hasAftSuperTurret: false, turretSweep: 0.75, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['naval_patrol_boat', 'harbor_dock_crane', 'coastal_defense_turret', 'naval_captain_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_slate', 'arctic_dazzle', 'iron_obsidian'], 'imperial_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 10.0, 13.2, 11.6);
    const hasAftSuperTurret = options.hasAftSuperTurret !== undefined ? Boolean(options.hasAftSuperTurret) : true;
    const turretSweep = clamp(options.turretSweep, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasAftSuperTurret, turretSweep, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft',
        rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        imperial_slate: {
            hull: '#6A7684',
            upper: '#7F8C9A',
            lower: '#8E3234',
            deck: '#A47548',
            iron: '#343B44',
            brass: '#D4A24C',
            boat: '#EEF4FA',
            searchlight: '#FFF3D1',
            badgeBg: '#232A34',
            badgeFg: '#F2F6FA'
        },
        arctic_dazzle: {
            hull: '#B8C6D4',
            upper: '#DCE6F0',
            lower: '#7D2E35',
            deck: '#B0865B',
            iron: '#2E3947',
            brass: '#CFA04E',
            boat: '#D64550',
            searchlight: '#00E5FF',
            badgeBg: '#1D2C3E',
            badgeFg: '#00E5FF'
        },
        iron_obsidian: {
            hull: '#38404B',
            upper: '#485260',
            lower: '#6E2428',
            deck: '#7D5838',
            iron: '#22272F',
            brass: '#C99642',
            boat: '#C8D0D8',
            searchlight: '#FF9E2C',
            badgeBg: '#171B22',
            badgeFg: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_slate;
    const lightHex = resolveHex(accentColor, pal.searchlight);

    const hullL = hullLength * S;
    const L = strictLayout({
        S,
        hullL,
        halfL: hullL * 0.5,
        beamW: 2.76 * S,
        halfW: 1.38 * S,
        waterlineY: 0.58 * S,
        deckY: 1.28 * S,
        forecastleStepY: 0.24 * S,
        forecastleStartZ: hullL * 0.14,
        citadelZ: hullL * 0.04,
        citadelW: 1.62 * S,
        citadelL: hullL * 0.34,
        citadelH: 0.72 * S,
        bridgeZ: hullL * 0.11,
        bridgeW: 1.24 * S,
        bridgeL: 1.18 * S,
        bridgeDeckY: 1.28 * S + 0.72 * S,
        bridgeH: 0.78 * S,
        bridgeRoofY: 1.28 * S + 0.72 * S + 0.78 * S,
        foreTurretZ: hullL * 0.29,
        aftTurretZ: -hullL * 0.25,
        rTurret: 0.62 * S,
        rBarrel: 0.072 * S,
        barrelLen: 1.68 * S,
        rFunnel: 0.30 * S,
        funnelH: 1.48 * S,
        funnel1Z: -hullL * 0.02,
        funnel2Z: -hullL * 0.12,
        rMast: 0.062 * S,
        mastTopY: 4.55 * S,
        rRadar: 0.36 * S,
        rProp: 0.28 * S,
        sternPropZ: -hullL * 0.455,
        rudderZ: -hullL * 0.475,
        hasAftSuperTurret: hasAftSuperTurret ? 1 : 0,
        turretSweepRad: turretSweep * 0.92
    });

    const matHull = makeMat('mat_hull_steel', 'primary_surface', {
        color: pal.hull,
        roughness: 0.46,
        metalness: 0.30,
        hdrMetalness: 0.62,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matUpper = makeMat('mat_superstructure', 'primary_surface', {
        color: pal.upper,
        roughness: 0.42,
        metalness: 0.26,
        hdrMetalness: 0.56,
        microKind: 'panel_lines'
    });
    const matLowerHull = makeMat('mat_lower_hull', 'secondary_trim', {
        color: pal.lower,
        roughness: 0.64,
        metalness: 0.06,
        microKind: 'panel_lines'
    });
    const matDeckWood = makeMat('mat_deck_wood', 'wood_natural', {
        color: pal.deck,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_naval_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBoat = makeMat('mat_lifeboat_hull', 'cloth_accent', {
        color: pal.boat,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth'
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.50,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matSearchlight = makeMat('mat_searchlight_glow', 'emissive_core', {
        color: lightHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBridgeGlow = makeMat('mat_porthole_glow', 'emissive_core', {
        color: '#FF9E2C',
        roughness: 0.16,
        metalness: 0.05,
        emissive: '#FF9E2C',
        emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: '#FF9E2C',
        dayEmissiveIntensity: 0.15,
        nightEmissive: '#FF9E2C',
        nightEmissiveIntensity: 1.35,
        nightUseAccent: false
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.5 : 0.30,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.5,
        nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#00E676',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#00E676',
        emissiveIntensity: nightMode ? 1.5 : 0.30,
        dayEmissive: '#00E676',
        dayEmissiveIntensity: 0.30,
        nightEmissive: '#00E676',
        nightEmissiveIntensity: 1.5,
        nightUseAccent: false
    });

    const decalHullNum = makeCanvasDecal('decal_hull_number', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(18, 22, w - 36, h - 44);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 28, w - 48, h - 56);
        ctx.fillStyle = pal.badgeFg;
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DN-07', w * 0.5, h * 0.53, w - 84);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.15 });

    const decalDeckCrest = makeCanvasDecal('decal_deck_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#EEF4FA';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#EEF4FA';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', cx, cy + 6, w * 0.56);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.58, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_slate;
        const lx = rHex(applied.accentColor, p.searchlight);
        if (matByName.mat_hull_steel) matByName.mat_hull_steel.color.set(p.hull);
        if (matByName.mat_superstructure) matByName.mat_superstructure.color.set(p.upper);
        if (matByName.mat_lower_hull) matByName.mat_lower_hull.color.set(p.lower);
        if (matByName.mat_deck_wood) matByName.mat_deck_wood.color.set(p.deck);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_naval_brass) matByName.mat_naval_brass.color.set(p.brass);
        if (matByName.mat_lifeboat_hull) matByName.mat_lifeboat_hull.color.set(p.boat);
        if (matByName.mat_searchlight_glow) {
            matByName.mat_searchlight_glow.color.set(lx);
            setDayEmissive(matByName.mat_searchlight_glow, lx, 0.28);
            setNightEmissive(matByName.mat_searchlight_glow, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 5], z: [-8, 8] }
    }));

    const makeHullSection = (wTop, wMid, wKeel, yBot, yTop) => [
        [-wKeel, yBot],
        [wKeel, yBot],
        [wMid, yBot + (yTop - yBot) * 0.48],
        [wTop, yTop],
        [wTop * 0.65, yTop + 0.015 * S],
        [-wTop * 0.65, yTop + 0.015 * S],
        [-wTop, yTop],
        [-wMid, yBot + (yTop - yBot) * 0.48]
    ];

    const lowerPath = [
        [0, 0, -L.halfL * 0.94],
        [0, 0, -L.halfL * 0.72],
        [0, 0, -L.halfL * 0.35],
        [0, 0, L.halfL * 0.30],
        [0, 0, L.halfL * 0.72],
        [0, 0, L.halfL * 0.96]
    ];
    const lowerStations = [
        { t: 0.00, profile: makeHullSection(L.halfW * 0.42, L.halfW * 0.34, L.halfW * 0.14, 0.16 * S, L.waterlineY) },
        { t: 0.18, profile: makeHullSection(L.halfW * 0.80, L.halfW * 0.72, L.halfW * 0.38, 0.04 * S, L.waterlineY) },
        { t: 0.42, profile: makeHullSection(L.halfW * 0.98, L.halfW * 0.96, L.halfW * 0.62, 0.0, L.waterlineY) },
        { t: 0.68, profile: makeHullSection(L.halfW * 0.98, L.halfW * 0.95, L.halfW * 0.60, 0.0, L.waterlineY) },
        { t: 0.86, profile: makeHullSection(L.halfW * 0.56, L.halfW * 0.46, L.halfW * 0.22, 0.02 * S, L.waterlineY) },
        { t: 1.00, profile: makeHullSection(L.halfW * 0.07, L.halfW * 0.05, L.halfW * 0.03, 0.06 * S, L.waterlineY) }
    ];
    const lowerHullGeo = makeLoftSurface(lowerPath, lowerStations, {
        tubularSeg: lodSeg(24, 14),
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0]
    });
    chassisPivot.add(markNamedPart(makeMesh('lower_antifouling_hull', lowerHullGeo, matLowerHull)));
    lowerHullGeo.dispose();

    const upperPath = [
        [0, 0, -L.halfL * 0.96],
        [0, 0, -L.halfL * 0.72],
        [0, 0, -L.halfL * 0.32],
        [0, 0, L.halfL * 0.28],
        [0, 0, L.halfL * 0.74],
        [0, 0, L.halfL * 1.00]
    ];
    const upperStations = [
        { t: 0.00, profile: makeHullSection(L.halfW * 0.48, L.halfW * 0.46, L.halfW * 0.41, L.waterlineY - 0.03 * S, L.deckY) },
        { t: 0.18, profile: makeHullSection(L.halfW * 0.84, L.halfW * 0.84, L.halfW * 0.78, L.waterlineY - 0.03 * S, L.deckY) },
        { t: 0.42, profile: makeHullSection(L.halfW * 0.96, L.halfW * 1.01, L.halfW * 0.97, L.waterlineY - 0.03 * S, L.deckY) },
        { t: 0.68, profile: makeHullSection(L.halfW * 0.96, L.halfW * 1.01, L.halfW * 0.97, L.waterlineY - 0.03 * S, L.deckY) },
        { t: 0.86, profile: makeHullSection(L.halfW * 0.66, L.halfW * 0.62, L.halfW * 0.54, L.waterlineY - 0.03 * S, L.deckY + 0.10 * S) },
        { t: 1.00, profile: makeHullSection(L.halfW * 0.09, L.halfW * 0.08, L.halfW * 0.06, L.waterlineY - 0.03 * S, L.deckY + 0.18 * S) }
    ];
    const upperHullGeo = makeLoftSurface(upperPath, upperStations, {
        tubularSeg: lodSeg(26, 14),
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0]
    });
    chassisPivot.add(markNamedPart(makeMesh('upper_armored_hull', bakeConvexEdgeHighlight(upperHullGeo), matHull)));
    upperHullGeo.dispose();

    const mainDeckGeo = makeLoftSurface(
        [[0, 0, -L.halfL * 0.90], [0, 0, -L.halfL * 0.68], [0, 0, 0], [0, 0, L.halfL * 0.64], [0, 0, L.halfL * 0.88]],
        [
            { t: 0.0, profile: makeHullSection(L.halfW * 0.40, L.halfW * 0.40, L.halfW * 0.40, L.deckY - 0.02 * S, L.deckY + 0.035 * S) },
            { t: 0.22, profile: makeHullSection(L.halfW * 0.76, L.halfW * 0.76, L.halfW * 0.76, L.deckY - 0.02 * S, L.deckY + 0.035 * S) },
            { t: 0.50, profile: makeHullSection(L.halfW * 0.88, L.halfW * 0.88, L.halfW * 0.88, L.deckY - 0.02 * S, L.deckY + 0.035 * S) },
            { t: 0.80, profile: makeHullSection(L.halfW * 0.62, L.halfW * 0.62, L.halfW * 0.62, L.deckY - 0.02 * S, L.deckY + 0.035 * S) },
            { t: 1.0, profile: makeHullSection(L.halfW * 0.18, L.halfW * 0.18, L.halfW * 0.18, L.deckY - 0.02 * S, L.deckY + 0.035 * S) }
        ],
        { tubularSeg: lodSeg(16, 10), normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const mainDeckMesh = markNamedPart(makeMesh('teak_main_deck', mainDeckGeo, matDeckWood));
    chassisPivot.add(mainDeckMesh);
    mainDeckGeo.dispose();

    const forecastleMesh = makeMesh(
        'forecastle_raised_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.64, L.forecastleStepY + 0.04 * S, L.hullL * 0.22, 0.04 * S, 2, 2.4, 0.88)),
        matHull
    );
    forecastleMesh.position.set(0, L.deckY + L.forecastleStepY * 0.45, L.forecastleStartZ + L.hullL * 0.11);
    const forecastleWood = makeMesh(
        'forecastle_wood_inlay',
        makeRoundedBox(L.beamW * 0.56, 0.032 * S, L.hullL * 0.195, 0.014 * S, 1, 2.6, 0.88),
        matDeckWood
    );
    forecastleWood.position.set(0, L.deckY + L.forecastleStepY + 0.012 * S, L.forecastleStartZ + L.hullL * 0.11);
    chassisPivot.add(forecastleMesh, forecastleWood);

    const quarterPad = makeMesh(
        'quarterdeck_insignia_pad',
        makeRoundedBox(1.16 * S, 0.028 * S, 1.16 * S, 0.012 * S, 1, 2.5),
        matIron
    );
    quarterPad.position.set(0, L.deckY + 0.042 * S, -L.halfL * 0.72);
    chassisPivot.add(quarterPad);
    mountSurfaceDecal('quarterdeck_crest_decal', quarterPad, decalDeckCrest, [0.98 * S, 0.98 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.008 * S,
        parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const belt = makeMesh(
            `armor_belt_blister_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, L.hullL * 0.54, 0.035 * S, 2, 2.5)),
            matIron
        );
        belt.position.set(sgn * (L.halfW + 0.02 * S), L.waterlineY + 0.24 * S, -0.02 * L.hullL);

        const capstanGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.13 * S, 0.05 * S], [0.095 * S, 0.12 * S],
            [0.095 * S, 0.22 * S], [0.135 * S, 0.27 * S], [0.12 * S, 0.30 * S], [0, 0.30 * S]
        ], lodSeg(12, 8));
        const capstan = makeMesh(`bow_capstan_${tag}`, capstanGeo, matBrass);
        capstan.position.set(sgn * 0.42 * S, L.deckY + L.forecastleStepY + 0.02 * S, L.halfL * 0.64);
        capstanGeo.dispose();

        const hawse = makeMesh(`anchor_hawse_${tag}`, makeRoundedBox(0.12 * S, 0.18 * S, 0.22 * S, 0.03 * S, 2, 2.4), matIron);
        hawse.position.set(sgn * 0.58 * S, L.deckY - 0.14 * S, L.halfL * 0.74);
        const anchorFluke = makeMesh(`bower_anchor_${tag}`, makeRoundedBox(0.08 * S, 0.34 * S, 0.24 * S, 0.02 * S, 2, 2.5), matIron);
        anchorFluke.rotation.z = sgn * 0.24;
        anchorFluke.position.set(sgn * 0.64 * S, L.deckY - 0.26 * S, L.halfL * 0.74);

        const casemate = makeMesh(
            `casemate_sponson_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.36 * S, 0.72 * S, 0.04 * S, 2, 2.4)),
            matUpper
        );
        casemate.position.set(sgn * (L.halfW - 0.04 * S), L.deckY - 0.18 * S, L.hullL * 0.06);
        const sideBarrelGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.042 * S, 0.30 * S], [0.034 * S, 0.56 * S], [0.040 * S, 0.60 * S], [0, 0.60 * S]
        ], lodSeg(10, 6));
        sideBarrelGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const sideGun = makeMesh(`casemate_gun_${tag}`, sideBarrelGeo, matIron);
        sideGun.position.set(sgn * (L.halfW + 0.06 * S), L.deckY - 0.16 * S, L.hullL * 0.06);
        sideBarrelGeo.dispose();

        chassisPivot.add(belt, capstan, hawse, anchorFluke, casemate, sideGun);

        for (let i = 0; i < 4; i++) {
            const pz = -L.hullL * 0.24 + i * L.hullL * 0.14;
            const ring = makeMesh(`hull_porthole_${tag}_${i}`, makeRoundedBox(0.045 * S, 0.13 * S, 0.13 * S, 0.032 * S, 1, 2.6), matBrass);
            ring.position.set(sgn * (L.halfW - 0.01 * S), L.deckY - 0.24 * S, pz);
            const pane = makeMesh(`hull_porthole_glow_${tag}_${i}`, makeRoundedBox(0.025 * S, 0.075 * S, 0.075 * S, 0.018 * S, 1, 2.6), matBridgeGlow, false);
            pane.position.set(sgn * (L.halfW + 0.012 * S), L.deckY - 0.24 * S, pz);
            chassisPivot.add(ring, pane);
        }
    }

    const citadelGroup = markNamedPart(makeGroup('superstructure_citadel'));
    chassisPivot.add(citadelGroup);

    const citadelBase = markNamedPart(makeMesh(
        'citadel_armored_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.citadelW, L.citadelH + 0.06 * S, L.citadelL, 0.06 * S, 2, 2.4, 0.94)),
        matUpper
    ));
    citadelBase.position.set(0, L.deckY + L.citadelH * 0.5, L.citadelZ);
    citadelGroup.add(citadelBase);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(
            `citadel_number_plate_${tag}`,
            makeRoundedBox(0.036 * S, 0.44 * S, 0.88 * S, 0.008 * S, 1, 2.5),
            matIron
        );
        plate.position.set(sgn * (L.citadelW * 0.495 + 0.015 * S), L.deckY + L.citadelH * 0.52, L.citadelZ + L.citadelL * 0.16);
        citadelGroup.add(plate);
        mountSurfaceDecal(`hull_number_decal_${tag}`, plate, decalHullNum, [0.80 * S, 0.38 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.008 * S,
            parent: citadelGroup
        });
    }

    const bridgeFloor = makeMesh(
        'bridge_deck_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.32 * S, 0.12 * S, L.bridgeL + 0.16 * S, 0.03 * S, 2, 2.4)),
        matIron
    );
    bridgeFloor.position.set(0, L.bridgeDeckY + 0.04 * S, L.bridgeZ);
    const bridgeBackWall = makeMesh(
        'bridge_aft_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, 0.16 * S, 0.03 * S, 2, 2.4)),
        matUpper
    );
    bridgeBackWall.position.set(0, L.bridgeDeckY + L.bridgeH * 0.5 + 0.04 * S, L.bridgeZ - L.bridgeL * 0.44);
    const bridgeLowerApron = makeMesh(
        'bridge_front_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH * 0.42, L.bridgeL * 0.86, 0.03 * S, 2, 2.4)),
        matUpper
    );
    bridgeLowerApron.position.set(0, L.bridgeDeckY + L.bridgeH * 0.22 + 0.04 * S, L.bridgeZ + 0.04 * S);
    const bridgeRoof = makeMesh(
        'bridge_armored_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.14 * S, 0.14 * S, L.bridgeL + 0.12 * S, 0.032 * S, 2, 2.4)),
        matUpper
    );
    bridgeRoof.position.set(0, L.bridgeRoofY + 0.05 * S, L.bridgeZ);
    citadelGroup.add(bridgeFloor, bridgeBackWall, bridgeLowerApron, bridgeRoof);

    const glassY = L.bridgeDeckY + L.bridgeH * 0.68 + 0.04 * S;
    const glassH = L.bridgeH * 0.54;
    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(L.bridgeW * 0.88, glassH, 0.032 * S, 0.008 * S, 1, 2.6), matGlass, false);
    frontGlass.position.set(0, glassY, L.bridgeZ + L.bridgeL * 0.44);
    frontGlass.userData.aoOccluder = false;
    citadelGroup.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`bridge_glass_${tag}`, makeRoundedBox(0.032 * S, glassH, L.bridgeL * 0.78, 0.008 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sgn * L.bridgeW * 0.46, glassY, L.bridgeZ + 0.02 * S);
        sideGlass.userData.aoOccluder = false;
        citadelGroup.add(sideGlass);

        makeStrutBetween(
            `bridge_pillar_front_${tag}`,
            [sgn * L.bridgeW * 0.46, L.bridgeDeckY + 0.06 * S, L.bridgeZ + L.bridgeL * 0.44],
            [sgn * L.bridgeW * 0.46, L.bridgeRoofY + 0.04 * S, L.bridgeZ + L.bridgeL * 0.44],
            0.045 * S, matIron, { embed: 0.025 * S, parent: citadelGroup }
        );

        const wingWalk = makeMesh(`bridge_wing_${tag}`, makeRoundedBox(0.46 * S, 0.08 * S, 0.48 * S, 0.02 * S, 2, 2.4), matIron);
        wingWalk.position.set(sgn * (L.bridgeW * 0.5 + 0.20 * S), L.bridgeDeckY + 0.06 * S, L.bridgeZ + 0.06 * S);
        const navBox = makeMesh(`nav_lantern_housing_${tag}`, makeRoundedBox(0.11 * S, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.4), matBrass);
        navBox.position.set(sgn * (L.bridgeW * 0.5 + 0.40 * S), L.bridgeDeckY + 0.22 * S, L.bridgeZ + 0.18 * S);
        const navLens = makeMesh(
            `nav_lantern_lens_${tag}`,
            makeRoundedBox(0.075 * S, 0.085 * S, 0.045 * S, 0.015 * S, 1, 2.6),
            sgn > 0 ? matNavPort : matNavStbd,
            false
        );
        navLens.position.set(sgn * (L.bridgeW * 0.5 + 0.40 * S), L.bridgeDeckY + 0.22 * S, L.bridgeZ + 0.24 * S);
        citadelGroup.add(wingWalk, navBox, navLens);

        const slStand = makeMesh(`searchlight_stand_${tag}`, makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.02 * S, 1, 2.4), matIron);
        slStand.position.set(sgn * (L.bridgeW * 0.36), L.bridgeRoofY + 0.19 * S, L.bridgeZ + L.bridgeL * 0.30);
        const slDrumGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.13 * S, 0.05 * S], [0.13 * S, 0.22 * S], [0.11 * S, 0.24 * S], [0, 0.24 * S]
        ], lodSeg(12, 8));
        slDrumGeo.rotateX(Math.PI * 0.5);
        const slDrum = makeMesh(`searchlight_drum_${tag}`, slDrumGeo, matBrass);
        slDrum.position.set(sgn * (L.bridgeW * 0.36), L.bridgeRoofY + 0.34 * S, L.bridgeZ + L.bridgeL * 0.20);
        slDrumGeo.dispose();
        const slLens = makeMesh(`searchlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.16 * S, 0.03 * S, 0.04 * S, 1, 2.6), matSearchlight, false);
        slLens.position.set(sgn * (L.bridgeW * 0.36), L.bridgeRoofY + 0.34 * S, L.bridgeZ + L.bridgeL * 0.20 + 0.245 * S);
        citadelGroup.add(slStand, slDrum, slLens);
    }

    const helmPedestal = makeMesh('bridge_helm_pedestal', makeRoundedBox(0.24 * S, 0.34 * S, 0.20 * S, 0.03 * S, 1, 2.5), matBrass);
    helmPedestal.position.set(0, L.bridgeDeckY + 0.38 * S, L.bridgeZ + 0.24 * S);
    helmPedestal.userData.aoOccluder = false;
    const helmGlow = makeMesh('bridge_console_glow', makeRoundedBox(0.36 * S, 0.12 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBridgeGlow, false);
    helmGlow.position.set(0, L.bridgeDeckY + 0.48 * S, L.bridgeZ + 0.28 * S);
    citadelGroup.add(helmPedestal, helmGlow);

    const funnelGeo = makeLatheProfile([
        [0, 0], [L.rFunnel * 1.08, 0], [L.rFunnel * 1.04, 0.16 * S],
        [L.rFunnel * 0.96, L.funnelH * 0.72], [L.rFunnel * 1.08, L.funnelH * 0.76],
        [L.rFunnel * 1.08, L.funnelH * 0.86], [L.rFunnel * 0.94, L.funnelH * 0.90],
        [L.rFunnel * 0.98, L.funnelH], [0, L.funnelH]
    ], lodSeg(16, 10), [0.84, 1.0, 1.28]);
    for (const [idx, fz] of [L.funnel1Z, L.funnel2Z].entries()) {
        const stack = markNamedPart(makeMesh(`smokestack_funnel_${idx + 1}`, funnelGeo, matHull));
        stack.position.set(0, L.deckY + L.citadelH - 0.06 * S, fz);
        const cap = makeMesh(
            `smokestack_cap_${idx + 1}`,
            makeRecessedPanel(L.rFunnel * 1.56, 0.14 * S, L.rFunnel * 2.38, 0.06 * S, 0.09 * S, 0.015 * S, { upAxis: '+y' }),
            matIron
        );
        cap.position.set(0, L.deckY + L.citadelH + L.funnelH - 0.06 * S, fz);
        const ventTube = makeMesh(
            `funnel_steam_pipe_${idx + 1}`,
            makeTaperedTube([[0, 0, 0], [0, L.funnelH * 0.66, 0], [0, L.funnelH * 0.74, -0.08 * S]], 0.036 * S, 8, 6),
            matBrass
        );
        ventTube.position.set(0, L.deckY + L.citadelH, fz - L.rFunnel * 1.32);
        citadelGroup.add(stack, cap, ventTube);
    }
    funnelGeo.dispose();

    const mastBaseZ = L.bridgeZ - 0.18 * S;
    const mastTopPos = [0, L.mastTopY, mastBaseZ];
    makeStrutBetween('foremast_center_spar', [0, L.bridgeRoofY, mastBaseZ], mastTopPos, [L.rMast * 1.25, L.rMast * 0.75], matUpper, { embed: 0.04 * S, parent: citadelGroup });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `foremast_tripod_leg_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.44 * S, L.bridgeRoofY, mastBaseZ - 0.42 * S],
            [0, L.mastTopY - 0.56 * S, mastBaseZ],
            [L.rMast * 0.95, L.rMast * 0.65],
            matUpper,
            { embed: 0.04 * S, parent: citadelGroup }
        );
    }
    const crowsNest = markNamedPart(makeMesh(
        'foremast_crows_nest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.24 * S, 0.56 * S, 0.05 * S, 2, 2.4)),
        matUpper
    ));
    crowsNest.position.set(0, L.mastTopY - 0.56 * S, mastBaseZ);
    const yardarm = makeMesh('foremast_yardarm', makeRoundedBox(1.56 * S, 0.065 * S, 0.065 * S, 0.018 * S, 1, 2.5), matIron);
    yardarm.position.set(0, L.mastTopY - 0.24 * S, mastBaseZ);
    const beacon = makeMesh('masthead_beacon', makeRoundedBox(0.095 * S, 0.11 * S, 0.095 * S, 0.025 * S, 1, 2.6), matSearchlight, false);
    beacon.position.set(0, L.mastTopY + 0.08 * S, mastBaseZ);
    citadelGroup.add(crowsNest, yardarm, beacon);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.mastTopY - 0.42 * S, mastBaseZ], {
        role: 'radar_scanner',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarPedestal = makeMesh('radar_pedestal', makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.025 * S, 1, 2.5), matIron);
    radarPedestal.position.set(0, 0.06 * S, 0);
    const radarBar = makeMesh('radar_lattice_bar', makeRoundedBox(L.rRadar * 2.2, 0.18 * S, 0.075 * S, 0.02 * S, 2, 2.4), matBrass);
    radarBar.position.set(0, 0.18 * S, 0.04 * S);
    radarPivot.add(radarPedestal, radarBar);

    const buildMainTurret = (prefix, mountZ, baseY, facingDir, sweepAngleRad, isPrimary) => {
        const barbetteGeo = makeLatheProfile([
            [0, 0], [L.rTurret * 0.92, 0], [L.rTurret * 0.90, 0.34 * S], [L.rTurret * 0.96, 0.38 * S], [0, 0.38 * S]
        ], lodSeg(18, 10));
        const barbette = makeMesh(`${prefix}_barbette`, barbetteGeo, matHull);
        barbette.position.set(0, baseY - 0.04 * S, mountZ);
        chassisPivot.add(barbette);
        barbetteGeo.dispose();

        const tPivotName = isPrimary ? 'turret_pivot' : `${prefix}_turret_pivot`;
        const bPitchName = isPrimary ? 'barrel_pitch_pivot' : `${prefix}_barrel_pitch_pivot`;
        const recoilName = isPrimary ? 'recoil_pivot' : `${prefix}_recoil_pivot`;

        const tPivot = markNamedPart(mountPivotAtLocal(tPivotName, chassisPivot, [0, baseY + 0.33 * S, mountZ], {
            role: 'turret_yaw',
            order: 'YXZ',
            axes: ['y'],
            limitsDeg: { y: [-140, 140] }
        }));
        const tOffset = makeOffsetGroup(tPivot, `${prefix}_yaw_offset`, {
            rot: [0, (facingDir < 0 ? Math.PI : 0) + sweepAngleRad, 0]
        });

        const turretHouse = markNamedPart(makeMesh(
            `${prefix}_gunhouse`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.rTurret * 1.88, 0.56 * S, L.rTurret * 2.18, 0.09 * S, 2, 2.35, 0.86)),
            matUpper
        ));
        turretHouse.position.set(0, 0.28 * S, -0.06 * S);
        const rangeEar = makeMesh(`${prefix}_rangefinder_bar`, makeRoundedBox(L.rTurret * 2.36, 0.12 * S, 0.14 * S, 0.03 * S, 2, 2.4), matIron);
        rangeEar.position.set(0, 0.42 * S, -0.36 * S);
        const roofHatch = makeMesh(`${prefix}_roof_hatch`, makeRoundedBox(0.32 * S, 0.06 * S, 0.32 * S, 0.02 * S, 1, 2.5), matBrass);
        roofHatch.position.set(0.18 * S, 0.57 * S, -0.22 * S);
        tOffset.add(turretHouse, rangeEar, roofHatch);

        const pitchPivot = markNamedPart(mountPivotAtLocal(bPitchName, tOffset, [0, 0.30 * S, L.rTurret * 0.72], {
            role: 'turret_pitch',
            axes: ['x'],
            limitsDeg: { x: [-32, 6] }
        }));
        const recoilPivot = markNamedPart(mountPivotAtLocal(recoilName, pitchPivot, [0, 0, 0], {
            role: 'barrel_recoil',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [-0.26 * S, 0] }
        }));

        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 1.45, 0], [L.rBarrel * 1.42, 0.24 * S],
            [L.rBarrel * 1.12, 0.28 * S], [L.rBarrel * 0.96, L.barrelLen * 0.62],
            [L.rBarrel * 0.80, L.barrelLen * 0.94], [L.rBarrel * 0.96, L.barrelLen * 0.96],
            [L.rBarrel * 0.96, L.barrelLen], [0, L.barrelLen]
        ], lodSeg(14, 8));
        barrelGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const bTag = sgn > 0 ? 'l' : 'r';
            const barrel = makeMesh(`${prefix}_barrel_${bTag}`, barrelGeo, matIron);
            barrel.position.set(sgn * 0.24 * S, 0, -0.14 * S);
            const blastBag = makeMesh(`${prefix}_blast_bag_${bTag}`, makeRoundedBox(0.20 * S, 0.22 * S, 0.24 * S, 0.05 * S, 2, 2.4), matBoat);
            blastBag.position.set(sgn * 0.24 * S, 0, -0.02 * S);
            recoilPivot.add(barrel, blastBag);
        }
        barrelGeo.dispose();

        return { tPivot, pitchPivot, recoilPivot };
    };

    const foreTurret = buildMainTurret('fore', L.foreTurretZ, L.deckY + L.forecastleStepY, 1, L.turretSweepRad, true);
    if (hasAftSuperTurret) {
        buildMainTurret('aft', L.aftTurretZ, L.deckY + 0.16 * S, -1, -L.turretSweepRad * 0.85, false);
    }

    const craneBaseX = -(L.halfW * 0.62);
    const craneBaseZ = -L.hullL * 0.14;
    const cranePedestal = makeMesh('stbd_jib_crane_pedestal', makeRoundedBox(0.28 * S, 0.54 * S, 0.28 * S, 0.04 * S, 2, 2.4), matIron);
    cranePedestal.position.set(craneBaseX, L.deckY + 0.28 * S, craneBaseZ);
    const craneBoomTip = [craneBaseX - 0.52 * S, L.deckY + 1.56 * S, craneBaseZ - 0.44 * S];
    makeStrutBetween('stbd_jib_crane_boom', [craneBaseX, L.deckY + 0.44 * S, craneBaseZ], craneBoomTip, [0.058 * S, 0.042 * S], matBrass, { embed: 0.03 * S, parent: chassisPivot });
    makeStrutBetween('stbd_jib_crane_cable', craneBoomTip, [craneBoomTip[0], L.deckY + 0.96 * S, craneBoomTip[2]], 0.016 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
    const craneHook = makeMesh('stbd_jib_crane_hook', makeRoundedBox(0.10 * S, 0.14 * S, 0.10 * S, 0.025 * S, 1, 2.5), matBrass);
    craneHook.position.set(craneBoomTip[0], L.deckY + 0.92 * S, craneBoomTip[2]);
    chassisPivot.add(cranePedestal, craneHook);

    const boatX = L.halfW * 0.68;
    const boatZ = -L.hullL * 0.10;
    const lifeboat = markNamedPart(makeMesh(
        'port_admirals_lifeboat',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 1.18 * S, 0.08 * S, 2, 2.4, 1.12)),
        matBoat
    ));
    lifeboat.position.set(boatX, L.deckY + 0.34 * S, boatZ);
    const boatTrim = makeMesh('port_lifeboat_gunwale', makeRoundedBox(0.44 * S, 0.05 * S, 1.16 * S, 0.02 * S, 1, 2.5), matDeckWood);
    boatTrim.position.set(boatX, L.deckY + 0.44 * S, boatZ);
    chassisPivot.add(lifeboat, boatTrim);
    for (const dz of [-0.46 * S, 0.46 * S]) {
        const davit = makeMesh(
            `port_davit_${dz > 0 ? 'f' : 'r'}`,
            makeTaperedTube([[0, 0, 0], [0, 0.56 * S, 0], [0.16 * S, 0.64 * S, 0], [0.22 * S, 0.52 * S, 0]], 0.028 * S, 10, 6),
            matIron
        );
        davit.position.set(boatX - 0.16 * S, L.deckY + 0.01 * S, boatZ + dz);
        chassisPivot.add(davit);
    }

    const depthRack = makeMesh('stern_depth_charge_rack', makeRoundedBox(0.58 * S, 0.24 * S, 0.46 * S, 0.03 * S, 2, 2.4), matIron);
    depthRack.position.set(0.42 * S, L.deckY + 0.14 * S, -L.halfL * 0.86);
    const chargeGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.38 * S], [0, 0.38 * S]], lodSeg(10, 6));
    chargeGeo.rotateZ(Math.PI * 0.5);
    const depthCharge = makeMesh('stern_depth_charge_drum', chargeGeo, matBrass);
    depthCharge.position.set(0.61 * S, L.deckY + 0.18 * S, -L.halfL * 0.86);
    chargeGeo.dispose();
    chassisPivot.add(depthRack, depthCharge);

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, 0.34 * S, L.rudderZ], {
        role: 'rudder_steer',
        axes: ['y'],
        limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('stern_rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.46 * S, 0.42 * S, 0.02 * S, 2, 2.4)), matLowerHull);
    rudderBlade.position.set(0, -0.04 * S, -0.14 * S);
    rudderPivot.add(rudderBlade);

    const propHubGeo = makeLatheProfile([[0, 0], [0.085 * S, 0.02 * S], [0.095 * S, 0.14 * S], [0.05 * S, 0.22 * S], [0, 0.24 * S]], lodSeg(10, 8));
    propHubGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 0.48 * S;
        const py = 0.28 * S;
        makeStrutBetween(`prop_shaft_${tag}`, [sgn * 0.36 * S, 0.36 * S, L.sternPropZ + 0.72 * S], [px, py, L.sternPropZ], 0.042 * S, matIron, { embed: 0.04 * S, parent: chassisPivot });
        makeStrutBetween(`prop_bracket_${tag}`, [sgn * 0.42 * S, 0.52 * S, L.sternPropZ + 0.14 * S], [px, py, L.sternPropZ + 0.08 * S], 0.032 * S, matIron, { embed: 0.03 * S, parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${tag}_pivot`, chassisPivot, [px, py, L.sternPropZ], {
            role: 'propeller_spin',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 90, spinAxis: 'z' }
        }));
        const hub = makeMesh(`prop_hub_${tag}`, propHubGeo, matBrass);
        propPivot.add(hub);
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, makeRoundedBox(0.09 * S, L.rProp * 0.92, 0.028 * S, 0.012 * S, 1, 2.6), matBrass);
            blade.rotation.set(0.32, 0, ang);
            blade.position.set(-Math.sin(ang) * L.rProp * 0.50, Math.cos(ang) * L.rProp * 0.50, 0.02 * S);
            propPivot.add(blade);
        }
    }
    propHubGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.bridgeDeckY + 0.18 * S, L.bridgeZ - 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', foreTurret.recoilPivot, [0, 0, L.barrelLen - 0.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', chassisPivot, [0.48 * S, 0.28 * S, L.sternPropZ - 0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.48 * S, 0.28 * S, L.sternPropZ - 0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_dreadnought_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(citadelGroup, { name: 'col_dreadnought_citadel', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(foreTurret.tPivot, { name: 'col_fore_turret', type: 'box', parentNode: foreTurret.tPivot, layer: 'vehicle' });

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
            envelopeLength: Number(L.hullL.toFixed(4)),
            cabinClearance: Number((L.bridgeRoofY - L.bridgeDeckY).toFixed(4)),
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.foreTurretZ - L.sternPropZ).toFixed(4))
        }
    });
}