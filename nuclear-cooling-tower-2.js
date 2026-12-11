// Asset: nuclear_cooling_tower | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Hyperboloid Cooling Tower

export const meta = {
    id: 'nuclear_cooling_tower',
    name: 'Nuclear Cooling Tower',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'industrial_power', 'night_beacon'],
    sceneTags: ['nuclear', 'cooling_tower', 'power_plant', 'industrial', 'factory', 'landmark', 'megastructure'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_hazard', options: ['concrete_hazard', 'slate_cyan', 'weathered_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        hasAuxPipes: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Reactor Tower', values: { colorway: 'concrete_hazard', accentColor: '', towerHeightRatio: 1.0, hasAuxPipes: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Industrial Tower', values: { colorway: 'weathered_ochre', accentColor: '', towerHeightRatio: 0.88, hasAuxPipes: false, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'High-Draft Megatower', values: { colorway: 'concrete_hazard', accentColor: '', towerHeightRatio: 1.15, hasAuxPipes: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Shift Reactor', values: { colorway: 'slate_cyan', accentColor: '#FF453A', towerHeightRatio: 1.05, hasAuxPipes: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Utility Tower', values: { colorway: 'slate_cyan', accentColor: '#00E5FF', towerHeightRatio: 0.95, hasAuxPipes: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['reactor_containment_dome', 'high_voltage_substation', 'industrial_turbine_hall', 'hazmat_pipe_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concrete_hazard', 'slate_cyan', 'weathered_ochre'], 'concrete_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.88, 1.15, 1.0);
    const hasAuxPipes = options.hasAuxPipes !== undefined ? Boolean(options.hasAuxPipes) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, hasAuxPipes, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concrete_hazard: {
            concrete: '#B9BDC2', concreteDark: '#5D646E', steel: '#4B545F', steelBright: '#B8C4D0',
            hazard: '#D84A34', stripeAlt: '#F0EDE6', water: '#2C8FB8', beacon: '#FF3B30', flood: '#FFBE55'
        },
        slate_cyan: {
            concrete: '#8F99A6', concreteDark: '#3E4652', steel: '#363F4B', steelBright: '#C2CDD8',
            hazard: '#2C9AB8', stripeAlt: '#E6EEF5', water: '#1D7FA3', beacon: '#00E5FF', flood: '#B8ECFF'
        },
        weathered_ochre: {
            concrete: '#C2B8A6', concreteDark: '#686055', steel: '#4E4B47', steelBright: '#BFB6A8',
            hazard: '#D98A2B', stripeAlt: '#EFE8D8', water: '#3B8A91', beacon: '#FF6B2B', flood: '#FFD27A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.concrete_hazard;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const apronH = 0.55 * S;
    const basinH = 1.85 * S;
    const basinTopY = apronH + basinH;
    const lintelBotY = basinTopY + 2.35 * S;
    const shellH = 22.8 * S * towerHeightRatio;
    const towerTopY = lintelBotY + shellH;

    const L = strictLayout({
        S,
        apronH,
        basinH,
        basinTopY,
        lintelBotY,
        shellH,
        towerTopY,
        fillDeckY: lintelBotY + 0.72 * S,
        rApron: 8.65 * S,
        rBasinOuter: 7.75 * S,
        rBasinInner: 7.05 * S,
        rShellBase: 7.35 * S,
        rThroat: 4.45 * S,
        wallThick: 0.58 * S,
        pumpPlinthW: 6.4 * S,
        pumpPlinthH: 0.78 * S,
        pumpPlinthD: 4.5 * S,
        pumpW: 5.4 * S,
        pumpH: 3.35 * S,
        pumpD: 3.65 * S,
        pumpZ: 8.85 * S,
        auxPadW: 4.8 * S,
        auxPadH: 0.68 * S,
        auxPadD: 6.4 * S,
        auxX: 9.75 * S,
        hasAuxPipes,
        hasFloodlights
    });

    const evalTowerR = (y) => {
        const t = clamp((y - L.lintelBotY) / L.shellH, 0, 1, 0);
        const u = (t - 0.72) / 0.72;
        return L.rThroat + (L.rShellBase - L.rThroat) * (u * u);
    };

    const matConcrete = makeMat('mat_ct_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matConcreteDark = makeMat('mat_ct_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.90, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_ct_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matSteelBright = makeMat('mat_ct_steel_bright', 'metal_hardware', {
        color: pal.steelBright, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHazard = makeMat('mat_ct_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.06
    });
    const matStripeAlt = makeMat('mat_ct_stripe_alt', 'primary_surface', {
        color: pal.stripeAlt, roughness: 0.52, metalness: 0.04
    });
    const matWater = makeMat('mat_ct_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.18, hdrClearcoat: 0.85
    });
    const matBeacon = makeMat('mat_ct_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matFlood = makeMat('mat_ct_flood', 'emissive_core', {
        color: pal.flood, roughness: 0.14, metalness: 0.08,
        emissive: pal.flood, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.flood, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.flood, nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_hazard;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_ct_concrete) matByName.mat_ct_concrete.color.set(p.concrete);
        if (matByName.mat_ct_concrete_dark) matByName.mat_ct_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_ct_steel) matByName.mat_ct_steel.color.set(p.steel);
        if (matByName.mat_ct_steel_bright) matByName.mat_ct_steel_bright.color.set(p.steelBright);
        if (matByName.mat_ct_hazard) matByName.mat_ct_hazard.color.set(p.hazard);
        if (matByName.mat_ct_stripe_alt) matByName.mat_ct_stripe_alt.color.set(p.stripeAlt);
        if (matByName.mat_ct_water) matByName.mat_ct_water.color.set(p.water);
        if (matByName.mat_ct_beacon) {
            matByName.mat_ct_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_ct_beacon, bHex, 0.35);
            setNightEmissive(matByName.mat_ct_beacon, bHex, 1.75);
        }
        if (matByName.mat_ct_flood) {
            matByName.mat_ct_flood.color.set(p.flood);
            setDayEmissive(matByName.mat_ct_flood, p.flood, 0.22);
            setNightEmissive(matByName.mat_ct_flood, p.flood, 1.55);
        }
    });

    // ---- 1. Foundation Apron, Cold Water Basin & Cooling Pool ----
    const apronGeo = makeLatheProfile([
        [0, 0],
        [L.rApron, 0],
        [L.rApron, L.apronH - 0.08 * S],
        [L.rApron - 0.14 * S, L.apronH],
        [0, L.apronH]
    ], 32);
    const apron = markNamedPart(makeMesh('tower_foundation_apron', apronGeo, matConcreteDark));
    animGroup.add(apron);
    apronGeo.dispose();

    const basinGeo = makeLatheProfile([
        [0, L.apronH - 0.04 * S],
        [L.rBasinOuter + 0.18 * S, L.apronH - 0.04 * S],
        [L.rBasinOuter, L.apronH + 0.35 * S],
        [L.rBasinOuter, L.basinTopY - 0.14 * S],
        [L.rBasinOuter + 0.16 * S, L.basinTopY - 0.06 * S],
        [L.rBasinOuter + 0.16 * S, L.basinTopY + 0.08 * S],
        [L.rBasinInner - 0.08 * S, L.basinTopY + 0.08 * S],
        [L.rBasinInner, L.basinTopY - 0.16 * S],
        [L.rBasinInner, L.apronH + 0.45 * S],
        [0, L.apronH + 0.45 * S]
    ], 32);
    const basin = markNamedPart(makeMesh('tower_cold_water_basin', basinGeo, matConcrete));
    animGroup.add(basin);
    basinGeo.dispose();

    const waterY = L.basinTopY - 0.34 * S;
    const waterGeo = makeLatheProfile([
        [0, L.apronH + 0.42 * S],
        [L.rBasinInner + 0.05 * S, L.apronH + 0.42 * S],
        [L.rBasinInner + 0.05 * S, waterY],
        [0, waterY]
    ], 28);
    const waterPool = markNamedPart(makeMesh('tower_cooling_pool', waterGeo, matWater, false));
    animGroup.add(waterPool);
    waterGeo.dispose();

    const buttressGeo = makeRoundedBox(0.56 * S, L.basinH + 0.14 * S, 0.72 * S, 0.08 * S, 2, 2.5, 0.76);
    for (let bi = 0; bi < 8; bi++) {
        const ang = (bi / 8) * Math.PI * 2 + Math.PI / 8;
        const rb = L.rBasinOuter + 0.18 * S;
        const buttress = makeMesh(`tower_basin_buttress_${bi + 1}`, buttressGeo, matConcreteDark);
        buttress.position.set(Math.sin(ang) * rb, L.apronH + L.basinH * 0.5 - 0.02 * S, Math.cos(ang) * rb);
        buttress.rotation.y = ang;
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    // ---- 2. Diagonal V-Strut Air Intake Colonnade ----
    const strutCount = 16;
    const rBasinAnchor = L.rBasinOuter - 0.34 * S;
    const rLintelAnchor = L.rShellBase - 0.24 * S;
    for (let si = 0; si < strutCount; si++) {
        const angMid = (si / strutCount) * Math.PI * 2;
        const halfStep = (Math.PI / strutCount) * 0.88;
        const aL = angMid - halfStep;
        const aR = angMid + halfStep;
        const pTop = [Math.sin(angMid) * rLintelAnchor, L.lintelBotY + 0.14 * S, Math.cos(angMid) * rLintelAnchor];
        const pBotL = [Math.sin(aL) * rBasinAnchor, L.basinTopY - 0.06 * S, Math.cos(aL) * rBasinAnchor];
        const pBotR = [Math.sin(aR) * rBasinAnchor, L.basinTopY - 0.06 * S, Math.cos(aR) * rBasinAnchor];
        makeStrutBetween(`tower_intake_vstrut_${si + 1}_a`, pBotL, pTop, [0.24 * S, 0.22 * S], matConcreteDark, { embed: 0.12 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`tower_intake_vstrut_${si + 1}_b`, pBotR, pTop, [0.24 * S, 0.22 * S], matConcreteDark, { embed: 0.12 * S, radialSeg: 6, parent: animGroup });
    }

    // ---- 3. Hyperboloid Reinforced Concrete Shell (Watertight Hollow Crown) ----
    const shellPts = [];
    shellPts.push([0, L.fillDeckY]);
    shellPts.push([L.rShellBase - L.wallThick - 0.15 * S, L.fillDeckY]);
    shellPts.push([L.rShellBase - L.wallThick, L.lintelBotY]);
    shellPts.push([L.rShellBase + 0.14 * S, L.lintelBotY]);
    shellPts.push([L.rShellBase + 0.14 * S, L.lintelBotY + 0.42 * S]);

    const outerSamples = 18;
    for (let i = 0; i <= outerSamples; i++) {
        const t = i / outerSamples;
        const y = L.lintelBotY + 0.42 * S + t * (L.shellH - 0.42 * S);
        shellPts.push([evalTowerR(y), y]);
    }
    const rTopOuter = evalTowerR(L.towerTopY);
    shellPts.push([rTopOuter + 0.20 * S, L.towerTopY + 0.10 * S]);
    shellPts.push([rTopOuter + 0.20 * S, L.towerTopY + 0.34 * S]);
    shellPts.push([rTopOuter - L.wallThick - 0.04 * S, L.towerTopY + 0.34 * S]);
    shellPts.push([rTopOuter - L.wallThick, L.towerTopY + 0.04 * S]);

    const innerSamples = 10;
    for (let i = 1; i <= innerSamples; i++) {
        const t = 1 - i / innerSamples;
        const y = L.fillDeckY + 0.62 * S + t * (L.towerTopY - (L.fillDeckY + 0.62 * S));
        shellPts.push([Math.max(1.2 * S, evalTowerR(y) - L.wallThick), y]);
    }
    shellPts.push([0, L.fillDeckY + 0.62 * S]);

    const shellGeo = bakeConvexEdgeHighlight(makeLatheProfile(shellPts, 32));
    const hyperboloidShell = markNamedPart(makeMesh('tower_hyperboloid_shell', shellGeo, matConcrete));
    animGroup.add(hyperboloidShell);
    shellGeo.dispose();

    // Interior spray header cross-pipes & drift eliminator grid (visible in top_down view)
    const rDeckInner = evalTowerR(L.fillDeckY + 0.85 * S) - L.wallThick - 0.12 * S;
    const deckRingGeo = makeLatheProfile([
        [0, L.fillDeckY + 0.60 * S],
        [rDeckInner, L.fillDeckY + 0.60 * S],
        [rDeckInner, L.fillDeckY + 0.88 * S],
        [0, L.fillDeckY + 0.88 * S]
    ], 24);
    const fillDeck = makeMesh('tower_interior_fill_deck', deckRingGeo, matConcreteDark);
    animGroup.add(fillDeck);
    deckRingGeo.dispose();

    const sprayY = L.fillDeckY + 1.45 * S;
    const rSpray = rDeckInner - 0.35 * S;
    makeStrutBetween('tower_spray_header_x', [-rSpray, sprayY, 0], [rSpray, sprayY, 0], 0.26 * S, matSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('tower_spray_header_z', [0, sprayY, -rSpray], [0, sprayY, rSpray], 0.26 * S, matSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
    const riserHubGeo = makeLatheProfile([
        [0, L.fillDeckY + 0.80 * S],
        [0.85 * S, L.fillDeckY + 0.80 * S],
        [0.72 * S, sprayY + 0.45 * S],
        [0, sprayY + 0.55 * S]
    ], 12);
    animGroup.add(makeMesh('tower_interior_riser_hub', riserHubGeo, matSteelBright));
    riserHubGeo.dispose();

    // ---- 4. Aviation Warning Bands, Stiffening Rings & Crown Gallery ----
    const bandSpecs = [
        { name: 'tower_aviation_band_lower', y0: L.towerTopY - 3.65 * S, y1: L.towerTopY - 2.35 * S, mat: matHazard, step: 0.045 * S },
        { name: 'tower_aviation_band_mid', y0: L.towerTopY - 2.32 * S, y1: L.towerTopY - 1.18 * S, mat: matStripeAlt, step: 0.045 * S },
        { name: 'tower_aviation_band_upper', y0: L.towerTopY - 1.15 * S, y1: L.towerTopY - 0.12 * S, mat: matHazard, step: 0.045 * S }
    ];
    for (const b of bandSpecs) {
        const r0 = evalTowerR(b.y0) + b.step;
        const r1 = evalTowerR(b.y1) + b.step;
        const bGeo = makeLatheProfile([
            [r0 - 0.14 * S, b.y0],
            [r0, b.y0],
            [r1, b.y1],
            [r1 - 0.14 * S, b.y1]
        ], 32);
        animGroup.add(markNamedPart(makeMesh(b.name, bGeo, b.mat)));
        bGeo.dispose();
    }

    for (const [ri, frac] of [[1, 0.24], [2, 0.50], [3, 0.72]]) {
        const ry = L.lintelBotY + L.shellH * frac;
        const rr = evalTowerR(ry);
        const ringGeo = makeLatheProfile([
            [rr - 0.12 * S, ry - 0.18 * S],
            [rr + 0.18 * S, ry - 0.12 * S],
            [rr + 0.18 * S, ry + 0.12 * S],
            [rr - 0.12 * S, ry + 0.18 * S]
        ], 32);
        animGroup.add(makeMesh(`tower_stiffener_ring_${ri}`, ringGeo, matConcreteDark));
        ringGeo.dispose();
    }

    // Crown maintenance walkway gallery + perimeter aviation beacons & lightning masts
    const rGalleryOuter = rTopOuter + 0.76 * S;
    const galleryY = L.towerTopY - 0.06 * S;
    const galleryGeo = makeLatheProfile([
        [rTopOuter - 0.08 * S, galleryY - 0.18 * S],
        [rGalleryOuter, galleryY - 0.12 * S],
        [rGalleryOuter, galleryY + 0.14 * S],
        [rTopOuter - 0.08 * S, galleryY + 0.14 * S]
    ], 32);
    animGroup.add(markNamedPart(makeMesh('tower_crown_catwalk', galleryGeo, matSteel)));
    galleryGeo.dispose();

    const railY = galleryY + 0.85 * S;
    const crownRailGeo = makeLatheProfile([
        [rGalleryOuter - 0.10 * S, railY - 0.06 * S],
        [rGalleryOuter, railY - 0.06 * S],
        [rGalleryOuter, railY + 0.06 * S],
        [rGalleryOuter - 0.10 * S, railY + 0.06 * S]
    ], 32);
    animGroup.add(makeMesh('tower_crown_handrail', crownRailGeo, matSteelBright));
    crownRailGeo.dispose();

    const beaconMastGeo = makeRoundedBox(0.18 * S, 1.45 * S, 0.18 * S, 0.04 * S, 1, 2.4);
    const beaconBulbGeo = new THREE.SphereGeometry(0.24 * S, 10, 8);
    const lightningRodGeo = new THREE.CylinderGeometry(0.035 * S, 0.065 * S, 2.15 * S, 6);
    for (let mi = 0; mi < 4; mi++) {
        const ang = (mi / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rm = rGalleryOuter - 0.16 * S;
        const mx = Math.sin(ang) * rm;
        const mz = Math.cos(ang) * rm;
        const mast = makeMesh(`tower_beacon_mast_${mi + 1}`, beaconMastGeo, matSteel);
        mast.position.set(mx, galleryY + 0.72 * S, mz);
        animGroup.add(mast);

        const bulb = makeMesh(`tower_aviation_beacon_${mi + 1}`, beaconBulbGeo, matBeacon, false);
        bulb.position.set(mx, galleryY + 1.54 * S, mz);
        animGroup.add(bulb);

        const lAng = ang + Math.PI * 0.25;
        const rL = rTopOuter + 0.04 * S;
        const rod = makeMesh(`tower_lightning_arrestor_${mi + 1}`, lightningRodGeo, matSteelBright);
        rod.position.set(Math.sin(lAng) * rL, L.towerTopY + 1.25 * S, Math.cos(lAng) * rL);
        animGroup.add(rod);
    }
    beaconMastGeo.dispose();
    beaconBulbGeo.dispose();
    lightningRodGeo.dispose();

    // ---- 5. Front Pump & Control House (+Z Hero Facade) ----
    const pumpPlinth = markNamedPart(makeMesh(
        'tower_pump_plinth',
        makeRoundedBox(L.pumpPlinthW, L.pumpPlinthH, L.pumpPlinthD, 0.10 * S, 2, 2.5),
        matConcreteDark
    ));
    pumpPlinth.position.set(0, L.pumpPlinthH * 0.5, L.pumpZ);
    animGroup.add(pumpPlinth);

    const pumpHouseY = L.pumpPlinthH + L.pumpH * 0.5 - 0.03 * S;
    const pumpHouse = markNamedPart(makeMesh(
        'tower_pump_house',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW, L.pumpH, L.pumpD, 0.14 * S, 2, 2.5)),
        matConcrete
    ));
    pumpHouse.position.set(0, pumpHouseY, L.pumpZ - 0.12 * S);
    animGroup.add(pumpHouse);

    const pumpRoof = makeMesh(
        'tower_pump_roof_cap',
        makeRoundedBox(L.pumpW + 0.34 * S, 0.36 * S, L.pumpD + 0.34 * S, 0.08 * S, 2, 2.5),
        matSteel
    );
    pumpRoof.position.set(0, L.pumpPlinthH + L.pumpH + 0.12 * S, L.pumpZ - 0.12 * S);
    animGroup.add(pumpRoof);

    const pumpHvac = makeMesh(
        'tower_pump_hvac_unit',
        makeRecessedPanel(1.95 * S, 0.88 * S, 1.35 * S, 0.16 * S, 0.22 * S, 0.04 * S, { upAxis: '+z' }),
        matSteelBright
    );
    pumpHvac.position.set(-1.15 * S, L.pumpPlinthH + L.pumpH + 0.70 * S, L.pumpZ - 0.25 * S);
    animGroup.add(pumpHvac);

    // Recessed entry vestibule (obeying BLIND_SEALED_DOOR alcove contract)
    const entryAlcove = markNamedPart(makeMesh(
        'tower_pump_entry_vestibule',
        makeRecessedPanel(1.75 * S, 2.28 * S, 0.62 * S, 0.20 * S, 0.44 * S, 0.04 * S, { upAxis: '+z' }),
        matSteel
    ));
    entryAlcove.position.set(0, L.pumpPlinthH + 1.16 * S, L.pumpZ - 0.12 * S + L.pumpD * 0.5 + 0.08 * S);
    animGroup.add(entryAlcove);

    const entryAwning = makeMesh(
        'tower_pump_entry_awning',
        makeRoundedBox(2.25 * S, 0.18 * S, 0.92 * S, 0.04 * S, 1, 2.5),
        matHazard
    );
    entryAwning.position.set(0, L.pumpPlinthH + 2.42 * S, L.pumpZ - 0.12 * S + L.pumpD * 0.5 + 0.36 * S);
    animGroup.add(entryAwning);

    const pumpWinGeo = makeRoundedBox(0.88 * S, 0.62 * S, 0.16 * S, 0.04 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const win = makeMesh(`tower_pump_window_${sx > 0 ? 'l' : 'r'}`, pumpWinGeo, matFlood, false);
        win.position.set(sx * 1.72 * S, L.pumpPlinthH + 1.85 * S, L.pumpZ - 0.12 * S + L.pumpD * 0.5 + 0.04 * S);
        animGroup.add(win);
    }
    pumpWinGeo.dispose();

    // Twin main intake pipes bridging pump house back into the cold water basin
    for (const sx of [-1, 1]) {
        const pipeGeo = makeTaperedTube([
            [sx * 1.35 * S, L.pumpPlinthH + 1.25 * S, L.pumpZ - L.pumpD * 0.45],
            [sx * 1.35 * S, L.pumpPlinthH + 1.25 * S, L.rBasinOuter - 0.15 * S]
        ], [0.42 * S, 0.42 * S], 8, 12);
        animGroup.add(makeMesh(`tower_front_intake_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matSteel));
        pipeGeo.dispose();
    }

    // 512px Industrial Identification Plaque mounted on pump house front parapet
    const matPlaque = makeCanvasDecal('mat_ct_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 16; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, 0);
            ctx2d.lineTo(i * 42 + 22, 0);
            ctx2d.lineTo(i * 42 + 6, 26);
            ctx2d.lineTo(i * 42 - 16, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#D8DEE6';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 34, w - 20, h - 44);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('COOLING TOWER 01', w * 0.5, h * 0.54, w - 56);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('HIGH-DRAFT THERMAL EXCHANGE', w * 0.5, h * 0.80, w - 56);
    }, { width: 512, height: 192, dayEmissive: pal.flood, dayEmissiveIntensity: 0.18, nightEmissive: pal.flood, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('tower_id_plaque', pumpHouse, matPlaque, [2.75 * S, 0.82 * S], {
        face: '+z', offsetUV: [0, 1.08 * S], surfaceOffset: 0.020 * S, parent: animGroup
    });

    // ---- 6. Back-3/4 External Service Spine & Helical Steam Conduit ----
    const spineAng = -Math.PI * 0.72;
    const spinePts = [];
    for (let i = 0; i <= 14; i++) {
        const y = L.apronH + 0.25 * S + (i / 14) * (L.towerTopY - L.apronH - 0.30 * S);
        const rHere = y < L.lintelBotY ? L.rBasinOuter + 0.42 * S : evalTowerR(y) + 0.42 * S;
        spinePts.push([Math.sin(spineAng) * rHere, y, Math.cos(spineAng) * rHere]);
    }
    const ladderSpineGeo = makeTaperedTube(spinePts, 0.22 * S, 20, 8, { profile: 'rect', squareness: 0.7 });
    animGroup.add(markNamedPart(makeMesh('tower_service_ladder_spine', ladderSpineGeo, matSteel)));
    ladderSpineGeo.dispose();

    const platformGeo = makeRoundedBox(1.45 * S, 0.22 * S, 1.15 * S, 0.05 * S, 1, 2.4);
    for (const [pi, frac] of [[1, 0.28], [2, 0.56], [3, 0.82]]) {
        const py = L.lintelBotY + L.shellH * frac;
        const pr = evalTowerR(py) + 0.42 * S;
        const plat = makeMesh(`tower_service_platform_${pi}`, platformGeo, matSteelBright);
        plat.position.set(Math.sin(spineAng) * pr, py, Math.cos(spineAng) * pr);
        plat.rotation.y = spineAng;
        animGroup.add(plat);
    }
    platformGeo.dispose();

    const conduitGeo = wrapRibbonOnSurface((y) => evalTowerR(y) + 0.16 * S, L.lintelBotY + 0.8 * S, L.towerTopY - 3.8 * S, {
        turns: 0.75, samples: 28, thickness: 0.18 * S, width: 0.34 * S, embed: 0.03 * S, startDeg: 145
    });
    animGroup.add(markNamedPart(makeMesh('tower_helical_service_conduit', conduitGeo, matSteel)));
    conduitGeo.dispose();

    // ---- 7. Optional Asymmetric Side Condenser & Pipe Rack (+X Side) ----
    if (hasAuxPipes) {
        const auxPad = markNamedPart(makeMesh(
            'tower_aux_service_pad',
            makeRoundedBox(L.auxPadW, L.auxPadH, L.auxPadD, 0.09 * S, 2, 2.5),
            matConcreteDark
        ));
        auxPad.position.set(L.auxX, L.auxPadH * 0.5, 0);
        animGroup.add(auxPad);

        const tankGeo = makeLatheProfile([
            [0, 0],
            [1.18 * S, 0],
            [1.18 * S, 0.26 * S],
            [1.06 * S, 0.34 * S],
            [1.06 * S, 4.45 * S],
            [0.92 * S, 4.95 * S],
            [0.48 * S, 5.22 * S],
            [0, 5.28 * S]
        ], 18);
        const bandRingGeo = makeLatheProfile([
            [1.02 * S, 0],
            [1.15 * S, 0.04 * S],
            [1.15 * S, 0.22 * S],
            [1.02 * S, 0.26 * S]
        ], 18);

        for (const [ti, tz] of [[1, -1.55 * S], [2, 1.55 * S]]) {
            const tank = markNamedPart(makeMesh(`tower_condenser_tank_${ti}`, tankGeo, matSteelBright));
            tank.position.set(L.auxX + 0.35 * S, L.auxPadH - 0.04 * S, tz);
            animGroup.add(tank);

            const band = makeMesh(`tower_condenser_band_${ti}`, bandRingGeo, matHazard);
            band.position.set(L.auxX + 0.35 * S, L.auxPadH + 3.45 * S, tz);
            animGroup.add(band);

            const feedGeo = makeTaperedTube([
                [L.auxX + 0.35 * S, L.auxPadH + 4.35 * S, tz],
                [L.auxX - 1.35 * S, L.auxPadH + 4.35 * S, tz],
                [L.rBasinOuter - 0.25 * S, L.basinTopY + 1.15 * S, tz * 0.72]
            ], 0.34 * S, 12, 10);
            animGroup.add(makeMesh(`tower_condenser_overhead_pipe_${ti}`, feedGeo, matSteel));
            feedGeo.dispose();

            const returnGeo = makeTaperedTube([
                [L.auxX - 0.55 * S, L.auxPadH + 1.10 * S, tz],
                [L.rBasinOuter - 0.18 * S, L.apronH + 1.15 * S, tz * 0.85]
            ], 0.38 * S, 8, 10);
            animGroup.add(makeMesh(`tower_condenser_return_pipe_${ti}`, returnGeo, matSteel));
            returnGeo.dispose();
        }
        tankGeo.dispose();
        bandRingGeo.dispose();

        // Steel pipe gantry frame supporting overhead condenser lines
        const gantryX = L.auxX - 1.45 * S;
        makeStrutBetween('tower_pipe_gantry_post_l', [gantryX, L.auxPadH - 0.04 * S, -2.15 * S], [gantryX, L.auxPadH + 4.55 * S, -2.15 * S], 0.18 * S, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween('tower_pipe_gantry_post_r', [gantryX, L.auxPadH - 0.04 * S, 2.15 * S], [gantryX, L.auxPadH + 4.55 * S, 2.15 * S], 0.18 * S, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween('tower_pipe_gantry_beam', [gantryX, L.auxPadH + 4.10 * S, -2.35 * S], [gantryX, L.auxPadH + 4.10 * S, 2.35 * S], 0.18 * S, matHazard, { embed: 0.04 * S, radialSeg: 6, parent: animGroup });
    }

    // ---- 8. Optional Perimeter Security Floodlights ----
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.32 * S, 3.85 * S, 0.32 * S, 0.06 * S, 1, 2.4, 0.72);
        const headGeo = makeRoundedBox(0.95 * S, 0.44 * S, 0.52 * S, 0.06 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(0.76 * S, 0.28 * S, 0.12 * S, 0.03 * S, 1, 2.4);
        const floodAngles = [Math.PI * 0.22, -Math.PI * 0.22, Math.PI * 0.78, -Math.PI * 0.78];
        for (let fi = 0; fi < floodAngles.length; fi++) {
            const ang = floodAngles[fi];
            const rf = L.rApron - 0.52 * S;
            const fx = Math.sin(ang) * rf;
            const fz = Math.cos(ang) * rf;

            const post = makeMesh(`tower_flood_post_${fi + 1}`, postGeo, matSteel);
            placeOnPlinth(post, apron, { xRatio: fx / L.rApron, zRatio: fz / L.rApron, margin: 0.30 * S, embed: 0.06 * S });
            animGroup.add(post);

            const headY = L.apronH + 3.82 * S;
            const head = makeMesh(`tower_flood_head_${fi + 1}`, headGeo, matConcreteDark);
            head.position.set(post.position.x, headY, post.position.z);
            head.rotation.y = ang + Math.PI;
            head.rotation.x = -0.35;
            animGroup.add(head);

            const lens = makeMesh(`tower_flood_lens_${fi + 1}`, lensGeo, matFlood, false);
            lens.position.set(post.position.x - Math.sin(ang) * 0.25 * S, headY + 0.08 * S, post.position.z - Math.cos(ang) * 0.25 * S);
            lens.rotation.y = ang + Math.PI;
            lens.rotation.x = -0.35;
            animGroup.add(lens);
        }
        postGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Physics Colliders ----
    addSocket('front_entry', animGroup, [0, L.pumpPlinthH, L.pumpZ + L.pumpD * 0.5 + 0.55 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.towerTopY + 0.35 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_thruster']
    });
    addSocket('pipe_port_1', animGroup, [L.rBasinOuter + 0.35 * S, L.apronH + 1.15 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addCollider({
        name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.lintelBotY * 0.5, 0],
        halfExtents: [L.rApron, L.lintelBotY * 0.5, L.rApron]
    });
    addCollider({
        name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.lintelBotY + L.shellH * 0.5, 0],
        halfExtents: [L.rShellBase * 0.88, L.shellH * 0.5, L.rShellBase * 0.88]
    });
    addCollider({
        name: 'col_pump_house', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, (L.pumpPlinthH + L.pumpH) * 0.5, L.pumpZ],
        halfExtents: [L.pumpPlinthW * 0.5, (L.pumpPlinthH + L.pumpH) * 0.5, L.pumpPlinthD * 0.5]
    });
    if (hasAuxPipes) {
        addCollider({
            name: 'col_aux_manifold', type: 'box', parentNode: animGroup, layer: 'architecture',
            center: [L.auxX, (L.auxPadH + 5.28 * S) * 0.5, 0],
            halfExtents: [L.auxPadW * 0.5, (L.auxPadH + 5.28 * S) * 0.5, L.auxPadD * 0.5]
        });
    }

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