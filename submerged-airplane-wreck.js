// Asset: submerged_airplane_wreck | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Vinyl Chibi Underwater Diorama

export const meta = {
    id: 'submerged_airplane_wreck',
    name: 'Submerged Airplane Wreck',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_ruin', 'reef_habitat', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['underwater', 'wreck', 'airplane', 'coral', 'reef', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_patina', options: ['coral_patina', 'pacific_olive', 'abyssal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuselageLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.2, step: 0.4 },
        coralOvergrowth: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush'] },
        hasBrokenTailAndCargo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Reef Wreck', values: { colorway: 'coral_patina', accentColor: '', fuselageLength: 5.4, coralOvergrowth: 'lush', hasBrokenTailAndCargo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sparse Scout Hull', values: { colorway: 'pacific_olive', accentColor: '', fuselageLength: 4.6, coralOvergrowth: 'sparse', hasBrokenTailAndCargo: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sunken Clipper', values: { colorway: 'coral_patina', accentColor: '', fuselageLength: 6.2, coralOvergrowth: 'lush', hasBrokenTailAndCargo: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Abyss', values: { colorway: 'abyssal_cobalt', accentColor: '#00E5FF', fuselageLength: 5.4, coralOvergrowth: 'lush', hasBrokenTailAndCargo: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Salvage Site Alpha', values: { colorway: 'pacific_olive', accentColor: '#FF9E2C', fuselageLength: 5.8, coralOvergrowth: 'sparse', hasBrokenTailAndCargo: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sunken_treasure_chest', 'giant_coral_arch', 'vintage_diving_bell', 'bioluminescent_manta_ray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_patina', 'pacific_olive', 'abyssal_cobalt'], 'coral_patina');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuselageLength = clamp(options.fuselageLength, 4.6, 6.2, 5.4);
    const coralOvergrowth = pick(options.coralOvergrowth, ['sparse', 'lush'], 'lush');
    const hasBrokenTailAndCargo = options.hasBrokenTailAndCargo !== undefined ? Boolean(options.hasBrokenTailAndCargo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fuselageLength, coralOvergrowth, hasBrokenTailAndCargo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coral_patina: { hull: '#5A8D8A', trim: '#D67C4A', sand: '#DEC08A', rock: '#5C6B73', coralA: '#F26B6B', coralB: '#F4A942', kelp: '#2F8A62', glow: '#00E5FF' },
        pacific_olive: { hull: '#6B7D5C', trim: '#C8A252', sand: '#D9BC84', rock: '#5A6158', coralA: '#E86A58', coralB: '#D98E38', kelp: '#3B7A54', glow: '#FF9E2C' },
        abyssal_cobalt: { hull: '#3C5B7C', trim: '#7AA3B8', sand: '#8EA2AE', rock: '#3B4858', coralA: '#B85AE6', coralB: '#38B8C8', kelp: '#23686B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_patina;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 6.2 * S,
        plinthH: 0.42 * S,
        plinthD: (fuselageLength + 1.8) * S,
        fuseLen: fuselageLength * 0.72 * S,
        rFuse: 0.62 * S,
        rNose: 0.46 * S,
        rSpinner: 0.16 * S,
        portWingSpan: 2.38 * S,
        stbdStubSpan: 1.18 * S,
        wingChordRoot: 1.24 * S,
        wingChordTip: 0.68 * S,
        wingThick: 0.19 * S,
        tailFinH: 1.12 * S
    });

    const matSand = makeMat('mat_wreck_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, aoBottom: 0.62 });
    const matRock = makeMat('mat_wreck_rock', 'stone_mineral', { color: pal.rock, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matHull = makeMat('mat_wreck_hull', 'primary_surface', { color: pal.hull, roughness: 0.52, metalness: 0.22, microKind: 'panel_lines', weathering: 'subtle' });
    const matTrim = makeMat('mat_wreck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.26 });
    const matMetal = makeMat('mat_wreck_metal', 'metal_hardware', { color: '#7D8B96', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matDarkMetal = makeMat('mat_wreck_dark_metal', 'metal_hardware', { color: '#38404A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_wreck_wood', 'wood_natural', { color: '#8A5E3B', roughness: 0.74, metalness: 0.03 });
    const matCoralA = makeMat('mat_wreck_coral_a', 'organic_skin', { color: pal.coralA, roughness: 0.46, metalness: 0.04 });
    const matCoralB = makeMat('mat_wreck_coral_b', 'organic_skin', { color: pal.coralB, roughness: 0.48, metalness: 0.04 });
    const matKelp = makeMat('mat_wreck_kelp', 'cloth_accent', { color: pal.kelp, roughness: 0.58, metalness: 0.02 });
    const matGlass = makeMat('mat_wreck_glass', 'glass_clear', {
        color: '#9BE0F5', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_wreck_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_patina;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wreck_sand) matByName.mat_wreck_sand.color.set(p.sand);
        if (matByName.mat_wreck_rock) matByName.mat_wreck_rock.color.set(p.rock);
        if (matByName.mat_wreck_hull) matByName.mat_wreck_hull.color.set(p.hull);
        if (matByName.mat_wreck_trim) matByName.mat_wreck_trim.color.set(p.trim);
        if (matByName.mat_wreck_coral_a) matByName.mat_wreck_coral_a.color.set(p.coralA);
        if (matByName.mat_wreck_coral_b) matByName.mat_wreck_coral_b.color.set(p.coralB);
        if (matByName.mat_wreck_kelp) matByName.mat_wreck_kelp.color.set(p.kelp);
        if (matByName.mat_wreck_bio_glow) {
            matByName.mat_wreck_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_wreck_bio_glow, g, 0.28);
            setNightEmissive(matByName.mat_wreck_bio_glow, g, 1.55);
        }
    });

    // ---- 1. Seabed Sand Plinth & Sculpted Drift Mounds ----
    const plinth = markNamedPart(makeMesh('wreck_seabed_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.4), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const duneSpecs = [
        ['seabed_dune_nose', 0.25 * S, 1.95 * S, 1.35, 0.34, 1.05],
        ['seabed_dune_stbd', -1.45 * S, 0.25 * S, 1.15, 0.28, 1.25],
        ['seabed_dune_aft', -0.20 * S, -2.05 * S, 1.40, 0.30, 0.95]
    ];
    for (const [dName, dx, dz, sx, sy, sz] of duneSpecs) {
        const dGeo = makeSmoothBlob(0.75 * S, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: sx, scaleY: sy, scaleZ: sz, seed: Math.round(rand() * 999) });
        const dMesh = makeMesh(dName, dGeo, matSand);
        dMesh.position.set(dx, L.plinthH + 0.04 * S, dz);
        animGroup.add(dMesh);
        dGeo.dispose();
    }

    // Porous Reef Limestone Boulders (makeImplicitBlob)
    const rockGeoA = makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], rx: 0.62 * S, ry: 0.44 * S, rz: 0.54 * S },
        { op: 'add', pos: [0.36 * S, 0.08 * S, 0.20 * S], rx: 0.38 * S, ry: 0.30 * S, rz: 0.36 * S },
        { op: 'sub', pos: [-0.14 * S, 0.24 * S, 0.38 * S], r: 0.22 * S }
    ], { resolution: 18, blend: 0.14, noiseAmp: 0.03, seed: 41 });
    const rockA = markNamedPart(makeMesh('reef_boulder_port', rockGeoA, matRock));
    rockA.position.set(2.05 * S, L.plinthH + 0.06 * S, 1.65 * S);
    rockA.rotation.y = 0.55;
    animGroup.add(rockA);
    rockGeoA.dispose();

    const rockGeoB = makeImplicitBlob([
        { op: 'add', pos: [0, 0.18 * S, 0], rx: 0.56 * S, ry: 0.48 * S, rz: 0.52 * S },
        { op: 'add', pos: [-0.34 * S, 0.08 * S, -0.22 * S], rx: 0.36 * S, ry: 0.28 * S, rz: 0.38 * S },
        { op: 'sub', pos: [0.18 * S, 0.22 * S, -0.34 * S], r: 0.20 * S }
    ], { resolution: 18, blend: 0.14, noiseAmp: 0.03, seed: 73 });
    const rockB = markNamedPart(makeMesh('reef_boulder_stbd', rockGeoB, matRock));
    rockB.position.set(-2.10 * S, L.plinthH + 0.05 * S, -1.65 * S);
    rockB.rotation.y = -0.75;
    animGroup.add(rockB);
    rockGeoB.dispose();

    // ---- 2. Main Wrecked Fuselage Assembly ----
    const fuselageGroup = makeGroup('wreck_fuselage_group');
    fuselageGroup.position.set(0.05 * S, L.plinthH + 0.48 * S, 0.32 * S);
    fuselageGroup.rotation.set(0.14, -0.10, 0.22);
    animGroup.add(fuselageGroup);

    const zAft = -L.fuseLen * 0.48;
    const zNose = L.fuseLen * 0.52;
    const fusePath = [
        [0, 0.04 * S, zAft],
        [0, 0.02 * S, zAft * 0.35],
        [0, 0, L.fuseLen * 0.12],
        [0, -0.02 * S, zNose - 0.22 * S],
        [0, -0.02 * S, zNose]
    ];
    const fuseStations = [
        { t: 0.0, profile: 'circle', scaleX: L.rFuse * 0.68, scaleY: L.rFuse * 0.72 },
        { t: 0.32, profile: 'circle', scaleX: L.rFuse * 0.94, scaleY: L.rFuse * 1.00 },
        { t: 0.66, profile: 'circle', scaleX: L.rFuse * 1.02, scaleY: L.rFuse * 1.06 },
        { t: 0.88, profile: 'circle', scaleX: L.rNose * 1.06, scaleY: L.rNose * 1.08 },
        { t: 1.0, profile: 'circle', scaleX: L.rNose * 0.92, scaleY: L.rNose * 0.94 }
    ];
    const hullGeo = makeLoftSurface(fusePath, fuseStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const hullMesh = markNamedPart(makeMesh('wreck_fuselage_hull', hullGeo, matHull));
    fuselageGroup.add(hullMesh);
    hullGeo.dispose();

    // Fuselage Structural Hull Bands & Dorsal Spine Fairing
    for (const [bi, bz, br] of [[1, zAft + 0.35 * S, L.rFuse * 0.80], [2, -0.15 * S, L.rFuse * 1.02], [3, zNose - 0.42 * S, L.rNose * 1.08]]) {
        const bandGeo = makeLatheProfile([
            [0, -0.06 * S], [br, -0.06 * S], [br + 0.035 * S, -0.03 * S],
            [br + 0.035 * S, 0.03 * S], [br, 0.06 * S], [0, 0.06 * S]
        ], 18);
        bandGeo.rotateX(Math.PI * 0.5);
        const band = makeMesh(`wreck_hull_band_${bi}`, bandGeo, matTrim);
        band.position.set(0, 0, bz);
        fuselageGroup.add(band);
        bandGeo.dispose();
    }

    const dorsalSpine = makeMesh('wreck_dorsal_spine', makeRoundedBox(0.24 * S, 0.22 * S, L.fuseLen * 0.52, 0.05 * S, 2, 2.4, 0.78), matTrim);
    dorsalSpine.position.set(0, L.rFuse * 0.94, zAft + L.fuseLen * 0.28);
    fuselageGroup.add(dorsalSpine);

    // Aft Broken Bulkhead & Exposed Internal Ribs (Back-3/4 Polish)
    const bulkhead = makeMesh('wreck_aft_bulkhead', makeRecessedPanel(L.rFuse * 1.18, L.rFuse * 1.24, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matDarkMetal);
    bulkhead.position.set(0, 0.04 * S, zAft - 0.04 * S);
    fuselageGroup.add(bulkhead);

    for (let ri = 0; ri < 3; ri++) {
        const ang = -0.6 + ri * 0.65;
        const pStart = [Math.sin(ang) * L.rFuse * 0.52, 0.04 * S + Math.cos(ang) * L.rFuse * 0.52, zAft + 0.05 * S];
        const pEnd = [Math.sin(ang) * L.rFuse * 0.46, 0.04 * S + Math.cos(ang) * L.rFuse * 0.48, zAft - 0.34 * S - ri * 0.06 * S];
        makeStrutBetween(`wreck_exposed_rib_${ri + 1}`, pStart, pEnd, 0.032 * S, matMetal, { parent: fuselageGroup, embed: 0.02 * S });
    }

    // Radial Engine Cowling, Cylinder Fins & Bent 3-Blade Propeller
    const cowlGeo = makeLatheProfile([
        [0, 0], [L.rNose * 0.96, 0], [L.rNose * 1.08, 0.12 * S],
        [L.rNose * 1.05, 0.36 * S], [L.rNose * 0.88, 0.46 * S], [L.rNose * 0.68, 0.44 * S],
        [L.rNose * 0.62, 0.24 * S], [0, 0.24 * S]
    ], 20);
    cowlGeo.rotateX(Math.PI * 0.5);
    const cowling = markNamedPart(makeMesh('wreck_engine_cowling', cowlGeo, matTrim));
    cowling.position.set(0, -0.02 * S, zNose - 0.06 * S);
    fuselageGroup.add(cowling);
    cowlGeo.dispose();

    const cylGeo = makeRoundedBox(0.11 * S, 0.22 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    for (let ci = 0; ci < 6; ci++) {
        const cAng = (ci / 6) * Math.PI * 2 + 0.25;
        const cyl = makeMesh(`wreck_radial_cyl_${ci + 1}`, cylGeo, matDarkMetal);
        cyl.position.set(Math.cos(cAng) * L.rNose * 0.58, -0.02 * S + Math.sin(cAng) * L.rNose * 0.58, zNose + 0.22 * S);
        cyl.rotation.z = cAng - Math.PI * 0.5;
        fuselageGroup.add(cyl);
    }
    cylGeo.dispose();

    const spinGeo = makeLatheProfile([
        [0, 0], [L.rSpinner, 0], [L.rSpinner * 0.92, 0.14 * S],
        [L.rSpinner * 0.55, 0.30 * S], [0.02 * S, 0.38 * S], [0, 0.39 * S]
    ], 16);
    spinGeo.rotateX(Math.PI * 0.5);
    const spinner = markNamedPart(makeMesh('wreck_prop_spinner', spinGeo, matMetal));
    spinner.position.set(0, -0.02 * S, zNose + 0.32 * S);
    fuselageGroup.add(spinner);
    spinGeo.dispose();

    const bladePts = [[-0.03 * S, 0], [-0.08 * S, 0.36 * S], [-0.06 * S, 0.72 * S], [0, 0.80 * S], [0.06 * S, 0.72 * S], [0.08 * S, 0.36 * S], [0.03 * S, 0]];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.036 * S, 0.008 * S, { cornerRadius: 0.015 * S });
    for (let pi = 0; pi < 3; pi++) {
        const bAng = (pi / 3) * Math.PI * 2 + 0.35;
        const blade = markNamedPart(makeMesh(`wreck_prop_blade_${pi + 1}`, bladeGeo, matDarkMetal));
        blade.position.set(0, -0.02 * S, zNose + 0.42 * S);
        blade.rotation.set(pi === 1 ? -0.42 : 0.16, 0, bAng);
        fuselageGroup.add(blade);
    }
    bladeGeo.dispose();

    // Open Vintage Cockpit Bay, Seat, Glare Shield & Half-Intact Canopy
    const cockpitZ = 0.28 * S;
    const cockpitCoaming = markNamedPart(makeMesh('wreck_cockpit_bay', makeRecessedPanel(0.68 * S, 0.34 * S, 1.18 * S, 0.09 * S, 0.24 * S, 0.03 * S, { upAxis: '+y' }), matDarkMetal));
    cockpitCoaming.position.set(0, L.rFuse * 0.86, cockpitZ);
    fuselageGroup.add(cockpitCoaming);

    const pilotSeat = makeMesh('wreck_pilot_seat', makeRoundedBox(0.42 * S, 0.48 * S, 0.14 * S, 0.03 * S, 2, 2.5), matWood);
    pilotSeat.position.set(0, L.rFuse * 1.02, cockpitZ - 0.26 * S);
    pilotSeat.rotation.x = -0.18;
    fuselageGroup.add(pilotSeat);

    const dashGlow = makeMesh('wreck_cockpit_dash', makeRoundedBox(0.44 * S, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.5), matGlow, false);
    dashGlow.position.set(0, L.rFuse * 1.00, cockpitZ + 0.34 * S);
    fuselageGroup.add(dashGlow);

    const canopyGlass = markNamedPart(makeMesh('wreck_canopy_glass', makeRoundedBox(0.56 * S, 0.32 * S, 0.66 * S, 0.11 * S, 2, 2.4, 0.82), matGlass, false));
    canopyGlass.position.set(0, L.rFuse * 1.16, cockpitZ + 0.18 * S);
    fuselageGroup.add(canopyGlass);

    for (const [fi, fz] of [[1, cockpitZ + 0.44 * S], [2, cockpitZ + 0.12 * S]]) {
        const bow = makeMesh(`wreck_canopy_bow_${fi}`, makeTaperedTube([
            [-0.29 * S, L.rFuse * 0.96, fz], [-0.24 * S, L.rFuse * 1.28, fz],
            [0, L.rFuse * 1.35, fz], [0.24 * S, L.rFuse * 1.28, fz], [0.29 * S, L.rFuse * 0.96, fz]
        ], 0.032 * S, 12, 8), matTrim);
        fuselageGroup.add(bow);
    }

    // ---- 3. Asymmetric Wings (Intact Port Wing + Snapped Starboard Stub & Detached Tip) ----
    const portWingGeo = makeLoftSurface(
        [[0.36 * S, -0.08 * S, 0.46 * S], [0.36 * S + L.portWingSpan * 0.55, 0.06 * S, 0.36 * S], [0.36 * S + L.portWingSpan, 0.18 * S, 0.24 * S]],
        [
            { t: 0.0, profile: 'airfoil', chord: L.wingChordRoot, thickness: L.wingThick },
            { t: 0.55, profile: 'airfoil', chord: L.wingChordRoot * 0.78, thickness: L.wingThick * 0.78 },
            { t: 1.0, profile: 'airfoil', chord: L.wingChordTip, thickness: L.wingThick * 0.55 }
        ],
        { tubularSeg: 12, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], planarAirfoil: true }
    );
    const portWing = markNamedPart(makeMesh('wreck_wing_port', portWingGeo, matHull));
    fuselageGroup.add(portWing);
    portWingGeo.dispose();

    const wingtipCap = makeMesh('wreck_wingtip_port', makeRoundedBox(0.18 * S, L.wingThick * 0.62, L.wingChordTip * 0.96, 0.05 * S, 2, 2.4), matTrim);
    wingtipCap.position.set(0.36 * S + L.portWingSpan + 0.04 * S, 0.18 * S, 0.24 * S);
    fuselageGroup.add(wingtipCap);

    // Under-Wing Seaplane Pontoon Float & Twin Struts (Port Side)
    const floatGeo = makeLatheProfile([
        [0, -0.48 * S], [0.14 * S, -0.40 * S], [0.18 * S, 0], [0.16 * S, 0.36 * S], [0.04 * S, 0.52 * S], [0, 0.54 * S]
    ], 14);
    floatGeo.rotateX(Math.PI * 0.5);
    const pontoon = markNamedPart(makeMesh('wreck_port_pontoon', floatGeo, matTrim));
    pontoon.position.set(1.68 * S, -0.36 * S, 0.36 * S);
    fuselageGroup.add(pontoon);
    floatGeo.dispose();

    for (const dz of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(`wreck_pontoon_strut_${dz > 0 ? 'f' : 'b'}`, [1.68 * S, 0.04 * S, 0.36 * S + dz], [1.68 * S, -0.26 * S, 0.36 * S + dz], 0.028 * S, matMetal, { parent: fuselageGroup, embed: 0.03 * S });
    }

    // Snapped Starboard Wing Stub + Exposed Spars
    const stbdWingGeo = makeLoftSurface(
        [[-0.36 * S, -0.08 * S, 0.46 * S], [-0.36 * S - L.stbdStubSpan, -0.18 * S, 0.38 * S]],
        [
            { t: 0.0, profile: 'airfoil', chord: L.wingChordRoot, thickness: L.wingThick },
            { t: 1.0, profile: 'airfoil', chord: L.wingChordRoot * 0.82, thickness: L.wingThick * 0.80 }
        ],
        { tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], planarAirfoil: true }
    );
    const stbdWing = markNamedPart(makeMesh('wreck_wing_stbd_stub', stbdWingGeo, matHull));
    fuselageGroup.add(stbdWing);
    stbdWingGeo.dispose();

    for (const [si, sz] of [[1, 0.58 * S], [2, 0.22 * S]]) {
        makeStrutBetween(`wreck_wing_spar_${si}`, [-0.36 * S - L.stbdStubSpan + 0.08 * S, -0.18 * S, sz], [-0.36 * S - L.stbdStubSpan - 0.34 * S, -0.22 * S, sz - 0.04 * S], 0.034 * S, matMetal, { parent: fuselageGroup, embed: 0.03 * S });
    }

    // Detached Starboard Wingtip Half-Buried in Sandbank
    const detachedTip = markNamedPart(makeMesh('wreck_detached_wingtip', makeRoundedBox(0.95 * S, 0.14 * S, 0.74 * S, 0.04 * S, 2, 2.4), matHull));
    detachedTip.position.set(-2.12 * S, L.plinthH + 0.14 * S, 0.82 * S);
    detachedTip.rotation.set(0.18, 0.46, -0.32);
    animGroup.add(detachedTip);

    // ---- 4. 512px Vintage Aviation Roundel & Side Registration Decals ----
    const roundelMat = makeCanvasDecal('mat_wreck_roundel', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#264466';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#F2EAD8';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.68, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#C9423B';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.34, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.10 });
    mountSurfaceDecal('wreck_port_wing_roundel', portWing, roundelMat, [0.58 * S, 0.58 * S], {
        face: '+y', shape: 'circle', offsetUV: [0.32 * S, 0.02 * S], surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: fuselageGroup
    });

    const stencilMat = makeCanvasDecal('mat_wreck_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = 'rgba(0,0,0,0)';
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2E8D2';
        ctx2d.fillRect(24, 34, w - 48, 18);
        ctx2d.fillRect(24, h - 52, w - 48, 18);
        ctx2d.font = 'bold 124px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RD-47', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.08 });
    mountSurfaceDecal('wreck_side_stencil', hullMesh, stencilMat, [0.88 * S, 0.42 * S], {
        face: '+x', offsetUV: [-0.45 * S, 0.04 * S], surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: fuselageGroup
    });

    // ---- 5. Severed Tail Fin & Sunken Salvage Cargo (Structure Knob) ----
    if (hasBrokenTailAndCargo) {
        const tailGroup = makeGroup('wreck_severed_tail_group');
        tailGroup.position.set(-0.35 * S, L.plinthH + 0.30 * S, -2.38 * S);
        tailGroup.rotation.set(-0.22, 0.42, -0.34);
        animGroup.add(tailGroup);

        const tailConeGeo = makeLatheProfile([
            [0, 0], [0.40 * S, 0], [0.34 * S, 0.48 * S], [0.18 * S, 0.92 * S], [0.06 * S, 1.05 * S], [0, 1.06 * S]
        ], 14);
        tailConeGeo.rotateX(-Math.PI * 0.5);
        const tailCone = markNamedPart(makeMesh('wreck_tail_cone', tailConeGeo, matHull));
        tailGroup.add(tailCone);
        tailConeGeo.dispose();

        const finPts = [[0, 0], [0.76 * S, 0], [0.46 * S, L.tailFinH], [0.10 * S, L.tailFinH * 0.94]];
        const finGeo = makeBeveledExtrude(finPts, 0.12 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.04 * S });
        const tailFin = markNamedPart(makeMesh('wreck_vertical_tail_fin', finGeo, matTrim));
        tailFin.position.set(0, 0.14 * S, -0.92 * S);
        tailGroup.add(tailFin);
        finGeo.dispose();

        const stabGeo = makeRoundedBox(1.56 * S, 0.10 * S, 0.48 * S, 0.03 * S, 2, 2.4);
        const horizStab = makeMesh('wreck_horiz_stabilizer', stabGeo, matHull);
        horizStab.position.set(0, 0.10 * S, -0.76 * S);
        tailGroup.add(horizStab);
        stabGeo.dispose();

        // Sunken Salvage Crate
        const crate = markNamedPart(makeMesh('wreck_salvage_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.56 * S, 0.64 * S, 0.04 * S, 2, 2.5)), matWood));
        crate.position.set(1.62 * S, L.plinthH + 0.22 * S, -1.35 * S);
        crate.rotation.set(0.10, -0.38, 0.14);
        animGroup.add(crate);

        const strapGeo = makeRoundedBox(0.80 * S, 0.08 * S, 0.68 * S, 0.015 * S, 1, 2.5);
        const crateStrap = makeMesh('wreck_crate_strap', strapGeo, matMetal);
        crateStrap.position.copy(crate.position);
        crateStrap.rotation.copy(crate.rotation);
        animGroup.add(crateStrap);
        strapGeo.dispose();

        // Diver's Underwater Marker Beacon
        const beaconBase = makeMesh('wreck_beacon_post', makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.04 * S, 1, 2.5), matDarkMetal);
        beaconBase.position.set(-1.72 * S, L.plinthH + 0.10 * S, 2.15 * S);
        animGroup.add(beaconBase);
        makeStrutBetween('wreck_beacon_stem', [-1.72 * S, L.plinthH + 0.16 * S, 2.15 * S], [-1.72 * S, L.plinthH + 0.78 * S, 2.15 * S], 0.032 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
        const beaconLens = markNamedPart(makeMesh('wreck_beacon_lens', new THREE.SphereGeometry(0.11 * S, 10, 8), matGlow, false));
        beaconLens.position.set(-1.72 * S, L.plinthH + 0.84 * S, 2.15 * S);
        animGroup.add(beaconLens);
    }

    // ---- 6. Baseline Reef Corals & Bioluminescent Tube Polyps ----
    const baseCorals = [
        ['reef_brain_coral_1', 1.48 * S, L.plinthH + 0.18 * S, 1.85 * S, 0.34 * S, matCoralA],
        ['reef_brain_coral_2', -1.48 * S, L.plinthH + 0.16 * S, -1.15 * S, 0.30 * S, matCoralB]
    ];
    for (const [cName, cx, cy, cz, cRad, cMat] of baseCorals) {
        const cGeo = makeSmoothBlob(cRad, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.84, scaleZ: 1.15, seed: Math.round(rand() * 500) });
        const cMesh = makeMesh(cName, cGeo, cMat);
        cMesh.position.set(cx, cy, cz);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    const polypGeo = makeLatheProfile([
        [0, 0], [0.08 * S, 0], [0.065 * S, 0.24 * S], [0.095 * S, 0.36 * S], [0.04 * S, 0.42 * S], [0, 0.43 * S]
    ], 10);
    const polypCapGeo = new THREE.SphereGeometry(0.065 * S, 8, 6);
    for (const [pi, px, py, pz, rx, rz] of [
        [1, 1.92 * S, L.plinthH + 0.38 * S, 1.48 * S, 0.16, -0.18],
        [2, -1.96 * S, L.plinthH + 0.40 * S, -1.52 * S, -0.14, 0.20],
        [3, 0.55 * S, L.plinthH + 0.24 * S, 2.38 * S, 0.20, 0.10]
    ]) {
        const stem = makeMesh(`bio_polyp_stem_${pi}`, polypGeo, matCoralB);
        stem.position.set(px, py, pz);
        stem.rotation.set(rx, 0, rz);
        const cap = makeMesh(`bio_polyp_glow_${pi}`, polypCapGeo, matGlow, false);
        cap.position.set(px + Math.sin(rz) * -0.40 * S, py + 0.41 * S, pz + Math.sin(rx) * 0.40 * S);
        animGroup.add(stem, cap);
    }
    polypGeo.dispose();
    polypCapGeo.dispose();

    // ---- 7. Lush Coral Overgrowth & Swaying Kelp Ribbons (Structure Knob) ----
    if (coralOvergrowth === 'lush') {
        const stagGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0, 0.42 * S, 0], r: [0.11 * S, 0.08 * S] },
            { op: 'add', a: [0, 0.22 * S, 0], b: [0.24 * S, 0.54 * S, 0.08 * S], r: [0.08 * S, 0.06 * S] },
            { op: 'add', a: [0, 0.26 * S, 0], b: [-0.22 * S, 0.58 * S, -0.10 * S], r: [0.08 * S, 0.06 * S] },
            { op: 'add', a: [0, 0.18 * S, 0], b: [0.06 * S, 0.48 * S, -0.22 * S], r: [0.07 * S, 0.05 * S] }
        ], { resolution: 16, blend: 0.10, noiseAmp: 0.015, seed: 109 });

        const stagHull = markNamedPart(makeMesh('coral_staghorn_hull', stagGeo, matCoralA));
        stagHull.position.set(0.32 * S, L.rFuse * 0.78, -0.42 * S);
        stagHull.rotation.set(-0.12, 0.35, -0.24);
        fuselageGroup.add(stagHull);

        const stagWing = makeMesh('coral_staghorn_wing', stagGeo, matCoralB);
        stagWing.position.set(1.22 * S, 0.08 * S, 0.32 * S);
        stagWing.rotation.set(0.08, -0.65, -0.18);
        stagWing.scale.setScalar(0.85);
        fuselageGroup.add(stagWing);

        const stagRock = makeMesh('coral_staghorn_reef', stagGeo, matCoralA);
        stagRock.position.set(-2.05 * S, L.plinthH + 0.34 * S, -1.48 * S);
        stagRock.rotation.y = 1.15;
        animGroup.add(stagRock);
        stagGeo.dispose();

        // Swaying Kelp Fronds
        const kelpAnchors = [
            [2.32 * S, 1.38 * S, 1.35 * S, 0.4],
            [2.18 * S, 1.88 * S, 1.12 * S, 1.5],
            [-2.28 * S, -1.32 * S, 1.28 * S, -0.8],
            [-1.85 * S, -1.92 * S, 1.05 * S, 2.1]
        ];
        for (const [ki, [kx, kz, kh, kYaw]] of kelpAnchors.entries()) {
            const kPts = [
                [0, 0, 0],
                [0.10 * S, kh * 0.34, 0.06 * S],
                [-0.08 * S, kh * 0.68, -0.05 * S],
                [0.06 * S, kh, 0.04 * S]
            ];
            const kGeo = makeTaperedTube(kPts, [0.065 * S, 0.095 * S, 0.075 * S, 0.025 * S], 12, 6, {
                profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1]
            });
            const kelp = makeMesh(`reef_kelp_frond_${ki + 1}`, kGeo, matKelp);
            kelp.position.set(kx, L.plinthH + 0.02 * S, kz);
            kelp.rotation.y = kYaw;
            animGroup.add(kelp);
            kGeo.dispose();
        }
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0.05 * S, L.plinthH + 1.48 * S, 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cockpit_perch', fuselageGroup, [0, L.rFuse * 0.96, cockpitZ - 0.05 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_seabed_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(fuselageGroup, { name: 'col_wreck_fuselage', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}