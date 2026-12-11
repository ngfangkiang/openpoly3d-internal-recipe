// Asset: harbor_sailboat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Harbor Sloop with Open Recessed Cockpit, Sculpted Cabin, Articulated Boom/Rudder/Helm & Toggleable Jib
// Rig: wheeled_vehicle (chassis_pivot -> boom_pivot, rudder_pivot, helm_wheel_pivot, pennant_pivot)

export const meta = {
    id: 'harbor_sailboat',
    name: 'Harbor Sailboat',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'sailable_watercraft', 'articulated_rigging'],
    sceneTags: ['sailboat', 'harbor', 'boat', 'maritime', 'watercraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_navy', options: ['coastal_navy', 'regatta_crimson', 'teak_classic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.4, step: 0.3 },
        hasJibSail: { type: 'boolean', group: 'structure', default: true },
        sailTrim: { type: 'number', group: 'state', default: 0.25, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coastal Sloop', values: { colorway: 'coastal_navy', accentColor: '', hullLength: 5.4, hasJibSail: true, sailTrim: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Daysailer', values: { colorway: 'teak_classic', accentColor: '', hullLength: 4.6, hasJibSail: false, sailTrim: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Regatta Yacht', values: { colorway: 'regatta_crimson', accentColor: '', hullLength: 6.4, hasJibSail: true, sailTrim: 0.5, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harbor Mooring', values: { colorway: 'coastal_navy', accentColor: '#FF9E2C', hullLength: 5.2, hasJibSail: true, sailTrim: -0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cat-Rigged Crimson', values: { colorway: 'regatta_crimson', accentColor: '#00E5FF', hullLength: 5.8, hasJibSail: false, sailTrim: -0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_wooden_pier', 'harbor_lighthouse_beacon', 'harbor_cargo_crane', 'harbor_tugboat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeFuselageCockpitSection,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_navy', 'regatta_crimson', 'teak_classic'], 'coastal_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.6, 6.4, 5.4);
    const hasJibSail = options.hasJibSail !== undefined ? Boolean(options.hasJibSail) : true;
    const sailTrim = clamp(options.sailTrim, -1.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasJibSail, sailTrim, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coastal_navy: {
            hull: '#1E3A5F', hullTrim: '#EEF5FB', cabin: '#F6F9FC', sail: '#FFF9EE',
            sailStripe: '#2F6FD6', teak: '#A67242', darkWood: '#6E4726', buoy: '#E85D3F', light: '#FF9E2C'
        },
        regatta_crimson: {
            hull: '#B8323E', hullTrim: '#FFF6E5', cabin: '#F8FAFC', sail: '#FFFDF7',
            sailStripe: '#C93B4B', teak: '#9C6B3F', darkWood: '#5E3B20', buoy: '#FF9E2C', light: '#00E5FF'
        },
        teak_classic: {
            hull: '#2B5B4A', hullTrim: '#E8D5B5', cabin: '#FFF6E5', sail: '#FBF3E0',
            sailStripe: '#3B8C5A', teak: '#B07B46', darkWood: '#633E1E', buoy: '#D94B38', light: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_navy;
    const lightHex = resolveHex(accentColor, pal.light);

    const lenS = hullLength * S;
    const halfL = lenS * 0.5;
    const beam = Math.min(2.26, Math.max(1.86, hullLength * 0.375)) * S;
    const halfBeam = beam * 0.5;
    const L = strictLayout({
        S,
        length: lenS,
        halfL,
        beam,
        halfBeam,
        zBow: halfL,
        zStern: -halfL,
        keelH: 0.44 * S,
        hullH: 0.84 * S,
        yBelly: 0.44 * S,
        yDeck: 1.28 * S,
        yCockpitFloor: 0.80 * S,
        cockpitRearZ: -halfL + 0.46 * S,
        cockpitMidZ: -halfL * 0.46,
        cockpitFrontZ: -0.22 * S,
        cabinH: 0.40 * S,
        yCabinTop: 1.68 * S,
        cabinFrontZ: halfL * 0.46,
        cabinRearZ: -0.22 * S,
        zMast: 0.36 * S,
        mastH: 4.15 * S,
        yMastTop: 5.43 * S,
        yBoom: 2.08 * S,
        boomLen: Math.min(2.85, hullLength * 0.48) * S,
        mainsailH: 3.16 * S,
        bowspritLen: 0.72 * S,
        rMastBase: 0.068 * S,
        rMastTop: 0.036 * S,
        rBoom: 0.044 * S,
        rHelm: 0.32 * S,
        rBulb: 0.11 * S,
        rWinch: 0.065 * S,
        rBuoy: 0.22 * S,
        rPortlight: 0.085 * S,
        hasJibSail
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.78, weathering: roleProfile.weatheringPreset
    });
    const matHullTrim = makeMat('mat_boat_trim', 'secondary_trim', {
        color: pal.hullTrim, roughness: 0.32, metalness: 0.08, hdrClearcoat: 0.45
    });
    const matCabin = makeMat('mat_boat_cabin', 'primary_surface', {
        color: pal.cabin, roughness: 0.28, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matTeak = makeMat('mat_boat_teak', 'wood_natural', {
        color: pal.teak, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matDarkWood = makeMat('mat_boat_darkwood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matSail = makeMat('mat_boat_sail', 'cloth_accent', {
        color: pal.sail, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matSailStripe = makeMat('mat_boat_sail_stripe', 'cloth_accent', {
        color: pal.sailStripe, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_boat_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_boat_steel', 'metal_hardware', {
        color: '#C6D2DE', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matDarkIron = makeMat('mat_boat_iron', 'metal_hardware', {
        color: '#343B44', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBuoy = makeMat('mat_boat_buoy', 'cloth_accent', {
        color: pal.buoy, roughness: 0.44, metalness: 0.04
    });
    const matRope = makeMat('mat_boat_rope', 'cloth_accent', {
        color: '#D8C39E', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', {
        color: '#7CC6E8', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matWarmGlow = makeMat('mat_boat_warm_glow', 'emissive_core', {
        color: lightHex, roughness: 0.16, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPortLight = makeMat('mat_boat_port_nav', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matStbdLight = makeMat('mat_boat_stbd_nav', 'emissive_core', {
        color: '#2EE57D', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE57D', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#2EE57D', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE57D', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const compassDecalMat = makeCanvasDecal('decal_helm_compass', (ctx, w, h) => {
        ctx.fillStyle = '#182436';
        ctx.fillRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: '#182436', primaryColor: '#FFF6E5', accentColor: '#D4A24C', transparentBg: false
        });
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.1, nightEmissive: lightHex, nightEmissiveIntensity: 0.65 });

    const sternNameMat = makeCanvasDecal('decal_stern_nameplate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 32, 50, 0.86)';
        ctx.fillRect(w * 0.04, h * 0.12, w * 0.92, h * 0.76);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(w * 0.06, h * 0.16, w * 0.88, h * 0.68);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('S.V. HARBOR', w * 0.5, h * 0.44, w * 0.78);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('PORT REGISTRY · 07', w * 0.5, h * 0.70, w * 0.74);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.18 });

    const bowBadgeMat = makeCanvasDecal('decal_bow_regatta', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.26);
        ctx.lineTo(w * 0.94, h * 0.26);
        ctx.lineTo(w * 0.86, h * 0.74);
        ctx.lineTo(w * 0.06, h * 0.74);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E3A5F';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HB-07', w * 0.48, h * 0.52, w * 0.74);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_navy;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_trim) matByName.mat_boat_trim.color.set(p.hullTrim);
        if (matByName.mat_boat_cabin) matByName.mat_boat_cabin.color.set(p.cabin);
        if (matByName.mat_boat_sail) matByName.mat_boat_sail.color.set(p.sail);
        if (matByName.mat_boat_sail_stripe) matByName.mat_boat_sail_stripe.color.set(p.sailStripe);
        if (matByName.mat_boat_teak) matByName.mat_boat_teak.color.set(p.teak);
        if (matByName.mat_boat_darkwood) matByName.mat_boat_darkwood.color.set(p.darkWood);
        if (matByName.mat_boat_buoy) matByName.mat_boat_buoy.color.set(p.buoy);
        if (matByName.mat_boat_warm_glow) {
            matByName.mat_boat_warm_glow.color.set(lx);
            setDayEmissive(matByName.mat_boat_warm_glow, lx, 0.22);
            setNightEmissive(matByName.mat_boat_warm_glow, lx, 1.55);
        }
    });

    const makeCamberedSailProfile = (chord, camber, halfThick, billowSgn) => [
        [0, 0],
        [billowSgn * (camber * 0.58 + halfThick), chord * 0.16],
        [billowSgn * (camber * 0.96 + halfThick), chord * 0.40],
        [billowSgn * (camber * 0.78 + halfThick), chord * 0.68],
        [billowSgn * (camber * 0.32 + halfThick * 0.8), chord * 0.90],
        [0, chord],
        [billowSgn * (camber * 0.32 - halfThick * 0.8), chord * 0.90],
        [billowSgn * (camber * 0.78 - halfThick), chord * 0.68],
        [billowSgn * (camber * 0.96 - halfThick), chord * 0.40],
        [billowSgn * (camber * 0.58 - halfThick), chord * 0.16]
    ];

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-14, 14] }
    }));

    const sStern = makeFuselageCockpitSection(L.halfBeam * 0.62, L.yDeck + 0.04 * S, L.yDeck + 0.04 * S, L.yBelly + 0.24 * S, L.halfBeam * 0.48, { closed: true, crownY: L.yDeck + 0.06 * S, chineY: L.yBelly + 0.48 * S, bellyWidthRatio: 0.48 });
    const sBulkRear = makeFuselageCockpitSection(L.halfBeam * 0.76, L.yDeck + 0.02 * S, L.yDeck + 0.02 * S, L.yBelly + 0.14 * S, L.halfBeam * 0.58, { closed: true, crownY: L.yDeck + 0.04 * S, chineY: L.yBelly + 0.40 * S, bellyWidthRatio: 0.46 });
    const sCockRear = makeFuselageCockpitSection(L.halfBeam * 0.78, L.yDeck + 0.01 * S, L.yCockpitFloor, L.yBelly + 0.12 * S, L.halfBeam * 0.58, { chineY: L.yBelly + 0.38 * S, sillWidth: 0.16 * S, bellyWidthRatio: 0.44 });
    const sCockMid = makeFuselageCockpitSection(L.halfBeam * 0.96, L.yDeck, L.yCockpitFloor, L.yBelly + 0.03 * S, L.halfBeam * 0.66, { chineY: L.yBelly + 0.34 * S, sillWidth: 0.18 * S, bellyWidthRatio: 0.42 });
    const sCockFwd = makeFuselageCockpitSection(L.halfBeam * 1.0, L.yDeck + 0.01 * S, L.yCockpitFloor, L.yBelly, L.halfBeam * 0.64, { chineY: L.yBelly + 0.32 * S, sillWidth: 0.18 * S, bellyWidthRatio: 0.40 });
    const sBulkFwd = makeFuselageCockpitSection(L.halfBeam * 1.0, L.yDeck + 0.02 * S, L.yDeck + 0.02 * S, L.yBelly, L.halfBeam * 0.64, { closed: true, crownY: L.yDeck + 0.07 * S, chineY: L.yBelly + 0.32 * S, bellyWidthRatio: 0.40 });
    const sMid = makeFuselageCockpitSection(L.halfBeam * 0.94, L.yDeck + 0.05 * S, L.yDeck + 0.05 * S, L.yBelly + 0.04 * S, L.halfBeam * 0.54, { closed: true, crownY: L.yDeck + 0.10 * S, chineY: L.yBelly + 0.36 * S, bellyWidthRatio: 0.34 });
    const sFore = makeFuselageCockpitSection(L.halfBeam * 0.56, L.yDeck + 0.11 * S, L.yDeck + 0.11 * S, L.yBelly + 0.16 * S, L.halfBeam * 0.30, { closed: true, crownY: L.yDeck + 0.15 * S, chineY: L.yBelly + 0.46 * S, bellyWidthRatio: 0.22 });
    const sBow = makeFuselageCockpitSection(L.halfBeam * 0.06, L.yDeck + 0.19 * S, L.yDeck + 0.19 * S, L.yBelly + 0.36 * S, L.halfBeam * 0.03, { closed: true, crownY: L.yDeck + 0.20 * S, chineY: L.yBelly + 0.60 * S, bellyWidthRatio: 0.16 });

    const hullPts = [
        [0, 0, L.zStern],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, L.cockpitMidZ],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, L.halfL * 0.26],
        [0, 0, L.halfL * 0.64],
        [0, 0, L.zBow]
    ];
    const hullStations = [
        { t: 0.00, profile: sStern },
        { t: 0.07, profile: sBulkRear },
        { t: 0.09, profile: sCockRear },
        { t: 0.27, profile: sCockMid },
        { t: 0.45, profile: sCockFwd },
        { t: 0.47, profile: sBulkFwd },
        { t: 0.63, profile: sMid },
        { t: 0.82, profile: sFore },
        { t: 1.00, profile: sBow }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 32, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMesh = markNamedPart(makeMesh('boat_hull_shell', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const keelFinGeo = makeLoftSurface(
        [[0, L.yBelly + 0.06 * S, 0.08 * S], [0, L.yBelly * 0.5, -0.02 * S], [0, L.rBulb, -0.10 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.16 * S, chord: 1.18 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.13 * S, chord: 0.94 * S },
            { t: 1, profile: 'airfoil', thickness: 0.10 * S, chord: 0.72 * S }
        ],
        { tubularSeg: 8, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    chassisPivot.add(markNamedPart(makeMesh('boat_keel_fin', keelFinGeo, matHullTrim)));
    keelFinGeo.dispose();

    const bulbGeo = makeLatheProfile([
        [0, -0.58 * S], [0.055 * S, -0.46 * S], [L.rBulb * 0.92, -0.18 * S],
        [L.rBulb, 0.12 * S], [L.rBulb * 0.74, 0.42 * S], [0.04 * S, 0.56 * S], [0, 0.60 * S]
    ], 14);
    bulbGeo.rotateX(Math.PI * 0.5);
    const bulbMesh = makeMesh('keel_ballast_bulb', bulbGeo, matDarkIron);
    bulbMesh.position.set(0, L.rBulb, -0.08 * S);
    chassisPivot.add(bulbMesh);
    bulbGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubPts = [
            [sgn * L.halfBeam * 0.63, L.yDeck + 0.04 * S, L.zStern + 0.02 * S],
            [sgn * L.halfBeam * 0.80, L.yDeck + 0.01 * S, L.cockpitRearZ],
            [sgn * L.halfBeam * 0.97, L.yDeck, L.cockpitMidZ],
            [sgn * L.halfBeam * 1.01, L.yDeck + 0.01 * S, L.cockpitFrontZ],
            [sgn * L.halfBeam * 0.95, L.yDeck + 0.05 * S, L.halfL * 0.26],
            [sgn * L.halfBeam * 0.57, L.yDeck + 0.11 * S, L.halfL * 0.64],
            [sgn * L.halfBeam * 0.07, L.yDeck + 0.19 * S, L.zBow - 0.02 * S]
        ];
        const rubGeo = makeTaperedTube(rubPts, 0.036 * S, 24, 8, { profile: 'd_trim', normalHint: [sgn, 0.2, 0] });
        chassisPivot.add(makeMesh(`hull_rubrail_${tag}`, rubGeo, matTeak));
        rubGeo.dispose();

        const bootPts = [
            [sgn * L.halfBeam * 0.50, L.yBelly + 0.34 * S, L.zStern + 0.04 * S],
            [sgn * L.halfBeam * 0.86, L.yBelly + 0.26 * S, L.cockpitMidZ],
            [sgn * L.halfBeam * 0.88, L.yBelly + 0.24 * S, L.halfL * 0.22],
            [sgn * L.halfBeam * 0.44, L.yBelly + 0.32 * S, L.halfL * 0.64],
            [sgn * L.halfBeam * 0.06, L.yBelly + 0.44 * S, L.zBow - 0.05 * S]
        ];
        const bootGeo = makeTaperedTube(bootPts, 0.022 * S, 20, 6, { profile: 'strap', aspect: 2.2, normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`hull_waterline_stripe_${tag}`, bootGeo, matHullTrim));
        bootGeo.dispose();
    }

    const cockLen = L.cockpitFrontZ - L.cockpitRearZ;
    const cockCenterZ = (L.cockpitFrontZ + L.cockpitRearZ) * 0.5;
    const cockFloor = makeMesh('cockpit_teak_sole', makeRoundedBox(L.halfBeam * 1.12, 0.045 * S, cockLen * 0.94, 0.012 * S, 2, 2.4), matTeak);
    cockFloor.position.set(0, L.yCockpitFloor + 0.018 * S, cockCenterZ);
    chassisPivot.add(cockFloor);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bench = makeMesh(`cockpit_bench_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.075 * S, cockLen * 0.82, 0.018 * S, 2, 2.4)), matTeak);
        bench.position.set(sgn * (L.halfBeam * 0.50), L.yCockpitFloor + 0.26 * S, cockCenterZ + 0.04 * S);
        const riser = makeMesh(`cockpit_bench_riser_${tag}`, makeRoundedBox(0.05 * S, 0.24 * S, cockLen * 0.78, 0.01 * S, 1, 2.4), matCabin);
        riser.position.set(sgn * (L.halfBeam * 0.36), L.yCockpitFloor + 0.13 * S, cockCenterZ + 0.04 * S);
        chassisPivot.add(bench, riser);
    }

    const sternBench = makeMesh('cockpit_stern_bench', bakeConvexEdgeHighlight(makeRoundedBox(L.halfBeam * 1.10, 0.07 * S, 0.32 * S, 0.018 * S, 2, 2.4)), matTeak);
    sternBench.position.set(0, L.yCockpitFloor + 0.28 * S, L.cockpitRearZ + 0.18 * S);
    chassisPivot.add(sternBench);

    const cabinLen = L.cabinFrontZ - L.cabinRearZ;
    const cabinCenterZ = (L.cabinFrontZ + L.cabinRearZ) * 0.5;
    const cabinMesh = markNamedPart(makeMesh(
        'cabin_coachroof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.halfBeam * 1.18, L.cabinH + 0.08 * S, cabinLen, 0.085 * S, 3, 2.3, 0.84)),
        matCabin
    ));
    cabinMesh.position.set(0, L.yDeck + L.cabinH * 0.5 - 0.02 * S, cabinCenterZ);
    chassisPivot.add(cabinMesh);

    const compHatch = makeMesh('companionway_hatch', makeRecessedPanel(0.56 * S, 0.38 * S, 0.10 * S, 0.036 * S, 0.05 * S, 0.012 * S), matDarkWood);
    compHatch.rotation.y = Math.PI;
    compHatch.position.set(0, L.yDeck + 0.14 * S, L.cabinRearZ - 0.01 * S);
    chassisPivot.add(compHatch);

    const slideHood = makeMesh('companionway_sliding_hood', makeRoundedBox(0.60 * S, 0.065 * S, 0.54 * S, 0.016 * S, 2, 2.4), matTeak);
    slideHood.position.set(0, L.yCabinTop + 0.024 * S, L.cabinRearZ + 0.28 * S);
    chassisPivot.add(slideHood);

    const foreHatchFrame = makeMesh('foredeck_skylight_frame', makeRecessedPanel(0.48 * S, 0.07 * S, 0.44 * S, 0.035 * S, 0.035 * S, 0.01 * S, { upAxis: '+y' }), matSteel);
    foreHatchFrame.position.set(0, L.yCabinTop + 0.025 * S, L.cabinFrontZ - 0.38 * S);
    const foreHatchGlass = makeMesh('foredeck_skylight_glass', makeRoundedBox(0.39 * S, 0.022 * S, 0.35 * S, 0.008 * S, 1, 2.4), matGlass, false);
    foreHatchGlass.position.set(0, L.yCabinTop + 0.042 * S, L.cabinFrontZ - 0.38 * S);
    chassisPivot.add(foreHatchFrame, foreHatchGlass);

    const portRingGeo = new THREE.TorusGeometry(L.rPortlight, 0.016 * S, 8, 16);
    portRingGeo.rotateY(Math.PI * 0.5);
    const portGlowGeo = new THREE.CylinderGeometry(L.rPortlight * 0.88, L.rPortlight * 0.88, 0.024 * S, 14);
    portGlowGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, zOff] of [[-0.22, 0], [0.24, 1]].entries()) {
            const px = sgn * (L.halfBeam * 0.56);
            const py = L.yDeck + L.cabinH * 0.52;
            const pz = cabinCenterZ + zOff[0] * cabinLen;
            const ring = makeMesh(`cabin_portlight_ring_${tag}${idx + 1}`, portRingGeo, matBrass);
            ring.position.set(px, py, pz);
            const pane = makeMesh(`cabin_portlight_glow_${tag}${idx + 1}`, portGlowGeo, matWarmGlow, false);
            pane.position.set(px - sgn * 0.006 * S, py, pz);
            chassisPivot.add(ring, pane);
        }
        makeStrutBetween(
            `cabin_grabrail_${tag}`,
            [sgn * L.halfBeam * 0.36, L.yCabinTop + 0.055 * S, L.cabinRearZ + 0.24 * S],
            [sgn * L.halfBeam * 0.32, L.yCabinTop + 0.055 * S, L.cabinFrontZ - 0.24 * S],
            0.016 * S, matTeak, { parent: chassisPivot }
        );
        for (const zPost of [L.cabinRearZ + 0.28 * S, L.cabinFrontZ - 0.28 * S]) {
            makeStrutBetween(
                `cabin_grabpost_${tag}_${zPost > 0 ? 'f' : 'r'}`,
                [sgn * L.halfBeam * 0.34, L.yCabinTop - 0.01 * S, zPost],
                [sgn * L.halfBeam * 0.34, L.yCabinTop + 0.055 * S, zPost],
                0.014 * S, matBrass, { parent: chassisPivot }
            );
        }
    }
    portRingGeo.dispose();
    portGlowGeo.dispose();

    const helmPedestalZ = L.cockpitRearZ + 0.54 * S;
    const pedGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.14 * S, 0.06 * S], [0.095 * S, 0.14 * S],
        [0.088 * S, 0.66 * S], [0.115 * S, 0.72 * S], [0.115 * S, 0.78 * S], [0, 0.78 * S]
    ], 14);
    const helmPedestal = markNamedPart(makeMesh('helm_pedestal', pedGeo, matCabin));
    helmPedestal.position.set(0, L.yCockpitFloor + 0.02 * S, helmPedestalZ);
    chassisPivot.add(helmPedestal);
    pedGeo.dispose();

    const binnacle = makeMesh('helm_compass_binnacle', makeRoundedBox(0.20 * S, 0.12 * S, 0.20 * S, 0.04 * S, 2, 2.2), matBrass);
    binnacle.position.set(0, L.yCockpitFloor + 0.84 * S, helmPedestalZ);
    chassisPivot.add(binnacle);
    mountSurfaceDecal('decal_compass_face', binnacle, compassDecalMat, [0.14 * S, 0.14 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const helmWheelPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [0, L.yCockpitFloor + 0.68 * S, helmPedestalZ - 0.13 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmWheelOffset = makeOffsetGroup(helmWheelPivot, 'helm_wheel_offset', { rot: [0, 0, -sailTrim * 1.15] });
    const wheelRimGeo = new THREE.TorusGeometry(L.rHelm, 0.020 * S, 8, 22);
    helmWheelOffset.add(makeMesh('helm_wheel_rim', wheelRimGeo, matTeak));
    wheelRimGeo.dispose();
    const wheelHubGeo = makeLatheProfile([[0, -0.04 * S], [0.052 * S, -0.04 * S], [0.056 * S, 0.04 * S], [0, 0.05 * S]], 10);
    wheelHubGeo.rotateX(Math.PI * 0.5);
    helmWheelOffset.add(makeMesh('helm_wheel_hub', wheelHubGeo, matBrass));
    wheelHubGeo.dispose();
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        makeStrutBetween(
            `helm_spoke_${i + 1}`,
            [0, 0, 0],
            [Math.cos(ang) * (L.rHelm + 0.04 * S), Math.sin(ang) * (L.rHelm + 0.04 * S), 0],
            0.011 * S, matBrass, { parent: helmWheelOffset }
        );
    }

    const winchGeo = makeLatheProfile([
        [0, 0], [L.rWinch * 1.15, 0], [L.rWinch * 1.12, 0.025 * S], [L.rWinch * 0.78, 0.04 * S],
        [L.rWinch * 0.76, 0.11 * S], [L.rWinch * 1.05, 0.13 * S], [L.rWinch * 0.96, 0.145 * S], [0, 0.145 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const winch = makeMesh(`cockpit_winch_${tag}`, winchGeo, matBrass);
        winch.position.set(sgn * (L.halfBeam * 0.76), L.yDeck + 0.005 * S, L.cockpitMidZ + 0.28 * S);
        chassisPivot.add(winch);

        for (const [cIdx, zCleat] of [L.halfL * 0.62, L.zStern + 0.36 * S].entries()) {
            const xCleat = sgn * (cIdx === 0 ? L.halfBeam * 0.50 : L.halfBeam * 0.64);
            const yCleat = cIdx === 0 ? L.yDeck + 0.11 * S : L.yDeck + 0.03 * S;
            const cleat = makeMesh(`mooring_cleat_${tag}${cIdx + 1}`, makeRoundedBox(0.05 * S, 0.045 * S, 0.18 * S, 0.012 * S, 1, 2.2), matSteel);
            cleat.position.set(xCleat, yCleat + 0.018 * S, zCleat);
            chassisPivot.add(cleat);
        }

        const navHousing = makeMesh(`nav_light_housing_${tag}`, makeRoundedBox(0.065 * S, 0.075 * S, 0.11 * S, 0.015 * S, 1, 2.4), matDarkIron);
        navHousing.position.set(sgn * (L.halfBeam * 0.30), L.yDeck + 0.17 * S, L.halfL * 0.76);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.045 * S, 0.05 * S, 0.045 * S, 0.012 * S, 1, 2.4), sgn > 0 ? matPortLight : matStbdLight, false);
        navLens.position.set(sgn * (L.halfBeam * 0.32), L.yDeck + 0.17 * S, L.halfL * 0.76 + 0.04 * S);
        chassisPivot.add(navHousing, navLens);
    }
    winchGeo.dispose();

    const bowRailY = L.yDeck + 0.44 * S;
    const bowPulpitPts = [
        [L.halfBeam * 0.44, L.yDeck + 0.12 * S, L.halfL * 0.68],
        [L.halfBeam * 0.44, bowRailY, L.halfL * 0.72],
        [0, bowRailY + 0.06 * S, L.zBow + 0.02 * S],
        [-L.halfBeam * 0.44, bowRailY, L.halfL * 0.72],
        [-L.halfBeam * 0.44, L.yDeck + 0.12 * S, L.halfL * 0.68]
    ];
    const bowRailGeo = makeTaperedTube(bowPulpitPts, 0.015 * S, 18, 8);
    chassisPivot.add(makeMesh('bow_pulpit_rail', bowRailGeo, matSteel));
    bowRailGeo.dispose();

    const sternRailY = L.yDeck + 0.38 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pushPts = [
            [sgn * L.halfBeam * 0.68, L.yDeck + 0.02 * S, L.cockpitRearZ + 0.18 * S],
            [sgn * L.halfBeam * 0.68, sternRailY, L.cockpitRearZ + 0.16 * S],
            [sgn * L.halfBeam * 0.56, sternRailY, L.zStern + 0.08 * S],
            [sgn * L.halfBeam * 0.56, L.yDeck + 0.03 * S, L.zStern + 0.08 * S]
        ];
        const pushGeo = makeTaperedTube(pushPts, 0.015 * S, 14, 8);
        chassisPivot.add(makeMesh(`stern_pushpit_${tag}`, pushGeo, matSteel));
        pushGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `swim_ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.18 * S - 0.24 * S, L.yDeck + 0.04 * S, L.zStern - 0.04 * S],
            [sgn * 0.18 * S - 0.24 * S, L.yBelly + 0.28 * S, L.zStern - 0.08 * S],
            0.014 * S, matSteel, { parent: chassisPivot }
        );
    }
    for (let r = 0; r < 3; r++) {
        const yStep = L.yBelly + (0.38 + r * 0.22) * S;
        const zStep = L.zStern - (0.075 - r * 0.012) * S;
        makeStrutBetween(`swim_ladder_rung_${r + 1}`, [-0.42 * S, yStep, zStep], [-0.06 * S, yStep, zStep], 0.013 * S, matTeak, { parent: chassisPivot });
    }

    const buoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.062 * S, 10, 18);
    const lifeBuoy = markNamedPart(makeMesh('port_life_buoy', buoyGeo, matBuoy));
    lifeBuoy.position.set(L.halfBeam * 0.72, sternRailY - 0.12 * S, L.cockpitRearZ + 0.14 * S);
    lifeBuoy.rotation.set(0.08, Math.PI * 0.44, 0.12);
    chassisPivot.add(lifeBuoy);
    buoyGeo.dispose();

    const ropeCoilGeo = new THREE.TorusGeometry(0.14 * S, 0.032 * S, 8, 16);
    ropeCoilGeo.rotateX(Math.PI * 0.5);
    for (let k = 0; k < 2; k++) {
        const coil = makeMesh(`foredeck_rope_coil_${k + 1}`, ropeCoilGeo, matRope);
        coil.position.set(-L.halfBeam * 0.24, L.yDeck + (0.145 + k * 0.048) * S, L.halfL * 0.58);
        chassisPivot.add(coil);
    }
    ropeCoilGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.yDeck - 0.16 * S, L.zStern - 0.03 * S], {
        role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, sailTrim * 0.48, 0] });
    const rudderGeo = makeLoftSurface(
        [[0, 0.06 * S, -0.02 * S], [0, -0.44 * S, -0.04 * S], [0, -0.92 * S, -0.07 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.068 * S, chord: 0.34 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.064 * S, chord: 0.42 * S },
            { t: 1, profile: 'airfoil', thickness: 0.048 * S, chord: 0.36 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, -1] }
    );
    rudderOffset.add(markNamedPart(makeMesh('stern_rudder_blade', rudderGeo, matDarkWood)));
    rudderGeo.dispose();
    const pintle = makeMesh('rudder_pintle_bracket', makeRoundedBox(0.09 * S, 0.22 * S, 0.11 * S, 0.015 * S, 1, 2.4), matBrass);
    pintle.position.set(0, -0.02 * S, 0.01 * S);
    rudderOffset.add(pintle);

    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMastBase, 0], [L.rMastBase * 0.94, L.mastH * 0.25],
        [L.rMastBase * 0.76, L.mastH * 0.65], [L.rMastTop, L.mastH], [0, L.mastH + 0.02 * S]
    ], 14);
    const mastMesh = markNamedPart(makeMesh('main_mast_spar', mastGeo, matSteel));
    mastMesh.position.set(0, L.yCabinTop - 0.08 * S, L.zMast);
    chassisPivot.add(mastMesh);
    mastGeo.dispose();

    const mastCollarGeo = makeLatheProfile([[0, 0], [L.rMastBase * 1.65, 0], [L.rMastBase * 1.5, 0.09 * S], [L.rMastBase * 1.05, 0.14 * S], [0, 0.14 * S]], 12);
    const mastCollar = makeMesh('mast_deck_collar', mastCollarGeo, matBrass);
    mastCollar.position.set(0, L.yCabinTop - 0.02 * S, L.zMast);
    chassisPivot.add(mastCollar);
    mastCollarGeo.dispose();

    const ySpreader = L.yDeck + L.mastH * 0.58;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spreaderTip = [sgn * 0.64 * S, ySpreader + 0.06 * S, L.zMast - 0.12 * S];
        makeStrutBetween(`mast_spreader_${tag}`, [0, ySpreader, L.zMast], spreaderTip, [0.022 * S, 0.012 * S], matSteel, { parent: chassisPivot });
        const chainPt = [sgn * L.halfBeam * 0.92, L.yDeck + 0.04 * S, L.zMast - 0.18 * S];
        makeStrutBetween(`shroud_upper_${tag}`, [0, L.yMastTop - 0.24 * S, L.zMast], spreaderTip, 0.008 * S, matSteel, { parent: chassisPivot });
        makeStrutBetween(`shroud_lower_${tag}`, spreaderTip, chainPt, 0.008 * S, matSteel, { parent: chassisPivot });
        makeStrutBetween(`shroud_inner_${tag}`, [0, ySpreader - 0.04 * S, L.zMast], [sgn * L.halfBeam * 0.90, L.yDeck + 0.04 * S, L.zMast - 0.36 * S], 0.007 * S, matSteel, { parent: chassisPivot });
    }
    makeStrutBetween('backstay_cable', [0, L.yMastTop - 0.12 * S, L.zMast], [0, L.yDeck + 0.05 * S, L.zStern + 0.06 * S], 0.008 * S, matSteel, { parent: chassisPivot });

    const anchorLight = makeMesh('masthead_anchor_light', makeRoundedBox(0.065 * S, 0.11 * S, 0.065 * S, 0.024 * S, 2, 2.2), matWarmGlow, false);
    anchorLight.position.set(0, L.yMastTop + 0.05 * S, L.zMast);
    chassisPivot.add(anchorLight);

    const pennantPivot = markNamedPart(mountPivotAtLocal('pennant_pivot', chassisPivot, [0, L.yMastTop + 0.11 * S, L.zMast], {
        role: 'wind_vane', axes: ['y'], limitsDeg: { y: [-180, 180] }, idleMotion: { swayAmpDeg: 18, swayHz: 0.9 }
    }));
    const pennantOffset = makeOffsetGroup(pennantPivot, 'pennant_offset', { rot: [0, sailTrim * 0.5, 0] });
    const pennantGeo = makeLoftSurface(
        [[0, 0, 0], [0.02 * S, 0.02 * S, -0.24 * S], [-0.01 * S, 0.01 * S, -0.46 * S]],
        [
            { t: 0, profile: 'rect', scaleX: 0.012 * S, scaleY: 0.14 * S },
            { t: 0.5, profile: 'rect', scaleX: 0.010 * S, scaleY: 0.09 * S },
            { t: 1, profile: 'rect', scaleX: 0.008 * S, scaleY: 0.02 * S }
        ],
        { tubularSeg: 6, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    pennantOffset.add(makeMesh('masthead_burgee_pennant', pennantGeo, matBuoy));
    pennantGeo.dispose();

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.yBoom, L.zMast - L.rMastBase * 0.8], {
        role: 'sail_boom', axes: ['y'], limitsDeg: { y: [-68, 68] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [0, sailTrim * 0.65, 0] });

    const boomGeo = makeLatheProfile([
        [0, 0], [L.rBoom, 0], [L.rBoom * 0.96, L.boomLen * 0.5], [L.rBoom * 0.80, L.boomLen], [0, L.boomLen + 0.02 * S]
    ], 10);
    boomGeo.rotateX(-Math.PI * 0.5);
    boomOffset.add(markNamedPart(makeMesh('main_boom_spar', boomGeo, matSteel)));
    boomGeo.dispose();

    const gooseneck = makeMesh('boom_gooseneck', makeRoundedBox(0.095 * S, 0.095 * S, 0.12 * S, 0.018 * S, 1, 2.4), matBrass);
    gooseneck.position.set(0, 0, 0.02 * S);
    boomOffset.add(gooseneck);

    makeStrutBetween('boom_vang_strut', [0, -0.34 * S, 0.02 * S], [0, -0.02 * S, -0.64 * S], 0.016 * S, matBrass, { parent: boomOffset });

    const billowSgn = sailTrim >= 0 ? 1 : -1;
    const mainSailPts = [
        [0, 0.05 * S, -0.04 * S],
        [0, L.mainsailH * 0.34, -0.04 * S],
        [0, L.mainsailH * 0.68, -0.04 * S],
        [0, L.mainsailH, -0.04 * S]
    ];
    const mainSailStations = [
        { t: 0.00, profile: makeCamberedSailProfile(L.boomLen * 0.94, 0.24 * S, 0.014 * S, billowSgn) },
        { t: 0.34, profile: makeCamberedSailProfile(L.boomLen * 0.68, 0.28 * S, 0.013 * S, billowSgn) },
        { t: 0.68, profile: makeCamberedSailProfile(L.boomLen * 0.38, 0.18 * S, 0.012 * S, billowSgn) },
        { t: 1.00, profile: makeCamberedSailProfile(0.14 * S, 0.04 * S, 0.010 * S, billowSgn) }
    ];
    const mainSailGeo = makeLoftSurface(mainSailPts, mainSailStations, {
        tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: false
    });
    boomOffset.add(markNamedPart(makeMesh('mainsail_canvas', mainSailGeo, matSail)));
    mainSailGeo.dispose();

    const stripeBandPts = [
        [0, L.mainsailH * 0.42, -0.04 * S],
        [0, L.mainsailH * 0.50, -0.04 * S]
    ];
    const stripeBandGeo = makeLoftSurface(stripeBandPts, [
        { t: 0, profile: makeCamberedSailProfile(L.boomLen * 0.60, 0.255 * S, 0.019 * S, billowSgn) },
        { t: 1, profile: makeCamberedSailProfile(L.boomLen * 0.52, 0.235 * S, 0.019 * S, billowSgn) }
    ], { tubularSeg: 4, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, -1] });
    boomOffset.add(makeMesh('mainsail_regatta_stripe', stripeBandGeo, matSailStripe));
    stripeBandGeo.dispose();

    const zForeTack = hasJibSail ? L.zBow + L.bowspritLen * 0.88 : L.zBow - 0.06 * S;
    const yForeTack = hasJibSail ? L.yDeck + 0.26 * S : L.yDeck + 0.20 * S;
    makeStrutBetween('forestay_cable', [0, L.yMastTop - 0.28 * S, L.zMast + 0.04 * S], [0, yForeTack, zForeTack], 0.008 * S, matSteel, { parent: chassisPivot });

    if (hasJibSail) {
        const spritGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.042 * S, L.bowspritLen * 0.5], [0.032 * S, L.bowspritLen], [0, L.bowspritLen + 0.02 * S]
        ], 10);
        spritGeo.rotateX(Math.PI * 0.5);
        const bowsprit = markNamedPart(makeMesh('bow_sprit_spar', spritGeo, matDarkWood));
        bowsprit.position.set(0, L.yDeck + 0.20 * S, L.zBow - 0.16 * S);
        bowsprit.rotation.x = -0.08;
        chassisPivot.add(bowsprit);
        spritGeo.dispose();

        const jibHeadY = L.yMastTop - 0.34 * S;
        const jibHeadZ = L.zMast + 0.08 * S;
        const jibBaseChord = (zForeTack - jibHeadZ) * 0.84;
        const jibPts = [
            [0, yForeTack + 0.04 * S, zForeTack - 0.04 * S],
            [0, yForeTack + (jibHeadY - yForeTack) * 0.34, zForeTack + (jibHeadZ - zForeTack) * 0.34],
            [0, yForeTack + (jibHeadY - yForeTack) * 0.68, zForeTack + (jibHeadZ - zForeTack) * 0.68],
            [0, jibHeadY, jibHeadZ]
        ];
        const jibStations = [
            { t: 0.00, profile: makeCamberedSailProfile(jibBaseChord, 0.20 * S, 0.012 * S, billowSgn) },
            { t: 0.34, profile: makeCamberedSailProfile(jibBaseChord * 0.64, 0.22 * S, 0.011 * S, billowSgn) },
            { t: 0.68, profile: makeCamberedSailProfile(jibBaseChord * 0.30, 0.12 * S, 0.010 * S, billowSgn) },
            { t: 1.00, profile: makeCamberedSailProfile(0.08 * S, 0.03 * S, 0.008 * S, billowSgn) }
        ];
        const jibGeo = makeLoftSurface(jibPts, jibStations, {
            tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: false
        });
        chassisPivot.add(markNamedPart(makeMesh('jib_foresail_canvas', jibGeo, matSail)));
        jibGeo.dispose();

        makeStrutBetween(
            'jib_sheet_line',
            [billowSgn * 0.14 * S, yForeTack + 0.08 * S, zForeTack - jibBaseChord],
            [billowSgn * L.halfBeam * 0.76, L.yDeck + 0.10 * S, L.cockpitMidZ + 0.28 * S],
            0.007 * S, matRope, { parent: chassisPivot }
        );
    } else {
        const anchorShank = makeMesh('foredeck_anchor_shank', makeRoundedBox(0.05 * S, 0.04 * S, 0.38 * S, 0.01 * S, 1, 2.4), matDarkIron);
        anchorShank.position.set(0, L.yDeck + 0.18 * S, L.halfL * 0.74);
        const anchorFluke = makeMesh('foredeck_anchor_fluke', makeRoundedBox(0.28 * S, 0.04 * S, 0.08 * S, 0.012 * S, 1, 2.4), matDarkIron);
        anchorFluke.position.set(0, L.yDeck + 0.18 * S, L.halfL * 0.68);
        chassisPivot.add(anchorShank, anchorFluke);
    }

    mountSurfaceDecal('decal_transom_nameplate', hullMesh, sternNameMat, [0.74 * S, 0.24 * S], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.16 * S]
    });
    mountSurfaceDecal('decal_bow_number_l', hullMesh, bowBadgeMat, [0.58 * S, 0.20 * S], {
        face: '+x', surfaceOffset: 0.005, offsetUV: [L.halfL * 0.44, 0.14 * S], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_bow_number_r', hullMesh, bowBadgeMat, [0.58 * S, 0.20 * S], {
        face: '-x', surfaceOffset: 0.005, offsetUV: [-L.halfL * 0.44, 0.14 * S], conformToSurface: 'auto'
    });

    addSocket('driver_seat', chassisPivot, [-0.36 * S, L.yCockpitFloor + 0.32 * S, helmPedestalZ - 0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [L.halfBeam * 0.48, L.yCockpitFloor + 0.32 * S, cockCenterZ + 0.08 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-L.halfBeam * 0.48, L.yCockpitFloor + 0.32 * S, cockCenterZ + 0.22 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });

    addCollider({
        name: 'col_hull_body', type: 'box', parentNode: chassisPivot,
        center: [0, L.yBelly + (L.yCabinTop - L.yBelly) * 0.5, 0],
        halfExtents: [L.halfBeam, (L.yCabinTop - L.yBelly) * 0.5, L.halfL],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_keel_fin', type: 'box', parentNode: chassisPivot,
        center: [0, L.keelH * 0.5, -0.06 * S],
        halfExtents: [0.14 * S, L.keelH * 0.5, 0.62 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_mast_rig', type: 'capsule', parentNode: chassisPivot,
        center: [0, L.yCabinTop + L.mastH * 0.48, L.zMast],
        radius: 0.22 * S, height: L.mastH, axis: 'y',
        layer: 'vehicle'
    });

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
            wheelRadius: Number(L.rHelm.toFixed(4)),
            wheelbase: Number(L.length.toFixed(4)),
            envelopeLength: Number(L.length.toFixed(4)),
            cabinClearance: Number(L.cabinH.toFixed(4))
        }
    });
}