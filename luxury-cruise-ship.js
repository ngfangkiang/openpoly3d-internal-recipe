// Asset: luxury_cruise_ship | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Chassis Tree
// Features: Lofted flared hull, 2-4 cabin deck tiers, 3-sided glazed bridge, lido pool & spiral slide, rotating radar/propellers, articulated gangway.

export const meta = {
    id: 'luxury_cruise_ship',
    name: 'Luxury Ocean Cruise Ship',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_gangway', 'animated_radar_propellers'],
    sceneTags: ['vehicle', 'ship', 'cruise_ship', 'maritime', 'port', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_navy', options: ['royal_navy', 'tropical_coral', 'arctic_explorer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasWaterSlide: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Liner', values: { colorway: 'royal_navy', accentColor: '', deckCount: 3, hasWaterSlide: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Expedition', values: { colorway: 'arctic_explorer', accentColor: '', deckCount: 2, hasWaterSlide: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Flagship', values: { colorway: 'royal_navy', accentColor: '', deckCount: 4, hasWaterSlide: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Gala Cruise', values: { colorway: 'royal_navy', accentColor: '#FF9E2C', deckCount: 3, hasWaterSlide: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tropical Yacht Liner', values: { colorway: 'tropical_coral', accentColor: '#00E5FF', deckCount: 3, hasWaterSlide: false, openAmount: 0.6, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['harbor_tugboat', 'cruise_terminal_gangway', 'port_lighthouse_beacon', 'maritime_buoy_marker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_navy', 'tropical_coral', 'arctic_explorer'], 'royal_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckCount = clampInt(options.deckCount, 2, 4, 3);
    const hasWaterSlide = options.hasWaterSlide !== undefined ? Boolean(options.hasWaterSlide) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckCount, hasWaterSlide, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_navy: {
            hullUpper: '#1F3A68', hullLower: '#A62C36', superWhite: '#F4F7FA',
            funnel: '#1E4C9A', stripe: '#D4A24C', slide: '#20B2AA',
            boat: '#FF6B2B', light: '#FFCC66', pool: '#2CC5D8'
        },
        tropical_coral: {
            hullUpper: '#2B6E8C', hullLower: '#C44536', superWhite: '#FFF8F0',
            funnel: '#E05A47', stripe: '#F4B942', slide: '#FF5E7E',
            boat: '#FF8C32', light: '#00E5FF', pool: '#25D0C8'
        },
        arctic_explorer: {
            hullUpper: '#2C3E50', hullLower: '#B83B28', superWhite: '#EBF2F7',
            funnel: '#D9532F', stripe: '#56B4D3', slide: '#3A86FF',
            boat: '#FF7B24', light: '#66E0FF', pool: '#38B6D6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_navy;
    const glowHex = resolveHex(accentColor, pal.light);

    const hullL = 10.6 * S;
    const halfL = hullL * 0.5;
    const hullW = 2.64 * S;
    const halfW = hullW * 0.5;
    const waterlineY = 0.56 * S;
    const mainDeckY = 1.24 * S;
    const tierH = 0.44 * S;
    const topDeckY = mainDeckY + deckCount * tierH;

    const L = strictLayout({
        S, deckCount, hasWaterSlide,
        hullL, halfL, hullW, halfW,
        waterlineY, mainDeckY, tierH, topDeckY,
        bridgeY: topDeckY,
        bridgeH: 0.46 * S,
        bridgeZ: 1.55 * S,
        funnelZ: -1.15 * S,
        funnelBaseY: topDeckY,
        rProp: 0.24 * S,
        propZ: -halfL + 0.58 * S,
        propX: 0.46 * S,
        rudderZ: -halfL + 0.34 * S,
        gangwayZ: 0.72 * S,
        gangwayY: mainDeckY + 0.04 * S
    });

    const matHullUpper = makeMat('mat_ship_hull_upper', 'primary_surface', {
        color: pal.hullUpper, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.72, microKind: 'panel_lines'
    });
    const matHullLower = makeMat('mat_ship_hull_lower', 'secondary_trim', {
        color: pal.hullLower, roughness: 0.84, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matSuper = makeMat('mat_ship_super', 'primary_surface', {
        color: pal.superWhite, roughness: 0.30, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matFunnel = makeMat('mat_ship_funnel', 'primary_surface', {
        color: pal.funnel, roughness: 0.28, metalness: 0.16, hdrClearcoat: 0.65
    });
    const matStripe = makeMat('mat_ship_stripe', 'metal_hardware', {
        color: pal.stripe, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTeak = makeMat('mat_ship_teak', 'wood_natural', {
        color: '#A97848', roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matDarkTrim = makeMat('mat_ship_dark_trim', 'secondary_trim', {
        color: '#2A313C', roughness: 0.68, metalness: 0.12, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_ship_steel', 'metal_hardware', {
        color: '#BAC6D2', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBoat = makeMat('mat_ship_lifeboat', 'cloth_accent', {
        color: pal.boat, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matSlide = makeMat('mat_ship_slide', 'cloth_accent', {
        color: pal.slide, roughness: 0.20, metalness: 0.08, hdrClearcoat: 0.75
    });
    const matPool = makeMat('mat_ship_pool', 'glass_clear', {
        color: pal.pool, roughness: 0.10, metalness: 0.12,
        emissive: pal.pool, emissiveIntensity: nightMode ? 0.85 : 0.10,
        dayEmissive: pal.pool, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.pool, nightEmissiveIntensity: 0.85, nightUseAccent: false
    });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matCabinGlow = makeMat('mat_ship_cabin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_ship_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.04,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_ship_nav_green', 'emissive_core', {
        color: '#22E57A', roughness: 0.14, metalness: 0.04,
        emissive: '#22E57A', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#22E57A', dayEmissiveIntensity: 0.28,
        nightEmissive: '#22E57A', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matHelipadDecal = makeCanvasDecal('mat_ship_helipad', (ctx, w, h) => {
        ctx.fillStyle = '#313946';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F4C430';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `900 ${Math.round(w * 0.46)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H', w * 0.5, h * 0.52, w * 0.55);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.04 });

    const matSternNameDecal = makeCanvasDecal('mat_ship_stern_name', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.08);
        ctx.fillRect(w * 0.08, h * 0.78, w * 0.84, h * 0.08);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `800 ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SS HORIZON', w * 0.5, h * 0.50, w * 0.82);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.25 });

    const matHelmScreen = makeCanvasDecal('mat_ship_helm_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B1A2A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.5, h * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.5);
        ctx.lineTo(w * 0.42, h * 0.28);
        ctx.stroke();
        ctx.fillStyle = '#22E57A';
        ctx.fillRect(w * 0.58, h * 0.24, w * 0.32, h * 0.14);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.58, h * 0.48, w * 0.24, h * 0.14);
        ctx.fillStyle = '#E8F6FF';
        ctx.font = '700 28px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('HDG 042  18KT', w * 0.58, h * 0.78, w * 0.36);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_navy;
        const gx = rHex(applied.accentColor, p.light);
        if (matByName.mat_ship_hull_upper) matByName.mat_ship_hull_upper.color.set(p.hullUpper);
        if (matByName.mat_ship_hull_lower) matByName.mat_ship_hull_lower.color.set(p.hullLower);
        if (matByName.mat_ship_super) matByName.mat_ship_super.color.set(p.superWhite);
        if (matByName.mat_ship_funnel) matByName.mat_ship_funnel.color.set(p.funnel);
        if (matByName.mat_ship_stripe) matByName.mat_ship_stripe.color.set(p.stripe);
        if (matByName.mat_ship_slide) matByName.mat_ship_slide.color.set(p.slide);
        if (matByName.mat_ship_lifeboat) matByName.mat_ship_lifeboat.color.set(p.boat);
        if (matByName.mat_ship_pool) {
            matByName.mat_ship_pool.color.set(p.pool);
            setDayEmissive(matByName.mat_ship_pool, p.pool, 0.10);
            setNightEmissive(matByName.mat_ship_pool, p.pool, 0.85);
        }
        if (matByName.mat_ship_cabin_glow) {
            matByName.mat_ship_cabin_glow.color.set(gx);
            setDayEmissive(matByName.mat_ship_cabin_glow, gx, 0.18);
            setNightEmissive(matByName.mat_ship_cabin_glow, gx, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    const makeHullSection = (bw, yBot, yTop, flareW) => [
        [0, yBot],
        [bw * 0.56, yBot + (yTop - yBot) * 0.08],
        [bw * 0.94, yBot + (yTop - yBot) * 0.45],
        [bw + flareW, yTop],
        [-(bw + flareW), yTop],
        [-bw * 0.94, yBot + (yTop - yBot) * 0.45],
        [-bw * 0.56, yBot + (yTop - yBot) * 0.08],
        [0, yBot]
    ];

    const lowerPath = [
        [0, 0, -L.halfL + 0.18 * S],
        [0, 0, -L.halfL * 0.72],
        [0, 0, -L.halfL * 0.20],
        [0, 0, L.halfL * 0.34],
        [0, 0, L.halfL * 0.72],
        [0, 0, L.halfL * 0.94]
    ];
    const lowerStations = [
        { t: 0.00, profile: makeHullSection(L.halfW * 0.68, 0.04 * S, L.waterlineY, 0.02 * S) },
        { t: 0.16, profile: makeHullSection(L.halfW * 0.92, 0.0, L.waterlineY, 0.03 * S) },
        { t: 0.44, profile: makeHullSection(L.halfW * 0.96, 0.0, L.waterlineY, 0.03 * S) },
        { t: 0.68, profile: makeHullSection(L.halfW * 0.90, 0.0, L.waterlineY, 0.03 * S) },
        { t: 0.88, profile: makeHullSection(L.halfW * 0.46, 0.03 * S, L.waterlineY, 0.02 * S) },
        { t: 1.00, profile: makeHullSection(L.halfW * 0.10, 0.10 * S, L.waterlineY, 0.01 * S) }
    ];
    const lowerHullGeo = makeLoftSurface(lowerPath, lowerStations, {
        tubularSeg: 22, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const lowerHull = markNamedPart(makeMesh('hull_lower_red', lowerHullGeo, matHullLower));
    chassisPivot.add(lowerHull);
    lowerHullGeo.dispose();

    const upperPath = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.70],
        [0, 0, -L.halfL * 0.18],
        [0, 0, L.halfL * 0.36],
        [0, 0, L.halfL * 0.76],
        [0, 0, L.halfL]
    ];
    const upperStations = [
        { t: 0.00, profile: makeHullSection(L.halfW * 0.78, L.waterlineY - 0.02 * S, L.mainDeckY, 0.04 * S) },
        { t: 0.16, profile: makeHullSection(L.halfW * 0.98, L.waterlineY - 0.02 * S, L.mainDeckY, 0.05 * S) },
        { t: 0.44, profile: makeHullSection(L.halfW * 1.00, L.waterlineY - 0.02 * S, L.mainDeckY, 0.05 * S) },
        { t: 0.68, profile: makeHullSection(L.halfW * 0.94, L.waterlineY - 0.02 * S, L.mainDeckY, 0.08 * S) },
        { t: 0.88, profile: makeHullSection(L.halfW * 0.48, L.waterlineY - 0.02 * S, L.mainDeckY + 0.08 * S, 0.12 * S) },
        { t: 1.00, profile: makeHullSection(L.halfW * 0.07, L.waterlineY + 0.02 * S, L.mainDeckY + 0.18 * S, 0.04 * S) }
    ];
    const upperHullGeo = makeLoftSurface(upperPath, upperStations, {
        tubularSeg: 24, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const upperHull = markNamedPart(makeMesh('hull_upper_body', upperHullGeo, matHullUpper));
    chassisPivot.add(upperHull);
    upperHullGeo.dispose();

    const bulbGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.08 * S], [0.22 * S, 0.28 * S],
        [0.19 * S, 0.56 * S], [0.10 * S, 0.72 * S], [0, 0.76 * S]
    ], 12);
    bulbGeo.rotateX(Math.PI * 0.5);
    const bulbousBow = makeMesh('hull_bulbous_bow', bulbGeo, matHullLower);
    bulbousBow.position.set(0, 0.24 * S, L.halfL * 0.84);
    chassisPivot.add(bulbousBow);
    bulbGeo.dispose();

    const mainDeckTeak = makeMesh('main_deck_teak', makeRoundedBox(L.hullW * 0.92, 0.06 * S, L.hullL * 0.82, 0.02 * S, 2, 2.5), matTeak);
    mainDeckTeak.position.set(0, L.mainDeckY + 0.015 * S, -0.35 * S);
    chassisPivot.add(mainDeckTeak);

    const foreDeckPad = makeMesh('foredeck_helipad_base', makeLatheProfile([
        [0, 0], [0.64 * S, 0], [0.64 * S, 0.06 * S], [0.60 * S, 0.08 * S], [0, 0.08 * S]
    ], 20), matDarkTrim);
    foreDeckPad.position.set(0, L.mainDeckY + 0.03 * S, L.halfL * 0.64);
    chassisPivot.add(foreDeckPad);
    mountSurfaceDecal('decal_helipad_h', foreDeckPad, matHelipadDecal, [1.12 * S, 1.12 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S
    });

    const sternPlate = makeMesh('stern_nameboard_plate', makeRoundedBox(1.42 * S, 0.30 * S, 0.06 * S, 0.015 * S, 2, 2.5), matHullUpper);
    sternPlate.position.set(0, L.mainDeckY - 0.26 * S, -L.halfL - 0.015 * S);
    chassisPivot.add(sternPlate);
    mountSurfaceDecal('decal_stern_name', sternPlate, matSternNameDecal, [1.32 * S, 0.24 * S], {
        face: '-z', surfaceOffset: 0.006 * S
    });

    const stripeGeo = makeRoundedBox(0.04 * S, 0.075 * S, L.hullL * 0.72, 0.01 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const goldBand = makeMesh(`hull_stripe_${sideTag}`, stripeGeo, matStripe);
        goldBand.position.set(sgn * (L.halfW + 0.028 * S), L.mainDeckY - 0.14 * S, -0.45 * S);
        chassisPivot.add(goldBand);

        const hawse = makeMesh(`bow_anchor_hawse_${sideTag}`, makeRoundedBox(0.08 * S, 0.18 * S, 0.16 * S, 0.02 * S, 2, 2.4), matSteel);
        hawse.position.set(sgn * (L.halfW * 0.44), L.mainDeckY - 0.24 * S, L.halfL * 0.78);
        hawse.rotation.y = sgn * -0.42;
        const anchorFluke = makeMesh(`bow_anchor_fluke_${sideTag}`, makeRoundedBox(0.05 * S, 0.24 * S, 0.18 * S, 0.015 * S, 2, 2.3), matDarkTrim);
        anchorFluke.position.set(sgn * (L.halfW * 0.47), L.mainDeckY - 0.32 * S, L.halfL * 0.79);
        anchorFluke.rotation.y = sgn * -0.42;
        chassisPivot.add(hawse, anchorFluke);

        for (let i = 0; i < 6; i++) {
            const pz = -L.halfL * 0.64 + i * 1.18 * S;
            const portholeFrame = makeMesh(`hull_porthole_${sideTag}_${i}`, makeLatheProfile([
                [0, 0], [0.10 * S, 0], [0.10 * S, 0.04 * S], [0, 0.04 * S]
            ], 12), matBrass);
            portholeFrame.rotation.z = sgn * -Math.PI * 0.5;
            portholeFrame.position.set(sgn * (L.halfW + 0.018 * S), L.waterlineY + 0.36 * S, pz);
            const portholeLens = makeMesh(`hull_porthole_glow_${sideTag}_${i}`, makeLatheProfile([
                [0, 0], [0.072 * S, 0], [0.072 * S, 0.025 * S], [0, 0.025 * S]
            ], 10), matCabinGlow, false);
            portholeLens.rotation.z = sgn * -Math.PI * 0.5;
            portholeLens.position.set(sgn * (L.halfW + 0.040 * S), L.waterlineY + 0.36 * S, pz);
            chassisPivot.add(portholeFrame, portholeLens);
        }
    }
    stripeGeo.dispose();

    const superGroup = markNamedPart(makeMesh('superstructure_plinth', makeRoundedBox(L.hullW * 0.86, 0.14 * S, L.hullL * 0.68, 0.03 * S, 2, 2.5), matSuper));
    superGroup.position.set(0, L.mainDeckY + 0.08 * S, -0.52 * S);
    chassisPivot.add(superGroup);

    for (let t = 0; t < L.deckCount; t++) {
        const yFloor = L.mainDeckY + 0.12 * S + t * L.tierH;
        const insetW = t * 0.11 * S;
        const tierW = L.hullW * 0.84 - insetW * 2;
        const tierL = L.hullL * (0.64 - t * 0.065);
        const tierZ = -0.58 * S - t * 0.08 * S;

        const cabinCore = makeMesh(`cabin_tier_core_${t}`, bakeConvexEdgeHighlight(makeRoundedBox(tierW, L.tierH - 0.04 * S, tierL, 0.06 * S, 2, 2.4)), matSuper);
        cabinCore.position.set(0, yFloor + L.tierH * 0.48, tierZ);
        chassisPivot.add(cabinCore);

        const deckSlab = makeMesh(`cabin_deck_slab_${t}`, makeRoundedBox(tierW + 0.22 * S, 0.055 * S, tierL + 0.24 * S, 0.02 * S, 2, 2.5), matSuper);
        deckSlab.position.set(0, yFloor + L.tierH - 0.015 * S, tierZ);
        chassisPivot.add(deckSlab);

        const winBandL = tierL * 0.78;
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const recessWin = makeMesh(`cabin_window_bay_${t}_${sTag}`, makeRecessedPanel(0.08 * S, L.tierH * 0.48, winBandL, 0.03 * S, 0.045 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkTrim);
            recessWin.position.set(sgn * (tierW * 0.5 + 0.004 * S), yFloor + L.tierH * 0.50, tierZ);
            chassisPivot.add(recessWin);

            const glowStrip = makeMesh(`cabin_glow_strip_${t}_${sTag}`, makeRoundedBox(0.025 * S, L.tierH * 0.24, winBandL * 0.92, 0.006 * S, 1, 2.6), matCabinGlow, false);
            glowStrip.position.set(sgn * (tierW * 0.5 + 0.012 * S), yFloor + L.tierH * 0.50, tierZ);
            chassisPivot.add(glowStrip);

            const glassRail = makeMesh(`balcony_rail_${t}_${sTag}`, makeRoundedBox(0.022 * S, 0.14 * S, tierL + 0.14 * S, 0.006 * S, 1, 2.4), matGlass, false);
            glassRail.userData.aoOccluder = false;
            glassRail.position.set(sgn * (tierW * 0.5 + 0.092 * S), yFloor + L.tierH + 0.082 * S, tierZ);
            chassisPivot.add(glassRail);
        }

        const aftGlass = makeMesh(`aft_terrace_window_${t}`, makeRecessedPanel(tierW * 0.76, L.tierH * 0.46, 0.07 * S, 0.025 * S, 0.038 * S, 0.008 * S, { upAxis: '-z' }), matDarkTrim);
        aftGlass.position.set(0, yFloor + L.tierH * 0.50, tierZ - tierL * 0.5 - 0.004 * S);
        const aftGlow = makeMesh(`aft_terrace_glow_${t}`, makeRoundedBox(tierW * 0.68, L.tierH * 0.22, 0.022 * S, 0.006 * S, 1, 2.5), matCabinGlow, false);
        aftGlow.position.set(0, yFloor + L.tierH * 0.50, tierZ - tierL * 0.5 - 0.012 * S);
        chassisPivot.add(aftGlass, aftGlow);
    }

    const lifeboatGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.08 * S], [0.14 * S, 0.26 * S],
        [0.14 * S, 0.56 * S], [0.10 * S, 0.74 * S], [0, 0.80 * S]
    ], 12, [1.0, 1.0, 0.72]);
    lifeboatGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        for (let b = 0; b < 4; b++) {
            const bz = -2.25 * S + b * 1.12 * S;
            const bx = sgn * (L.halfW * 0.90);
            const by = L.mainDeckY + 0.34 * S;
            const boat = makeMesh(`lifeboat_${sTag}_${b}`, lifeboatGeo, matBoat);
            boat.position.set(bx, by, bz - 0.40 * S);
            chassisPivot.add(boat);
            makeStrutBetween(`davit_f_${sTag}_${b}`, [sgn * (L.halfW * 0.74), by + 0.16 * S, bz - 0.12 * S], [bx, by + 0.05 * S, bz - 0.12 * S], 0.022 * S, matSteel, { embed: 0.025 * S, parent: chassisPivot });
            makeStrutBetween(`davit_a_${sTag}_${b}`, [sgn * (L.halfW * 0.74), by + 0.16 * S, bz + 0.12 * S], [bx, by + 0.05 * S, bz + 0.12 * S], 0.022 * S, matSteel, { embed: 0.025 * S, parent: chassisPivot });
        }
    }
    lifeboatGeo.dispose();

    const bridgeW = L.hullW * 1.18;
    const bridgeCoreW = L.hullW * 0.74;
    const bridgeD = 1.12 * S;
    const bridgeFloorY = L.bridgeY + 0.10 * S;
    const bridgeRoofY = bridgeFloorY + L.bridgeH;

    const bridgeDeck = markNamedPart(makeMesh('bridge_wing_deck', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, 0.12 * S, bridgeD, 0.03 * S, 2, 2.4)), matSuper));
    bridgeDeck.position.set(0, bridgeFloorY, L.bridgeZ);
    const bridgeRoof = makeMesh('bridge_roof_canopy', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW * 0.96, 0.11 * S, bridgeD * 0.94, 0.03 * S, 2, 2.4)), matSuper);
    bridgeRoof.position.set(0, bridgeRoofY, L.bridgeZ - 0.04 * S);
    const bridgeBackWall = makeMesh('bridge_aft_bulkhead', makeRoundedBox(bridgeCoreW, L.bridgeH, 0.16 * S, 0.025 * S, 2, 2.4), matSuper);
    bridgeBackWall.position.set(0, bridgeFloorY + L.bridgeH * 0.5, L.bridgeZ - bridgeD * 0.42);
    chassisPivot.add(bridgeDeck, bridgeRoof, bridgeBackWall);

    const bridgeFrontGlass = makeMesh('bridge_glass_front', makeRoundedBox(bridgeW * 0.90, L.bridgeH * 0.76, 0.028 * S, 0.008 * S, 1, 2.4), matGlass, false);
    bridgeFrontGlass.userData.aoOccluder = false;
    bridgeFrontGlass.position.set(0, bridgeFloorY + L.bridgeH * 0.50, L.bridgeZ + bridgeD * 0.44);
    bridgeFrontGlass.rotation.x = -0.14;
    chassisPivot.add(bridgeFrontGlass);

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`bridge_glass_${sTag}`, makeRoundedBox(0.028 * S, L.bridgeH * 0.74, bridgeD * 0.78, 0.008 * S, 1, 2.4), matGlass, false);
        sideGlass.userData.aoOccluder = false;
        sideGlass.position.set(sgn * (bridgeW * 0.46), bridgeFloorY + L.bridgeH * 0.50, L.bridgeZ);
        chassisPivot.add(sideGlass);

        const navLamp = makeMesh(`bridge_nav_lamp_${sTag}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.12 * S, 0.02 * S, 2, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
        navLamp.position.set(sgn * (bridgeW * 0.49), bridgeRoofY + 0.04 * S, L.bridgeZ + 0.24 * S);
        chassisPivot.add(navLamp);

        for (const px of [0.16, 0.44]) {
            makeStrutBetween(`bridge_mullion_${sTag}_${px}`, [sgn * bridgeW * px, bridgeFloorY + 0.02 * S, L.bridgeZ + bridgeD * 0.46], [sgn * bridgeW * px, bridgeRoofY - 0.02 * S, L.bridgeZ + bridgeD * 0.38], 0.026 * S, matDarkTrim, { embed: 0.02 * S, parent: chassisPivot });
        }
    }

    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(0.92 * S, 0.24 * S, 0.26 * S, 0.02 * S, 2, 2.4), matDarkTrim);
    helmConsole.position.set(0, bridgeFloorY + 0.16 * S, L.bridgeZ + 0.20 * S);
    const helmScreen = makeMesh('bridge_helm_screen', makeRoundedBox(0.54 * S, 0.14 * S, 0.03 * S, 0.008 * S, 1, 2.4), matHelmScreen, false);
    helmScreen.position.set(0, bridgeFloorY + 0.26 * S, L.bridgeZ + 0.18 * S);
    helmScreen.rotation.x = -0.45;
    const captainChair = makeMesh('bridge_captain_chair', makeRoundedBox(0.26 * S, 0.28 * S, 0.24 * S, 0.04 * S, 2, 2.4), matDarkTrim);
    captainChair.position.set(0, bridgeFloorY + 0.18 * S, L.bridgeZ - 0.12 * S);
    chassisPivot.add(helmConsole, helmScreen, captainChair);

    const mastBaseY = bridgeRoofY + 0.05 * S;
    const mastPost = markNamedPart(makeMesh('radar_mast_tower', makeRoundedBox(0.24 * S, 0.96 * S, 0.34 * S, 0.04 * S, 2, 2.4, 0.52), matSuper));
    mastPost.position.set(0, mastBaseY + 0.46 * S, L.bridgeZ - 0.18 * S);
    const mastCrossbar = makeMesh('radar_mast_yardarm', makeRoundedBox(1.18 * S, 0.07 * S, 0.09 * S, 0.02 * S, 2, 2.4), matSteel);
    mastCrossbar.position.set(0, mastBaseY + 0.68 * S, L.bridgeZ - 0.16 * S);
    const mastBeacon = makeMesh('radar_mast_beacon', makeLatheProfile([[0, 0], [0.06 * S, 0.02 * S], [0.05 * S, 0.12 * S], [0, 0.14 * S]], 10), matCabinGlow, false);
    mastBeacon.position.set(0, mastBaseY + 0.92 * S, L.bridgeZ - 0.18 * S);
    chassisPivot.add(mastPost, mastCrossbar, mastBeacon);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastBaseY + 0.78 * S, L.bridgeZ - 0.16 * S], {
        role: 'radar_scanner', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarBar = makeMesh('radar_scanner_bar', makeRoundedBox(0.76 * S, 0.065 * S, 0.11 * S, 0.018 * S, 2, 2.4), matSuper);
    const radarHub = makeMesh('radar_scanner_hub', makeLatheProfile([[0, -0.05 * S], [0.07 * S, -0.05 * S], [0.07 * S, 0.05 * S], [0, 0.05 * S]], 10), matDarkTrim);
    radarPivot.add(radarBar, radarHub);

    const satDome = makeMesh('starboard_sat_radome', makeLatheProfile([
        [0, 0], [0.20 * S, 0.02 * S], [0.24 * S, 0.16 * S], [0.18 * S, 0.30 * S], [0, 0.36 * S]
    ], 14), matSuper);
    satDome.position.set(-0.56 * S, bridgeRoofY + 0.04 * S, L.bridgeZ - 0.24 * S);
    chassisPivot.add(satDome);

    const lidoTeak = makeMesh('lido_sun_deck_teak', makeRoundedBox(L.hullW * 0.62, 0.05 * S, 2.90 * S, 0.02 * S, 2, 2.5), matTeak);
    lidoTeak.position.set(0, L.topDeckY + 0.13 * S, -0.45 * S);
    const poolRim = markNamedPart(makeMesh('lido_pool_basin', makeRecessedPanel(0.96 * S, 0.16 * S, 1.48 * S, 0.10 * S, 0.11 * S, 0.018 * S, { upAxis: '+y' }), matSuper));
    poolRim.position.set(0, L.topDeckY + 0.20 * S, 0.18 * S);
    const poolWater = makeMesh('lido_pool_water', makeRoundedBox(0.74 * S, 0.04 * S, 1.24 * S, 0.01 * S, 1, 2.5), matPool, false);
    poolWater.position.set(0, L.topDeckY + 0.21 * S, 0.18 * S);
    chassisPivot.add(lidoTeak, poolRim, poolWater);

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        for (let k = 0; k < 3; k++) {
            const lounger = makeMesh(`sun_lounger_${sTag}_${k}`, makeRoundedBox(0.16 * S, 0.07 * S, 0.30 * S, 0.015 * S, 1, 2.4), matBoat);
            lounger.position.set(sgn * 0.66 * S, L.topDeckY + 0.185 * S, -0.22 * S + k * 0.42 * S);
            chassisPivot.add(lounger);
        }
    }

    const funnelProfile = [
        [-0.78 * S, 0], [0.58 * S, 0], [0.24 * S, 1.18 * S], [-0.52 * S, 1.18 * S]
    ];
    const funnelGeo = makeBeveledExtrude(funnelProfile, 0.64 * S, 0.06 * S, { axis: 'x', cornerRadius: 0.08 * S, bevelSegments: 2 });
    const funnelBody = markNamedPart(makeMesh('smokestack_funnel_body', funnelGeo, matFunnel));
    funnelBody.position.set(0, L.funnelBaseY + 0.12 * S, L.funnelZ);
    const funnelCap = makeMesh('smokestack_funnel_cap', makeRoundedBox(0.72 * S, 0.14 * S, 0.86 * S, 0.03 * S, 2, 2.4), matDarkTrim);
    funnelCap.position.set(0, L.funnelBaseY + 1.28 * S, L.funnelZ - 0.14 * S);
    const funnelWing = makeMesh('smokestack_wing_fin', makeRoundedBox(1.48 * S, 0.12 * S, 0.32 * S, 0.025 * S, 2, 2.4), matStripe);
    funnelWing.position.set(0, L.funnelBaseY + 0.92 * S, L.funnelZ - 0.06 * S);
    chassisPivot.add(funnelBody, funnelCap, funnelWing);
    funnelGeo.dispose();

    if (L.hasWaterSlide) {
        const slideTower = markNamedPart(makeMesh('waterslide_tower', makeRoundedBox(0.32 * S, 1.02 * S, 0.32 * S, 0.04 * S, 2, 2.4), matSteel));
        slideTower.position.set(0.58 * S, L.topDeckY + 0.62 * S, -2.02 * S);
        const slidePts = [
            [0.58 * S, L.topDeckY + 1.08 * S, -2.02 * S],
            [0.92 * S, L.topDeckY + 0.94 * S, -1.78 * S],
            [0.98 * S, L.topDeckY + 0.68 * S, -1.36 * S],
            [0.64 * S, L.topDeckY + 0.44 * S, -1.16 * S],
            [0.34 * S, L.topDeckY + 0.28 * S, -1.46 * S],
            [0.24 * S, L.topDeckY + 0.22 * S, -0.78 * S]
        ];
        const slideGeo = makeTaperedTube(slidePts, [0.11 * S, 0.12 * S, 0.12 * S, 0.12 * S, 0.13 * S, 0.14 * S], 24, 10, { profile: 'round', capEnds: true });
        const slideTube = markNamedPart(makeMesh('lido_water_slide', slideGeo, matSlide));
        chassisPivot.add(slideTower, slideTube);
        slideGeo.dispose();
        makeStrutBetween('waterslide_brace_a', [0.88 * S, L.topDeckY + 0.14 * S, -1.42 * S], [0.94 * S, L.topDeckY + 0.68 * S, -1.38 * S], 0.032 * S, matSteel, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween('waterslide_brace_b', [0.42 * S, L.topDeckY + 0.14 * S, -1.38 * S], [0.36 * S, L.topDeckY + 0.28 * S, -1.44 * S], 0.028 * S, matSteel, { embed: 0.025 * S, parent: chassisPivot });
    }

    const gangwayPivot = markNamedPart(mountPivotAtLocal('gangway_pivot', chassisPivot, [-L.halfW - 0.01 * S, L.gangwayY, L.gangwayZ], {
        role: 'boarding_gangway', axes: ['z'], limitsDeg: { z: [-10, 65] }, defaultOpenRatio: openAmount
    }));
    const gangwayOffset = makeOffsetGroup(gangwayPivot, 'gangway_offset', { rot: [0, 0, openAmount * 0.92] });
    const gangwayPlank = makeMesh('gangway_ramp_plank', makeRoundedBox(1.18 * S, 0.07 * S, 0.46 * S, 0.015 * S, 2, 2.4), matSteel);
    gangwayPlank.position.set(-0.56 * S, 0, 0);
    const gangwayRailF = makeMesh('gangway_rail_fwd', makeRoundedBox(1.14 * S, 0.16 * S, 0.025 * S, 0.008 * S, 1, 2.4), matBrass);
    gangwayRailF.position.set(-0.56 * S, 0.11 * S, 0.21 * S);
    const gangwayRailA = makeMesh('gangway_rail_aft', makeRoundedBox(1.14 * S, 0.16 * S, 0.025 * S, 0.008 * S, 1, 2.4), matBrass);
    gangwayRailA.position.set(-0.56 * S, 0.11 * S, -0.21 * S);
    gangwayOffset.add(gangwayPlank, gangwayRailF, gangwayRailA);

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, 0.28 * S, L.rudderZ], {
        role: 'steering_rudder', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('stern_rudder_blade', makeRoundedBox(0.08 * S, 0.42 * S, 0.34 * S, 0.018 * S, 2, 2.4), matHullLower);
    rudderBlade.position.set(0, -0.02 * S, -0.14 * S);
    rudderPivot.add(rudderBlade);

    const bladeGeo = makeRoundedBox(0.06 * S, L.rProp * 0.92, 0.03 * S, 0.012 * S, 1, 2.3);
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.propX;
        const py = 0.24 * S;
        makeStrutBetween(`prop_shaft_${sTag}`, [px * 0.72, py + 0.14 * S, L.propZ + 0.68 * S], [px, py, L.propZ + 0.02 * S], 0.036 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`prop_bracket_${sTag}`, [px * 0.65, py + 0.26 * S, L.propZ + 0.16 * S], [px, py, L.propZ + 0.06 * S], 0.026 * S, matSteel, { embed: 0.025 * S, parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${sTag}_pivot`, chassisPivot, [px, py, L.propZ], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 140, spinAxis: 'z' }
        }));
        const propHub = makeMesh(`propeller_hub_${sTag}`, makeLatheProfile([[0, -0.08 * S], [0.065 * S, -0.06 * S], [0.065 * S, 0.06 * S], [0, 0.09 * S]], 10), matBrass);
        propHub.rotation.x = Math.PI * 0.5;
        propPivot.add(propHub);
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const blade = makeMesh(`propeller_blade_${sTag}_${b}`, bladeGeo, matBrass);
            blade.position.set(Math.cos(ang) * L.rProp * 0.52, Math.sin(ang) * L.rProp * 0.52, 0);
            blade.rotation.z = ang - Math.PI * 0.5;
            blade.rotation.y = 0.36;
            propPivot.add(blade);
        }
    }
    bladeGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, bridgeFloorY + 0.22 * S, L.bridgeZ - 0.10 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('helipad_mount', chassisPivot, [0, L.mainDeckY + 0.12 * S, L.halfL * 0.64], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_exhaust_1', chassisPivot, [0, L.funnelBaseY + 1.36 * S, L.funnelZ - 0.14 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('vfx_wake_l', chassisPivot, [L.propX, 0.24 * S, L.propZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addSocket('vfx_wake_r', chassisPivot, [-L.propX, 0.24 * S, L.propZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });

    addCollider({
        name: 'col_ship_hull', type: 'box', parentNode: chassisPivot,
        center: [0, L.mainDeckY * 0.5, 0], halfExtents: [L.halfW, L.mainDeckY * 0.5, L.halfL], layer: 'vehicle'
    });
    addCollider({
        name: 'col_ship_superstructure', type: 'box', parentNode: chassisPivot,
        center: [0, L.mainDeckY + (L.topDeckY - L.mainDeckY + 0.65 * S) * 0.5, -0.35 * S],
        halfExtents: [L.halfW * 0.88, (L.topDeckY - L.mainDeckY + 0.65 * S) * 0.5, L.halfL * 0.66], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            hullLength: Number(L.hullL.toFixed(4)),
            hullBeam: Number(L.hullW.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4))
        }
    });
}