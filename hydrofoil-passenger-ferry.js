// Asset: hydrofoil_passenger_ferry | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Stylized Hero Maritime Transit
export const meta = {
    id: 'hydrofoil_passenger_ferry',
    name: 'Hydrofoil Passenger Ferry',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'passenger_transit', 'articulated_hydrofoils', 'openable_gangway'],
    sceneTags: ['vehicle', 'ferry', 'hydrofoil', 'watercraft', 'maritime', 'airport_port', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_express', options: ['coastal_express', 'nordic_emerald', 'sunset_catamaran'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 7.6, min: 6.4, max: 8.8, step: 0.4 },
        hasUpperSunDeck: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coastal Express', values: { colorway: 'coastal_express', accentColor: '', hullLength: 7.6, hasUpperSunDeck: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shuttle', values: { colorway: 'sunset_catamaran', accentColor: '', hullLength: 6.4, hasUpperSunDeck: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Boarding Open', values: { colorway: 'coastal_express', accentColor: '', hullLength: 8.8, hasUpperSunDeck: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Crossing', values: { colorway: 'nordic_emerald', accentColor: '#00E5FF', hullLength: 7.2, hasUpperSunDeck: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aero Coupe Open', values: { colorway: 'sunset_catamaran', accentColor: '#FF9E2C', hullLength: 8.0, hasUpperSunDeck: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_tugboat', 'floating_ferry_terminal_pier', 'port_radar_lighthouse', 'harbor_pilot_boat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLoftSurface, makeTaperedTube, makeLatheProfile,
        makeRecessedPanel, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_express', 'nordic_emerald', 'sunset_catamaran'], 'coastal_express');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 6.4, 8.8, 7.6);
    const hasUpperSunDeck = options.hasUpperSunDeck !== undefined ? Boolean(options.hasUpperSunDeck) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasUpperSunDeck, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coastal_express: { hull: '#F2F6FA', lower: '#1E3A5F', stripe: '#2F6FD6', seat: '#2D6A9F', trim: '#2A313C', light: '#00E5FF' },
        nordic_emerald: { hull: '#EEF4F1', lower: '#1C3B34', stripe: '#2B8A6E', seat: '#2A6F5B', trim: '#242D2B', light: '#00E5FF' },
        sunset_catamaran: { hull: '#FFF6E8', lower: '#3D2736', stripe: '#E05A3F', seat: '#C94A38', trim: '#2E262B', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_express;
    const lightHex = resolveHex(accentColor, pal.light);

    const hLen = hullLength * S;
    const halfL = hLen * 0.5;
    const beam = 2.64 * S;
    const halfW = beam * 0.5;
    const foilKeelY = 0.08 * S;
    const hullKeelY = 0.74 * S;
    const deckY = 1.44 * S;
    const cabinH = 1.16 * S;
    const cabinRoofY = deckY + cabinH;
    const cabinFrontZ = halfL * 0.44;
    const cabinRearZ = -halfL * 0.68;
    const cabinHalfW = halfW * 0.80;
    const bowFoilZ = halfL * 0.36;
    const sternFoilZ = -halfL * 0.76;

    const L = strictLayout({
        S, hLen, halfL, beam, halfW,
        foilKeelY, hullKeelY, deckY, cabinH, cabinRoofY,
        cabinFrontZ, cabinRearZ, cabinHalfW,
        bowFoilZ, sternFoilZ,
        bowFoilSpan: beam * 1.18,
        sternFoilSpan: beam * 0.84,
        rProp: 0.16 * S,
        rStrut: 0.055 * S,
        rRail: 0.022 * S,
        rBuoy: 0.21 * S,
        rHelm: 0.16 * S,
        doorFrontZ: cabinRearZ + 1.08 * S,
        doorRearZ: cabinRearZ + 0.18 * S
    });

    const matHull = makeMat('mat_ferry_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.22, metalness: 0.10, hdrClearcoat: 0.78, weathering: roleProfile.weatheringPreset
    });
    const matLower = makeMat('mat_ferry_lower', 'secondary_trim', {
        color: pal.lower, roughness: 0.68, metalness: 0.06, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_ferry_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.28, metalness: 0.12, hdrClearcoat: 0.65
    });
    const matTeak = makeMat('mat_ferry_teak', 'wood_natural', {
        color: '#A87444', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matRubber = makeMat('mat_ferry_rubber', 'secondary_trim', {
        color: '#232830', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_ferry_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_ferry_steel', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFoil = makeMat('mat_ferry_foil', 'metal_hardware', {
        color: '#465260', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_ferry_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_ferry_glass', 'glass_clear', {
        color: '#7CCCE8', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.50,
        side: THREE.FrontSide, depthWrite: false
    });
    const matSeat = makeMat('mat_ferry_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSafety = makeMat('mat_ferry_safety', 'cloth_accent', {
        color: '#FF5A2C', roughness: 0.44, metalness: 0.04
    });
    const matAccentGlow = makeMat('mat_ferry_glow', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_ferry_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_ferry_nav_green', 'emissive_core', {
        color: '#2EE57D', roughness: 0.16, metalness: 0.04,
        emissive: '#2EE57D', emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: '#2EE57D', dayEmissiveIntensity: 0.35,
        nightEmissive: '#2EE57D', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matCabinWarm = makeMat('mat_ferry_warm', 'emissive_core', {
        color: '#FFE6B0', roughness: 0.18, metalness: 0.04,
        emissive: '#FFB347', emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: '#FFB347', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFB347', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const decalSideLivery = makeCanvasDecal('decal_ferry_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.18, w, h * 0.22);
        ctx.fillStyle = pal.lower;
        ctx.fillRect(0, h * 0.44, w, h * 0.10);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('HYDRO-01 EXPRESS', w * 0.06, h * 0.74, w * 0.72);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.88, h * 0.72, h * 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.865, h * 0.58, w * 0.03, h * 0.28);
    }, { width: 512, height: 128, roughness: 0.30, transparent: true });

    const decalTransom = makeCanvasDecal('decal_ferry_transom', (ctx, w, h) => {
        ctx.fillStyle = '#192638';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HF-01 · EXPRESS', w * 0.5, h * 0.42, w * 0.86);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MARITIME TRANSIT', w * 0.5, h * 0.74, w * 0.82);
    }, { width: 512, height: 160, roughness: 0.36, transparent: false });

    const decalRadarHud = makeCanvasDecal('decal_ferry_ecdis', (ctx, w, h) => {
        ctx.fillStyle = '#0B1A28';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        for (const r of [0.16, 0.28, 0.40]) {
            ctx.beginPath();
            ctx.arc(w * 0.32, h * 0.5, h * r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = '#2EE57D';
        ctx.fillRect(w * 0.62, h * 0.20, w * 0.30, h * 0.12);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('38.4 KN', w * 0.62, h * 0.54, w * 0.32);
        ctx.fillText('FOIL OK', w * 0.62, h * 0.76, w * 0.32);
    }, {
        width: 256, height: 128, roughness: 0.14, transparent: false,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_express;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_ferry_hull) matByName.mat_ferry_hull.color.set(p.hull);
        if (matByName.mat_ferry_lower) matByName.mat_ferry_lower.color.set(p.lower);
        if (matByName.mat_ferry_stripe) matByName.mat_ferry_stripe.color.set(p.stripe);
        if (matByName.mat_ferry_seat) matByName.mat_ferry_seat.color.set(p.seat);
        if (matByName.mat_ferry_trim) matByName.mat_ferry_trim.color.set(p.trim);
        if (matByName.mat_ferry_glow) {
            matByName.mat_ferry_glow.color.set(lx);
            setDayEmissive(matByName.mat_ferry_glow, lx, 0.28);
            setNightEmissive(matByName.mat_ferry_glow, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Primary V-Chine Aerodynamic Marine Hull (makeLoftSurface along +Z)
    const hullProfile = (hw, chineW, keelY, chineY, deckTopY) => [
        [0, keelY],
        [chineW, chineY],
        [hw, deckTopY - 0.16 * S],
        [hw * 0.96, deckTopY],
        [0, deckTopY + 0.03 * S],
        [-hw * 0.96, deckTopY],
        [-hw, deckTopY - 0.16 * S],
        [-chineW, chineY]
    ];
    const sRear = hullProfile(L.halfW * 0.88, L.halfW * 0.72, L.hullKeelY + 0.06 * S, L.hullKeelY + 0.26 * S, L.deckY);
    const sMid = hullProfile(L.halfW, L.halfW * 0.82, L.hullKeelY, L.hullKeelY + 0.22 * S, L.deckY + 0.02 * S);
    const sFwd = hullProfile(L.halfW * 0.84, L.halfW * 0.60, L.hullKeelY + 0.04 * S, L.hullKeelY + 0.30 * S, L.deckY + 0.08 * S);
    const sBow = hullProfile(L.halfW * 0.34, L.halfW * 0.18, L.hullKeelY + 0.20 * S, L.hullKeelY + 0.50 * S, L.deckY + 0.18 * S);
    const sTip = hullProfile(0.06 * S, 0.03 * S, L.hullKeelY + 0.48 * S, L.hullKeelY + 0.72 * S, L.deckY + 0.22 * S);

    const hullPath = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.35],
        [0, 0, L.halfL * 0.28],
        [0, 0, L.halfL * 0.74],
        [0, 0, L.halfL]
    ];
    const hullGeo = makeLoftSurface(hullPath, [
        { t: 0.0, profile: sRear },
        { t: 0.34, profile: sMid },
        { t: 0.66, profile: sFwd },
        { t: 0.88, profile: sBow },
        { t: 1.0, profile: sTip }
    ], { tubularSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const hullMesh = markNamedPart(makeMesh('ferry_main_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Lower Anti-Fouling Keel Belly Skirt
    const lowerProfile = (hw, keelY, topY) => [
        [0, keelY],
        [hw, topY],
        [hw * 0.94, topY + 0.05 * S],
        [0, topY + 0.06 * S],
        [-hw * 0.94, topY + 0.05 * S],
        [-hw, topY]
    ];
    const lowerGeo = makeLoftSurface(hullPath, [
        { t: 0.0, profile: lowerProfile(L.halfW * 0.73, L.hullKeelY + 0.04 * S, L.hullKeelY + 0.25 * S) },
        { t: 0.34, profile: lowerProfile(L.halfW * 0.83, L.hullKeelY - 0.02 * S, L.hullKeelY + 0.21 * S) },
        { t: 0.66, profile: lowerProfile(L.halfW * 0.61, L.hullKeelY + 0.02 * S, L.hullKeelY + 0.29 * S) },
        { t: 0.88, profile: lowerProfile(L.halfW * 0.19, L.hullKeelY + 0.18 * S, L.hullKeelY + 0.48 * S) },
        { t: 1.0, profile: lowerProfile(0.035 * S, L.hullKeelY + 0.46 * S, L.hullKeelY + 0.70 * S) }
    ], { tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    chassisPivot.add(markNamedPart(makeMesh('ferry_lower_keel', lowerGeo, matLower)));
    lowerGeo.dispose();

    // Gunwale Rubber Rub-Rails & Bow Bumper
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * L.halfW * 0.89, L.deckY - 0.08 * S, -L.halfL + 0.04 * S],
            [sgn * (L.halfW + 0.02 * S), L.deckY - 0.06 * S, -L.halfL * 0.20],
            [sgn * (L.halfW * 0.86 + 0.02 * S), L.deckY, L.halfL * 0.30],
            [sgn * (L.halfW * 0.36 + 0.02 * S), L.deckY + 0.10 * S, L.halfL * 0.76],
            [sgn * 0.05 * S, L.deckY + 0.15 * S, L.halfL + 0.02 * S]
        ];
        const railGeo = makeTaperedTube(railPts, [0.055 * S, 0.062 * S, 0.058 * S, 0.050 * S, 0.045 * S], 18, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`rub_rail_${tag}`, railGeo, matRubber));
        railGeo.dispose();
    }
    const bowBumper = makeMesh('bow_rubber_bumper', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.22 * S, 0.045 * S, 2, 2.4)), matRubber);
    bowBumper.position.set(0, L.deckY + 0.06 * S, L.halfL - 0.02 * S);
    chassisPivot.add(bowBumper);

    // Teak Walkaround Deck Surface (stepped cleanly above hull top)
    const aftDeck = makeMesh('aft_teak_deck', makeRoundedBox(L.beam * 0.82, 0.05 * S, L.halfL * 0.34, 0.014 * S, 2, 2.4), matTeak);
    aftDeck.position.set(0, L.deckY + 0.04 * S, -L.halfL + L.halfL * 0.19);
    const foreDeck = makeMesh('fore_teak_deck', makeRoundedBox(L.beam * 0.56, 0.05 * S, L.halfL * 0.42, 0.018 * S, 2, 2.4), matTeak);
    foreDeck.position.set(0, L.deckY + 0.09 * S, L.cabinFrontZ + L.halfL * 0.24);
    foreDeck.rotation.x = -0.055;
    chassisPivot.add(aftDeck, foreDeck);

    // Mooring Cleats (4x) & Foredeck Anchor Hatch
    for (const [cz, cx] of [[L.halfL * 0.62, L.halfW * 0.42], [-L.halfL * 0.88, L.halfW * 0.74]]) {
        for (const sgn of [-1, 1]) {
            const tag = `${cz > 0 ? 'f' : 'r'}_${sgn > 0 ? 'l' : 'r'}`;
            const cleatBase = makeMesh(`cleat_base_${tag}`, makeRoundedBox(0.08 * S, 0.06 * S, 0.18 * S, 0.012 * S, 1, 2.4), matSteel);
            cleatBase.position.set(sgn * cx, L.deckY + (cz > 0 ? 0.12 : 0.07) * S, cz);
            const cleatHorn = makeMesh(`cleat_horn_${tag}`, makeRoundedBox(0.06 * S, 0.045 * S, 0.28 * S, 0.012 * S, 1, 2.4), matSteel);
            cleatHorn.position.set(sgn * cx, L.deckY + (cz > 0 ? 0.17 : 0.12) * S, cz);
            chassisPivot.add(cleatBase, cleatHorn);
        }
    }
    const anchorHatch = makeMesh('foredeck_anchor_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.07 * S, 0.42 * S, 0.02 * S, 2, 2.4)), matSteel);
    anchorHatch.position.set(0, L.deckY + 0.14 * S, L.halfL * 0.66);
    chassisPivot.add(anchorHatch);

    // 2. Hydrofoil Wing Substructure (Bow V-Foil + Stern Articulated T-Foil + Twin Propellers)
    const bowFoilHalfSpan = L.bowFoilSpan * 0.5;
    const bowFoilGeo = makeLoftSurface([
        [-bowFoilHalfSpan, L.foilKeelY + 0.18 * S, L.bowFoilZ - 0.28 * S],
        [-bowFoilHalfSpan * 0.45, L.foilKeelY + 0.04 * S, L.bowFoilZ - 0.08 * S],
        [0, L.foilKeelY, L.bowFoilZ + 0.04 * S],
        [bowFoilHalfSpan * 0.45, L.foilKeelY + 0.04 * S, L.bowFoilZ - 0.08 * S],
        [bowFoilHalfSpan, L.foilKeelY + 0.18 * S, L.bowFoilZ - 0.28 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.34 * S },
        { t: 0.25, profile: 'airfoil', thickness: 0.082 * S, chord: 0.48 * S },
        { t: 0.5, profile: 'airfoil', thickness: 0.095 * S, chord: 0.54 * S },
        { t: 0.75, profile: 'airfoil', thickness: 0.082 * S, chord: 0.48 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.34 * S }
    ], { tubularSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    chassisPivot.add(markNamedPart(makeMesh('hydrofoil_bow_wing', bowFoilGeo, matFoil)));
    bowFoilGeo.dispose();

    // Central Bow Foil Torpedo Pod (watertight lathe)
    const bowPodGeo = makeLatheProfile([
        [0, -0.44 * S], [0.06 * S, -0.34 * S], [0.11 * S, -0.10 * S],
        [0.115 * S, 0.16 * S], [0.08 * S, 0.36 * S], [0, 0.46 * S]
    ], 12);
    bowPodGeo.rotateX(Math.PI * 0.5);
    const bowPod = makeMesh('hydrofoil_bow_pod', bowPodGeo, matStripe);
    bowPod.position.set(0, L.foilKeelY + 0.02 * S, L.bowFoilZ);
    chassisPivot.add(bowPod);
    bowPodGeo.dispose();

    // Bow Surface-Piercing Foil Struts & Wingtip Winglets
    makeStrutBetween('bow_foil_strut_center', [0, L.foilKeelY + 0.02 * S, L.bowFoilZ], [0, L.hullKeelY + 0.16 * S, L.bowFoilZ + 0.10 * S], [0.068 * S, 0.075 * S], matFoil, { embed: 0.04 * S, parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `bow_foil_strut_${tag}`,
            [sgn * bowFoilHalfSpan * 0.68, L.foilKeelY + 0.09 * S, L.bowFoilZ - 0.14 * S],
            [sgn * L.halfW * 0.66, L.hullKeelY + 0.24 * S, L.bowFoilZ + 0.04 * S],
            [L.rStrut, L.rStrut * 1.15], matFoil, { embed: 0.045 * S, parent: chassisPivot }
        );
        const winglet = makeMesh(`bow_winglet_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.28 * S, 0.34 * S, 0.012 * S, 2, 2.4)), matStripe);
        winglet.position.set(sgn * (bowFoilHalfSpan - 0.02 * S), L.foilKeelY + 0.28 * S, L.bowFoilZ - 0.28 * S);
        winglet.rotation.z = -sgn * 0.18;
        chassisPivot.add(winglet);
    }

    // Articulated Stern Stabilizer Foil Pivot + Twin Hydraulic Trim Pistons
    const sternFoilPivot = markNamedPart(mountPivotAtLocal('foil_stern_pivot', chassisPivot, [0, L.foilKeelY + 0.06 * S, L.sternFoilZ], {
        role: 'hydrofoil_trim', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 15] }
    }));
    const sternFoilOffset = makeOffsetGroup(sternFoilPivot, 'foil_stern_offset', { rot: [openAmount * -0.14, 0, 0] });
    const sternHalfSpan = L.sternFoilSpan * 0.5;
    const sternFoilGeo = makeLoftSurface([
        [-sternHalfSpan, 0.06 * S, -0.10 * S],
        [0, 0, 0.02 * S],
        [sternHalfSpan, 0.06 * S, -0.10 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.28 * S },
        { t: 0.5, profile: 'airfoil', thickness: 0.072 * S, chord: 0.42 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.28 * S }
    ], { tubularSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    sternFoilOffset.add(markNamedPart(makeMesh('hydrofoil_stern_wing', sternFoilGeo, matFoil)));
    sternFoilGeo.dispose();

    // Stern Foil Main Struts & Twin Propulsion Pods + Spinning Brass Propellers
    const propPodGeo = makeLatheProfile([
        [0, -0.34 * S], [0.065 * S, -0.26 * S], [0.095 * S, -0.05 * S],
        [0.095 * S, 0.20 * S], [0.06 * S, 0.34 * S], [0, 0.40 * S]
    ], 12);
    propPodGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.halfW * 0.44;
        makeStrutBetween(`stern_foil_strut_${tag}`, [px, L.foilKeelY + 0.08 * S, L.sternFoilZ], [px * 1.05, L.hullKeelY + 0.20 * S, L.sternFoilZ + 0.14 * S], [L.rStrut, L.rStrut * 1.1], matFoil, { embed: 0.04 * S, parent: chassisPivot });
        const pod = makeMesh(`propulsion_pod_${tag}`, propPodGeo, matLower);
        pod.position.set(px, L.foilKeelY + 0.08 * S, L.sternFoilZ);
        chassisPivot.add(pod);

        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${tag}_pivot`, chassisPivot, [px, L.foilKeelY + 0.08 * S, L.sternFoilZ - 0.36 * S], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        const propHubGeo = makeLatheProfile([[0, -0.06 * S], [0.045 * S, -0.03 * S], [0.052 * S, 0.04 * S], [0, 0.07 * S]], 10);
        propHubGeo.rotateX(Math.PI * 0.5);
        propPivot.add(makeMesh(`prop_hub_${tag}`, propHubGeo, matBrass));
        propHubGeo.dispose();

        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, makeRoundedBox(0.055 * S, L.rProp, 0.018 * S, 0.006 * S, 1, 2.4), matBrass);
            blade.position.set(Math.cos(ang) * L.rProp * 0.52, Math.sin(ang) * L.rProp * 0.52, 0);
            blade.rotation.z = ang - Math.PI * 0.5;
            blade.rotation.y = 0.38;
            propPivot.add(blade);
        }

        // Hydraulic Trim Actuator Piston (look_at_pair bridging hull transom to stern foil)
        buildTelescopingPiston(
            `trim_piston_${tag}`,
            chassisPivot, [px * 0.85, L.hullKeelY + 0.16 * S, -L.halfL + 0.10 * S],
            sternFoilOffset, [px * 0.85, 0.05 * S, -0.14 * S],
            [0.026 * S, 0.016 * S], { cylinder: matTrim, rod: matSteel }, { maxStrokeRatio: 1.6 }
        );
    }
    propPodGeo.dispose();

    // Articulated Centerline Marine Rudder
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.foilKeelY + 0.36 * S, -L.halfL + 0.06 * S], {
        role: 'marine_rudder', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderGeo = makeLoftSurface([
        [0, -0.28 * S, -0.06 * S],
        [0, 0.36 * S, 0.02 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.28 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.058 * S, chord: 0.36 * S }
    ], { tubularSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    rudderPivot.add(markNamedPart(makeMesh('rudder_blade', rudderGeo, matStripe)));
    rudderGeo.dispose();

    // Stern Waterjet Nozzles & Service Ladder
    const jetGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.095 * S, 0.22 * S], [0.075 * S, 0.22 * S], [0, 0.16 * S]], 12);
    jetGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jet = makeMesh(`waterjet_nozzle_${tag}`, jetGeo, matSteel);
        jet.position.set(sgn * 0.42 * S, L.hullKeelY + 0.38 * S, -L.halfL - 0.02 * S);
        chassisPivot.add(jet);
    }
    jetGeo.dispose();

    // 3. Main Passenger Cabin Superstructure (Open-Pillar 3-Sided Glazed Saloon + Wheelhouse)
    const cabinLen = L.cabinFrontZ - L.cabinRearZ;
    const cabinMidZ = (L.cabinFrontZ + L.cabinRearZ) * 0.5;
    const cabinWallH = 0.44 * S;
    const windowH = L.cabinH - cabinWallH - 0.12 * S;
    const windowMidY = L.deckY + cabinWallH + windowH * 0.5;

    // Cabin Floor & Lower Side Coaming Walls (Port Solid, Starboard Split Around Boarding Alcove)
    const cabinFloor = makeMesh('cabin_interior_floor', makeRoundedBox(L.cabinHalfW * 1.94, 0.06 * S, cabinLen * 0.98, 0.014 * S, 2, 2.4), matTrim);
    cabinFloor.position.set(0, L.deckY + 0.05 * S, cabinMidZ);
    cabinFloor.userData.aoOccluder = false;
    chassisPivot.add(cabinFloor);

    // Port Lower Cabin Wall
    const portWall = makeMesh('cabin_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, cabinWallH, cabinLen, 0.02 * S, 2, 2.4)), matHull);
    portWall.position.set(L.cabinHalfW, L.deckY + cabinWallH * 0.5 + 0.02 * S, cabinMidZ);
    chassisPivot.add(portWall);

    // Starboard Lower Cabin Wall (Forward of Boarding Door)
    const stbdFwdLen = L.cabinFrontZ - L.doorFrontZ;
    const stbdFwdWall = makeMesh('cabin_wall_r_fwd', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, cabinWallH, stbdFwdLen, 0.02 * S, 2, 2.4)), matHull);
    stbdFwdWall.position.set(-L.cabinHalfW, L.deckY + cabinWallH * 0.5 + 0.02 * S, L.doorFrontZ + stbdFwdLen * 0.5);
    chassisPivot.add(stbdFwdWall);

    // Starboard Recessed Boarding Alcove + Articulated Boarding Door & Fold-Down Gangway
    const doorLen = L.doorFrontZ - L.doorRearZ;
    const doorMidZ = (L.doorFrontZ + L.doorRearZ) * 0.5;
    const alcove = makeMesh('boarding_alcove_r', makeRecessedPanel(0.22 * S, L.cabinH - 0.10 * S, doorLen, 0.04 * S, 0.16 * S, 0.012 * S, { upAxis: '-x' }), matTrim);
    alcove.position.set(-L.cabinHalfW + 0.04 * S, L.deckY + (L.cabinH - 0.06 * S) * 0.5, doorMidZ);
    chassisPivot.add(alcove);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', chassisPivot, [-L.cabinHalfW - 0.02 * S, L.deckY + 0.08 * S, L.doorFrontZ], {
        role: 'boarding_door', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 95] }
    }));
    const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, openAmount * 1.25, 0] });
    const doorLower = makeMesh('boarding_door_panel_r', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, cabinWallH - 0.04 * S, doorLen - 0.04 * S, 0.016 * S, 2, 2.4)), matStripe);
    doorLower.position.set(0, (cabinWallH - 0.04 * S) * 0.5, -doorLen * 0.5);
    const doorGlass = makeMesh('boarding_door_glass_r', makeRoundedBox(0.03 * S, windowH * 0.86, doorLen - 0.14 * S, 0.008 * S, 1, 2.4), matGlass, false);
    doorGlass.position.set(0, cabinWallH + windowH * 0.44, -doorLen * 0.5);
    doorGlass.userData.aoOccluder = false;
    const doorFrameTop = makeMesh('boarding_door_header_r', makeRoundedBox(0.075 * S, 0.08 * S, doorLen - 0.04 * S, 0.012 * S, 1, 2.4), matTrim);
    doorFrameTop.position.set(0, L.cabinH - 0.16 * S, -doorLen * 0.5);
    const doorHandle = makeMesh('boarding_door_handle_r', makeRoundedBox(0.04 * S, 0.16 * S, 0.04 * S, 0.008 * S, 1, 2.4), matSteel);
    doorHandle.position.set(-0.05 * S, cabinWallH * 0.85, -doorLen + 0.14 * S);
    doorROffset.add(doorLower, doorGlass, doorFrameTop, doorHandle);

    // Aft Cabin Bulkhead Wall with Rear Companionway Window
    const aftBulkhead = makeMesh('cabin_bulkhead_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 2.02, cabinWallH, 0.12 * S, 0.02 * S, 2, 2.4)), matHull);
    aftBulkhead.position.set(0, L.deckY + cabinWallH * 0.5 + 0.02 * S, L.cabinRearZ);
    const rearGlass = makeMesh('cabin_rear_glass', makeRoundedBox(L.cabinHalfW * 1.56, windowH * 0.82, 0.035 * S, 0.008 * S, 1, 2.4), matGlass, false);
    rearGlass.position.set(0, windowMidY, L.cabinRearZ + 0.02 * S);
    rearGlass.userData.aoOccluder = false;
    chassisPivot.add(aftBulkhead, rearGlass);

    // Forward Sloped Wheelhouse Nose Brow & Panoramic 3-Sided Glazing
    const fwdDashBulkhead = makeMesh('wheelhouse_front_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.94, cabinWallH + 0.04 * S, 0.24 * S, 0.04 * S, 2, 2.4)), matHull);
    fwdDashBulkhead.position.set(0, L.deckY + cabinWallH * 0.5 + 0.04 * S, L.cabinFrontZ + 0.08 * S);
    fwdDashBulkhead.rotation.x = -0.22;
    chassisPivot.add(fwdDashBulkhead);

    const windshield = makeMesh('wheelhouse_windshield', makeRoundedBox(L.cabinHalfW * 1.76, windowH * 1.06, 0.04 * S, 0.012 * S, 2, 2.4), matGlass, false);
    windshield.position.set(0, windowMidY + 0.02 * S, L.cabinFrontZ - 0.04 * S);
    windshield.rotation.x = -0.34;
    windshield.userData.aoOccluder = false;
    chassisPivot.add(windshield);

    // Side Panoramic Glass & Structural Window Mullions (Port & Starboard)
    const portGlass = makeMesh('cabin_side_glass_l', makeRoundedBox(0.035 * S, windowH * 0.90, cabinLen * 0.88, 0.008 * S, 1, 2.4), matGlass, false);
    portGlass.position.set(L.cabinHalfW - 0.02 * S, windowMidY, cabinMidZ - 0.08 * S);
    portGlass.userData.aoOccluder = false;
    const stbdGlass = makeMesh('cabin_side_glass_r', makeRoundedBox(0.035 * S, windowH * 0.90, stbdFwdLen * 0.88, 0.008 * S, 1, 2.4), matGlass, false);
    stbdGlass.position.set(-L.cabinHalfW + 0.02 * S, windowMidY, L.doorFrontZ + stbdFwdLen * 0.48);
    stbdGlass.userData.aoOccluder = false;
    chassisPivot.add(portGlass, stbdGlass);

    const pillarCount = 4;
    for (let i = 0; i <= pillarCount; i++) {
        const u = i / pillarCount;
        const pz = L.cabinRearZ + u * (cabinLen - 0.24 * S);
        const topZ = i === pillarCount ? pz - 0.24 * S : pz;
        for (const sgn of [-1, 1]) {
            const tag = `${sgn > 0 ? 'l' : 'r'}_${i}`;
            makeStrutBetween(
                `cabin_pillar_${tag}`,
                [sgn * (L.cabinHalfW + 0.01 * S), L.deckY + cabinWallH - 0.02 * S, pz],
                [sgn * (L.cabinHalfW * 0.92), L.cabinRoofY - 0.04 * S, topZ],
                0.042 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot }
            );
        }
    }
    // Center Windshield Mullion
    makeStrutBetween('windshield_mullion_center', [0, L.deckY + cabinWallH, L.cabinFrontZ + 0.06 * S], [0, L.cabinRoofY - 0.04 * S, L.cabinFrontZ - 0.20 * S], 0.032 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });

    // Sculpted Cabin Roof Canopy + Accent Stripe Brow
    const roofSlab = markNamedPart(makeMesh('cabin_roof_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.98, 0.14 * S, cabinLen * 0.96, 0.045 * S, 2, 2.4)), matHull));
    roofSlab.position.set(0, L.cabinRoofY + 0.02 * S, cabinMidZ - 0.12 * S);
    const roofVisor = makeMesh('cabin_roof_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.88, 0.06 * S, 0.36 * S, 0.018 * S, 2, 2.4)), matStripe);
    roofVisor.position.set(0, L.cabinRoofY + 0.02 * S, L.cabinFrontZ - 0.10 * S);
    roofVisor.rotation.x = 0.12;
    chassisPivot.add(roofSlab, roofVisor);

    // 4. Visible Interior: Bridge Helm Console, Captain Chair & 6 Passenger Seats
    const helmConsole = makeMesh('bridge_helm_console', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.38, 0.42 * S, 0.44 * S, 0.03 * S, 2, 2.4)), matTrim);
    helmConsole.position.set(0, L.deckY + 0.28 * S, L.cabinFrontZ - 0.28 * S);
    helmConsole.userData.aoOccluder = false;
    chassisPivot.add(helmConsole);

    mountSurfaceDecal('bridge_ecdis_screen', helmConsole, decalRadarHud, [0.44 * S, 0.22 * S], { face: '-z', surfaceOffset: 0.006 * S, offsetUV: [0.16 * S, 0.04 * S], parent: chassisPivot });

    const helmWheel = makeMesh('bridge_helm_wheel', new THREE.TorusGeometry(L.rHelm, 0.022 * S, 6, 14), matSteel);
    helmWheel.position.set(-0.24 * S, L.deckY + 0.56 * S, L.cabinFrontZ - 0.52 * S);
    helmWheel.rotation.x = -0.35;
    const helmCol = makeStrutBetween('bridge_helm_column', [-0.24 * S, L.deckY + 0.42 * S, L.cabinFrontZ - 0.36 * S], [-0.24 * S, L.deckY + 0.56 * S, L.cabinFrontZ - 0.52 * S], 0.028 * S, matTrim, { parent: chassisPivot });
    chassisPivot.add(helmWheel);
    helmCol.userData.aoOccluder = false;

    const captainSeatPos = [-0.24 * S, L.deckY + 0.36 * S, L.cabinFrontZ - 0.88 * S];
    const capSeatBase = makeMesh('captain_seat_base', makeRoundedBox(0.38 * S, 0.26 * S, 0.38 * S, 0.03 * S, 2, 2.4), matSeat);
    capSeatBase.position.set(captainSeatPos[0], L.deckY + 0.20 * S, captainSeatPos[2]);
    const capSeatBack = makeMesh('captain_seat_back', makeRoundedBox(0.38 * S, 0.48 * S, 0.11 * S, 0.025 * S, 2, 2.4), matSeat);
    capSeatBack.position.set(captainSeatPos[0], L.deckY + 0.50 * S, captainSeatPos[2] - 0.15 * S);
    capSeatBack.rotation.x = -0.12;
    chassisPivot.add(capSeatBase, capSeatBack);

    const seatRows = 3;
    let seatIdx = 1;
    for (let r = 0; r < seatRows; r++) {
        const sz = L.cabinFrontZ - 1.54 * S - r * 0.72 * S;
        if (sz < L.cabinRearZ + 0.36 * S) continue;
        for (const sgn of [-1, 1]) {
            const sx = sgn * L.cabinHalfW * 0.54;
            const cushion = makeMesh(`passenger_seat_cushion_${seatIdx}`, makeRoundedBox(0.56 * S, 0.14 * S, 0.40 * S, 0.025 * S, 1, 2.4), matSeat);
            cushion.position.set(sx, L.deckY + 0.22 * S, sz);
            const backrest = makeMesh(`passenger_seat_back_${seatIdx}`, makeRoundedBox(0.56 * S, 0.42 * S, 0.09 * S, 0.02 * S, 1, 2.4), matSeat);
            backrest.position.set(sx, L.deckY + 0.44 * S, sz - 0.16 * S);
            backrest.rotation.x = -0.10;
            chassisPivot.add(cushion, backrest);
            addSocket(`passenger_seat_${seatIdx}`, chassisPivot, [sx, L.deckY + 0.32 * S, sz + 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
            seatIdx++;
        }
    }

    // Cabin Interior Overhead Warm Light Strip (localized night glow)
    const cabinLamp = makeMesh('cabin_ceiling_lamp', makeRoundedBox(0.18 * S, 0.04 * S, cabinLen * 0.62, 0.01 * S, 1, 2.4), matCabinWarm, false);
    cabinLamp.position.set(0, L.cabinRoofY - 0.06 * S, cabinMidZ - 0.14 * S);
    chassisPivot.add(cabinLamp);

    // 5. Upper Panoramic Sun-Deck (Conditional Structure Knob) + Radar Arch & Spinning Scanner
    const radarMastBaseY = L.cabinRoofY + 0.09 * S;
    let radarPivotY = radarMastBaseY + 0.58 * S;
    let radarPivotZ = cabinMidZ + 0.36 * S;

    if (hasUpperSunDeck) {
        const sunDeckW = L.cabinHalfW * 1.72;
        const sunDeckLen = cabinLen * 0.74;
        const sunDeckZ = cabinMidZ - 0.28 * S;
        const sunDeckFloor = markNamedPart(makeMesh('upper_sundeck_floor', makeRoundedBox(sunDeckW, 0.05 * S, sunDeckLen, 0.016 * S, 2, 2.4), matTeak));
        sunDeckFloor.position.set(0, radarMastBaseY + 0.02 * S, sunDeckZ);
        chassisPivot.add(sunDeckFloor);

        // Wrap-Around Stainless Safety Railings
        const railY = radarMastBaseY + 0.42 * S;
        const rx = sunDeckW * 0.47;
        const rzFront = sunDeckZ + sunDeckLen * 0.46;
        const rzRear = sunDeckZ - sunDeckLen * 0.46;
        makeStrutBetween('sundeck_rail_front', [-rx, railY, rzFront], [rx, railY, rzFront], L.rRail, matSteel, { parent: chassisPivot });
        makeStrutBetween('sundeck_rail_rear', [-rx, railY, rzRear], [rx, railY, rzRear], L.rRail, matSteel, { parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`sundeck_rail_side_${tag}`, [sgn * rx, railY, rzRear], [sgn * rx, railY, rzFront], L.rRail, matSteel, { parent: chassisPivot });
            for (let p = 0; p < 4; p++) {
                const pz = rzRear + (p / 3) * (rzFront - rzRear);
                makeStrutBetween(`sundeck_post_${tag}_${p}`, [sgn * rx, radarMastBaseY + 0.01 * S, pz], [sgn * rx, railY, pz], L.rRail * 0.85, matSteel, { embed: 0.02 * S, parent: chassisPivot });
            }
            // Open-air Sun-Deck Benches
            const bench = makeMesh(`sundeck_bench_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, sunDeckLen * 0.62, 0.025 * S, 2, 2.4)), matSeat);
            bench.position.set(sgn * (rx - 0.24 * S), radarMastBaseY + 0.16 * S, sunDeckZ - 0.06 * S);
            chassisPivot.add(bench);
        }

        // Swept Aft Radar Arch
        const archZ = sunDeckZ + 0.16 * S;
        const archPts = [
            [-rx * 0.96, radarMastBaseY, archZ - 0.16 * S],
            [-rx * 0.86, radarMastBaseY + 0.78 * S, archZ - 0.34 * S],
            [0, radarMastBaseY + 0.94 * S, archZ - 0.38 * S],
            [rx * 0.86, radarMastBaseY + 0.78 * S, archZ - 0.34 * S],
            [rx * 0.96, radarMastBaseY, archZ - 0.16 * S]
        ];
        const archGeo = makeTaperedTube(archPts, [0.065 * S, 0.058 * S, 0.062 * S, 0.058 * S, 0.065 * S], 16, 8, { profile: 'rect', normalHint: [0, 0, 1] });
        chassisPivot.add(markNamedPart(makeMesh('sundeck_radar_arch', archGeo, matHull)));
        archGeo.dispose();

        radarPivotY = radarMastBaseY + 1.06 * S;
        radarPivotZ = archZ - 0.38 * S;
    } else {
        // Streamlined Coupe Dorsal Mast Pedestal
        const mastPod = makeMesh('coupe_radar_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.48 * S, 0.52 * S, 0.04 * S, 2, 2.4)), matStripe);
        mastPod.position.set(0, radarMastBaseY + 0.22 * S, radarPivotZ);
        chassisPivot.add(mastPod);
    }

    // Spinning Marine Radar Scanner (Always Present Across All Presets)
    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, radarPivotY, radarPivotZ], {
        role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarPedestal = makeMesh('radar_pedestal', makeRoundedBox(0.18 * S, 0.12 * S, 0.18 * S, 0.025 * S, 1, 2.4), matSteel);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.075 * S, 0.12 * S, 0.02 * S, 2, 2.4)), matHull);
    radarBar.position.set(0, 0.08 * S, 0);
    const mastBeacon = makeMesh('masthead_nav_light', makeRoundedBox(0.07 * S, 0.08 * S, 0.07 * S, 0.018 * S, 1, 2.4), matAccentGlow, false);
    mastBeacon.position.set(0, 0.15 * S, 0);
    radarPivot.add(radarPedestal, radarBar, mastBeacon);

    // 6. Hero Asymmetry & Navigation Lighting
    // Port-Forward Roof Searchlight (Asymmetric Articulated Gimbal)
    const searchlightPivot = markNamedPart(mountPivotAtLocal('searchlight_pivot', chassisPivot, [L.cabinHalfW * 0.56, L.cabinRoofY + 0.14 * S, L.cabinFrontZ - 0.34 * S], {
        role: 'searchlight_gimbal', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-60, 60] }
    }));
    const slBodyGeo = makeLatheProfile([[0, -0.10 * S], [0.09 * S, -0.08 * S], [0.11 * S, 0.08 * S], [0.095 * S, 0.10 * S], [0, 0.08 * S]], 12);
    slBodyGeo.rotateX(Math.PI * 0.5);
    const slBody = makeMesh('searchlight_housing', slBodyGeo, matSteel);
    const slLens = makeMesh('searchlight_lens', makeRoundedBox(0.14 * S, 0.14 * S, 0.025 * S, 0.04 * S, 1, 2.4), matAccentGlow, false);
    slLens.position.set(0, 0, 0.10 * S);
    searchlightPivot.add(slBody, slLens);
    slBodyGeo.dispose();

    // Asymmetric Starboard VHF Whip Antenna
    makeStrutBetween('vhf_whip_antenna_r', [-L.cabinHalfW * 0.72, L.cabinRoofY + 0.06 * S, cabinMidZ - 0.45 * S], [-L.cabinHalfW * 0.78, L.cabinRoofY + 1.24 * S, cabinMidZ - 0.68 * S], [0.016 * S, 0.008 * S], matSteel, { embed: 0.02 * S, parent: chassisPivot });

    // Asymmetric Starboard Rescue Lifebuoy Ring (Aft Bulkhead)
    const lifebuoy = makeMesh('rescue_lifebuoy_r', new THREE.TorusGeometry(L.rBuoy, 0.062 * S, 8, 16), matSafety);
    lifebuoy.position.set(-L.cabinHalfW * 0.58, L.deckY + 0.56 * S, L.cabinRearZ - 0.09 * S);
    chassisPivot.add(lifebuoy);

    // Asymmetric Port Emergency Life-Raft Canister (Aft Deck)
    const raftGeo = makeLatheProfile([[0, -0.30 * S], [0.14 * S, -0.26 * S], [0.16 * S, 0], [0.14 * S, 0.26 * S], [0, 0.30 * S]], 12);
    raftGeo.rotateZ(Math.PI * 0.5);
    const raftMesh = makeMesh('emergency_liferaft_l', raftGeo, matHull);
    raftMesh.position.set(L.cabinHalfW * 0.62, L.deckY + 0.22 * S, L.cabinRearZ - 0.34 * S);
    chassisPivot.add(raftMesh);
    raftGeo.dispose();

    // Port (Red) & Starboard (Green) Marine Navigation Lights + Bow Headlights
    const navPort = makeMesh('nav_light_port_l', makeRoundedBox(0.08 * S, 0.09 * S, 0.14 * S, 0.018 * S, 1, 2.4), matNavRed, false);
    navPort.position.set(L.cabinHalfW * 0.96, L.cabinRoofY + 0.02 * S, L.cabinFrontZ - 0.30 * S);
    const navStbd = makeMesh('nav_light_stbd_r', makeRoundedBox(0.08 * S, 0.09 * S, 0.14 * S, 0.018 * S, 1, 2.4), matNavGreen, false);
    navStbd.position.set(-L.cabinHalfW * 0.96, L.cabinRoofY + 0.02 * S, L.cabinFrontZ - 0.30 * S);
    chassisPivot.add(navPort, navStbd);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bowLight = makeMesh(`bow_docking_light_${tag}`, makeRoundedBox(0.18 * S, 0.08 * S, 0.06 * S, 0.016 * S, 1, 2.4), matAccentGlow, false);
        bowLight.position.set(sgn * 0.44 * S, L.deckY - 0.14 * S, L.halfL * 0.78);
        bowLight.rotation.y = sgn * 0.38;
        chassisPivot.add(bowLight);
    }

    // 7. 512px Maritime Livery Decals
    mountSurfaceDecal('livery_hull_l', portWall, decalSideLivery, [cabinLen * 0.62, 0.34 * S], { face: '+x', surfaceOffset: 0.006 * S, parent: chassisPivot });
    mountSurfaceDecal('livery_hull_r', stbdFwdWall, decalSideLivery, [stbdFwdLen * 0.72, 0.34 * S], { face: '-x', surfaceOffset: 0.006 * S, parent: chassisPivot });
    mountSurfaceDecal('livery_transom', aftBulkhead, decalTransom, [0.96 * S, 0.30 * S], { face: '-z', surfaceOffset: 0.006 * S, offsetUV: [0.18 * S, 0], parent: chassisPivot });

    // 8. Standard Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [captainSeatPos[0], captainSeatPos[1], captainSeatPos[2] + 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', chassisPivot, [0.42 * S, L.hullKeelY + 0.38 * S, -L.halfL - 0.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.42 * S, L.hullKeelY + 0.38 * S, -L.halfL - 0.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullMesh, { name: 'col_ferry_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(roofSlab, { name: 'col_ferry_cabin', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([bowPod, sternFoilPivot], { name: 'col_ferry_foils', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.bowFoilZ - L.sternFoilZ).toFixed(4)),
            foilSpan: Number(L.bowFoilSpan.toFixed(4)),
            hullLength: Number(L.hLen.toFixed(4))
        }
    });
}