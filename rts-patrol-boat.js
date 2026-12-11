// Asset: rts_patrol_boat | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero RTS Patrol Boat

export const meta = {
    id: 'rts_patrol_boat',
    name: 'RTS Patrol Boat',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_weapon', 'radar_scanner'],
    sceneTags: ['rts', 'boat', 'patrol_boat', 'naval', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_slate', options: ['naval_slate', 'coast_guard', 'riverine_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasMissilePod: { type: 'boolean', group: 'structure', default: true },
        hasSideArmor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Patrol', values: { colorway: 'naval_slate', accentColor: '', hullLength: 5.4, hasMissilePod: true, hasSideArmor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fast Interceptor', values: { colorway: 'riverine_olive', accentColor: '', hullLength: 4.8, hasMissilePod: false, hasSideArmor: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Gunboat', values: { colorway: 'naval_slate', accentColor: '', hullLength: 6.2, hasMissilePod: true, hasSideArmor: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Recon', values: { colorway: 'naval_slate', accentColor: '#00E5FF', hullLength: 5.4, hasMissilePod: true, hasSideArmor: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coast Guard Cutter', values: { colorway: 'coast_guard', accentColor: '#FF9E2C', hullLength: 5.6, hasMissilePod: false, hasSideArmor: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_naval_dockyard', 'rts_amphibious_apc', 'rts_coastal_radar_tower', 'rts_supply_barge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, attachCenteredSpinMesh,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildElevatedTurret,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_slate', 'coast_guard', 'riverine_olive'], 'naval_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.2, 5.4);
    const hasMissilePod = options.hasMissilePod !== undefined ? Boolean(options.hasMissilePod) : true;
    const hasSideArmor = options.hasSideArmor !== undefined ? Boolean(options.hasSideArmor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasMissilePod, hasSideArmor, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_slate: { hull: '#647180', upper: '#8391A1', deck: '#38404A', accent: '#E65C3A', light: '#00E5FF', code: 'PB-07' },
        coast_guard: { hull: '#EDF2F7', upper: '#D94336', deck: '#363E48', accent: '#FF7A2F', light: '#FF9E2C', code: 'CG-14' },
        riverine_olive: { hull: '#505E47', upper: '#68785C', deck: '#31382E', accent: '#D4A24C', light: '#FFBE3B', code: 'RV-42' }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_slate;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beamW: 2.12 * S,
        halfW: 1.06 * S,
        keelY: 0.08 * S,
        chineY: 0.44 * S,
        deckY: 0.86 * S,
        cabinZ: -0.18 * S,
        cabinW: 1.44 * S,
        cabinD: 1.62 * S,
        cabinLowerH: 0.62 * S,
        bridgeH: 0.68 * S,
        roofY: 0.86 * S + 0.62 * S + 0.68 * S,
        turretZ: hullLength * 0.27 * S,
        aftDeckZ: -hullLength * 0.34 * S,
        rProp: 0.16 * S,
        rMast: 0.032 * S,
        rLifeRing: 0.20 * S,
        hasMissilePod,
        hasSideArmor
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', { color: pal.hull, roughness: 0.34, metalness: 0.22, hdrClearcoat: 0.36, microKind: 'panel_lines' });
    const matUpper = makeMat('mat_boat_upper', 'primary_surface', { color: pal.upper, roughness: 0.38, metalness: 0.18, microKind: 'panel_lines' });
    const matDeck = makeMat('mat_boat_deck', 'secondary_trim', { color: pal.deck, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matRubber = makeMat('mat_boat_rubber', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matDarkMetal = makeMat('mat_boat_gunmetal', 'metal_hardware', { color: '#373F49', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matChrome = makeMat('mat_boat_chrome', 'metal_hardware', { color: '#C2CDD8', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_boat_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matAccent = makeMat('mat_boat_accent', 'cloth_accent', { color: pal.accent, roughness: 0.46, metalness: 0.06 });
    const matWhite = makeMat('mat_boat_white', 'cloth_accent', { color: '#F0F4F8', roughness: 0.50, metalness: 0.04 });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matEmissive = makeMat('mat_boat_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPortLight = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF2E43', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E43', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF2E43', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2E43', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matStbdLight = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#22E568', roughness: 0.14, metalness: 0.05,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.28, nightEmissive: '#22E568', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_slate;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_upper) matByName.mat_boat_upper.color.set(p.upper);
        if (matByName.mat_boat_deck) matByName.mat_boat_deck.color.set(p.deck);
        if (matByName.mat_boat_accent) matByName.mat_boat_accent.color.set(p.accent);
        if (matByName.mat_boat_light) {
            matByName.mat_boat_light.color.set(lx);
            setDayEmissive(matByName.mat_boat_light, lx, 0.32);
            setNightEmissive(matByName.mat_boat_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Deep-V Planing Hull (Symmetric Loft)
    const hullProfile = (halfBeam, chineFrac, kY, cY, dY) => {
        const cx = Math.max(0.025 * S, halfBeam * chineFrac);
        const gx = Math.max(0.032 * S, halfBeam);
        const gxIn = gx * 0.90;
        return [
            [0, kY],
            [cx, cY],
            [gx, dY],
            [gxIn, dY + 0.03 * S],
            [0, dY + 0.045 * S],
            [-gxIn, dY + 0.03 * S],
            [-gx, dY],
            [-cx, cY]
        ];
    };

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.55],
        [0, 0, 0],
        [0, 0, L.halfL * 0.42],
        [0, 0, L.halfL * 0.72],
        [0, 0, L.halfL * 0.92],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: hullProfile(L.halfW * 0.88, 0.80, L.keelY + 0.06 * S, L.chineY + 0.04 * S, L.deckY - 0.02 * S) },
        { t: 0.22, profile: hullProfile(L.halfW * 0.96, 0.82, L.keelY + 0.02 * S, L.chineY, L.deckY) },
        { t: 0.50, profile: hullProfile(L.halfW, 0.82, L.keelY, L.chineY, L.deckY) },
        { t: 0.71, profile: hullProfile(L.halfW * 0.84, 0.76, L.keelY + 0.03 * S, L.chineY + 0.05 * S, L.deckY + 0.04 * S) },
        { t: 0.86, profile: hullProfile(L.halfW * 0.52, 0.66, L.keelY + 0.14 * S, L.chineY + 0.14 * S, L.deckY + 0.10 * S) },
        { t: 0.96, profile: hullProfile(L.halfW * 0.18, 0.58, L.keelY + 0.34 * S, L.chineY + 0.28 * S, L.deckY + 0.16 * S) },
        { t: 1.00, profile: hullProfile(0.04 * S, 0.55, L.keelY + 0.52 * S, L.chineY + 0.40 * S, L.deckY + 0.18 * S) }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMesh = markNamedPart(makeMesh('boat_hull_main', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Non-skid inner deck plating
    const mainDeck = makeMesh('boat_main_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.78, 0.06 * S, L.length * 0.72, 0.016 * S, 2, 2.5)), matDeck);
    mainDeck.position.set(0, L.deckY + 0.042 * S, -0.18 * S);
    chassisPivot.add(mainDeck);

    // Heavy rubber RHIB rub-rail wrapping port -> bow -> starboard
    const rubPts = [
        [L.halfW * 0.90, L.deckY - 0.03 * S, -L.halfL + 0.04 * S],
        [L.halfW * 0.99, L.deckY - 0.01 * S, -L.halfL * 0.50],
        [L.halfW * 1.02, L.deckY - 0.01 * S, 0],
        [L.halfW * 0.86, L.deckY + 0.03 * S, L.halfL * 0.42],
        [L.halfW * 0.54, L.deckY + 0.09 * S, L.halfL * 0.72],
        [0, L.deckY + 0.17 * S, L.halfL + 0.03 * S],
        [-L.halfW * 0.54, L.deckY + 0.09 * S, L.halfL * 0.72],
        [-L.halfW * 0.86, L.deckY + 0.03 * S, L.halfL * 0.42],
        [-L.halfW * 1.02, L.deckY - 0.01 * S, 0],
        [-L.halfW * 0.99, L.deckY - 0.01 * S, -L.halfL * 0.50],
        [-L.halfW * 0.90, L.deckY - 0.03 * S, -L.halfL + 0.04 * S]
    ];
    const rubRailGeo = makeTaperedTube(rubPts, 0.085 * S, 36, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true });
    chassisPivot.add(makeMesh('hull_rubber_fender', rubRailGeo, matRubber));
    rubRailGeo.dispose();

    // Bow prow bumper, anchor hatch & mooring cleats
    const bowProw = makeMesh('bow_prow_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.46 * S, 0.24 * S, 0.03 * S, 2, 2.5, 0.75)), matDarkMetal);
    bowProw.position.set(0, L.deckY - 0.04 * S, L.halfL - 0.06 * S);
    bowProw.rotation.x = -0.34;
    const anchorHatch = makeMesh('bow_anchor_hatch', makeRecessedPanel(0.42 * S, 0.07 * S, 0.44 * S, 0.035 * S, 0.025 * S, 0.008 * S, { upAxis: '+y' }), matDarkMetal);
    anchorHatch.position.set(0, L.deckY + 0.11 * S, L.halfL * 0.68);
    chassisPivot.add(bowProw, anchorHatch);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cleatBase = makeMesh(`bow_cleat_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.22 * S, 0.015 * S, 1, 2.4), matChrome);
        cleatBase.position.set(sgn * 0.42 * S, L.deckY + 0.12 * S, L.halfL * 0.66);
        const sternCleat = makeMesh(`stern_cleat_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.22 * S, 0.015 * S, 1, 2.4), matChrome);
        sternCleat.position.set(sgn * 0.76 * S, L.deckY + 0.05 * S, -L.halfL + 0.26 * S);
        chassisPivot.add(cleatBase, sternCleat);
    }

    // 2. Foredeck Elevated Autocannon Turret (Zero Self-Shot Clip)
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S, baseY: L.deckY + 0.02 * S, turretZ: L.turretZ, frontDeckY: L.deckY + 0.12 * S,
        barrelOffsetZ: 0.14 * S, trunnionHeight: 0.24 * S, cradleHalfW: 0.18 * S, recoilStroke: 0.12 * S
    }, { frame: matDarkMetal, trim: matRubber, armor: matUpper });

    const receiverW = turret.cradleInnerHalfW * 1.82;
    const gunReceiver = makeMesh('turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.22 * S, 0.46 * S, 0.026 * S, 2, 2.4)), matDarkMetal);
    gunReceiver.position.set(0, 0.04 * S, 0.04 * S);
    const gunShield = makeMesh('turret_armor_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.09 * S, 0.02 * S, 2, 2.5, 0.84)), matUpper);
    gunShield.position.set(0, 0.08 * S, 0.25 * S);
    gunShield.rotation.x = -0.22;
    const opticBox = makeMesh('turret_optic_pod', makeRoundedBox(0.14 * S, 0.12 * S, 0.22 * S, 0.018 * S, 2, 2.5), matDarkMetal);
    opticBox.position.set(-0.16 * S, 0.19 * S, 0.06 * S);
    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.09 * S, 0.065 * S, 0.025 * S, 0.008 * S, 1, 2.6), matEmissive, false);
    opticLens.position.set(-0.16 * S, 0.19 * S, 0.175 * S);

    // Closed-cap side ammo drum on +X side
    const ammoDrumGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.135 * S, 0.025 * S], [0.135 * S, 0.15 * S], [0.12 * S, 0.175 * S], [0, 0.175 * S]
    ], 12);
    ammoDrumGeo.rotateZ(-Math.PI * 0.5);
    const ammoDrum = makeMesh('turret_ammo_drum', ammoDrumGeo, matBrass);
    ammoDrum.position.set(receiverW * 0.48, 0.02 * S, -0.02 * S);
    ammoDrumGeo.dispose();
    turret.barrelPitch.add(gunReceiver, gunShield, opticBox, opticLens, ammoDrum);

    // Stepped Autocannon Barrel + Muzzle Brake on recoilPivot
    const barrelLen = 0.88 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.052 * S, 0.26 * S], [0.036 * S, 0.28 * S],
        [0.032 * S, barrelLen - 0.12 * S], [0.048 * S, barrelLen - 0.10 * S],
        [0.048 * S, barrelLen], [0.024 * S, barrelLen], [0, barrelLen - 0.02 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = makeMesh('turret_cannon_barrel', barrelGeo, matChrome);
    barrelMesh.position.set(0, 0.05 * S, 0.22 * S);
    barrelGeo.dispose();
    turret.recoilPivot.add(barrelMesh);
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.05 * S, 0.22 * S + barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    // 3. Armored Open-Pillar 3-Sided Glazed Wheelhouse
    const cabinLowerY = L.deckY + L.cabinLowerH * 0.5 - 0.02 * S;
    const lowerCabin = markNamedPart(makeMesh('wheelhouse_lower_cabin', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.cabinLowerH, L.cabinD, 0.045 * S, 2, 2.4, 0.94)), matUpper));
    lowerCabin.position.set(0, cabinLowerY, L.cabinZ);
    chassisPivot.add(lowerCabin);

    // Side louvers & aft armored watertight hatch
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`cabin_side_louver_${tag}`, makeRecessedPanel(0.06 * S, 0.22 * S, 0.52 * S, 0.022 * S, 0.03 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkMetal);
        louver.position.set(sgn * (L.cabinW * 0.49), cabinLowerY + 0.02 * S, L.cabinZ - 0.34 * S);
        chassisPivot.add(louver);
    }
    const aftHatch = makeMesh('cabin_aft_hatch', makeRecessedPanel(0.66 * S, 1.06 * S, 0.08 * S, 0.04 * S, 0.035 * S, 0.01 * S, { upAxis: '-z' }), matDarkMetal);
    aftHatch.position.set(0, L.deckY + 0.56 * S, L.cabinZ - L.cabinD * 0.5 + 0.01 * S);
    const hatchDog = makeMesh('cabin_hatch_handle', makeRoundedBox(0.18 * S, 0.04 * S, 0.05 * S, 0.008 * S, 1, 2.4), matChrome);
    hatchDog.position.set(0.18 * S, L.deckY + 0.58 * S, L.cabinZ - L.cabinD * 0.5 - 0.035 * S);
    chassisPivot.add(aftHatch, hatchDog);

    // Open-pillar bridge frame + overhanging armored roof
    const bridgeBotY = L.deckY + L.cabinLowerH - 0.03 * S;
    const bridgeHalfW = L.cabinW * 0.44;
    const bridgeTopHalfW = L.cabinW * 0.40;
    const bFrontZ = L.cabinZ + L.cabinD * 0.44;
    const bFrontTopZ = bFrontZ + 0.14 * S;
    const bRearZ = L.cabinZ - L.cabinD * 0.44;

    const pillarPairs = [
        ['pillar_fl', [bridgeHalfW, bridgeBotY, bFrontZ], [bridgeTopHalfW, L.roofY, bFrontTopZ]],
        ['pillar_fr', [-bridgeHalfW, bridgeBotY, bFrontZ], [-bridgeTopHalfW, L.roofY, bFrontTopZ]],
        ['pillar_fc', [0, bridgeBotY, bFrontZ + 0.01 * S], [0, L.roofY, bFrontTopZ + 0.01 * S]],
        ['pillar_rl', [bridgeHalfW, bridgeBotY, bRearZ], [bridgeTopHalfW, L.roofY, bRearZ]],
        ['pillar_rr', [-bridgeHalfW, bridgeBotY, bRearZ], [-bridgeTopHalfW, L.roofY, bRearZ]]
    ];
    for (const [pName, pA, pB] of pillarPairs) {
        makeStrutBetween(pName, pA, pB, 0.036 * S, matDarkMetal, { embed: 0.025 * S, parent: chassisPivot });
    }

    const rearBulkhead = makeMesh('bridge_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.86, L.bridgeH, 0.14 * S, 0.024 * S, 2, 2.4)), matUpper);
    rearBulkhead.position.set(0, bridgeBotY + L.bridgeH * 0.5, bRearZ - 0.04 * S);
    const bridgeRoof = markNamedPart(makeMesh('bridge_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.92, 0.12 * S, L.cabinD * 1.06, 0.03 * S, 2, 2.4)), matUpper));
    bridgeRoof.position.set(0, L.roofY + 0.04 * S, L.cabinZ + 0.06 * S);
    chassisPivot.add(rearBulkhead, bridgeRoof);

    // 3-Sided Glazed Bridge Windows (aoOccluder = false)
    const frontGlass = makeMesh('bridge_windshield', makeRoundedBox(bridgeTopHalfW * 1.92, L.bridgeH * 0.92, 0.024 * S, 0.006 * S, 1, 2.6), matGlass, false);
    frontGlass.position.set(0, bridgeBotY + L.bridgeH * 0.5, (bFrontZ + bFrontTopZ) * 0.5);
    frontGlass.rotation.x = Math.atan2(bFrontTopZ - bFrontZ, L.bridgeH);
    frontGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`bridge_window_${tag}`, makeRoundedBox(0.024 * S, L.bridgeH * 0.88, L.cabinD * 0.84, 0.006 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sgn * (bridgeHalfW - 0.02 * S), bridgeBotY + L.bridgeH * 0.5, L.cabinZ);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);

        // Roof grab rails
        const railGeo = makeTaperedTube([
            [sgn * L.cabinW * 0.42, L.roofY + 0.09 * S, L.cabinZ - 0.62 * S],
            [sgn * L.cabinW * 0.42, L.roofY + 0.18 * S, L.cabinZ - 0.58 * S],
            [sgn * L.cabinW * 0.42, L.roofY + 0.18 * S, L.cabinZ + 0.56 * S],
            [sgn * L.cabinW * 0.42, L.roofY + 0.09 * S, L.cabinZ + 0.60 * S]
        ], 0.018 * S, 12, 6, { capEnds: true });
        chassisPivot.add(makeMesh(`roof_grab_rail_${tag}`, railGeo, matChrome));
        railGeo.dispose();
    }

    // Bridge Interior (Helm Console, 512px Sonar Display, Ship Wheel, Captain Bolster Seat)
    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(L.cabinW * 0.72, 0.34 * S, 0.36 * S, 0.025 * S, 2, 2.4), matDarkMetal);
    helmConsole.position.set(0, bridgeBotY + 0.14 * S, bFrontZ - 0.24 * S);
    const helmWheelGeo = new THREE.TorusGeometry(0.14 * S, 0.018 * S, 8, 16);
    const helmWheel = makeMesh('bridge_helm_wheel', helmWheelGeo, matChrome);
    helmWheel.position.set(0.16 * S, bridgeBotY + 0.26 * S, bFrontZ - 0.46 * S);
    helmWheel.rotation.x = -0.35;
    helmWheelGeo.dispose();
    const helmSeat = makeMesh('bridge_captain_seat', makeRoundedBox(0.42 * S, 0.12 * S, 0.38 * S, 0.025 * S, 2, 2.4), matRubber);
    helmSeat.position.set(0.16 * S, bridgeBotY + 0.06 * S, L.cabinZ - 0.22 * S);
    const helmBack = makeMesh('bridge_captain_backrest', makeRoundedBox(0.40 * S, 0.42 * S, 0.10 * S, 0.025 * S, 2, 2.4), matRubber);
    helmBack.position.set(0.16 * S, bridgeBotY + 0.28 * S, L.cabinZ - 0.38 * S);
    chassisPivot.add(helmConsole, helmWheel, helmSeat, helmBack);

    const sonarDecalMat = makeCanvasDecal('decal_bridge_sonar', (ctx, w, h) => {
        ctx.fillStyle = '#081A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        const cx = w * 0.32, cy = h * 0.52, r = h * 0.38;
        for (const f of [0.35, 0.68, 1.0]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r * f, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.85, cy - r * 0.45);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx + r * 0.45, cy - r * 0.32, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('SONAR ACTIVE', w * 0.58, h * 0.36, w * 0.38);
        ctx.fillStyle = '#A8F0FF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('HDG 042  28 KT', w * 0.58, h * 0.58, w * 0.38);
        ctx.fillText('WPN READY', w * 0.58, h * 0.78, w * 0.38);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18,
        emissive: true, dayEmissiveIntensity: 0.45, nightEmissiveIntensity: 1.2
    });
    mountSurfaceDecal('bridge_sonar_screen', helmConsole, sonarDecalMat, [0.46 * S, 0.22 * S], { face: '-z', surfaceOffset: 0.005 * S });

    // 4. Spinning Radar Mast, Navigation Lights & Hero Asymmetry
    const mastBaseZ = L.cabinZ - 0.16 * S;
    const mastTopY = L.roofY + 0.72 * S;
    const mastTopZ = mastBaseZ - 0.18 * S;
    makeStrutBetween('mast_leg_l', [0.32 * S, L.roofY + 0.08 * S, mastBaseZ], [0.14 * S, mastTopY, mastTopZ], L.rMast, matDarkMetal, { embed: 0.025 * S, parent: chassisPivot });
    makeStrutBetween('mast_leg_r', [-0.32 * S, L.roofY + 0.08 * S, mastBaseZ], [-0.14 * S, mastTopY, mastTopZ], L.rMast, matDarkMetal, { embed: 0.025 * S, parent: chassisPivot });
    makeStrutBetween('mast_crossbar', [0.22 * S, L.roofY + 0.44 * S, mastBaseZ - 0.08 * S], [-0.22 * S, L.roofY + 0.44 * S, mastBaseZ - 0.08 * S], L.rMast * 0.85, matDarkMetal, { embed: 0.02 * S, parent: chassisPivot });

    const radarPlate = makeMesh('radar_mast_plate', makeRoundedBox(0.36 * S, 0.06 * S, 0.26 * S, 0.014 * S, 1, 2.4), matDarkMetal);
    radarPlate.position.set(0, mastTopY, mastTopZ);
    chassisPivot.add(radarPlate);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastTopY + 0.09 * S, mastTopZ], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarGroup = makeGroup('radar_scanner_assy');
    const radarPedestal = makeMesh('radar_pedestal', makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.4), matWhite);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.09 * S, 0.13 * S, 0.025 * S, 2, 2.5)), matWhite);
    radarBar.position.set(0, 0.07 * S, 0);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`radar_tip_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.095 * S, 0.135 * S, 0.015 * S, 1, 2.5), matAccent);
        cap.position.set(sgn * 0.45 * S, 0.07 * S, 0);
        radarGroup.add(cap);
    }
    radarGroup.add(radarPedestal, radarBar);
    attachCenteredSpinMesh(radarPivot, radarGroup, 'y');

    // Port (Red) & Starboard (Green) Navigation Lights
    for (const [sgn, tag, navMat] of [[1, 'port', matPortLight], [-1, 'stbd', matStbdLight]]) {
        const navBox = makeMesh(`nav_housing_${tag}`, makeRoundedBox(0.10 * S, 0.10 * S, 0.14 * S, 0.016 * S, 1, 2.4), matDarkMetal);
        navBox.position.set(sgn * (L.cabinW * 0.48), L.roofY + 0.04 * S, L.cabinZ + 0.42 * S);
        const navLens = makeMesh(`nav_lens_${tag}`, makeRoundedBox(0.075 * S, 0.065 * S, 0.05 * S, 0.01 * S, 1, 2.6), navMat, false);
        navLens.position.set(sgn * (L.cabinW * 0.48 + 0.02 * S), L.roofY + 0.04 * S, L.cabinZ + 0.48 * S);
        chassisPivot.add(navBox, navLens);
    }

    // Hero Asymmetry: Port Searchlight + Life-Ring | Starboard Whip Antenna + Deck Stowage Locker
    const searchBase = makeMesh('port_searchlight_base', makeRoundedBox(0.12 * S, 0.10 * S, 0.12 * S, 0.016 * S, 1, 2.4), matDarkMetal);
    searchBase.position.set(0.36 * S, L.roofY + 0.14 * S, L.cabinZ + 0.56 * S);
    const searchGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.105 * S, 0.16 * S], [0.09 * S, 0.16 * S], [0, 0.14 * S]], 12);
    searchGeo.rotateX(Math.PI * 0.5);
    const searchBody = makeMesh('port_searchlight_body', searchGeo, matDarkMetal);
    searchBody.position.set(0.36 * S, L.roofY + 0.22 * S, L.cabinZ + 0.50 * S);
    searchGeo.dispose();
    const searchLens = makeMesh('port_searchlight_lens', makeRoundedBox(0.14 * S, 0.14 * S, 0.03 * S, 0.05 * S, 2, 2.6), matEmissive, false);
    searchLens.position.set(0.36 * S, L.roofY + 0.22 * S, L.cabinZ + 0.67 * S);
    chassisPivot.add(searchBase, searchBody, searchLens);

    const ringGeo = new THREE.TorusGeometry(L.rLifeRing, 0.052 * S, 8, 18);
    ringGeo.rotateY(Math.PI * 0.5);
    const lifeRing = makeMesh('port_rescue_lifering', ringGeo, matAccent);
    lifeRing.position.set(L.cabinW * 0.51, cabinLowerY + 0.02 * S, L.cabinZ + 0.30 * S);
    ringGeo.dispose();
    const ringBand = makeMesh('port_lifering_band', makeRoundedBox(0.12 * S, 0.06 * S, 0.44 * S, 0.01 * S, 1, 2.4), matWhite);
    ringBand.position.set(L.cabinW * 0.51, cabinLowerY + 0.02 * S, L.cabinZ + 0.30 * S);
    chassisPivot.add(lifeRing, ringBand);

    const antGeo = makeTaperedTube([
        [-0.44 * S, L.roofY + 0.08 * S, L.cabinZ - 0.56 * S],
        [-0.48 * S, L.roofY + 0.65 * S, L.cabinZ - 0.68 * S],
        [-0.50 * S, L.roofY + 1.18 * S, L.cabinZ - 0.82 * S]
    ], [0.024 * S, 0.014 * S, 0.008 * S], 10, 6, { capEnds: true });
    chassisPivot.add(makeMesh('stbd_whip_antenna', antGeo, matDarkMetal));
    antGeo.dispose();

    const deckLocker = makeMesh('stbd_stowage_locker', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.62 * S, 0.025 * S, 2, 2.4)), matDarkMetal);
    deckLocker.position.set(-0.62 * S, L.deckY + 0.21 * S, L.aftDeckZ + 0.14 * S);
    chassisPivot.add(deckLocker);

    // 5. Aft Deck Combat Module (Conditional Missile Pod or Cargo Grate) + Side Armor
    const engineHatch = makeMesh('aft_engine_hatch', makeRecessedPanel(0.96 * S, 0.08 * S, 0.72 * S, 0.05 * S, 0.028 * S, 0.01 * S, { upAxis: '+y' }), matDarkMetal);
    engineHatch.position.set(0, L.deckY + 0.07 * S, L.aftDeckZ - 0.04 * S);
    chassisPivot.add(engineHatch);

    if (L.hasMissilePod) {
        const podBase = makeMesh('missile_pod_pedestal', makeRoundedBox(0.68 * S, 0.22 * S, 0.56 * S, 0.022 * S, 2, 2.4), matDarkMetal);
        podBase.position.set(0, L.deckY + 0.18 * S, L.aftDeckZ - 0.04 * S);
        const podBox = makeMesh('missile_pod_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.38 * S, 0.86 * S, 0.03 * S, 2, 2.4)), matUpper);
        podBox.position.set(0, L.deckY + 0.48 * S, L.aftDeckZ - 0.06 * S);
        podBox.rotation.x = -0.34;
        chassisPivot.add(podBase, podBox);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tubeCap = makeMesh(`missile_warhead_${tag}`, makeRoundedBox(0.24 * S, 0.24 * S, 0.08 * S, 0.06 * S, 2, 2.5), matAccent);
            tubeCap.position.set(sgn * 0.18 * S, L.deckY + 0.62 * S, L.aftDeckZ + 0.34 * S);
            tubeCap.rotation.x = -0.34;
            chassisPivot.add(tubeCap);
            makeStrutBetween(`missile_strut_${tag}`, [sgn * 0.28 * S, L.deckY + 0.24 * S, L.aftDeckZ + 0.14 * S], [sgn * 0.28 * S, L.deckY + 0.44 * S, L.aftDeckZ + 0.16 * S], 0.024 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
        }
    } else {
        const spareDrumGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.17 * S, 0.04 * S], [0.17 * S, 0.42 * S], [0.16 * S, 0.46 * S], [0, 0.46 * S]], 12);
        const drumL = makeMesh('aft_supply_drum_l', spareDrumGeo, matAccent);
        drumL.position.set(0.24 * S, L.deckY + 0.09 * S, L.aftDeckZ - 0.04 * S);
        const drumR = makeMesh('aft_supply_drum_r', spareDrumGeo, matBrass);
        drumR.position.set(-0.14 * S, L.deckY + 0.09 * S, L.aftDeckZ - 0.10 * S);
        spareDrumGeo.dispose();
        chassisPivot.add(drumL, drumR);
    }

    if (L.hasSideArmor) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const shield = makeMesh(`gunwale_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.34 * S, 1.56 * S, 0.018 * S, 2, 2.4)), matDarkMetal);
            shield.position.set(sgn * (L.halfW * 0.92), L.deckY + 0.19 * S, L.cabinZ + 0.12 * S);
            shield.rotation.z = sgn * -0.18;
            chassisPivot.add(shield);
            for (const dz of [-0.48 * S, 0.48 * S]) {
                makeStrutBetween(`armor_brace_${tag}_${dz > 0 ? 'f' : 'r'}`, [sgn * (L.halfW * 0.80), L.deckY + 0.04 * S, L.cabinZ + 0.12 * S + dz], [sgn * (L.halfW * 0.90), L.deckY + 0.24 * S, L.cabinZ + 0.12 * S + dz], 0.022 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
            }
        }
    }

    // 6. Transom Propulsion (Twin Kort Nozzles, Spinning Propellers, Articulated Rudders & Exhausts)
    const swimPlatform = makeMesh('transom_swim_step', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.80, 0.09 * S, 0.34 * S, 0.018 * S, 2, 2.5)), matDarkMetal);
    swimPlatform.position.set(0, L.chineY + 0.26 * S, -L.halfL - 0.12 * S);
    chassisPivot.add(swimPlatform);

    const nozzleGeo = makeLatheProfile([
        [L.rProp * 1.18, 0], [L.rProp * 1.24, 0.06 * S], [L.rProp * 1.16, 0.24 * S],
        [L.rProp * 1.04, 0.24 * S], [L.rProp * 1.08, 0.04 * S], [L.rProp * 1.18, 0]
    ], 14);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const exhaustGeo = makeLatheProfile([[0.045 * S, 0], [0.055 * S, 0.03 * S], [0.055 * S, 0.18 * S], [0.04 * S, 0.18 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const propX = sgn * 0.44 * S;
        const propY = L.keelY + 0.24 * S;
        const propZ = -L.halfL - 0.10 * S;

        const nozzle = makeMesh(`kort_nozzle_${side}`, nozzleGeo, matDarkMetal);
        nozzle.position.set(propX, propY, -L.halfL - 0.22 * S);
        const exhaust = makeMesh(`transom_exhaust_${side}`, exhaustGeo, matChrome);
        exhaust.position.set(sgn * 0.56 * S, L.deckY - 0.16 * S, -L.halfL - 0.12 * S);
        chassisPivot.add(nozzle, exhaust);

        makeStrutBetween(`prop_shaft_${side}`, [propX, propY, -L.halfL + 0.16 * S], [propX, propY, propZ], 0.032 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${side}_pivot`, chassisPivot, [propX, propY, propZ], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        const propAssy = makeGroup(`prop_assy_${side}`);
        const hub = makeMesh(`prop_hub_${side}`, makeRoundedBox(0.07 * S, 0.07 * S, 0.11 * S, 0.028 * S, 1, 2.5), matBrass);
        propAssy.add(hub);
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const blade = makeMesh(`prop_blade_${side}_${b}`, makeRoundedBox(0.055 * S, L.rProp * 0.92, 0.018 * S, 0.008 * S, 1, 2.5), matBrass);
            blade.position.set(Math.cos(ang) * L.rProp * 0.48, Math.sin(ang) * L.rProp * 0.48, 0);
            blade.rotation.z = ang - Math.PI * 0.5;
            blade.rotation.y = 0.42;
            propAssy.add(blade);
        }
        attachCenteredSpinMesh(propPivot, propAssy, 'z');

        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${side}_pivot`, chassisPivot, [propX, propY, -L.halfL - 0.25 * S], {
            role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const rudderBlade = makeMesh(`rudder_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.34 * S, 0.19 * S, 0.012 * S, 1, 2.4)), matDarkMetal);
        rudderBlade.position.set(0, 0, -0.07 * S);
        rudderPivot.add(rudderBlade);

        addSocket(`thruster_fx_${side === 'l' ? 1 : 2}`, chassisPivot, [propX, propY, -L.halfL - 0.34 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    nozzleGeo.dispose();
    exhaustGeo.dispose();

    // 7. 512px Crisp Tactical Hull & Roof Decals
    const sideBadgeMat = makeCanvasDecal('decal_patrol_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(28, h * 0.16);
        ctx.lineTo(106, h * 0.16);
        ctx.lineTo(74, h * 0.84);
        ctx.lineTo(14, h * 0.84);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F2F6FA';
        ctx.fillRect(118, h * 0.20, 14, h * 0.60);
        ctx.font = '900 104px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = colorway === 'coast_guard' ? '#1E2630' : '#F4F8FC';
        ctx.fillText(pal.code, 152, h * 0.54, w - 172);
    }, { width: 512, height: 192, roughness: 0.45 });

    mountSurfaceDecal('cabin_code_l', lowerCabin, sideBadgeMat, [0.72 * S, 0.27 * S], { face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0.16 * S, 0] });
    mountSurfaceDecal('cabin_code_r', lowerCabin, sideBadgeMat, [0.72 * S, 0.27 * S], { face: '-x', surfaceOffset: 0.005 * S, offsetUV: [-0.16 * S, 0] });

    const roofIdMat = makeCanvasDecal('decal_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F4F8FC';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F4F8FC';
        ctx.font = '900 132px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code.slice(-2), w * 0.5, h * 0.54, w - 80);
    }, { width: 256, height: 256, roughness: 0.5 });
    mountSurfaceDecal('roof_tactical_id', bridgeRoof, roofIdMat, [0.52 * S, 0.52 * S], { face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, -0.32 * S] });

    // 8. Standard Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [0.16 * S, bridgeBotY + 0.14 * S, L.cabinZ - 0.20 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('pintle_mount', chassisPivot, [0, L.deckY + 0.12 * S, L.aftDeckZ - 0.04 * S], [0, Math.PI, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_boat_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turret.turretYaw, { name: 'col_boat_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.length * 0.62).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.beamW.toFixed(4))
        }
    });
}