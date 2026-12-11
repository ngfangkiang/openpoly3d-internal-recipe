// Asset: dreadnought_missile_cruiser | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized naval dreadnought missile cruiser with flared stealth hull, bulbous bow, elevated twin railgun turret, openable VLS missile bays, open-pillar glazed bridge, rotating Aegis radar mast, and twin stern propellers.

export const meta = {
    id: 'dreadnought_missile_cruiser',
    name: 'Dreadnought Missile Cruiser',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'openable_hatches'],
    sceneTags: ['military', 'warship', 'cruiser', 'naval', 'dreadnought', 'missile', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_slate', options: ['aegis_slate', 'arctic_dazzle', 'obsidian_dreadnought'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.4, max: 9.6, step: 0.2 },
        hasBroadsidePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Fleet Lead', values: { colorway: 'aegis_slate', accentColor: '', hullLength: 8.4, hasBroadsidePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Fast Frigate', values: { colorway: 'arctic_dazzle', accentColor: '', hullLength: 7.4, hasBroadsidePods: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full Salvo Dreadnought', values: { colorway: 'aegis_slate', accentColor: '#FF9E2C', hullLength: 9.6, hasBroadsidePods: true, openAmount: 0.9, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Strike Alert', values: { colorway: 'obsidian_dreadnought', accentColor: '#00E5FF', hullLength: 8.6, hasBroadsidePods: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Escort Patrol', values: { colorway: 'arctic_dazzle', accentColor: '#38F2FF', hullLength: 8.0, hasBroadsidePods: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stealth_destroyer_frigate', 'naval_harbor_radar_tower', 'amphibious_assault_hovercraft', 'carrier_strike_jet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildElevatedTurret, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_slate', 'arctic_dazzle', 'obsidian_dreadnought'], 'aegis_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 7.4, 9.6, 8.4);
    const hasBroadsidePods = options.hasBroadsidePods !== undefined ? Boolean(options.hasBroadsidePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasBroadsidePods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aegis_slate: { hull: '#586675', keel: '#8C3236', deck: '#2D343E', armor: '#46525F', trim: '#D4A24C', glow: '#00E5FF', warhead: '#D9433B' },
        arctic_dazzle: { hull: '#D6E0EA', keel: '#2E4C66', deck: '#38434F', armor: '#96A6B8', trim: '#C89D54', glow: '#38F2FF', warhead: '#E06D32' },
        obsidian_dreadnought: { hull: '#2F3640', keel: '#522229', deck: '#1C2129', armor: '#3C4452', trim: '#D4A24C', glow: '#FF9E2C', warhead: '#E63946' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beam: 2.08 * S,
        halfBeam: 1.04 * S,
        keelY: 0.14 * S,
        waterlineY: 0.52 * S,
        deckY: 1.16 * S,
        vlsCenterZ: hullLength * 0.275 * S,
        turretZ: hullLength * 0.145 * S,
        bridgeZ: -hullLength * 0.025 * S,
        funnelZ: -hullLength * 0.195 * S,
        helideckZ: -hullLength * 0.375 * S,
        bridgeBaseY: 1.14 * S,
        cicTopY: 1.88 * S,
        wheelhouseTopY: 2.38 * S,
        mastTopY: 3.36 * S,
        rPropeller: 0.22 * S,
        rRadar: 0.52 * S,
        hasBroadsidePods
    });

    const matHull = makeMat('mat_cruiser_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matKeel = makeMat('mat_cruiser_keel', 'primary_surface', {
        color: pal.keel, roughness: 0.62, metalness: 0.10,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDeck = makeMat('mat_cruiser_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.84, metalness: 0.06,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_cruiser_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.36, metalness: 0.38, hdrMetalness: 0.66,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_cruiser_steel', 'metal_hardware', {
        color: '#8E9AA8', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_cruiser_dark_metal', 'metal_hardware', {
        color: '#2B313A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_cruiser_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWarhead = makeMat('mat_cruiser_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.42, metalness: 0.18
    });
    const matGlass = makeMat('mat_cruiser_glass', 'glass_clear', {
        color: '#7EC8E8', roughness: 0.09, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_cruiser_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_cruiser_nav_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.16, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.4 : 0.35,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_cruiser_nav_green', 'emissive_core', {
        color: '#2ECC71', roughness: 0.16, metalness: 0.05,
        emissive: '#2ECC71', emissiveIntensity: nightMode ? 1.4 : 0.35,
        dayEmissive: '#2ECC71', dayEmissiveIntensity: 0.35,
        nightEmissive: '#2ECC71', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const decalHullCode = makeCanvasDecal('decal_hull_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 150px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CG-09', w * 0.5, h * 0.46, w * 0.88);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.14, h * 0.78, w * 0.72, 16);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08 });

    const decalHelipad = makeCanvasDecal('decal_helipad_mark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C94C';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 210px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H', w * 0.5, h * 0.52, w * 0.55);
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_slate;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cruiser_hull) matByName.mat_cruiser_hull.color.set(p.hull);
        if (matByName.mat_cruiser_keel) matByName.mat_cruiser_keel.color.set(p.keel);
        if (matByName.mat_cruiser_deck) matByName.mat_cruiser_deck.color.set(p.deck);
        if (matByName.mat_cruiser_armor) matByName.mat_cruiser_armor.color.set(p.armor);
        if (matByName.mat_cruiser_brass) matByName.mat_cruiser_brass.color.set(p.trim);
        if (matByName.mat_cruiser_warhead) matByName.mat_cruiser_warhead.color.set(p.warhead);
        if (matByName.mat_cruiser_glow) {
            matByName.mat_cruiser_glow.color.set(gx);
            setDayEmissive(matByName.mat_cruiser_glow, gx, 0.32);
            setNightEmissive(matByName.mat_cruiser_glow, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-5, 5] }
    }));

    // Hoisted cross-section builders for watertight multi-station hull lofts
    const makeUpperSection = (wTop, wChine, yBot, yChine, yTop) => [
        [-wTop, yTop], [wTop, yTop],
        [wChine, yChine], [wChine * 0.90, yBot],
        [-wChine * 0.90, yBot], [-wChine, yChine]
    ];
    const makeKeelSection = (wTop, wBot, yBot, yTop) => [
        [-wTop, yTop], [wTop, yTop],
        [wTop * 0.86, (yBot + yTop) * 0.5], [wBot, yBot],
        [-wBot, yBot], [-wTop * 0.86, (yBot + yTop) * 0.5]
    ];

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.72],
        [0, 0, -L.halfL * 0.25],
        [0, 0, L.halfL * 0.25],
        [0, 0, L.halfL * 0.68],
        [0, 0, L.halfL]
    ];

    const upperStations = [
        { t: 0.0, profile: makeUpperSection(0.68 * S, 0.76 * S, L.waterlineY - 0.02 * S, 0.82 * S, L.deckY - 0.08 * S), scaleX: 1, scaleY: 1 },
        { t: 0.20, profile: makeUpperSection(0.86 * S, 0.96 * S, L.waterlineY - 0.02 * S, 0.84 * S, L.deckY - 0.04 * S), scaleX: 1, scaleY: 1 },
        { t: 0.46, profile: makeUpperSection(0.96 * S, L.halfBeam, L.waterlineY - 0.02 * S, 0.86 * S, L.deckY), scaleX: 1, scaleY: 1 },
        { t: 0.72, profile: makeUpperSection(0.82 * S, 0.92 * S, L.waterlineY - 0.02 * S, 0.86 * S, L.deckY + 0.04 * S), scaleX: 1, scaleY: 1 },
        { t: 0.90, profile: makeUpperSection(0.38 * S, 0.44 * S, L.waterlineY - 0.02 * S, 0.88 * S, L.deckY + 0.12 * S), scaleX: 1, scaleY: 1 },
        { t: 1.0, profile: makeUpperSection(0.05 * S, 0.06 * S, L.waterlineY + 0.06 * S, 0.92 * S, L.deckY + 0.18 * S), scaleX: 1, scaleY: 1 }
    ];
    const upperHullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPts, upperStations, {
        tubularSeg: 26, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    }));
    const upperHullMesh = markNamedPart(makeMesh('cruiser_upper_hull', upperHullGeo, matHull));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    const keelStations = [
        { t: 0.0, profile: makeKeelSection(0.62 * S, 0.24 * S, L.keelY + 0.18 * S, L.waterlineY + 0.03 * S), scaleX: 1, scaleY: 1 },
        { t: 0.18, profile: makeKeelSection(0.82 * S, 0.42 * S, L.keelY, L.waterlineY + 0.03 * S), scaleX: 1, scaleY: 1 },
        { t: 0.48, profile: makeKeelSection(0.92 * S, 0.56 * S, L.keelY, L.waterlineY + 0.03 * S), scaleX: 1, scaleY: 1 },
        { t: 0.74, profile: makeKeelSection(0.76 * S, 0.36 * S, L.keelY, L.waterlineY + 0.03 * S), scaleX: 1, scaleY: 1 },
        { t: 0.92, profile: makeKeelSection(0.32 * S, 0.12 * S, L.keelY + 0.04 * S, L.waterlineY + 0.03 * S), scaleX: 1, scaleY: 1 },
        { t: 1.0, profile: makeKeelSection(0.05 * S, 0.03 * S, L.keelY + 0.16 * S, L.waterlineY + 0.08 * S), scaleX: 1, scaleY: 1 }
    ];
    const keelGeo = makeLoftSurface(hullPts, keelStations, {
        tubularSeg: 22, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    chassisPivot.add(markNamedPart(makeMesh('cruiser_lower_keel', keelGeo, matKeel)));
    keelGeo.dispose();

    // Bulbous bow + waterline belt strakes
    const bulbGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0.08 * S], [0.22 * S, 0.28 * S], [0.18 * S, 0.52 * S], [0.09 * S, 0.68 * S], [0, 0.74 * S]
    ], 12);
    bulbGeo.rotateX(Math.PI * 0.5);
    const bulbBow = makeMesh('bulbous_bow', bulbGeo, matKeel);
    bulbBow.position.set(0, L.keelY + 0.22 * S, L.halfL - 0.38 * S);
    chassisPivot.add(bulbBow);
    bulbGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beltPts = [
            [sgn * 0.76 * S, 0.84 * S, -L.halfL + 0.12 * S],
            [sgn * 0.98 * S, 0.86 * S, -L.halfL * 0.45],
            [sgn * 1.04 * S, 0.88 * S, 0],
            [sgn * 0.92 * S, 0.89 * S, L.halfL * 0.48],
            [sgn * 0.45 * S, 0.91 * S, L.halfL * 0.84]
        ];
        const beltGeo = makeTaperedTube(beltPts, [0.045 * S, 0.055 * S, 0.055 * S, 0.05 * S, 0.032 * S], 16, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`hull_armor_strake_${tag}`, beltGeo, matArmor));
        beltGeo.dispose();

        const anchorPocket = makeMesh(`anchor_pocket_${tag}`, makeRecessedPanel(0.08 * S, 0.24 * S, 0.28 * S, 0.03 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkMetal);
        anchorPocket.position.set(sgn * 0.56 * S, L.deckY - 0.16 * S, L.halfL * 0.76);
        anchorPocket.rotation.y = sgn * 0.34;
        chassisPivot.add(anchorPocket);

        const anchorFluke = makeMesh(`bow_anchor_${tag}`, makeRoundedBox(0.05 * S, 0.18 * S, 0.16 * S, 0.014 * S, 2, 2.4), matBrass);
        anchorFluke.position.set(sgn * 0.58 * S, L.deckY - 0.18 * S, L.halfL * 0.76);
        anchorFluke.rotation.y = sgn * 0.34;
        chassisPivot.add(anchorFluke);
    }

    // Main armored deck plate + bow breakwater
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.82, 0.08 * S, L.length * 0.76, 0.02 * S, 2, 2.4));
    const mainDeck = markNamedPart(makeMesh('cruiser_main_deck', deckGeo, matDeck));
    mainDeck.position.set(0, L.deckY + 0.015 * S, -0.08 * S);
    chassisPivot.add(mainDeck);
    deckGeo.dispose();

    const breakwaterPts = [[-0.58 * S, 0], [0, 0.34 * S], [0.58 * S, 0], [0.46 * S, -0.10 * S], [0, 0.18 * S], [-0.46 * S, -0.10 * S]];
    const breakwaterGeo = makeBeveledExtrude(breakwaterPts, 0.16 * S, 0.016 * S, { axis: 'y' });
    const breakwater = makeMesh('bow_breakwater', breakwaterGeo, matArmor);
    breakwater.position.set(0, L.deckY + 0.06 * S, L.halfL * 0.66);
    chassisPivot.add(breakwater);
    breakwaterGeo.dispose();

    // Recessed VLS (Vertical Launch System) Missile Bay with twin openable armored hatches
    const vlsW = 1.04 * S;
    const vlsD = 1.18 * S;
    const vlsBox = markNamedPart(makeMesh('vls_bay_housing', makeRecessedPanel(vlsW, 0.22 * S, vlsD, 0.08 * S, 0.14 * S, 0.014 * S, { upAxis: '+y' }), matArmor));
    vlsBox.position.set(0, L.deckY + 0.10 * S, L.vlsCenterZ);
    chassisPivot.add(vlsBox);

    const missileTipGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0.01 * S], [0.068 * S, 0.14 * S], [0.045 * S, 0.22 * S], [0, 0.27 * S]
    ], 10);
    const missileRingGeo = new THREE.CylinderGeometry(0.082 * S, 0.088 * S, 0.03 * S, 10);
    const missileElevate = openAmount * 0.16 * S;
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 2; col++) {
            const mx = (col === 0 ? -0.20 : 0.20) * S;
            const mz = L.vlsCenterZ + (row - 1.5) * 0.23 * S;
            const ring = makeMesh(`vls_cell_ring_${row}_${col}`, missileRingGeo, matDarkMetal);
            ring.position.set(mx, L.deckY + 0.075 * S, mz);
            const tip = makeMesh(`vls_missile_${row}_${col}`, missileTipGeo, matWarhead);
            tip.position.set(mx, L.deckY + 0.02 * S + missileElevate, mz);
            chassisPivot.add(ring, tip);
        }
    }
    missileTipGeo.dispose();
    missileRingGeo.dispose();

    const hatchOpenRad = openAmount * 1.65;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hatchPivot = markNamedPart(mountPivotAtLocal(`vls_hatch_${side}_pivot`, chassisPivot, [sgn * (vlsW * 0.45), L.deckY + 0.21 * S, L.vlsCenterZ], {
            role: 'bay_hatch', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-105, 0] : [0, 105] }, defaultOpenRatio: openAmount
        }));
        const hatchOffset = makeOffsetGroup(hatchPivot, `vls_hatch_${side}_offset`, { rot: [0, 0, -sgn * hatchOpenRad] });
        const hatchSlab = makeMesh(`vls_hatch_${side}_slab`, bakeConvexEdgeHighlight(makeRoundedBox(vlsW * 0.44, 0.055 * S, vlsD * 0.88, 0.012 * S, 2, 2.5)), matHull);
        hatchSlab.position.set(-sgn * (vlsW * 0.22), 0.02 * S, 0);
        const hatchStripe = makeMesh(`vls_hatch_${side}_stripe`, makeRoundedBox(0.06 * S, 0.02 * S, vlsD * 0.74, 0.005 * S, 1, 2.5), matGlow, false);
        hatchStripe.position.set(-sgn * (vlsW * 0.22), 0.052 * S, 0);
        hatchOffset.add(hatchSlab, hatchStripe);
    }

    // Forward Heavy Twin-Barrel Railgun Turret via buildElevatedTurret
    const barbetteGeo = makeLatheProfile([
        [0, 0], [0.58 * S, 0], [0.54 * S, 0.22 * S], [0.46 * S, 0.26 * S], [0, 0.26 * S]
    ], 16);
    const barbette = makeMesh('turret_barbette', barbetteGeo, matArmor);
    barbette.position.set(0, L.deckY + 0.02 * S, L.turretZ);
    chassisPivot.add(barbette);
    barbetteGeo.dispose();

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S, baseY: L.deckY + 0.26 * S, turretZ: L.turretZ,
        frontDeckY: L.deckY + 0.22 * S, pivotName: 'turret_pivot',
        trunnionHeight: 0.24 * S, cradleHalfW: 0.30 * S, recoilStroke: 0.22 * S
    }, { frame: matDarkMetal, trim: matSteel, armor: matHull });

    const turretHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.40 * S, 0.96 * S, 0.04 * S, { segments: 2, smoothness: 2.3, taper: 0.80 }));
    const turretHouse = markNamedPart(makeMesh('turret_casemate', turretHouseGeo, matHull));
    turretHouse.position.set(0, 0.24 * S, -0.06 * S);
    turret.turretYaw.add(turretHouse);
    turretHouseGeo.dispose();

    const opticPod = makeMesh('turret_optic_pod', makeRoundedBox(0.24 * S, 0.14 * S, 0.22 * S, 0.02 * S, 2, 2.4), matArmor);
    opticPod.position.set(0.26 * S, 0.48 * S, -0.14 * S);
    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.14 * S, 0.06 * S, 0.04 * S, 0.008 * S, 1, 2.5), matGlow, false);
    opticLens.position.set(0.26 * S, 0.48 * S, -0.02 * S);
    turret.turretYaw.add(opticPod, opticLens);

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.42 * S], [0.056 * S, 0.46 * S],
        [0.048 * S, 1.24 * S], [0.062 * S, 1.28 * S], [0.062 * S, 1.38 * S], [0, 1.38 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barrel = markNamedPart(makeMesh(`main_gun_barrel_${tag}`, barrelGeo, matSteel));
        barrel.position.set(sgn * 0.14 * S, 0.02 * S, 0.14 * S);
        const railGlow = makeMesh(`railgun_coil_${tag}`, makeRoundedBox(0.024 * S, 0.032 * S, 0.72 * S, 0.006 * S, 1, 2.4), matGlow, false);
        railGlow.position.set(sgn * 0.14 * S, 0.08 * S, 0.84 * S);
        turret.recoilPivot.add(barrel, railGlow);
    }
    barrelGeo.dispose();

    // Superstructure Tier 1: Stepped Aegis CIC Citadel
    const cicGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.76 * S, 1.96 * S, 0.05 * S, { segments: 2, smoothness: 2.3, taper: 0.88 }));
    const cicBlock = markNamedPart(makeMesh('cic_citadel', cicGeo, matHull));
    cicBlock.position.set(0, L.bridgeBaseY + 0.38 * S, L.bridgeZ);
    chassisPivot.add(cicBlock);
    cicGeo.dispose();

    // Octagonal Aegis Phased-Array Radar Panels on CIC sides and bow face
    const aegisFwd = makeMesh('aegis_array_fwd', makeRecessedPanel(0.56 * S, 0.36 * S, 0.08 * S, 0.04 * S, 0.03 * S, 0.008 * S, { upAxis: '+z' }), matArmor);
    aegisFwd.position.set(0, L.bridgeBaseY + 0.44 * S, L.bridgeZ + 0.94 * S);
    aegisFwd.rotation.x = -0.10;
    const aegisFwdGlow = makeMesh('aegis_array_fwd_trim', makeRoundedBox(0.42 * S, 0.035 * S, 0.02 * S, 0.006 * S, 1, 2.5), matGlow, false);
    aegisFwdGlow.position.set(0, L.bridgeBaseY + 0.28 * S, L.bridgeZ + 0.99 * S);
    chassisPivot.add(aegisFwd, aegisFwdGlow);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const aegisSide = makeMesh(`aegis_array_${tag}`, makeRecessedPanel(0.08 * S, 0.38 * S, 0.56 * S, 0.04 * S, 0.03 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matArmor);
        aegisSide.position.set(sgn * 0.70 * S, L.bridgeBaseY + 0.44 * S, L.bridgeZ + 0.28 * S);
        chassisPivot.add(aegisSide);
    }

    // Superstructure Tier 2: Open-Pillar 3-Sided Glazed Wheelhouse (aoOccluder = false on glass)
    const whFloorY = L.cicTopY;
    const whHalfW = 0.56 * S;
    const whFrontZ = L.bridgeZ + 0.66 * S;
    const whRearZ = L.bridgeZ - 0.52 * S;

    const whRoof = markNamedPart(makeMesh('bridge_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(1.32 * S, 0.12 * S, 1.38 * S, 0.024 * S, 2, 2.4)), matHull));
    whRoof.position.set(0, L.wheelhouseTopY + 0.04 * S, (whFrontZ + whRearZ) * 0.5);
    chassisPivot.add(whRoof);

    const whRearWall = makeMesh('bridge_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.52 * S, 0.18 * S, 0.02 * S, 2, 2.4)), matHull);
    whRearWall.position.set(0, whFloorY + 0.26 * S, whRearZ);
    chassisPivot.add(whRearWall);

    // Open-pillar mullions + interior helm console & tactical table
    for (const [px, pz, tag] of [
        [-whHalfW, whFrontZ, 'fl'], [whHalfW, whFrontZ, 'fr'],
        [-whHalfW, whRearZ + 0.14 * S, 'rl'], [whHalfW, whRearZ + 0.14 * S, 'rr'],
        [-0.22 * S, whFrontZ + 0.03 * S, 'ml'], [0.22 * S, whFrontZ + 0.03 * S, 'mr']
    ]) {
        makeStrutBetween(`bridge_pillar_${tag}`, [px, whFloorY - 0.02 * S, pz], [px * 0.94, L.wheelhouseTopY + 0.02 * S, pz - 0.06 * S], 0.034 * S, matArmor, { parent: chassisPivot });
    }

    const glassFwd = makeMesh('bridge_window_fwd', makeRoundedBox(1.06 * S, 0.42 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlass, false);
    glassFwd.userData.aoOccluder = false;
    glassFwd.position.set(0, whFloorY + 0.27 * S, whFrontZ - 0.02 * S);
    glassFwd.rotation.x = -0.12;
    chassisPivot.add(glassFwd);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const glassSide = makeMesh(`bridge_window_${tag}`, makeRoundedBox(0.03 * S, 0.42 * S, 0.96 * S, 0.008 * S, 1, 2.5), matGlass, false);
        glassSide.userData.aoOccluder = false;
        glassSide.position.set(sgn * (whHalfW - 0.02 * S), whFloorY + 0.27 * S, (whFrontZ + whRearZ) * 0.5);
        chassisPivot.add(glassSide);

        // Cantilevered bridge wings + port/starboard navigation lights
        const wingDeck = makeMesh(`bridge_wing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.10 * S, 0.56 * S, 0.016 * S, 2, 2.4)), matArmor);
        wingDeck.position.set(sgn * 0.86 * S, whFloorY + 0.04 * S, whFrontZ - 0.22 * S);
        const navLight = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.12 * S, 0.014 * S, 1, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * 1.08 * S, whFloorY + 0.10 * S, whFrontZ - 0.16 * S);
        chassisPivot.add(wingDeck, navLight);
    }

    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(0.74 * S, 0.24 * S, 0.26 * S, 0.018 * S, 2, 2.4), matDarkMetal);
    helmConsole.position.set(0, whFloorY + 0.12 * S, whFrontZ - 0.24 * S);
    const helmScreen = makeMesh('bridge_helm_screen', makeRoundedBox(0.54 * S, 0.09 * S, 0.03 * S, 0.006 * S, 1, 2.5), matGlow, false);
    helmScreen.position.set(0, whFloorY + 0.23 * S, whFrontZ - 0.18 * S);
    helmScreen.rotation.x = -0.35;
    chassisPivot.add(helmConsole, helmScreen);

    // Superstructure Tier 3: Integrated Stealth Mast & Rotating Radar Array
    const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.96 * S, 0.72 * S, 0.035 * S, { segments: 2, smoothness: 2.2, taper: 0.52 }));
    const mastTower = markNamedPart(makeMesh('stealth_mast_tower', mastGeo, matHull));
    mastTower.position.set(0, L.wheelhouseTopY + 0.50 * S, L.bridgeZ - 0.08 * S);
    chassisPivot.add(mastTower);
    mastGeo.dispose();

    makeStrutBetween('mast_yardarm', [-0.62 * S, L.wheelhouseTopY + 0.68 * S, L.bridgeZ - 0.08 * S], [0.62 * S, L.wheelhouseTopY + 0.68 * S, L.bridgeZ - 0.08 * S], 0.024 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('mast_comms_whip', [0.36 * S, L.wheelhouseTopY + 0.68 * S, L.bridgeZ - 0.08 * S], [0.46 * S, L.mastTopY + 0.42 * S, L.bridgeZ - 0.24 * S], [0.018 * S, 0.007 * S], matSteel, { parent: chassisPivot });

    const satDomeGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.18 * S, 0.10 * S], [0.14 * S, 0.22 * S], [0, 0.28 * S]], 12);
    const satDome = makeMesh('satcom_radome', satDomeGeo, matSteel);
    satDome.position.set(-0.34 * S, L.wheelhouseTopY + 0.08 * S, L.bridgeZ + 0.32 * S);
    chassisPivot.add(satDome);
    satDomeGeo.dispose();

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.mastTopY + 0.04 * S, L.bridgeZ - 0.08 * S], {
        role: 'radar_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));
    const radarPedestal = makeMesh('radar_pedestal', makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.02 * S, 2, 2.4), matDarkMetal);
    radarPedestal.position.set(0, 0.05 * S, 0);
    const radarBar = makeMesh('radar_array_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rRadar * 2.0, 0.14 * S, 0.12 * S, 0.02 * S, 2, 2.4)), matArmor);
    radarBar.position.set(0, 0.16 * S, 0);
    const radarEmitter = makeMesh('radar_emitter_strip', makeRoundedBox(L.rRadar * 1.75, 0.04 * S, 0.03 * S, 0.006 * S, 1, 2.5), matGlow, false);
    radarEmitter.position.set(0, 0.16 * S, 0.065 * S);
    radarPivot.add(radarPedestal, radarBar, radarEmitter);

    // Mid-Aft Swept Exhaust Funnel + Aft Hangar Deckhouse
    const funnelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.92 * S, 1.08 * S, 0.04 * S, { segments: 2, smoothness: 2.3, taper: 0.78 }));
    const funnel = markNamedPart(makeMesh('exhaust_funnel', funnelGeo, matHull));
    funnel.position.set(0, L.deckY + 0.44 * S, L.funnelZ);
    chassisPivot.add(funnel);
    funnelGeo.dispose();

    const funnelCap = makeMesh('funnel_exhaust_cap', makeRecessedPanel(0.72 * S, 0.14 * S, 0.78 * S, 0.08 * S, 0.08 * S, 0.012 * S, { upAxis: '+y' }), matDarkMetal);
    funnelCap.position.set(0, L.deckY + 0.92 * S, L.funnelZ);
    chassisPivot.add(funnelCap);

    // Hero Asymmetry: Starboard Rescue Boat Crane + RIB Craft; Port CIWS Autocannon Dome
    const craneBase = makeMesh('davit_crane_base', makeRoundedBox(0.22 * S, 0.28 * S, 0.22 * S, 0.02 * S, 2, 2.4), matBrass);
    craneBase.position.set(-0.68 * S, L.deckY + 0.16 * S, L.funnelZ + 0.12 * S);
    chassisPivot.add(craneBase);
    makeStrutBetween('davit_crane_boom', [-0.68 * S, L.deckY + 0.28 * S, L.funnelZ + 0.12 * S], [-0.88 * S, L.deckY + 0.78 * S, L.funnelZ - 0.16 * S], 0.036 * S, matBrass, { parent: chassisPivot });
    const rescueRib = makeMesh('starboard_rescue_rib', makeRoundedBox(0.28 * S, 0.16 * S, 0.64 * S, 0.05 * S, 2, 2.5), matWarhead);
    rescueRib.position.set(-0.68 * S, L.deckY + 0.14 * S, L.funnelZ - 0.34 * S);
    chassisPivot.add(rescueRib);

    const ciwsBase = makeMesh('port_ciws_base', makeRoundedBox(0.32 * S, 0.20 * S, 0.32 * S, 0.025 * S, 2, 2.4), matArmor);
    ciwsBase.position.set(0.64 * S, L.deckY + 0.14 * S, L.funnelZ - 0.18 * S);
    const ciwsDomeGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.12 * S, 0.22 * S], [0.09 * S, 0.30 * S], [0, 0.33 * S]], 10);
    const ciwsDome = makeMesh('port_ciws_dome', ciwsDomeGeo, matSteel);
    ciwsDome.position.set(0.64 * S, L.deckY + 0.24 * S, L.funnelZ - 0.18 * S);
    chassisPivot.add(ciwsBase, ciwsDome);
    ciwsDomeGeo.dispose();

    // Optional Broadside Quad Anti-Ship Missile Pods (Structure Knob)
    if (L.hasBroadsidePods) {
        const tubeGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.76 * S], [0.058 * S, 0.80 * S], [0, 0.80 * S]], 10);
        tubeGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podGroup = makeGroup(`broadside_pod_${tag}`);
            podGroup.position.set(sgn * 0.86 * S, L.deckY + 0.32 * S, L.bridgeZ - 0.68 * S);
            podGroup.rotation.set(-0.42, sgn * 0.26, 0);
            const cradle = makeMesh(`pod_cradle_${tag}`, makeRoundedBox(0.36 * S, 0.28 * S, 0.56 * S, 0.02 * S, 2, 2.4), matArmor);
            podGroup.add(cradle);
            for (const [ox, oy, idx] of [[-0.085, 0.075, 1], [0.085, 0.075, 2], [-0.085, -0.075, 3], [0.085, -0.075, 4]]) {
                const tube = makeMesh(`anti_ship_tube_${tag}_${idx}`, tubeGeo, matSteel);
                tube.position.set(ox * S, oy * S, -0.36 * S);
                podGroup.add(tube);
            }
            chassisPivot.add(podGroup);
        }
        tubeGeo.dispose();
    }

    // Aft Hangar Bulkhead & Flight Deck
    const hangarBay = makeMesh('aft_hangar_door', makeRecessedPanel(0.84 * S, 0.58 * S, 0.12 * S, 0.06 * S, 0.07 * S, 0.012 * S, { upAxis: '-z' }), matDarkMetal);
    hangarBay.position.set(0, L.deckY + 0.30 * S, L.funnelZ - 0.54 * S);
    chassisPivot.add(hangarBay);

    const heliDeckPad = markNamedPart(makeMesh('aft_helideck_pad', makeRoundedBox(1.42 * S, 0.06 * S, 1.56 * S, 0.014 * S, 2, 2.5), matDeck));
    heliDeckPad.position.set(0, L.deckY + 0.03 * S, L.helideckZ);
    chassisPivot.add(heliDeckPad);

    mountSurfaceDecal('helipad_decal', heliDeckPad, decalHelipad, [1.26 * S, 1.26 * S], { face: '+y', surfaceOffset: 0.005, conformToSurface: 'auto' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const deckLight = makeMesh(`helideck_light_${tag}`, makeRoundedBox(0.08 * S, 0.05 * S, 0.12 * S, 0.01 * S, 1, 2.4), matGlow, false);
        deckLight.position.set(sgn * 0.66 * S, L.deckY + 0.08 * S, L.helideckZ - 0.64 * S);
        chassisPivot.add(deckLight);

        // Bow hull number decals mounted on hull flanks
        const bowBoard = makeMesh(`hull_number_plate_${tag}`, makeRoundedBox(0.025 * S, 0.28 * S, 0.64 * S, 0.005 * S, 1, 2.5), matHull);
        bowBoard.position.set(sgn * 0.72 * S, L.deckY - 0.18 * S, L.halfL * 0.54);
        bowBoard.rotation.y = sgn * 0.22;
        chassisPivot.add(bowBoard);
        mountSurfaceDecal(`hull_code_decal_${tag}`, bowBoard, decalHullCode, [0.58 * S, 0.24 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 });
    }

    // Underwater Stern Propulsion: Twin Bronze Propellers + Shafts + Articulated Rudder
    const hubGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.02 * S], [0.055 * S, 0.14 * S], [0, 0.18 * S]], 10);
    hubGeo.rotateX(-Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.055 * S, L.rPropeller * 0.92, 0.022 * S, 0.008 * S, 2, 2.4);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const propPos = [sgn * 0.42 * S, L.keelY + 0.12 * S, -L.halfL + 0.56 * S];
        makeStrutBetween(`prop_shaft_${side}`, [sgn * 0.34 * S, L.keelY + 0.26 * S, -L.halfL + 1.32 * S], propPos, 0.032 * S, matSteel, { parent: chassisPivot });
        makeStrutBetween(`prop_strut_${side}`, [sgn * 0.48 * S, L.waterlineY - 0.06 * S, -L.halfL + 0.66 * S], [sgn * 0.42 * S, L.keelY + 0.16 * S, -L.halfL + 0.66 * S], 0.024 * S, matArmor, { parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${side}_pivot`, chassisPivot, propPos, {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 120, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${side}`, hubGeo, matBrass));
        for (let b = 0; b < 4; b++) {
            const bladeHolder = makeGroup(`prop_blade_holder_${side}_${b}`);
            bladeHolder.rotation.z = b * Math.PI * 0.5;
            const blade = makeMesh(`prop_blade_${side}_${b}`, bladeGeo, matBrass);
            blade.position.set(0, L.rPropeller * 0.52, -0.05 * S);
            blade.rotation.y = 0.42;
            bladeHolder.add(blade);
            propPivot.add(bladeHolder);
        }
    }
    hubGeo.dispose();
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.keelY + 0.24 * S, -L.halfL + 0.26 * S], {
        role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.36 * S, 0.34 * S, 0.014 * S, 2, 2.4)), matKeel);
    rudderBlade.position.set(0, -0.04 * S, -0.10 * S);
    rudderPivot.add(rudderBlade);

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, whFloorY + 0.10 * S, whFrontZ - 0.46 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 1.54 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('top_stack', chassisPivot, [0, L.deckY + 0.07 * S, L.helideckZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('thruster_fx_1', chassisPivot, [0.42 * S, L.keelY + 0.12 * S, -L.halfL + 0.34 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.42 * S, L.keelY + 0.12 * S, -L.halfL + 0.34 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([upperHullMesh, mainDeck], { name: 'col_cruiser_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([cicBlock, whRoof, mastTower, funnel], { name: 'col_cruiser_superstructure', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretHouse, { name: 'col_cruiser_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.beam.toFixed(4)),
            propellerRadius: Number(L.rPropeller.toFixed(4))
        }
    });
}