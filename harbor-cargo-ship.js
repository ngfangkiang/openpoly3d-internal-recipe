// Asset: harbor_cargo_ship | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Coastal feeder container vessel with flared lofted hull, modular stacked containers,
// open-pillar glazed wheelhouse, articulated deck crane with telescoping piston, and stern propulsion.

export const meta = {
    id: 'harbor_cargo_ship',
    name: 'Harbor Cargo Ship',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['maritime_vessel', 'cargo_transport', 'articulated_crane'],
    sceneTags: ['ship', 'cargo', 'harbor', 'port', 'maritime', 'container', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_crimson', options: ['harbor_crimson', 'nordic_navy', 'arctic_icebreaker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.2, max: 9.6, step: 0.6 },
        containerTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasDeckCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Feeder', values: { colorway: 'harbor_crimson', accentColor: '', hullLength: 8.4, containerTiers: 2, hasDeckCrane: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coastal Barge', values: { colorway: 'nordic_navy', accentColor: '', hullLength: 7.2, containerTiers: 1, hasDeckCrane: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Heavy Freighter', values: { colorway: 'harbor_crimson', accentColor: '', hullLength: 9.6, containerTiers: 3, hasDeckCrane: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Port Arrival', values: { colorway: 'nordic_navy', accentColor: '#FF9E2C', hullLength: 9.0, containerTiers: 2, hasDeckCrane: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Supply Vessel', values: { colorway: 'arctic_icebreaker', accentColor: '#00E5FF', hullLength: 7.8, containerTiers: 1, hasDeckCrane: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_gantry_crane', 'harbor_tugboat', 'shipping_container_stack', 'port_lighthouse_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_crimson', 'nordic_navy', 'arctic_icebreaker'], 'harbor_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 7.2, 9.6, 8.4);
    const containerTiers = clampInt(options.containerTiers, 1, 3, 2);
    const hasDeckCrane = options.hasDeckCrane !== undefined ? Boolean(options.hasDeckCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, containerTiers, hasDeckCrane, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_crimson: {
            hull: '#253549', lowerHull: '#9E322B', superstructure: '#EEF3F7',
            deck: '#495663', funnel: '#C93B4B', crane: '#D4A24C',
            accent: '#FF9E2C', stripe: '#F4F7FA',
            containers: ['#D95B2B', '#2F6FD6', '#2E7D5B', '#D4A24C']
        },
        nordic_navy: {
            hull: '#1E2C3E', lowerHull: '#7C2926', superstructure: '#E6EEF5',
            deck: '#434F5B', funnel: '#2F6FD6', crane: '#E09B32',
            accent: '#00E5FF', stripe: '#D4A24C',
            containers: ['#2F6FD6', '#C93B4B', '#3B8C5A', '#D4A24C']
        },
        arctic_icebreaker: {
            hull: '#C8432C', lowerHull: '#2B313B', superstructure: '#F4F8FB',
            deck: '#525E6B', funnel: '#1F2A38', crane: '#F2B84B',
            accent: '#00E5FF', stripe: '#EEF5FB',
            containers: ['#E67E22', '#2980B9', '#27AE60', '#C0392B']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_crimson;
    const glowHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        halfL: hullLength * 0.5 * S,
        hullW: 2.68 * S,
        halfW: 1.34 * S,
        waterlineY: 0.48 * S,
        deckY: 1.26 * S,
        bowDeckY: 1.52 * S,
        bulwarkH: 0.24 * S,
        bridgeZ: -hullLength * 0.29 * S,
        bridgeW: 2.08 * S,
        bridgeD: 1.62 * S,
        bridgeL1H: 0.68 * S,
        bridgeL2H: 0.64 * S,
        wheelhouseH: 0.72 * S,
        craneZ: -hullLength * 0.08 * S,
        cranePivotY: 1.18 * S,
        rProp: 0.24 * S,
        rFunnel: 0.24 * S,
        rFender: 0.095 * S,
        rMast: 0.055 * S,
        rBollard: 0.048 * S,
        containerTiers,
        hasDeckCrane
    });

    const matHull = makeMat('mat_ship_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.34, metalness: 0.16, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matLowerHull = makeMat('mat_ship_lower_hull', 'secondary_trim', {
        color: pal.lowerHull, roughness: 0.58, metalness: 0.08, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_ship_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.42, metalness: 0.06
    });
    const matSuper = makeMat('mat_ship_superstructure', 'primary_surface', {
        color: pal.superstructure, roughness: 0.38, metalness: 0.08, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_ship_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.74, metalness: 0.12, microKind: 'panel_lines'
    });
    const matFunnel = makeMat('mat_ship_funnel', 'cloth_accent', {
        color: pal.funnel, roughness: 0.36, metalness: 0.14
    });
    const matCrane = makeMat('mat_ship_crane', 'metal_hardware', {
        color: pal.crane, roughness: 0.32, metalness: 0.34, hdrMetalness: 0.68
    });
    const matMetal = makeMat('mat_ship_metal', 'metal_hardware', {
        color: '#8C98A6', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_ship_dark_iron', 'metal_hardware', {
        color: '#2D333C', roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matChrome = makeMat('mat_ship_chrome', 'metal_hardware', {
        color: '#D6E0EA', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_ship_rubber', 'secondary_trim', {
        color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLifeboat = makeMat('mat_ship_lifeboat', 'cloth_accent', {
        color: '#E85D2A', roughness: 0.34, metalness: 0.06
    });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matCabinGlow = makeMat('mat_ship_cabin_glow', 'emissive_core', {
        color: '#FFF2CC', roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF3B4B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4B', emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: '#FF3B4B', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF3B4B', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#2CE67B', roughness: 0.14, metalness: 0.05,
        emissive: '#2CE67B', emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: '#2CE67B', dayEmissiveIntensity: 0.35,
        nightEmissive: '#2CE67B', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavMast = makeMat('mat_nav_mast', 'emissive_core', {
        color: '#FFF5D6', roughness: 0.14, metalness: 0.05,
        emissive: '#FFF5D6', emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: '#FFF5D6', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF5D6', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });

    const containerMats = pal.containers.map((hex, i) =>
        makeMat(`mat_container_${i}`, 'primary_surface', {
            color: hex, roughness: 0.52, metalness: 0.18, microKind: 'panel_lines'
        })
    );

    const decalHullLivery = makeCanvasDecal('decal_ship_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(244, 247, 250, 0.94)';
        ctx.fillRect(18, 22, w - 36, 6);
        ctx.fillRect(18, h - 28, w - 36, 4);
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MY-CARGO 04', w * 0.44, h * 0.52, w * 0.68);
        ctx.strokeStyle = 'rgba(244, 247, 250, 0.94)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.86, h * 0.52, 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.79, h * 0.52);
        ctx.lineTo(w * 0.93, h * 0.52);
        ctx.stroke();
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.05 });

    const decalRadarScreen = makeCanvasDecal('decal_bridge_radar', (ctx, w, h) => {
        ctx.fillStyle = '#071B1E';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#18D88C';
        ctx.lineWidth = 3;
        for (const r of [w * 0.16, w * 0.30, w * 0.44]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.44);
        ctx.lineTo(cx, cy + w * 0.44);
        ctx.moveTo(cx - w * 0.44, cy);
        ctx.lineTo(cx + w * 0.44, cy);
        ctx.stroke();
        ctx.fillStyle = 'rgba(24, 216, 140, 0.28)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, w * 0.44, -0.9, -0.2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFCF40';
        ctx.fillRect(cx + 34, cy - 42, 10, 10);
        ctx.fillRect(cx - 56, cy + 24, 9, 9);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.15, metalness: 0.05,
        emissive: '#18D88C', emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: '#18D88C', dayEmissiveIntensity: 0.45,
        nightEmissive: '#18D88C', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_crimson;
        const gx = rHex(applied.accentColor, p.accent);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_lower_hull) matByName.mat_ship_lower_hull.color.set(p.lowerHull);
        if (matByName.mat_ship_superstructure) matByName.mat_ship_superstructure.color.set(p.superstructure);
        if (matByName.mat_ship_deck) matByName.mat_ship_deck.color.set(p.deck);
        if (matByName.mat_ship_funnel) matByName.mat_ship_funnel.color.set(p.funnel);
        if (matByName.mat_ship_crane) matByName.mat_ship_crane.color.set(p.crane);
        if (matByName.mat_ship_stripe) matByName.mat_ship_stripe.color.set(p.stripe);
        p.containers.forEach((hex, idx) => {
            if (matByName[`mat_container_${idx}`]) matByName[`mat_container_${idx}`].color.set(hex);
        });
        if (matByName.mat_ship_cabin_glow) {
            setDayEmissive(matByName.mat_ship_cabin_glow, gx, 0.18);
            setNightEmissive(matByName.mat_ship_cabin_glow, gx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-7, 7] }
    }));

    const hullZFracs = [-0.50, -0.38, -0.18, 0.18, 0.34, 0.45, 0.50];
    const hullPath = hullZFracs.map((f) => [0, 0, f * L.hullLen]);

    const makeHullSlice = (wBot, wMid, wTop, yBot, yMid, yTop) => [
        [0, yBot],
        [wBot, yBot + 0.02 * S],
        [wMid, yMid],
        [wTop, yTop],
        [0, yTop],
        [-wTop, yTop],
        [-wMid, yMid],
        [-wBot, yBot + 0.02 * S]
    ];

    const lowerProfiles = [
        { t: 0.00, wBot: 0.38, wMid: 0.68, wTop: 0.90 },
        { t: 0.12, wBot: 0.86, wMid: 1.12, wTop: 1.24 },
        { t: 0.32, wBot: 1.08, wMid: 1.26, wTop: 1.32 },
        { t: 0.68, wBot: 1.08, wMid: 1.26, wTop: 1.32 },
        { t: 0.84, wBot: 0.66, wMid: 0.88, wTop: 1.02 },
        { t: 0.95, wBot: 0.22, wMid: 0.36, wTop: 0.48 },
        { t: 1.00, wBot: 0.05, wMid: 0.08, wTop: 0.11 }
    ];

    const lowerStations = lowerProfiles.map((s) => ({
        t: s.t,
        profile: makeHullSlice(s.wBot * S, s.wMid * S, s.wTop * S, 0.0, L.waterlineY * 0.52, L.waterlineY)
    }));
    const lowerHullGeo = makeLoftSurface(hullPath, lowerStations, {
        tubularSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const lowerHullMesh = markNamedPart(makeMesh('ship_lower_hull', lowerHullGeo, matLowerHull));
    chassisPivot.add(lowerHullMesh);
    lowerHullGeo.dispose();

    const stripeStations = lowerProfiles.map((s) => ({
        t: s.t,
        profile: makeHullSlice(
            (s.wTop + 0.018) * S, (s.wTop + 0.028) * S, (s.wTop + 0.022) * S,
            L.waterlineY - 0.032 * S, L.waterlineY + 0.004 * S, L.waterlineY + 0.044 * S
        )
    }));
    const stripeGeo = makeLoftSurface(hullPath, stripeStations, {
        tubularSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    chassisPivot.add(makeMesh('ship_waterline_stripe', stripeGeo, matStripe));
    stripeGeo.dispose();

    const upperProfiles = [
        { t: 0.00, wBot: 0.92, wMid: 1.06, wTop: 1.14, yTop: L.deckY },
        { t: 0.12, wBot: 1.24, wMid: 1.31, wTop: 1.34, yTop: L.deckY },
        { t: 0.32, wBot: 1.32, wMid: 1.34, wTop: 1.34, yTop: L.deckY },
        { t: 0.68, wBot: 1.32, wMid: 1.34, wTop: 1.34, yTop: L.deckY },
        { t: 0.84, wBot: 1.02, wMid: 1.14, wTop: 1.22, yTop: L.deckY + 0.12 * S },
        { t: 0.95, wBot: 0.48, wMid: 0.64, wTop: 0.78, yTop: L.bowDeckY },
        { t: 1.00, wBot: 0.11, wMid: 0.16, wTop: 0.22, yTop: L.bowDeckY + 0.06 * S }
    ];
    const upperStations = upperProfiles.map((s) => ({
        t: s.t,
        profile: makeHullSlice(
            s.wBot * S, s.wMid * S, s.wTop * S,
            L.waterlineY + 0.012 * S, (L.waterlineY + s.yTop) * 0.5, s.yTop
        )
    }));
    const upperHullGeo = makeLoftSurface(hullPath, upperStations, {
        tubularSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const upperHullMesh = markNamedPart(makeMesh('ship_upper_hull', upperHullGeo, matHull));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    const bulbGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0.06 * S], [0.27 * S, 0.28 * S],
        [0.21 * S, 0.56 * S], [0.10 * S, 0.68 * S], [0, 0.72 * S]
    ], 12);
    bulbGeo.rotateX(Math.PI * 0.5);
    const bulbMesh = makeMesh('ship_bulbous_bow', bulbGeo, matLowerHull);
    bulbMesh.position.set(0, L.waterlineY * 0.42, L.halfL - 0.18 * S);
    chassisPivot.add(bulbMesh);
    bulbGeo.dispose();

    const deckPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.90, 0.06 * S, L.hullLen * 0.74, 0.014 * S, 2, 2.5));
    const deckPlate = makeMesh('ship_main_deck', deckPlateGeo, matDeck);
    deckPlate.position.set(0, L.deckY + 0.018 * S, -L.hullLen * 0.04);
    chassisPivot.add(deckPlate);
    deckPlateGeo.dispose();

    const bulwarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.bulwarkH, L.hullLen * 0.72, 0.016 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const bw = makeMesh(`hull_bulwark_${sgn > 0 ? 'l' : 'r'}`, bulwarkGeo, matHull);
        bw.position.set(sgn * (L.halfW - 0.06 * S), L.deckY + L.bulwarkH * 0.45, -L.hullLen * 0.04);
        chassisPivot.add(bw);
    }
    bulwarkGeo.dispose();

    const sternBulwark = makeMesh(
        'stern_bulwark',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.78, L.bulwarkH, 0.09 * S, 0.016 * S, 2, 2.4)),
        matHull
    );
    sternBulwark.position.set(0, L.deckY + L.bulwarkH * 0.45, -L.halfL + 0.09 * S);
    chassisPivot.add(sternBulwark);

    const bowCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.54, 0.08 * S, 1.05 * S, 0.02 * S, 2, 2.5, 0.72));
    const bowCap = makeMesh('forecastle_deck', bowCapGeo, matDeck);
    bowCap.position.set(0, L.bowDeckY - 0.02 * S, L.halfL - 0.98 * S);
    chassisPivot.add(bowCap);
    bowCapGeo.dispose();

    const winchBase = makeMesh('bow_anchor_windlass', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.24 * S, 0.36 * S, 0.02 * S, 2, 2.4)), matDarkIron);
    winchBase.position.set(0, L.bowDeckY + 0.12 * S, L.halfL - 0.96 * S);
    const winchDrumGeo = makeLatheProfile([[0, -0.38 * S], [0.11 * S, -0.38 * S], [0.11 * S, 0.38 * S], [0, 0.38 * S]], 10);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('bow_winch_drum', winchDrumGeo, matMetal);
    winchDrum.position.set(0, L.bowDeckY + 0.20 * S, L.halfL - 0.96 * S);
    chassisPivot.add(winchBase, winchDrum);
    winchDrumGeo.dispose();

    const bowMast = makeMesh('bow_jackstaff', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.022 * S, 0.88 * S], [0, 0.90 * S]], 8), matSuper);
    bowMast.position.set(0, L.bowDeckY, L.halfL - 0.34 * S);
    const bowLamp = makeMesh('bow_masthead_lamp', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.6), matNavMast, false);
    bowLamp.position.set(0, L.bowDeckY + 0.88 * S, L.halfL - 0.34 * S);
    chassisPivot.add(bowMast, bowLamp);

    const anchorPts = [
        [0, 0.14 * S], [0.03 * S, 0.14 * S], [0.03 * S, -0.10 * S],
        [0.14 * S, -0.06 * S], [0.16 * S, -0.13 * S], [0.04 * S, -0.18 * S],
        [-0.04 * S, -0.18 * S], [-0.16 * S, -0.13 * S], [-0.14 * S, -0.06 * S],
        [-0.03 * S, -0.10 * S], [-0.03 * S, 0.14 * S]
    ];
    const anchorGeo = makeBeveledExtrude(anchorPts, 0.045 * S, 0.008 * S, { axis: 'z' });
    for (const sgn of [-1, 1]) {
        const anc = makeMesh(`bow_anchor_${sgn > 0 ? 'l' : 'r'}`, anchorGeo, matDarkIron);
        anc.position.set(sgn * 0.72 * S, L.deckY - 0.18 * S, L.halfL - 0.90 * S);
        anc.rotation.y = sgn * 0.44;
        chassisPivot.add(anc);
    }
    anchorGeo.dispose();

    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.25, 0], [L.rBollard * 1.25, 0.03 * S],
        [L.rBollard * 0.85, 0.04 * S], [L.rBollard * 0.85, 0.16 * S],
        [L.rBollard * 1.15, 0.17 * S], [L.rBollard * 1.15, 0.21 * S], [0, 0.21 * S]
    ], 8);
    for (const [bx, by, bz, bTag] of [
        [0.62 * S, L.bowDeckY, L.halfL - 1.24 * S, 'fl'],
        [-0.62 * S, L.bowDeckY, L.halfL - 1.24 * S, 'fr'],
        [0.82 * S, L.deckY + 0.04 * S, -L.halfL + 0.34 * S, 'rl'],
        [-0.82 * S, L.deckY + 0.04 * S, -L.halfL + 0.34 * S, 'rr']
    ]) {
        const b = makeMesh(`mooring_bollard_${bTag}`, bollardGeo, matDarkIron);
        b.position.set(bx, by, bz);
        chassisPivot.add(b);
    }
    bollardGeo.dispose();

    const fenderGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rFender * 0.85, -0.18 * S], [L.rFender, -0.12 * S],
        [L.rFender, 0.12 * S], [L.rFender * 0.85, 0.18 * S], [0, 0.18 * S]
    ], 10);
    fenderGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        for (const [idx, fz] of [-0.26, -0.02, 0.22].entries()) {
            const fend = makeMesh(`hull_fender_${sgn > 0 ? 'l' : 'r'}_${idx}`, fenderGeo, matRubber);
            fend.position.set(sgn * (L.halfW + 0.035 * S), L.waterlineY + 0.44 * S, fz * L.hullLen);
            chassisPivot.add(fend);
        }
    }
    fenderGeo.dispose();

    mountSurfaceDecal('decal_hull_port', upperHullMesh, decalHullLivery, [2.15 * S, 0.44 * S], {
        face: '+x', offsetUV: [0.06 * S, 0.08 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_hull_stbd', upperHullMesh, decalHullLivery, [2.15 * S, 0.44 * S], {
        face: '-x', offsetUV: [-0.06 * S, 0.08 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    const cargoBayStartZ = L.craneZ + (L.hasDeckCrane ? 0.54 * S : 0.12 * S);
    const cargoBayEndZ = L.halfL - 1.56 * S;
    const cargoBayLen = Math.max(2.6 * S, cargoBayEndZ - cargoBayStartZ);
    const cargoBayMidZ = (cargoBayStartZ + cargoBayEndZ) * 0.5;

    const coamingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.78, 0.24 * S, cargoBayLen, 0.018 * S, 2, 2.5));
    const coamingMesh = markNamedPart(makeMesh('cargo_hatch_coaming', coamingGeo, matDarkIron));
    coamingMesh.position.set(0, L.deckY + 0.13 * S, cargoBayMidZ);
    chassisPivot.add(coamingMesh);
    coamingGeo.dispose();

    const rowCount = hullLength >= 8.8 ? 3 : 2;
    const colCount = 2;
    const contGapZ = 0.12 * S;
    const contGapX = 0.10 * S;
    const contLen = (cargoBayLen - 0.24 * S - (rowCount - 1) * contGapZ) / rowCount;
    const contW = (L.hullW * 0.72 - contGapX) / colCount;
    const contH = 0.56 * S;
    const contGeo = bakeConvexEdgeHighlight(makeRoundedBox(contW, contH, contLen, 0.022 * S, 2, 2.6));
    const contRibGeo = makeRoundedBox(contW + 0.026 * S, contH * 0.76, 0.048 * S, 0.008 * S, 1, 2.5);
    const contBaseY = L.deckY + 0.25 * S;

    let contIndex = 0;
    for (let tier = 0; tier < L.containerTiers; tier++) {
        for (let row = 0; row < rowCount; row++) {
            for (let col = 0; col < colCount; col++) {
                const cx = (col === 0 ? -0.5 : 0.5) * (contW + contGapX);
                const cz = cargoBayStartZ + 0.12 * S + contLen * 0.5 + row * (contLen + contGapZ);
                const cy = contBaseY + contH * 0.5 + tier * (contH + 0.012 * S);
                const matC = containerMats[(contIndex + tier * 2) % containerMats.length];
                const box = makeMesh(`shipping_container_t${tier}_r${row}_c${col}`, contGeo, matC);
                box.position.set(cx, cy, cz);
                chassisPivot.add(box);
                for (const ribF of [-0.30, 0.0, 0.30]) {
                    const rib = makeMesh(`container_rib_${contIndex}_${ribF}`, contRibGeo, matC);
                    rib.position.set(cx, cy, cz + ribF * contLen);
                    chassisPivot.add(rib);
                }
                contIndex++;
            }
        }
    }
    contGeo.dispose();
    contRibGeo.dispose();

    const bridgeGroup = makeGroup('bridge_superstructure');
    bridgeGroup.position.set(0, L.deckY + 0.03 * S, L.bridgeZ);
    chassisPivot.add(bridgeGroup);

    const l1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeL1H, L.bridgeD, 0.032 * S, 2, 2.5));
    const l1Mesh = markNamedPart(makeMesh('bridge_level_1', l1Geo, matSuper));
    l1Mesh.position.set(0, L.bridgeL1H * 0.5, 0);
    bridgeGroup.add(l1Mesh);
    l1Geo.dispose();

    const l2Y = L.bridgeL1H;
    const l2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.90, L.bridgeL2H, L.bridgeD * 0.86, 0.030 * S, 2, 2.5));
    const l2Mesh = makeMesh('bridge_level_2', l2Geo, matSuper);
    l2Mesh.position.set(0, l2Y + L.bridgeL2H * 0.5, -0.05 * S);
    bridgeGroup.add(l2Mesh);
    l2Geo.dispose();

    const portholeGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.035 * S], [0.08 * S, 0.045 * S], [0, 0.045 * S]], 10);
    portholeGeo.rotateX(Math.PI * 0.5);
    const portholeGlassGeo = makeLatheProfile([[0, 0], [0.078 * S, 0], [0.078 * S, 0.02 * S], [0, 0.02 * S]], 10);
    portholeGlassGeo.rotateX(Math.PI * 0.5);
    for (const px of [-0.58 * S, 0, 0.58 * S]) {
        const frame = makeMesh(`cabin_porthole_f_${px}`, portholeGeo, matMetal);
        frame.position.set(px, l2Y + L.bridgeL2H * 0.54, L.bridgeD * 0.43 - 0.05 * S);
        const glow = makeMesh(`cabin_porthole_glow_${px}`, portholeGlassGeo, matCabinGlow, false);
        glow.position.set(px, l2Y + L.bridgeL2H * 0.54, L.bridgeD * 0.43 - 0.025 * S);
        bridgeGroup.add(frame, glow);
    }
    portholeGeo.dispose();
    portholeGlassGeo.dispose();

    const whBaseY = l2Y + L.bridgeL2H;
    const whW = L.bridgeW * 0.84;
    const whD = L.bridgeD * 0.72;
    const whFloor = makeMesh('wheelhouse_floor', bakeConvexEdgeHighlight(makeRoundedBox(whW + 0.08 * S, 0.12 * S, whD + 0.08 * S, 0.018 * S, 2, 2.5)), matDeck);
    whFloor.position.set(0, whBaseY + 0.05 * S, 0.04 * S);
    bridgeGroup.add(whFloor);

    const whRearWall = makeMesh('wheelhouse_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(whW * 0.96, L.wheelhouseH, 0.14 * S, 0.018 * S, 2, 2.5)), matSuper);
    whRearWall.position.set(0, whBaseY + L.wheelhouseH * 0.5 + 0.08 * S, -whD * 0.5 + 0.11 * S);
    bridgeGroup.add(whRearWall);

    const whLowerCoaming = makeMesh('wheelhouse_front_coaming', bakeConvexEdgeHighlight(makeRoundedBox(whW, 0.24 * S, whD * 0.94, 0.020 * S, 2, 2.5)), matSuper);
    whLowerCoaming.position.set(0, whBaseY + 0.20 * S, 0.04 * S);
    bridgeGroup.add(whLowerCoaming);

    const pillarGeo = makeRoundedBox(0.085 * S, L.wheelhouseH, 0.085 * S, 0.014 * S, 1, 2.5);
    for (const [px, pz, pTag] of [
        [whW * 0.46, whD * 0.46 + 0.04 * S, 'fl'],
        [-whW * 0.46, whD * 0.46 + 0.04 * S, 'fr'],
        [0, whD * 0.46 + 0.04 * S, 'fc'],
        [whW * 0.46, -whD * 0.12 + 0.04 * S, 'ml'],
        [-whW * 0.46, -whD * 0.12 + 0.04 * S, 'mr']
    ]) {
        const pil = makeMesh(`wheelhouse_pillar_${pTag}`, pillarGeo, matSuper);
        pil.position.set(px, whBaseY + L.wheelhouseH * 0.5 + 0.08 * S, pz);
        bridgeGroup.add(pil);
    }
    pillarGeo.dispose();

    const glassH = L.wheelhouseH * 0.64;
    const glassY = whBaseY + 0.30 * S + glassH * 0.5;
    const frontGlass = makeMesh('wheelhouse_glass_front', makeRoundedBox(whW * 0.90, glassH, 0.028 * S, 0.006 * S, 1, 2.5), matGlass, false);
    frontGlass.position.set(0, glassY, whD * 0.47 + 0.04 * S);
    frontGlass.userData.aoOccluder = false;
    bridgeGroup.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const sideGlass = makeMesh(`wheelhouse_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, glassH, whD * 0.78, 0.006 * S, 1, 2.5), matGlass, false);
        sideGlass.position.set(sgn * (whW * 0.47), glassY, 0.06 * S);
        sideGlass.userData.aoOccluder = false;
        bridgeGroup.add(sideGlass);
    }

    const helmConsole = makeMesh('bridge_helm_console', makeRecessedPanel(whW * 0.68, 0.34 * S, 0.28 * S, 0.025 * S, 0.04 * S, 0.008 * S, { upAxis: '+y' }), matDarkIron);
    helmConsole.position.set(0, whBaseY + 0.36 * S, whD * 0.24 + 0.04 * S);
    helmConsole.userData.aoOccluder = false;
    bridgeGroup.add(helmConsole);

    mountSurfaceDecal('decal_bridge_radar_screen', helmConsole, decalRadarScreen, [0.22 * S, 0.16 * S], {
        face: '+y', offsetUV: [0.16 * S, 0], surfaceOffset: 0.005 * S, parent: bridgeGroup
    });

    const helmWheelGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 6, 12);
    const helmWheel = makeMesh('bridge_helm_wheel', helmWheelGeo, matBrass, false);
    helmWheel.position.set(-0.10 * S, whBaseY + 0.56 * S, whD * 0.18 + 0.04 * S);
    helmWheel.rotation.x = -0.35;
    helmWheel.userData.aoOccluder = false;
    bridgeGroup.add(helmWheel);
    helmWheelGeo.dispose();

    const whRoofY = whBaseY + L.wheelhouseH + 0.12 * S;
    const whRoof = markNamedPart(makeMesh(
        'wheelhouse_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(whW + 0.24 * S, 0.12 * S, whD + 0.26 * S, 0.024 * S, 2, 2.5)),
        matSuper
    ));
    whRoof.position.set(0, whRoofY, 0.06 * S);
    bridgeGroup.add(whRoof);

    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.10 * S, 0.56 * S, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = makeMesh(`bridge_wing_${tag}`, wingGeo, matSuper);
        wing.position.set(sgn * (whW * 0.5 + 0.24 * S), whBaseY + 0.08 * S, 0.18 * S);
        const navBox = makeMesh(`nav_light_housing_${tag}`, makeRoundedBox(0.12 * S, 0.14 * S, 0.14 * S, 0.016 * S, 1, 2.5), matDarkIron);
        navBox.position.set(sgn * (whW * 0.5 + 0.48 * S), whBaseY + 0.24 * S, 0.34 * S);
        const navLens = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.08 * S, 0.014 * S, 1, 2.5), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (whW * 0.5 + 0.50 * S), whBaseY + 0.24 * S, 0.38 * S);
        bridgeGroup.add(wing, navBox, navLens);
        makeStrutBetween(`bridge_wing_brace_${tag}`, [sgn * (L.bridgeW * 0.44), l2Y + 0.16 * S, 0.18 * S], [sgn * (whW * 0.5 + 0.42 * S), whBaseY + 0.06 * S, 0.18 * S], 0.032 * S, matMetal, { parent: bridgeGroup });
    }
    wingGeo.dispose();

    const funnelY = whBaseY + 0.10 * S;
    const funnelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFunnel * 2.1, 0.96 * S, L.rFunnel * 2.7, 0.08 * S, 2, 2.4, 0.84));
    const funnelBody = markNamedPart(makeMesh('ship_funnel_casing', funnelGeo, matFunnel));
    funnelBody.position.set(0.26 * S, funnelY + 0.44 * S, -L.bridgeD * 0.42);
    const funnelCap = makeMesh('ship_funnel_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.rFunnel * 1.86, 0.16 * S, L.rFunnel * 2.38, 0.05 * S, 2, 2.4)), matDarkIron);
    funnelCap.position.set(0.26 * S, funnelY + 0.94 * S, -L.bridgeD * 0.42);
    const funnelBand = makeMesh('ship_funnel_band', makeRoundedBox(L.rFunnel * 2.16, 0.14 * S, L.rFunnel * 2.76, 0.05 * S, 1, 2.4), matStripe);
    funnelBand.position.set(0.26 * S, funnelY + 0.56 * S, -L.bridgeD * 0.42);
    bridgeGroup.add(funnelBody, funnelCap, funnelBand);
    funnelGeo.dispose();

    const exhaustPipeGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.26 * S], [0.06 * S, 0.26 * S], [0, 0.22 * S]], 10);
    for (const ez of [-0.14 * S, 0.14 * S]) {
        const ep = makeMesh(`funnel_exhaust_${ez > 0 ? 'f' : 'r'}`, exhaustPipeGeo, matMetal);
        ep.position.set(0.26 * S, funnelY + 0.98 * S, -L.bridgeD * 0.42 + ez);
        bridgeGroup.add(ep);
    }
    exhaustPipeGeo.dispose();

    const lifeboatGeo = makeLatheProfile([
        [0, -0.44 * S], [0.16 * S, -0.34 * S], [0.20 * S, 0], [0.16 * S, 0.34 * S], [0, 0.44 * S]
    ], 12);
    lifeboatGeo.rotateX(Math.PI * 0.5);
    const lifeboatMesh = markNamedPart(makeMesh('starboard_lifeboat', lifeboatGeo, matLifeboat));
    lifeboatMesh.position.set(-L.bridgeW * 0.5 - 0.14 * S, l2Y + 0.24 * S, -0.18 * S);
    bridgeGroup.add(lifeboatMesh);
    lifeboatGeo.dispose();

    for (const dz of [-0.46 * S, 0.10 * S]) {
        makeStrutBetween(`lifeboat_davit_${dz > 0 ? 'f' : 'r'}`,
            [-L.bridgeW * 0.46, l2Y - 0.04 * S, dz],
            [-L.bridgeW * 0.5 - 0.22 * S, l2Y + 0.48 * S, dz],
            0.030 * S, matMetal, { parent: bridgeGroup }
        );
    }

    const mastBaseY = whRoofY + 0.05 * S;
    const mastPole = makeMesh('radar_mast_pole', makeLatheProfile([[0, 0], [L.rMast * 1.4, 0], [L.rMast, 0.96 * S], [0, 0.98 * S]], 8), matSuper);
    mastPole.position.set(-0.18 * S, mastBaseY, 0.04 * S);
    const mastYard = makeMesh('radar_mast_yardarm', makeRoundedBox(0.86 * S, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.5), matSuper);
    mastYard.position.set(-0.18 * S, mastBaseY + 0.54 * S, 0.04 * S);
    const mastTopLight = makeMesh('mast_top_beacon', makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.016 * S, 1, 2.5), matNavMast, false);
    mastTopLight.position.set(-0.18 * S, mastBaseY + 1.00 * S, 0.04 * S);
    bridgeGroup.add(mastPole, mastYard, mastTopLight);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot,
        [-0.18 * S, L.deckY + 0.03 * S + mastBaseY + 0.78 * S, L.bridgeZ + 0.04 * S],
        { role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y' } }
    ));
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.07 * S, 0.11 * S, 0.016 * S, 2, 2.5)), matSuper);
    const radarHub = makeMesh('radar_scanner_hub', makeLatheProfile([[0, -0.06 * S], [0.08 * S, -0.06 * S], [0.08 * S, 0.06 * S], [0, 0.06 * S]], 8), matDarkIron);
    radarPivot.add(radarBar, radarHub);

    let craneBoomHost = null;
    if (L.hasDeckCrane) {
        const pedGeo = makeLatheProfile([[0, 0], [0.28 * S, 0], [0.24 * S, 0.66 * S], [0, 0.66 * S]], 12);
        const cranePed = makeMesh('deck_crane_pedestal', pedGeo, matCrane);
        cranePed.position.set(0, L.deckY + 0.02 * S, L.craneZ);
        chassisPivot.add(cranePed);
        pedGeo.dispose();

        const craneTurretPivot = markNamedPart(mountPivotAtLocal('crane_turret_pivot', chassisPivot, [0, L.deckY + 0.66 * S, L.craneZ], {
            role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const turretHost = makeOffsetGroup(craneTurretPivot, 'crane_turret_offset', { rot: [0, 0.18, 0] });

        const craneHouse = makeMesh('deck_crane_house', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.68 * S, 0.64 * S, 0.03 * S, 2, 2.5)), matCrane);
        craneHouse.position.set(0, 0.34 * S, -0.04 * S);
        const craneCabGlass = makeMesh('deck_crane_cab_glass', makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.012 * S, 1, 2.5), matGlass, false);
        craneCabGlass.position.set(0.20 * S, 0.42 * S, 0.20 * S);
        const craneWinch = makeMesh('deck_crane_winch', makeRoundedBox(0.32 * S, 0.22 * S, 0.26 * S, 0.02 * S, 1, 2.5), matDarkIron);
        craneWinch.position.set(0, 0.48 * S, -0.34 * S);
        turretHost.add(craneHouse, craneCabGlass, craneWinch);

        const craneBoomPivot = markNamedPart(mountPivotAtLocal('crane_boom_pivot', turretHost, [0, 0.56 * S, 0.20 * S], {
            role: 'boom_pitch', axes: ['x'], limitsDeg: { x: [-40, 20] }
        }));
        craneBoomHost = makeOffsetGroup(craneBoomPivot, 'crane_boom_offset', { rot: [-0.46, 0, 0] });

        const boomLen = 2.65 * S;
        const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, boomLen, 0.024 * S, 2, 2.5, 0.78));
        const boomMesh = makeMesh('deck_crane_boom', boomGeo, matCrane);
        boomMesh.position.set(0, 0.04 * S, boomLen * 0.5 - 0.10 * S);
        const tipSheave = makeMesh('deck_crane_sheave', makeRoundedBox(0.28 * S, 0.28 * S, 0.24 * S, 0.024 * S, 1, 2.5), matDarkIron);
        tipSheave.position.set(0, 0.04 * S, boomLen - 0.06 * S);
        craneBoomHost.add(boomMesh, tipSheave);
        boomGeo.dispose();

        const cable = makeMesh('deck_crane_cable', makeLatheProfile([[0, -0.62 * S], [0.018 * S, -0.62 * S], [0.018 * S, 0], [0, 0]], 6), matDarkIron);
        cable.position.set(0, -0.04 * S, boomLen - 0.06 * S);
        cable.rotation.x = 0.46;
        const hookBlock = makeMesh('deck_crane_hook_block', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.14 * S, 0.022 * S, 2, 2.5)), matCrane);
        hookBlock.position.set(0, -0.64 * S, boomLen + 0.20 * S);
        hookBlock.rotation.x = 0.46;
        craneBoomHost.add(cable, hookBlock);

        buildTelescopingPiston(
            'crane_luff_piston',
            turretHost, [0, 0.14 * S, 0.30 * S],
            craneBoomHost, [0, -0.06 * S, 1.05 * S],
            [0.052 * S, 0.032 * S],
            { cylinder: matCrane, rod: matChrome },
            { maxStrokeRatio: 2.0 }
        );
    }

    const skegMesh = makeMesh('stern_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.44 * S, 0.86 * S, 0.024 * S, 2, 2.4)), matLowerHull);
    skegMesh.position.set(0, 0.24 * S, -L.halfL + 0.62 * S);
    chassisPivot.add(skegMesh);

    const propZ = -L.halfL + 0.16 * S;
    const propY = 0.28 * S;
    makeStrutBetween('propeller_shaft', [0, propY, -L.halfL + 0.56 * S], [0, propY, propZ], 0.052 * S, matMetal, { parent: chassisPivot });

    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', chassisPivot, [0, propY, propZ], {
        role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 140, spinAxis: 'z' }
    }));
    const propHubGeo = makeLatheProfile([[0, -0.09 * S], [0.065 * S, -0.06 * S], [0.072 * S, 0.08 * S], [0, 0.10 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_hub', propHubGeo, matBrass));
    propHubGeo.dispose();

    const bladePts = [[0, 0.04 * S], [0.075 * S, 0.14 * S], [0.085 * S, L.rProp], [0, L.rProp * 1.04], [-0.065 * S, L.rProp * 0.88], [-0.05 * S, 0.14 * S]];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.024 * S, 0.005 * S, { axis: 'z' });
    for (let i = 0; i < 4; i++) {
        const bGroup = makeGroup(`prop_blade_mount_${i}`);
        bGroup.rotation.z = (i * Math.PI) / 2;
        const bMesh = makeMesh(`propeller_blade_${i}`, bladeGeo, matBrass);
        bMesh.rotation.y = 0.36;
        bGroup.add(bMesh);
        propPivot.add(bGroup);
    }
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, 0.32 * S, -L.halfL - 0.06 * S], {
        role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderStock = makeMesh('rudder_stock', makeLatheProfile([[0, -0.10 * S], [0.036 * S, -0.10 * S], [0.036 * S, 0.38 * S], [0, 0.38 * S]], 8), matDarkIron);
    const rudderPts = [[0.06 * S, 0.24 * S], [0.06 * S, -0.24 * S], [-0.28 * S, -0.22 * S], [-0.30 * S, 0.20 * S]];
    const rudderBladeGeo = makeBeveledExtrude(rudderPts, 0.065 * S, 0.012 * S, { axis: 'x' });
    const rudderBlade = makeMesh('rudder_blade', rudderBladeGeo, matLowerHull);
    rudderBlade.position.set(0, 0, -0.06 * S);
    rudderPivot.add(rudderStock, rudderBlade);
    rudderBladeGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.03 * S + whBaseY + 0.16 * S, L.bridgeZ - 0.04 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('vfx_exhaust', chassisPivot, [0.26 * S, L.deckY + 0.03 * S + funnelY + 1.24 * S, L.bridgeZ - L.bridgeD * 0.42], [0, 0, 0], {
        accepts: ['vfx_trail']
    });
    if (craneBoomHost) {
        addSocket('claw_tip', craneBoomHost, [0, -0.78 * S, 2.65 * S + 0.20 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addCollider({
        name: 'col_ship_hull', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY * 0.52, 0], halfExtents: [L.halfW, L.deckY * 0.52, L.halfL], layer: 'vehicle'
    });
    addCollider({
        name: 'col_ship_bridge', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY + (L.bridgeL1H + L.bridgeL2H + L.wheelhouseH) * 0.52, L.bridgeZ],
        halfExtents: [L.bridgeW * 0.54, (L.bridgeL1H + L.bridgeL2H + L.wheelhouseH) * 0.52, L.bridgeD * 0.54], layer: 'vehicle'
    });
    addCollider({
        name: 'col_ship_cargo', type: 'box', parentNode: chassisPivot,
        center: [0, contBaseY + (contH * L.containerTiers) * 0.5, cargoBayMidZ],
        halfExtents: [L.hullW * 0.38, (contH * L.containerTiers) * 0.52, cargoBayLen * 0.5], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            hullLength: Number(L.hullLen.toFixed(4)),
            beamWidth: Number(L.hullW.toFixed(4)),
            draftDepth: Number(L.waterlineY.toFixed(4))
        }
    });
}