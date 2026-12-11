// Asset: typhoon_attack_submarine | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle

export const meta = {
    id: 'typhoon_attack_submarine',
    name: 'Typhoon Attack Submarine',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_silo_hatches', 'retractable_periscope', 'spinning_propellers'],
    sceneTags: ['military', 'submarine', 'naval', 'vehicle', 'typhoon', 'stealth'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_black', options: ['arctic_black', 'deep_navy', 'oxide_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.4, step: 0.5 },
        siloPairs: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Patrol', values: { colorway: 'arctic_black', accentColor: '', hullLength: 6.4, siloPairs: 4, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hunter', values: { colorway: 'deep_navy', accentColor: '', hullLength: 5.4, siloPairs: 2, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Launch Ready', values: { colorway: 'arctic_black', accentColor: '#FF9E2C', hullLength: 7.4, siloPairs: 6, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Deep Strike', values: { colorway: 'oxide_stealth', accentColor: '#00E5FF', hullLength: 6.9, siloPairs: 4, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Full Salvo Fleet', values: { colorway: 'deep_navy', accentColor: '#FF3B6B', hullLength: 5.9, siloPairs: 6, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['naval_torpedo_ordnance', 'arctic_submarine_drydock', 'stealth_destroyer_corvette', 'sonobuoy_patrol_helicopter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_black', 'deep_navy', 'oxide_stealth'], 'arctic_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.4, 7.4, 6.4);
    const siloPairs = clampInt(options.siloPairs, 2, 6, 4);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, siloPairs, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arctic_black: { hull: '#2A3038', keel: '#7C292C', trim: '#434C58', deck: '#1E232A', stripe: '#E8ECF0', brass: '#C99846', glow: '#FF9E2C', code: 'TK-208' },
        deep_navy: { hull: '#26364A', keel: '#6E282E', trim: '#3D5066', deck: '#1B2736', stripe: '#EEF5FB', brass: '#D4A24C', glow: '#00E5FF', code: 'TK-017' },
        oxide_stealth: { hull: '#34383F', keel: '#592326', trim: '#525A65', deck: '#24282E', stripe: '#D6DDE4', brass: '#B88A3E', glow: '#00E5FF', code: 'TK-941' }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_black;
    const accentHex = resolveHex(accentColor, pal.glow);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const beamHalfW = 0.72 * S;
    const hullCenterY = 0.62 * S;
    const hullHalfH = 0.54 * S;
    const deckY = hullCenterY + hullHalfH - 0.02 * S;
    const sailZ = -0.14 * len;
    const sailLen = 1.24 * S;
    const sailHalfW = 0.25 * S;
    const sailH = 0.76 * S;
    const sailTopY = deckY + sailH;
    const siloFrontZ = halfL * 0.60;
    const siloRearZ = sailZ + sailLen * 0.5 + 0.16 * S;

    const L = strictLayout({
        S,
        length: len,
        halfL,
        beamHalfW,
        hullCenterY,
        hullHalfH,
        hullBotY: hullCenterY - hullHalfH,
        deckY,
        sailZ,
        sailLen,
        sailHalfW,
        sailH,
        sailTopY,
        siloPairs,
        siloFrontZ,
        siloRearZ,
        siloSpanZ: Math.max(0.75 * S, siloFrontZ - siloRearZ),
        siloX: 0.23 * S,
        rSilo: 0.115 * S,
        bowPlaneZ: halfL * 0.70,
        sternFinZ: -halfL * 0.80,
        sternSpan: 0.78 * S,
        propX: 0.30 * S,
        propY: hullCenterY - 0.04 * S,
        propZ: -halfL * 0.90,
        rProp: 0.20 * S,
        rSonar: 0.36 * S,
        rPod: 0.075 * S
    });

    const matHull = makeMat('mat_sub_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.62, metalness: 0.18,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matKeel = makeMat('mat_sub_keel', 'secondary_trim', {
        color: pal.keel, roughness: 0.72, metalness: 0.10,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDeck = makeMat('mat_sub_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.78, metalness: 0.12, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_sub_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_sub_chrome', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrassProp = makeMat('mat_sub_prop_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matStripe = makeMat('mat_sub_stripe', 'decal_ui', {
        color: pal.stripe, roughness: 0.50, metalness: 0.04
    });
    const matWarhead = makeMat('mat_sub_warhead', 'primary_surface', {
        color: '#C93B4B', roughness: 0.34, metalness: 0.22
    });
    const matGlass = makeMat('mat_sub_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_sub_glow', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.06,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPortRed = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF3242', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3242', emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: '#FF3242', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF3242', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matStbdGreen = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#2CE678', roughness: 0.14, metalness: 0.05,
        emissive: '#2CE678', emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: '#2CE678', dayEmissiveIntensity: 0.35,
        nightEmissive: '#2CE678', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const sailDecalMat = makeCanvasDecal('mat_sail_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(232, 236, 240, 0.94)';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.42, w * 0.84);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.14, h * 0.72, w * 0.72, h * 0.10);
        ctx.fillStyle = 'rgba(232, 236, 240, 0.88)';
        ctx.fillRect(w * 0.14, h * 0.86, w * 0.72, h * 0.045);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_black;
        const ax = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sub_hull) matByName.mat_sub_hull.color.set(p.hull);
        if (matByName.mat_sub_keel) matByName.mat_sub_keel.color.set(p.keel);
        if (matByName.mat_sub_deck) matByName.mat_sub_deck.color.set(p.deck);
        if (matByName.mat_sub_trim) matByName.mat_sub_trim.color.set(p.trim);
        if (matByName.mat_sub_prop_brass) matByName.mat_sub_prop_brass.color.set(p.brass);
        if (matByName.mat_sub_glow) {
            matByName.mat_sub_glow.color.set(ax);
            setDayEmissive(matByName.mat_sub_glow, ax, 0.35);
            setNightEmissive(matByName.mat_sub_glow, ax, 1.55);
        }
    });

    // Shared Typhoon catamaran-envelope hull section builder (16 CCW points around local X,Y)
    const makeTyphoonSection = (hw, topH, botH, deckFlat = 0.68, keelFlat = 0.56) => {
        const pts = [];
        const n = 16;
        for (let i = 0; i < n; i++) {
            const ang = (i / n) * Math.PI * 2;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            let x = c * hw;
            let y = s >= 0 ? s * topH : s * botH;
            if (s > 0.35) {
                const t = (s - 0.35) / 0.65;
                y = topH * (0.35 + 0.65 * Math.pow(t, 0.72));
                x *= 1 - (1 - deckFlat) * t * t * 0.45;
            } else if (s < -0.35) {
                const t = (-s - 0.35) / 0.65;
                y = -botH * (0.35 + 0.65 * Math.pow(t, 0.78));
                x *= 1 - (1 - keelFlat) * t * t * 0.38;
            }
            pts.push([x, y]);
        }
        return pts;
    };

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-10, 10] }
    }));

    // 1. Primary Wide-Beam Outer Hull (Lofted along +Z)
    const hullPath = [
        [0, L.hullCenterY, -L.halfL],
        [0, L.hullCenterY, -L.halfL * 0.80],
        [0, L.hullCenterY, -L.halfL * 0.48],
        [0, L.hullCenterY, 0],
        [0, L.hullCenterY, L.halfL * 0.52],
        [0, L.hullCenterY, L.halfL * 0.82],
        [0, L.hullCenterY, L.halfL * 0.96]
    ];
    const hullStations = [
        { t: 0.00, profile: makeTyphoonSection(0.10 * S, 0.10 * S, 0.10 * S, 0.5, 0.5) },
        { t: 0.14, profile: makeTyphoonSection(L.beamHalfW * 0.56, L.hullHalfH * 0.62, L.hullHalfH * 0.64, 0.62, 0.56) },
        { t: 0.32, profile: makeTyphoonSection(L.beamHalfW * 0.92, L.hullHalfH * 0.94, L.hullHalfH * 0.96, 0.70, 0.60) },
        { t: 0.56, profile: makeTyphoonSection(L.beamHalfW, L.hullHalfH, L.hullHalfH, 0.74, 0.62) },
        { t: 0.78, profile: makeTyphoonSection(L.beamHalfW * 0.98, L.hullHalfH * 0.98, L.hullHalfH * 0.98, 0.74, 0.62) },
        { t: 0.92, profile: makeTyphoonSection(L.beamHalfW * 0.66, L.hullHalfH * 0.74, L.hullHalfH * 0.72, 0.55, 0.52) },
        { t: 1.00, profile: makeTyphoonSection(0.24 * S, 0.24 * S, 0.24 * S, 0.5, 0.5) }
    ];
    const outerHullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: lodSeg(30, 18), radialSeg: lodSeg(24, 14),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: true, smoothCapNormals: true
    });
    const outerHullMesh = markNamedPart(makeMesh('sub_outer_hull', outerHullGeo, matHull));
    fuselagePivot.add(outerHullMesh);
    outerHullGeo.dispose();

    // Lower Oxide-Red Anti-Fouling Keel Shell (stepped +0.015*S outside lower belly to prevent Z-fighting)
    const makeKeelSection = (hw, botH) => {
        const pts = [];
        const n = 12;
        for (let i = 0; i <= n; i++) {
            const ang = Math.PI + (i / n) * Math.PI;
            pts.push([Math.cos(ang) * hw, Math.sin(ang) * botH]);
        }
        pts.push([hw * 0.92, -0.02 * S], [-hw * 0.92, -0.02 * S]);
        return pts;
    };
    const keelPath = [
        [0, L.hullCenterY - 0.02 * S, -L.halfL * 0.86],
        [0, L.hullCenterY - 0.02 * S, -L.halfL * 0.45],
        [0, L.hullCenterY - 0.02 * S, L.halfL * 0.50],
        [0, L.hullCenterY - 0.02 * S, L.halfL * 0.88]
    ];
    const keelStations = [
        { t: 0.00, profile: makeKeelSection(L.beamHalfW * 0.42, L.hullHalfH * 0.48) },
        { t: 0.25, profile: makeKeelSection(L.beamHalfW * 0.94 + 0.016 * S, L.hullHalfH * 0.98 + 0.016 * S) },
        { t: 0.78, profile: makeKeelSection(L.beamHalfW * 0.99 + 0.016 * S, L.hullHalfH * 1.00 + 0.016 * S) },
        { t: 1.00, profile: makeKeelSection(L.beamHalfW * 0.48, L.hullHalfH * 0.54) }
    ];
    const keelGeo = makeLoftSurface(keelPath, keelStations, {
        tubularSeg: lodSeg(22, 14), radialSeg: lodSeg(16, 10),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: true, smoothCapNormals: true
    });
    fuselagePivot.add(markNamedPart(makeMesh('sub_lower_keel', keelGeo, matKeel)));
    keelGeo.dispose();

    // Waterline Rubbing Strakes (crisp white accent bands separating upper & lower hull)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wlPts = [
            [sgn * (L.beamHalfW * 0.52), L.hullCenterY - 0.02 * S, -L.halfL * 0.82],
            [sgn * (L.beamHalfW * 0.94 + 0.018 * S), L.hullCenterY - 0.02 * S, -L.halfL * 0.45],
            [sgn * (L.beamHalfW + 0.020 * S), L.hullCenterY - 0.02 * S, 0],
            [sgn * (L.beamHalfW * 0.98 + 0.020 * S), L.hullCenterY - 0.02 * S, L.halfL * 0.52],
            [sgn * (L.beamHalfW * 0.62), L.hullCenterY - 0.02 * S, L.halfL * 0.86]
        ];
        const wlGeo = makeTaperedTube(wlPts, [0.018 * S, 0.024 * S, 0.024 * S, 0.022 * S, 0.016 * S], lodSeg(18, 12), 6, { profile: 'rect', aspect: 1.3 });
        fuselagePivot.add(makeMesh(`waterline_stripe_${side}`, wlGeo, matStripe));
        wlGeo.dispose();
    }

    // Bow Acoustic Sonar Dome + Recessed Torpedo Launch Bay
    const sonarGeo = makeLatheProfile([
        [0, 0], [L.rSonar * 0.92, 0.03 * S], [L.rSonar * 0.86, 0.16 * S],
        [L.rSonar * 0.66, 0.30 * S], [L.rSonar * 0.34, 0.38 * S], [0, 0.41 * S]
    ], lodSeg(20, 12), [1.18, 1.0, 0.95]);
    sonarGeo.rotateX(Math.PI * 0.5);
    const sonarDome = markNamedPart(makeMesh('bow_sonar_dome', sonarGeo, matDeck));
    sonarDome.position.set(0, L.hullCenterY - 0.02 * S, L.halfL * 0.90);
    fuselagePivot.add(sonarDome);
    sonarGeo.dispose();

    const torpBay = makeMesh('bow_torpedo_bay', makeRecessedPanel(0.46 * S, 0.18 * S, 0.12 * S, 0.026 * S, 0.055 * S, 0.010 * S), matTrim);
    torpBay.position.set(0, L.hullCenterY + 0.18 * S, L.halfL * 0.93);
    fuselagePivot.add(torpBay);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let k = 0; k < 2; k++) {
            const muzzle = makeMesh(`torpedo_shutter_${tag}_${k}`, makeRoundedBox(0.08 * S, 0.065 * S, 0.03 * S, 0.012 * S, 1, 2.5), matDeck);
            muzzle.position.set(sgn * (0.09 + k * 0.10) * S, L.hullCenterY + 0.18 * S, L.halfL * 0.955);
            fuselagePivot.add(muzzle);
        }
        // Hull side flooding limber vents
        for (let v = 0; v < 3; v++) {
            const vz = L.siloRearZ + (v + 0.5) * (L.siloSpanZ / 3);
            const vent = makeMesh(`flood_vent_${tag}_${v}`, makeRecessedPanel(0.05 * S, 0.075 * S, 0.24 * S, 0.012 * S, 0.024 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDeck);
            vent.position.set(sgn * (L.beamHalfW * 0.96), L.hullCenterY + 0.24 * S, vz);
            fuselagePivot.add(vent);
        }
    }

    // 2. Signature Forward Missile Deck ("The Hump") & Articulated SLBM Silo Bays
    const deckCasingLen = L.siloSpanZ + 0.34 * S;
    const deckCasingZ = (L.siloFrontZ + L.siloRearZ) * 0.5;
    const deckCasingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamHalfW * 1.18, 0.18 * S, deckCasingLen, 0.045 * S, 2, 2.4));
    const deckCasing = markNamedPart(makeMesh('missile_deck_casing', deckCasingGeo, matDeck));
    deckCasing.position.set(0, L.deckY + 0.04 * S, deckCasingZ);
    fuselagePivot.add(deckCasing);
    deckCasingGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const coaming = makeMesh(`deck_coaming_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.07 * S, deckCasingLen * 0.94, 0.014 * S, 1, 2.4)), matTrim);
        coaming.position.set(sgn * (L.beamHalfW * 0.58), L.deckY + 0.135 * S, deckCasingZ);
        fuselagePivot.add(coaming);
    }

    const siloCollarGeo = makeLatheProfile([
        [L.rSilo * 0.72, 0], [L.rSilo * 1.12, 0], [L.rSilo * 1.12, 0.055 * S],
        [L.rSilo * 0.86, 0.065 * S], [L.rSilo * 0.82, 0.018 * S], [L.rSilo * 0.72, 0.018 * S]
    ], lodSeg(14, 10));
    const missileGeo = makeLatheProfile([
        [0, 0], [L.rSilo * 0.64, 0], [L.rSilo * 0.64, 0.16 * S],
        [L.rSilo * 0.48, 0.25 * S], [L.rSilo * 0.18, 0.31 * S], [0, 0.33 * S]
    ], lodSeg(12, 8));
    const hatchLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSilo * 1.92, 0.045 * S, L.rSilo * 1.92, 0.016 * S, 1, 2.4));
    const siloTopY = L.deckY + 0.13 * S;
    const siloStepZ = L.siloSpanZ / Math.max(1, L.siloPairs);

    for (let i = 0; i < L.siloPairs; i++) {
        const sz = L.siloFrontZ - (i + 0.5) * siloStepZ;
        const isArticulated = i < Math.min(2, L.siloPairs);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const sx = sgn * L.siloX;
            const collar = makeMesh(`silo_collar_${i}_${side}`, siloCollarGeo, matTrim);
            collar.position.set(sx, siloTopY - 0.015 * S, sz);
            fuselagePivot.add(collar);

            if (isArticulated) {
                const wellFloor = makeMesh(`silo_well_${i}_${side}`, makeRoundedBox(L.rSilo * 1.35, 0.02 * S, L.rSilo * 1.35, 0.006 * S, 1, 2.2), matHull);
                wellFloor.position.set(sx, siloTopY - 0.005 * S, sz);
                fuselagePivot.add(wellFloor);

                const warhead = makeMesh(`slbm_missile_${i}_${side}`, missileGeo, matWarhead);
                warhead.position.set(sx, siloTopY - 0.08 * S + openAmount * 0.14 * S, sz);
                fuselagePivot.add(warhead);

                const hingeX = sx + sgn * (L.rSilo * 0.96);
                const hatchPivot = mountPivotAtLocal(`silo_hatch_${i}_${side}_pivot`, fuselagePivot, [hingeX, siloTopY + 0.055 * S, sz], {
                    role: 'hatch_hinge', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-95, 0] : [0, 95] }, defaultOpenRatio: openAmount
                });
                const hatchOff = makeOffsetGroup(hatchPivot, `silo_hatch_${i}_${side}_offset`, { rot: [0, 0, -sgn * openAmount * 1.48] });
                const lid = makeMesh(`silo_hatch_lid_${i}_${side}`, hatchLidGeo, matHull);
                lid.position.set(-sgn * (L.rSilo * 0.96), 0.015 * S, 0);
                hatchOff.add(lid);
            } else {
                const closedLid = makeMesh(`silo_hatch_closed_${i}_${side}`, hatchLidGeo, matHull);
                closedLid.position.set(sx, siloTopY + 0.068 * S, sz);
                fuselagePivot.add(closedLid);
            }
        }
    }
    siloCollarGeo.dispose();
    missileGeo.dispose();
    hatchLidGeo.dispose();

    // 3. Aft-Set Reinforced Conning Tower / Sail (Airfoil-Streamlined Vertical Loft)
    const sailPath = [
        [0, L.deckY - 0.08 * S, L.sailZ],
        [0, L.deckY + L.sailH * 0.45, L.sailZ - 0.02 * S],
        [0, L.sailTopY, L.sailZ - 0.05 * S]
    ];
    const sailStations = [
        { t: 0.0, profile: 'airfoil', thickness: L.sailHalfW * 2.0, chord: L.sailLen },
        { t: 0.55, profile: 'airfoil', thickness: L.sailHalfW * 1.88, chord: L.sailLen * 0.94 },
        { t: 1.0, profile: 'airfoil', thickness: L.sailHalfW * 1.66, chord: L.sailLen * 0.84 }
    ];
    const sailGeo = makeLoftSurface(sailPath, sailStations, {
        tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(20, 12),
        normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: true
    });
    const sailMesh = markNamedPart(makeMesh('sub_conning_sail', sailGeo, matHull));
    fuselagePivot.add(sailMesh);
    sailGeo.dispose();

    // Sail Ice-Breaking Roof Cap + Recessed Bridge Viewport
    const sailCap = makeMesh('sail_ice_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.sailHalfW * 1.56, 0.07 * S, L.sailLen * 0.78, 0.022 * S, 2, 2.5)), matTrim);
    sailCap.position.set(0, L.sailTopY + 0.012 * S, L.sailZ - 0.05 * S);
    fuselagePivot.add(sailCap);

    const bridgeZ = L.sailZ + L.sailLen * 0.43;
    const bridgeY = L.deckY + L.sailH * 0.74;
    const bridgeFrame = makeMesh('sail_bridge_viewport', makeRecessedPanel(0.28 * S, 0.12 * S, 0.09 * S, 0.022 * S, 0.042 * S, 0.008 * S), matTrim);
    bridgeFrame.position.set(0, bridgeY, bridgeZ);
    const bridgeGlow = makeMesh('sail_bridge_console_glow', makeRoundedBox(0.22 * S, 0.065 * S, 0.018 * S, 0.006 * S, 1, 2.4), matGlow, false);
    bridgeGlow.position.set(0, bridgeY, bridgeZ - 0.012 * S);
    const bridgeGlass = makeMesh('sail_bridge_glass', makeRoundedBox(0.23 * S, 0.072 * S, 0.016 * S, 0.006 * S, 1, 2.4), matGlass, false);
    bridgeGlass.position.set(0, bridgeY, bridgeZ + 0.022 * S);
    fuselagePivot.add(bridgeFrame, bridgeGlow, bridgeGlass);

    // Port (+X red) & Starboard (-X green) Navigation Lights on Sail Flanks
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const navPod = makeMesh(`sail_nav_housing_${side}`, makeRoundedBox(0.05 * S, 0.055 * S, 0.11 * S, 0.014 * S, 1, 2.5), matTrim);
        navPod.position.set(sgn * (L.sailHalfW * 0.90), bridgeY - 0.02 * S, L.sailZ + L.sailLen * 0.24);
        const navLens = makeMesh(`sail_nav_light_${side}`, makeRoundedBox(0.024 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.4), sgn > 0 ? matPortRed : matStbdGreen, false);
        navLens.position.set(sgn * (L.sailHalfW * 0.92), bridgeY - 0.02 * S, L.sailZ + L.sailLen * 0.295);
        fuselagePivot.add(navPod, navLens);

        mountSurfaceDecal(`sail_livery_${side}`, sailMesh, sailDecalMat, [0.42 * S, 0.21 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0055, conformToSurface: 'auto', offsetUV: [0, 0.04 * S]
        });
    }

    // Articulated Retractable Periscope (prismatic_slide +Y) + Asymmetric Mast Array
    const periscopePivot = markNamedPart(mountPivotAtLocal('periscope_pivot', fuselagePivot, [0.05 * S, L.sailTopY + 0.02 * S, L.sailZ + 0.14 * S], {
        role: 'periscope_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.56 * S] }, defaultOpenRatio: openAmount
    }));
    const periOff = makeOffsetGroup(periscopePivot, 'periscope_offset', { pos: [0, openAmount * 0.50 * S, 0] });
    const periShaftGeo = makeLatheProfile([[0, -0.34 * S], [0.028 * S, -0.34 * S], [0.024 * S, 0.24 * S], [0, 0.24 * S]], 10);
    const periShaft = makeMesh('periscope_mast_shaft', periShaftGeo, matChrome);
    const periHead = makeMesh('periscope_optic_head', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.13 * S, 0.016 * S, 1, 2.5)), matTrim);
    periHead.position.set(0, 0.26 * S, 0.025 * S);
    const periLens = makeMesh('periscope_optic_lens', makeRoundedBox(0.042 * S, 0.048 * S, 0.02 * S, 0.008 * S, 1, 2.4), matGlow, false);
    periLens.position.set(0, 0.26 * S, 0.092 * S);
    periOff.add(periShaft, periHead, periLens);
    periShaftGeo.dispose();

    // Asymmetric Radar Dome Mast (-X) & Snorkel / Comms Whip Masts (+X)
    const radarMast = makeMesh('sail_radar_mast', makeRoundedBox(0.044 * S, 0.34 * S, 0.056 * S, 0.012 * S, 1, 2.4), matTrim);
    radarMast.position.set(-0.08 * S, L.sailTopY + 0.15 * S, L.sailZ - 0.04 * S);
    const radarDomeGeo = makeLatheProfile([[0, 0], [0.075 * S, 0.015 * S], [0.078 * S, 0.07 * S], [0.04 * S, 0.105 * S], [0, 0.115 * S]], 12);
    const radarDome = makeMesh('sail_radar_radome', radarDomeGeo, matDeck);
    radarDome.position.set(-0.08 * S, L.sailTopY + 0.30 * S, L.sailZ - 0.04 * S);
    const snorkelMast = makeMesh('sail_snorkel_mast', makeRoundedBox(0.05 * S, 0.24 * S, 0.075 * S, 0.014 * S, 1, 2.4), matDeck);
    snorkelMast.position.set(0.07 * S, L.sailTopY + 0.10 * S, L.sailZ - 0.20 * S);
    const commsWhip = makeMesh('sail_comms_whip', makeRoundedBox(0.018 * S, 0.56 * S, 0.018 * S, 0.006 * S, 1, 2.2), matChrome);
    commsWhip.position.set(-0.06 * S, L.sailTopY + 0.26 * S, L.sailZ - 0.30 * S);
    fuselagePivot.add(radarMast, radarDome, snorkelMast, commsWhip);
    radarDomeGeo.dispose();

    // Escape Trunk Hatches (aft & fore deck detail for top_down & back_34 views)
    const rescueHatchGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S], [0.10 * S, 0.065 * S], [0, 0.068 * S]], 12);
    for (const [tag, rz] of [['aft', L.sailZ - L.sailLen * 0.68], ['stern', -L.halfL * 0.58]]) {
        const hatch = makeMesh(`escape_trunk_${tag}`, rescueHatchGeo, matTrim);
        hatch.position.set(0, L.deckY - 0.015 * S, rz);
        fuselagePivot.add(hatch);
    }
    rescueHatchGeo.dispose();

    // 4. Articulated Bow Diving Planes (X-axis Pitch)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootX = sgn * (L.beamHalfW * 0.80);
        const fairing = makeMesh(`bow_plane_fairing_${side}`, makeRoundedBox(0.14 * S, 0.11 * S, 0.34 * S, 0.025 * S, 1, 2.5), matTrim);
        fairing.position.set(rootX, L.hullCenterY + 0.16 * S, L.bowPlaneZ);
        fuselagePivot.add(fairing);

        const dpPivot = mountPivotAtLocal(`dive_plane_${side}_pivot`, fuselagePivot, [rootX + sgn * 0.04 * S, L.hullCenterY + 0.16 * S, L.bowPlaneZ], {
            role: 'control_surface', axes: ['x'], limitsDeg: { x: [-28, 28] }
        });
        const dpGeo = makeLoftSurface(
            [[0, 0, 0], [sgn * 0.38 * S, 0, -0.06 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.062 * S, chord: 0.28 * S },
                { t: 1, profile: 'airfoil', thickness: 0.036 * S, chord: 0.18 * S }
            ],
            { tubularSeg: 8, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        dpPivot.add(makeMesh(`bow_dive_plane_${side}`, dpGeo, matHull));
        dpGeo.dispose();
    }

    // 5. Cruciform Stern Stabilizers, Towed Sonar Pod, Articulated Rudder & Twin Shrouded Propellers
    const upperFinGeo = makeLoftSurface(
        [[0, L.hullCenterY + 0.10 * S, L.sternFinZ + 0.14 * S], [0, L.hullCenterY + 0.86 * S, L.sternFinZ - 0.12 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.12 * S, chord: 0.66 * S },
            { t: 1, profile: 'airfoil', thickness: 0.075 * S, chord: 0.42 * S }
        ],
        { tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    fuselagePivot.add(markNamedPart(makeMesh('stern_upper_fin', upperFinGeo, matHull)));
    upperFinGeo.dispose();

    const lowerFinGeo = makeLoftSurface(
        [[0, L.hullCenterY - 0.08 * S, L.sternFinZ + 0.12 * S], [0, L.hullBotY + 0.04 * S, L.sternFinZ - 0.08 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.56 * S },
            { t: 1, profile: 'airfoil', thickness: 0.07 * S, chord: 0.34 * S }
        ],
        { tubularSeg: 8, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    fuselagePivot.add(makeMesh('stern_lower_fin', lowerFinGeo, matKeel));
    lowerFinGeo.dispose();

    // Signature Typhoon Towed Sonar Array Pod atop Upper Vertical Fin
    const podGeo = makeLatheProfile([
        [0, -0.34 * S], [L.rPod * 0.72, -0.24 * S], [L.rPod, -0.06 * S],
        [L.rPod, 0.16 * S], [L.rPod * 0.68, 0.28 * S], [0, 0.34 * S]
    ], 14);
    podGeo.rotateX(Math.PI * 0.5);
    const sonarPod = markNamedPart(makeMesh('stern_towed_sonar_pod', podGeo, matTrim));
    sonarPod.position.set(0, L.hullCenterY + 0.87 * S, L.sternFinZ - 0.10 * S);
    fuselagePivot.add(sonarPod);
    podGeo.dispose();

    // Articulated Upper Rudder (Y-axis Yaw)
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.hullCenterY + 0.48 * S, L.sternFinZ - 0.28 * S], {
        role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderGeo = makeLoftSurface(
        [[0, -0.30 * S, 0], [0, 0.30 * S, -0.04 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.052 * S, chord: 0.22 * S },
            { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.18 * S }
        ],
        { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const rudderMesh = makeMesh('stern_rudder_blade', rudderGeo, matTrim);
    rudderMesh.position.set(0, 0, -0.08 * S);
    rudderPivot.add(rudderMesh);
    rudderGeo.dispose();

    // Horizontal Stern Stabilizer Planes + Twin Shrouded 5-Blade Skewed Brass Propellers
    const shroudGeo = makeLatheProfile([
        [L.rProp * 1.06, -0.10 * S], [L.rProp * 1.24, -0.08 * S], [L.rProp * 1.26, 0.08 * S],
        [L.rProp * 1.08, 0.11 * S], [L.rProp * 1.04, 0.06 * S], [L.rProp * 1.04, -0.06 * S], [L.rProp * 1.06, -0.10 * S]
    ], lodSeg(20, 12));
    shroudGeo.rotateX(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -0.11 * S], [0.056 * S, -0.05 * S], [0.064 * S, 0.06 * S], [0, 0.09 * S]
    ], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    const bladeGeo = makeLoftSurface(
        [[0, 0.04 * S, 0], [0, L.rProp * 0.96, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.018 * S, chord: 0.068 * S, twistDeg: 34 },
            { t: 1, profile: 'airfoil', thickness: 0.010 * S, chord: 0.082 * S, twistDeg: 18 }
        ],
        { tubularSeg: 5, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );

    const propPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hPlaneGeo = makeLoftSurface(
            [[sgn * 0.14 * S, L.hullCenterY, L.sternFinZ + 0.08 * S], [sgn * L.sternSpan, L.hullCenterY, L.sternFinZ - 0.10 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.09 * S, chord: 0.52 * S },
                { t: 1, profile: 'airfoil', thickness: 0.048 * S, chord: 0.28 * S }
            ],
            { tubularSeg: 8, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        fuselagePivot.add(makeMesh(`stern_horiz_plane_${side}`, hPlaneGeo, matHull));
        hPlaneGeo.dispose();

        // Shaft strut + Kort shroud nozzle
        const px = sgn * L.propX;
        makeStrutBetween(`prop_shaft_${side}`, [sgn * (L.propX * 0.52), L.propY + 0.02 * S, L.propZ + 0.42 * S], [px, L.propY, L.propZ + 0.02 * S], 0.036 * S, matTrim, { parent: fuselagePivot });
        makeStrutBetween(`prop_strut_${side}`, [sgn * 0.08 * S, L.hullCenterY, L.propZ + 0.04 * S], [px, L.propY, L.propZ + 0.02 * S], 0.024 * S, matTrim, { parent: fuselagePivot });

        const shroud = markNamedPart(makeMesh(`prop_kort_shroud_${side}`, shroudGeo, matDeck));
        shroud.position.set(px, L.propY, L.propZ);
        fuselagePivot.add(shroud);

        const pPivot = markNamedPart(mountPivotAtLocal(`prop_${side}_pivot`, fuselagePivot, [px, L.propY, L.propZ], {
            role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 110, spinAxis: 'z' }
        }));
        propPivots[side] = pPivot;

        pPivot.add(makeMesh(`prop_hub_${side}`, hubGeo, matBrassProp));
        for (let b = 0; b < 5; b++) {
            const blade = makeMesh(`prop_blade_${side}_${b}`, bladeGeo, matBrassProp);
            blade.rotation.z = (b / 5) * Math.PI * 2;
            pPivot.add(blade);
        }
    }
    shroudGeo.dispose();
    hubGeo.dispose();
    bladeGeo.dispose();

    // 6. Standard Hardware Interface Sockets & Colliders
    addSocket('driver_seat', fuselagePivot, [0, bridgeY - 0.14 * S, L.sailZ + 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', fuselagePivot, [0, L.hullCenterY + 0.18 * S, L.halfL * 0.99], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', propPivots.l, [0, 0, -0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', propPivots.r, [0, 0, -0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(outerHullMesh, { name: 'col_sub_hull', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addAutoCollider(sailMesh, { name: 'col_sub_sail', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addAutoCollider(sonarPod, { name: 'col_sub_stern_fin', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            envelopeLength: Number(L.length.toFixed(4)),
            cabinClearance: Number((L.sailTopY - L.deckY).toFixed(4)),
            wingSpan: Number((L.sternSpan * 2).toFixed(4)),
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.bowPlaneZ - L.propZ).toFixed(4))
        }
    });
}