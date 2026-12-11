// Asset: rts_destroyer_ship | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized RTS naval destroyer with stepped two-tone chined hull, fore dual-barrel main turret, VLS missile bank, glazed 3-sided bridge wheelhouse, spinning radar mast, aft CIWS turret, and optional flight deck helipad.
// Rig: chassis_pivot -> turret_pivot/aft_turret_pivot (yaw/pitch/recoil) + radar_pivot (spin) + rudder_pivot + propeller_l/r_pivot.

export const meta = {
    id: 'rts_destroyer_ship',
    name: 'RTS Destroyer Ship',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['naval_warship', 'rotating_turret', 'spinning_radar'],
    sceneTags: ['rts', 'naval', 'destroyer', 'warship', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_slate', options: ['naval_slate', 'arctic_fleet', 'crimson_armada'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.2, max: 9.8, step: 0.4 },
        hasMissileVls: { type: 'boolean', group: 'structure', default: true },
        hasHelipad: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Slate Fleet', values: { colorway: 'naval_slate', accentColor: '', hullLength: 8.4, hasMissileVls: true, hasHelipad: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Escort Frigate', values: { colorway: 'arctic_fleet', accentColor: '', hullLength: 7.2, hasMissileVls: false, hasHelipad: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Cruiser Class', values: { colorway: 'crimson_armada', accentColor: '#FF9E2C', hullLength: 9.8, hasMissileVls: true, hasHelipad: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Patrol', values: { colorway: 'naval_slate', accentColor: '#00E5FF', hullLength: 8.4, hasMissileVls: true, hasHelipad: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Helo Carrier', values: { colorway: 'arctic_fleet', accentColor: '#00E5FF', hullLength: 8.8, hasMissileVls: false, hasHelipad: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_coastal_radar_station', 'rts_naval_supply_barge', 'rts_amphibious_assault_craft', 'rts_harbor_defense_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, makeTaperedTube,
        buildElevatedTurret, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_slate', 'arctic_fleet', 'crimson_armada'], 'naval_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 7.2, 9.8, 8.4);
    const hasMissileVls = options.hasMissileVls !== undefined ? Boolean(options.hasMissileVls) : true;
    const hasHelipad = options.hasHelipad !== undefined ? Boolean(options.hasHelipad) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasMissileVls, hasHelipad, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_slate: {
            hull: '#6B7785', hullLower: '#9E3434', deck: '#464E59',
            superstructure: '#83909E', trim: '#2E343D', faction: '#2F6FD6',
            brass: '#D4A24C', glow: '#00E5FF', code: 'DDG-47'
        },
        arctic_fleet: {
            hull: '#B8C7D6', hullLower: '#355A7D', deck: '#566473',
            superstructure: '#DCE6F0', trim: '#2A333E', faction: '#1E88E5',
            brass: '#C9A85C', glow: '#00E5FF', code: 'ARC-12'
        },
        crimson_armada: {
            hull: '#50565E', hullLower: '#8C232C', deck: '#383C44',
            superstructure: '#666D77', trim: '#23262C', faction: '#C93B4B',
            brass: '#D4A24C', glow: '#FF9E2C', code: 'RED-09'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hullL = hullLength * S;
    const halfL = hullL * 0.5;
    const hullW = 2.08 * S;
    const halfW = hullW * 0.5;

    const L = strictLayout({
        S,
        hullLength: hullL,
        halfL,
        hullWidth: hullW,
        halfW,
        keelY: 0.08 * S,
        waterlineY: 0.44 * S,
        deckY: 1.02 * S,
        bowDeckY: 1.22 * S,
        foreDeckY: 1.08 * S,
        foreTurretZ: halfL * 0.52,
        vlsZ: halfL * 0.26,
        bridgeZ: -halfL * 0.04,
        bridgeW: 1.26 * S,
        bridgeL: 1.72 * S,
        bridgeBaseY: 1.02 * S,
        bridgeMidY: 1.66 * S,
        wheelhouseY: 2.18 * S,
        wheelhouseH: 0.54 * S,
        mastZ: -halfL * 0.14,
        mastTopY: 3.68 * S,
        funnelZ: -halfL * 0.28,
        hangarZ: -halfL * 0.44,
        hangarTopY: 1.68 * S,
        aftTurretZ: -halfL * 0.45,
        helipadZ: -halfL * 0.74,
        rProp: 0.19 * S,
        rBarrel: 0.044 * S,
        rMast: 0.075 * S,
        rRadar: 0.46 * S,
        hasMissileVls,
        hasHelipad
    });

    const makeLowerSection = (wTop, wKeel, yKeel, yTop) => [
        [0, yKeel],
        [wKeel, yKeel + 0.04 * S],
        [wTop, yTop],
        [-wTop, yTop],
        [-wKeel, yKeel + 0.04 * S]
    ];
    const makeUpperSection = (wBot, wTop, yBot, yTop) => [
        [0, yBot],
        [wBot, yBot + 0.02 * S],
        [wTop, yTop],
        [wTop * 0.92, yTop + 0.035 * S],
        [-wTop * 0.92, yTop + 0.035 * S],
        [-wTop, yTop],
        [-wBot, yBot + 0.02 * S]
    ];

    const sLowerStern = makeLowerSection(L.halfW * 0.58, 0.22 * S, L.keelY + 0.14 * S, L.waterlineY + 0.03 * S);
    const sLowerAft = makeLowerSection(L.halfW * 0.78, 0.28 * S, L.keelY + 0.04 * S, L.waterlineY + 0.03 * S);
    const sLowerMid = makeLowerSection(L.halfW * 0.88, 0.30 * S, L.keelY, L.waterlineY + 0.03 * S);
    const sLowerFore = makeLowerSection(L.halfW * 0.56, 0.14 * S, L.keelY + 0.02 * S, L.waterlineY + 0.03 * S);
    const sLowerBow = makeLowerSection(0.08 * S, 0.03 * S, L.keelY + 0.10 * S, L.waterlineY + 0.03 * S);

    const sUpperStern = makeUpperSection(L.halfW * 0.60, L.halfW * 0.74, L.waterlineY, L.deckY - 0.04 * S);
    const sUpperAft = makeUpperSection(L.halfW * 0.80, L.halfW * 0.92, L.waterlineY, L.deckY);
    const sUpperMid = makeUpperSection(L.halfW * 0.90, L.halfW, L.waterlineY, L.deckY + 0.02 * S);
    const sUpperFore = makeUpperSection(L.halfW * 0.58, L.halfW * 0.76, L.waterlineY, L.deckY + 0.10 * S);
    const sUpperBow = makeUpperSection(0.09 * S, 0.11 * S, L.waterlineY, L.bowDeckY);

    const matHull = makeMat('mat_ship_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matHullLower = makeMat('mat_ship_hull_lower', 'secondary_trim', {
        color: pal.hullLower, roughness: 0.56, metalness: 0.12, weathering: 'subtle'
    });
    const matDeck = makeMat('mat_ship_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matSuper = makeMat('mat_ship_superstructure', 'primary_surface', {
        color: pal.superstructure, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.44,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_ship_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.14, microKind: 'metal'
    });
    const matFaction = makeMat('mat_ship_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.48, metalness: 0.10
    });
    const matMetal = makeMat('mat_ship_metal', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_ship_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_ship_nav_port', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.16, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_ship_nav_stbd', 'emissive_core', {
        color: '#2EE676', roughness: 0.16, metalness: 0.05,
        emissive: '#2EE676', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#2EE676', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE676', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHullCode = makeCanvasDecal('decal_hull_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.faction;
        ctx.fillRect(18, 28, w - 36, 26);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 132px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.60, w - 48);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.06 });

    const decalHelipad = makeCanvasDecal('decal_helipad_h', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#FFBE2E';
        ctx.lineWidth = 28;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.setLineDash([28, 18]);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 240px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H', cx, cy + 8, w * 0.55);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.82, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_slate;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_hull_lower) matByName.mat_ship_hull_lower.color.set(p.hullLower);
        if (matByName.mat_ship_deck) matByName.mat_ship_deck.color.set(p.deck);
        if (matByName.mat_ship_superstructure) matByName.mat_ship_superstructure.color.set(p.superstructure);
        if (matByName.mat_ship_trim) matByName.mat_ship_trim.color.set(p.trim);
        if (matByName.mat_ship_faction) matByName.mat_ship_faction.color.set(p.faction);
        if (matByName.mat_ship_brass) matByName.mat_ship_brass.color.set(p.brass);
        if (matByName.mat_ship_beacon) {
            matByName.mat_ship_beacon.color.set(gx);
            setDayEmissive(matByName.mat_ship_beacon, gx, 0.28);
            setNightEmissive(matByName.mat_ship_beacon, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-7, 7] }
    }));

    const lowerHullPath = [
        [0, 0, -L.halfL * 0.96],
        [0, 0, -L.halfL * 0.55],
        [0, 0, 0],
        [0, 0, L.halfL * 0.58],
        [0, 0, L.halfL * 0.94]
    ];
    const lowerHullGeo = makeLoftSurface(lowerHullPath, [
        { t: 0.0, profile: sLowerStern, scaleX: 1, scaleY: 1 },
        { t: 0.22, profile: sLowerAft, scaleX: 1, scaleY: 1 },
        { t: 0.52, profile: sLowerMid, scaleX: 1, scaleY: 1 },
        { t: 0.80, profile: sLowerFore, scaleX: 1, scaleY: 1 },
        { t: 1.0, profile: sLowerBow, scaleX: 1, scaleY: 1 }
    ], { tubularSeg: 18, radialSeg: 5, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false });
    const lowerHullMesh = markNamedPart(makeMesh('hull_lower_red', lowerHullGeo, matHullLower));
    chassisPivot.add(lowerHullMesh);
    lowerHullGeo.dispose();

    const upperHullPath = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.55],
        [0, 0, 0],
        [0, 0, L.halfL * 0.58],
        [0, 0, L.halfL]
    ];
    const upperHullGeo = makeLoftSurface(upperHullPath, [
        { t: 0.0, profile: sUpperStern, scaleX: 1, scaleY: 1 },
        { t: 0.22, profile: sUpperAft, scaleX: 1, scaleY: 1 },
        { t: 0.52, profile: sUpperMid, scaleX: 1, scaleY: 1 },
        { t: 0.80, profile: sUpperFore, scaleX: 1, scaleY: 1 },
        { t: 1.0, profile: sUpperBow, scaleX: 1, scaleY: 1 }
    ], { tubularSeg: 20, radialSeg: 7, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false });
    const upperHullMesh = markNamedPart(makeMesh('hull_upper_steel', bakeConvexEdgeHighlight(upperHullGeo), matHull));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    const keelSkeg = makeMesh('keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, L.hullLength * 0.62, 0.03 * S, 2, 2.4)), matTrim);
    keelSkeg.position.set(0, L.keelY + 0.01 * S, -0.10 * S);
    chassisPivot.add(keelSkeg);

    const mainDeckPad = makeMesh('main_deck_nonskid', bakeConvexEdgeHighlight(makeRoundedBox(L.hullWidth * 0.78, 0.06 * S, L.hullLength * 0.66, 0.02 * S, 2, 2.6)), matDeck);
    mainDeckPad.position.set(0, L.deckY + 0.035 * S, -L.halfL * 0.12);
    chassisPivot.add(mainDeckPad);

    const foreDeckPad = makeMesh('fore_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hullWidth * 0.54, 0.07 * S, L.hullLength * 0.24, 0.02 * S, 2, 2.6, 0.74)), matDeck);
    foreDeckPad.position.set(0, L.foreDeckY - 0.01 * S, L.halfL * 0.44);
    chassisPivot.add(foreDeckPad);

    const breakwaterPts = [
        [-0.54 * S, 0],
        [0, 0.34 * S],
        [0.54 * S, 0],
        [0.44 * S, -0.08 * S],
        [0, 0.22 * S],
        [-0.44 * S, -0.08 * S]
    ];
    const breakwaterGeo = makeBeveledExtrude(breakwaterPts, 0.18 * S, 0.016 * S, { axis: 'y', bevelSegments: 2 });
    const breakwater = makeMesh('bow_breakwater', bakeConvexEdgeHighlight(breakwaterGeo), matHull);
    breakwater.position.set(0, L.foreDeckY + 0.08 * S, L.halfL * 0.72);
    chassisPivot.add(breakwater);
    breakwaterGeo.dispose();

    const capstanGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.04 * S], [0.075 * S, 0.08 * S],
        [0.085 * S, 0.17 * S], [0.105 * S, 0.20 * S], [0, 0.20 * S]
    ], 10);
    const bowCapstan = makeMesh('bow_capstan', capstanGeo, matMetal);
    bowCapstan.position.set(0, L.foreDeckY + 0.02 * S, L.halfL * 0.78);
    chassisPivot.add(bowCapstan);
    capstanGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const anchorFluke = makeMesh(`bow_anchor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.26 * S, 0.22 * S, 0.02 * S, 2, 2.4)), matTrim);
        anchorFluke.position.set(sgn * (L.halfW * 0.44), L.waterlineY + 0.38 * S, L.halfL * 0.74);
        anchorFluke.rotation.y = sgn * 0.36;
        chassisPivot.add(anchorFluke);

        const rubRail = makeMesh(`hull_rub_rail_${tag}`, makeRoundedBox(0.06 * S, 0.07 * S, L.hullLength * 0.60, 0.015 * S, 1, 2.6), matTrim);
        rubRail.position.set(sgn * (L.halfW * 0.92), L.waterlineY + 0.10 * S, -L.halfL * 0.08);
        chassisPivot.add(rubRail);

        const bollard = makeMesh(`fore_bollard_${tag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.16 * S, 0.018 * S, 1, 2.4), matTrim);
        bollard.position.set(sgn * 0.36 * S, L.foreDeckY + 0.05 * S, L.halfL * 0.68);
        chassisPivot.add(bollard);
    }

    const barbetteGeo = makeLatheProfile([
        [0, 0], [0.44 * S, 0], [0.42 * S, 0.14 * S], [0.38 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const foreBarbette = makeMesh('fore_turret_barbette', barbetteGeo, matSuper);
    foreBarbette.position.set(0, L.foreDeckY - 0.02 * S, L.foreTurretZ);
    chassisPivot.add(foreBarbette);
    barbetteGeo.dispose();

    const foreTurret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.foreDeckY + 0.15 * S,
        turretZ: L.foreTurretZ,
        frontDeckY: L.foreDeckY + 0.10 * S,
        pivotName: 'turret_pivot',
        barrelOffsetZ: 0.10 * S,
        trunnionHeight: 0.24 * S,
        cradleHalfW: 0.26 * S,
        recoilStroke: 0.20 * S
    }, { frame: matTrim, trim: matMetal, armor: matSuper });

    const turretHouse = markNamedPart(makeMesh(
        'fore_turret_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.34 * S, 0.82 * S, 0.06 * S, 2, 2.3, 0.82)),
        matSuper
    ));
    turretHouse.position.set(0, 0.19 * S, -0.06 * S);
    foreTurret.turretYaw.add(turretHouse);

    const turretStripe = makeMesh('fore_turret_faction_stripe', makeRoundedBox(0.56 * S, 0.04 * S, 0.22 * S, 0.01 * S, 1, 2.6), matFaction);
    turretStripe.position.set(0, 0.37 * S, -0.18 * S);
    foreTurret.turretYaw.add(turretStripe);

    const turretOptic = makeMesh('fore_turret_optic', makeRoundedBox(0.14 * S, 0.10 * S, 0.16 * S, 0.02 * S, 1, 2.4), matTrim);
    turretOptic.position.set(0.20 * S, 0.40 * S, 0.08 * S);
    foreTurret.turretYaw.add(turretOptic);

    const mainBarrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.45, 0], [L.rBarrel * 1.35, 0.34 * S],
        [L.rBarrel * 1.05, 0.38 * S], [L.rBarrel * 0.92, 1.08 * S],
        [L.rBarrel * 1.24, 1.12 * S], [L.rBarrel * 1.24, 1.24 * S],
        [L.rBarrel * 0.65, 1.24 * S], [0, 1.22 * S]
    ], 12);
    mainBarrelGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barrel = markNamedPart(makeMesh(`main_gun_barrel_${tag}`, mainBarrelGeo, matMetal));
        barrel.position.set(sgn * 0.12 * S, 0, 0.12 * S);
        foreTurret.recoilPivot.add(barrel);
    }
    mainBarrelGeo.dispose();

    const mantlet = makeMesh('fore_turret_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.20 * S, 0.24 * S, 0.03 * S, 2, 2.4)), matTrim);
    mantlet.position.set(0, 0, 0.10 * S);
    foreTurret.barrelPitch.add(mantlet);

    if (L.hasMissileVls) {
        const vlsBase = markNamedPart(makeMesh(
            'vls_launcher_bay',
            makeRecessedPanel(0.96 * S, 0.16 * S, 0.86 * S, 0.06 * S, 0.04 * S, 0.015 * S, { upAxis: '+y' }),
            matTrim
        ));
        vlsBase.position.set(0, L.deckY + 0.12 * S, L.vlsZ);
        chassisPivot.add(vlsBase);

        for (let ix = -1; ix <= 1; ix += 2) {
            for (let iz = 0; iz < 3; iz++) {
                const cell = makeMesh(
                    `vls_hatch_${ix > 0 ? 'l' : 'r'}_${iz + 1}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.05 * S, 0.20 * S, 0.012 * S, 1, 2.5)),
                    matSuper
                );
                cell.position.set(ix * 0.22 * S, L.deckY + 0.21 * S, L.vlsZ - 0.24 * S + iz * 0.24 * S);
                chassisPivot.add(cell);
            }
        }

        const torpTubeGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.055 * S, 0.56 * S], [0.042 * S, 0.58 * S], [0, 0.58 * S]
        ], 8);
        torpTubeGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podGroup = makeGroup(`torpedo_pod_${tag}`);
            podGroup.position.set(sgn * (L.halfW * 0.72), L.deckY + 0.18 * S, L.bridgeZ - 0.42 * S);
            podGroup.rotation.y = sgn * 0.28;
            const podBase = makeMesh(`torpedo_mount_${tag}`, makeRoundedBox(0.22 * S, 0.10 * S, 0.30 * S, 0.015 * S, 1, 2.5), matTrim);
            podGroup.add(podBase);
            for (const [ti, ox, oy] of [[1, -0.06, 0.08], [2, 0.06, 0.08], [3, 0, 0.17]]) {
                const tube = makeMesh(`torpedo_tube_${tag}_${ti}`, torpTubeGeo, matMetal);
                tube.position.set(ox * S, oy * S, -0.26 * S);
                podGroup.add(tube);
            }
            chassisPivot.add(podGroup);
        }
        torpTubeGeo.dispose();
    }

    const deckhouse = markNamedPart(makeMesh(
        'bridge_deckhouse',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, 0.66 * S, L.bridgeL, 0.06 * S, 2, 2.3, 0.88)),
        matSuper
    ));
    deckhouse.position.set(0, L.bridgeBaseY + 0.32 * S, L.bridgeZ);
    chassisPivot.add(deckhouse);

    const bridgeTier2 = makeMesh(
        'bridge_mid_tier',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.84, 0.54 * S, L.bridgeL * 0.74, 0.05 * S, 2, 2.3, 0.90)),
        matSuper
    );
    bridgeTier2.position.set(0, L.bridgeMidY + 0.26 * S, L.bridgeZ + 0.08 * S);
    chassisPivot.add(bridgeTier2);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spyPanel = makeMesh(
            `aegis_radar_panel_${tag}`,
            makeRecessedPanel(0.06 * S, 0.30 * S, 0.34 * S, 0.025 * S, 0.02 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        spyPanel.position.set(sgn * (L.bridgeW * 0.41), L.bridgeMidY + 0.28 * S, L.bridgeZ + 0.42 * S);
        chassisPivot.add(spyPanel);

        const hullPlate = makeMesh(`hull_number_plate_${tag}`, makeRoundedBox(0.03 * S, 0.28 * S, 0.62 * S, 0.008 * S, 1, 2.6), matHull);
        hullPlate.position.set(sgn * (L.bridgeW * 0.48), L.bridgeBaseY + 0.34 * S, L.bridgeZ + 0.24 * S);
        chassisPivot.add(hullPlate);
        mountSurfaceDecal(`decal_hull_num_${tag}`, hullPlate, decalHullCode, [0.56 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
        });
    }

    const whW = L.bridgeW * 0.78;
    const whD = 0.84 * S;
    const whZ = L.bridgeZ + 0.20 * S;
    const whFloor = makeMesh('wheelhouse_floor', makeRoundedBox(whW, 0.07 * S, whD, 0.015 * S, 1, 2.6), matTrim);
    whFloor.position.set(0, L.wheelhouseY, whZ);
    const whRoof = markNamedPart(makeMesh('wheelhouse_roof', bakeConvexEdgeHighlight(makeRoundedBox(whW + 0.14 * S, 0.11 * S, whD + 0.16 * S, 0.03 * S, 2, 2.4)), matSuper));
    whRoof.position.set(0, L.wheelhouseY + L.wheelhouseH, whZ + 0.02 * S);
    const whBackWall = makeMesh('wheelhouse_back_wall', makeRoundedBox(whW * 0.96, L.wheelhouseH, 0.10 * S, 0.02 * S, 1, 2.5), matSuper);
    whBackWall.position.set(0, L.wheelhouseY + L.wheelhouseH * 0.5, whZ - whD * 0.5 + 0.04 * S);
    chassisPivot.add(whFloor, whRoof, whBackWall);

    const pillarCoords = [
        [-whW * 0.46, whZ + whD * 0.46],
        [whW * 0.46, whZ + whD * 0.46],
        [-whW * 0.46, whZ - whD * 0.42],
        [whW * 0.46, whZ - whD * 0.42],
        [0, whZ + whD * 0.46]
    ];
    for (const [idx, [px, pz]] of pillarCoords.entries()) {
        const pil = makeMesh(`wheelhouse_pillar_${idx + 1}`, makeRoundedBox(0.055 * S, L.wheelhouseH + 0.02 * S, 0.055 * S, 0.012 * S, 1, 2.5), matTrim);
        pil.position.set(px, L.wheelhouseY + L.wheelhouseH * 0.5, pz);
        pil.userData.aoOccluder = false;
        chassisPivot.add(pil);
    }

    const frontGlass = makeMesh('wheelhouse_glass_front', makeRoundedBox(whW * 0.92, L.wheelhouseH * 0.78, 0.024 * S, 0.006 * S, 1, 2.6), matGlass, false);
    frontGlass.position.set(0, L.wheelhouseY + L.wheelhouseH * 0.52, whZ + whD * 0.44);
    frontGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`wheelhouse_glass_${tag}`, makeRoundedBox(0.024 * S, L.wheelhouseH * 0.78, whD * 0.84, 0.006 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sgn * (whW * 0.46), L.wheelhouseY + L.wheelhouseH * 0.52, whZ);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);

        const wing = makeMesh(`bridge_wing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.34 * S, 0.02 * S, 2, 2.5)), matSuper);
        wing.position.set(sgn * (whW * 0.5 + 0.14 * S), L.wheelhouseY + 0.04 * S, whZ + 0.14 * S);
        const navLight = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.07 * S, 0.08 * S, 0.07 * S, 0.015 * S, 1, 2.6), sgn > 0 ? matNavPort : matNavStbd, false);
        navLight.position.set(sgn * (whW * 0.5 + 0.28 * S), L.wheelhouseY + 0.14 * S, whZ + 0.24 * S);
        chassisPivot.add(wing, navLight);
    }

    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(whW * 0.62, 0.22 * S, 0.22 * S, 0.02 * S, 1, 2.4), matTrim);
    helmConsole.position.set(0, L.wheelhouseY + 0.14 * S, whZ + 0.18 * S);
    const helmGlow = makeMesh('bridge_hud_strip', makeRoundedBox(whW * 0.46, 0.06 * S, 0.03 * S, 0.008 * S, 1, 2.6), matBeacon, false);
    helmGlow.position.set(0, L.wheelhouseY + 0.26 * S, whZ + 0.16 * S);
    chassisPivot.add(helmConsole, helmGlow);

    const mastTower = markNamedPart(makeMesh('main_mast_tower', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 1.18 * S, 0.28 * S, 0.03 * S, 2, 2.4, 0.52)), matSuper));
    mastTower.position.set(0, L.wheelhouseY + L.wheelhouseH + 0.54 * S, L.mastZ);
    chassisPivot.add(mastTower);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `mast_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.36 * S, L.wheelhouseY + L.wheelhouseH - 0.02 * S, L.mastZ - 0.16 * S],
            [sgn * 0.06 * S, L.mastTopY - 0.34 * S, L.mastZ],
            0.026 * S, matTrim, { embed: 0.03 * S, parent: chassisPivot }
        );
    }
    const yardarm = makeMesh('mast_yardarm', makeRoundedBox(1.06 * S, 0.055 * S, 0.065 * S, 0.012 * S, 1, 2.5), matMetal);
    yardarm.position.set(0, L.mastTopY - 0.38 * S, L.mastZ);
    const mastBeacon = makeMesh('masthead_strobe', makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.6), matBeacon, false);
    mastBeacon.position.set(0, L.mastTopY + 0.28 * S, L.mastZ);
    chassisPivot.add(yardarm, mastBeacon);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.mastTopY - 0.04 * S, L.mastZ], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarHub = makeMesh('radar_pedestal', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rRadar * 2.0, 0.14 * S, 0.08 * S, 0.02 * S, 2, 2.4)), matSuper);
    radarBar.position.set(0, 0.09 * S, 0.04 * S);
    const radarStrip = makeMesh('radar_emitter_strip', makeRoundedBox(L.rRadar * 1.68, 0.045 * S, 0.025 * S, 0.008 * S, 1, 2.6), matFaction);
    radarStrip.position.set(0, 0.09 * S, 0.08 * S);
    radarPivot.add(radarHub, radarBar, radarStrip);

    const funnelBody = markNamedPart(makeMesh(
        'exhaust_funnel_main',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.74 * S, 0.72 * S, 0.06 * S, 2, 2.3, 0.76)),
        matSuper
    ));
    funnelBody.position.set(0, L.bridgeBaseY + 0.88 * S, L.funnelZ);
    const funnelCap = makeMesh('exhaust_funnel_cap', makeRecessedPanel(0.56 * S, 0.12 * S, 0.58 * S, 0.05 * S, 0.06 * S, 0.015 * S, { upAxis: '+y' }), matTrim);
    funnelCap.position.set(0, L.bridgeBaseY + 1.28 * S, L.funnelZ);
    const funnelStripe = makeMesh('exhaust_funnel_stripe', makeRoundedBox(0.64 * S, 0.12 * S, 0.68 * S, 0.03 * S, 1, 2.5), matFaction);
    funnelStripe.position.set(0, L.bridgeBaseY + 1.06 * S, L.funnelZ);
    chassisPivot.add(funnelBody, funnelCap, funnelStripe);

    const rhibHull = makeMesh('asymmetric_rhib_boat', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.78 * S, 0.05 * S, 2, 2.2, 0.82)), matFaction);
    rhibHull.position.set(L.halfW * 0.74, L.deckY + 0.24 * S, L.funnelZ + 0.10 * S);
    const rhibCradle = makeMesh('asymmetric_rhib_cradle', makeRoundedBox(0.26 * S, 0.12 * S, 0.54 * S, 0.02 * S, 1, 2.5), matTrim);
    rhibCradle.position.set(L.halfW * 0.74, L.deckY + 0.10 * S, L.funnelZ + 0.10 * S);
    const stbdWhip = makeTaperedTube(
        [[-L.halfW * 0.74, L.deckY + 0.12 * S, L.funnelZ + 0.20 * S], [-L.halfW * 0.82, L.deckY + 1.35 * S, L.funnelZ + 0.08 * S]],
        [0.024 * S, 0.008 * S], 8, 6
    );
    const stbdAntenna = makeMesh('asymmetric_comms_whip', stbdWhip, matMetal);
    chassisPivot.add(rhibHull, rhibCradle, stbdAntenna);
    stbdWhip.dispose();

    const hangarBlock = markNamedPart(makeMesh(
        'aft_hangar_superstructure',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.92, 0.64 * S, 1.12 * S, 0.05 * S, 2, 2.3, 0.92)),
        matSuper
    ));
    hangarBlock.position.set(0, L.deckY + 0.34 * S, L.hangarZ);
    const hangarDoor = makeMesh('aft_hangar_shutter', makeRecessedPanel(0.72 * S, 0.44 * S, 0.08 * S, 0.04 * S, 0.04 * S, 0.012 * S, { upAxis: '-z' }), matTrim);
    hangarDoor.position.set(0, L.deckY + 0.30 * S, L.hangarZ - 0.56 * S);
    chassisPivot.add(hangarBlock, hangarDoor);

    const aftTurret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.hangarTopY - 0.02 * S,
        turretZ: L.aftTurretZ,
        frontDeckY: L.hangarTopY,
        pivotName: 'aft_turret_pivot',
        barrelOffsetZ: 0.08 * S,
        trunnionHeight: 0.18 * S,
        cradleHalfW: 0.18 * S,
        recoilStroke: 0.10 * S
    }, { frame: matTrim, trim: matMetal, armor: matSuper });

    const ciwsRadomeGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.20 * S], [0.10 * S, 0.30 * S], [0, 0.34 * S]
    ], 12);
    const ciwsRadome = makeMesh('aft_ciws_radome', ciwsRadomeGeo, matSuper);
    ciwsRadome.position.set(0, 0.16 * S, -0.04 * S);
    aftTurret.turretYaw.add(ciwsRadome);
    ciwsRadomeGeo.dispose();

    const ciwsBarrelGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.036 * S, 0.44 * S], [0.048 * S, 0.46 * S], [0.048 * S, 0.52 * S], [0, 0.52 * S]
    ], 10);
    ciwsBarrelGeo.rotateX(Math.PI * 0.5);
    const ciwsBarrel = makeMesh('aft_ciws_barrel', ciwsBarrelGeo, matMetal);
    ciwsBarrel.position.set(0, 0, -0.10 * S);
    ciwsBarrel.rotation.y = Math.PI;
    aftTurret.recoilPivot.add(ciwsBarrel);
    ciwsBarrelGeo.dispose();

    if (L.hasHelipad) {
        const helipadDeck = markNamedPart(makeMesh(
            'aft_helipad_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.hullWidth * 0.78, 0.08 * S, L.hullLength * 0.22, 0.02 * S, 2, 2.6)),
            matDeck
        ));
        helipadDeck.position.set(0, L.deckY + 0.04 * S, L.helipadZ);
        chassisPivot.add(helipadDeck);

        const padDiam = Math.min(L.hullWidth * 0.68, L.hullLength * 0.19);
        mountSurfaceDecal('decal_helipad_mark', helipadDeck, decalHelipad, [padDiam, padDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot
        });

        for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
            const beacon = makeMesh(`helipad_beacon_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'a'}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.06 * S, 0.014 * S, 1, 2.6), matBeacon, false);
            beacon.position.set(sx * (L.hullWidth * 0.34), L.deckY + 0.10 * S, L.helipadZ + sz * (L.hullLength * 0.095));
            chassisPivot.add(beacon);
        }
        addSocket('mount_point_1', chassisPivot, [0, L.deckY + 0.09 * S, L.helipadZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    } else {
        const depthRack = makeMesh('aft_depth_charge_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.24 * S, 0.64 * S, 0.03 * S, 2, 2.4)), matTrim);
        depthRack.position.set(0, L.deckY + 0.14 * S, L.helipadZ);
        chassisPivot.add(depthRack);
        const drumGeo = makeLatheProfile([[0, 0], [0.10 * S, 0], [0.10 * S, 0.24 * S], [0, 0.24 * S]], 10);
        drumGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const drum = makeMesh(`depth_charge_${sgn > 0 ? 'l' : 'r'}`, drumGeo, matMetal);
            drum.position.set(sgn * 0.12 * S, L.deckY + 0.28 * S, L.helipadZ);
            chassisPivot.add(drum);
        }
        drumGeo.dispose();
    }

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.keelY + 0.22 * S, -L.halfL * 0.88], {
        role: 'rudder_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('stern_rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.30 * S, 0.34 * S, 0.015 * S, 2, 2.4)), matHullLower);
    rudderBlade.position.set(0, 0, -0.14 * S);
    rudderPivot.add(rudderBlade);

    const propHubGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.055 * S, 0.12 * S], [0, 0.16 * S]], 10);
    propHubGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 0.36 * S;
        const py = L.keelY + 0.20 * S;
        const pz = -L.halfL * 0.82;
        makeStrutBetween(`prop_shaft_${tag}`, [px * 0.85, py + 0.08 * S, pz + 0.55 * S], [px, py, pz], 0.032 * S, matMetal, { embed: 0.03 * S, parent: chassisPivot });
        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${tag}_pivot`, chassisPivot, [px, py, pz], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        const propHub = makeMesh(`prop_hub_${tag}`, propHubGeo, matBrass);
        propPivot.add(propHub);
        for (let b = 0; b < 4; b++) {
            const bladeGroup = makeOffsetGroup(propPivot, `prop_blade_${tag}_${b + 1}_offset`, { rot: [0, 0, (b * Math.PI) * 0.5] });
            const blade = makeMesh(`prop_blade_${tag}_${b + 1}`, makeRoundedBox(0.055 * S, L.rProp, 0.018 * S, 0.008 * S, 1, 2.6), matBrass);
            blade.position.set(0, L.rProp * 0.52, -0.02 * S);
            blade.rotation.y = 0.42;
            bladeGroup.add(blade);
        }
        addSocket(`thruster_fx_${sgn > 0 ? 1 : 2}`, propPivot, [0, 0, -0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    propHubGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.wheelhouseY + 0.10 * S, whZ - 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', foreTurret.recoilPivot, [0, 0, 1.38 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([lowerHullMesh, upperHullMesh], { name: 'col_destroyer_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([deckhouse, bridgeTier2, whRoof, hangarBlock], { name: 'col_destroyer_bridge', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(foreTurret.turretYaw, { name: 'col_destroyer_turret', type: 'box', parentNode: foreTurret.turretYaw, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            hullLength: Number(L.hullLength.toFixed(4)),
            beamWidth: Number(L.hullWidth.toFixed(4)),
            draftDepth: Number(L.waterlineY.toFixed(4))
        }
    });
}