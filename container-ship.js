// Asset: container_ship | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'container_ship',
    name: 'Container Ship',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_carrier', 'animated_propeller', 'animated_radar'],
    sceneTags: ['vehicle', 'ship', 'container_ship', 'maritime', 'port', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ocean_line', options: ['ocean_line', 'nordic_freight', 'crimson_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.2, max: 9.6, step: 0.6 },
        containerTiers: { type: 'integer', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasDeckCranes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Ocean Line Hero', values: { colorway: 'ocean_line', accentColor: '', hullLength: 8.4, containerTiers: 3, hasDeckCranes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Coastal Feeder', values: { colorway: 'nordic_freight', accentColor: '', hullLength: 7.2, containerTiers: 1, hasDeckCranes: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Ultra-Max Freighter', values: { colorway: 'ocean_line', accentColor: '', hullLength: 9.6, containerTiers: 4, hasDeckCranes: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harbor Run', values: { colorway: 'nordic_freight', accentColor: '#00E5FF', hullLength: 8.4, containerTiers: 2, hasDeckCranes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Express', values: { colorway: 'crimson_express', accentColor: '#FF9E2C', hullLength: 9.0, containerTiers: 3, hasDeckCranes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['port_gantry_crane', 'harbor_tugboat', 'shipping_container_stack', 'cargo_reach_stacker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ocean_line', 'nordic_freight', 'crimson_express'], 'ocean_line');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 7.2, 9.6, 8.4);
    const containerTiers = clampInt(options.containerTiers, 1, 4, 3);
    const hasDeckCranes = options.hasDeckCranes !== undefined ? Boolean(options.hasDeckCranes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, containerTiers, hasDeckCranes, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ocean_line: { hull: '#1F4B7A', keel: '#9E322C', funnel: '#2F6FD6', stripe: '#EEF5FB', crane: '#E0A12E', light: '#FF9E2C', lineCode: 'OCEAN LINE' },
        nordic_freight: { hull: '#2B5B6C', keel: '#8C332B', funnel: '#3B8C5A', stripe: '#F4F7FA', crane: '#D4A24C', light: '#00E5FF', lineCode: 'NORDIC SEA' },
        crimson_express: { hull: '#8E2832', keel: '#3A3F47', funnel: '#C93B4B', stripe: '#FFF6E5', crane: '#E8962E', light: '#FF9E2C', lineCode: 'APEX CARGO' }
    };
    const pal = PALETTES[colorway] || PALETTES.ocean_line;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const beam = 2.08 * S;
    const halfB = beam * 0.5;
    const keelH = 0.44 * S;
    const deckY = 1.06 * S;
    const superZ = -halfL + 1.48 * S;
    const superW = beam * 0.82;
    const superD = 1.38 * S;
    const bridgeFloorY = deckY + 1.32 * S;
    const bridgeRoofY = bridgeFloorY + 0.62 * S;
    const cargoRearZ = superZ + superD * 0.5 + 0.24 * S;
    const cargoFrontZ = halfL - 1.36 * S;
    const cargoZoneL = Math.max(2.6 * S, cargoFrontZ - cargoRearZ);
    const cargoMidZ = (cargoRearZ + cargoFrontZ) * 0.5;

    const L = strictLayout({
        S, length: len, halfL, beam, halfB, keelH, deckY,
        superZ, superW, superD, bridgeFloorY, bridgeRoofY,
        cargoRearZ, cargoFrontZ, cargoZoneL, cargoMidZ,
        contW: 0.48 * S, contH: 0.34 * S, contGapX: 0.055 * S, contGapZ: 0.14 * S,
        rProp: 0.24 * S, propY: 0.28 * S, propZ: -halfL + 0.24 * S,
        rudderY: 0.28 * S, rudderZ: -halfL + 0.02 * S,
        radarY: bridgeRoofY + 0.88 * S, radarZ: superZ + 0.06 * S,
        rMast: 0.042 * S, rBollard: 0.036 * S, rPedestal: 0.16 * S,
        containerTiers, hasDeckCranes
    });

    const matHullUpper = makeMat('mat_ship_hull', 'primary_surface', { color: pal.hull, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines' });
    const matHullKeel = makeMat('mat_ship_keel', 'secondary_trim', { color: pal.keel, roughness: 0.72, metalness: 0.04 });
    const matWaterline = makeMat('mat_ship_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.46, metalness: 0.04 });
    const matSuper = makeMat('mat_ship_super', 'primary_surface', { color: '#EEF5FB', roughness: 0.38, metalness: 0.06, microKind: 'panel_lines' });
    const matFunnel = makeMat('mat_ship_funnel', 'primary_surface', { color: pal.funnel, roughness: 0.36, metalness: 0.12 });
    const matDeck = makeMat('mat_ship_deck', 'secondary_trim', { color: '#38404A', roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matIron = makeMat('mat_ship_iron', 'metal_hardware', { color: '#2E343C', roughness: 0.46, metalness: 0.52, hdrMetalness: 0.84 });
    const matCrane = makeMat('mat_ship_crane', 'cloth_accent', { color: pal.crane, roughness: 0.40, metalness: 0.18 });
    const matBronze = makeMat('mat_ship_bronze', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z' });
    const matChrome = makeMat('mat_ship_chrome', 'metal_hardware', { color: '#C8D2DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matSafetyOrange = makeMat('mat_ship_lifeboat', 'cloth_accent', { color: '#E85A2A', roughness: 0.34, metalness: 0.06 });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });

    const matContRed = makeMat('mat_cont_red', 'primary_surface', { color: '#C93B4B', roughness: 0.48, metalness: 0.10, microKind: 'panel_lines' });
    const matContBlue = makeMat('mat_cont_blue', 'primary_surface', { color: '#2F6FD6', roughness: 0.48, metalness: 0.10, microKind: 'panel_lines' });
    const matContGreen = makeMat('mat_cont_green', 'cloth_accent', { color: '#3B8C5A', roughness: 0.50, metalness: 0.08, microKind: 'panel_lines' });
    const matContAmber = makeMat('mat_cont_amber', 'cloth_accent', { color: '#D9822B', roughness: 0.48, metalness: 0.08, microKind: 'panel_lines' });
    const matContCream = makeMat('mat_cont_cream', 'secondary_trim', { color: '#CFD8E2', roughness: 0.52, metalness: 0.08, microKind: 'panel_lines' });
    const contMats = [matContRed, matContBlue, matContGreen, matContAmber, matContCream];

    const matCabinGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: lightHex, roughness: 0.16, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.20,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_nav_green', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.30,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const hullDecalMat = makeCanvasDecal('mat_hull_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.72, w - 32, 10);
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.lineCode, w * 0.5, h * 0.42, w - 48);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.06, transparent: true });

    const sternDecalMat = makeCanvasDecal('mat_stern_name', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MV HORIZON', w * 0.5, h * 0.38, w - 32);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('IMO 948210', w * 0.5, h * 0.72, w - 32);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.06, transparent: true });

    const helmDecalMat = makeCanvasDecal('mat_helm_radar', (ctx, w, h) => {
        ctx.fillStyle = '#0D1E2E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, h * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.28);
        ctx.stroke();
    }, { width: 256, height: 128, roughness: 0.14, metalness: 0.05, transparent: false, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.4, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.4 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ocean_line;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_keel) matByName.mat_ship_keel.color.set(p.keel);
        if (matByName.mat_ship_funnel) matByName.mat_ship_funnel.color.set(p.funnel);
        if (matByName.mat_ship_stripe) matByName.mat_ship_stripe.color.set(p.stripe);
        if (matByName.mat_ship_crane) matByName.mat_ship_crane.color.set(p.crane);
        if (matByName.mat_cabin_glow) {
            matByName.mat_cabin_glow.color.set(lx);
            setDayEmissive(matByName.mat_cabin_glow, lx, 0.20);
            setNightEmissive(matByName.mat_cabin_glow, lx, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    const hullSection = (wBot, wMid, wTop, y0, yMid, y1) => [
        [-wBot, y0], [wBot, y0], [wMid, yMid], [wTop, y1],
        [wTop * 0.5, y1], [-wTop * 0.5, y1], [-wTop, y1], [-wMid, yMid]
    ];

    const zStations = [
        -L.halfL,
        -L.halfL + 0.55 * S,
        -L.halfL + 1.35 * S,
        L.halfL - 1.55 * S,
        L.halfL - 0.72 * S,
        L.halfL
    ];
    const pathPts = zStations.map((z) => [0, 0, z]);

    const keelStations = [
        { t: 0.0, profile: hullSection(0.42 * S, 0.56 * S, 0.74 * S, 0.16 * S, 0.28 * S, L.keelH) },
        { t: 0.08, profile: hullSection(0.68 * S, 0.86 * S, 0.94 * S, 0.0, 0.16 * S, L.keelH) },
        { t: 0.20, profile: hullSection(0.84 * S, 0.98 * S, L.halfB * 0.98, 0.0, 0.14 * S, L.keelH) },
        { t: 0.76, profile: hullSection(0.84 * S, 0.98 * S, L.halfB * 0.98, 0.0, 0.14 * S, L.keelH) },
        { t: 0.90, profile: hullSection(0.32 * S, 0.48 * S, 0.58 * S, 0.02 * S, 0.18 * S, L.keelH) },
        { t: 1.0, profile: hullSection(0.04 * S, 0.06 * S, 0.08 * S, 0.10 * S, 0.24 * S, L.keelH) }
    ];
    const keelGeo = makeLoftSurface(pathPts, keelStations, {
        tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullKeelMesh = markNamedPart(makeMesh('hull_keel_lower', keelGeo, matHullKeel));
    chassisPivot.add(hullKeelMesh);
    keelGeo.dispose();

    const stripeY0 = L.keelH - 0.015 * S;
    const stripeY1 = L.keelH + 0.065 * S;
    const stripeStations = [
        { t: 0.0, profile: hullSection(0.75 * S, 0.78 * S, 0.80 * S, stripeY0, L.keelH + 0.02 * S, stripeY1) },
        { t: 0.08, profile: hullSection(0.95 * S, 0.97 * S, 0.98 * S, stripeY0, L.keelH + 0.02 * S, stripeY1) },
        { t: 0.20, profile: hullSection(L.halfB * 0.992, L.halfB * 1.004, L.halfB * 1.008, stripeY0, L.keelH + 0.02 * S, stripeY1) },
        { t: 0.76, profile: hullSection(L.halfB * 0.992, L.halfB * 1.004, L.halfB * 1.008, stripeY0, L.keelH + 0.02 * S, stripeY1) },
        { t: 0.90, profile: hullSection(0.59 * S, 0.62 * S, 0.65 * S, stripeY0, L.keelH + 0.02 * S, stripeY1) },
        { t: 1.0, profile: hullSection(0.09 * S, 0.10 * S, 0.11 * S, stripeY0, L.keelH + 0.02 * S, stripeY1) }
    ];
    const stripeGeo = makeLoftSurface(pathPts, stripeStations, {
        tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    chassisPivot.add(makeMesh('hull_waterline_stripe', stripeGeo, matWaterline));
    stripeGeo.dispose();

    const upperY0 = stripeY1 - 0.01 * S;
    const upperMidY = (upperY0 + L.deckY) * 0.5;
    const upperStations = [
        { t: 0.0, profile: hullSection(0.78 * S, 0.86 * S, 0.92 * S, upperY0, upperMidY, L.deckY) },
        { t: 0.08, profile: hullSection(0.96 * S, 0.99 * S, L.halfB, upperY0, upperMidY, L.deckY) },
        { t: 0.20, profile: hullSection(L.halfB * 0.99, L.halfB, L.halfB, upperY0, upperMidY, L.deckY) },
        { t: 0.76, profile: hullSection(L.halfB * 0.99, L.halfB, L.halfB, upperY0, upperMidY, L.deckY) },
        { t: 0.90, profile: hullSection(0.62 * S, 0.72 * S, 0.82 * S, upperY0, upperMidY, L.deckY + 0.08 * S) },
        { t: 1.0, profile: hullSection(0.09 * S, 0.11 * S, 0.14 * S, upperY0, upperMidY + 0.05 * S, L.deckY + 0.16 * S) }
    ];
    const upperHullGeo = makeLoftSurface(pathPts, upperStations, {
        tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const upperHullMesh = markNamedPart(makeMesh('hull_upper_body', upperHullGeo, matHullUpper));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    mountSurfaceDecal('decal_hull_port', upperHullMesh, hullDecalMat, [2.6 * S, 0.42 * S], {
        face: '+x', surfaceOffset: 0.008 * S, offsetUV: [-0.3 * S, 0.04 * S], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_hull_stbd', upperHullMesh, hullDecalMat, [2.6 * S, 0.42 * S], {
        face: '-x', surfaceOffset: 0.008 * S, offsetUV: [0.3 * S, 0.04 * S], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_stern_name', upperHullMesh, sternDecalMat, [0.96 * S, 0.34 * S], {
        face: '-z', surfaceOffset: 0.008 * S, offsetUV: [0, 0.05 * S], conformToSurface: 'auto'
    });

    const bulbGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.02 * S], [0.22 * S, 0.18 * S], [0.19 * S, 0.44 * S], [0.11 * S, 0.56 * S], [0, 0.62 * S]
    ], 12);
    bulbGeo.rotateX(Math.PI * 0.5);
    const bulbBow = makeMesh('bulbous_bow', bulbGeo, matHullKeel);
    bulbBow.position.set(0, 0.20 * S, L.halfL - 0.24 * S);
    chassisPivot.add(bulbBow);
    bulbGeo.dispose();

    const skeg = makeMesh('stern_skeg', makeRoundedBox(0.20 * S, 0.36 * S, 0.84 * S, 0.024 * S, 2, 2.4), matHullKeel);
    skeg.position.set(0, 0.24 * S, -L.halfL + 0.68 * S);
    chassisPivot.add(skeg);

    const deckPlate = makeMesh('main_cargo_deck', makeRoundedBox(L.beam * 0.94, 0.06 * S, L.length - 1.72 * S, 0.014 * S, 2, 2.5), matDeck);
    deckPlate.position.set(0, L.deckY + 0.02 * S, -0.18 * S);
    chassisPivot.add(deckPlate);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gunwale = makeMesh(`deck_gunwale_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.16 * S, L.cargoZoneL + 0.35 * S, 0.016 * S, 2, 2.5)), matHullUpper);
        gunwale.position.set(sgn * (L.halfB - 0.04 * S), L.deckY + 0.08 * S, L.cargoMidZ);
        chassisPivot.add(gunwale);
    }

    const forecastle = makeMesh('bow_forecastle', bakeConvexEdgeHighlight(makeRoundedBox(1.22 * S, 0.22 * S, 1.05 * S, 0.032 * S, 2, 2.5, 0.84)), matDeck);
    forecastle.position.set(0, L.deckY + 0.12 * S, L.halfL - 0.84 * S);
    const breakwater = makeMesh('bow_breakwater', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.32 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matHullUpper);
    breakwater.position.set(0, L.deckY + 0.24 * S, L.cargoFrontZ + 0.18 * S);
    const windlass = makeMesh('bow_anchor_windlass', makeRoundedBox(0.42 * S, 0.18 * S, 0.24 * S, 0.02 * S, 2, 2.4), matIron);
    windlass.position.set(0, L.deckY + 0.28 * S, L.halfL - 0.78 * S);
    chassisPivot.add(forecastle, breakwater, windlass);

    const anchorGeo = makeRoundedBox(0.06 * S, 0.22 * S, 0.16 * S, 0.012 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const anchor = makeMesh(`bow_anchor_${tag}`, anchorGeo, matIron);
        anchor.position.set(sgn * 0.56 * S, L.deckY - 0.18 * S, L.halfL - 0.52 * S);
        anchor.rotation.y = sgn * 0.42;
        chassisPivot.add(anchor);
    }
    anchorGeo.dispose();

    const bollardGeo = makeLatheProfile([[0, 0], [L.rBollard * 1.15, 0], [L.rBollard * 0.85, 0.09 * S], [L.rBollard * 1.1, 0.11 * S], [0, 0.11 * S]], 8);
    const bollardCoords = [
        [0.42 * S, L.deckY + 0.22 * S, L.halfL - 0.58 * S],
        [-0.42 * S, L.deckY + 0.22 * S, L.halfL - 0.58 * S],
        [0.74 * S, L.deckY + 0.04 * S, -L.halfL + 0.26 * S],
        [-0.74 * S, L.deckY + 0.04 * S, -L.halfL + 0.26 * S]
    ];
    for (const [idx, [bx, by, bz]] of bollardCoords.entries()) {
        const bol = makeMesh(`mooring_bollard_${idx + 1}`, bollardGeo, matIron);
        bol.position.set(bx, by, bz);
        chassisPivot.add(bol);
    }
    bollardGeo.dispose();

    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', chassisPivot, [0, L.propY, L.propZ], {
        role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'z' }
    }));
    makeStrutBetween('propeller_shaft', [0, L.propY, L.propZ + 0.02 * S], [0, L.propY, -L.halfL + 0.68 * S], 0.046 * S, matIron, { parent: chassisPivot, embed: 0.03 * S });

    const propHubGeo = makeLatheProfile([[0, -0.07 * S], [0.068 * S, -0.05 * S], [0.064 * S, 0.05 * S], [0.02 * S, 0.10 * S], [0, 0.11 * S]], 10);
    propHubGeo.rotateX(-Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_hub', propHubGeo, matBronze));
    propHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.095 * S, L.rProp * 0.92, 0.022 * S, 0.008 * S, 1, 2.4, 0.68);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const bladeHolder = makeOffsetGroup(propPivot, `prop_blade_holder_${i + 1}`, { rot: [0, 0, ang] });
        const blade = makeMesh(`propeller_blade_${i + 1}`, bladeGeo, matBronze);
        blade.position.set(0, L.rProp * 0.48, 0);
        blade.rotation.y = 0.42;
        bladeHolder.add(blade);
    }
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.rudderY, L.rudderZ], {
        role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    makeStrutBetween('rudder_stock', [0, L.rudderY + 0.10 * S, L.rudderZ], [0, L.keelH + 0.16 * S, L.rudderZ], 0.038 * S, matIron, { parent: chassisPivot, embed: 0.04 * S });
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.055 * S, 0.34 * S, 0.24 * S, 0.014 * S, 2, 2.4), matHullKeel);
    rudderBlade.position.set(0, 0, -0.08 * S);
    rudderPivot.add(rudderBlade);

    const craneGap = hasDeckCranes ? 0.52 * S : 0.0;
    const bayCount = 3;
    const bayLen = (L.cargoZoneL - craneGap - L.contGapZ * (bayCount - 1)) / bayCount;
    const contGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.contW, L.contH, bayLen * 0.92, 0.018 * S, 1, 2.6));
    const coamingGeo = makeRoundedBox(L.contW * 3 + L.contGapX * 2 + 0.08 * S, 0.075 * S, bayLen * 0.96, 0.014 * S, 1, 2.4);

    let cursorZ = L.cargoRearZ;
    let craneMountZ = L.cargoMidZ;
    for (let b = 0; b < bayCount; b++) {
        if (hasDeckCranes && b === 2) {
            craneMountZ = cursorZ + craneGap * 0.5 - L.contGapZ * 0.5;
            cursorZ += craneGap;
        }
        const bayCenterZ = cursorZ + bayLen * 0.5;
        const coaming = makeMesh(`hatch_coaming_b${b + 1}`, coamingGeo, matIron);
        coaming.position.set(0, L.deckY + 0.065 * S, bayCenterZ);
        chassisPivot.add(coaming);

        for (let c = 0; c < 3; c++) {
            const cx = (c - 1) * (L.contW + L.contGapX);
            const colTiers = (L.containerTiers >= 3 && b === 2 && c === 1) ? L.containerTiers - 1 : L.containerTiers;
            for (let t = 0; t < colTiers; t++) {
                const matIdx = Math.floor(rand() * contMats.length);
                const cy = L.deckY + 0.098 * S + (t + 0.5) * (L.contH - 0.006 * S);
                const cMesh = makeMesh(`container_b${b + 1}_c${c + 1}_t${t + 1}`, contGeo, contMats[matIdx]);
                cMesh.position.set(cx, cy, bayCenterZ);
                chassisPivot.add(cMesh);
            }
        }
        cursorZ += bayLen + L.contGapZ;
    }
    contGeo.dispose();
    coamingGeo.dispose();

    const superBase = markNamedPart(makeMesh('superstructure_tier_1', bakeConvexEdgeHighlight(makeRoundedBox(L.superW, 0.48 * S, L.superD, 0.032 * S, 2, 2.5)), matSuper));
    superBase.position.set(0, L.deckY + 0.25 * S, L.superZ);
    const superMid = makeMesh('superstructure_tier_2', bakeConvexEdgeHighlight(makeRoundedBox(L.superW * 0.90, 0.44 * S, L.superD * 0.88, 0.028 * S, 2, 2.5)), matSuper);
    superMid.position.set(0, L.deckY + 0.69 * S, L.superZ - 0.04 * S);
    const superUpper = makeMesh('superstructure_tier_3', bakeConvexEdgeHighlight(makeRoundedBox(L.superW * 0.82, 0.44 * S, L.superD * 0.78, 0.026 * S, 2, 2.5)), matSuper);
    superUpper.position.set(0, L.deckY + 1.11 * S, L.superZ - 0.06 * S);
    chassisPivot.add(superBase, superMid, superUpper);

    for (const [tIdx, [ty, tw, tz]] of [
        [L.deckY + 0.30 * S, L.superW * 0.64, L.superZ + L.superD * 0.5],
        [L.deckY + 0.72 * S, L.superW * 0.58, L.superZ - 0.04 * S + L.superD * 0.44],
        [L.deckY + 1.12 * S, L.superW * 0.52, L.superZ - 0.06 * S + L.superD * 0.39]
    ].entries()) {
        const winFrame = makeMesh(`cabin_window_frame_${tIdx + 1}`, makeRecessedPanel(tw, 0.14 * S, 0.06 * S, 0.018 * S, 0.032 * S, 0.006 * S), matIron);
        winFrame.position.set(0, ty, tz + 0.008 * S);
        const winGlow = makeMesh(`cabin_window_glow_${tIdx + 1}`, makeRoundedBox(tw - 0.045 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.5), matCabinGlow, false);
        winGlow.position.set(0, ty, tz + 0.012 * S);
        chassisPivot.add(winFrame, winGlow);
    }

    const whW = L.superW * 0.78;
    const whD = L.superD * 0.62;
    const whZ = L.superZ + 0.04 * S;
    const whH = L.bridgeRoofY - L.bridgeFloorY;
    const bridgeDeck = markNamedPart(makeMesh('bridge_wing_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 1.18, 0.11 * S, whD + 0.14 * S, 0.022 * S, 2, 2.5)), matSuper));
    bridgeDeck.position.set(0, L.bridgeFloorY, whZ);
    const bridgeBackWall = makeMesh('bridge_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(whW, whH, 0.14 * S, 0.018 * S, 2, 2.5)), matSuper);
    bridgeBackWall.position.set(0, L.bridgeFloorY + whH * 0.5, whZ - whD * 0.5 + 0.07 * S);
    const bridgeRoof = makeMesh('bridge_roof_visor', bakeConvexEdgeHighlight(makeRoundedBox(whW + 0.18 * S, 0.10 * S, whD + 0.24 * S, 0.022 * S, 2, 2.5)), matSuper);
    bridgeRoof.position.set(0, L.bridgeRoofY + 0.04 * S, whZ + 0.04 * S);
    chassisPivot.add(bridgeDeck, bridgeBackWall, bridgeRoof);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (whW * 0.5 - 0.04 * S);
        const pzF = whZ + whD * 0.5 - 0.04 * S;
        makeStrutBetween(`bridge_mullion_f_${tag}`, [px, L.bridgeFloorY + 0.02 * S, pzF], [px, L.bridgeRoofY + 0.02 * S, pzF + 0.04 * S], 0.026 * S, matIron, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`bridge_mullion_m_${tag}`, [px * 0.42, L.bridgeFloorY + 0.02 * S, pzF], [px * 0.42, L.bridgeRoofY + 0.02 * S, pzF + 0.04 * S], 0.022 * S, matIron, { parent: chassisPivot, embed: 0.02 * S });

        const sideGlass = makeMesh(`bridge_glass_${tag}`, makeRoundedBox(0.018 * S, whH - 0.10 * S, whD - 0.16 * S, 0.004 * S, 1, 2.5), matGlass, false);
        sideGlass.userData.aoOccluder = false;
        sideGlass.position.set(sgn * (whW * 0.5 - 0.02 * S), L.bridgeFloorY + whH * 0.52, whZ + 0.02 * S);
        chassisPivot.add(sideGlass);

        const navPod = makeMesh(`nav_light_pod_${tag}`, makeRoundedBox(0.11 * S, 0.09 * S, 0.11 * S, 0.014 * S, 1, 2.4), matIron);
        navPod.position.set(sgn * (L.beam * 0.58), L.bridgeFloorY + 0.12 * S, whZ + whD * 0.36);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.06 * S, 0.055 * S, 0.06 * S, 0.012 * S, 1, 2.5), sgn > 0 ? matNavRed : matNavGreen, false);
        navLens.position.set(sgn * (L.beam * 0.58), L.bridgeFloorY + 0.12 * S, whZ + whD * 0.41);
        chassisPivot.add(navPod, navLens);
    }

    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(whW - 0.10 * S, whH - 0.10 * S, 0.018 * S, 0.004 * S, 1, 2.5), matGlass, false);
    frontGlass.userData.aoOccluder = false;
    frontGlass.position.set(0, L.bridgeFloorY + whH * 0.52, whZ + whD * 0.5 - 0.01 * S);
    frontGlass.rotation.x = -0.07;
    chassisPivot.add(frontGlass);

    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(0.56 * S, 0.24 * S, 0.22 * S, 0.018 * S, 1, 2.4), matIron);
    helmConsole.position.set(0, L.bridgeFloorY + 0.16 * S, whZ + whD * 0.24);
    chassisPivot.add(helmConsole);
    mountSurfaceDecal('decal_helm_screen', helmConsole, helmDecalMat, [0.34 * S, 0.12 * S], {
        face: '+y', surfaceOffset: 0.005 * S
    });
    const captainChair = makeMesh('bridge_captain_seat', makeRoundedBox(0.18 * S, 0.28 * S, 0.18 * S, 0.02 * S, 1, 2.4), matDeck);
    captainChair.position.set(0, L.bridgeFloorY + 0.19 * S, whZ - 0.02 * S);
    chassisPivot.add(captainChair);

    const funnel = markNamedPart(makeMesh('exhaust_funnel', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.88 * S, 0.64 * S, 0.055 * S, 2, 2.4, 0.78)), matFunnel));
    funnel.position.set(0, L.bridgeFloorY + 0.24 * S, L.superZ - L.superD * 0.42);
    const funnelCap = makeMesh('funnel_top_cowl', makeRoundedBox(0.44 * S, 0.16 * S, 0.54 * S, 0.03 * S, 2, 2.4), matIron);
    funnelCap.position.set(0, L.bridgeFloorY + 0.68 * S, L.superZ - L.superD * 0.44);
    chassisPivot.add(funnel, funnelCap);

    const pipeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.052 * S, 0.22 * S], [0, 0.22 * S]], 10);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`funnel_exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matChrome);
        pipe.position.set(sgn * 0.11 * S, L.bridgeFloorY + 0.72 * S, L.superZ - L.superD * 0.44);
        chassisPivot.add(pipe);
    }
    pipeGeo.dispose();

    const lifeboatX = -(L.superW * 0.5 + 0.16 * S);
    const lifeboatY = L.deckY + 0.78 * S;
    const lifeboatZ = L.superZ - 0.06 * S;
    const lifeboat = markNamedPart(makeMesh('starboard_lifeboat', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.56 * S, 0.06 * S, 2, 2.3)), matSafetyOrange));
    lifeboat.position.set(lifeboatX, lifeboatY, lifeboatZ);
    chassisPivot.add(lifeboat);
    for (const dz of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(`lifeboat_davit_${dz > 0 ? 'f' : 'a'}`, [-(L.superW * 0.44), lifeboatY - 0.08 * S, lifeboatZ + dz], [lifeboatX, lifeboatY + 0.02 * S, lifeboatZ + dz], 0.024 * S, matIron, { parent: chassisPivot, embed: 0.03 * S });
    }

    const mastBaseY = L.bridgeRoofY + 0.06 * S;
    makeStrutBetween('radar_mast_post', [0, mastBaseY, L.radarZ], [0, L.radarY, L.radarZ], [L.rMast * 1.35, L.rMast * 0.8], matSuper, { parent: chassisPivot, embed: 0.03 * S });
    makeStrutBetween('radar_mast_stay_l', [0.36 * S, mastBaseY, L.radarZ - 0.12 * S], [0, L.radarY - 0.18 * S, L.radarZ], 0.016 * S, matChrome, { parent: chassisPivot, embed: 0.025 * S });
    makeStrutBetween('radar_mast_stay_r', [-0.36 * S, mastBaseY, L.radarZ - 0.12 * S], [0, L.radarY - 0.18 * S, L.radarZ], 0.016 * S, matChrome, { parent: chassisPivot, embed: 0.025 * S });
    makeStrutBetween('radar_mast_yardarm', [-0.42 * S, L.radarY - 0.24 * S, L.radarZ], [0.42 * S, L.radarY - 0.24 * S, L.radarZ], 0.018 * S, matSuper, { parent: chassisPivot, embed: 0.02 * S });

    const mastBeacon = makeMesh('mast_beacon_light', makeRoundedBox(0.075 * S, 0.095 * S, 0.075 * S, 0.02 * S, 1, 2.5), matCabinGlow, false);
    mastBeacon.position.set(0, L.radarY + 0.10 * S, L.radarZ);
    chassisPivot.add(mastBeacon);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.radarY, L.radarZ], {
        role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarBar = makeMesh('radar_scanner_bar', makeRoundedBox(0.62 * S, 0.055 * S, 0.09 * S, 0.014 * S, 1, 2.5), matSuper);
    radarPivot.add(radarBar);

    let craneBoomHost = null;
    if (L.hasDeckCranes) {
        const pedH = 0.88 * S;
        const pedGeo = makeLatheProfile([[0, 0], [L.rPedestal * 1.18, 0], [L.rPedestal, pedH], [0, pedH]], 12);
        const pedestal = makeMesh('deck_crane_pedestal', pedGeo, matCrane);
        pedestal.position.set(0, L.deckY + 0.02 * S, craneMountZ);
        chassisPivot.add(pedestal);
        pedGeo.dispose();

        const craneTopY = L.deckY + 0.02 * S + pedH;
        const cranePivot = markNamedPart(mountPivotAtLocal('crane_pivot', chassisPivot, [0, craneTopY, craneMountZ], {
            role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const craneHouse = makeMesh('deck_crane_house', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.44 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matCrane);
        craneHouse.position.set(0, 0.22 * S, -0.04 * S);
        const craneCab = makeMesh('deck_crane_cab', makeRoundedBox(0.16 * S, 0.26 * S, 0.24 * S, 0.02 * S, 1, 2.4), matGlass, false);
        craneCab.userData.aoOccluder = false;
        craneCab.position.set(0.24 * S, 0.22 * S, 0.06 * S);
        cranePivot.add(craneHouse, craneCab);

        const boomPivot = markNamedPart(mountPivotAtLocal('crane_boom_pivot', cranePivot, [0, 0.34 * S, 0.14 * S], {
            role: 'boom_pitch', axes: ['x'], limitsDeg: { x: [-40, 12] }
        }));
        craneBoomHost = makeOffsetGroup(boomPivot, 'crane_boom_offset', { rot: [-0.42, 0, 0] });
        const boomLen = 2.05 * S;
        const boomMain = makeMesh('deck_crane_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, boomLen, 0.022 * S, 2, 2.5)), matCrane);
        boomMain.position.set(0, 0, boomLen * 0.5);
        const boomTip = makeMesh('deck_crane_sheave', makeRoundedBox(0.20 * S, 0.22 * S, 0.22 * S, 0.02 * S, 1, 2.4), matIron);
        boomTip.position.set(0, -0.02 * S, boomLen);
        craneBoomHost.add(boomMain, boomTip);

        buildTelescopingPiston(
            'crane_luff_piston',
            cranePivot, [0, 0.08 * S, 0.18 * S],
            craneBoomHost, [0, -0.06 * S, 0.72 * S],
            [0.048 * S, 0.028 * S],
            { cylinder: matIron, chrome: matChrome },
            { maxStrokeRatio: 1.8 }
        );
    }

    addSocket('driver_seat', chassisPivot, [0, L.bridgeFloorY + 0.18 * S, whZ - 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', propPivot, [0, 0, -0.10 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    if (craneBoomHost) {
        addSocket('claw_tip', craneBoomHost, [0, -0.14 * S, 2.05 * S], [0, 0, 0], { accepts: ['prop_small'] });
    }

    addAutoCollider(upperHullMesh, { name: 'col_ship_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(superBase, { name: 'col_ship_superstructure', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_ship_cargo',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.deckY + (L.containerTiers * L.contH) * 0.5, L.cargoMidZ],
        halfExtents: [L.halfB * 0.88, Math.max(0.22 * S, (L.containerTiers * L.contH) * 0.5), L.cargoZoneL * 0.5],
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
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.length * 0.72).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            beam: Number(L.beam.toFixed(4))
        }
    });
}