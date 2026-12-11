// Asset: airport_tower_cab | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama + rooftop radar_rotor_pivot
// Proportions: 24–34m cantilevered ATC observation cab, flared octagonal collar & apron plinth

export const meta = {
    id: 'airport_tower_cab',
    name: 'Airport Control Tower Cab',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'radar_sweep'],
    sceneTags: ['airport', 'tower', 'atc', 'cab', 'aviation', 'radar', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aviation_white', options: ['aviation_white', 'nordic_slate', 'coastal_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasRadome: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'International ATC Tower',
            values: { colorway: 'aviation_white', accentColor: '', spireRatio: 1.0, hasRadome: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Regional Airfield Cab',
            values: { colorway: 'coastal_amber', accentColor: '', spireRatio: 0.85, hasRadome: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Hub Mega Control Tower',
            values: { colorway: 'aviation_white', accentColor: '', spireRatio: 1.15, hasRadome: true, hasFloodlights: true, nightMode: false, scale: 1.06 }
        },
        night_or_state: {
            label: 'Night Runway Ops',
            values: { colorway: 'nordic_slate', accentColor: '#00E5FF', spireRatio: 1.05, hasRadome: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Nordic Minimalist Tower',
            values: { colorway: 'nordic_slate', accentColor: '#FF9E2C', spireRatio: 0.95, hasRadome: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_baggage_tug', 'airport_jet_bridge', 'airport_runway_fire_truck', 'airport_hangar_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        mountPivotAtLocal, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aviation_white', 'nordic_slate', 'coastal_amber'], 'aviation_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const hasRadome = options.hasRadome !== undefined ? Boolean(options.hasRadome) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasRadome, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aviation_white: { concrete: '#E6E9EE', asphalt: '#3A414A', steel: '#B8C4D0', stripe: '#E05A2B', glass: '#6EC5E9', beacon: '#FF4B3E', consoleGlow: '#00E5FF' },
        nordic_slate: { concrete: '#4C5666', asphalt: '#282E38', steel: '#C2CDD8', stripe: '#2F6FD6', glass: '#7BD3F5', beacon: '#FF6B4A', consoleGlow: '#00E5FF' },
        coastal_amber: { concrete: '#DFD7C8', asphalt: '#44484F', steel: '#A8B5C2', stripe: '#D9822B', glass: '#7BC9E6', beacon: '#FF5A36', consoleGlow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.aviation_white;
    const consoleHex = resolveHex(accentColor, pal.consoleGlow);
    const beaconHex = pal.beacon;

    const L = strictLayout({
        S,
        spireRatio,
        hasRadome,
        hasFloodlights,
        stepW: 12.6 * S,
        stepH: 0.34 * S,
        plinthW: 11.4 * S,
        plinthH: 0.80 * S,
        bunkerW: 8.6 * S,
        bunkerD: 8.6 * S,
        bunkerH: 3.45 * S,
        shaftW: 4.35 * S,
        shaftH: 14.9 * S * spireRatio,
        collarH: 1.95 * S,
        rCollarBot: 2.65 * S,
        rCollarTop: 4.35 * S,
        rCatwalk: 5.15 * S,
        catwalkH: 0.34 * S,
        cabSillH: 0.62 * S,
        rCabBot: 3.95 * S,
        rCabTop: 4.65 * S,
        cabGlassH: 2.85 * S,
        cabRoofH: 0.72 * S,
        rCabRoof: 5.25 * S,
        penthouseW: 4.2 * S,
        penthouseH: 1.05 * S,
        rRadome: 0.98 * S,
        mastH: 3.25 * S
    });

    const matConcrete = makeMat('mat_atc_concrete', 'primary_surface', {
        color: pal.concrete, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matAsphalt = makeMat('mat_atc_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.90, metalness: 0.03, microKind: 'stone'
    });
    const matSteel = makeMat('mat_atc_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_atc_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.42, metalness: 0.08
    });
    const matGlass = makeMat('mat_atc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_atc_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.40,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.75
    });
    const matConsole = makeMat('mat_atc_console_glow', 'emissive_core', {
        color: consoleHex, roughness: 0.14, metalness: 0.08,
        emissive: consoleHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: consoleHex, dayEmissiveIntensity: 0.28,
        nightEmissive: consoleHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aviation_white;
        const cGlow = rHex(applied.accentColor, p.consoleGlow);
        if (matByName.mat_atc_concrete) matByName.mat_atc_concrete.color.set(p.concrete);
        if (matByName.mat_atc_asphalt) matByName.mat_atc_asphalt.color.set(p.asphalt);
        if (matByName.mat_atc_steel) matByName.mat_atc_steel.color.set(p.steel);
        if (matByName.mat_atc_stripe) matByName.mat_atc_stripe.color.set(p.stripe);
        if (matByName.mat_atc_glass) matByName.mat_atc_glass.color.set(p.glass);
        if (matByName.mat_atc_beacon) {
            matByName.mat_atc_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_atc_beacon, p.beacon, 0.40);
            setNightEmissive(matByName.mat_atc_beacon, p.beacon, 1.75);
        }
        if (matByName.mat_atc_console_glow) {
            matByName.mat_atc_console_glow.color.set(cGlow);
            setDayEmissive(matByName.mat_atc_console_glow, cGlow, 0.28);
            setNightEmissive(matByName.mat_atc_console_glow, cGlow, 1.50);
        }
    });

    // 1. Apron Plinth & Operations Base Bunker
    const apronStep = makeMesh('tower_apron_step', makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.08 * S, 1, 2.5), matConcrete);
    apronStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(apronStep);

    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.12 * S, 2, 2.5), matAsphalt));
    plinth.position.set(0, L.stepH + L.plinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth);
    const plinthTopY = L.stepH + L.plinthH - 0.02 * S;

    const bunker = markNamedPart(makeMesh('tower_bunker_body', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.14 * S, 2, 2.5, 0.94)), matConcrete));
    bunker.position.set(0, plinthTopY + L.bunkerH * 0.5 - 0.03 * S, 0);
    animGroup.add(bunker);
    const bunkerTopY = plinthTopY + L.bunkerH - 0.03 * S;

    const bunkerCornice = makeMesh('tower_bunker_cornice', makeRoundedBox(L.bunkerW + 0.34 * S, 0.32 * S, L.bunkerD + 0.34 * S, 0.07 * S, 1, 2.5), matStripe);
    bunkerCornice.position.set(0, bunkerTopY - 0.08 * S, 0);
    animGroup.add(bunkerCornice);

    const pilGeo = makeRoundedBox(0.62 * S, L.bunkerH - 0.24 * S, 0.62 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`tower_bunker_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matAsphalt);
            pil.position.set(sx * (L.bunkerW * 0.46), plinthTopY + L.bunkerH * 0.5 - 0.05 * S, sz * (L.bunkerD * 0.46));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    const entryPortal = markNamedPart(makeMesh('tower_entry_vestibule', makeRecessedPanel(2.6 * S, 2.15 * S, 0.72 * S, 0.28 * S, 0.44 * S, 0.05 * S), matAsphalt));
    entryPortal.position.set(0, plinthTopY + 1.06 * S, L.bunkerD * 0.5 + 0.18 * S);
    animGroup.add(entryPortal);

    const entryCanopy = makeMesh('tower_entry_canopy', makeRoundedBox(3.4 * S, 0.24 * S, 1.35 * S, 0.06 * S, 1, 2.5), matSteel);
    entryCanopy.position.set(0, plinthTopY + 2.34 * S, L.bunkerD * 0.5 + 0.52 * S);
    animGroup.add(entryCanopy);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `tower_entry_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.45 * S, plinthTopY + 2.28 * S, L.bunkerD * 0.5 + 1.02 * S],
            [sx * 1.45 * S, plinthTopY + 2.95 * S, L.bunkerD * 0.5 - 0.08 * S],
            0.055 * S, matSteel, { embed: 0.05 * S, parent: animGroup }
        );
    }

    const matSign = makeCanvasDecal('mat_atc_sign_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(28, 30, 18, h - 60);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TWR 01 // ATC OPS', 64, h * 0.42, w - 92);
        ctx2d.fillStyle = consoleHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('RWY 09L - 27R  FREQ 118.70', 64, h * 0.74, w - 92);
    }, {
        width: 512, height: 192,
        dayEmissive: consoleHex, dayEmissiveIntensity: 0.22,
        nightEmissive: consoleHex, nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('tower_sign_plaque', bunker, matSign, [3.1 * S, 0.88 * S], {
        face: '+z', offsetUV: [0, 1.12 * S], surfaceOffset: 0.025 * S, parent: animGroup
    });

    // Asymmetric Side Utility Substation on -X
    const hvacPod = makeMesh('tower_hvac_substation', makeRoundedBox(1.45 * S, 1.85 * S, 2.85 * S, 0.10 * S, 1, 2.5), matAsphalt);
    placeOnPlinth(hvacPod, plinth, { xRatio: -0.82, zRatio: -0.10, margin: 0.20 * S, embed: 0.04 * S });
    animGroup.add(hvacPod);

    const hvacGrille = makeMesh('tower_hvac_grille', makeRecessedPanel(0.28 * S, 1.15 * S, 1.85 * S, 0.12 * S, 0.14 * S, 0.03 * S, { upAxis: '-x' }), matSteel);
    hvacGrille.position.set(hvacPod.position.x - 0.70 * S, hvacPod.position.y + 0.08 * S, hvacPod.position.z);
    animGroup.add(hvacGrille);

    // 2. Tapered Concrete Shaft + Asymmetric Express Elevator Core
    const shaftBaseY = bunkerTopY - 0.04 * S;
    const shaft = markNamedPart(makeMesh('tower_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.16 * S, 2, 2.55, 0.78)), matConcrete));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);
    const shaftTopY = shaftBaseY + L.shaftH;

    const ribGeo = makeRoundedBox(0.36 * S, L.shaftH * 0.92, 0.28 * S, 0.05 * S, 1, 2.5, 0.78);
    for (const [ri, rx, rz, ry] of [
        [1, 0, L.shaftW * 0.45, 0],
        [2, 0, -L.shaftW * 0.45, Math.PI],
        [3, L.shaftW * 0.45, 0, Math.PI * 0.5],
        [4, -L.shaftW * 0.45, 0, -Math.PI * 0.5]
    ]) {
        const rib = makeMesh(`tower_shaft_rib_${ri}`, ribGeo, matAsphalt);
        rib.position.set(rx, shaftBaseY + L.shaftH * 0.47, rz);
        rib.rotation.y = ry;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const bandGeo = makeRoundedBox(1, 0.30 * S, 1, 0.06 * S, 1, 2.5);
    for (let bi = 1; bi <= 4; bi++) {
        const t = bi / 5;
        const bw = L.shaftW * (1 - 0.22 * t) + 0.28 * S;
        const band = makeMesh(`tower_shaft_band_${bi}`, bandGeo, bi === 4 ? matStripe : matSteel);
        band.scale.set(bw, 1, bw);
        band.position.set(0, shaftBaseY + L.shaftH * t, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const slitGeo = makeRoundedBox(0.42 * S, 1.10 * S, 0.16 * S, 0.04 * S, 1, 2.5);
    for (let wi = 0; wi < 4; wi++) {
        const t = 0.16 + wi * 0.21;
        const wy = shaftBaseY + L.shaftH * t;
        const wz = L.shaftW * 0.5 * (1 - 0.22 * t) + 0.06 * S;
        const slit = makeMesh(`tower_stair_slit_${wi + 1}`, slitGeo, matConsole, false);
        slit.position.set(0, wy, wz);
        animGroup.add(slit);
    }
    slitGeo.dispose();

    // Hero Asymmetric Glazed Elevator Core on +X Flank
    const elevH = L.shaftH * 0.95;
    const elevX = L.shaftW * 0.54;
    const elevCore = markNamedPart(makeMesh('tower_elev_core', makeRoundedBox(1.18 * S, elevH, 1.55 * S, 0.10 * S, 1, 2.5), matAsphalt));
    elevCore.position.set(elevX, shaftBaseY + elevH * 0.5, 0);
    animGroup.add(elevCore);

    const elevGlass = makeMesh('tower_elev_glass', makeRoundedBox(0.18 * S, elevH * 0.86, 0.92 * S, 0.04 * S, 1, 2.5), matGlass, false);
    elevGlass.position.set(elevX + 0.56 * S, shaftBaseY + elevH * 0.5, 0);
    animGroup.add(elevGlass);

    const elevCap = makeMesh('tower_elev_cap', makeRoundedBox(1.38 * S, 0.36 * S, 1.72 * S, 0.06 * S, 1, 2.5), matStripe);
    elevCap.position.set(elevX, shaftBaseY + elevH + 0.12 * S, 0);
    animGroup.add(elevCap);

    for (let eb = 0; eb < 3; eb++) {
        const by = shaftBaseY + elevH * (0.24 + eb * 0.28);
        makeStrutBetween(
            `tower_elev_brace_${eb + 1}`,
            [L.shaftW * 0.35, by, 0],
            [elevX, by, 0],
            0.14 * S, matSteel, { embed: 0.08 * S, parent: animGroup }
        );
    }

    // Back-3/4 Detail: Dual External Conduit Spines on -Z
    for (const [ci, cx] of [[1, -0.72 * S], [2, 0.72 * S]]) {
        makeStrutBetween(
            `tower_rear_conduit_${ci}`,
            [cx, shaftBaseY + 0.2 * S, -L.shaftW * 0.50],
            [cx, shaftTopY - 0.2 * S, -L.shaftW * 0.40],
            0.095 * S, matSteel, { embed: 0.08 * S, parent: animGroup }
        );
    }

    // 3. Flared Cantilevered Collar & Structural Support Struts
    const collarBaseY = shaftTopY - 0.12 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollarBot, 0],
        [L.rCollarBot * 1.06, L.collarH * 0.22],
        [L.rCollarTop * 0.86, L.collarH * 0.68],
        [L.rCollarTop, L.collarH],
        [0, L.collarH]
    ], 8));
    collarGeo.rotateY(Math.PI / 8);
    const cabCollar = markNamedPart(makeMesh('tower_cab_collar', collarGeo, matConcrete));
    cabCollar.position.set(0, collarBaseY, 0);
    animGroup.add(cabCollar);
    collarGeo.dispose();
    const collarTopY = collarBaseY + L.collarH;

    for (let si = 0; si < 8; si++) {
        const ang = (si + 0.5) * (Math.PI * 0.25);
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        makeStrutBetween(
            `tower_cab_strut_${si + 1}`,
            [ca * (L.shaftW * 0.40), collarBaseY - 0.85 * S, sa * (L.shaftW * 0.40)],
            [ca * (L.rCatwalk * 0.86), collarTopY - 0.06 * S, sa * (L.rCatwalk * 0.86)],
            0.14 * S, matSteel, { embed: 0.12 * S, parent: animGroup }
        );
    }

    // 4. Exterior Catwalk Gallery & Safety Railings
    const catwalkGeo = makeLatheProfile([
        [0, 0],
        [L.rCatwalk, 0],
        [L.rCatwalk, L.catwalkH],
        [0, L.catwalkH]
    ], 8);
    catwalkGeo.rotateY(Math.PI / 8);
    const catwalkDeck = markNamedPart(makeMesh('tower_catwalk_deck', catwalkGeo, matAsphalt));
    catwalkDeck.position.set(0, collarTopY - 0.04 * S, 0);
    animGroup.add(catwalkDeck);
    catwalkGeo.dispose();
    const catwalkTopY = collarTopY + L.catwalkH - 0.04 * S;

    const railTopGeo = new THREE.TorusGeometry(L.rCatwalk - 0.14 * S, 0.055 * S, 6, 8);
    railTopGeo.rotateX(Math.PI * 0.5);
    railTopGeo.rotateY(Math.PI / 8);
    const railTop = makeMesh('tower_catwalk_rail_top', railTopGeo, matSteel);
    railTop.position.set(0, catwalkTopY + 1.05 * S, 0);
    animGroup.add(railTop);

    const railMid = makeMesh('tower_catwalk_rail_mid', railTopGeo, matStripe);
    railMid.scale.set(0.992, 0.82, 0.992);
    railMid.position.set(0, catwalkTopY + 0.56 * S, 0);
    animGroup.add(railMid);
    railTopGeo.dispose();

    const postGeo = new THREE.CylinderGeometry(0.05 * S, 0.05 * S, 1.12 * S, 6);
    for (let pi = 0; pi < 8; pi++) {
        const ang = (pi + 0.5) * (Math.PI * 0.25);
        const post = makeMesh(`tower_catwalk_post_${pi + 1}`, postGeo, matSteel);
        post.position.set(Math.cos(ang) * (L.rCatwalk - 0.18 * S), catwalkTopY + 0.52 * S, Math.sin(ang) * (L.rCatwalk - 0.18 * S));
        animGroup.add(post);
    }
    postGeo.dispose();

    // 5. Iconic Cantilevered Octagonal ATC Observation Cab
    const sillGeo = makeLatheProfile([
        [0, 0],
        [L.rCabBot * 0.98, 0],
        [L.rCabBot, L.cabSillH],
        [0, L.cabSillH]
    ], 8);
    sillGeo.rotateY(Math.PI / 8);
    const cabSill = markNamedPart(makeMesh('tower_cab_sill', sillGeo, matStripe));
    cabSill.position.set(0, catwalkTopY - 0.02 * S, 0);
    animGroup.add(cabSill);
    sillGeo.dispose();
    const glassBaseY = catwalkTopY + L.cabSillH - 0.02 * S;

    // Interior ATC Control Core, Console Ring & Glowing Radar Monitors
    const coreCol = makeMesh('tower_cab_core_column', makeRoundedBox(1.85 * S, L.cabGlassH + 0.18 * S, 1.85 * S, 0.12 * S, 1, 2.5), matAsphalt);
    coreCol.position.set(0, glassBaseY + L.cabGlassH * 0.5, 0);
    animGroup.add(coreCol);

    const consoleGeo = makeLatheProfile([
        [0, 0],
        [L.rCabBot * 0.78, 0],
        [L.rCabBot * 0.82, 0.86 * S],
        [L.rCabBot * 0.58, 0.94 * S],
        [0, 0.94 * S]
    ], 8);
    consoleGeo.rotateY(Math.PI / 8);
    const consoleRing = markNamedPart(makeMesh('tower_cab_console_ring', consoleGeo, matAsphalt));
    consoleRing.position.set(0, glassBaseY + 0.02 * S, 0);
    animGroup.add(consoleRing);
    consoleGeo.dispose();

    const monGeo = makeRoundedBox(0.95 * S, 0.44 * S, 0.14 * S, 0.04 * S, 1, 2.4);
    for (let mi = 0; mi < 4; mi++) {
        const ang = mi * Math.PI * 0.5;
        const mon = makeMesh(`tower_cab_monitor_${mi + 1}`, monGeo, matConsole, false);
        mon.position.set(Math.sin(ang) * (L.rCabBot * 0.66), glassBaseY + 1.18 * S, Math.cos(ang) * (L.rCabBot * 0.66));
        mon.rotation.y = ang;
        mon.rotation.x = -0.26;
        animGroup.add(mon);
    }
    monGeo.dispose();

    // Outward-Canted Panoramic Observation Glass (Glare-Reducing ATC Angle)
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rCabBot * 0.96, 0],
        [L.rCabTop * 0.96, L.cabGlassH],
        [0, L.cabGlassH]
    ], 8);
    glassGeo.rotateY(Math.PI / 8);
    const cabGlass = markNamedPart(makeMesh('tower_cab_glass', glassGeo, matGlass, false));
    cabGlass.position.set(0, glassBaseY, 0);
    animGroup.add(cabGlass);
    glassGeo.dispose();

    for (let mi = 0; mi < 8; mi++) {
        const ang = (mi + 0.5) * (Math.PI * 0.25);
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        makeStrutBetween(
            `tower_cab_mullion_${mi + 1}`,
            [ca * (L.rCabBot * 0.97), glassBaseY - 0.04 * S, sa * (L.rCabBot * 0.97)],
            [ca * (L.rCabTop * 0.97), glassBaseY + L.cabGlassH + 0.06 * S, sa * (L.rCabTop * 0.97)],
            0.095 * S, matAsphalt, { embed: 0.06 * S, parent: animGroup }
        );
    }

    // Overhanging Sunshade Roof & Mechanical Penthouse
    const roofBaseY = glassBaseY + L.cabGlassH - 0.04 * S;
    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCabTop * 1.02, 0],
        [L.rCabRoof, L.cabRoofH * 0.45],
        [L.rCabRoof * 0.94, L.cabRoofH],
        [0, L.cabRoofH]
    ], 8));
    roofGeo.rotateY(Math.PI / 8);
    const cabRoof = markNamedPart(makeMesh('tower_cab_roof', roofGeo, matConcrete));
    cabRoof.position.set(0, roofBaseY, 0);
    animGroup.add(cabRoof);
    roofGeo.dispose();
    const roofTopY = roofBaseY + L.cabRoofH;

    const visorTrimGeo = makeLatheProfile([
        [0, 0],
        [L.rCabRoof + 0.08 * S, 0],
        [L.rCabRoof + 0.08 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 8);
    visorTrimGeo.rotateY(Math.PI / 8);
    const visorTrim = makeMesh('tower_cab_visor_trim', visorTrimGeo, matStripe);
    visorTrim.position.set(0, roofBaseY + L.cabRoofH * 0.36, 0);
    animGroup.add(visorTrim);
    visorTrimGeo.dispose();

    const penthouse = markNamedPart(makeMesh('tower_roof_penthouse', makeRoundedBox(L.penthouseW, L.penthouseH, L.penthouseW, 0.14 * S, 2, 2.5, 0.92), matAsphalt));
    penthouse.position.set(0, roofTopY + L.penthouseH * 0.5 - 0.03 * S, 0);
    animGroup.add(penthouse);
    const penthouseTopY = roofTopY + L.penthouseH - 0.03 * S;

    const matRoofEmblem = makeCanvasDecal('mat_atc_roof_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B323C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 28;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 138px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('T1', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 512, height: 512, clipCircle: true });
    mountSurfaceDecal('tower_roof_emblem', penthouse, matRoofEmblem, [2.1 * S, 2.1 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.020 * S, parent: animGroup
    });

    const roofUnitGeo = makeRoundedBox(0.95 * S, 0.52 * S, 1.15 * S, 0.06 * S, 1, 2.5);
    for (const [ui, ux, uz] of [[1, -2.55 * S, 0.85 * S], [2, 2.55 * S, 0.95 * S]]) {
        const unit = makeMesh(`tower_roof_hvac_${ui}`, roofUnitGeo, matSteel);
        unit.position.set(ux, roofTopY + 0.24 * S, uz);
        animGroup.add(unit);
    }
    roofUnitGeo.dispose();

    // 6. Articulated Rooftop Surface Movement Radar (ASDE)
    const radarPedestal = makeMesh('tower_radar_pedestal', makeRoundedBox(0.95 * S, 0.95 * S, 0.95 * S, 0.10 * S, 1, 2.5, 0.82), matSteel);
    radarPedestal.position.set(0, penthouseTopY + 0.45 * S, 0);
    animGroup.add(radarPedestal);

    const radarPivotY = penthouseTopY + 1.02 * S;
    const radarRotorPivot = markNamedPart(mountPivotAtLocal('radar_rotor_pivot', animGroup, [0, radarPivotY, 0], {
        role: 'radar_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));

    const radarHub = makeMesh('tower_radar_hub', makeRoundedBox(0.68 * S, 0.46 * S, 0.68 * S, 0.08 * S, 1, 2.5), matAsphalt);
    radarHub.position.set(0, 0.14 * S, 0);
    radarRotorPivot.add(radarHub);

    const radarBar = markNamedPart(makeMesh('tower_radar_bar', makeRoundedBox(3.85 * S, 0.46 * S, 0.34 * S, 0.09 * S, 2, 2.5), matConcrete));
    radarBar.position.set(0, 0.38 * S, 0);
    radarRotorPivot.add(radarBar);

    const radarPodGeo = makeRoundedBox(0.32 * S, 0.56 * S, 0.42 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pod = makeMesh(`tower_radar_pod_${sx > 0 ? 'l' : 'r'}`, radarPodGeo, matStripe);
        pod.position.set(sx * 1.92 * S, 0.38 * S, 0);
        radarRotorPivot.add(pod);
    }
    radarPodGeo.dispose();

    const radarFeed = makeMesh('tower_radar_feed', makeRoundedBox(0.36 * S, 0.24 * S, 0.48 * S, 0.05 * S, 1, 2.5), matSteel);
    radarFeed.position.set(0, 0.38 * S, 0.26 * S);
    radarRotorPivot.add(radarFeed);

    // Asymmetric Communications Mast & Apex Aviation Beacon (Clear of Radar Sweep)
    const mastX = 2.45 * S;
    const mastZ = -1.65 * S;
    const commsMast = markNamedPart(makeMesh('tower_comms_mast', new THREE.CylinderGeometry(0.08 * S, 0.16 * S, L.mastH, 8), matSteel));
    commsMast.position.set(mastX, roofTopY + L.mastH * 0.5 - 0.04 * S, mastZ);
    animGroup.add(commsMast);
    const mastTopY = roofTopY + L.mastH - 0.04 * S;

    const crossGeo = makeRoundedBox(1.15 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    for (const [ci, cy] of [[1, 0.62], [2, 0.84]]) {
        const bar = makeMesh(`tower_comms_crossbar_${ci}`, crossGeo, matSteel);
        bar.position.set(mastX, roofTopY + L.mastH * cy, mastZ);
        animGroup.add(bar);
    }
    crossGeo.dispose();

    const dishGeo = makeLatheProfile([
        [0, 0],
        [0.42 * S, 0.08 * S],
        [0.46 * S, 0.18 * S],
        [0.14 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 10);
    dishGeo.rotateX(Math.PI * 0.5);
    const commsDish = makeMesh('tower_comms_dish', dishGeo, matConcrete);
    commsDish.position.set(mastX, roofTopY + L.mastH * 0.45, mastZ + 0.14 * S);
    animGroup.add(commsDish);
    dishGeo.dispose();

    const apexBeacon = makeMesh('tower_apex_beacon', new THREE.SphereGeometry(0.24 * S, 10, 8), matBeacon, false);
    apexBeacon.position.set(mastX, mastTopY + 0.16 * S, mastZ);
    animGroup.add(apexBeacon);

    // Optional Geodesic Weather Radome (Structure Knob)
    if (hasRadome) {
        const radX = -2.35 * S;
        const radZ = -1.55 * S;
        const radBase = makeMesh('tower_radome_pedestal', new THREE.CylinderGeometry(0.68 * S, 0.82 * S, 0.72 * S, 8), matAsphalt);
        radBase.position.set(radX, roofTopY + 0.34 * S, radZ);
        animGroup.add(radBase);

        const radSphere = markNamedPart(makeMesh('tower_weather_radome', new THREE.SphereGeometry(L.rRadome, 14, 10), matConcrete));
        radSphere.position.set(radX, roofTopY + 0.62 * S + L.rRadome * 0.85, radZ);
        animGroup.add(radSphere);

        const radRing = makeMesh('tower_radome_collar', new THREE.TorusGeometry(0.76 * S, 0.08 * S, 6, 12), matStripe);
        radRing.rotation.x = Math.PI * 0.5;
        radRing.position.set(radX, roofTopY + 0.68 * S, radZ);
        animGroup.add(radRing);
    }

    // Optional Perimeter Apron Floodlights (Structure Knob)
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.50 * S, 1.05 * S, 0.50 * S, 0.07 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`tower_apron_flood_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampGeo, matAsphalt);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.24 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`tower_apron_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matBeacon, false);
            lens.position.set(post.position.x, post.position.y + 0.62 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // Sockets & Analytical Architecture Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.bunkerD * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [mastX, mastTopY + 0.45 * S, mastZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([apronStep, plinth, bunker], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, elevCore], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cabCollar, catwalkDeck, cabGlass, cabRoof, penthouse], { name: 'col_tower_cab', type: 'box', parentNode: animGroup, layer: 'architecture' });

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