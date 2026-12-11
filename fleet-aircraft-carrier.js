// Asset: fleet_aircraft_carrier | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Kinematic Tree
// Features: Sculpted flared hull, angled flight deck, glazed 3-sided bridge island, rotating radars, CIWS turret, deck elevator, JBD & optional air wing

export const meta = {
    id: 'fleet_aircraft_carrier',
    name: 'Fleet Aircraft Carrier',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'interactive_mechanism', 'turret_aim'],
    sceneTags: ['military', 'naval', 'ship', 'aircraft_carrier', 'warship', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fleet_slate', options: ['fleet_slate', 'arctic_patrol', 'stealth_midnight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLength: { type: 'number', group: 'proportion', default: 12.0, min: 10.0, max: 14.0, step: 0.5 },
        deckConfig: { type: 'select', group: 'structure', default: 'catobar_airwing', options: ['catobar_airwing', 'catobar_clean', 'stobar_skijump'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fleet Flagship', values: { colorway: 'fleet_slate', accentColor: '', deckLength: 12.0, deckConfig: 'catobar_airwing', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Carrier Clean', values: { colorway: 'arctic_patrol', accentColor: '', deckLength: 10.0, deckConfig: 'catobar_clean', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Supercarrier Launch', values: { colorway: 'fleet_slate', accentColor: '', deckLength: 14.0, deckConfig: 'catobar_airwing', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Stealth', values: { colorway: 'stealth_midnight', accentColor: '#00E5FF', deckLength: 12.5, deckConfig: 'catobar_airwing', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'STOBAR Ski-Jump', values: { colorway: 'arctic_patrol', accentColor: '#FF9E2C', deckLength: 11.5, deckConfig: 'stobar_skijump', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carrier_fighter_jet', 'naval_guided_destroyer', 'deck_tug_tractor', 'maritime_radar_buoy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fleet_slate', 'arctic_patrol', 'stealth_midnight'], 'fleet_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 10.0, 14.0, 12.0);
    const deckConfig = pick(options.deckConfig, ['catobar_airwing', 'catobar_clean', 'stobar_skijump'], 'catobar_airwing');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLength, deckConfig, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fleet_slate: { hull: '#687382', lowerHull: '#8F312E', deck: '#323842', trim: '#464E59', jet: '#8B98A8', accent: '#FFB703', light: '#FF9E2C', hullNum: '68' },
        arctic_patrol: { hull: '#A9B6C4', lowerHull: '#7E2B2A', deck: '#3A414C', trim: '#535D6B', jet: '#D6DFE8', accent: '#FF6B35', light: '#FF9E2C', hullNum: '75' },
        stealth_midnight: { hull: '#3B424D', lowerHull: '#4E2429', deck: '#242930', trim: '#2A3038', jet: '#4B5563', accent: '#00E5FF', light: '#00E5FF', hullNum: '81' }
    };
    const pal = PALETTES[colorway] || PALETTES.fleet_slate;
    const lightHex = resolveHex(accentColor, pal.light);
    const hasDeckJets = deckConfig === 'catobar_airwing' || deckConfig === 'stobar_skijump';
    const hasSkiJump = deckConfig === 'stobar_skijump';

    const L = strictLayout({
        S,
        length: deckLength * S,
        halfL: deckLength * 0.5 * S,
        hullL: deckLength * 0.90 * S,
        halfHullL: deckLength * 0.45 * S,
        beamW: 1.88 * S,
        halfBeam: 0.94 * S,
        deckW: 3.30 * S,
        halfDeckW: 1.65 * S,
        waterlineY: 0.36 * S,
        deckBotY: 1.14 * S,
        deckThick: 0.16 * S,
        deckTopY: 1.30 * S,
        islandX: -1.16 * S,
        islandZ: -1.10 * S,
        islandW: 0.68 * S,
        islandL: 2.35 * S,
        islandBaseH: 0.78 * S,
        bridgeH: 0.52 * S,
        mastH: 1.25 * S,
        rProp: 0.22 * S,
        propZ: -deckLength * 0.41 * S,
        propOffsetX: 0.38 * S,
        elevX: -1.42 * S,
        elevZ: 1.35 * S,
        elevW: 0.72 * S,
        elevL: 1.05 * S,
        jbdX: -0.22 * S,
        jbdZ: 1.75 * S,
        ciwsX: 1.28 * S,
        ciwsY: 1.04 * S,
        ciwsZ: 3.25 * S,
        hasDeckJets,
        hasSkiJump
    });

    const matHull = makeMat('mat_carrier_hull', 'primary_surface', { color: pal.hull, roughness: 0.54, metalness: 0.18, microKind: 'panel_lines' });
    const matLowerHull = makeMat('mat_carrier_lower_hull', 'secondary_trim', { color: pal.lowerHull, roughness: 0.62, metalness: 0.12 });
    const matDeck = makeMat('mat_carrier_deck', 'stone_mineral', { color: pal.deck, roughness: 0.88, metalness: 0.04, microKind: 'rubber' });
    const matTrim = makeMat('mat_carrier_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.22 });
    const matSteel = makeMat('mat_carrier_steel', 'metal_hardware', { color: '#9BA6B4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_carrier_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matAccent = makeMat('mat_carrier_accent', 'cloth_accent', { color: pal.accent, roughness: 0.44, metalness: 0.12 });
    const matJet = makeMat('mat_carrier_jet', 'primary_surface', { color: pal.jet, roughness: 0.36, metalness: 0.24, hdrClearcoat: 0.45 });
    const matGlass = makeMat('mat_carrier_glass', 'glass_clear', { color: '#7AC7EC', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false });
    const matBeacon = makeMat('mat_carrier_beacon', 'emissive_core', {
        color: '#FF3B30', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.5 : 0.32,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.32, nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matDeckLight = makeMat('mat_carrier_deck_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22, nightEmissive: lightHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBridgeGlow = makeMat('mat_carrier_bridge_glow', 'emissive_core', {
        color: '#FFE0A3', roughness: 0.20, metalness: 0.04,
        emissive: '#FFB84D', emissiveIntensity: nightMode ? 1.2 : 0.15,
        dayEmissive: '#FFB84D', dayEmissiveIntensity: 0.15, nightEmissive: '#FFB84D', nightEmissiveIntensity: 1.2, nightUseAccent: false
    });

    const matDeckDecal = makeCanvasDecal('mat_carrier_deck_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2F5F8';
        ctx.lineWidth = 7;
        ctx.setLineDash([22, 16]);
        ctx.beginPath();
        ctx.moveTo(w * 0.40, h * 0.10);
        ctx.lineTo(w * 0.72, h * 0.88);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = '#FFB703';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.12);
        ctx.lineTo(w * 0.56, h * 0.90);
        ctx.moveTo(w * 0.54, h * 0.08);
        ctx.lineTo(w * 0.86, h * 0.84);
        ctx.stroke();
        ctx.strokeStyle = '#D9E2EC';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.52);
        ctx.lineTo(w * 0.34, h * 0.94);
        ctx.moveTo(w * 0.47, h * 0.54);
        ctx.lineTo(w * 0.47, h * 0.94);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.hullNum, w * 0.40, h * 0.84, w * 0.28);
        ctx.strokeStyle = '#FFB703';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.36, h * 0.22, 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFB703';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('H', w * 0.36, h * 0.22, 42);
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02, alphaTest: 0.12, transparent: true });

    const matIslandDecal = makeCanvasDecal('mat_carrier_island_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(22, 28, 36, 0.82)';
        ctx.fillRect(w * 0.10, h * 0.16, w * 0.80, h * 0.68);
        ctx.strokeStyle = '#FFB703';
        ctx.lineWidth = 8;
        ctx.strokeRect(w * 0.12, h * 0.18, w * 0.76, h * 0.64);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.hullNum, w * 0.50, h * 0.52, w * 0.68);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.1, alphaTest: 0.15, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fleet_slate;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_carrier_hull) matByName.mat_carrier_hull.color.set(p.hull);
        if (matByName.mat_carrier_lower_hull) matByName.mat_carrier_lower_hull.color.set(p.lowerHull);
        if (matByName.mat_carrier_deck) matByName.mat_carrier_deck.color.set(p.deck);
        if (matByName.mat_carrier_trim) matByName.mat_carrier_trim.color.set(p.trim);
        if (matByName.mat_carrier_jet) matByName.mat_carrier_jet.color.set(p.jet);
        if (matByName.mat_carrier_accent) matByName.mat_carrier_accent.color.set(p.accent);
        if (matByName.mat_carrier_deck_light) {
            matByName.mat_carrier_deck_light.color.set(lx);
            setDayEmissive(matByName.mat_carrier_deck_light, lx, 0.22);
            setNightEmissive(matByName.mat_carrier_deck_light, lx, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-5, 5] }
    }));

    const makeHullProfile = (hwTop, hwMid, hwKeel, yTop, yMid, yKeel) => [
        [-hwKeel, yKeel], [-hwMid, yMid], [-hwTop, yTop],
        [hwTop, yTop], [hwMid, yMid], [hwKeel, yKeel]
    ];

    const lowerHullPath = [
        [0, 0, -L.halfHullL], [0, 0, -L.halfHullL * 0.72], [0, 0, -L.halfHullL * 0.20],
        [0, 0, L.halfHullL * 0.35], [0, 0, L.halfHullL * 0.78], [0, 0, L.halfHullL]
    ];
    const lowerHullStations = [
        { t: 0.00, profile: makeHullProfile(L.halfBeam * 0.74, L.halfBeam * 0.66, L.halfBeam * 0.44, L.waterlineY + 0.02 * S, L.waterlineY * 0.72, L.waterlineY * 0.56) },
        { t: 0.16, profile: makeHullProfile(L.halfBeam * 0.90, L.halfBeam * 0.82, L.halfBeam * 0.58, L.waterlineY + 0.02 * S, L.waterlineY * 0.44, 0) },
        { t: 0.45, profile: makeHullProfile(L.halfBeam * 0.98, L.halfBeam * 0.94, L.halfBeam * 0.70, L.waterlineY + 0.02 * S, L.waterlineY * 0.42, 0) },
        { t: 0.72, profile: makeHullProfile(L.halfBeam * 0.82, L.halfBeam * 0.74, L.halfBeam * 0.46, L.waterlineY + 0.02 * S, L.waterlineY * 0.44, 0) },
        { t: 0.91, profile: makeHullProfile(L.halfBeam * 0.42, L.halfBeam * 0.34, L.halfBeam * 0.14, L.waterlineY + 0.02 * S, L.waterlineY * 0.48, 0.04 * S) },
        { t: 1.00, profile: makeHullProfile(L.halfBeam * 0.10, L.halfBeam * 0.08, L.halfBeam * 0.05, L.waterlineY + 0.02 * S, L.waterlineY * 0.54, 0.10 * S) }
    ];
    const lowerHullGeo = makeLoftSurface(lowerHullPath, lowerHullStations, { tubularSeg: lodSeg(20, 12), normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    chassisPivot.add(markNamedPart(makeMesh('hull_lower_red', lowerHullGeo, matLowerHull)));
    lowerHullGeo.dispose();

    const upperHullStations = [
        { t: 0.00, profile: makeHullProfile(L.halfBeam * 1.14, L.halfBeam * 0.94, L.halfBeam * 0.72, L.deckBotY + 0.02 * S, L.waterlineY + 0.38 * S, L.waterlineY) },
        { t: 0.16, profile: makeHullProfile(L.halfBeam * 1.24, L.halfBeam * 1.04, L.halfBeam * 0.88, L.deckBotY + 0.02 * S, L.waterlineY + 0.38 * S, L.waterlineY) },
        { t: 0.45, profile: makeHullProfile(L.halfBeam * 1.28, L.halfBeam * 1.12, L.halfBeam * 0.96, L.deckBotY + 0.02 * S, L.waterlineY + 0.38 * S, L.waterlineY) },
        { t: 0.72, profile: makeHullProfile(L.halfBeam * 1.12, L.halfBeam * 0.94, L.halfBeam * 0.80, L.deckBotY + 0.02 * S, L.waterlineY + 0.38 * S, L.waterlineY) },
        { t: 0.91, profile: makeHullProfile(L.halfBeam * 0.68, L.halfBeam * 0.52, L.halfBeam * 0.40, L.deckBotY + 0.02 * S, L.waterlineY + 0.38 * S, L.waterlineY) },
        { t: 1.00, profile: makeHullProfile(L.halfBeam * 0.24, L.halfBeam * 0.16, L.halfBeam * 0.09, L.deckBotY + 0.02 * S, L.waterlineY + 0.38 * S, L.waterlineY) }
    ];
    const upperHullGeo = makeLoftSurface(lowerHullPath, upperHullStations, { tubularSeg: lodSeg(20, 12), normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    chassisPivot.add(markNamedPart(makeMesh('hull_upper_navy', upperHullGeo, matHull)));
    upperHullGeo.dispose();

    const bulbGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.06 * S], [0.20 * S, 0.28 * S], [0.14 * S, 0.52 * S], [0, 0.62 * S]
    ], lodSeg(12, 8));
    bulbGeo.rotateX(Math.PI * 0.5);
    const bulbMesh = makeMesh('hull_bulbous_bow', bulbGeo, matLowerHull);
    bulbMesh.position.set(0, 0.16 * S, L.halfHullL - 0.12 * S);
    chassisPivot.add(bulbMesh);
    bulbGeo.dispose();

    const sternBay = makeMesh('stern_hangar_bay', makeRecessedPanel(L.beamW * 0.72, 0.44 * S, 0.12 * S, 0.06 * S, 0.08 * S, 0.014 * S), matTrim);
    sternBay.rotation.y = Math.PI;
    sternBay.position.set(0, L.waterlineY + 0.42 * S, -L.halfHullL + 0.04 * S);
    chassisPivot.add(sternBay);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const propX = sgn * L.propOffsetX;
        const propY = 0.24 * S;
        makeStrutBetween(`prop_shaft_${side}`, [propX * 0.72, 0.34 * S, L.propZ + 1.10 * S], [propX, propY, L.propZ], 0.045 * S, matSteel, { embed: 0.04 * S, parent: chassisPivot });
        makeStrutBetween(`prop_strut_${side}`, [propX * 0.92, 0.60 * S, L.propZ + 0.16 * S], [propX, propY, L.propZ + 0.06 * S], 0.032 * S, matTrim, { embed: 0.04 * S, parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${side}_pivot`, chassisPivot, [propX, propY, L.propZ], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 120, spinAxis: 'z' }
        }));
        const hubGeo = makeLatheProfile([[0, -0.08 * S], [0.065 * S, -0.05 * S], [0.065 * S, 0.05 * S], [0, 0.09 * S]], 10);
        hubGeo.rotateX(Math.PI * 0.5);
        propPivot.add(makeMesh(`prop_hub_${side}`, hubGeo, matBrass));
        hubGeo.dispose();
        const bladeGeo = makeRoundedBox(0.055 * S, L.rProp * 0.92, 0.022 * S, 0.008 * S, 1, 2.4);
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const blade = makeMesh(`prop_blade_${side}_${b}`, bladeGeo, matBrass);
            blade.position.set(Math.cos(ang) * L.rProp * 0.50, Math.sin(ang) * L.rProp * 0.50, 0);
            blade.rotation.set(0.32 * sgn, 0, ang - Math.PI * 0.5);
            propPivot.add(blade);
        }
        bladeGeo.dispose();

        const rudPivot = markNamedPart(mountPivotAtLocal(`rudder_${side}_pivot`, chassisPivot, [propX, propY + 0.12 * S, L.propZ - 0.34 * S], {
            role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
        }));
        const rudBlade = makeMesh(`rudder_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.36 * S, 0.28 * S, 0.014 * S, 2, 2.5)), matLowerHull);
        rudBlade.position.set(0, -0.04 * S, -0.06 * S);
        rudPivot.add(rudBlade);
        makeStrutBetween(`rudder_post_${side}`, [propX, 0.62 * S, L.propZ - 0.34 * S], [propX, propY + 0.24 * S, L.propZ - 0.34 * S], 0.036 * S, matTrim, { embed: 0.04 * S, parent: chassisPivot });
    }

    const deckPts = [
        [-L.halfDeckW * 0.72, -L.halfL],
        [L.halfDeckW * 0.76, -L.halfL],
        [L.halfDeckW * 1.02, -L.halfL * 0.34],
        [L.halfDeckW * 0.98, L.halfL * 0.18],
        [L.halfDeckW * 0.56, L.halfL * 0.56],
        [L.halfDeckW * 0.44, L.halfL],
        [-L.halfDeckW * 0.44, L.halfL],
        [-L.halfDeckW * 0.74, L.halfL * 0.54],
        [-L.halfDeckW * 0.80, -L.halfL * 0.52]
    ];
    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deckPts, L.deckThick, 0.022 * S, { axis: 'z', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    deckGeo.rotateX(Math.PI * 0.5);
    const flightDeck = markNamedPart(makeMesh('flight_deck_main', deckGeo, matDeck));
    flightDeck.position.set(0, L.deckBotY + L.deckThick * 0.5, 0);
    chassisPivot.add(flightDeck);
    deckGeo.dispose();

    mountSurfaceDecal('deck_runway_markings', flightDeck, matDeckDecal, [L.deckW * 0.78, L.length * 0.88], {
        face: '+y', surfaceOffset: 0.007 * S, parent: chassisPivot
    });

    const catwalkGeo = makeRoundedBox(L.deckW * 0.10, 0.07 * S, L.length * 0.56, 0.016 * S, 1, 2.4);
    for (const [tag, cx, cz] of [['port_sponson', L.halfDeckW * 0.74, -0.45 * S], ['stbd_sponson', -L.halfDeckW * 0.68, -0.65 * S]]) {
        const sp = makeMesh(tag, catwalkGeo, matHull);
        sp.position.set(cx, L.deckBotY - 0.12 * S, cz);
        chassisPivot.add(sp);
        for (const dz of [-L.length * 0.20, 0, L.length * 0.20]) {
            makeStrutBetween(`${tag}_brace_${dz > 0 ? 'f' : dz < 0 ? 'a' : 'm'}`, [cx * 0.62, L.waterlineY + 0.34 * S, cz + dz], [cx * 0.98, L.deckBotY - 0.04 * S, cz + dz], 0.055 * S, matTrim, { embed: 0.05 * S, parent: chassisPivot });
        }
    }
    catwalkGeo.dispose();

    if (L.hasSkiJump) {
        const rampPts = [[0, 0], [1.95 * S, 0], [1.95 * S, 0.44 * S], [1.20 * S, 0.22 * S], [0.45 * S, 0.06 * S]];
        const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, L.deckW * 0.44, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
        const skiJump = markNamedPart(makeMesh('bow_ski_jump_ramp', rampGeo, matDeck));
        skiJump.position.set(0, L.deckTopY - 0.015 * S, L.halfL - 1.98 * S);
        chassisPivot.add(skiJump);
        rampGeo.dispose();
        for (const sgn of [-1, 1]) {
            const curb = makeMesh(`ski_curb_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.09 * S, 1.88 * S, 0.014 * S, 1, 2.4), matAccent);
            curb.position.set(sgn * L.deckW * 0.21, L.deckTopY + 0.18 * S, L.halfL - 1.02 * S);
            curb.rotation.x = -0.22;
            chassisPivot.add(curb);
        }
    }

    const jbdRecess = makeMesh('jbd_deck_slot', makeRecessedPanel(0.56 * S, 0.06 * S, 0.34 * S, 0.04 * S, 0.03 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    jbdRecess.position.set(L.jbdX, L.deckTopY - 0.01 * S, L.jbdZ);
    chassisPivot.add(jbdRecess);
    const jbdPivot = markNamedPart(mountPivotAtLocal('jbd_pivot', chassisPivot, [L.jbdX, L.deckTopY + 0.012 * S, L.jbdZ + 0.12 * S], {
        role: 'blast_deflector', axes: ['x'], limitsDeg: { x: [-48, 0] }
    }));
    const jbdHost = makeOffsetGroup(jbdPivot, 'jbd_offset', { rot: [-openAmount * 0.72, 0, 0] });
    const jbdPanel = makeMesh('jbd_blast_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.042 * S, 0.28 * S, 0.010 * S, 1, 2.4)), matSteel);
    jbdPanel.position.set(0, 0.02 * S, -0.14 * S);
    jbdHost.add(jbdPanel);

    for (let i = 0; i < 3; i++) {
        const wz = -L.halfL * 0.78 + i * 0.46 * S;
        const wireGeo = makeTaperedTube([[-0.22 * S, L.deckTopY + 0.022 * S, wz], [L.halfDeckW * 0.84, L.deckTopY + 0.022 * S, wz + 0.18 * S]], 0.014 * S, 6, 6);
        chassisPivot.add(makeMesh(`arresting_wire_${i + 1}`, wireGeo, matSteel));
        wireGeo.dispose();
    }

    const elevFrame = makeMesh('elevator_well_frame', makeRoundedBox(L.elevW * 0.92, 0.64 * S, L.elevL * 0.94, 0.03 * S, 2, 2.5), matTrim);
    elevFrame.position.set(L.elevX + 0.28 * S, L.deckBotY - 0.28 * S, L.elevZ);
    chassisPivot.add(elevFrame);
    const elevPivot = markNamedPart(mountPivotAtLocal('elevator_fwd_pivot', chassisPivot, [L.elevX, L.deckTopY - 0.04 * S, L.elevZ], {
        role: 'deck_elevator', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.52 * S, 0] }, defaultOpenRatio: 0
    }));
    const elevHost = makeOffsetGroup(elevPivot, 'elevator_fwd_offset', { pos: [0, -openAmount * 0.48 * S, 0] });
    const elevPlat = makeMesh('elevator_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.elevW, 0.10 * S, L.elevL, 0.02 * S, 2, 2.4)), matDeck);
    const elevRim = makeMesh('elevator_safety_stripe', makeRoundedBox(L.elevW + 0.03 * S, 0.045 * S, L.elevL + 0.03 * S, 0.012 * S, 1, 2.4), matAccent);
    elevRim.position.y = -0.02 * S;
    elevHost.add(elevPlat, elevRim);
    makeStrutBetween('elevator_ram_f', [0.18 * S, -0.04 * S, 0.34 * S], [0.18 * S, -0.54 * S, 0.34 * S], 0.042 * S, matSteel, { embed: 0.03 * S, parent: elevHost });
    makeStrutBetween('elevator_ram_a', [0.18 * S, -0.04 * S, -0.34 * S], [0.18 * S, -0.54 * S, -0.34 * S], 0.042 * S, matSteel, { embed: 0.03 * S, parent: elevHost });

    const islBaseY = L.deckTopY + L.islandBaseH * 0.5 - 0.02 * S;
    const islandBase = markNamedPart(makeMesh('island_lower_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.islandW, L.islandBaseH, L.islandL, 0.05 * S, 2, 2.4, 0.94)), matHull));
    islandBase.position.set(L.islandX, islBaseY, L.islandZ);
    chassisPivot.add(islandBase);

    mountSurfaceDecal('island_hull_number', islandBase, matIslandDecal, [L.islandBaseH * 0.78, L.islandBaseH * 0.78], {
        face: '+x', surfaceOffset: 0.010 * S, offsetUV: [0, 0.25 * S], parent: chassisPivot
    });

    const brBotY = L.deckTopY + L.islandBaseH - 0.02 * S;
    const brRoofY = brBotY + L.bridgeH;
    const brHalfW = L.islandW * 0.44;
    const brHalfL = L.islandL * 0.38;
    const brFloor = makeMesh('bridge_floor_deck', makeRoundedBox(brHalfW * 2.08, 0.09 * S, brHalfL * 2.08, 0.02 * S, 2, 2.4), matTrim);
    brFloor.position.set(L.islandX, brBotY + 0.03 * S, L.islandZ + 0.14 * S);
    const brRearWall = makeMesh('bridge_aft_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(brHalfW * 1.94, L.bridgeH, brHalfL * 0.92, 0.03 * S, 2, 2.4)), matHull);
    brRearWall.position.set(L.islandX, brBotY + L.bridgeH * 0.5, L.islandZ - brHalfL * 0.46 + 0.14 * S);
    const brRoof = markNamedPart(makeMesh('bridge_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(brHalfW * 2.18, 0.10 * S, brHalfL * 2.18, 0.024 * S, 2, 2.4)), matHull));
    brRoof.position.set(L.islandX, brRoofY + 0.03 * S, L.islandZ + 0.14 * S);
    const brHelm = makeMesh('bridge_helm_console', makeRoundedBox(brHalfW * 1.35, 0.22 * S, 0.22 * S, 0.02 * S, 1, 2.4), matBridgeGlow, false);
    brHelm.position.set(L.islandX, brBotY + 0.18 * S, L.islandZ + brHalfL * 0.62 + 0.14 * S);
    chassisPivot.add(brFloor, brRearWall, brRoof, brHelm);

    for (const [px, pz] of [[brHalfW * 0.90, brHalfL * 0.90], [-brHalfW * 0.90, brHalfL * 0.90], [brHalfW * 0.90, 0.04 * S], [-brHalfW * 0.90, 0.04 * S]]) {
        makeStrutBetween(`bridge_pillar_${px > 0 ? 'p' : 's'}_${pz > 0.1 * S ? 'f' : 'm'}`, [L.islandX + px, brBotY + 0.04 * S, L.islandZ + 0.14 * S + pz], [L.islandX + px, brRoofY, L.islandZ + 0.14 * S + pz], 0.032 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot });
    }
    const brGlassF = makeMesh('bridge_window_fwd', makeRoundedBox(brHalfW * 1.82, L.bridgeH * 0.78, 0.026 * S, 0.008 * S, 1, 2.4), matGlass, false);
    brGlassF.position.set(L.islandX, brBotY + L.bridgeH * 0.52, L.islandZ + 0.14 * S + brHalfL * 0.92);
    brGlassF.userData.aoOccluder = false;
    const brGlassP = makeMesh('bridge_window_port', makeRoundedBox(0.026 * S, L.bridgeH * 0.78, brHalfL * 0.94, 0.008 * S, 1, 2.4), matGlass, false);
    brGlassP.position.set(L.islandX + brHalfW * 0.92, brBotY + L.bridgeH * 0.52, L.islandZ + 0.14 * S + brHalfL * 0.46);
    brGlassP.userData.aoOccluder = false;
    const brGlassS = makeMesh('bridge_window_stbd', makeRoundedBox(0.026 * S, L.bridgeH * 0.78, brHalfL * 0.94, 0.008 * S, 1, 2.4), matGlass, false);
    brGlassS.position.set(L.islandX - brHalfW * 0.92, brBotY + L.bridgeH * 0.52, L.islandZ + 0.14 * S + brHalfL * 0.46);
    brGlassS.userData.aoOccluder = false;
    chassisPivot.add(brGlassF, brGlassP, brGlassS);

    const spyOct = Array.from({ length: 8 }, (_, k) => {
        const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
        return [Math.cos(a) * 0.16 * S, Math.sin(a) * 0.16 * S];
    });
    const spyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spyOct, 0.045 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    const spyFwd = makeMesh('spy_radar_fwd', spyGeo, matTrim);
    spyFwd.position.set(L.islandX, islBaseY + 0.08 * S, L.islandZ + L.islandL * 0.5 + 0.01 * S);
    const spyPort = makeMesh('spy_radar_port', spyGeo, matTrim);
    spyPort.rotation.y = Math.PI * 0.5;
    spyPort.position.set(L.islandX + L.islandW * 0.5 + 0.01 * S, islBaseY + 0.12 * S, L.islandZ - 0.56 * S);
    chassisPivot.add(spyFwd, spyPort);
    spyGeo.dispose();

    const mastBaseY = brRoofY + 0.06 * S;
    const mastTopY = mastBaseY + L.mastH;
    const mastCore = markNamedPart(makeMesh('island_main_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.mastH, 0.34 * S, 0.03 * S, 2, 2.4, 0.58)), matHull));
    mastCore.position.set(L.islandX, mastBaseY + L.mastH * 0.5, L.islandZ + 0.06 * S);
    const funnel = makeMesh('island_exhaust_funnel', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.62 * S, 0.58 * S, 0.04 * S, 2, 2.4, 0.84)), matTrim);
    funnel.position.set(L.islandX, mastBaseY + 0.28 * S, L.islandZ - 0.62 * S);
    const yardarm = makeMesh('mast_yardarm', makeRoundedBox(0.92 * S, 0.055 * S, 0.065 * S, 0.014 * S, 1, 2.4), matSteel);
    yardarm.position.set(L.islandX, mastTopY - 0.34 * S, L.islandZ + 0.06 * S);
    const mastBeacon = makeMesh('mast_aviation_beacon', makeSmoothBlob(0.065 * S, { wSeg: 10, hSeg: 8, amp: 0 }), matBeacon, false);
    mastBeacon.position.set(L.islandX, mastTopY + 0.30 * S, L.islandZ + 0.06 * S);
    makeStrutBetween('mast_spire_rod', [L.islandX, mastTopY - 0.06 * S, L.islandZ + 0.06 * S], [L.islandX, mastTopY + 0.28 * S, L.islandZ + 0.06 * S], [0.032 * S, 0.016 * S], matSteel, { embed: 0.03 * S, parent: chassisPivot });
    chassisPivot.add(mastCore, funnel, yardarm, mastBeacon);

    const radarMainPivot = markNamedPart(mountPivotAtLocal('radar_main_pivot', chassisPivot, [L.islandX, mastTopY + 0.04 * S, L.islandZ + 0.06 * S], {
        role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const radarBar = makeMesh('radar_main_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.14 * S, 0.11 * S, 0.022 * S, 2, 2.4)), matSteel);
    const radarPed = makeMesh('radar_main_pedestal', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.4), matTrim);
    radarPed.position.y = -0.06 * S;
    radarMainPivot.add(radarBar, radarPed);

    const radarAftPivot = markNamedPart(mountPivotAtLocal('radar_aft_pivot', chassisPivot, [L.islandX, mastBaseY + 0.64 * S, L.islandZ - 0.62 * S], {
        role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const aftDish = makeMesh('radar_aft_scanner', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.22 * S, 0.10 * S, 0.024 * S, 2, 2.4)), matSteel);
    aftDish.position.y = 0.08 * S;
    radarAftPivot.add(aftDish);

    const ciwsSponson = makeMesh('ciws_sponson_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.22 * S, 0.72 * S, 0.03 * S, 2, 2.4)), matHull);
    ciwsSponson.position.set(L.ciwsX, L.ciwsY, L.ciwsZ);
    chassisPivot.add(ciwsSponson);
    makeStrutBetween('ciws_sponson_brace', [L.ciwsX - 0.42 * S, L.waterlineY + 0.34 * S, L.ciwsZ], [L.ciwsX + 0.12 * S, L.ciwsY - 0.06 * S, L.ciwsZ], 0.055 * S, matTrim, { embed: 0.05 * S, parent: chassisPivot });

    const ciwsTurretPivot = markNamedPart(mountPivotAtLocal('ciws_turret_pivot', chassisPivot, [L.ciwsX, L.ciwsY + 0.12 * S, L.ciwsZ], {
        role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-150, 150] }
    }));
    const ciwsBase = makeMesh('ciws_base_ring', makeRoundedBox(0.32 * S, 0.12 * S, 0.32 * S, 0.03 * S, 2, 2.4), matTrim);
    ciwsBase.position.y = 0.06 * S;
    const domeGeo = makeLatheProfile([[0, 0], [0.13 * S, 0.02 * S], [0.13 * S, 0.34 * S], [0.09 * S, 0.44 * S], [0, 0.48 * S]], 12);
    const ciwsDome = makeMesh('ciws_radome', domeGeo, matJet);
    ciwsDome.position.set(0, 0.12 * S, -0.02 * S);
    domeGeo.dispose();
    ciwsTurretPivot.add(ciwsBase, ciwsDome);

    const ciwsBarrelPivot = markNamedPart(mountPivotAtLocal('ciws_barrel_pivot', ciwsTurretPivot, [0, 0.26 * S, 0.10 * S], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-65, 10] }
    }));
    const gunGeo = makeLatheProfile([[0, 0], [0.05 * S, 0.02 * S], [0.042 * S, 0.42 * S], [0, 0.42 * S]], 10);
    gunGeo.rotateX(Math.PI * 0.5);
    const ciwsBarrel = makeMesh('ciws_rotary_barrel', gunGeo, matSteel);
    ciwsBarrelPivot.add(ciwsBarrel);
    gunGeo.dispose();

    const edgeLightGeo = makeRoundedBox(0.065 * S, 0.055 * S, 0.065 * S, 0.015 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const t = i / 5;
        const lx = (0.86 + t * 0.62) * S;
        const lz = (-L.halfL * 0.82 + t * L.length * 0.54);
        const lamp = makeMesh(`deck_edge_light_${i + 1}`, edgeLightGeo, matDeckLight, false);
        lamp.position.set(lx, L.deckTopY + 0.02 * S, lz);
        chassisPivot.add(lamp);
    }
    edgeLightGeo.dispose();

    if (L.hasDeckJets) {
        const wingPts = [[-0.56 * S, -0.18 * S], [0.56 * S, -0.18 * S], [0.18 * S, 0.36 * S], [-0.18 * S, 0.36 * S]];
        const jetWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
        jetWingGeo.rotateX(Math.PI * 0.5);
        const jetBodyGeo = makeLatheProfile([
            [0, -0.58 * S], [0.095 * S, -0.52 * S], [0.125 * S, -0.05 * S], [0.115 * S, 0.28 * S], [0.06 * S, 0.56 * S], [0, 0.68 * S]
        ], 10, [1.0, 1.0, 0.78]);
        jetBodyGeo.rotateX(Math.PI * 0.5);
        const jetCanopyGeo = makeSmoothBlob(0.08 * S, { wSeg: 10, hSeg: 8, amp: 0, scaleX: 0.72, scaleY: 0.62, scaleZ: 1.95 });
        const jetFinGeo = makeRoundedBox(0.024 * S, 0.20 * S, 0.22 * S, 0.006 * S, 1, 2.4);
        const jetSpots = [
            { tag: 'cat1', x: L.jbdX, z: L.jbdZ + 0.88 * S, rotY: 0 },
            { tag: 'apron1', x: -0.96 * S, z: -3.25 * S, rotY: 0.42 },
            { tag: 'apron2', x: -0.42 * S, z: -4.25 * S, rotY: 0.36 }
        ];
        for (const spot of jetSpots) {
            const jetGrp = markNamedPart(mountPivotAtLocal(`deck_jet_${spot.tag}`, chassisPivot, [spot.x, L.deckTopY + 0.14 * S, spot.z]));
            const jetOff = makeOffsetGroup(jetGrp, `deck_jet_${spot.tag}_off`, { rot: [0, spot.rotY, 0] });
            jetOff.add(makeMesh(`jet_fuselage_${spot.tag}`, jetBodyGeo, matJet));
            const wMesh = makeMesh(`jet_wing_${spot.tag}`, jetWingGeo, matJet);
            wMesh.position.set(0, -0.01 * S, -0.08 * S);
            const cMesh = makeMesh(`jet_canopy_${spot.tag}`, jetCanopyGeo, matGlass, false);
            cMesh.position.set(0, 0.075 * S, 0.18 * S);
            cMesh.userData.aoOccluder = false;
            jetOff.add(wMesh, cMesh);
            for (const sgn of [-1, 1]) {
                const fin = makeMesh(`jet_fin_${spot.tag}_${sgn > 0 ? 'l' : 'r'}`, jetFinGeo, matTrim);
                fin.position.set(sgn * 0.10 * S, 0.10 * S, -0.38 * S);
                fin.rotation.z = -sgn * 0.28;
                jetOff.add(fin);
                makeStrutBetween(`jet_gear_${spot.tag}_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.14 * S, -0.02 * S, -0.10 * S], [sgn * 0.14 * S, -0.14 * S, -0.10 * S], 0.024 * S, matTrim, { embed: 0.01 * S, parent: jetOff });
            }
            makeStrutBetween(`jet_gear_${spot.tag}_f`, [0, -0.02 * S, 0.28 * S], [0, -0.14 * S, 0.28 * S], 0.024 * S, matTrim, { embed: 0.01 * S, parent: jetOff });
        }
        jetWingGeo.dispose();
        jetBodyGeo.dispose();
        jetCanopyGeo.dispose();
        jetFinGeo.dispose();

        const tractorBody = makeMesh('deck_tug_body', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.44 * S, 0.025 * S, 2, 2.4)), matAccent);
        tractorBody.position.set(-0.92 * S, L.deckTopY + 0.10 * S, 0.24 * S);
        const tractorCab = makeMesh('deck_tug_cab', makeRoundedBox(0.20 * S, 0.12 * S, 0.18 * S, 0.018 * S, 1, 2.4), matTrim);
        tractorCab.position.set(-0.92 * S, L.deckTopY + 0.20 * S, 0.18 * S);
        chassisPivot.add(tractorBody, tractorCab);
    }

    addSocket('driver_seat', chassisPivot, [L.islandX, brBotY + 0.14 * S, L.islandZ + 0.18 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', ciwsBarrelPivot, [0, 0, 0.44 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('catapult_launch', chassisPivot, [L.jbdX, L.deckTopY + 0.02 * S, L.jbdZ + 0.90 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_thruster'] });
    addSocket('helipad_spot', chassisPivot, [0.32 * S, L.deckTopY + 0.02 * S, -L.halfL * 0.56], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_carrier_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_carrier_island', type: 'box', parentNode: chassisPivot,
        center: [L.islandX, L.deckTopY + (L.islandBaseH + L.bridgeH) * 0.5, L.islandZ],
        halfExtents: [L.islandW * 0.55, (L.islandBaseH + L.bridgeH) * 0.55, L.islandL * 0.52],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.hullL * 0.78).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            deckWidth: Number(L.deckW.toFixed(4))
        }
    });
}