// Asset: rts_aircraft_carrier | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// RTS naval flagship carrier with angled flight deck, open-pillar bridge island, rotating radar, sliding aircraft elevator, CIWS turret, and modular air wing.

export const meta = {
    id: 'rts_aircraft_carrier',
    name: 'RTS Aircraft Carrier',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['naval_carrier', 'rotary_radar', 'aircraft_elevator', 'defense_turret'],
    sceneTags: ['rts', 'aircraft_carrier', 'naval', 'warship', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'navy_slate', options: ['navy_slate', 'arctic_fleet', 'desert_command'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLength: { type: 'number', group: 'proportion', default: 7.8, min: 6.8, max: 8.8, step: 0.5 },
        airWingCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        elevatorDrop: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fleet Flagship', values: { colorway: 'navy_slate', accentColor: '', deckLength: 7.8, airWingCount: 3, elevatorDrop: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Escort Carrier', values: { colorway: 'arctic_fleet', accentColor: '', deckLength: 6.8, airWingCount: 1, elevatorDrop: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Supercarrier Full Wing', values: { colorway: 'navy_slate', accentColor: '', deckLength: 8.8, airWingCount: 4, elevatorDrop: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Launch', values: { colorway: 'navy_slate', accentColor: '#00E5FF', deckLength: 7.8, airWingCount: 2, elevatorDrop: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Command Reserve Empty', values: { colorway: 'desert_command', accentColor: '#FF9E2C', deckLength: 8.3, airWingCount: 0, elevatorDrop: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_carrier_fighter_jet', 'rts_naval_destroyer', 'rts_coastal_radar_station', 'rts_amphibious_assault_craft'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['navy_slate', 'arctic_fleet', 'desert_command'], 'navy_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 6.8, 8.8, 7.8);
    const airWingCount = clampInt(options.airWingCount, 0, 4, 3);
    const elevatorDrop = clamp(options.elevatorDrop, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLength, airWingCount, elevatorDrop, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        navy_slate: { hull: '#505E70', keel: '#9B3535', deck: '#2E343E', island: '#687688', jet: '#C4CED9', accent: '#E6A82E', glow: '#00E5FF' },
        arctic_fleet: { hull: '#A7B8C8', keel: '#8C3B3B', deck: '#38414D', island: '#CFDCE6', jet: '#DCE6F0', accent: '#FF7A2F', glow: '#38E8FF' },
        desert_command: { hull: '#8B7F6E', keel: '#7A3A2E', deck: '#3A3835', island: '#A69A87', jet: '#CFC6B8', accent: '#F0B429', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.navy_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deckLen: deckLength * S,
        halfDeckL: deckLength * 0.5 * S,
        hullLen: deckLength * 0.92 * S,
        halfHullL: deckLength * 0.46 * S,
        hullW: 1.92 * S,
        deckW: 2.52 * S,
        waterlineY: 0.38 * S,
        deckY: 1.24 * S,
        deckThick: 0.13 * S,
        deckTopY: 1.37 * S,
        islandX: -0.78 * S,
        islandZ: -0.92 * S,
        islandW: 0.56 * S,
        islandL: 1.72 * S,
        islandBaseH: 0.62 * S,
        bridgeH: 0.36 * S,
        mastH: 0.92 * S,
        elevatorX: -1.16 * S,
        elevatorZ: 0.62 * S,
        elevatorW: 0.56 * S,
        elevatorL: 0.88 * S,
        elevatorTravel: 0.48 * S,
        turretX: -0.94 * S,
        turretZ: deckLength * 0.34 * S,
        turretBaseY: 1.26 * S,
        rProp: 0.16 * S,
        rRadar: 0.34 * S,
        rBarrel: 0.022 * S
    });

    const matHull = makeMat('mat_carrier_hull', 'primary_surface', { color: pal.hull, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines' });
    const matKeel = makeMat('mat_carrier_keel', 'primary_surface', { color: pal.keel, roughness: 0.64, metalness: 0.06 });
    const matDeck = makeMat('mat_carrier_deck', 'secondary_trim', { color: pal.deck, roughness: 0.88, metalness: 0.04, microKind: 'panel_lines' });
    const matIsland = makeMat('mat_carrier_island', 'primary_surface', { color: pal.island, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines' });
    const matDark = makeMat('mat_carrier_dark', 'secondary_trim', { color: '#232830', roughness: 0.76, metalness: 0.08, microKind: 'carbon_weave' });
    const matSteel = makeMat('mat_carrier_steel', 'metal_hardware', { color: '#B4C0CC', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matBronze = makeMat('mat_carrier_bronze', 'metal_hardware', { color: '#C99542', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z' });
    const matJet = makeMat('mat_carrier_jet', 'primary_surface', { color: pal.jet, roughness: 0.34, metalness: 0.18 });
    const matAccent = makeMat('mat_carrier_accent', 'cloth_accent', { color: pal.accent, roughness: 0.44, metalness: 0.08 });
    const matGlass = makeMat('mat_carrier_glass', 'glass_clear', { color: '#7EC8E3', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matGlow = makeMat('mat_carrier_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRedNav = makeMat('mat_carrier_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.35, nightEmissive: '#FF3344', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matGreenNav = makeMat('mat_carrier_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.35, nightEmissive: '#00E676', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const matDeckDecal = makeCanvasDecal('mat_carrier_deck_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2F6FA';
        ctx.lineWidth = 8;
        ctx.strokeRect(26, 20, w - 52, h - 40);

        ctx.strokeStyle = '#E6A82E';
        ctx.lineWidth = 10;
        ctx.setLineDash([28, 18]);
        ctx.beginPath();
        ctx.moveTo(w * 0.42, h * 0.94);
        ctx.lineTo(w * 0.42, h * 0.56);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(w * 0.62, h * 0.94);
        ctx.lineTo(w * 0.62, h * 0.58);
        ctx.stroke();

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 14;
        ctx.setLineDash([34, 24]);
        ctx.beginPath();
        ctx.moveTo(w * 0.52, h * 0.06);
        ctx.lineTo(w * 0.80, h * 0.72);
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.strokeStyle = '#E6A82E';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.08);
        ctx.lineTo(w * 0.64, h * 0.74);
        ctx.moveTo(w * 0.68, h * 0.06);
        ctx.lineTo(w * 0.94, h * 0.68);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 76px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('78', w * 0.52, h * 0.86, 150);

        ctx.strokeStyle = '#D9E2EC';
        ctx.lineWidth = 6;
        for (let i = 0; i < 4; i++) {
            const yy = h * (0.14 + i * 0.045);
            ctx.beginPath();
            ctx.moveTo(w * 0.36, yy);
            ctx.lineTo(w * 0.72, yy);
            ctx.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.02, transparent: true });

    const matIslandDecal = makeCanvasDecal('mat_carrier_island_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#E6A82E';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F5F9FC';
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('78', w * 0.5, h * 0.54, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.60, metalness: 0.04, transparent: true });

    const matBridgeHud = makeCanvasDecal('mat_carrier_bridge_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.32, h * 0.5, h * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.32, h * 0.5, h * 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('CIC RADAR', w * 0.58, h * 0.36, w * 0.36);
        ctx.fillText('CVN-78 OK', w * 0.58, h * 0.64, w * 0.36);
    }, {
        width: 256, height: 128, roughness: 0.22, metalness: 0.05, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.2 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.navy_slate;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carrier_hull) matByName.mat_carrier_hull.color.set(p.hull);
        if (matByName.mat_carrier_keel) matByName.mat_carrier_keel.color.set(p.keel);
        if (matByName.mat_carrier_deck) matByName.mat_carrier_deck.color.set(p.deck);
        if (matByName.mat_carrier_island) matByName.mat_carrier_island.color.set(p.island);
        if (matByName.mat_carrier_jet) matByName.mat_carrier_jet.color.set(p.jet);
        if (matByName.mat_carrier_accent) matByName.mat_carrier_accent.color.set(p.accent);
        if (matByName.mat_carrier_glow) {
            matByName.mat_carrier_glow.color.set(gx);
            setDayEmissive(matByName.mat_carrier_glow, gx, 0.32);
            setNightEmissive(matByName.mat_carrier_glow, gx, 1.55);
        }
        if (matByName.mat_carrier_bridge_hud) {
            setDayEmissive(matByName.mat_carrier_bridge_hud, gx, 0.45);
            setNightEmissive(matByName.mat_carrier_bridge_hud, gx, 1.2);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-5, 5] }
    }));

    // 1. Two-Tone Sculpted Naval Hull (Lower Antifouling Keel + Upper Flared Freeboard)
    const makeHullSlice = (wTop, wMid, wBot, yTop, yMid, yBot) => [
        [0, yTop], [-wTop, yTop], [-wMid, yMid], [-wBot, yBot],
        [0, yBot], [wBot, yBot], [wMid, yMid], [wTop, yTop]
    ];

    const zNorms = [-1.0, -0.82, -0.45, 0.10, 0.56, 0.84, 1.0];
    const keelWTop = [0.56, 0.78, 0.90, 0.90, 0.74, 0.38, 0.14];
    const keelWMid = [0.46, 0.70, 0.84, 0.84, 0.64, 0.30, 0.10];
    const keelWBot = [0.30, 0.52, 0.66, 0.66, 0.46, 0.18, 0.05];
    const keelPath = zNorms.map((zn) => [0, 0, zn * L.halfHullL]);
    const keelStations = zNorms.map((zn, idx) => ({
        t: idx / (zNorms.length - 1),
        profile: makeHullSlice(keelWTop[idx] * S, keelWMid[idx] * S, keelWBot[idx] * S, L.waterlineY, L.waterlineY * 0.52, 0)
    }));
    const keelGeo = makeLoftSurface(keelPath, keelStations, { tubularSeg: 20, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    chassisPivot.add(markNamedPart(makeMesh('carrier_lower_keel', keelGeo, matKeel)));
    keelGeo.dispose();

    const hullWTop = [0.80, 0.96, 1.04, 1.04, 0.96, 0.72, 0.42];
    const hullWMid = [0.70, 0.88, 0.98, 0.98, 0.86, 0.56, 0.26];
    const hullWBot = [0.58, 0.80, 0.92, 0.92, 0.76, 0.40, 0.16];
    const upperPath = zNorms.map((zn) => [0, 0, zn * (L.halfHullL + 0.06 * S)]);
    const upperStations = zNorms.map((zn, idx) => ({
        t: idx / (zNorms.length - 1),
        profile: makeHullSlice(hullWTop[idx] * S, hullWMid[idx] * S, hullWBot[idx] * S, L.deckY, (L.deckY + L.waterlineY) * 0.52, L.waterlineY)
    }));
    const upperHullGeo = makeLoftSurface(upperPath, upperStations, { tubularSeg: 22, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    chassisPivot.add(markNamedPart(makeMesh('carrier_upper_hull', upperHullGeo, matHull)));
    upperHullGeo.dispose();

    const bowBulb = makeMesh('carrier_bulbous_bow', makeRoundedBox(0.24 * S, 0.22 * S, 0.44 * S, 0.09 * S, 2, 2.4), matKeel);
    bowBulb.position.set(0, 0.14 * S, L.halfHullL + 0.10 * S);
    const sternBay = makeMesh('stern_transom_bay', makeRecessedPanel(1.06 * S, 0.36 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.012 * S), matDark);
    sternBay.rotation.y = Math.PI;
    sternBay.position.set(0, L.waterlineY + 0.34 * S, -L.halfHullL - 0.04 * S);
    chassisPivot.add(bowBulb, sternBay);

    // 2. Asymmetric Angled Flight Deck (Port +X Landing Sponson, Starboard -X Island Flank)
    const makeDeckSlice = (leftX, rightX, yBot, yTop, bevel) => [
        [rightX + bevel, yTop], [rightX, yTop - bevel], [rightX, yBot + bevel], [rightX + bevel, yBot],
        [leftX - bevel, yBot], [leftX, yBot + bevel], [leftX, yTop - bevel], [leftX - bevel, yTop]
    ];
    const deckZNorms = [-1.0, -0.78, -0.40, 0.08, 0.38, 0.72, 1.0];
    const deckLeftX = [1.06, 1.42, 1.48, 1.40, 1.14, 0.88, 0.74];
    const deckRightX = [-1.02, -1.06, -1.06, -1.08, -1.06, -0.88, -0.74];
    const deckPath = deckZNorms.map((zn) => [0, 0, zn * L.halfDeckL]);
    const deckStations = deckZNorms.map((zn, idx) => ({
        t: idx / (deckZNorms.length - 1),
        profile: makeDeckSlice(deckLeftX[idx] * S, deckRightX[idx] * S, L.deckY, L.deckTopY, 0.025 * S)
    }));
    const deckGeo = makeLoftSurface(deckPath, deckStations, { tubularSeg: 24, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const flightDeckMesh = markNamedPart(makeMesh('carrier_flight_deck', deckGeo, matDeck));
    chassisPivot.add(flightDeckMesh);
    deckGeo.dispose();

    mountSurfaceDecal('flight_deck_markings', flightDeckMesh, matDeckDecal, [L.deckW * 0.74, L.deckLen * 0.88], {
        face: '+y', shape: 'rect', surfaceOffset: 0.005 * S, offsetUV: [0.06 * S, 0], conformToSurface: 'auto', parent: chassisPivot
    });

    // Under-deck structural sponson brackets & catwalks
    const portSponson = makeMesh('port_deck_sponson', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, L.deckLen * 0.44, 0.028 * S, 2, 2.5)), matHull);
    portSponson.position.set(1.16 * S, L.deckY - 0.11 * S, -L.halfDeckL * 0.28);
    const stbdSponson = makeMesh('stbd_deck_sponson', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, L.deckLen * 0.34, 0.024 * S, 2, 2.5)), matHull);
    stbdSponson.position.set(-1.04 * S, L.deckY - 0.10 * S, -L.halfDeckL * 0.42);
    const bowCatwalk = makeMesh('bow_catwalk_lip', makeRoundedBox(1.38 * S, 0.08 * S, 0.16 * S, 0.014 * S, 1, 2.5), matSteel);
    bowCatwalk.position.set(0, L.deckY + 0.02 * S, L.halfDeckL + 0.02 * S);
    const sternCatwalk = makeMesh('stern_catwalk_lip', makeRoundedBox(1.94 * S, 0.09 * S, 0.16 * S, 0.014 * S, 1, 2.5), matSteel);
    sternCatwalk.position.set(0.02 * S, L.deckY + 0.02 * S, -L.halfDeckL - 0.02 * S);
    chassisPivot.add(portSponson, stbdSponson, bowCatwalk, sternCatwalk);

    for (const zFrac of [-0.62, -0.32, 0.02]) {
        makeStrutBetween(`port_sponson_brace_${zFrac.toFixed(2)}`, [0.92 * S, L.deckY - 0.42 * S, zFrac * L.halfDeckL], [1.34 * S, L.deckY + 0.01 * S, zFrac * L.halfDeckL], 0.036 * S, matHull, { embed: 0.03 * S, parent: chassisPivot });
    }

    // Catapult Tracks, Jet Blast Deflectors (JBDs), and Arresting Wires
    for (const [idx, xPos] of [0.22 * S, -0.26 * S].entries()) {
        const catTrack = makeMesh(`catapult_track_${idx + 1}`, makeRoundedBox(0.06 * S, 0.022 * S, L.deckLen * 0.36, 0.006 * S, 1, 2.6), matSteel);
        catTrack.position.set(xPos, L.deckTopY + 0.008 * S, L.halfDeckL * 0.56);
        const jbd = makeMesh(`jet_blast_deflector_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.14 * S, 0.04 * S, 0.008 * S, 1, 2.6)), matAccent);
        jbd.position.set(xPos, L.deckTopY + 0.048 * S, L.halfDeckL * 0.16);
        jbd.rotation.x = -0.58;
        chassisPivot.add(catTrack, jbd);
    }

    for (let i = 0; i < 3; i++) {
        const wire = makeMesh(`arresting_wire_${i + 1}`, makeRoundedBox(1.22 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5), matSteel);
        wire.position.set(0.18 * S, L.deckTopY + 0.006 * S, -L.halfDeckL * (0.76 - i * 0.11));
        wire.rotation.y = 0.18;
        chassisPivot.add(wire);
    }

    // 3. Recessed Starboard Hangar Bay & Sliding Aircraft Elevator (elevator_pivot)
    const hangarRecess = makeMesh('stbd_hangar_bay', makeRecessedPanel(0.24 * S, 0.46 * S, 1.06 * S, 0.06 * S, 0.18 * S, 0.014 * S, { upAxis: '-x' }), matDark);
    hangarRecess.position.set(-0.98 * S, L.deckY - 0.30 * S, L.elevatorZ);
    const hangarLightStrip = makeMesh('hangar_interior_glow', makeRoundedBox(0.03 * S, 0.05 * S, 0.82 * S, 0.008 * S, 1, 2.5), matGlow, false);
    hangarLightStrip.position.set(-1.02 * S, L.deckY - 0.14 * S, L.elevatorZ);
    chassisPivot.add(hangarRecess, hangarLightStrip);

    const elevatorPivot = markNamedPart(mountPivotAtLocal('elevator_pivot', chassisPivot, [L.elevatorX, L.deckY + L.deckThick * 0.5, L.elevatorZ], {
        role: 'aircraft_elevator', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-L.elevatorTravel, 0] }, defaultOpenRatio: 0
    }));
    const elevatorOffset = makeOffsetGroup(elevatorPivot, 'elevator_offset', { pos: [0, -elevatorDrop * L.elevatorTravel, 0] });
    const elevDeck = makeMesh('elevator_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.elevatorW, L.deckThick * 0.86, L.elevatorL, 0.016 * S, 2, 2.5)), matDeck);
    const elevTrim = makeMesh('elevator_safety_rim', makeRoundedBox(L.elevatorW + 0.02 * S, 0.035 * S, L.elevatorL + 0.02 * S, 0.008 * S, 1, 2.5), matAccent);
    elevTrim.position.set(0, -L.deckThick * 0.32, 0);
    const elevUnderframe = makeMesh('elevator_truss_frame', makeRoundedBox(L.elevatorW * 0.82, 0.09 * S, L.elevatorL * 0.82, 0.012 * S, 1, 2.5), matSteel);
    elevUnderframe.position.set(0, -L.deckThick * 0.65, 0);
    elevatorOffset.add(elevDeck, elevTrim, elevUnderframe);

    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`elevator_guide_rail_${sgn > 0 ? 'f' : 'r'}`, makeRoundedBox(0.06 * S, L.elevatorTravel + 0.24 * S, 0.06 * S, 0.01 * S, 1, 2.5), matSteel);
        rail.position.set(-0.96 * S, L.deckY - L.elevatorTravel * 0.45, L.elevatorZ + sgn * (L.elevatorL * 0.48));
        chassisPivot.add(rail);
    }

    // 4. Starboard Island Superstructure (Open-Pillar Glazed Wheelhouse + Phased Array + Rotating Radar)
    const islandGroup = makeGroup('island_superstructure');
    islandGroup.position.set(L.islandX, L.deckTopY - 0.02 * S, L.islandZ);
    chassisPivot.add(islandGroup);

    const islandBase = markNamedPart(makeMesh('island_lower_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.islandW, L.islandBaseH, L.islandL, 0.036 * S, 2, 2.5, 0.92)), matIsland));
    islandBase.position.set(0, L.islandBaseH * 0.5, 0);
    islandGroup.add(islandBase);

    mountSurfaceDecal('island_number_decal', islandBase, matIslandDecal, [0.46 * S, 0.42 * S], {
        face: '+x', shape: 'rect', surfaceOffset: 0.005 * S, offsetUV: [0.22 * S, 0.02 * S], conformToSurface: 'auto', parent: islandGroup
    });

    // Phased-array SPY radar panels on island flanks
    for (const [idx, zOff] of [0.46 * S, -0.44 * S].entries()) {
        const spyPanel = makeMesh(`island_spy_panel_${idx + 1}`, makeRecessedPanel(0.06 * S, 0.24 * S, 0.34 * S, 0.024 * S, 0.022 * S, 0.006 * S, { upAxis: '+x' }), matDark);
        spyPanel.position.set(L.islandW * 0.48, L.islandBaseH * 0.62, zOff);
        islandGroup.add(spyPanel);
    }

    // Open-Pillar 3-Sided Glazed Wheelhouse (aoOccluder = false)
    const bridgeFloorY = L.islandBaseH;
    const bridgeW = L.islandW * 0.94;
    const bridgeL = L.islandL * 0.58;
    const bridgeZ = 0.22 * S;

    const bridgeFloor = makeMesh('bridge_deck_floor', makeRoundedBox(bridgeW, 0.06 * S, bridgeL, 0.012 * S, 1, 2.5), matDark);
    bridgeFloor.position.set(0, bridgeFloorY + 0.02 * S, bridgeZ);
    const bridgeRoof = makeMesh('bridge_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW + 0.10 * S, 0.09 * S, bridgeL + 0.12 * S, 0.018 * S, 2, 2.5)), matIsland);
    bridgeRoof.position.set(0, bridgeFloorY + L.bridgeH + 0.03 * S, bridgeZ);
    const bridgeRearBulkhead = makeMesh('bridge_rear_bulkhead', makeRoundedBox(bridgeW * 0.92, L.bridgeH, 0.10 * S, 0.014 * S, 1, 2.5), matIsland);
    bridgeRearBulkhead.position.set(0, bridgeFloorY + L.bridgeH * 0.5, bridgeZ - bridgeL * 0.46);
    islandGroup.add(bridgeFloor, bridgeRoof, bridgeRearBulkhead);

    // Interior Command Console & Glowing CIC Display
    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(bridgeW * 0.62, 0.14 * S, 0.20 * S, 0.014 * S, 1, 2.5), matDark);
    helmConsole.position.set(0, bridgeFloorY + 0.10 * S, bridgeZ + bridgeL * 0.24);
    const hudPanel = makeMesh('bridge_hud_screen', makeRoundedBox(bridgeW * 0.48, 0.09 * S, 0.024 * S, 0.005 * S, 1, 2.5), matBridgeHud, false);
    hudPanel.position.set(0, bridgeFloorY + 0.18 * S, bridgeZ + bridgeL * 0.20);
    hudPanel.rotation.x = -0.35;
    islandGroup.add(helmConsole, hudPanel);

    // 4 Corner Bridge Pillars + 3-Sided Glazed Windows
    const pillarCoords = [
        [bridgeW * 0.44, bridgeZ + bridgeL * 0.44],
        [-bridgeW * 0.44, bridgeZ + bridgeL * 0.44],
        [bridgeW * 0.44, bridgeZ - bridgeL * 0.40],
        [-bridgeW * 0.44, bridgeZ - bridgeL * 0.40]
    ];
    for (const [idx, [px, pz]] of pillarCoords.entries()) {
        makeStrutBetween(`bridge_pillar_${idx + 1}`, [px, bridgeFloorY + 0.02 * S, pz], [px, bridgeFloorY + L.bridgeH + 0.02 * S, pz], 0.026 * S, matSteel, { embed: 0.02 * S, parent: islandGroup });
    }
    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(bridgeW * 0.84, L.bridgeH * 0.86, 0.022 * S, 0.005 * S, 1, 2.5), matGlass, false);
    frontGlass.position.set(0, bridgeFloorY + L.bridgeH * 0.5, bridgeZ + bridgeL * 0.44);
    frontGlass.userData.aoOccluder = false;
    const portGlass = makeMesh('bridge_glass_port', makeRoundedBox(0.022 * S, L.bridgeH * 0.86, bridgeL * 0.80, 0.005 * S, 1, 2.5), matGlass, false);
    portGlass.position.set(bridgeW * 0.44, bridgeFloorY + L.bridgeH * 0.5, bridgeZ + 0.02 * S);
    portGlass.userData.aoOccluder = false;
    const stbdGlass = makeMesh('bridge_glass_stbd', makeRoundedBox(0.022 * S, L.bridgeH * 0.86, bridgeL * 0.80, 0.005 * S, 1, 2.5), matGlass, false);
    stbdGlass.position.set(-bridgeW * 0.44, bridgeFloorY + L.bridgeH * 0.5, bridgeZ + 0.02 * S);
    stbdGlass.userData.aoOccluder = false;
    islandGroup.add(frontGlass, portGlass, stbdGlass);

    // Exhaust Funnel / Aft Mast Stack on Island
    const funnel = makeMesh('island_aft_stack', bakeConvexEdgeHighlight(makeRoundedBox(L.islandW * 0.72, 0.52 * S, 0.46 * S, 0.032 * S, 2, 2.5, 0.82)), matIsland);
    funnel.position.set(0, bridgeFloorY + 0.24 * S, -0.46 * S);
    const funnelCap = makeMesh('island_stack_vent', makeRoundedBox(L.islandW * 0.56, 0.08 * S, 0.34 * S, 0.014 * S, 1, 2.5), matDark);
    funnelCap.position.set(0, bridgeFloorY + 0.52 * S, -0.46 * S);
    islandGroup.add(funnel, funnelCap);

    // Main Command Mast, Yardarms & Rigging Struts
    const mastBaseY = bridgeFloorY + L.bridgeH + 0.06 * S;
    const mastShaft = makeMesh('island_main_mast', makeRoundedBox(0.14 * S, L.mastH, 0.16 * S, 0.022 * S, 1, 2.5, 0.62), matSteel);
    mastShaft.position.set(0, mastBaseY + L.mastH * 0.5, bridgeZ - 0.06 * S);
    const yardarm = makeMesh('island_mast_yardarm', makeRoundedBox(0.68 * S, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.5), matSteel);
    yardarm.position.set(0, mastBaseY + L.mastH * 0.68, bridgeZ - 0.06 * S);
    const navLightPort = makeMesh('mast_nav_light_port', makeRoundedBox(0.055 * S, 0.055 * S, 0.055 * S, 0.018 * S, 1, 2.5), matRedNav, false);
    navLightPort.position.set(0.34 * S, mastBaseY + L.mastH * 0.68, bridgeZ - 0.06 * S);
    const navLightStbd = makeMesh('mast_nav_light_stbd', makeRoundedBox(0.055 * S, 0.055 * S, 0.055 * S, 0.018 * S, 1, 2.5), matGreenNav, false);
    navLightStbd.position.set(-0.34 * S, mastBaseY + L.mastH * 0.68, bridgeZ - 0.06 * S);
    islandGroup.add(mastShaft, yardarm, navLightPort, navLightStbd);

    makeStrutBetween('mast_rigging_aft_l', [0.16 * S, mastBaseY + 0.02 * S, -0.36 * S], [0.04 * S, mastBaseY + L.mastH * 0.78, bridgeZ - 0.06 * S], 0.018 * S, matSteel, { embed: 0.025 * S, parent: islandGroup });
    makeStrutBetween('mast_rigging_aft_r', [-0.16 * S, mastBaseY + 0.02 * S, -0.36 * S], [-0.04 * S, mastBaseY + L.mastH * 0.78, bridgeZ - 0.06 * S], 0.018 * S, matSteel, { embed: 0.025 * S, parent: islandGroup });

    // Rotating Search Radar Dish (radar_pivot)
    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [
        L.islandX, L.deckTopY - 0.02 * S + mastBaseY + L.mastH + 0.02 * S, L.islandZ + bridgeZ - 0.06 * S
    ], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    }));
    const radarHub = makeMesh('radar_pedestal_hub', makeRoundedBox(0.11 * S, 0.10 * S, 0.11 * S, 0.02 * S, 1, 2.5), matDark);
    const radarBar = makeMesh('radar_array_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rRadar * 2.0, 0.14 * S, 0.075 * S, 0.016 * S, 2, 2.5)), matSteel);
    radarBar.position.set(0, 0.08 * S, -0.02 * S);
    const radarFeed = makeMesh('radar_feed_horn', makeRoundedBox(0.08 * S, 0.06 * S, 0.14 * S, 0.012 * S, 1, 2.5), matAccent);
    radarFeed.position.set(0, 0.08 * S, 0.07 * S);
    radarPivot.add(radarHub, radarBar, radarFeed);

    // 5. Starboard Forward CIWS Defense Turret (turret_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const turretSponson = makeMesh('ciws_sponson_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.20 * S, 0.56 * S, 0.026 * S, 2, 2.5)), matHull);
    turretSponson.position.set(L.turretX, L.turretBaseY - 0.08 * S, L.turretZ);
    const turretPedestalGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.17 * S, 0.12 * S], [0.14 * S, 0.15 * S], [0, 0.15 * S]], 12);
    const turretPedestal = makeMesh('ciws_pedestal', turretPedestalGeo, matDark);
    turretPedestal.position.set(L.turretX, L.turretBaseY + 0.01 * S, L.turretZ);
    chassisPivot.add(turretSponson, turretPedestal);
    turretPedestalGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [L.turretX, L.turretBaseY + 0.15 * S, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const turretBase = makeMesh('ciws_turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.30 * S, 0.024 * S, 2, 2.5)), matIsland);
    turretBase.position.set(0, 0.07 * S, 0);
    const ciwsDomeGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.16 * S], [0.065 * S, 0.24 * S], [0, 0.27 * S]], 12);
    const ciwsDome = makeMesh('ciws_radome_cap', ciwsDomeGeo, matJet);
    ciwsDome.position.set(0, 0.13 * S, -0.02 * S);
    turretPivot.add(turretBase, ciwsDome);
    ciwsDomeGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, 0.12 * S, 0.12 * S], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 8] }
    }));
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'weapon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.07 * S, 0] }
    }));
    const gunReceiver = makeMesh('ciws_gun_receiver', makeRoundedBox(0.14 * S, 0.10 * S, 0.18 * S, 0.014 * S, 1, 2.5), matDark);
    gunReceiver.position.set(0, 0, 0.05 * S);
    recoilPivot.add(gunReceiver);

    const barrelGeo = makeLatheProfile([[0, 0], [L.rBarrel, 0], [L.rBarrel * 0.85, 0.34 * S], [L.rBarrel * 1.15, 0.36 * S], [0, 0.36 * S]], 8);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const barrel = makeMesh(`ciws_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matSteel);
        barrel.position.set(sgn * 0.036 * S, 0, 0.10 * S);
        recoilPivot.add(barrel);
    }
    barrelGeo.dispose();

    // Aft Port VLS Missile Pod (Back-3/4 Focal Detail)
    const vlsPod = makeMesh('aft_vls_launcher_pod', makeRecessedPanel(0.42 * S, 0.18 * S, 0.52 * S, 0.04 * S, 0.05 * S, 0.012 * S, { upAxis: '+y' }), matDark);
    vlsPod.position.set(-0.96 * S, L.deckY + 0.04 * S, -L.halfDeckL * 0.86);
    chassisPivot.add(vlsPod);

    // 6. Twin Underwater Propellers & Articulated Rudders (Back-3/4 & Underside Polish)
    const propHubGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.02 * S], [0.055 * S, 0.14 * S], [0.022 * S, 0.20 * S], [0, 0.21 * S]], 10);
    propHubGeo.rotateX(-Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.055 * S, L.rProp * 0.88, 0.018 * S, 0.006 * S, 1, 2.5);
    bladeGeo.translate(0, L.rProp * 0.52, 0);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const px = sgn * 0.34 * S;
        const py = 0.20 * S;
        const pz = -L.halfHullL + 0.14 * S;

        makeStrutBetween(`prop_shaft_${side}`, [px * 0.85, py + 0.08 * S, pz + 0.52 * S], [px, py, pz], 0.032 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`prop_strut_${side}`, [px * 0.65, py + 0.26 * S, pz + 0.12 * S], [px, py, pz + 0.06 * S], 0.022 * S, matHull, { embed: 0.025 * S, parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${side}_pivot`, chassisPivot, [px, py, pz], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 120, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${side}`, propHubGeo, matBronze));
        for (let b = 0; b < 4; b++) {
            const blade = makeMesh(`prop_blade_${side}_${b + 1}`, bladeGeo, matBronze);
            blade.rotation.z = (b * Math.PI) * 0.5;
            blade.rotation.y = 0.36;
            propPivot.add(blade);
        }

        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${side}_pivot`, chassisPivot, [px, py + 0.06 * S, pz - 0.18 * S], {
            role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const rudderBlade = makeMesh(`rudder_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.24 * S, 0.20 * S, 0.010 * S, 1, 2.5)), matKeel);
        rudderBlade.position.set(0, -0.02 * S, -0.06 * S);
        rudderPivot.add(rudderBlade);
    }
    propHubGeo.dispose();
    bladeGeo.dispose();

    // 7. Deck Perimeter Floodlights & Life-Raft Canisters (Localized Night Accents)
    for (const [idx, zPos] of [-L.halfDeckL * 0.68, -L.halfDeckL * 0.12, L.halfDeckL * 0.42, L.halfDeckL * 0.82].entries()) {
        const portLight = makeMesh(`deck_edge_light_p_${idx + 1}`, makeRoundedBox(0.05 * S, 0.04 * S, 0.08 * S, 0.01 * S, 1, 2.5), matGlow, false);
        portLight.position.set((zPos < 0 ? 1.38 : 0.86) * S, L.deckTopY + 0.015 * S, zPos);
        chassisPivot.add(portLight);
    }
    const raftGeo = makeLatheProfile([[0, 0], [0.045 * S, 0.01 * S], [0.045 * S, 0.13 * S], [0, 0.14 * S]], 8);
    raftGeo.rotateX(Math.PI * 0.5);
    for (const [idx, zOff] of [-0.54, -0.34, 0.18, 0.38].entries()) {
        const raft = makeMesh(`life_raft_canister_${idx + 1}`, raftGeo, matJet);
        raft.position.set(1.06 * S, L.deckY - 0.02 * S, zOff * L.halfDeckL);
        chassisPivot.add(raft);
    }
    raftGeo.dispose();

    // 8. Modular RTS Micro-Fighter Air Wing (airWingCount: 0..4)
    if (airWingCount > 0) {
        const jetSlots = [
            { pos: [0.22 * S, L.deckTopY + 0.055 * S, L.halfDeckL * 0.34], yaw: 0.0 },
            { pos: [-0.26 * S, L.deckTopY + 0.055 * S, L.halfDeckL * 0.50], yaw: 0.0 },
            { pos: [0.76 * S, L.deckTopY + 0.055 * S, -L.halfDeckL * 0.18], yaw: -0.42 },
            { pos: [0.68 * S, L.deckTopY + 0.055 * S, -L.halfDeckL * 0.56], yaw: -0.52 }
        ];
        const jetFuseGeo = makeRoundedBox(0.14 * S, 0.095 * S, 0.68 * S, 0.032 * S, 2, 2.4, 0.72);
        const jetWingGeo = makeRoundedBox(0.58 * S, 0.028 * S, 0.24 * S, 0.008 * S, 1, 2.5);
        const jetCanopyGeo = makeRoundedBox(0.088 * S, 0.068 * S, 0.20 * S, 0.028 * S, 2, 2.4);
        const jetTailGeo = makeRoundedBox(0.024 * S, 0.12 * S, 0.14 * S, 0.006 * S, 1, 2.5);
        const jetSkidGeo = makeRoundedBox(0.14 * S, 0.045 * S, 0.28 * S, 0.01 * S, 1, 2.5);

        for (let i = 0; i < airWingCount; i++) {
            const slot = jetSlots[i];
            const jetGroup = makeGroup(`deck_fighter_${i + 1}`);
            jetGroup.position.set(slot.pos[0], slot.pos[1], slot.pos[2]);
            jetGroup.rotation.y = slot.yaw;

            const fuse = makeMesh(`fighter_${i + 1}_fuselage`, jetFuseGeo, matJet);
            const wings = makeMesh(`fighter_${i + 1}_wings`, jetWingGeo, matJet);
            wings.position.set(0, -0.01 * S, -0.06 * S);
            const canopy = makeMesh(`fighter_${i + 1}_canopy`, jetCanopyGeo, matGlass, false);
            canopy.position.set(0, 0.055 * S, 0.10 * S);
            const skid = makeMesh(`fighter_${i + 1}_gear`, jetSkidGeo, matDark);
            skid.position.set(0, -0.045 * S, -0.02 * S);
            const tailL = makeMesh(`fighter_${i + 1}_tail_l`, jetTailGeo, matAccent);
            tailL.position.set(0.075 * S, 0.06 * S, -0.26 * S);
            tailL.rotation.z = -0.28;
            const tailR = makeMesh(`fighter_${i + 1}_tail_r`, jetTailGeo, matAccent);
            tailR.position.set(-0.075 * S, 0.06 * S, -0.26 * S);
            tailR.rotation.z = 0.28;

            jetGroup.add(fuse, wings, canopy, skid, tailL, tailR);
            chassisPivot.add(jetGroup);
        }
        jetFuseGeo.dispose();
        jetWingGeo.dispose();
        jetCanopyGeo.dispose();
        jetTailGeo.dispose();
        jetSkidGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, [L.islandX, L.deckTopY + L.islandBaseH + 0.08 * S, L.islandZ + 0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.46 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('catapult_launch', chassisPivot, [0.22 * S, L.deckTopY + 0.06 * S, L.halfDeckL - 0.08 * S], [0, 0, 0], { accepts: ['vfx_thruster', 'projectile'] });
    addSocket('helipad_spot', chassisPivot, [0.26 * S, L.deckTopY + 0.02 * S, -L.halfDeckL * 0.54], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([flightDeckMesh], { name: 'col_carrier_deck', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([islandBase, bridgeRoof], { name: 'col_carrier_island', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(chassisPivot, { name: 'col_carrier_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.hullLen * 0.72).toFixed(4)),
            deckLength: Number(L.deckLen.toFixed(4)),
            beamWidth: Number(L.deckW.toFixed(4))
        }
    });
}