// Asset: speedboat | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Deep-V Racing Speedboat
// Twin Articulated Outboards, Spinning Props, Teak Open Cockpit, Hydraulic Sunpad Hatch & Optional Wake Tower

export const meta = {
    id: 'speedboat',
    name: 'Speedboat',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_hatch', 'spinning_propeller'],
    sceneTags: ['vehicle', 'boat', 'speedboat', 'watercraft', 'marine', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'riviera_cobalt', options: ['riviera_cobalt', 'regatta_crimson', 'coast_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.6, max: 5.8, step: 0.2 },
        hasWakeTower: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Riviera Cobalt', values: { colorway: 'riviera_cobalt', accentColor: '', hullLength: 5.2, hasWakeTower: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Runabout', values: { colorway: 'regatta_crimson', accentColor: '', hullLength: 4.6, hasWakeTower: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Cruiser Open', values: { colorway: 'riviera_cobalt', accentColor: '', hullLength: 5.8, hasWakeTower: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Coast Patrol', values: { colorway: 'coast_rescue', accentColor: '#00E5FF', hullLength: 5.2, hasWakeTower: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Regatta Open Bay', values: { colorway: 'regatta_crimson', accentColor: '#FF9E2C', hullLength: 5.4, hasWakeTower: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_wooden_dock', 'jet_ski_racer', 'coastal_lighthouse_beacon', 'marina_fuel_buoy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, makeFuselageCockpitSection,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['riviera_cobalt', 'regatta_crimson', 'coast_rescue'], 'riviera_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.6, 5.8, 5.2);
    const hasWakeTower = options.hasWakeTower !== undefined ? Boolean(options.hasWakeTower) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasWakeTower, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        riviera_cobalt: {
            hull: '#EEF5FB', stripe: '#1E56A0', trim: '#232A34', upholstery: '#F4EDE0',
            seatBolster: '#1E56A0', teak: '#9C6B3F', light: '#00E5FF', code: 'RV-07'
        },
        regatta_crimson: {
            hull: '#F7F4EE', stripe: '#C93B4B', trim: '#1F232B', upholstery: '#EDE6DA',
            seatBolster: '#C93B4B', teak: '#8E5F35', light: '#FF9E2C', code: 'RG-77'
        },
        coast_rescue: {
            hull: '#E6EEF5', stripe: '#E85D22', trim: '#222A35', upholstery: '#353E4A',
            seatBolster: '#E85D22', teak: '#7D5A3B', light: '#00E5FF', code: 'CG-19'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.riviera_cobalt;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        maxHalfW: 1.02 * S,
        sternHalfW: 0.86 * S,
        deckY: 0.90 * S,
        cockpitFloorY: 0.28 * S,
        cockpitRearZ: -hullLength * 0.24 * S,
        cockpitFrontZ: hullLength * 0.18 * S,
        cockpitHalfW: 0.78 * S,
        transomZ: -hullLength * 0.5 * S,
        swimPlatformD: 0.44 * S,
        motorX: 0.34 * S,
        motorMountY: 0.64 * S,
        motorZ: -hullLength * 0.5 * S - 0.14 * S,
        rProp: 0.145 * S,
        hatchLen: hullLength * 0.20 * S,
        hatchW: 1.46 * S,
        hasWakeTower
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.18, metalness: 0.08, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.10
    });
    const matStripe = makeMat('mat_boat_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.82
    });
    const matTrim = makeMat('mat_boat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_boat_rubber', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTeak = makeMat('mat_boat_teak', 'wood_natural', {
        color: pal.teak, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matUpholstery = makeMat('mat_boat_upholstery', 'cloth_accent', {
        color: pal.upholstery, roughness: 0.66, metalness: 0.02, microKind: 'leather'
    });
    const matBolster = makeMat('mat_boat_bolster', 'cloth_accent', {
        color: pal.seatBolster, roughness: 0.64, metalness: 0.04, microKind: 'leather'
    });
    const matChrome = makeMat('mat_boat_chrome', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSteel = makeMat('mat_boat_steel', 'metal_hardware', {
        color: '#8D98A6', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', {
        color: '#7EC8E8', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLifeRing = makeMat('mat_boat_lifering', 'cloth_accent', {
        color: '#E85334', roughness: 0.54, metalness: 0.02
    });
    const matLight = makeMat('mat_boat_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_boat_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.3,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_boat_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.3,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavWhite = makeMat('mat_boat_nav_white', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalLivery = makeCanvasDecal('decal_boat_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.04, h * 0.72);
        ctx.lineTo(w * 0.96, h * 0.26);
        ctx.lineTo(w * 0.92, h * 0.48);
        ctx.lineTo(w * 0.06, h * 0.86);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = lightHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.10, h * 0.88);
        ctx.lineTo(w * 0.88, h * 0.54);
        ctx.lineTo(w * 0.86, h * 0.62);
        ctx.lineTo(w * 0.12, h * 0.94);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.12, h * 0.36, w * 0.56);
    }, { width: 512, height: 192, roughness: 0.24, metalness: 0.10 });

    const decalHelmHud = makeCanvasDecal('decal_helm_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0B1420';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        const cx1 = w * 0.26, cy = h * 0.52, rG = h * 0.34;
        ctx.beginPath();
        ctx.arc(cx1, cy, rG, Math.PI * 0.75, Math.PI * 2.25);
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.moveTo(cx1, cy);
        ctx.lineTo(cx1 + rG * 0.72, cy - rG * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#E8F6FF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('42 KTS', cx1, cy + rG * 0.55, w * 0.36);
        ctx.strokeStyle = '#29B6F6';
        ctx.lineWidth = 2;
        ctx.strokeRect(w * 0.52, h * 0.16, w * 0.40, h * 0.68);
        ctx.fillStyle = '#12334D';
        ctx.fillRect(w * 0.53, h * 0.18, w * 0.38, h * 0.64);
        ctx.strokeStyle = '#00E676';
        ctx.beginPath();
        ctx.moveTo(w * 0.58, h * 0.74);
        ctx.lineTo(w * 0.68, h * 0.50);
        ctx.lineTo(w * 0.78, h * 0.44);
        ctx.lineTo(w * 0.86, h * 0.28);
        ctx.stroke();
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 20px monospace';
        ctx.fillText('GPS HDG 045', w * 0.72, h * 0.28, w * 0.34);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 0.95 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.riviera_cobalt;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_stripe) matByName.mat_boat_stripe.color.set(p.stripe);
        if (matByName.mat_boat_upholstery) matByName.mat_boat_upholstery.color.set(p.upholstery);
        if (matByName.mat_boat_bolster) matByName.mat_boat_bolster.color.set(p.seatBolster);
        if (matByName.mat_boat_teak) matByName.mat_boat_teak.color.set(p.teak);
        if (matByName.mat_boat_light) {
            matByName.mat_boat_light.color.set(lx);
            setDayEmissive(matByName.mat_boat_light, lx, 0.28);
            setNightEmissive(matByName.mat_boat_light, lx, 1.55);
        }
        if (matByName.decal_helm_hud) {
            setDayEmissive(matByName.decal_helm_hud, lx, 0.30);
            setNightEmissive(matByName.decal_helm_hud, lx, 0.95);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const hullPts = [
        [0, 0, L.transomZ],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, 0.04 * S],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, L.halfL * 0.72],
        [0, 0, L.halfL * 0.93],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(L.sternHalfW, 0.84 * S, 0.84 * S, 0.08 * S, 0.66 * S, { chineY: 0.36 * S, bellyWidthRatio: 0.36, closed: true, crownY: 0.88 * S }), scaleX: 1, scaleY: 1 },
        { t: 0.22, profile: makeFuselageCockpitSection(0.96 * S, 0.88 * S, 0.88 * S, 0.06 * S, 0.74 * S, { chineY: 0.36 * S, bellyWidthRatio: 0.34, closed: true, crownY: 0.90 * S }), scaleX: 1, scaleY: 1 },
        { t: 0.25, profile: makeFuselageCockpitSection(0.98 * S, 0.88 * S, L.cockpitFloorY, 0.06 * S, 0.74 * S, { chineY: 0.36 * S, bellyWidthRatio: 0.34 }), scaleX: 1, scaleY: 1 },
        { t: 0.51, profile: makeFuselageCockpitSection(L.maxHalfW, 0.92 * S, L.cockpitFloorY, 0.05 * S, L.cockpitHalfW, { chineY: 0.38 * S, bellyWidthRatio: 0.30 }), scaleX: 1, scaleY: 1 },
        { t: 0.68, profile: makeFuselageCockpitSection(0.92 * S, 0.95 * S, L.cockpitFloorY + 0.04 * S, 0.08 * S, 0.66 * S, { chineY: 0.42 * S, bellyWidthRatio: 0.24 }), scaleX: 1, scaleY: 1 },
        { t: 0.71, profile: makeFuselageCockpitSection(0.88 * S, 0.96 * S, 0.96 * S, 0.10 * S, 0.62 * S, { chineY: 0.44 * S, bellyWidthRatio: 0.22, closed: true, crownY: 1.03 * S }), scaleX: 1, scaleY: 1 },
        { t: 0.86, profile: makeFuselageCockpitSection(0.56 * S, 0.98 * S, 0.98 * S, 0.18 * S, 0.38 * S, { chineY: 0.52 * S, bellyWidthRatio: 0.14, closed: true, crownY: 1.04 * S }), scaleX: 1, scaleY: 1 },
        { t: 0.96, profile: makeFuselageCockpitSection(0.18 * S, 0.98 * S, 0.98 * S, 0.38 * S, 0.12 * S, { chineY: 0.66 * S, bellyWidthRatio: 0.08, closed: true, crownY: 1.01 * S }), scaleX: 1, scaleY: 1 },
        { t: 1.00, profile: makeFuselageCockpitSection(0.03 * S, 0.97 * S, 0.97 * S, 0.68 * S, 0.02 * S, { chineY: 0.82 * S, bellyWidthRatio: 0.04, closed: true, crownY: 0.98 * S }), scaleX: 1, scaleY: 1 }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 28, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('boat_deep_v_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const keelSkeg = makeMesh('hull_keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.11 * S, L.length * 0.72, 0.018 * S, 2, 2.4)), matStripe);
    keelSkeg.position.set(0, 0.06 * S, -0.18 * S);
    chassisPivot.add(keelSkeg);

    const bowAccentPts = [
        [0, 1.045 * S, L.cockpitFrontZ + 0.14 * S],
        [0, 1.052 * S, L.halfL * 0.70],
        [0, 1.015 * S, L.halfL * 0.93]
    ];
    const foredeckTeak = makeMesh('foredeck_teak_inlay', makeLoftSurface(bowAccentPts, [
        { t: 0.0, profile: 'rect', scaleX: 0.36 * S, scaleY: 0.022 * S },
        { t: 0.6, profile: 'rect', scaleX: 0.24 * S, scaleY: 0.020 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.07 * S, scaleY: 0.016 * S }
    ], { tubularSeg: 10, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }), matTeak);
    chassisPivot.add(foredeckTeak);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubPts = [
            [sgn * (L.sternHalfW + 0.012 * S), 0.83 * S, L.transomZ + 0.02 * S],
            [sgn * (0.98 * S), 0.87 * S, L.cockpitRearZ],
            [sgn * (L.maxHalfW + 0.014 * S), 0.91 * S, 0.04 * S],
            [sgn * (0.92 * S), 0.94 * S, L.cockpitFrontZ],
            [sgn * (0.57 * S), 0.97 * S, L.halfL * 0.72],
            [sgn * (0.19 * S), 0.97 * S, L.halfL * 0.93],
            [sgn * 0.02 * S, 0.96 * S, L.halfL + 0.01 * S]
        ];
        chassisPivot.add(makeMesh(`rub_rail_${tag}`, makeTaperedTube(rubPts, 0.026 * S, 18, 8), matRubber));

        const strakePts = [
            [sgn * 0.56 * S, 0.22 * S, L.transomZ + 0.06 * S],
            [sgn * 0.64 * S, 0.22 * S, 0.04 * S],
            [sgn * 0.44 * S, 0.28 * S, L.halfL * 0.64]
        ];
        chassisPivot.add(makeMesh(`chine_strake_${tag}`, makeTaperedTube(strakePts, [0.022 * S, 0.022 * S, 0.012 * S], 10, 6), matStripe));

        const bowRailPts = [
            [sgn * 0.72 * S, 0.96 * S, L.cockpitFrontZ + 0.22 * S],
            [sgn * 0.68 * S, 1.11 * S, L.cockpitFrontZ + 0.34 * S],
            [sgn * 0.44 * S, 1.13 * S, L.halfL * 0.72],
            [sgn * 0.16 * S, 1.10 * S, L.halfL * 0.91],
            [sgn * 0.14 * S, 0.98 * S, L.halfL * 0.91]
        ];
        chassisPivot.add(makeMesh(`bow_pulpit_rail_${tag}`, makeTaperedTube(bowRailPts, 0.015 * S, 14, 6), matChrome));
        makeStrutBetween(`bow_rail_stanchion_${tag}`, [sgn * 0.45 * S, 0.98 * S, L.halfL * 0.72], [sgn * 0.44 * S, 1.13 * S, L.halfL * 0.72], 0.012 * S, matChrome, { parent: chassisPivot });

        for (const [ci, cz] of [[0, L.cockpitRearZ - 0.26 * S], [1, L.cockpitFrontZ + 0.34 * S]]) {
            const cx = sgn * (ci === 0 ? 0.86 * S : 0.72 * S);
            const cy = ci === 0 ? 0.89 * S : 0.99 * S;
            const cleat = makeMesh(`mooring_cleat_${tag}_${ci}`, makeRoundedBox(0.036 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.5), matChrome);
            cleat.position.set(cx, cy + 0.016 * S, cz);
            chassisPivot.add(cleat);
        }

        const navHousing = makeMesh(`nav_light_housing_${tag}`, makeRoundedBox(0.065 * S, 0.048 * S, 0.13 * S, 0.012 * S, 2, 2.4), matChrome);
        navHousing.position.set(sgn * 0.44 * S, 0.96 * S, L.halfL * 0.76);
        navHousing.rotation.y = -sgn * 0.36;
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.042 * S, 0.028 * S, 0.08 * S, 0.008 * S, 1, 2.5), sgn > 0 ? matNavRed : matNavGreen, false);
        navLens.position.set(sgn * 0.455 * S, 0.962 * S, L.halfL * 0.785);
        navLens.rotation.y = -sgn * 0.36;
        chassisPivot.add(navHousing, navLens);

        const dockBezel = makeMesh(`bow_dock_bezel_${tag}`, makeRecessedPanel(0.11 * S, 0.065 * S, 0.05 * S, 0.014 * S, 0.022 * S, 0.006 * S), matTrim);
        dockBezel.position.set(sgn * 0.22 * S, 0.74 * S, L.halfL * 0.88);
        dockBezel.rotation.y = sgn * 0.46;
        const dockLens = makeMesh(`bow_dock_led_${tag}`, makeRoundedBox(0.072 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.5), matLight, false);
        dockLens.position.set(sgn * 0.232 * S, 0.74 * S, L.halfL * 0.892);
        dockLens.rotation.y = sgn * 0.46;
        chassisPivot.add(dockBezel, dockLens);
    }

    const bowAnchorRoller = makeMesh('bow_anchor_roller', makeRoundedBox(0.11 * S, 0.065 * S, 0.26 * S, 0.012 * S, 2, 2.5), matChrome);
    bowAnchorRoller.position.set(0, 0.99 * S, L.halfL - 0.02 * S);
    chassisPivot.add(bowAnchorRoller);

    const swimDeck = markNamedPart(makeMesh('swim_platform_base', bakeConvexEdgeHighlight(makeRoundedBox(L.sternHalfW * 1.92, 0.14 * S, L.swimPlatformD + 0.08 * S, 0.024 * S, 2, 2.5)), matHull));
    swimDeck.position.set(0, 0.34 * S, L.transomZ - L.swimPlatformD * 0.46);
    const swimTeak = makeMesh('swim_platform_teak', makeRoundedBox(L.sternHalfW * 1.76, 0.024 * S, L.swimPlatformD * 0.82, 0.008 * S, 1, 2.4), matTeak);
    swimTeak.position.set(0, 0.422 * S, L.transomZ - L.swimPlatformD * 0.48);
    chassisPivot.add(swimDeck, swimTeak);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const uwLight = makeMesh(`transom_underwater_led_${tag}`, makeRoundedBox(0.22 * S, 0.044 * S, 0.028 * S, 0.008 * S, 1, 2.5), matLight, false);
        uwLight.position.set(sgn * 0.62 * S, 0.22 * S, L.transomZ - 0.016 * S);
        chassisPivot.add(uwLight);
    }

    const ladderX = -0.68 * S;
    for (const dx of [-0.11 * S, 0.11 * S]) {
        makeStrutBetween(`swim_ladder_rail_${dx > 0 ? 'a' : 'b'}`, [ladderX + dx, 0.42 * S, L.transomZ - L.swimPlatformD * 0.78], [ladderX + dx, 0.12 * S, L.transomZ - L.swimPlatformD - 0.08 * S], 0.014 * S, matChrome, { parent: chassisPivot });
    }
    for (let si = 0; si < 2; si++) {
        const rung = makeMesh(`swim_ladder_rung_${si}`, makeRoundedBox(0.24 * S, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.4), matRubber);
        rung.position.set(ladderX, 0.28 * S - si * 0.13 * S, L.transomZ - L.swimPlatformD - 0.04 * S - si * 0.03 * S);
        chassisPivot.add(rung);
    }

    const cockpitSole = makeMesh('cockpit_teak_sole', makeRoundedBox(L.cockpitHalfW * 1.84, 0.036 * S, (L.cockpitFrontZ - L.cockpitRearZ) * 0.96, 0.010 * S, 1, 2.4), matTeak);
    cockpitSole.position.set(0, L.cockpitFloorY + 0.018 * S, (L.cockpitFrontZ + L.cockpitRearZ) * 0.5);
    chassisPivot.add(cockpitSole);

    const wsFrontZ = L.cockpitFrontZ + 0.06 * S;
    const wsTopZ = L.cockpitFrontZ - 0.44 * S;
    const wsTopY = 1.44 * S;
    const wsBaseY = 0.95 * S;
    const wsHalfBot = 0.86 * S;
    const wsHalfTop = 0.72 * S;

    const wsFramePts = [
        [-wsHalfBot, wsBaseY, wsTopZ - 0.38 * S],
        [-wsHalfTop, wsTopY, wsTopZ],
        [0, wsTopY + 0.04 * S, wsTopZ + 0.08 * S],
        [wsHalfTop, wsTopY, wsTopZ],
        [wsHalfBot, wsBaseY, wsTopZ - 0.38 * S]
    ];
    chassisPivot.add(markNamedPart(makeMesh('windshield_top_frame', makeTaperedTube(wsFramePts, 0.024 * S, 16, 8), matChrome)));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`windshield_pillar_${tag}`, [sgn * wsHalfBot, wsBaseY - 0.02 * S, wsFrontZ - 0.06 * S], [sgn * wsHalfTop, wsTopY, wsTopZ], 0.022 * S, matTrim, { parent: chassisPivot });
        const sideGlassShape = [[-0.02 * S, 0], [0.56 * S, 0], [0.46 * S, wsTopY - wsBaseY - 0.04 * S], [0.04 * S, wsTopY - wsBaseY - 0.04 * S]];
        const sideGlass = makeMesh(`windshield_side_glass_${tag}`, makeBeveledExtrude(sideGlassShape, 0.018 * S, 0.004 * S, { axis: 'x' }), matGlass, false);
        sideGlass.position.set(sgn * (wsHalfBot - 0.06 * S), wsBaseY + 0.01 * S, wsTopZ - 0.38 * S);
        sideGlass.rotation.z = sgn * 0.24;
        chassisPivot.add(sideGlass);
    }
    const wsSlantLen = Math.hypot(wsTopY - wsBaseY, wsFrontZ - wsTopZ);
    const wsTilt = Math.atan2(wsFrontZ - wsTopZ, wsTopY - wsBaseY);
    const frontGlass = markNamedPart(makeMesh('windshield_front_glass', makeRoundedBox(wsHalfTop * 2.02, wsSlantLen * 0.96, 0.022 * S, 0.008 * S, 1, 2.4), matGlass, false));
    frontGlass.position.set(0, (wsBaseY + wsTopY) * 0.5 + 0.01 * S, (wsFrontZ + wsTopZ) * 0.5);
    frontGlass.rotation.x = -wsTilt;
    chassisPivot.add(frontGlass);

    const helmX = -0.36 * S;
    const helmZ = L.cockpitFrontZ - 0.24 * S;
    const helmConsole = markNamedPart(makeMesh('helm_dash_console', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.44 * S, 0.44 * S, 0.036 * S, 2, 2.4)), matTrim));
    helmConsole.position.set(helmX, L.cockpitFloorY + 0.56 * S, helmZ + 0.12 * S);
    const helmScreen = makeMesh('helm_mfd_screen', makeRoundedBox(0.46 * S, 0.22 * S, 0.03 * S, 0.008 * S, 1, 2.5), matTrim);
    helmScreen.position.set(helmX, L.cockpitFloorY + 0.65 * S, helmZ - 0.08 * S);
    helmScreen.rotation.x = 0.28;
    chassisPivot.add(helmConsole, helmScreen);
    mountSurfaceDecal('helm_mfd_decal', helmScreen, decalHelmHud, [0.42 * S, 0.19 * S], { face: '-z', surfaceOffset: 0.004 });

    const portGlovebox = makeMesh('port_companion_console', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.36 * S, 0.40 * S, 0.032 * S, 2, 2.4)), matTrim);
    portGlovebox.position.set(0.38 * S, L.cockpitFloorY + 0.52 * S, helmZ + 0.12 * S);
    const grabRailPts = [
        [0.14 * S, L.cockpitFloorY + 0.72 * S, helmZ - 0.06 * S],
        [0.18 * S, L.cockpitFloorY + 0.75 * S, helmZ - 0.14 * S],
        [0.56 * S, L.cockpitFloorY + 0.75 * S, helmZ - 0.14 * S],
        [0.60 * S, L.cockpitFloorY + 0.72 * S, helmZ - 0.06 * S]
    ];
    chassisPivot.add(portGlovebox, makeMesh('companion_grab_rail', makeTaperedTube(grabRailPts, 0.014 * S, 10, 6), matChrome));

    const steerPivot = markNamedPart(mountPivotAtLocal('steering_wheel_pivot', chassisPivot, [helmX, L.cockpitFloorY + 0.56 * S, helmZ - 0.18 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const steerOffset = makeOffsetGroup(steerPivot, 'steering_wheel_offset', { rot: [0.30, 0, 0] });
    const rSteer = 0.17 * S;
    const steerRimGeo = new THREE.TorusGeometry(rSteer, 0.018 * S, 8, 20);
    steerOffset.add(makeMesh('steering_wheel_rim', steerRimGeo, matRubber));
    steerRimGeo.dispose();
    const steerHubGeo = makeLatheProfile([[0, -0.05 * S], [0.044 * S, -0.05 * S], [0.048 * S, 0.03 * S], [0, 0.04 * S]], 10);
    steerHubGeo.rotateX(Math.PI * 0.5);
    steerOffset.add(makeMesh('steering_wheel_hub', steerHubGeo, matChrome));
    steerHubGeo.dispose();
    for (let si = 0; si < 3; si++) {
        const ang = (si * Math.PI * 2) / 3 + Math.PI * 0.5;
        makeStrutBetween(`steering_spoke_${si}`, [0, 0, 0], [Math.cos(ang) * rSteer, Math.sin(ang) * rSteer, 0], 0.011 * S, matChrome, { parent: steerOffset });
    }
    makeStrutBetween('steering_column', [helmX, L.cockpitFloorY + 0.58 * S, helmZ + 0.02 * S], [helmX, L.cockpitFloorY + 0.56 * S, helmZ - 0.18 * S], 0.032 * S, matTrim, { parent: chassisPivot });

    const throttlePivot = markNamedPart(mountPivotAtLocal('throttle_pivot', chassisPivot, [-0.74 * S, L.cockpitFloorY + 0.52 * S, helmZ - 0.12 * S], {
        role: 'throttle_lever', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const throttleBase = makeMesh('throttle_box', makeRoundedBox(0.08 * S, 0.12 * S, 0.18 * S, 0.014 * S, 1, 2.4), matChrome);
    throttleBase.position.set(-0.74 * S, L.cockpitFloorY + 0.52 * S, helmZ - 0.12 * S);
    chassisPivot.add(throttleBase);
    makeStrutBetween('throttle_arm', [0, 0, 0], [0.03 * S, 0.16 * S, 0.04 * S], 0.012 * S, matChrome, { parent: throttlePivot });
    const throttleKnob = makeMesh('throttle_knob', makeRoundedBox(0.07 * S, 0.036 * S, 0.042 * S, 0.012 * S, 1, 2.5), matRubber);
    throttleKnob.position.set(0.03 * S, 0.165 * S, 0.045 * S);
    throttlePivot.add(throttleKnob);

    const seatZ = helmZ - 0.62 * S;
    for (const [tag, sx] of [['helm', helmX], ['copilot', 0.36 * S]]) {
        const pedGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.03 * S], [0.045 * S, 0.05 * S], [0.045 * S, 0.24 * S], [0, 0.24 * S]], 10);
        const ped = makeMesh(`seat_pedestal_${tag}`, pedGeo, matChrome);
        ped.position.set(sx, L.cockpitFloorY + 0.02 * S, seatZ);
        pedGeo.dispose();
        const seatBase = makeMesh(`seat_cushion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.12 * S, 0.46 * S, 0.036 * S, 2, 2.4)), matUpholstery);
        seatBase.position.set(sx, L.cockpitFloorY + 0.30 * S, seatZ);
        const seatBack = makeMesh(`seat_backrest_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.54 * S, 0.11 * S, 0.034 * S, 2, 2.4)), matUpholstery);
        seatBack.position.set(sx, L.cockpitFloorY + 0.58 * S, seatZ - 0.20 * S);
        seatBack.rotation.x = -0.14;
        chassisPivot.add(ped, seatBase, seatBack);
        for (const bsgn of [-1, 1]) {
            const bolster = makeMesh(`seat_bolster_${tag}_${bsgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.42 * S, 0.16 * S, 0.024 * S, 1, 2.4), matBolster);
            bolster.position.set(sx + bsgn * 0.22 * S, L.cockpitFloorY + 0.52 * S, seatZ - 0.14 * S);
            bolster.rotation.x = -0.14;
            chassisPivot.add(bolster);
        }
    }

    const aftBenchBase = makeMesh('aft_bench_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.cockpitHalfW * 1.78, 0.16 * S, 0.46 * S, 0.038 * S, 2, 2.4)), matUpholstery);
    aftBenchBase.position.set(0, L.cockpitFloorY + 0.34 * S, L.cockpitRearZ + 0.26 * S);
    const aftBenchBack = makeMesh('aft_bench_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.cockpitHalfW * 1.76, 0.36 * S, 0.12 * S, 0.032 * S, 2, 2.4)), matBolster);
    aftBenchBack.position.set(0, L.cockpitFloorY + 0.58 * S, L.cockpitRearZ + 0.06 * S);
    chassisPivot.add(aftBenchBase, aftBenchBack);

    const bayZ = (L.transomZ + L.cockpitRearZ) * 0.5;
    const engineBayTub = makeMesh('aft_engine_bay_recess', makeRecessedPanel(L.hatchW * 0.94, 0.26 * S, L.hatchLen * 0.92, 0.07 * S, 0.18 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    engineBayTub.position.set(0, 0.80 * S, bayZ);
    const batteryPack = makeMesh('marine_battery_block', makeRoundedBox(0.46 * S, 0.18 * S, 0.28 * S, 0.020 * S, 1, 2.4), matSteel);
    batteryPack.position.set(-0.26 * S, 0.77 * S, bayZ);
    const fuelCell = makeMesh('marine_fuel_tank', makeRoundedBox(0.48 * S, 0.16 * S, 0.32 * S, 0.022 * S, 1, 2.4), matStripe);
    fuelCell.position.set(0.28 * S, 0.76 * S, bayZ);
    chassisPivot.add(engineBayTub, batteryPack, fuelCell);

    const hatchPivotZ = L.transomZ + 0.14 * S;
    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, 0.91 * S, hatchPivotZ], {
        role: 'engine_hatch', axes: ['x'], limitsDeg: { x: [-52, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 0.78, 0, 0] });
    const sunpadDeck = makeMesh('sunpad_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, 0.085 * S, L.hatchLen, 0.028 * S, 2, 2.4)), matUpholstery);
    sunpadDeck.position.set(0, 0.025 * S, L.hatchLen * 0.5);
    const sunpadAccent = makeMesh('sunpad_hatch_bolster', makeRoundedBox(L.hatchW * 0.92, 0.045 * S, L.hatchLen * 0.26, 0.016 * S, 1, 2.4), matBolster);
    sunpadAccent.position.set(0, 0.068 * S, L.hatchLen * 0.80);
    hatchOffset.add(sunpadDeck, sunpadAccent);

    buildTelescopingPiston(
        'hatch_strut', chassisPivot, [0.56 * S, 0.75 * S, L.cockpitRearZ - 0.12 * S],
        hatchOffset, [0.56 * S, -0.015 * S, L.hatchLen * 0.56],
        [0.016 * S, 0.010 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const rBuoy = 0.22 * S;
    const lifeRingGeo = new THREE.TorusGeometry(rBuoy, 0.056 * S, 10, 18);
    const lifeRing = makeMesh('port_life_ring', lifeRingGeo, matLifeRing);
    lifeRing.position.set(L.maxHalfW - 0.04 * S, 0.76 * S, L.cockpitRearZ + 0.42 * S);
    lifeRing.rotation.y = Math.PI * 0.5;
    chassisPivot.add(lifeRing);
    lifeRingGeo.dispose();

    const vhfBase = makeMesh('vhf_antenna_base', makeRoundedBox(0.05 * S, 0.04 * S, 0.07 * S, 0.008 * S, 1, 2.4), matChrome);
    vhfBase.position.set(-0.84 * S, 0.91 * S, L.cockpitRearZ - 0.14 * S);
    makeStrutBetween('vhf_whip_antenna', [-0.84 * S, 0.92 * S, L.cockpitRearZ - 0.14 * S], [-0.88 * S, 2.02 * S, L.cockpitRearZ - 0.54 * S], [0.012 * S, 0.004 * S], matChrome, { parent: chassisPivot });
    chassisPivot.add(vhfBase);

    if (L.hasWakeTower) {
        const towerTopY = 2.02 * S;
        const towerTopZ = L.cockpitRearZ + 0.18 * S;
        const rTower = 0.030 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const legFront = [
                [sgn * 0.92 * S, 0.92 * S, L.cockpitFrontZ - 0.36 * S],
                [sgn * 0.86 * S, 1.48 * S, L.cockpitFrontZ - 0.62 * S],
                [sgn * 0.70 * S, towerTopY, towerTopZ + 0.06 * S]
            ];
            const legRear = [
                [sgn * 0.90 * S, 0.90 * S, L.cockpitRearZ - 0.12 * S],
                [sgn * 0.84 * S, 1.46 * S, L.cockpitRearZ + 0.02 * S],
                [sgn * 0.70 * S, towerTopY, towerTopZ - 0.04 * S]
            ];
            chassisPivot.add(
                makeMesh(`wake_tower_front_${tag}`, makeTaperedTube(legFront, rTower, 12, 8), matTrim),
                makeMesh(`wake_tower_rear_${tag}`, makeTaperedTube(legRear, rTower * 0.92, 12, 8), matTrim)
            );
            const spkGeo = makeLatheProfile([[0, -0.10 * S], [0.075 * S, -0.10 * S], [0.095 * S, 0.02 * S], [0.095 * S, 0.12 * S], [0, 0.12 * S]], 12);
            spkGeo.rotateX(Math.PI * 0.5);
            const spk = makeMesh(`tower_speaker_${tag}`, spkGeo, matTrim);
            spk.position.set(sgn * 0.42 * S, towerTopY - 0.06 * S, towerTopZ - 0.02 * S);
            chassisPivot.add(spk);
            spkGeo.dispose();
        }
        const archPts = [
            [-0.71 * S, towerTopY, towerTopZ],
            [-0.36 * S, towerTopY + 0.07 * S, towerTopZ],
            [0, towerTopY + 0.09 * S, towerTopZ],
            [0.36 * S, towerTopY + 0.07 * S, towerTopZ],
            [0.71 * S, towerTopY, towerTopZ]
        ];
        chassisPivot.add(markNamedPart(makeMesh('wake_tower_arch', makeTaperedTube(archPts, rTower * 1.05, 14, 8), matTrim)));

        const towPylon = makeMesh('wake_tow_pylon', makeRoundedBox(0.08 * S, 0.11 * S, 0.09 * S, 0.016 * S, 1, 2.4), matChrome);
        towPylon.position.set(0, towerTopY + 0.14 * S, towerTopZ);
        const mastBeacon = makeMesh('masthead_nav_light', makeRoundedBox(0.048 * S, 0.068 * S, 0.048 * S, 0.014 * S, 1, 2.5), matNavWhite, false);
        mastBeacon.position.set(0, towerTopY + 0.22 * S, towerTopZ);
        const towerLedBar = makeMesh('tower_led_lightbar', makeRoundedBox(0.46 * S, 0.042 * S, 0.055 * S, 0.010 * S, 1, 2.5), matLight, false);
        towerLedBar.position.set(0, towerTopY + 0.10 * S, towerTopZ + 0.05 * S);
        chassisPivot.add(towPylon, mastBeacon, towerLedBar);
    }

    const gearcaseGeo = makeLatheProfile([
        [0, -0.22 * S], [0.056 * S, -0.18 * S], [0.072 * S, 0.0],
        [0.066 * S, 0.16 * S], [0.028 * S, 0.24 * S], [0, 0.26 * S]
    ], 12);
    gearcaseGeo.rotateX(Math.PI * 0.5);

    const propHubGeo = makeLatheProfile([
        [0, -0.06 * S], [0.032 * S, -0.05 * S], [0.042 * S, 0.04 * S], [0, 0.05 * S]
    ], 10);
    propHubGeo.rotateX(Math.PI * 0.5);

    const bladeShape = [[0, 0.02 * S], [0.036 * S, 0.06 * S], [0.042 * S, L.rProp], [0.010 * S, L.rProp * 1.04], [-0.018 * S, 0.07 * S]];
    const bladeGeo = makeBeveledExtrude(bladeShape, 0.010 * S, 0.003 * S, { axis: 'z' });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const obPivot = markNamedPart(mountPivotAtLocal(`outboard_${side}_pivot`, chassisPivot, [sgn * L.motorX, L.motorMountY, L.motorZ], {
            role: 'outboard_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
        }));

        makeStrutBetween(`outboard_clamp_${side}`, [0, 0.02 * S, 0.18 * S], [0, 0.02 * S, -0.06 * S], 0.048 * S, matSteel, { parent: obPivot });
        const cowling = makeMesh(`outboard_cowling_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.42 * S, 0.44 * S, 0.055 * S, 2, 2.3, 0.88)), matTrim);
        cowling.position.set(0, 0.24 * S, -0.18 * S);
        const cowlStripe = makeMesh(`outboard_stripe_${side}`, makeRoundedBox(0.292 * S, 0.08 * S, 0.34 * S, 0.018 * S, 1, 2.4), matStripe);
        cowlStripe.position.set(0, 0.28 * S, -0.18 * S);
        const midLeg = makeMesh(`outboard_midleg_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * S, 0.24 * S, 0.026 * S, 2, 2.4, 0.78)), matTrim);
        midLeg.position.set(0, -0.14 * S, -0.18 * S);
        const cavPlate = makeMesh(`outboard_cav_plate_${side}`, makeRoundedBox(0.24 * S, 0.022 * S, 0.30 * S, 0.006 * S, 1, 2.4), matSteel);
        cavPlate.position.set(0, -0.32 * S, -0.20 * S);
        const gearcase = makeMesh(`outboard_gearcase_${side}`, gearcaseGeo, matTrim);
        gearcase.position.set(0, -0.44 * S, -0.22 * S);
        const skeg = makeMesh(`outboard_skeg_${side}`, makeRoundedBox(0.022 * S, 0.14 * S, 0.18 * S, 0.005 * S, 1, 2.4), matSteel);
        skeg.position.set(0, -0.52 * S, -0.24 * S);
        obPivot.add(cowling, cowlStripe, midLeg, cavPlate, gearcase, skeg);

        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${side}_pivot`, obPivot, [0, -0.44 * S, -0.44 * S], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${side}`, propHubGeo, matChrome));
        for (let bi = 0; bi < 3; bi++) {
            const bMesh = makeMesh(`prop_blade_${side}_${bi}`, bladeGeo, matChrome);
            bMesh.rotation.z = (bi * Math.PI * 2) / 3;
            bMesh.rotation.y = sgn * 0.38;
            propPivot.add(bMesh);
        }

        addSocket(`thruster_fx_${side === 'l' ? '1' : '2'}`, obPivot, [0, -0.44 * S, -0.54 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
        addAutoCollider(obPivot, { name: `col_outboard_${side}`, type: 'box', parentNode: obPivot, layer: 'vehicle' });
    }
    gearcaseGeo.dispose();
    propHubGeo.dispose();
    bladeGeo.dispose();

    makeStrutBetween('outboard_tie_bar', [-L.motorX, L.motorMountY + 0.04 * S, L.motorZ - 0.02 * S], [L.motorX, L.motorMountY + 0.04 * S, L.motorZ - 0.02 * S], 0.016 * S, matChrome, { parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        mountSurfaceDecal(`hull_livery_${sgn > 0 ? 'l' : 'r'}`, hullMesh, decalLivery, [L.length * 0.46, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', offsetUV: [0.16 * S, 0.14 * S], surfaceOffset: 0.006, conformToSurface: 'auto'
        });
    }

    addSocket('driver_seat', chassisPivot, [helmX, L.cockpitFloorY + 0.36 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.36 * S, L.cockpitFloorY + 0.36 * S, seatZ], [0, 0, 0], { accepts: ['character_rider'] });
    addAutoCollider(chassisPivot, { name: 'col_speedboat_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.length * 0.65).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            hullBeam: Number((L.maxHalfW * 2).toFixed(4))
        }
    });
}