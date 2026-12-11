// Asset: rocket_launch_pad_trench | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama
// Concrete flame trench, blast deflector wedge, launch deck, umbilical gantry tower, and deluge system.

export const meta = {
    id: 'rocket_launch_pad_trench',
    name: 'Rocket Launch Pad Trench',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'launch_platform'],
    sceneTags: ['space', 'launchpad', 'rocket', 'trench', 'gantry', 'tower', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_concrete', options: ['apollo_concrete', 'orbital_slate', 'desert_testbed'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasUmbilicalArms: { type: 'boolean', group: 'structure', default: true },
        hasDelugeSystem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apollo Launch Complex',
            values: { colorway: 'apollo_concrete', accentColor: '', towerHeightRatio: 1.0, hasUmbilicalArms: true, hasDelugeSystem: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Desert Static Test Trench',
            values: { colorway: 'desert_testbed', accentColor: '', towerHeightRatio: 0.85, hasUmbilicalArms: false, hasDelugeSystem: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Heavy-Lift Orbital Pad',
            values: { colorway: 'apollo_concrete', accentColor: '', towerHeightRatio: 1.15, hasUmbilicalArms: true, hasDelugeSystem: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Countdown Pad',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', towerHeightRatio: 1.05, hasUmbilicalArms: true, hasDelugeSystem: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Pad with Deluge',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', towerHeightRatio: 0.95, hasUmbilicalArms: false, hasDelugeSystem: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'heavy_lift_launch_rocket',
        'crawler_transporter_rig',
        'mission_control_radar_dome',
        'cryogenic_propellant_tank_farm'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, placeOnPlinth, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_concrete', 'orbital_slate', 'desert_testbed'], 'apollo_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.85, 1.15, 1.0);
    const hasUmbilicalArms = options.hasUmbilicalArms !== undefined ? Boolean(options.hasUmbilicalArms) : true;
    const hasDelugeSystem = options.hasDelugeSystem !== undefined ? Boolean(options.hasDelugeSystem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, hasUmbilicalArms, hasDelugeSystem, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        apollo_concrete: {
            concrete: '#B8BDC4',
            scorched: '#3A3F47',
            gantry: '#C9443B',
            iron: '#3A414A',
            steel: '#B2BECB',
            hazard: '#E59B2D',
            glow: '#FF9E2C'
        },
        orbital_slate: {
            concrete: '#7D8794',
            scorched: '#282E38',
            gantry: '#355B8C',
            iron: '#2E343E',
            steel: '#C0CCD8',
            hazard: '#D4A24C',
            glow: '#00E5FF'
        },
        desert_testbed: {
            concrete: '#C7B69B',
            scorched: '#473D35',
            gantry: '#B85D34',
            iron: '#453F3A',
            steel: '#A8B2BC',
            hazard: '#E0A134',
            glow: '#FFAE34'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        apronW: 18.4 * S,
        apronH: 0.72 * S,
        apronD: 20.4 * S,
        wallX: 5.6 * S,
        wallW: 4.8 * S,
        wallH: 4.6 * S,
        wallD: 16.4 * S,
        trenchBedW: 6.1 * S,
        trenchBedH: 0.46 * S,
        trenchBedD: 18.2 * S,
        deflectorW: 5.3 * S,
        deflectorL: 9.8 * S,
        deflectorH: 3.35 * S,
        deckY: 5.32 * S,
        deckH: 0.86 * S,
        deckTopY: 5.75 * S,
        wellHalf: 2.15 * S,
        towerX: -5.85 * S,
        towerZ: -1.15 * S,
        towerW: 3.65 * S,
        towerD: 3.65 * S,
        towerH: 19.6 * S * towerHeightRatio,
        towerTiers: 5,
        rTank: 1.05 * S,
        rPipe: 0.24 * S,
        rMast: 0.16 * S,
        rBeacon: 0.26 * S,
        hasUmbilicalArms: hasUmbilicalArms ? 1 : 0,
        hasDelugeSystem: hasDelugeSystem ? 1 : 0
    });

    const matConcrete = makeMat('mat_pad_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matScorched = makeMat('mat_pad_scorched', 'stone_mineral', {
        color: pal.scorched, roughness: 0.90, metalness: 0.04, weathering: 'subtle'
    });
    const matGantry = makeMat('mat_gantry_steel', 'primary_surface', {
        color: pal.gantry, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62, microTexture: true, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_iron_frame', 'secondary_trim', {
        color: pal.iron, roughness: 0.50, metalness: 0.46, hdrMetalness: 0.78
    });
    const matSteel = makeMat('mat_blast_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_hazard_accent', 'cloth_accent', {
        color: pal.hazard, roughness: 0.46, metalness: 0.14
    });
    const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.22, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matBeacon = makeMat('mat_pad_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_concrete) matByName.mat_pad_concrete.color.set(p.concrete);
        if (matByName.mat_pad_scorched) matByName.mat_pad_scorched.color.set(p.scorched);
        if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.gantry);
        if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
        if (matByName.mat_blast_steel) matByName.mat_blast_steel.color.set(p.steel);
        if (matByName.mat_hazard_accent) matByName.mat_hazard_accent.color.set(p.hazard);
        if (matByName.mat_pad_beacon) {
            matByName.mat_pad_beacon.color.set(g);
            setDayEmissive(matByName.mat_pad_beacon, g, 0.32);
            setNightEmissive(matByName.mat_pad_beacon, g, 1.65);
        }
    });

    // 1. Concrete Foundation Apron & Flame Trench Bed
    const baseSubSlab = makeMesh('pad_foundation_curb', makeRoundedBox(L.apronW + 0.9 * S, 0.34 * S, L.apronD + 0.9 * S, 0.08 * S, 1, 2.4), matScorched);
    baseSubSlab.position.set(0, 0.17 * S, 0);
    animGroup.add(baseSubSlab);

    const apron = markNamedPart(makeMesh('pad_foundation_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.14 * S, 2, 2.5), matConcrete));
    apron.position.set(0, L.apronH * 0.5 + 0.24 * S, 0);
    animGroup.add(apron);

    const apronTopY = L.apronH + 0.24 * S;

    const trenchBed = markNamedPart(makeMesh('trench_refractory_bed', makeRoundedBox(L.trenchBedW, L.trenchBedH, L.trenchBedD, 0.08 * S, 2, 2.4), matScorched));
    trenchBed.position.set(0, apronTopY + L.trenchBedH * 0.5 - 0.03 * S, 0);
    animGroup.add(trenchBed);

    const trenchBedTopY = apronTopY + L.trenchBedH - 0.03 * S;

    // 2. Massive Sloped Concrete Flame-Trench Retaining Walls + Buttresses + Heat Baffles
    const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.18 * S, 2, 2.5, 0.90));
    const wallL = markNamedPart(makeMesh('trench_wall_l', wallGeo, matConcrete));
    wallL.position.set(-L.wallX, apronTopY + L.wallH * 0.5 - 0.04 * S, 0);
    const wallR = markNamedPart(makeMesh('trench_wall_r', wallGeo, matConcrete));
    wallR.position.set(L.wallX, apronTopY + L.wallH * 0.5 - 0.04 * S, 0);
    animGroup.add(wallL, wallR);
    wallGeo.dispose();

    const buttressGeo = makeRoundedBox(1.15 * S, L.wallH * 0.84, 0.95 * S, 0.10 * S, 1, 2.4, 0.65);
    const baffleGeo = makeRoundedBox(0.32 * S, L.wallH * 0.78, 0.68 * S, 0.05 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'l' : 'r';
        for (const [bi, bz] of [-5.8, -2.0, 2.0, 5.8].entries()) {
            const buttress = makeMesh(`trench_buttress_${tag}_${bi + 1}`, buttressGeo, matConcrete);
            buttress.position.set(sx * (L.wallX + L.wallW * 0.46), apronTopY + L.wallH * 0.41, bz * S);
            animGroup.add(buttress);
        }
        for (const [ri, rz] of [-4.6, 0, 4.6].entries()) {
            const baffle = makeMesh(`trench_heat_baffle_${tag}_${ri + 1}`, baffleGeo, matIron);
            baffle.position.set(sx * (L.wallX - L.wallW * 0.46), apronTopY + L.wallH * 0.44, rz * S);
            animGroup.add(baffle);
        }
    }
    buttressGeo.dispose();
    baffleGeo.dispose();

    // 3. Sculpted V-Shaped Steel Flame Deflector Wedge & Blast-Splitter Fins
    const halfDefL = L.deflectorL * 0.5;
    const deflectorPts = [
        [-halfDefL, 0],
        [-halfDefL * 0.52, L.deflectorH * 0.34],
        [-0.36 * S, L.deflectorH],
        [0.36 * S, L.deflectorH],
        [halfDefL * 0.52, L.deflectorH * 0.34],
        [halfDefL, 0]
    ];
    const deflectorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deflectorPts, L.deflectorW, 0.12 * S, {
        axis: 'x', cornerRadius: 0.14 * S, bevelSegments: 2
    }));
    const deflector = markNamedPart(makeMesh('flame_deflector_wedge', deflectorGeo, matSteel));
    deflector.position.set(0, trenchBedTopY - 0.04 * S, 0);
    animGroup.add(deflector);
    deflectorGeo.dispose();

    const apexBeam = makeMesh('flame_deflector_apex', makeRoundedBox(L.deflectorW + 0.14 * S, 0.34 * S, 0.88 * S, 0.06 * S, 1, 2.4), matIron);
    apexBeam.position.set(0, trenchBedTopY + L.deflectorH - 0.08 * S, 0);
    animGroup.add(apexBeam);

    const splitterPts = [
        [-halfDefL * 0.90, 0],
        [-halfDefL * 0.45, L.deflectorH * 0.46],
        [0, L.deflectorH * 0.96],
        [halfDefL * 0.45, L.deflectorH * 0.46],
        [halfDefL * 0.90, 0]
    ];
    const splitterGeo = makeBeveledExtrude(splitterPts, 0.22 * S, 0.04 * S, { axis: 'x', bevelSegments: 1 });
    for (const [fi, fx] of [-1.85, -0.62, 0.62, 1.85].entries()) {
        const fin = makeMesh(`deflector_splitter_fin_${fi + 1}`, splitterGeo, matIron);
        fin.position.set(fx * S, trenchBedTopY + 0.08 * S, 0);
        animGroup.add(fin);
    }
    splitterGeo.dispose();

    // 4. Elevated Framed Launch Table Deck (True Open Central Exhaust Shaft) & Hold-Down Clamps
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(3.45 * S, L.deckH, 10.8 * S, 0.10 * S, 2, 2.5));
    const deckGirderL = markNamedPart(makeMesh('launch_deck_girder_l', girderGeo, matIron));
    deckGirderL.position.set(-(L.wellHalf + 1.725 * S), L.deckY, 0);
    const deckGirderR = markNamedPart(makeMesh('launch_deck_girder_r', girderGeo, matIron));
    deckGirderR.position.set(L.wellHalf + 1.725 * S, L.deckY, 0);
    animGroup.add(deckGirderL, deckGirderR);
    girderGeo.dispose();

    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wellHalf * 2 + 0.16 * S, L.deckH - 0.06 * S, 3.25 * S, 0.09 * S, 2, 2.5));
    const deckHeaderF = markNamedPart(makeMesh('launch_deck_header_f', headerGeo, matIron));
    deckHeaderF.position.set(0, L.deckY - 0.03 * S, L.wellHalf + 1.625 * S);
    const deckHeaderB = markNamedPart(makeMesh('launch_deck_header_b', headerGeo, matIron));
    deckHeaderB.position.set(0, L.deckY - 0.03 * S, -(L.wellHalf + 1.625 * S));
    animGroup.add(deckHeaderF, deckHeaderB);
    headerGeo.dispose();

    // Hazard safety edge strips along launch table deck
    const hazardRailGeo = makeRoundedBox(0.32 * S, 0.16 * S, 10.4 * S, 0.03 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`launch_deck_hazard_rail_${sx < 0 ? 'l' : 'r'}`, hazardRailGeo, matHazard);
        rail.position.set(sx * (L.wellHalf + 3.22 * S), L.deckTopY + 0.05 * S, 0);
        animGroup.add(rail);
    }
    hazardRailGeo.dispose();

    // 4 Hold-Down Support Posts & Inward Clamps around central exhaust shaft
    const postGeo = makeRoundedBox(0.92 * S, 1.85 * S, 0.92 * S, 0.08 * S, 2, 2.5, 0.78);
    const jawGeo = makeRoundedBox(0.54 * S, 0.42 * S, 1.15 * S, 0.06 * S, 1, 2.4);
    const clampPositions = [
        [-2.38, -2.38, Math.PI * 0.25],
        [2.38, -2.38, -Math.PI * 0.25],
        [-2.38, 2.38, Math.PI * 0.75],
        [2.38, 2.38, -Math.PI * 0.75]
    ];
    for (const [ci, [cx, cz, cyaw]] of clampPositions.entries()) {
        const post = markNamedPart(makeMesh(`holddown_post_${ci + 1}`, postGeo, matSteel));
        post.position.set(cx * S, L.deckTopY + 0.88 * S, cz * S);
        animGroup.add(post);

        const jaw = makeMesh(`holddown_clamp_jaw_${ci + 1}`, jawGeo, matHazard);
        jaw.position.set(cx * 0.88 * S, L.deckTopY + 1.62 * S, cz * 0.88 * S);
        jaw.rotation.y = cyaw;
        animGroup.add(jaw);
    }
    postGeo.dispose();
    jawGeo.dispose();

    // 5. Front Right Access Control Bunker Vestibule & 512px Complex Signage Decals
    const entryVestibule = markNamedPart(makeMesh('pad_entry_bunker_vestibule', makeRecessedPanel(2.6 * S, 2.2 * S, 0.72 * S, 0.32 * S, 0.48 * S, 0.06 * S), matIron));
    entryVestibule.position.set(L.wallX, apronTopY + 1.12 * S, L.wallD * 0.5 + 0.08 * S);
    animGroup.add(entryVestibule);

    const bunkerCanopy = makeMesh('pad_entry_bunker_canopy', makeRoundedBox(3.1 * S, 0.28 * S, 1.25 * S, 0.05 * S, 1, 2.4), matHazard);
    bunkerCanopy.position.set(L.wallX, apronTopY + 2.34 * S, L.wallD * 0.5 + 0.42 * S);
    animGroup.add(bunkerCanopy);

    const matPadSign = makeCanvasDecal('mat_pad_signage', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 22, 0);
            ctx2d.lineTo(sx + 4, 30);
            ctx2d.lineTo(sx - 18, 30);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 34, w - 20, h - 44);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PAD LC-39A', w * 0.5, h * 0.56, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('FLAME TRENCH · KEEP CLEAR', w * 0.5, h * 0.83, w - 64);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });

    mountSurfaceDecal('pad_complex_sign_front', wallR, matPadSign, [3.2 * S, 1.18 * S], {
        face: '+z', offsetUV: [0, 1.38 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });
    mountSurfaceDecal('pad_complex_sign_rear', wallL, matPadSign, [3.2 * S, 1.18 * S], {
        face: '-z', offsetUV: [0, 0.95 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 6. Asymmetric Hero Umbilical & Fixed Service Gantry Tower (Left Trench Deck)
    const towerBaseY = apronTopY + L.wallH - 0.08 * S;
    const towerPlinth = markNamedPart(makeMesh('gantry_tower_plinth', makeRoundedBox(L.towerW + 0.52 * S, 0.78 * S, L.towerD + 0.52 * S, 0.10 * S, 2, 2.5), matScorched));
    towerPlinth.position.set(L.towerX, towerBaseY + 0.39 * S, L.towerZ);
    animGroup.add(towerPlinth);

    const towerDeckY = towerBaseY + 0.74 * S;
    const towerTopY = towerDeckY + L.towerH;

    const elevCore = markNamedPart(makeMesh('gantry_elevator_core', makeRoundedBox(1.58 * S, L.towerH, 1.58 * S, 0.08 * S, 2, 2.5), matIron));
    elevCore.position.set(L.towerX - 0.35 * S, towerDeckY + L.towerH * 0.5, L.towerZ);
    animGroup.add(elevCore);

    const colGeo = makeRoundedBox(0.38 * S, L.towerH + 0.12 * S, 0.38 * S, 0.05 * S, 1, 2.4);
    const colOffsets = [
        [-L.towerW * 0.44, -L.towerD * 0.44],
        [L.towerW * 0.44, -L.towerD * 0.44],
        [-L.towerW * 0.44, L.towerD * 0.44],
        [L.towerW * 0.44, L.towerD * 0.44]
    ];
    for (const [ci, [ox, oz]] of colOffsets.entries()) {
        const col = makeMesh(`gantry_corner_col_${ci + 1}`, colGeo, matGantry);
        col.position.set(L.towerX + ox, towerDeckY + L.towerH * 0.5, L.towerZ + oz);
        animGroup.add(col);
    }
    colGeo.dispose();

    const tierGeo = makeRoundedBox(L.towerW + 0.22 * S, 0.28 * S, L.towerD + 0.22 * S, 0.05 * S, 1, 2.4);
    for (let ti = 1; ti <= L.towerTiers; ti++) {
        const ty = towerDeckY + (L.towerH * ti) / L.towerTiers;
        const tier = makeMesh(`gantry_tier_platform_${ti}`, tierGeo, ti === L.towerTiers ? matIron : matGantry);
        tier.position.set(L.towerX, ty - 0.12 * S, L.towerZ);
        animGroup.add(tier);

        const prevY = towerDeckY + (L.towerH * (ti - 1)) / L.towerTiers;
        if (ti % 2 === 1) {
            animGroup.add(makeStrutBetween(
                `gantry_brace_f_${ti}`,
                [L.towerX - L.towerW * 0.42, prevY, L.towerZ + L.towerD * 0.42],
                [L.towerX + L.towerW * 0.42, ty - 0.14 * S, L.towerZ + L.towerD * 0.42],
                0.09 * S, matGantry, { embed: 0.04 * S, radialSeg: 6 }
            ));
            animGroup.add(makeStrutBetween(
                `gantry_brace_b_${ti}`,
                [L.towerX + L.towerW * 0.42, prevY, L.towerZ - L.towerD * 0.42],
                [L.towerX - L.towerW * 0.42, ty - 0.14 * S, L.towerZ - L.towerD * 0.42],
                0.09 * S, matGantry, { embed: 0.04 * S, radialSeg: 6 }
            ));
        } else {
            animGroup.add(makeStrutBetween(
                `gantry_brace_l_${ti}`,
                [L.towerX - L.towerW * 0.42, prevY, L.towerZ - L.towerD * 0.42],
                [L.towerX - L.towerW * 0.42, ty - 0.14 * S, L.towerZ + L.towerD * 0.42],
                0.09 * S, matGantry, { embed: 0.04 * S, radialSeg: 6 }
            ));
            animGroup.add(makeStrutBetween(
                `gantry_brace_r_${ti}`,
                [L.towerX + L.towerW * 0.42, prevY, L.towerZ + L.towerD * 0.42],
                [L.towerX + L.towerW * 0.42, ty - 0.14 * S, L.towerZ - L.towerD * 0.42],
                0.09 * S, matGantry, { embed: 0.04 * S, radialSeg: 6 }
            ));
        }
    }
    tierGeo.dispose();

    // Top Hammerhead Crane Boom, Lightning Spire & Aviation Warning Beacon
    const craneHouse = markNamedPart(makeMesh('gantry_crane_house', makeRoundedBox(2.2 * S, 1.35 * S, 2.2 * S, 0.10 * S, 2, 2.5), matSteel));
    craneHouse.position.set(L.towerX, towerTopY + 0.62 * S, L.towerZ);
    animGroup.add(craneHouse);

    const craneBoom = markNamedPart(makeMesh('gantry_crane_boom', makeRoundedBox(6.4 * S, 0.54 * S, 0.62 * S, 0.06 * S, 1, 2.4), matHazard));
    craneBoom.position.set(L.towerX + 1.85 * S, towerTopY + 1.48 * S, L.towerZ);
    animGroup.add(craneBoom);

    const craneCounterweight = makeMesh('gantry_crane_counterweight', makeRoundedBox(1.25 * S, 0.92 * S, 1.12 * S, 0.08 * S, 1, 2.4), matIron);
    craneCounterweight.position.set(L.towerX - 1.55 * S, towerTopY + 1.44 * S, L.towerZ);
    animGroup.add(craneCounterweight);

    const spireRodGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.06 * S, 3.6 * S], [0, 3.65 * S]], 8);
    const spireRod = markNamedPart(makeMesh('gantry_lightning_spire', spireRodGeo, matSteel));
    spireRod.position.set(L.towerX, towerTopY + 1.24 * S, L.towerZ);
    animGroup.add(spireRod);
    spireRodGeo.dispose();

    const spireTopY = towerTopY + 4.92 * S;
    const aviationBeacon = makeMesh('gantry_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false);
    aviationBeacon.position.set(L.towerX, spireTopY + 0.12 * S, L.towerZ);
    animGroup.add(aviationBeacon);

    // 7. Conditional Umbilical Swing Arms & Crew Access White-Room Bridge
    if (hasUmbilicalArms) {
        const armGeo = makeRoundedBox(4.35 * S, 0.36 * S, 0.44 * S, 0.05 * S, 1, 2.4);
        const headGeo = makeRoundedBox(0.58 * S, 0.72 * S, 0.78 * S, 0.06 * S, 1, 2.4);
        for (const [ai, frac] of [0.34, 0.56, 0.78].entries()) {
            const ay = towerDeckY + L.towerH * frac;
            const arm = markNamedPart(makeMesh(`umbilical_swing_arm_${ai + 1}`, armGeo, matSteel));
            arm.position.set(L.towerX + L.towerW * 0.42 + 2.05 * S, ay, L.towerZ + 0.48 * S);
            animGroup.add(arm);

            const head = makeMesh(`umbilical_clamp_head_${ai + 1}`, headGeo, matHazard);
            head.position.set(L.towerX + L.towerW * 0.42 + 4.22 * S, ay, L.towerZ + 0.48 * S);
            animGroup.add(head);

            animGroup.add(makeStrutBetween(
                `umbilical_tie_strut_${ai + 1}`,
                [L.towerX + L.towerW * 0.42, ay + 1.35 * S, L.towerZ + 0.48 * S],
                [L.towerX + L.towerW * 0.42 + 3.25 * S, ay + 0.12 * S, L.towerZ + 0.48 * S],
                0.065 * S, matIron, { embed: 0.04 * S, radialSeg: 6 }
            ));
        }
        armGeo.dispose();
        headGeo.dispose();

        const crewY = towerDeckY + L.towerH * 0.90;
        const crewBridge = markNamedPart(makeMesh('crew_access_bridge', makeRoundedBox(4.65 * S, 1.18 * S, 1.24 * S, 0.08 * S, 2, 2.5), matSteel));
        crewBridge.position.set(L.towerX + L.towerW * 0.42 + 2.22 * S, crewY, L.towerZ + 0.15 * S);
        animGroup.add(crewBridge);

        const whiteRoom = makeMesh('crew_white_room_dock', makeRoundedBox(0.95 * S, 1.36 * S, 1.44 * S, 0.08 * S, 2, 2.5), matConcrete);
        whiteRoom.position.set(L.towerX + L.towerW * 0.42 + 4.55 * S, crewY, L.towerZ + 0.15 * S);
        animGroup.add(whiteRoom);

        const bridgeWin = makeMesh('crew_bridge_window', makeRoundedBox(2.4 * S, 0.44 * S, 0.12 * S, 0.03 * S, 1, 2.4), matGlass, false);
        bridgeWin.position.set(L.towerX + L.towerW * 0.42 + 2.15 * S, crewY + 0.08 * S, L.towerZ + 0.78 * S);
        animGroup.add(bridgeWin);
    }

    // 8. Perimeter Lightning Arrestor Masts (Always Present for Spaceport Silhouette)
    const mastBaseGeo = makeRoundedBox(1.18 * S, 0.92 * S, 1.18 * S, 0.08 * S, 1, 2.4);
    const mastPoleGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.08 * S, 12.8 * S], [0, 12.85 * S]], 8);
    const mastLensGeo = new THREE.SphereGeometry(L.rBeacon * 0.78, 8, 6);
    for (const [mi, [mxR, mzR]] of [[0.86, 0.86], [-0.86, -0.86]].entries()) {
        const mBase = makeMesh(`lightning_mast_base_${mi + 1}`, mastBaseGeo, matIron);
        placeOnPlinth(mBase, apron, { xRatio: mxR, zRatio: mzR, margin: 0.35 * S, embed: 0.04 * S });
        animGroup.add(mBase);

        const mPole = makeMesh(`lightning_mast_pole_${mi + 1}`, mastPoleGeo, matSteel);
        mPole.position.set(mBase.position.x, mBase.position.y + 0.42 * S, mBase.position.z);
        animGroup.add(mPole);

        const mBeacon = makeMesh(`lightning_mast_beacon_${mi + 1}`, mastLensGeo, matBeacon, false);
        mBeacon.position.set(mBase.position.x, mBase.position.y + 13.32 * S, mBase.position.z);
        animGroup.add(mBeacon);
    }
    mastBaseGeo.dispose();
    mastPoleGeo.dispose();

    // 9. Conditional Water Deluge System, Pressure Accumulator Tanks & Perimeter Floodlights
    if (hasDelugeSystem) {
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.72, 0.12 * S], [L.rTank, 0.65 * S],
            [L.rTank, 2.55 * S], [L.rTank * 0.72, 3.08 * S], [0, 3.22 * S]
        ], 14);
        const cradleGeo = makeRoundedBox(2.25 * S, 0.74 * S, 2.25 * S, 0.08 * S, 1, 2.4);
        for (const [ti, tz] of [-3.6, 0.8].entries()) {
            const cradle = makeMesh(`deluge_tank_cradle_${ti + 1}`, cradleGeo, matScorched);
            cradle.position.set(L.wallX + 0.12 * S, apronTopY + L.wallH + 0.32 * S, tz * S);
            animGroup.add(cradle);

            const tank = markNamedPart(makeMesh(`deluge_pressure_tank_${ti + 1}`, tankGeo, matSteel));
            tank.position.set(L.wallX + 0.12 * S, apronTopY + L.wallH + 0.62 * S, tz * S);
            animGroup.add(tank);
        }
        tankGeo.dispose();
        cradleGeo.dispose();

        const delugePipeR = makeTaperedTube([
            [L.wallX + 0.12 * S, apronTopY + L.wallH + 1.05 * S, -3.6 * S],
            [L.wallX + 0.12 * S, apronTopY + L.wallH + 1.05 * S, 0.8 * S],
            [L.wellHalf + 1.85 * S, L.deckTopY + 0.28 * S, 0.8 * S],
            [L.wellHalf + 1.85 * S, L.deckTopY + 0.28 * S, -2.1 * S]
        ], L.rPipe, 18, 8);
        animGroup.add(markNamedPart(makeMesh('deluge_manifold_pipe_r', delugePipeR, matGantry)));
        delugePipeR.dispose();

        const nozzleGeo = makeLatheProfile([[0, 0], [0.28 * S, 0], [0.22 * S, 0.95 * S], [0.16 * S, 1.35 * S], [0, 1.38 * S]], 8);
        for (const [ni, [nx, nz, nRotZ]] of [
            [L.wellHalf + 0.65 * S, -1.2 * S, 0.72],
            [L.wellHalf + 0.65 * S, 1.2 * S, 0.72],
            [-(L.wellHalf + 0.65 * S), -1.2 * S, -0.72],
            [-(L.wellHalf + 0.65 * S), 1.2 * S, -0.72]
        ].entries()) {
            const nozzle = makeMesh(`deluge_water_nozzle_${ni + 1}`, nozzleGeo, matHazard);
            nozzle.position.set(nx, L.deckTopY + 0.08 * S, nz);
            nozzle.rotation.z = nRotZ;
            animGroup.add(nozzle);
        }
        nozzleGeo.dispose();

        const floodPostGeo = makeRoundedBox(0.46 * S, 2.65 * S, 0.46 * S, 0.06 * S, 1, 2.4);
        const floodHeadGeo = makeRoundedBox(0.95 * S, 0.48 * S, 0.52 * S, 0.05 * S, 1, 2.4);
        for (const [fi, [fxR, fzR]] of [[-0.86, 0.86], [0.86, -0.86]].entries()) {
            const fPost = makeMesh(`pad_floodlight_post_${fi + 1}`, floodPostGeo, matIron);
            placeOnPlinth(fPost, apron, { xRatio: fxR, zRatio: fzR, margin: 0.35 * S, embed: 0.04 * S });
            animGroup.add(fPost);

            const fHead = makeMesh(`pad_floodlight_head_${fi + 1}`, floodHeadGeo, matSteel);
            fHead.position.set(fPost.position.x, fPost.position.y + 1.48 * S, fPost.position.z);
            animGroup.add(fHead);

            const fLens = makeMesh(`pad_floodlight_lens_${fi + 1}`, mastLensGeo, matBeacon, false);
            fLens.position.set(fPost.position.x, fPost.position.y + 1.48 * S, fPost.position.z + (fzR > 0 ? -0.24 * S : 0.24 * S));
            animGroup.add(fLens);
        }
        floodPostGeo.dispose();
        floodHeadGeo.dispose();
    }
    mastLensGeo.dispose();

    // 10. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.wallX, apronTopY, L.wallD * 0.5 + 0.92 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [L.towerX, spireTopY + 0.45 * S, L.towerZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('launch_pad_center', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
        accepts: ['vfx_thruster', 'vfx_impact']
    });
    addSocket('deluge_pipe_port', animGroup, [L.wallX + L.wallW * 0.5 + 0.25 * S, apronTopY + 1.15 * S, -3.6 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider([baseSubSlab, apron, trenchBed], { name: 'col_pad_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wallL, deckGirderL], { name: 'col_trench_wall_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wallR, deckGirderR], { name: 'col_trench_wall_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerPlinth, elevCore, craneHouse], { name: 'col_gantry_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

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