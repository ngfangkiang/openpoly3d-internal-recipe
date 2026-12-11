// Asset: harbor_ferry_boat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft (Watercraft / Harbor Ferry) | Rig: wheeled_vehicle
// Sculpted double-chine hull, articulated hydraulic bow ramp, glazed wheelhouse, twin props & radar

export const meta = {
    id: 'harbor_ferry_boat',
    name: 'Harbor Ferry Boat',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'passenger_transport', 'openable_ramp'],
    sceneTags: ['vehicle', 'boat', 'ferry', 'harbor', 'port', 'watercraft', 'maritime', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_classic', options: ['harbor_classic', 'nordic_fjord', 'sunset_commuter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.2, max: 9.8, step: 0.65 },
        hasUpperDeck: { type: 'boolean', group: 'structure', default: true },
        rampOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Classic', values: { colorway: 'harbor_classic', accentColor: '', hullLength: 8.4, hasUpperDeck: true, rampOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shuttle', values: { colorway: 'sunset_commuter', accentColor: '', hullLength: 7.2, hasUpperDeck: false, rampOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Fjord Open', values: { colorway: 'nordic_fjord', accentColor: '', hullLength: 9.8, hasUpperDeck: true, rampOpen: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Crossing', values: { colorway: 'harbor_classic', accentColor: '#00E5FF', hullLength: 9.1, hasUpperDeck: true, rampOpen: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cargo Deck Ferry', values: { colorway: 'nordic_fjord', accentColor: '#FF9E2C', hullLength: 7.85, hasUpperDeck: false, rampOpen: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['harbor_tugboat', 'port_gantry_crane', 'harbor_lighthouse_beacon', 'coastal_cargo_barge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_classic', 'nordic_fjord', 'sunset_commuter'], 'harbor_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 7.2, 9.8, 8.4);
    const hasUpperDeck = options.hasUpperDeck !== undefined ? Boolean(options.hasUpperDeck) : true;
    const rampOpen = clamp(options.rampOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasUpperDeck, rampOpen, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_classic: {
            hull: '#1E4E79', lowerHull: '#8F2D2D', cabin: '#F4F1E8',
            stripe: '#E05A2B', trim: '#252B33', wood: '#A47143',
            awning: '#2B6CB0', light: '#FFE599', badge: 'HARBOR FERRY 04'
        },
        nordic_fjord: {
            hull: '#243B53', lowerHull: '#7A2828', cabin: '#EEF5FB',
            stripe: '#D4A24C', trim: '#1F242B', wood: '#8D6340',
            awning: '#2F6FD6', light: '#A8F0FF', badge: 'FJORD EXPRESS 07'
        },
        sunset_commuter: {
            hull: '#2E6F5E', lowerHull: '#8B342A', cabin: '#FFF6E5',
            stripe: '#E86F38', trim: '#2B2F36', wood: '#9C6B3F',
            awning: '#C93B4B', light: '#FFBE55', badge: 'BAY SHUTTLE 12'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_classic;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        hullL: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beamW: 3.16 * S,
        halfBeam: 1.58 * S,
        keelY: 0.0,
        chineY: 0.56 * S,
        deckY: 1.12 * S,
        gunwaleY: 1.48 * S,
        cabinW: 2.48 * S,
        cabinHalfW: 1.24 * S,
        cabinFrontZ: hullLength * 0.16 * S,
        cabinRearZ: -hullLength * 0.30 * S,
        cabinH: 1.54 * S,
        upperDeckY: 2.66 * S,
        bridgeW: 2.10 * S,
        bridgeHalfW: 1.05 * S,
        bridgeFrontZ: hullLength * 0.14 * S,
        bridgeRearZ: -hullLength * 0.05 * S,
        bridgeH: 1.38 * S,
        bridgeRoofY: 4.04 * S,
        bowRampZ: hullLength * 0.44 * S,
        rampW: 1.72 * S,
        rampLen: 1.28 * S,
        rProp: 0.25 * S,
        rBuoy: 0.22 * S,
        rFender: 0.12 * S,
        hasUpperDeck
    });

    const matHull = makeMat('mat_ferry_hull', 'primary_surface', { color: pal.hull, roughness: 0.30, metalness: 0.10, hdrClearcoat: 0.65, microKind: 'panel_lines' });
    const matLowerHull = makeMat('mat_ferry_lower_hull', 'secondary_trim', { color: pal.lowerHull, roughness: 0.58, metalness: 0.04 });
    const matCabin = makeMat('mat_ferry_cabin', 'primary_surface', { color: pal.cabin, roughness: 0.38, metalness: 0.05 });
    const matStripe = makeMat('mat_ferry_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.44, metalness: 0.04 });
    const matTrim = makeMat('mat_ferry_trim', 'secondary_trim', { color: pal.trim, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matWood = makeMat('mat_ferry_deck_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matAwning = makeMat('mat_ferry_awning', 'cloth_accent', { color: pal.awning, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matChrome = makeMat('mat_ferry_steel', 'metal_hardware', { color: '#C6D1DC', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_ferry_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92 });
    const matGlass = makeMat('mat_ferry_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matCabinLight = makeMat('mat_ferry_cabin_light', 'emissive_core', {
        color: lightHex, roughness: 0.16, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_ferry_nav_port', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.04,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.8 : 0.35,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.35, nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.8, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_ferry_nav_stbd', 'emissive_core', {
        color: '#2EE57A', roughness: 0.14, metalness: 0.04,
        emissive: '#2EE57A', emissiveIntensity: nightMode ? 1.8 : 0.35,
        dayEmissive: '#2EE57A', dayEmissiveIntensity: 0.35, nightEmissive: '#2EE57A', nightEmissiveIntensity: 1.8, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('mat_ferry_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.72, w, h * 0.16);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, h * 0.64, w, h * 0.06);
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.badge, w * 0.5, h * 0.34, w * 0.88);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04 });

    const matHelmScreen = makeCanvasDecal('mat_ferry_helm_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B2A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.50, h * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.50, h * 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.50);
        ctx.lineTo(w * 0.30 + h * 0.28, h * 0.50 - h * 0.18);
        ctx.stroke();
        ctx.fillStyle = '#48CAE4';
        ctx.font = `bold ${Math.round(h * 0.16)}px monospace`;
        ctx.fillText('HDG 042°', w * 0.56, h * 0.34, w * 0.38);
        ctx.fillStyle = '#90E0EF';
        ctx.fillText('SPD 11.4 KT', w * 0.56, h * 0.58, w * 0.38);
        ctx.fillStyle = '#FFBE0B';
        ctx.fillText('DEPTH 14.2M', w * 0.56, h * 0.80, w * 0.38);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    const matCrestDecal = makeCanvasDecal('mat_ferry_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.hull;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.5, h * 0.74);
        ctx.moveTo(w * 0.34, h * 0.38);
        ctx.lineTo(w * 0.66, h * 0.38);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.56, w * 0.20, 0.2 * Math.PI, 0.8 * Math.PI);
        ctx.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_classic;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_ferry_hull) matByName.mat_ferry_hull.color.set(p.hull);
        if (matByName.mat_ferry_lower_hull) matByName.mat_ferry_lower_hull.color.set(p.lowerHull);
        if (matByName.mat_ferry_cabin) matByName.mat_ferry_cabin.color.set(p.cabin);
        if (matByName.mat_ferry_stripe) matByName.mat_ferry_stripe.color.set(p.stripe);
        if (matByName.mat_ferry_awning) matByName.mat_ferry_awning.color.set(p.awning);
        if (matByName.mat_ferry_cabin_light) {
            matByName.mat_ferry_cabin_light.color.set(lx);
            setDayEmissive(matByName.mat_ferry_cabin_light, lx, 0.22);
            setNightEmissive(matByName.mat_ferry_cabin_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const makeHullStation = (halfW, keelY, chineY, deckY, chineRatio = 0.86, keelRatio = 0.42) => [
        [0, keelY],
        [halfW * keelRatio, keelY + 0.05 * S],
        [halfW * chineRatio, chineY],
        [halfW, deckY],
        [0, deckY],
        [-halfW, deckY],
        [-halfW * chineRatio, chineY],
        [-halfW * keelRatio, keelY + 0.05 * S]
    ];

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.72],
        [0, 0, -L.halfL * 0.25],
        [0, 0, L.halfL * 0.25],
        [0, 0, L.halfL * 0.66],
        [0, 0, L.halfL * 0.90],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: makeHullStation(L.halfBeam * 0.78, L.keelY + 0.22 * S, L.chineY + 0.08 * S, L.deckY, 0.84, 0.46) },
        { t: 0.14, profile: makeHullStation(L.halfBeam * 0.95, L.keelY + 0.06 * S, L.chineY, L.deckY, 0.87, 0.48) },
        { t: 0.37, profile: makeHullStation(L.halfBeam, L.keelY, L.chineY, L.deckY, 0.89, 0.50) },
        { t: 0.62, profile: makeHullStation(L.halfBeam, L.keelY, L.chineY, L.deckY, 0.88, 0.48) },
        { t: 0.83, profile: makeHullStation(L.halfBeam * 0.86, L.keelY + 0.08 * S, L.chineY + 0.04 * S, L.deckY, 0.82, 0.36) },
        { t: 0.95, profile: makeHullStation(L.halfBeam * 0.64, L.keelY + 0.26 * S, L.chineY + 0.16 * S, L.deckY, 0.76, 0.28) },
        { t: 1.00, profile: makeHullStation(L.halfBeam * 0.56, L.keelY + 0.44 * S, L.chineY + 0.28 * S, L.deckY, 0.74, 0.24) }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: lodSeg(26, 16), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('ferry_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const lowerHullGeo = makeLoftSurface(hullPts, [
        { t: 0.00, profile: makeHullStation(L.halfBeam * 0.70, L.keelY + 0.20 * S, L.chineY - 0.02 * S, L.chineY + 0.06 * S, 0.88, 0.46) },
        { t: 0.14, profile: makeHullStation(L.halfBeam * 0.86, L.keelY + 0.04 * S, L.chineY - 0.06 * S, L.chineY + 0.04 * S, 0.90, 0.48) },
        { t: 0.37, profile: makeHullStation(L.halfBeam * 0.92, L.keelY - 0.01 * S, L.chineY - 0.06 * S, L.chineY + 0.04 * S, 0.92, 0.50) },
        { t: 0.62, profile: makeHullStation(L.halfBeam * 0.92, L.keelY - 0.01 * S, L.chineY - 0.06 * S, L.chineY + 0.04 * S, 0.91, 0.48) },
        { t: 0.83, profile: makeHullStation(L.halfBeam * 0.74, L.keelY + 0.06 * S, L.chineY - 0.02 * S, L.chineY + 0.06 * S, 0.86, 0.36) },
        { t: 0.95, profile: makeHullStation(L.halfBeam * 0.52, L.keelY + 0.24 * S, L.chineY + 0.08 * S, L.chineY + 0.14 * S, 0.80, 0.28) },
        { t: 1.00, profile: makeHullStation(L.halfBeam * 0.44, L.keelY + 0.42 * S, L.chineY + 0.18 * S, L.chineY + 0.24 * S, 0.78, 0.24) }
    ], {
        tubularSeg: lodSeg(22, 14), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const lowerHullMesh = makeMesh('ferry_lower_hull_antifoul', lowerHullGeo, matLowerHull);
    chassisPivot.add(lowerHullMesh);
    lowerHullGeo.dispose();

    const keelSkeg = makeMesh('ferry_keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, L.hullL * 0.62, 0.03 * S, 2, 2.4)), matLowerHull);
    keelSkeg.position.set(0, L.keelY + 0.12 * S, -0.30 * S);
    chassisPivot.add(keelSkeg);

    const rubPts = [
        [L.halfBeam * 0.78, L.deckY - 0.06 * S, -L.halfL + 0.04 * S],
        [L.halfBeam * 0.98, L.deckY - 0.06 * S, -L.halfL * 0.68],
        [L.halfBeam * 1.02, L.deckY - 0.06 * S, 0],
        [L.halfBeam * 0.89, L.deckY - 0.06 * S, L.halfL * 0.64],
        [L.halfBeam * 0.62, L.deckY - 0.06 * S, L.halfL * 0.96]
    ];
    for (const sgn of [-1, 1]) {
        const sidePts = rubPts.map(([x, y, z]) => [sgn * x, y, z]);
        const rubGeo = makeTaperedTube(sidePts, 0.075 * S, lodSeg(22, 14), 8, { profile: 'd_trim', aspect: 1.25, normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`hull_rub_rail_${sgn > 0 ? 'l' : 'r'}`, rubGeo, matTrim));
        rubGeo.dispose();
    }
    const sternRub = makeMesh('stern_rub_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.79, 0.13 * S, 0.12 * S, 0.03 * S, 2, 2.4)), matTrim);
    sternRub.position.set(0, L.deckY - 0.06 * S, -L.halfL - 0.02 * S);
    chassisPivot.add(sternRub);

    const fenderGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rFender * 0.75, -0.20 * S], [L.rFender, -0.14 * S],
        [L.rFender, 0.14 * S], [L.rFender * 0.75, 0.20 * S], [0, 0.22 * S]
    ], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, zPos] of [-L.halfL * 0.56, -L.halfL * 0.08, L.halfL * 0.42].entries()) {
            const xOff = sgn * (L.halfBeam * (idx === 2 ? 0.96 : 1.03));
            const fender = makeMesh(`dock_fender_${tag}_${idx + 1}`, fenderGeo, matTrim);
            fender.position.set(xOff, L.deckY - 0.34 * S, zPos);
            chassisPivot.add(fender);
            makeStrutBetween(`fender_lanyard_${tag}_${idx + 1}`, [xOff - sgn * 0.05 * S, L.deckY - 0.06 * S, zPos], [xOff, L.deckY - 0.16 * S, zPos], 0.018 * S, matChrome, { parent: chassisPivot });
        }
    }
    fenderGeo.dispose();

    const mainDeck = makeMesh('main_deck_planks', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.88, 0.08 * S, L.hullL * 0.88, 0.02 * S, 2, 2.5)), matWood);
    mainDeck.position.set(0, L.deckY + 0.02 * S, -0.06 * S);
    chassisPivot.add(mainDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bulwark = makeMesh(`side_bulwark_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.gunwaleY - L.deckY, L.hullL * 0.72, 0.024 * S, 2, 2.4)), matCabin);
        bulwark.position.set(sgn * (L.halfBeam - 0.10 * S), L.deckY + (L.gunwaleY - L.deckY) * 0.5 - 0.01 * S, -0.18 * S);
        const capRail = makeMesh(`bulwark_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.048 * S, L.hullL * 0.73, 0.014 * S, 2, 2.4)), matWood);
        capRail.position.set(sgn * (L.halfBeam - 0.10 * S), L.gunwaleY + 0.012 * S, -0.18 * S);
        chassisPivot.add(bulwark, capRail);

        const railTopY = L.gunwaleY + 0.36 * S;
        const railZ0 = -L.halfL * 0.88;
        const railZ1 = L.halfL * 0.62;
        makeStrutBetween(`main_rail_top_${tag}`, [sgn * (L.halfBeam - 0.10 * S), railTopY, railZ0], [sgn * (L.halfBeam - 0.10 * S), railTopY, railZ1], 0.022 * S, matChrome, { parent: chassisPivot });
        for (const zPost of [railZ0 + 0.05 * S, -L.halfL * 0.45, 0, L.halfL * 0.36, railZ1 - 0.05 * S]) {
            makeStrutBetween(`main_stanchion_${tag}_${Math.round(zPost * 10)}`, [sgn * (L.halfBeam - 0.10 * S), L.gunwaleY, zPost], [sgn * (L.halfBeam - 0.10 * S), railTopY, zPost], 0.018 * S, matChrome, { parent: chassisPivot });
        }
    }

    const sternBulwark = makeMesh('stern_bulwark', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.74, L.gunwaleY - L.deckY, 0.12 * S, 0.024 * S, 2, 2.4)), matCabin);
    sternBulwark.position.set(0, L.deckY + (L.gunwaleY - L.deckY) * 0.5 - 0.01 * S, -L.halfL + 0.12 * S);
    const sternCap = makeMesh('stern_bulwark_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.76, 0.048 * S, 0.15 * S, 0.014 * S, 2, 2.4)), matWood);
    sternCap.position.set(0, L.gunwaleY + 0.012 * S, -L.halfL + 0.12 * S);
    chassisPivot.add(sternBulwark, sternCap);

    for (const sgn of [-1, 1]) {
        for (const zCleat of [-L.halfL * 0.78, L.halfL * 0.56]) {
            const cleatBase = makeMesh(`mooring_cleat_${sgn > 0 ? 'l' : 'r'}_${zCleat > 0 ? 'f' : 'r'}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.24 * S, 0.018 * S, 1, 2.4), matBrass);
            cleatBase.position.set(sgn * (L.halfBeam * (zCleat > 0 ? 0.78 : 0.86)), L.gunwaleY + 0.05 * S, zCleat);
            chassisPivot.add(cleatBase);
        }
    }

    const bowRampPivot = markNamedPart(mountPivotAtLocal('bow_ramp_pivot', chassisPivot, [0, L.deckY + 0.04 * S, L.bowRampZ], {
        role: 'boarding_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 102] }, defaultOpenRatio: rampOpen
    }));
    const rampAngleRad = rampOpen * (96 * Math.PI / 180);
    const bowRampHost = makeOffsetGroup(bowRampPivot, 'bow_ramp_offset', { rot: [rampAngleRad, 0, 0] });
    const rampSlab = makeMesh('bow_ramp_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampLen, 0.09 * S, 0.02 * S, 2, 2.5)), matTrim);
    rampSlab.position.set(0, L.rampLen * 0.5, 0);
    const rampLip = makeMesh('bow_ramp_tip_flap', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW * 0.96, 0.18 * S, 0.055 * S, 0.012 * S, 1, 2.4)), matStripe);
    rampLip.position.set(0, L.rampLen + 0.06 * S, 0.015 * S);
    bowRampHost.add(rampSlab, rampLip);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`bow_ramp_guard_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, L.rampLen * 0.94, 0.18 * S, 0.016 * S, 2, 2.4)), matCabin);
        cheek.position.set(sgn * (L.rampW * 0.5 - 0.02 * S), L.rampLen * 0.48, -0.05 * S);
        bowRampHost.add(cheek);

        const pylon = makeMesh(`bow_gantry_post_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 1.06 * S, 0.18 * S, 0.025 * S, 2, 2.4)), matCabin);
        pylon.position.set(sgn * (L.rampW * 0.5 + 0.12 * S), L.deckY + 0.52 * S, L.bowRampZ - 0.34 * S);
        chassisPivot.add(pylon);

        buildTelescopingPiston(
            `ramp_piston_${sgn > 0 ? 'l' : 'r'}`,
            chassisPivot, [sgn * (L.rampW * 0.5 + 0.12 * S), L.deckY + 0.92 * S, L.bowRampZ - 0.26 * S],
            bowRampHost, [sgn * (L.rampW * 0.5 + 0.02 * S), L.rampLen * 0.56, -0.05 * S],
            [0.036 * S, 0.022 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.3 }
        );
    }

    const cabinLen = L.cabinFrontZ - L.cabinRearZ;
    const cabinMidZ = (L.cabinFrontZ + L.cabinRearZ) * 0.5;
    const cabinBaseH = 0.62 * S;
    const cabinWinH = 0.72 * S;
    const cabinHeaderH = L.cabinH - cabinBaseH - cabinWinH;

    const cabinLower = makeMesh('main_cabin_lower_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, cabinBaseH, cabinLen, 0.04 * S, 2, 2.4)), matCabin);
    cabinLower.position.set(0, L.deckY + cabinBaseH * 0.5, cabinMidZ);
    const cabinBand = makeMesh('main_cabin_accent_stripe', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.024 * S, 0.14 * S, cabinLen + 0.024 * S, 0.02 * S, 2, 2.4)), matStripe);
    cabinBand.position.set(0, L.deckY + cabinBaseH - 0.14 * S, cabinMidZ);
    const cabinHeader = makeMesh('main_cabin_header', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.02 * S, cabinHeaderH, cabinLen + 0.02 * S, 0.03 * S, 2, 2.4)), matCabin);
    cabinHeader.position.set(0, L.upperDeckY - cabinHeaderH * 0.5, cabinMidZ);
    const upperDeckSlab = markNamedPart(makeMesh('upper_deck_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.24 * S, 0.12 * S, cabinLen + 0.44 * S, 0.035 * S, 2, 2.5)), matCabin));
    upperDeckSlab.position.set(0, L.upperDeckY + 0.05 * S, cabinMidZ - 0.10 * S);
    chassisPivot.add(cabinLower, cabinBand, cabinHeader, upperDeckSlab);

    const winY = L.deckY + cabinBaseH + cabinWinH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`cabin_side_glass_${tag}`, makeRoundedBox(0.03 * S, cabinWinH, cabinLen - 0.26 * S, 0.008 * S, 1, 2.4), matGlass, false);
        sideGlass.position.set(sgn * (L.cabinHalfW - 0.05 * S), winY, cabinMidZ);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);

        const mullionCount = 5;
        for (let i = 0; i < mullionCount; i++) {
            const mz = L.cabinRearZ + 0.12 * S + (cabinLen - 0.24 * S) * (i / (mullionCount - 1));
            const pillar = makeMesh(`cabin_pillar_${tag}_${i}`, makeRoundedBox(0.11 * S, cabinWinH + 0.04 * S, 0.12 * S, 0.018 * S, 1, 2.4), matCabin);
            pillar.position.set(sgn * (L.cabinHalfW - 0.04 * S), winY, mz);
            chassisPivot.add(pillar);
        }

        const bench = makeMesh(`saloon_bench_${tag}`, makeRoundedBox(0.42 * S, 0.36 * S, cabinLen * 0.72, 0.03 * S, 1, 2.4), matWood);
        bench.position.set(sgn * (L.cabinHalfW - 0.34 * S), L.deckY + 0.22 * S, cabinMidZ);
        chassisPivot.add(bench);

        const ring = makeMesh(`life_buoy_${tag}`, new THREE.TorusGeometry(L.rBuoy, 0.055 * S, 8, lodSeg(16, 12)), matStripe);
        ring.rotation.y = Math.PI * 0.5;
        ring.position.set(sgn * (L.cabinHalfW + 0.065 * S), L.deckY + cabinBaseH * 0.62, L.cabinRearZ + 0.68 * S);
        chassisPivot.add(ring);
    }

    const frontCabinGlass = makeMesh('cabin_front_glass', makeRoundedBox(L.cabinW - 0.28 * S, cabinWinH, 0.03 * S, 0.008 * S, 1, 2.4), matGlass, false);
    frontCabinGlass.position.set(0, winY, L.cabinFrontZ - 0.05 * S);
    frontCabinGlass.userData.aoOccluder = false;
    chassisPivot.add(frontCabinGlass);

    const aftDoorAlcove = makeMesh('cabin_aft_door_alcove', makeRecessedPanel(0.92 * S, 1.38 * S, 0.14 * S, 0.08 * S, 0.09 * S, 0.015 * S), matTrim);
    aftDoorAlcove.rotation.y = Math.PI;
    aftDoorAlcove.position.set(0, L.deckY + 0.72 * S, L.cabinRearZ - 0.01 * S);
    const cabinStrip = makeMesh('cabin_interior_light_strip', makeRoundedBox(0.24 * S, 0.04 * S, cabinLen * 0.65, 0.01 * S, 1, 2.4), matCabinLight, false);
    cabinStrip.position.set(0, L.upperDeckY - 0.08 * S, cabinMidZ);
    chassisPivot.add(aftDoorAlcove, cabinStrip);

    const bridgeLen = L.bridgeFrontZ - L.bridgeRearZ;
    const bridgeMidZ = (L.bridgeFrontZ + L.bridgeRearZ) * 0.5;
    const bridgeBaseH = 0.58 * S;
    const bridgeWinH = 0.64 * S;

    const bridgeLower = markNamedPart(makeMesh('wheelhouse_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, bridgeBaseH, bridgeLen, 0.04 * S, 2, 2.4)), matCabin));
    bridgeLower.position.set(0, L.upperDeckY + 0.10 * S + bridgeBaseH * 0.5, bridgeMidZ);
    const bridgeRoof = markNamedPart(makeMesh('wheelhouse_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.28 * S, 0.14 * S, bridgeLen + 0.42 * S, 0.035 * S, 2, 2.5)), matCabin));
    bridgeRoof.position.set(0, L.bridgeRoofY, bridgeMidZ + 0.08 * S);
    const bridgeVisor = makeMesh('wheelhouse_visor_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.30 * S, 0.07 * S, 0.20 * S, 0.016 * S, 2, 2.4)), matHull);
    bridgeVisor.position.set(0, L.bridgeRoofY - 0.04 * S, L.bridgeFrontZ + 0.24 * S);
    chassisPivot.add(bridgeLower, bridgeRoof, bridgeVisor);

    const brWinBotY = L.upperDeckY + 0.10 * S + bridgeBaseH;
    const brWinTopY = L.bridgeRoofY - 0.06 * S;
    const brWinMidY = (brWinBotY + brWinTopY) * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bridge_corner_f_${tag}`, [sgn * (L.bridgeHalfW - 0.06 * S), brWinBotY - 0.02 * S, L.bridgeFrontZ - 0.06 * S], [sgn * (L.bridgeHalfW - 0.08 * S), brWinTopY + 0.02 * S, L.bridgeFrontZ + 0.08 * S], 0.048 * S, matCabin, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`bridge_corner_r_${tag}`, [sgn * (L.bridgeHalfW - 0.06 * S), brWinBotY - 0.02 * S, L.bridgeRearZ + 0.06 * S], [sgn * (L.bridgeHalfW - 0.06 * S), brWinTopY + 0.02 * S, L.bridgeRearZ + 0.06 * S], 0.048 * S, matCabin, { embed: 0.02 * S, parent: chassisPivot });

        const brSideGlass = makeMesh(`bridge_side_glass_${tag}`, makeRoundedBox(0.026 * S, bridgeWinH, bridgeLen - 0.18 * S, 0.006 * S, 1, 2.4), matGlass, false);
        brSideGlass.position.set(sgn * (L.bridgeHalfW - 0.07 * S), brWinMidY, bridgeMidZ);
        brSideGlass.userData.aoOccluder = false;
        chassisPivot.add(brSideGlass);

        const navHousing = makeMesh(`nav_light_housing_${tag}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.18 * S, 0.02 * S, 1, 2.4), matTrim);
        navHousing.position.set(sgn * (L.bridgeHalfW + 0.14 * S), L.bridgeRoofY - 0.06 * S, L.bridgeFrontZ + 0.04 * S);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.06 * S, 0.015 * S, 1, 2.4), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (L.bridgeHalfW + 0.15 * S), L.bridgeRoofY - 0.06 * S, L.bridgeFrontZ + 0.12 * S);
        chassisPivot.add(navHousing, navLens);
    }

    makeStrutBetween('bridge_center_mullion', [0, brWinBotY - 0.02 * S, L.bridgeFrontZ - 0.05 * S], [0, brWinTopY + 0.02 * S, L.bridgeFrontZ + 0.09 * S], 0.036 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot });
    const brFrontGlass = makeMesh('bridge_front_glass', makeRoundedBox(L.bridgeW - 0.18 * S, bridgeWinH + 0.02 * S, 0.028 * S, 0.006 * S, 1, 2.4), matGlass, false);
    brFrontGlass.rotation.x = -0.18;
    brFrontGlass.position.set(0, brWinMidY, L.bridgeFrontZ + 0.01 * S);
    brFrontGlass.userData.aoOccluder = false;
    const bridgeRearWall = makeMesh('bridge_rear_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW - 0.08 * S, bridgeWinH + 0.06 * S, 0.10 * S, 0.02 * S, 1, 2.4)), matCabin);
    bridgeRearWall.position.set(0, brWinMidY, L.bridgeRearZ + 0.06 * S);
    chassisPivot.add(brFrontGlass, bridgeRearWall);

    const helmConsole = makeMesh('helm_console', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.56 * S, 0.44 * S, 0.03 * S, 2, 2.4)), matTrim);
    helmConsole.position.set(0, L.upperDeckY + 0.36 * S, L.bridgeFrontZ - 0.28 * S);
    const helmRim = makeMesh('helm_wheel_rim', new THREE.TorusGeometry(0.19 * S, 0.022 * S, 6, lodSeg(14, 10)), matBrass);
    helmRim.rotation.x = 0.32;
    helmRim.position.set(0, L.upperDeckY + 0.72 * S, L.bridgeFrontZ - 0.46 * S);
    const helmHub = makeMesh('helm_wheel_hub', makeLatheProfile([[0, -0.04 * S], [0.045 * S, -0.04 * S], [0.045 * S, 0.04 * S], [0, 0.04 * S]], 8), matBrass);
    helmHub.rotation.x = Math.PI * 0.5 + 0.32;
    helmHub.position.copy(helmRim.position);
    const helmChair = makeMesh('captain_chair', makeRoundedBox(0.46 * S, 0.58 * S, 0.44 * S, 0.04 * S, 2, 2.4), matTrim);
    helmChair.position.set(0, L.upperDeckY + 0.40 * S, L.bridgeRearZ + 0.42 * S);
    chassisPivot.add(helmConsole, helmRim, helmHub, helmChair);

    mountSurfaceDecal('helm_mfd_decal', helmConsole, matHelmScreen, [0.46 * S, 0.23 * S], { face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.06 * S] });

    const funnelGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.32 * S, 0.96 * S], [0.28 * S, 1.04 * S], [0, 1.04 * S]
    ], lodSeg(14, 10), [0.85, 1, 1.35]);
    const funnelMesh = markNamedPart(makeMesh('ferry_smokestack_funnel', funnelGeo, matStripe));
    funnelMesh.position.set(0.18 * S, L.upperDeckY + 0.06 * S, L.bridgeRearZ - 0.58 * S);
    funnelMesh.rotation.x = -0.14;
    const funnelCapGeo = makeLatheProfile([
        [0, 0], [0.33 * S, 0], [0.31 * S, 0.22 * S], [0.26 * S, 0.24 * S], [0, 0.24 * S]
    ], lodSeg(14, 10), [0.85, 1, 1.35]);
    const funnelCap = makeMesh('funnel_top_cowl', funnelCapGeo, matTrim);
    funnelCap.position.set(0.18 * S, L.upperDeckY + 0.94 * S, L.bridgeRearZ - 0.70 * S);
    funnelCap.rotation.x = -0.14;
    chassisPivot.add(funnelMesh, funnelCap);
    funnelGeo.dispose();
    funnelCapGeo.dispose();

    const mastBaseY = L.bridgeRoofY + 0.06 * S;
    const mastZ = bridgeMidZ - 0.08 * S;
    makeStrutBetween('radar_mast_post', [0, mastBaseY, mastZ], [0, mastBaseY + 0.86 * S, mastZ - 0.14 * S], [0.055 * S, 0.036 * S], matCabin, { parent: chassisPivot });
    makeStrutBetween('radar_mast_crossbar', [-0.42 * S, mastBaseY + 0.56 * S, mastZ - 0.09 * S], [0.42 * S, mastBaseY + 0.56 * S, mastZ - 0.09 * S], 0.022 * S, matChrome, { parent: chassisPivot });
    const mastLight = makeMesh('masthead_lantern', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.025 * S, 1, 2.4), matCabinLight, false);
    mastLight.position.set(0, mastBaseY + 0.90 * S, mastZ - 0.14 * S);
    makeStrutBetween('vhf_whip_antenna', [-L.bridgeHalfW * 0.74, mastBaseY, bridgeMidZ - 0.24 * S], [-L.bridgeHalfW * 0.82, mastBaseY + 1.24 * S, bridgeMidZ - 0.44 * S], [0.018 * S, 0.008 * S], matChrome, { parent: chassisPivot });
    chassisPivot.add(mastLight);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastBaseY + 0.62 * S, mastZ - 0.09 * S], {
        role: 'radar_scanner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.09 * S, 0.14 * S, 0.022 * S, 2, 2.5)), matCabin);
    radarBar.position.set(0, 0.04 * S, 0);
    radarPivot.add(radarBar);

    for (const sgn of [-1, 1]) {
        const horn = makeMesh(`air_horn_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.022 * S, 0], [0.055 * S, 0.24 * S], [0.045 * S, 0.24 * S], [0, 0.06 * S]], 10), matBrass);
        horn.rotation.x = Math.PI * 0.5;
        horn.position.set(sgn * 0.44 * S, mastBaseY + 0.08 * S, L.bridgeFrontZ + 0.04 * S);
        chassisPivot.add(horn);
    }

    if (L.hasUpperDeck) {
        const aftStartZ = L.bridgeRearZ - 0.96 * S;
        const aftEndZ = L.cabinRearZ - 0.22 * S;
        const aftMidZ = (aftStartZ + aftEndZ) * 0.5;
        const aftLen = Math.max(0.85 * S, aftStartZ - aftEndZ);
        const awningH = 1.18 * S;

        const awningRoof = markNamedPart(makeMesh('upper_deck_awning', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.08 * S, 0.08 * S, aftLen + 0.22 * S, 0.024 * S, 2, 2.4)), matAwning));
        awningRoof.position.set(0, L.upperDeckY + 0.10 * S + awningH, aftMidZ);
        chassisPivot.add(awningRoof);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const [pIdx, pz] of [aftStartZ + 0.04 * S, aftEndZ - 0.04 * S].entries()) {
                makeStrutBetween(`awning_post_${tag}_${pIdx}`, [sgn * (L.cabinHalfW - 0.04 * S), L.upperDeckY + 0.08 * S, pz], [sgn * (L.cabinHalfW - 0.04 * S), L.upperDeckY + 0.10 * S + awningH, pz], 0.028 * S, matChrome, { parent: chassisPivot });
            }
            const upBench = makeMesh(`upper_deck_bench_${tag}`, makeRoundedBox(0.42 * S, 0.34 * S, aftLen * 0.76, 0.03 * S, 1, 2.4), matWood);
            upBench.position.set(sgn * (L.cabinHalfW - 0.36 * S), L.upperDeckY + 0.26 * S, aftMidZ);
            chassisPivot.add(upBench);

            const upRailY = L.upperDeckY + 0.62 * S;
            makeStrutBetween(`upper_rail_${tag}`, [sgn * (L.cabinHalfW + 0.06 * S), upRailY, L.cabinRearZ - 0.24 * S], [sgn * (L.cabinHalfW + 0.06 * S), upRailY, L.bridgeFrontZ + 0.12 * S], 0.020 * S, matChrome, { parent: chassisPivot });
        }
        makeStrutBetween('upper_rail_aft', [-L.cabinHalfW - 0.06 * S, L.upperDeckY + 0.62 * S, L.cabinRearZ - 0.24 * S], [L.cabinHalfW + 0.06 * S, L.upperDeckY + 0.62 * S, L.cabinRearZ - 0.24 * S], 0.020 * S, matChrome, { parent: chassisPivot });

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`aft_ladder_rail_${sgn > 0 ? 'l' : 'r'}`, [0.68 * S + sgn * 0.18 * S, L.deckY + 0.04 * S, L.cabinRearZ - 0.34 * S], [0.68 * S + sgn * 0.18 * S, L.upperDeckY + 0.12 * S, L.cabinRearZ - 0.16 * S], 0.020 * S, matChrome, { parent: chassisPivot });
        }
        for (let r = 1; r <= 4; r++) {
            const frac = r / 5;
            const ry = L.deckY + 0.04 * S + (L.upperDeckY - L.deckY) * frac;
            const rz = L.cabinRearZ - 0.34 * S + 0.18 * S * frac;
            makeStrutBetween(`aft_ladder_rung_${r}`, [0.50 * S, ry, rz], [0.86 * S, ry, rz], 0.015 * S, matChrome, { parent: chassisPivot });
        }
    } else {
        for (const sgn of [-1, 1]) {
            const raft = makeMesh(`liferaft_canister_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, -0.34 * S], [0.16 * S, -0.30 * S], [0.18 * S, 0], [0.16 * S, 0.30 * S], [0, 0.34 * S]], 10), matCabin);
            raft.rotation.z = Math.PI * 0.5;
            raft.position.set(sgn * 0.72 * S, L.upperDeckY + 0.28 * S, L.cabinRearZ + 0.56 * S);
            chassisPivot.add(raft);
        }
    }

    const propBladeGeo = makeRoundedBox(0.09 * S, L.rProp * 0.92, 0.024 * S, 0.012 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 0.58 * S;
        const py = L.keelY + 0.28 * S;
        const pz = -L.halfL + 0.62 * S;
        makeStrutBetween(`prop_shaft_${tag}`, [px, py + 0.24 * S, pz + 0.72 * S], [px, py, pz], 0.036 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`prop_strut_${tag}`, [px, py + 0.36 * S, pz + 0.16 * S], [px, py, pz + 0.08 * S], 0.028 * S, matLowerHull, { parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${tag}_pivot`, chassisPivot, [px, py, pz], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        const hub = makeMesh(`prop_hub_${tag}`, makeLatheProfile([[0, -0.09 * S], [0.065 * S, -0.06 * S], [0.065 * S, 0.07 * S], [0, 0.09 * S]], 10), matBrass);
        hub.rotation.x = Math.PI * 0.5;
        propPivot.add(hub);
        for (let b = 0; b < 3; b++) {
            const ang = (b * Math.PI * 2) / 3;
            const bladeGrp = makeGroup(`prop_blade_grp_${tag}_${b}`);
            bladeGrp.rotation.z = ang;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, propBladeGeo, matBrass);
            blade.position.set(0, L.rProp * 0.48, 0);
            blade.rotation.y = 0.42;
            bladeGrp.add(blade);
            propPivot.add(bladeGrp);
        }
    }
    propBladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.keelY + 0.48 * S, -L.halfL + 0.26 * S], {
        role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderGeo = makeLoftSurface([[0, 0.06 * S, 0], [0, -0.38 * S, 0]], [
        { t: 0, profile: 'airfoil', thickness: 0.07 * S, chord: 0.42 * S },
        { t: 1, profile: 'airfoil', thickness: 0.05 * S, chord: 0.34 * S }
    ], { tubularSeg: 4, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, -1] });
    const rudderBlade = makeMesh('ferry_rudder_blade', rudderGeo, matLowerHull);
    rudderBlade.position.set(0, 0, 0.08 * S);
    rudderPivot.add(rudderBlade);
    rudderGeo.dispose();

    mountSurfaceDecal('ferry_nameplate_l', hullMesh, matHullDecal, [2.10 * S, 0.44 * S], { face: '+x', surfaceOffset: 0.006, conformToSurface: 'auto', offsetUV: [0, 0.22 * S] });
    mountSurfaceDecal('ferry_nameplate_r', hullMesh, matHullDecal, [2.10 * S, 0.44 * S], { face: '-x', surfaceOffset: 0.006, conformToSurface: 'auto', offsetUV: [0, 0.22 * S] });
    mountSurfaceDecal('bridge_crest_front', bridgeLower, matCrestDecal, [0.42 * S, 0.42 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 });

    addSocket('driver_seat', chassisPivot, [0, L.upperDeckY + 0.42 * S, L.bridgeRearZ + 0.44 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [L.cabinHalfW - 0.36 * S, L.deckY + 0.42 * S, cabinMidZ + 0.60 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [L.cabinHalfW - 0.36 * S, L.deckY + 0.42 * S, cabinMidZ - 0.60 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_3', chassisPivot, [-(L.cabinHalfW - 0.36 * S), L.deckY + 0.42 * S, cabinMidZ + 0.60 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_4', chassisPivot, [-(L.cabinHalfW - 0.36 * S), L.deckY + 0.42 * S, cabinMidZ - 0.60 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('vfx_exhaust', chassisPivot, [0.18 * S, L.upperDeckY + 1.18 * S, L.bridgeRearZ - 0.74 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([hullMesh, cabinLower, bridgeLower, bridgeRoof], { name: 'col_ferry_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bowRampHost, { name: 'col_ferry_bow_ramp', type: 'box', parentNode: bowRampHost, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            hullLength: Number(L.hullL.toFixed(4)),
            beamWidth: Number(L.beamW.toFixed(4)),
            draftHeight: Number(L.chineY.toFixed(4)),
            wheelRadius: 0,
            wheelbase: Number((L.hullL * 0.65).toFixed(4))
        }
    });
}