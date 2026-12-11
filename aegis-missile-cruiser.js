// Asset: aegis_missile_cruiser | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Guided-missile stealth warship with flared V-hull, 4x AN/SPY-1D phased arrays, open-pillar glazed bridge,
// Mk 45 elevated naval turret, articulated Mk 41 VLS bay, rotating air-search radar, and twin props/rudder.

export const meta = {
    id: 'aegis_missile_cruiser',
    name: 'Aegis Missile Cruiser',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotatable_turret', 'interactive_hatches'],
    sceneTags: ['vehicle', 'ship', 'warship', 'cruiser', 'aegis', 'military', 'naval', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'navy_haze', options: ['navy_haze', 'arctic_dazzle', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 10.4, min: 9.2, max: 11.6, step: 0.6 },
        hasHelipadEquip: { type: 'boolean', group: 'structure', default: true },
        vlsOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pacific Fleet', values: { colorway: 'navy_haze', accentColor: '', hullLength: 10.4, hasHelipadEquip: true, vlsOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Escort', values: { colorway: 'arctic_dazzle', accentColor: '', hullLength: 9.2, hasHelipadEquip: false, vlsOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Salvo', values: { colorway: 'navy_haze', accentColor: '', hullLength: 11.6, hasHelipadEquip: true, vlsOpen: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Patrol', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', hullLength: 11.0, hasHelipadEquip: true, vlsOpen: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Strike', values: { colorway: 'arctic_dazzle', accentColor: '#FF9E2C', hullLength: 9.8, hasHelipadEquip: false, vlsOpen: 0.75, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['naval_stealth_destroyer', 'maritime_patrol_helicopter', 'harbor_radar_tower', 'anti_ship_cruise_missile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        buildElevatedTurret, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['navy_haze', 'arctic_dazzle', 'stealth_obsidian'], 'navy_haze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 9.2, 11.6, 10.4);
    const hasHelipadEquip = options.hasHelipadEquip !== undefined ? Boolean(options.hasHelipadEquip) : true;
    const vlsOpen = clamp(options.vlsOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasHelipadEquip, vlsOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        navy_haze: { hull: '#6E7A88', lower: '#8C3232', deck: '#3B424C', superStruct: '#7D8896', array: '#4E5866', trim: '#2A3038', brass: '#D4A24C', light: '#00E5FF', pennant: 'CG-73' },
        arctic_dazzle: { hull: '#B9C5D1', lower: '#7B3438', deck: '#454F5C', superStruct: '#CFD8E2', array: '#596675', trim: '#2E3642', brass: '#C99B48', light: '#FF9E2C', pennant: 'CG-81' },
        stealth_obsidian: { hull: '#353C47', lower: '#592329', deck: '#232830', superStruct: '#414956', array: '#2B313B', trim: '#191D24', brass: '#B88D3E', light: '#00E5FF', pennant: 'CG-99' }
    };
    const pal = PALETTES[colorway] || PALETTES.navy_haze;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const beam = 2.16 * S;
    const halfBeam = beam * 0.5;
    const keelY = 0.14 * S;
    const waterlineY = 0.48 * S;
    const deckY = 1.04 * S;
    const tier1TopY = 1.72 * S;
    const bridgeRoofY = 2.34 * S;
    const mastZ = 0.18 * S;
    const mastTopY = 3.92 * S;
    const turretZ = halfL * 0.64;
    const vlsZ = halfL * 0.36;
    const hangarZ = -halfL * 0.38;
    const helipadZ = -halfL * 0.74;

    const L = strictLayout({
        S, length: len, halfL, beam, halfBeam, keelY, waterlineY, deckY,
        tier1TopY, bridgeRoofY, mastZ, mastTopY, turretZ, vlsZ, hangarZ, helipadZ,
        rProp: 0.18 * S, rSatcom: 0.13 * S, rCiws: 0.12 * S, rBarrel: 0.042 * S,
        vlsW: 0.92 * S, vlsL: 1.08 * S,
        hasHelipadEquip: hasHelipadEquip ? 1 : 0
    });

    const matHull = makeMat('mat_cruiser_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.38,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matLowerHull = makeMat('mat_cruiser_lower', 'primary_surface', {
        color: pal.lower, roughness: 0.62, metalness: 0.08, weathering: 'subtle'
    });
    const matSuper = makeMat('mat_cruiser_super', 'primary_surface', {
        color: pal.superStruct, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.34,
        microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_cruiser_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_cruiser_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.12, microKind: 'metal'
    });
    const matArray = makeMat('mat_cruiser_array', 'metal_hardware', {
        color: pal.array, roughness: 0.32, metalness: 0.48, hdrMetalness: 0.76, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_cruiser_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_cruiser_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matDome = makeMat('mat_cruiser_dome', 'cloth_accent', {
        color: '#EEF4FA', roughness: 0.42, metalness: 0.05
    });
    const matRhib = makeMat('mat_cruiser_rhib', 'cloth_accent', {
        color: '#D9532F', roughness: 0.52, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cruiser_glass', 'glass_clear', {
        color: '#7EC8E8', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_cruiser_glow', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_cruiser_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.3,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_cruiser_nav_stbd', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.3,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.navy_haze;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_cruiser_hull) matByName.mat_cruiser_hull.color.set(p.hull);
        if (matByName.mat_cruiser_lower) matByName.mat_cruiser_lower.color.set(p.lower);
        if (matByName.mat_cruiser_super) matByName.mat_cruiser_super.color.set(p.superStruct);
        if (matByName.mat_cruiser_deck) matByName.mat_cruiser_deck.color.set(p.deck);
        if (matByName.mat_cruiser_array) matByName.mat_cruiser_array.color.set(p.array);
        if (matByName.mat_cruiser_trim) matByName.mat_cruiser_trim.color.set(p.trim);
        if (matByName.mat_cruiser_brass) matByName.mat_cruiser_brass.color.set(p.brass);
        if (matByName.mat_cruiser_glow) {
            matByName.mat_cruiser_glow.color.set(lx);
            setDayEmissive(matByName.mat_cruiser_glow, lx, 0.28);
            setNightEmissive(matByName.mat_cruiser_glow, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    // ---- 1. Sculpted Flared Naval Hull (Lower Anti-Fouling + Upper Freeboard + Non-Skid Deck) ----
    const hullZFracs = [-1.0, -0.78, -0.40, 0.0, 0.42, 0.78, 1.0];
    const hullPath = hullZFracs.map((f) => [0, 0, f * L.halfL]);
    const beamProf = [0.68, 0.88, 1.0, 1.0, 0.86, 0.48, 0.045];
    const keelProf = [0.30 * S, 0.16 * S, 0.14 * S, 0.14 * S, 0.15 * S, 0.20 * S, 0.36 * S];
    const sheerProf = [0.0, 0.0, 0.0, 0.0, 0.02 * S, 0.08 * S, 0.16 * S];

    const lowerStations = hullZFracs.map((_, i) => {
        const wTop = L.halfBeam * beamProf[i] * 0.91;
        const wBot = wTop * (i === 6 ? 0.55 : 0.62);
        const yBot = keelProf[i];
        const yMid = yBot + (L.waterlineY - yBot) * 0.45;
        const yTop = L.waterlineY + 0.015 * S;
        return {
            t: i / (hullZFracs.length - 1),
            profile: [
                [0, yBot], [wBot, yMid], [wTop, yTop], [0, yTop],
                [-wTop, yTop], [-wBot, yMid]
            ]
        };
    });
    const lowerHullGeo = makeLoftSurface(hullPath, lowerStations, {
        tubularSeg: lodSeg(20, 12), radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const lowerHullMesh = markNamedPart(makeMesh('hull_lower_antifouling', lowerHullGeo, matLowerHull));
    chassisPivot.add(lowerHullMesh);
    lowerHullGeo.dispose();

    const upperStations = hullZFracs.map((_, i) => {
        const wBot = L.halfBeam * beamProf[i] * 0.925;
        const wChine = L.halfBeam * beamProf[i] * 0.99;
        const wDeck = L.halfBeam * beamProf[i] * (i >= 5 ? 1.03 : 0.95);
        const yBot = L.waterlineY - 0.012 * S;
        const yChine = L.waterlineY + (L.deckY - L.waterlineY) * 0.55 + sheerProf[i] * 0.45;
        const yTop = L.deckY + sheerProf[i];
        return {
            t: i / (hullZFracs.length - 1),
            profile: [
                [0, yBot], [wBot, yBot], [wChine, yChine], [wDeck, yTop],
                [0, yTop], [-wDeck, yTop], [-wChine, yChine], [-wBot, yBot]
            ]
        };
    });
    const upperHullGeo = makeLoftSurface(hullPath, upperStations, {
        tubularSeg: lodSeg(22, 14), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const upperHullMesh = markNamedPart(makeMesh('hull_upper_freeboard', upperHullGeo, matHull));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    // Dark waterline boot-top stripe
    const bootStations = hullZFracs.map((_, i) => {
        const w = L.halfBeam * beamProf[i] * 0.935;
        const y0 = L.waterlineY - 0.032 * S;
        const y1 = L.waterlineY + 0.032 * S;
        return {
            t: i / (hullZFracs.length - 1),
            profile: [[w, y0], [w + 0.012 * S, y1], [-w - 0.012 * S, y1], [-w, y0]]
        };
    });
    const bootGeo = makeLoftSurface(hullPath, bootStations, {
        tubularSeg: lodSeg(18, 10), radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    chassisPivot.add(makeMesh('hull_boottop_stripe', bootGeo, matTrim));
    bootGeo.dispose();

    // Non-skid main weather deck plate (recessed slightly inside bulwark edge)
    const deckPts = [
        [0, L.halfL * 0.92],
        [L.halfBeam * 0.44, L.halfL * 0.76],
        [L.halfBeam * 0.78, L.halfL * 0.42],
        [L.halfBeam * 0.90, 0],
        [L.halfBeam * 0.89, -L.halfL * 0.42],
        [L.halfBeam * 0.79, -L.halfL * 0.78],
        [L.halfBeam * 0.62, -L.halfL * 0.97],
        [-L.halfBeam * 0.62, -L.halfL * 0.97],
        [-L.halfBeam * 0.79, -L.halfL * 0.78],
        [-L.halfBeam * 0.89, -L.halfL * 0.42],
        [-L.halfBeam * 0.90, 0],
        [-L.halfBeam * 0.78, L.halfL * 0.42],
        [-L.halfBeam * 0.44, L.halfL * 0.76]
    ];
    const deckGeo = makeBeveledExtrude(deckPts, 0.055 * S, 0.014 * S, { axis: 'y', cornerRadius: 0.03 * S });
    const deckMesh = markNamedPart(makeMesh('main_weather_deck', deckGeo, matDeck));
    deckMesh.position.set(0, L.deckY + 0.012 * S, 0);
    chassisPivot.add(deckMesh);
    deckGeo.dispose();

    // Bulbous bow sonar dome + twin bow anchors
    const bulbGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.06 * S], [0.22 * S, 0.24 * S], [0.19 * S, 0.56 * S], [0.09 * S, 0.78 * S], [0, 0.84 * S]
    ], lodSeg(14, 10));
    bulbGeo.rotateX(Math.PI * 0.5);
    const bulbMesh = makeMesh('bow_sonar_bulb', bulbGeo, matLowerHull);
    bulbMesh.position.set(0, L.keelY + 0.14 * S, L.halfL * 0.84);
    chassisPivot.add(bulbMesh);
    bulbGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const anchor = makeMesh(`bow_anchor_${tag}`, makeRoundedBox(0.06 * S, 0.22 * S, 0.14 * S, 0.014 * S, 2, 2.3), matTrim);
        anchor.position.set(sgn * L.halfBeam * 0.46, L.deckY - 0.16 * S, L.halfL * 0.76);
        anchor.rotation.set(0.18, sgn * 0.38, -sgn * 0.16);
        chassisPivot.add(anchor);
    }

    // ---- 2. Stepped Stealth Aegis Superstructure & 4x AN/SPY-1D Phased Array Panels ----
    const tier1Len = L.length * 0.28;
    const tier1W = L.beam * 0.76;
    const tier1H = L.tier1TopY - L.deckY + 0.04 * S;
    const tier1Z = L.halfL * 0.06;
    const tier1Geo = bakeConvexEdgeHighlight(makeRoundedBox(tier1W, tier1H, tier1Len, 0.04 * S, 2, 2.35, 0.86));
    const tier1Mesh = markNamedPart(makeMesh('aegis_deckhouse_tier1', tier1Geo, matSuper));
    tier1Mesh.position.set(0, L.deckY + tier1H * 0.5 - 0.02 * S, tier1Z);
    chassisPivot.add(tier1Mesh);
    tier1Geo.dispose();

    // 4 Octagonal AN/SPY-1D Aegis Phased Array Panels (2 forward canted, 2 aft-side canted)
    const octR = 0.26 * S;
    const octPts = Array.from({ length: 8 }, (_, k) => {
        const a = (k + 0.5) * Math.PI * 0.25;
        return [Math.cos(a) * octR, Math.sin(a) * octR];
    });
    const arrayFaceGeo = makeBeveledExtrude(octPts, 0.042 * S, 0.010 * S, { axis: 'z', bevelSegments: 2 });
    const arrayFramePts = octPts.map(([x, y]) => [x * 1.14, y * 1.14]);
    const arrayFrameGeo = makeBeveledExtrude(arrayFramePts, 0.026 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 });

    const spyMounts = [
        { tag: 'fwd_l', x: tier1W * 0.36, z: tier1Z + tier1Len * 0.42, ry: 0.58, rx: -0.14 },
        { tag: 'fwd_r', x: -tier1W * 0.36, z: tier1Z + tier1Len * 0.42, ry: -0.58, rx: -0.14 },
        { tag: 'aft_l', x: tier1W * 0.43, z: tier1Z - tier1Len * 0.34, ry: Math.PI - 0.55, rx: -0.14 },
        { tag: 'aft_r', x: -tier1W * 0.43, z: tier1Z - tier1Len * 0.34, ry: -(Math.PI - 0.55), rx: -0.14 }
    ];
    for (const sm of spyMounts) {
        const grp = makeGroup(`spy1d_group_${sm.tag}`);
        grp.position.set(sm.x, L.deckY + tier1H * 0.56, sm.z);
        grp.rotation.set(sm.rx, sm.ry, 0);
        const frame = makeMesh(`spy1d_frame_${sm.tag}`, arrayFrameGeo, matTrim);
        const face = makeMesh(`spy1d_array_${sm.tag}`, arrayFaceGeo, matArray);
        face.position.z = 0.018 * S;
        const led = makeMesh(`spy1d_status_${sm.tag}`, makeRoundedBox(0.16 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlow, false);
        led.position.set(0, -octR * 0.92, 0.032 * S);
        grp.add(frame, face, led);
        chassisPivot.add(grp);
    }
    arrayFaceGeo.dispose();
    arrayFrameGeo.dispose();

    // Open-Pillar 3-Sided Glazed Bridge Wheelhouse (aoOccluder = false)
    const bridgeW = tier1W * 0.68;
    const bridgeL = tier1Len * 0.48;
    const bridgeH = L.bridgeRoofY - L.tier1TopY;
    const bridgeZ = tier1Z + tier1Len * 0.12;
    const bridgeFloor = makeMesh('bridge_floor_plinth', makeRoundedBox(bridgeW, 0.14 * S, bridgeL, 0.02 * S, 2, 2.4), matSuper);
    bridgeFloor.position.set(0, L.tier1TopY + 0.05 * S, bridgeZ);
    const bridgeConsole = makeMesh('bridge_helm_console', makeRoundedBox(bridgeW * 0.62, 0.22 * S, 0.22 * S, 0.02 * S, 2, 2.3), matTrim);
    bridgeConsole.position.set(0, L.tier1TopY + 0.22 * S, bridgeZ + bridgeL * 0.18);
    const bridgeHud = makeMesh('bridge_tactical_hud', makeRoundedBox(bridgeW * 0.44, 0.08 * S, 0.02 * S, 0.006 * S, 1, 2.5), matGlow, false);
    bridgeHud.position.set(0, L.tier1TopY + 0.34 * S, bridgeZ + bridgeL * 0.22);
    const bridgeBack = makeMesh('bridge_aft_bulkhead', makeRoundedBox(bridgeW * 0.94, bridgeH, 0.22 * S, 0.02 * S, 2, 2.4), matSuper);
    bridgeBack.position.set(0, L.tier1TopY + bridgeH * 0.5, bridgeZ - bridgeL * 0.42);
    chassisPivot.add(bridgeFloor, bridgeConsole, bridgeHud, bridgeBack);

    const pillarCoords = [
        [-bridgeW * 0.46, bridgeZ + bridgeL * 0.45],
        [-bridgeW * 0.18, bridgeZ + bridgeL * 0.48],
        [bridgeW * 0.18, bridgeZ + bridgeL * 0.48],
        [bridgeW * 0.46, bridgeZ + bridgeL * 0.45],
        [-bridgeW * 0.46, bridgeZ - bridgeL * 0.12],
        [bridgeW * 0.46, bridgeZ - bridgeL * 0.12]
    ];
    for (const [idx, [px, pz]] of pillarCoords.entries()) {
        makeStrutBetween(`bridge_pillar_${idx}`, [px, L.tier1TopY + 0.08 * S, pz], [px * 0.92, L.bridgeRoofY - 0.02 * S, pz - 0.04 * S], 0.028 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
    }

    const fwdGlass = makeMesh('bridge_windshield', makeRoundedBox(bridgeW * 0.88, bridgeH * 0.68, 0.028 * S, 0.006 * S, 1, 2.6), matGlass, false);
    fwdGlass.position.set(0, L.tier1TopY + bridgeH * 0.54, bridgeZ + bridgeL * 0.44);
    fwdGlass.rotation.x = -0.14;
    fwdGlass.userData.aoOccluder = false;
    chassisPivot.add(fwdGlass);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`bridge_side_glass_${tag}`, makeRoundedBox(0.026 * S, bridgeH * 0.66, bridgeL * 0.72, 0.006 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sgn * bridgeW * 0.44, L.tier1TopY + bridgeH * 0.54, bridgeZ + bridgeL * 0.04);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);
    }

    // Bridge roof + cantilevered port/starboard bridge wings + maritime navigation sidelights
    const bridgeRoof = markNamedPart(makeMesh('bridge_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW * 1.04, 0.11 * S, bridgeL * 1.10, 0.022 * S, 2, 2.4)), matSuper));
    bridgeRoof.position.set(0, L.bridgeRoofY, bridgeZ - 0.02 * S);
    chassisPivot.add(bridgeRoof);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = makeMesh(`bridge_wing_${tag}`, makeRoundedBox(0.36 * S, 0.09 * S, 0.42 * S, 0.016 * S, 2, 2.4), matSuper);
        wing.position.set(sgn * (bridgeW * 0.5 + 0.16 * S), L.tier1TopY + 0.18 * S, bridgeZ + bridgeL * 0.16);
        makeStrutBetween(`bridge_wing_brace_${tag}`, [sgn * bridgeW * 0.44, L.tier1TopY - 0.08 * S, bridgeZ + bridgeL * 0.16], [sgn * (bridgeW * 0.5 + 0.28 * S), L.tier1TopY + 0.16 * S, bridgeZ + bridgeL * 0.16], 0.022 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
        const navLight = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.08 * S, 0.012 * S, 1, 2.5), sgn > 0 ? matNavPort : matNavStbd, false);
        navLight.position.set(sgn * (bridgeW * 0.5 + 0.34 * S), L.tier1TopY + 0.25 * S, bridgeZ + bridgeL * 0.26);
        chassisPivot.add(wing, navLight);
    }

    // ---- 3. Twin Canted Stealth Exhaust Funnels & Aft Helicopter Hangar ----
    const funnelOffsets = [tier1Z - tier1Len * 0.44, L.hangarZ + 0.68 * S];
    for (const [idx, fz] of funnelOffsets.entries()) {
        const stack = makeMesh(`exhaust_funnel_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.72 * S, 0.64 * S, 0.032 * S, 2, 2.3, 0.76)), matSuper);
        stack.position.set(0, L.deckY + 0.88 * S, fz);
        stack.rotation.x = -0.10;
        const cap = makeMesh(`exhaust_louver_${idx}`, makeRecessedPanel(0.50 * S, 0.09 * S, 0.46 * S, 0.03 * S, 0.05 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        cap.position.set(0, L.deckY + 1.24 * S, fz - 0.04 * S);
        chassisPivot.add(stack, cap);
    }

    const hangarW = L.beam * 0.68;
    const hangarL = L.length * 0.18;
    const hangarH = 0.76 * S;
    const hangar = markNamedPart(makeMesh('aft_helo_hangar', bakeConvexEdgeHighlight(makeRoundedBox(hangarW, hangarH, hangarL, 0.036 * S, 2, 2.35, 0.88)), matSuper));
    hangar.position.set(0, L.deckY + hangarH * 0.5 - 0.02 * S, L.hangarZ);
    const hangarDoor = makeMesh('hangar_roller_door', makeRecessedPanel(hangarW * 0.56, hangarH * 0.72, 0.08 * S, 0.03 * S, 0.05 * S, 0.008 * S), matTrim);
    hangarDoor.rotation.y = Math.PI;
    hangarDoor.position.set(0, L.deckY + hangarH * 0.38, L.hangarZ - hangarL * 0.48);
    chassisPivot.add(hangar, hangarDoor);

    // SPG-62 Fire Control Illuminator dish domes (fore & aft)
    const domeGeo = makeLatheProfile([[0, 0], [L.rSatcom * 0.55, 0.02 * S], [L.rSatcom * 0.55, 0.14 * S], [L.rSatcom, 0.20 * S], [L.rSatcom * 0.94, 0.30 * S], [0.05 * S, 0.36 * S], [0, 0.37 * S]], lodSeg(12, 8));
    for (const [tag, dx, dy, dz] of [
        ['fwd_satcom_l', 0.34 * S, L.bridgeRoofY + 0.03 * S, bridgeZ - 0.24 * S],
        ['fwd_satcom_r', -0.34 * S, L.bridgeRoofY + 0.03 * S, bridgeZ - 0.24 * S],
        ['aft_spg62', 0, L.deckY + hangarH - 0.02 * S, L.hangarZ + hangarL * 0.24]
    ]) {
        const dMesh = makeMesh(`radome_${tag}`, domeGeo, matDome);
        dMesh.position.set(dx, dy, dz);
        chassisPivot.add(dMesh);
    }
    domeGeo.dispose();

    // ---- 4. Swept Integrated Stealth Mast & Rotating Air-Search Radar ----
    const mastH = L.mastTopY - L.bridgeRoofY;
    const mastTower = markNamedPart(makeMesh('stealth_main_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, mastH, 0.46 * S, 0.028 * S, 2, 2.3, 0.44)), matSuper));
    mastTower.position.set(0, L.bridgeRoofY + mastH * 0.5 - 0.03 * S, L.mastZ);
    mastTower.rotation.x = -0.09;
    chassisPivot.add(mastTower);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`mast_rigging_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.38 * S, L.bridgeRoofY + 0.02 * S, L.mastZ - 0.22 * S], [sgn * 0.10 * S, L.bridgeRoofY + mastH * 0.68, L.mastZ - 0.04 * S], 0.026 * S, matTrim, { embed: 0.028 * S, parent: chassisPivot });
    }
    const yardarm = makeMesh('mast_yardarm', makeRoundedBox(1.24 * S, 0.055 * S, 0.08 * S, 0.012 * S, 2, 2.4), matSteel);
    yardarm.position.set(0, L.bridgeRoofY + mastH * 0.66, L.mastZ - 0.06 * S);
    const beacon = makeMesh('mast_beacon', makeRoundedBox(0.08 * S, 0.09 * S, 0.08 * S, 0.018 * S, 1, 2.5), matGlow, false);
    beacon.position.set(0, L.mastTopY + 0.14 * S, L.mastZ - 0.08 * S);
    chassisPivot.add(yardarm, beacon);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.mastTopY - 0.04 * S, L.mastZ - 0.08 * S], {
        role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarPed = makeMesh('radar_pedestal', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.02 * S, 2, 2.4), matTrim);
    const radarBar = makeMesh('radar_waveguide_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.11 * S, 0.14 * S, 0.02 * S, 2, 2.4)), matDome);
    radarBar.position.set(0, 0.09 * S, 0);
    radarPivot.add(radarPed, radarBar);

    // ---- 5. Forward Mk 45 5-Inch Elevated Naval Deck Gun ----
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S, baseY: L.deckY + 0.03 * S, turretZ: L.turretZ,
        frontDeckY: L.deckY + 0.12 * S, maxDepressDeg: 6,
        trunnionHeight: 0.24 * S, cradleHalfW: 0.18 * S, recoilStroke: 0.18 * S
    }, { frame: matTrim, trim: matTrim, armor: matSuper });

    const cupolaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.38 * S, 0.72 * S, 0.034 * S, 2, 2.25, 0.76));
    const cupola = markNamedPart(makeMesh('mk45_gun_cupola', cupolaGeo, matSuper));
    cupola.position.set(0, 0.19 * S, -0.04 * S);
    turret.turretYaw.add(cupola);
    cupolaGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.45, 0], [L.rBarrel * 1.35, 0.36 * S],
        [L.rBarrel * 1.65, 0.40 * S], [L.rBarrel * 1.65, 0.62 * S],
        [L.rBarrel * 1.15, 0.66 * S], [L.rBarrel * 0.92, 1.38 * S],
        [L.rBarrel * 1.18, 1.40 * S], [L.rBarrel * 1.18, 1.48 * S], [0, 1.48 * S]
    ], lodSeg(12, 8));
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('mk45_gun_barrel', barrelGeo, matSteel));
    barrelMesh.position.set(0, 0, 0.10 * S);
    turret.recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // ---- 6. Forward Mk 41 VLS Missile Bay & Articulated Blast Hatch ----
    const vlsBay = markNamedPart(makeMesh('mk41_vls_bay', makeRecessedPanel(L.vlsW, 0.14 * S, L.vlsL, 0.055 * S, 0.095 * S, 0.010 * S, { upAxis: '+y' }), matTrim));
    vlsBay.position.set(0, L.deckY + 0.05 * S, L.vlsZ);
    chassisPivot.add(vlsBay);

    const missileTipGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.048 * S, 0.08 * S], [0.022 * S, 0.15 * S], [0, 0.18 * S]], 8);
    for (const mx of [-0.22 * S, 0.22 * S]) {
        for (const mz of [-0.24 * S, 0.24 * S]) {
            const mTip = makeMesh(`vls_missile_${mx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'a'}`, missileTipGeo, vlsOpen > 0.1 ? matGlow : matDome, false);
            mTip.position.set(mx, L.deckY + 0.03 * S + vlsOpen * 0.12 * S, L.vlsZ + mz);
            chassisPivot.add(mTip);
        }
    }
    missileTipGeo.dispose();

    const vlsHatchPivot = markNamedPart(mountPivotAtLocal('vls_hatch_pivot', chassisPivot, [0, L.deckY + 0.115 * S, L.vlsZ - L.vlsL * 0.44], {
        role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: vlsOpen
    }));
    const vlsHatchHost = makeOffsetGroup(vlsHatchPivot, 'vls_hatch_offset', { rot: [-vlsOpen * 1.48, 0, 0] });
    const vlsHatchPlate = makeMesh('mk41_vls_hatch', bakeConvexEdgeHighlight(makeRoundedBox(L.vlsW * 0.90, 0.045 * S, L.vlsL * 0.88, 0.010 * S, 2, 2.4)), matSuper);
    vlsHatchPlate.position.set(0, 0.015 * S, L.vlsL * 0.44);
    vlsHatchHost.add(vlsHatchPlate);

    // ---- 7. Optional Combat & Helipad Equipment (CIWS, Harpoon SSMs, Asymmetric RHIB + Gantry) ----
    if (hasHelipadEquip) {
        // Aft Phalanx CIWS on hangar roof
        const ciwsDomeGeo = makeLatheProfile([
            [0, 0], [L.rCiws * 0.95, 0], [L.rCiws, 0.28 * S], [L.rCiws * 0.72, 0.42 * S], [0, 0.46 * S]
        ], lodSeg(12, 8));
        const ciwsDome = markNamedPart(makeMesh('phalanx_ciws_dome', ciwsDomeGeo, matDome));
        ciwsDome.position.set(0, L.deckY + hangarH - 0.02 * S, L.hangarZ - hangarL * 0.28);
        const ciwsGun = makeMesh('phalanx_ciws_gun', makeRoundedBox(0.08 * S, 0.08 * S, 0.34 * S, 0.014 * S, 1, 2.5), matTrim);
        ciwsGun.position.set(0, L.deckY + hangarH + 0.14 * S, L.hangarZ - hangarL * 0.28 - 0.20 * S);
        chassisPivot.add(ciwsDome, ciwsGun);
        ciwsDomeGeo.dispose();

        // Midships Quad Harpoon / SSM angled missile launcher canisters
        const tubeGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.72 * S], [0.048 * S, 0.76 * S], [0, 0.76 * S]], 8);
        tubeGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pod = makeGroup(`ssm_quad_launcher_${tag}`);
            pod.position.set(sgn * L.halfBeam * 0.58, L.deckY + 0.14 * S, L.hangarZ + hangarL * 0.84);
            pod.rotation.set(-0.46, sgn * 0.72, 0);
            const cradle = makeMesh(`ssm_cradle_${tag}`, makeRoundedBox(0.32 * S, 0.14 * S, 0.36 * S, 0.016 * S, 2, 2.4), matTrim);
            pod.add(cradle);
            for (const [ci, [ox, oy]] of [[-0.075 * S, 0.06 * S], [0.075 * S, 0.06 * S], [-0.075 * S, 0.19 * S], [0.075 * S, 0.19 * S]].entries()) {
                const can = makeMesh(`ssm_canister_${tag}_${ci}`, tubeGeo, matSuper);
                can.position.set(ox, oy, -0.34 * S);
                pod.add(can);
            }
            chassisPivot.add(pod);
        }
        tubeGeo.dispose();

        // Asymmetric Hero Detail: Starboard (-X) RHIB patrol boat + davit crane; Port (+X) refueling gantry
        const rhib = markNamedPart(makeMesh('starboard_rhib_boat', makeRoundedBox(0.34 * S, 0.18 * S, 0.92 * S, 0.06 * S, 2, 2.3), matRhib));
        rhib.position.set(-L.halfBeam * 0.76, L.deckY + 0.22 * S, tier1Z - tier1Len * 0.18);
        makeStrutBetween('rhib_davit_f', [-L.halfBeam * 0.62, L.deckY + 0.02 * S, tier1Z - tier1Len * 0.02], [-L.halfBeam * 0.80, L.deckY + 0.44 * S, tier1Z - tier1Len * 0.02], 0.026 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween('rhib_davit_a', [-L.halfBeam * 0.62, L.deckY + 0.02 * S, tier1Z - tier1Len * 0.34], [-L.halfBeam * 0.80, L.deckY + 0.44 * S, tier1Z - tier1Len * 0.34], 0.026 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
        const gantry = makeMesh('port_refuel_gantry', makeRoundedBox(0.24 * S, 0.46 * S, 0.48 * S, 0.022 * S, 2, 2.4), matTrim);
        gantry.position.set(L.halfBeam * 0.72, L.deckY + 0.24 * S, tier1Z - tier1Len * 0.18);
        chassisPivot.add(rhib, gantry);

        // Aft helipad perimeter approach lights
        for (const [li, [lx, lz]] of [
            [L.halfBeam * 0.62, L.helipadZ + 0.56 * S],
            [-L.halfBeam * 0.62, L.helipadZ + 0.56 * S],
            [L.halfBeam * 0.54, L.helipadZ - 0.62 * S],
            [-L.halfBeam * 0.54, L.helipadZ - 0.62 * S]
        ].entries()) {
            const pLight = makeMesh(`helipad_light_${li}`, makeRoundedBox(0.06 * S, 0.05 * S, 0.06 * S, 0.012 * S, 1, 2.4), matGlow, false);
            pLight.position.set(lx, L.deckY + 0.06 * S, lz);
            chassisPivot.add(pLight);
        }
    }

    // ---- 8. Underwater Twin Brass Propellers & Articulated Rudder ----
    const propZ = -L.halfL * 0.84;
    const propY = L.keelY + 0.10 * S;
    const hubGeo = makeLatheProfile([[0, -0.06 * S], [0.05 * S, -0.05 * S], [0.05 * S, 0.06 * S], [0, 0.09 * S]], 10);
    hubGeo.rotateX(Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.055 * S, L.rProp * 0.92, 0.018 * S, 0.008 * S, 1, 2.4);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const px = sgn * 0.38 * S;
        makeStrutBetween(`prop_shaft_${side}`, [px * 0.82, L.keelY + 0.24 * S, propZ + 0.92 * S], [px, propY, propZ], 0.032 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`prop_strut_${side}`, [px * 0.92, L.waterlineY - 0.04 * S, propZ + 0.14 * S], [px, propY, propZ + 0.06 * S], 0.022 * S, matLowerHull, { embed: 0.03 * S, parent: chassisPivot });
        const propPivot = mountPivotAtLocal(`prop_${side}_pivot`, chassisPivot, [px, propY, propZ], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        });
        propPivot.add(makeMesh(`prop_hub_${side}`, hubGeo, matBrass));
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const blade = makeMesh(`prop_blade_${side}_${b}`, bladeGeo, matBrass);
            blade.position.set(Math.cos(ang) * L.rProp * 0.52, Math.sin(ang) * L.rProp * 0.52, 0);
            blade.rotation.set(0.32, 0, ang - Math.PI * 0.5);
            propPivot.add(blade);
        }
    }
    hubGeo.dispose();
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.keelY + 0.26 * S, -L.halfL * 0.92], {
        role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderPts = [[0, 0.16 * S], [0.22 * S, 0.10 * S], [0.20 * S, -0.22 * S], [-0.04 * S, -0.22 * S]];
    const rudderGeo = makeBeveledExtrude(rudderPts, 0.048 * S, 0.012 * S, { axis: 'x' });
    const rudderMesh = makeMesh('stern_rudder_blade', rudderGeo, matLowerHull);
    rudderMesh.position.set(0, -0.06 * S, -0.08 * S);
    rudderPivot.add(rudderMesh);
    rudderGeo.dispose();

    // ---- 9. 512px Canvas Decals (Bow Hull Pennant & Aft Helipad H-Circle) ----
    const pennantMat = makeCanvasDecal('decal_cruiser_pennant', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 164px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#1E242C';
        ctx.strokeText(pal.pennant, w * 0.5, h * 0.52, w * 0.88);
        ctx.fillText(pal.pennant, w * 0.5, h * 0.52, w * 0.88);
    }, { width: 512, height: 256 });
    mountSurfaceDecal('pennant_port', upperHullMesh, pennantMat, [0.92 * S, 0.34 * S], {
        face: '+x', surfaceOffset: 0.006 * S, offsetUV: [L.halfL * 0.62, 0.04 * S], conformToSurface: 'auto'
    });
    mountSurfaceDecal('pennant_stbd', upperHullMesh, pennantMat, [0.92 * S, 0.34 * S], {
        face: '-x', surfaceOffset: 0.006 * S, offsetUV: [-L.halfL * 0.62, 0.04 * S], conformToSurface: 'auto'
    });

    const helipadMat = makeCanvasDecal('decal_helipad_marking', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F4C430';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#F2F6FA';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.28); ctx.lineTo(w * 0.36, h * 0.72);
        ctx.moveTo(w * 0.64, h * 0.28); ctx.lineTo(w * 0.64, h * 0.72);
        ctx.moveTo(w * 0.36, h * 0.50); ctx.lineTo(w * 0.64, h * 0.50);
        ctx.stroke();
    }, { width: 512, height: 512 });
    mountSurfaceDecal('helipad_circle_decal', deckMesh, helipadMat, [1.22 * S, 1.22 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, -L.helipadZ]
    });

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.tier1TopY + 0.16 * S, bridgeZ - 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0, 1.58 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('top_stack', chassisPivot, [0, L.deckY + 0.04 * S, L.helipadZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('thruster_fx_1', chassisPivot, [0.38 * S, propY, propZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.38 * S, propY, propZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([lowerHullMesh, upperHullMesh, deckMesh], { name: 'col_cruiser_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_cruiser_superstructure', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY + (L.mastTopY - L.deckY) * 0.45, L.mastZ - 0.35 * S],
        halfExtents: [L.beam * 0.38, (L.mastTopY - L.deckY) * 0.45, L.length * 0.24],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_cruiser_turret', type: 'box', parentNode: turret.turretYaw,
        center: [0, 0.22 * S, 0.35 * S], halfExtents: [0.30 * S, 0.22 * S, 0.88 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            envelopeLength: Number(L.length.toFixed(4)),
            cabinClearance: Number((L.bridgeRoofY - L.tier1TopY).toFixed(4)),
            beamWidth: Number(L.beam.toFixed(4))
        }
    });
}