// Asset: offshore_oil_rig_platform | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'offshore_oil_rig_platform',
    name: 'Offshore Oil Rig Platform',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'industrial_platform', 'helipad', 'night_beacon'],
    sceneTags: ['offshore', 'oil_rig', 'platform', 'maritime', 'industrial', 'landmark', 'port', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'north_sea_red', options: ['north_sea_red', 'gulf_yellow', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        derrickRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasHelipad: { type: 'boolean', group: 'structure', default: true },
        hasFlareBoom: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'North Sea Deepwater Rig', values: { colorway: 'north_sea_red', accentColor: '', derrickRatio: 1.0, hasHelipad: true, hasFlareBoom: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Wellhead Platform', values: { colorway: 'gulf_yellow', accentColor: '', derrickRatio: 0.85, hasHelipad: false, hasFlareBoom: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Superheavy Production Rig', values: { colorway: 'north_sea_red', accentColor: '', derrickRatio: 1.2, hasHelipad: true, hasFlareBoom: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Arctic Rig', values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', derrickRatio: 1.05, hasHelipad: true, hasFlareBoom: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gulf Helipad Station', values: { colorway: 'gulf_yellow', accentColor: '#00E5FF', derrickRatio: 1.1, hasHelipad: true, hasFlareBoom: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['offshore_supply_vessel', 'offshore_transport_helicopter', 'deepsea_subsea_manifold', 'harbor_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['north_sea_red', 'gulf_yellow', 'arctic_slate'], 'north_sea_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const derrickRatio = clamp(options.derrickRatio, 0.85, 1.2, 1.0);
    const hasHelipad = options.hasHelipad !== undefined ? Boolean(options.hasHelipad) : true;
    const hasFlareBoom = options.hasFlareBoom !== undefined ? Boolean(options.hasFlareBoom) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, derrickRatio, hasHelipad, hasFlareBoom, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        north_sea_red: { hull: '#B93B32', steel: '#3A434E', deck: '#4B535E', safety: '#E6A82E', quarters: '#E6EAEF', glow: '#FF9E2C', flare: '#FF7B29' },
        gulf_yellow: { hull: '#D49A2A', steel: '#37404A', deck: '#4C545E', safety: '#D64836', quarters: '#EDF1F5', glow: '#FFBE42', flare: '#FF842B' },
        arctic_slate: { hull: '#465B73', steel: '#2E3640', deck: '#434C56', safety: '#E8872A', quarters: '#DCE4EC', glow: '#00E5FF', flare: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.north_sea_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pontoonL: 16.4 * S,
        pontoonW: 3.1 * S,
        pontoonH: 1.75 * S,
        pontoonX: 5.2 * S,
        legX: 5.2 * S,
        legZ: 5.2 * S,
        rLeg: 1.05 * S,
        legBotY: 1.55 * S,
        legTopY: 11.25 * S,
        braceMidY: 6.2 * S,
        rRiser: 0.68 * S,
        cellarW: 14.2 * S,
        cellarH: 1.05 * S,
        cellarY: 11.65 * S,
        upperW: 14.8 * S,
        upperH: 0.82 * S,
        upperY: 13.55 * S,
        deckTopY: 13.96 * S,
        quartersX: -3.7 * S,
        quartersZ: 3.4 * S,
        quartersW: 5.2 * S,
        quartersH: 4.1 * S,
        quartersD: 5.4 * S,
        derrickX: 0.9 * S,
        derrickZ: -0.3 * S,
        derrickBaseW: 3.8 * S,
        derrickTopW: 1.45 * S,
        derrickSubH: 1.9 * S,
        derrickH: 11.4 * S * derrickRatio,
        crownH: 1.35 * S,
        rHelipad: 3.35 * S,
        helipadX: 7.4 * S,
        helipadY: 15.8 * S,
        helipadZ: 6.2 * S,
        craneX: 5.4 * S,
        craneZ: -5.1 * S,
        rCranePed: 0.68 * S,
        rSilo: 1.05 * S,
        siloH: 4.2 * S,
        rTank: 0.68 * S,
        tankL: 3.6 * S,
        hasHelipad,
        hasFlareBoom
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matHull = makeMat('mat_rig_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.65,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_rig_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matDeck = makeMat('mat_rig_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.88, metalness: 0.06,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSafety = makeMat('mat_rig_safety', 'secondary_trim', {
        color: pal.safety, roughness: 0.42, metalness: 0.14
    });
    const matQuarters = makeMat('mat_rig_quarters', 'primary_surface', {
        color: pal.quarters, roughness: 0.62, metalness: 0.10,
        microTexture: true, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_rig_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matBeacon = makeMat('mat_rig_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    const matFlare = makeMat('mat_rig_flare', 'emissive_core', {
        color: pal.flare, roughness: 0.18, metalness: 0.04,
        emissive: pal.flare, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: pal.flare, dayEmissiveIntensity: 0.65,
        nightEmissive: pal.flare, nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.north_sea_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rig_hull) matByName.mat_rig_hull.color.set(p.hull);
        if (matByName.mat_rig_steel) matByName.mat_rig_steel.color.set(p.steel);
        if (matByName.mat_rig_deck) matByName.mat_rig_deck.color.set(p.deck);
        if (matByName.mat_rig_safety) matByName.mat_rig_safety.color.set(p.safety);
        if (matByName.mat_rig_quarters) matByName.mat_rig_quarters.color.set(p.quarters);
        if (matByName.mat_rig_beacon) {
            matByName.mat_rig_beacon.color.set(g);
            setDayEmissive(matByName.mat_rig_beacon, g, 0.35);
            setNightEmissive(matByName.mat_rig_beacon, g, 1.75);
        }
        if (matByName.mat_rig_flare) {
            matByName.mat_rig_flare.color.set(p.flare);
            setDayEmissive(matByName.mat_rig_flare, p.flare, 0.65);
            setNightEmissive(matByName.mat_rig_flare, p.flare, 1.85);
        }
    });

    // 1. Subsea Pontoons & Manifold Plinth
    const pontoonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pontoonW, L.pontoonH, L.pontoonL, 0.28 * S, 2, smooth));
    for (const [pi, sx] of [-1, 1].entries()) {
        const ptn = markNamedPart(makeMesh(`rig_pontoon_${pi === 0 ? 'r' : 'l'}`, pontoonGeo, matHull));
        ptn.position.set(sx * L.pontoonX, L.pontoonH * 0.5, 0);
        animGroup.add(ptn);
    }
    pontoonGeo.dispose();

    const crossBeamGeo = makeRoundedBox(L.pontoonX * 2 - L.pontoonW * 0.55, 0.92 * S, 1.15 * S, 0.12 * S, 1, smooth);
    for (const [bi, bz] of [-5.2 * S, 0, 5.2 * S].entries()) {
        const cb = makeMesh(`rig_pontoon_crossbeam_${bi + 1}`, crossBeamGeo, matSteel);
        cb.position.set(0, 0.85 * S, bz);
        animGroup.add(cb);
    }
    crossBeamGeo.dispose();

    const manifold = markNamedPart(makeMesh('rig_subsea_manifold', makeRoundedBox(3.0 * S, 1.45 * S, 3.0 * S, 0.16 * S, 2, smooth), matSteel));
    manifold.position.set(0, 0.725 * S, 0);
    animGroup.add(manifold);

    // 2. Four Main Support Legs, Flanges, Central Riser & K-Bracing
    const legH = L.legTopY - L.legBotY;
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.16, 0], [L.rLeg * 1.16, 0.55 * S],
        [L.rLeg, 0.75 * S], [L.rLeg, legH - 0.65 * S],
        [L.rLeg * 1.14, legH - 0.45 * S], [L.rLeg * 1.14, legH], [0, legH]
    ], lodSeg(12, 8));
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.18, 0], [L.rLeg * 1.18, 0.36 * S], [0, 0.36 * S]
    ], lodSeg(12, 8));
    const legCoords = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [tag, sx, sz] of legCoords) {
        const leg = markNamedPart(makeMesh(`rig_leg_${tag}`, legGeo, matHull));
        leg.position.set(sx * L.legX, L.legBotY, sz * L.legZ);
        animGroup.add(leg);
        for (const [ci, cy] of [L.braceMidY - 0.18 * S, L.legTopY - 1.4 * S].entries()) {
            const col = makeMesh(`rig_leg_collar_${tag}_${ci + 1}`, collarGeo, matSafety);
            col.position.set(sx * L.legX, cy, sz * L.legZ);
            animGroup.add(col);
        }
    }
    legGeo.dispose(); collarGeo.dispose();

    const riserH = L.cellarY - 1.2 * S;
    const riserGeo = makeLatheProfile([
        [0, 0], [L.rRiser * 1.12, 0], [L.rRiser, 0.4 * S],
        [L.rRiser, riserH - 0.35 * S], [L.rRiser * 1.12, riserH], [0, riserH]
    ], lodSeg(10, 8));
    const riser = markNamedPart(makeMesh('rig_central_riser', riserGeo, matSteel));
    riser.position.set(0, 1.2 * S, 0);
    animGroup.add(riser);
    riserGeo.dispose();

    const braceSides = [
        ['front', [-L.legX, L.legZ], [L.legX, L.legZ], 0, 0.10 * S],
        ['back', [-L.legX, -L.legZ], [L.legX, -L.legZ], 0, -0.10 * S],
        ['left', [L.legX, -L.legZ], [L.legX, L.legZ], 0.10 * S, 0],
        ['right', [-L.legX, -L.legZ], [-L.legX, L.legZ], -0.10 * S, 0]
    ];
    for (const [sTag, [xA, zA], [xB, zB], ox, oz] of braceSides) {
        makeStrutBetween(`rig_brace_horiz_${sTag}`, [xA, L.braceMidY, zA], [xB, L.braceMidY, zB], 0.30 * S, matSteel, { embed: 0.14 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`rig_brace_diag_a_${sTag}`, [xA + ox, L.legBotY + 0.8 * S, zA + oz], [xB + ox, L.braceMidY, zB + oz], 0.22 * S, matSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`rig_brace_diag_b_${sTag}`, [xB - ox, L.legBotY + 0.8 * S, zB - oz], [xA - ox, L.braceMidY, zA - oz], 0.22 * S, matSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`rig_brace_upper_${sTag}`, [(xA + xB) * 0.5, L.braceMidY, (zA + zB) * 0.5], [xA, L.legTopY - 0.3 * S, zA], 0.20 * S, matSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
    }

    // 3. Cellar Deck, Inter-Deck Columns & Upper Production Deck
    const cellarDeck = markNamedPart(makeMesh('rig_cellar_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cellarW, L.cellarH, L.cellarW, 0.18 * S, 2, smooth)), matDeck));
    cellarDeck.position.set(0, L.cellarY, 0);
    animGroup.add(cellarDeck);

    const interColGeo = makeRoundedBox(0.75 * S, 1.15 * S, 0.75 * S, 0.08 * S, 1, smooth);
    for (const [icx, icz] of [[-5.6 * S, 5.6 * S], [5.6 * S, 5.6 * S], [-5.6 * S, -5.6 * S], [5.6 * S, -5.6 * S], [0, 5.6 * S], [0, -5.6 * S]]) {
        const ic = makeMesh(`rig_deck_post_${Math.round(icx)}_${Math.round(icz)}`, interColGeo, matSteel);
        ic.position.set(icx, L.cellarY + L.cellarH * 0.5 + 0.55 * S, icz);
        animGroup.add(ic);
    }
    interColGeo.dispose();

    const upperDeck = markNamedPart(makeMesh('rig_upper_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH, L.upperW, 0.16 * S, 2, smooth)), matDeck));
    upperDeck.position.set(0, L.upperY, 0);
    animGroup.add(upperDeck);

    const fasciaH = 0.42 * S;
    const fasciaGeoX = makeRoundedBox(L.upperW + 0.14 * S, fasciaH, 0.22 * S, 0.05 * S, 1, smooth);
    const fasciaGeoZ = makeRoundedBox(0.22 * S, fasciaH, L.upperW - 0.28 * S, 0.05 * S, 1, smooth);
    for (const sz of [-1, 1]) {
        const fx = makeMesh(`rig_deck_fascia_${sz > 0 ? 'f' : 'b'}`, fasciaGeoX, matSafety);
        fx.position.set(0, L.upperY + 0.04 * S, sz * (L.upperW * 0.5 + 0.04 * S));
        animGroup.add(fx);
    }
    for (const sx of [-1, 1]) {
        const fz = makeMesh(`rig_deck_fascia_${sx > 0 ? 'l' : 'r'}`, fasciaGeoZ, matSafety);
        fz.position.set(sx * (L.upperW * 0.5 + 0.04 * S), L.upperY + 0.04 * S, 0);
        animGroup.add(fz);
    }
    fasciaGeoX.dispose(); fasciaGeoZ.dispose();

    // Front Boarding Vestibule & Boat-Landing Platform (+Z)
    const entryAlcove = markNamedPart(makeMesh('rig_boarding_alcove', makeRecessedPanel(2.6 * S, 1.7 * S, 0.72 * S, 0.24 * S, 0.42 * S, 0.05 * S), matSteel));
    entryAlcove.position.set(1.6 * S, L.cellarY + 0.88 * S, L.cellarW * 0.5 + 0.04 * S);
    animGroup.add(entryAlcove);

    const boatLanding = markNamedPart(makeMesh('rig_boat_landing', makeRoundedBox(3.4 * S, 0.46 * S, 2.1 * S, 0.08 * S, 1, smooth), matDeck));
    boatLanding.position.set(1.6 * S, L.braceMidY - 0.1 * S, L.legZ + 1.45 * S);
    animGroup.add(boatLanding);
    makeStrutBetween('rig_boarding_stair_l', [0.85 * S, L.braceMidY + 0.05 * S, L.legZ + 1.3 * S], [0.85 * S, L.cellarY + 0.2 * S, L.cellarW * 0.5 + 0.15 * S], 0.14 * S, matSafety, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('rig_boarding_stair_r', [2.35 * S, L.braceMidY + 0.05 * S, L.legZ + 1.3 * S], [2.35 * S, L.cellarY + 0.2 * S, L.cellarW * 0.5 + 0.15 * S], 0.14 * S, matSafety, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });

    // 4. Accommodation Quarters, Control Bridge & 512px ID Plaque
    const quarters = markNamedPart(makeMesh('rig_quarters_block', bakeConvexEdgeHighlight(makeRoundedBox(L.quartersW, L.quartersH, L.quartersD, 0.18 * S, 2, smooth)), matQuarters));
    quarters.position.set(L.quartersX, L.deckTopY + L.quartersH * 0.5 - 0.04 * S, L.quartersZ);
    animGroup.add(quarters);

    const bridgeH = 1.45 * S;
    const bridge = markNamedPart(makeMesh('rig_control_bridge', makeRoundedBox(L.quartersW - 0.65 * S, bridgeH, L.quartersD - 0.75 * S, 0.14 * S, 2, smooth), matHull));
    bridge.position.set(L.quartersX, L.deckTopY + L.quartersH + bridgeH * 0.5 - 0.08 * S, L.quartersZ - 0.15 * S);
    animGroup.add(bridge);

    const bridgeWinFrame = makeMesh('rig_bridge_window_frame', makeRecessedPanel(3.4 * S, 0.85 * S, 0.36 * S, 0.14 * S, 0.22 * S, 0.04 * S), matSteel);
    bridgeWinFrame.position.set(L.quartersX, L.deckTopY + L.quartersH + bridgeH * 0.52 - 0.08 * S, L.quartersZ - 0.15 * S + (L.quartersD - 0.75 * S) * 0.5 + 0.02 * S);
    animGroup.add(bridgeWinFrame);

    const bridgeGlass = makeMesh('rig_bridge_glass', makeRoundedBox(3.12 * S, 0.58 * S, 0.08 * S, 0.02 * S, 1, smooth), matGlass, false);
    bridgeGlass.position.set(L.quartersX, bridgeWinFrame.position.y, bridgeWinFrame.position.z + 0.04 * S);
    animGroup.add(bridgeGlass);

    const winStripGeo = makeRoundedBox(3.8 * S, 0.34 * S, 0.12 * S, 0.03 * S, 1, smooth);
    for (const [wi, wy] of [1.25 * S, 2.75 * S].entries()) {
        const ws = makeMesh(`rig_quarters_win_${wi + 1}`, winStripGeo, matBeacon, false);
        ws.position.set(L.quartersX, L.deckTopY + wy, L.quartersZ + L.quartersD * 0.5 + 0.02 * S);
        animGroup.add(ws);
    }
    winStripGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_rig_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.safety;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RIG-07 ALPHA', w * 0.5, h * 0.44, w - 64);
        ctx2d.fillStyle = pal.safety;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('DEEPWATER PLATFORM', w * 0.5, h * 0.78, w - 72);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('rig_id_plaque', quarters, matPlaque, [3.6 * S, 1.15 * S], {
        face: '-x', offsetUV: [0, 0.55 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const bridgeTopY = L.deckTopY + L.quartersH + bridgeH - 0.10 * S;
    const radarMast = makeMesh('rig_radar_mast', makeLatheProfile([[0, 0], [0.18 * S, 0], [0.10 * S, 2.4 * S], [0, 2.4 * S]], 8), matSteel);
    radarMast.position.set(L.quartersX - 1.1 * S, bridgeTopY, L.quartersZ - 0.6 * S);
    animGroup.add(radarMast);
    const radarBar = makeMesh('rig_radar_scanner', makeRoundedBox(1.5 * S, 0.24 * S, 0.28 * S, 0.05 * S, 1, smooth), matQuarters);
    radarBar.position.set(L.quartersX - 1.1 * S, bridgeTopY + 2.35 * S, L.quartersZ - 0.6 * S);
    animGroup.add(radarBar);

    const commDome = makeMesh('rig_satcom_radome', new THREE.SphereGeometry(0.58 * S, 10, 8), matQuarters);
    commDome.position.set(L.quartersX + 1.0 * S, bridgeTopY + 0.52 * S, L.quartersZ - 0.7 * S);
    animGroup.add(commDome);

    // 5. Central Drilling Derrick Tower & Crown Block
    const derrickSub = markNamedPart(makeMesh('rig_derrick_substructure', bakeConvexEdgeHighlight(makeRoundedBox(L.derrickBaseW + 0.65 * S, L.derrickSubH, L.derrickBaseW + 0.65 * S, 0.14 * S, 2, smooth)), matSteel));
    derrickSub.position.set(L.derrickX, L.deckTopY + L.derrickSubH * 0.5 - 0.04 * S, L.derrickZ);
    animGroup.add(derrickSub);

    const dBotY = L.deckTopY + L.derrickSubH - 0.08 * S;
    const dTopY = dBotY + L.derrickH;
    const halfBot = L.derrickBaseW * 0.5;
    const halfTop = L.derrickTopW * 0.5;

    for (const [dTag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        makeStrutBetween(
            `rig_derrick_chord_${dTag}`,
            [L.derrickX + sx * halfBot, dBotY, L.derrickZ + sz * halfBot],
            [L.derrickX + sx * halfTop, dTopY, L.derrickZ + sz * halfTop],
            [0.24 * S, 0.16 * S],
            matHull,
            { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const tiers = 4;
    for (let ti = 0; ti < tiers; ti++) {
        const t0 = ti / tiers;
        const t1 = (ti + 1) / tiers;
        const y0 = dBotY + L.derrickH * t0;
        const y1 = dBotY + L.derrickH * t1;
        const hw0 = halfBot + (halfTop - halfBot) * t0;
        const hw1 = halfBot + (halfTop - halfBot) * t1;
        const girtW = hw1 * 2 + 0.24 * S;
        const girt = makeMesh(`rig_derrick_girt_${ti + 1}`, makeRoundedBox(girtW, 0.24 * S, girtW, 0.05 * S, 1, smooth), matSteel);
        girt.position.set(L.derrickX, y1, L.derrickZ);
        animGroup.add(girt);

        const dir = ti % 2 === 0 ? 1 : -1;
        makeStrutBetween(`rig_derrick_diag_f_${ti + 1}`, [L.derrickX - dir * hw0, y0, L.derrickZ + hw0], [L.derrickX + dir * hw1, y1, L.derrickZ + hw1], 0.11 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`rig_derrick_diag_b_${ti + 1}`, [L.derrickX + dir * hw0, y0, L.derrickZ - hw0], [L.derrickX - dir * hw1, y1, L.derrickZ - hw1], 0.11 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`rig_derrick_diag_l_${ti + 1}`, [L.derrickX + hw0, y0, L.derrickZ - dir * hw0], [L.derrickX + hw1, y1, L.derrickZ + dir * hw1], 0.11 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`rig_derrick_diag_r_${ti + 1}`, [L.derrickX - hw0, y0, L.derrickZ + dir * hw0], [L.derrickX - hw1, y1, L.derrickZ - dir * hw1], 0.11 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
    }

    const drillPipeGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, L.derrickH + 0.4 * S], [0, L.derrickH + 0.4 * S]], 8);
    const drillPipe = makeMesh('rig_drill_string', drillPipeGeo, matSafety);
    drillPipe.position.set(L.derrickX, dBotY - 0.1 * S, L.derrickZ);
    animGroup.add(drillPipe);
    drillPipeGeo.dispose();

    const crownBlock = markNamedPart(makeMesh('rig_crown_block', bakeConvexEdgeHighlight(makeRoundedBox(L.derrickTopW + 0.55 * S, L.crownH, L.derrickTopW + 0.55 * S, 0.12 * S, 2, smooth)), matSafety));
    crownBlock.position.set(L.derrickX, dTopY + L.crownH * 0.5 - 0.06 * S, L.derrickZ);
    animGroup.add(crownBlock);

    const crownTopY = dTopY + L.crownH - 0.06 * S;
    const mastPole = makeMesh('rig_beacon_mast', makeLatheProfile([[0, 0], [0.12 * S, 0], [0.08 * S, 1.35 * S], [0, 1.35 * S]], 8), matSteel);
    mastPole.position.set(L.derrickX, crownTopY - 0.05 * S, L.derrickZ);
    animGroup.add(mastPole);

    const avBeacon = markNamedPart(makeMesh('rig_aviation_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matBeacon, false));
    avBeacon.position.set(L.derrickX, crownTopY + 1.35 * S, L.derrickZ);
    animGroup.add(avBeacon);

    // 6. Process Equipment: Twin Mud Silos, Horizontal Separators & Piping
    const siloGeo = makeLatheProfile([
        [0, 0], [L.rSilo, 0], [L.rSilo, L.siloH * 0.84],
        [L.rSilo * 0.72, L.siloH * 0.94], [L.rSilo * 0.35, L.siloH], [0, L.siloH]
    ], lodSeg(12, 8));
    for (const [si, sx] of [-5.2 * S, -2.7 * S].entries()) {
        const silo = markNamedPart(makeMesh(`rig_mud_silo_${si + 1}`, siloGeo, matQuarters));
        silo.position.set(sx, L.deckTopY - 0.04 * S, -4.6 * S);
        animGroup.add(silo);
    }
    siloGeo.dispose();

    const siloBridge = makeMesh('rig_silo_catwalk', makeRoundedBox(3.4 * S, 0.24 * S, 0.95 * S, 0.04 * S, 1, smooth), matSafety);
    siloBridge.position.set(-3.95 * S, L.deckTopY + L.siloH * 0.86, -4.6 * S);
    animGroup.add(siloBridge);

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.55, 0.14 * S], [L.rTank, 0.38 * S],
        [L.rTank, L.tankL - 0.38 * S], [L.rTank * 0.55, L.tankL - 0.14 * S], [0, L.tankL]
    ], lodSeg(10, 8));
    tankGeo.rotateZ(-Math.PI * 0.5);
    const cradleGeo = makeRoundedBox(0.32 * S, 0.65 * S, 1.15 * S, 0.05 * S, 1, smooth);
    for (const [ti, tz] of [-1.8 * S, -3.5 * S].entries()) {
        const tank = makeMesh(`rig_separator_vessel_${ti + 1}`, tankGeo, matHull);
        tank.position.set(3.2 * S, L.deckTopY + L.rTank + 0.28 * S, tz);
        animGroup.add(tank);
        for (const cx of [3.9 * S, 6.1 * S]) {
            const cr = makeMesh(`rig_tank_cradle_${ti + 1}_${Math.round(cx)}`, cradleGeo, matSteel);
            cr.position.set(cx, L.deckTopY + 0.30 * S, tz);
            animGroup.add(cr);
        }
    }
    tankGeo.dispose(); cradleGeo.dispose();

    const pipeGeo = makeTaperedTube([
        [-2.7 * S, L.deckTopY + 1.8 * S, -4.6 * S],
        [-0.8 * S, L.deckTopY + 1.8 * S, -4.6 * S],
        [-0.8 * S, L.deckTopY + 1.8 * S, -1.6 * S],
        [0.4 * S, L.deckTopY + 1.8 * S, -1.6 * S]
    ], 0.20 * S, 16, 8);
    animGroup.add(makeMesh('rig_process_manifold_pipe', pipeGeo, matSafety));
    pipeGeo.dispose();

    // 7. Pedestal Lattice Crane (+X, -Z) & Lifeboat Davit (+Z)
    const cranePedH = 2.6 * S;
    const cranePedGeo = makeLatheProfile([[0, 0], [L.rCranePed * 1.18, 0], [L.rCranePed, 0.4 * S], [L.rCranePed, cranePedH], [0, cranePedH]], 10);
    const cranePed = markNamedPart(makeMesh('rig_crane_pedestal', cranePedGeo, matSteel));
    cranePed.position.set(L.craneX, L.deckTopY - 0.04 * S, L.craneZ);
    animGroup.add(cranePed);
    cranePedGeo.dispose();

    const craneCabY = L.deckTopY + cranePedH + 0.65 * S;
    const craneCab = markNamedPart(makeMesh('rig_crane_cab', makeRoundedBox(1.85 * S, 1.45 * S, 2.15 * S, 0.14 * S, 2, smooth), matSafety));
    craneCab.position.set(L.craneX, craneCabY, L.craneZ);
    animGroup.add(craneCab);

    const boomTip = [L.craneX + 3.6 * S, craneCabY + 5.8 * S, L.craneZ + 3.2 * S];
    makeStrutBetween('rig_crane_boom_l', [L.craneX - 0.35 * S, craneCabY + 0.2 * S, L.craneZ + 0.4 * S], boomTip, [0.16 * S, 0.11 * S], matSafety, { embed: 0.10 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('rig_crane_boom_r', [L.craneX + 0.35 * S, craneCabY + 0.2 * S, L.craneZ - 0.4 * S], boomTip, [0.16 * S, 0.11 * S], matSafety, { embed: 0.10 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('rig_crane_hoist_cable', boomTip, [boomTip[0], boomTip[1] - 3.2 * S, boomTip[2]], 0.05 * S, matSteel, { embed: 0.04 * S, radialSeg: 6, parent: animGroup });

    const hookBlock = makeMesh('rig_crane_hook_block', makeRoundedBox(0.55 * S, 0.72 * S, 0.42 * S, 0.08 * S, 1, smooth), matHull);
    hookBlock.position.set(boomTip[0], boomTip[1] - 3.45 * S, boomTip[2]);
    animGroup.add(hookBlock);

    const lifeboat = markNamedPart(makeMesh('rig_lifeboat_pod', makeRoundedBox(2.4 * S, 1.05 * S, 1.15 * S, 0.34 * S, 2, smooth), matSafety));
    lifeboat.position.set(4.5 * S, L.deckTopY + 0.88 * S, L.upperW * 0.5 + 0.22 * S);
    animGroup.add(lifeboat);
    makeStrutBetween('rig_lifeboat_davit_l', [3.6 * S, L.deckTopY, L.upperW * 0.5 - 0.4 * S], [3.6 * S, L.deckTopY + 1.15 * S, L.upperW * 0.5 + 0.25 * S], 0.12 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('rig_lifeboat_davit_r', [5.4 * S, L.deckTopY, L.upperW * 0.5 - 0.4 * S], [5.4 * S, L.deckTopY + 1.15 * S, L.upperW * 0.5 + 0.25 * S], 0.12 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });

    // 8. Optional Cantilevered Octagonal Helipad (+X, +Z)
    if (L.hasHelipad) {
        const padH = 0.44 * S;
        const padGeo = makeLatheProfile([
            [0, 0], [L.rHelipad * 0.92, 0], [L.rHelipad, padH * 0.35],
            [L.rHelipad, padH], [0, padH]
        ], 8);
        const helipad = markNamedPart(makeMesh('rig_helipad_deck', padGeo, matDeck));
        helipad.position.set(L.helipadX, L.helipadY, L.helipadZ);
        animGroup.add(helipad);
        padGeo.dispose();

        makeStrutBetween('rig_helipad_strut_1', [L.upperW * 0.46, L.upperY - 0.2 * S, L.upperW * 0.32], [L.helipadX - 0.9 * S, L.helipadY + 0.12 * S, L.helipadZ - 0.6 * S], 0.24 * S, matSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('rig_helipad_strut_2', [L.upperW * 0.32, L.upperY - 0.2 * S, L.upperW * 0.46], [L.helipadX - 0.6 * S, L.helipadY + 0.12 * S, L.helipadZ - 0.9 * S], 0.24 * S, matSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('rig_helipad_strut_3', [L.upperW * 0.45, L.cellarY + 0.1 * S, L.upperW * 0.45], [L.helipadX + 0.4 * S, L.helipadY + 0.12 * S, L.helipadZ + 0.4 * S], 0.26 * S, matHull, { embed: 0.14 * S, radialSeg: 8, parent: animGroup });

        const matHeliDecal = makeCanvasDecal('mat_rig_helipad_h', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#38414B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#F2B830';
            ctx2d.lineWidth = 26;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.fillRect(w * 0.31, h * 0.26, w * 0.09, h * 0.48);
            ctx2d.fillRect(w * 0.60, h * 0.26, w * 0.09, h * 0.48);
            ctx2d.fillRect(w * 0.31, h * 0.45, w * 0.38, h * 0.10);
        }, { size: 512, clipCircle: true, dayEmissive: '#F2B830', dayEmissiveIntensity: 0.12, nightEmissive: '#F2B830', nightEmissiveIntensity: 0.72 });

        const decalDiam = L.rHelipad * 1.72;
        mountSurfaceDecal('rig_helipad_marking', helipad, matHeliDecal, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.022 * S, parent: animGroup
        });

        const heliLightGeo = new THREE.SphereGeometry(0.16 * S, 8, 6);
        for (const [lx, lz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const hl = makeMesh(`rig_helipad_light_${lx}_${lz}`, heliLightGeo, matBeacon, false);
            hl.position.set(L.helipadX + lx * (L.rHelipad * 0.88), L.helipadY + padH + 0.12 * S, L.helipadZ + lz * (L.rHelipad * 0.88));
            animGroup.add(hl);
        }
        heliLightGeo.dispose();

        addSocket('top_stack', animGroup, [L.helipadX, L.helipadY + padH + 0.05 * S, L.helipadZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    }

    // 9. Optional Angled Gas Flare Boom (-X, -Z)
    let flareTipPos = [L.derrickX, crownTopY + 0.2 * S, L.derrickZ];
    if (L.hasFlareBoom) {
        const boomBaseA = [-L.upperW * 0.45, L.deckTopY + 0.35 * S, -L.upperW * 0.45];
        const boomBaseB = [-L.upperW * 0.45, L.deckTopY + 2.2 * S, -L.upperW * 0.32];
        const boomEnd = [-L.upperW * 0.45 - 5.6 * S, L.deckTopY + 7.2 * S, -L.upperW * 0.45 - 4.8 * S];

        makeStrutBetween('rig_flare_boom_lower', boomBaseA, boomEnd, [0.22 * S, 0.14 * S], matSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('rig_flare_boom_upper', boomBaseB, boomEnd, [0.16 * S, 0.12 * S], matSteel, { embed: 0.12 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween('rig_flare_boom_tie', [-L.upperW * 0.45 - 2.6 * S, L.deckTopY + 3.6 * S, -L.upperW * 0.45 - 2.2 * S], [-L.upperW * 0.45 - 2.4 * S, L.deckTopY + 4.8 * S, -L.upperW * 0.45 - 2.0 * S], 0.11 * S, matSafety, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });

        const nozzleGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.34 * S, 1.2 * S], [0.22 * S, 1.2 * S], [0, 1.2 * S]], 8);
        const nozzle = markNamedPart(makeMesh('rig_flare_nozzle', nozzleGeo, matSteel));
        nozzle.position.set(boomEnd[0], boomEnd[1] - 0.1 * S, boomEnd[2]);
        animGroup.add(nozzle);
        nozzleGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0], [0.26 * S, 0.25 * S], [0.34 * S, 0.72 * S], [0.16 * S, 1.45 * S], [0, 1.85 * S]
        ], 8);
        const flame = makeMesh('rig_flare_flame', flameGeo, matFlare, false);
        flame.position.set(boomEnd[0], boomEnd[1] + 1.05 * S, boomEnd[2]);
        animGroup.add(flame);
        flameGeo.dispose();

        flareTipPos = [boomEnd[0], boomEnd[1] + 1.15 * S, boomEnd[2]];
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [1.6 * S, L.braceMidY + 0.18 * S, L.legZ + 2.55 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.derrickX, crownTopY + 1.65 * S, L.derrickZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_exhaust', animGroup, flareTipPos, [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });
    addSocket('pipe_port_1', animGroup, [0, 0.72 * S, 1.55 * S], [0, 0, 0], { accepts: ['pipe_port'] });

    addCollider({
        name: 'col_rig_substructure',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.legTopY * 0.5, 0],
        halfExtents: [L.pontoonX + L.pontoonW * 0.5, L.legTopY * 0.5, L.pontoonL * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rig_deck_superstructure',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.cellarY + 3.2 * S, 0],
        halfExtents: [L.upperW * 0.52, 4.2 * S, L.upperW * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rig_derrick_tower',
        type: 'box',
        parentNode: animGroup,
        center: [L.derrickX, dBotY + (L.derrickH + L.crownH) * 0.5, L.derrickZ],
        halfExtents: [L.derrickBaseW * 0.52, (L.derrickH + L.crownH) * 0.5, L.derrickBaseW * 0.52],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}