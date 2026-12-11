// Asset: space_launch_clamp_tower | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'space_launch_clamp_tower',
    name: 'Space Launch Clamp Tower',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'rocket_launch_clamp'],
    sceneTags: ['space', 'launchpad', 'rocket', 'gantry', 'tower', 'clamp', 'landmark', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_red', options: ['apollo_red', 'orbital_slate', 'lunar_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.12, step: 0.05 },
        clampOpenRatio: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        hasCraneAndFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.05, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apollo Crimson Gantry',
            values: { colorway: 'apollo_red', accentColor: '', towerHeightRatio: 1.0, clampOpenRatio: 0.15, hasCraneAndFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Lunar Compact Tower',
            values: { colorway: 'lunar_ivory', accentColor: '', towerHeightRatio: 0.85, clampOpenRatio: 0.0, hasCraneAndFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Heavy-Lift Super Gantry',
            values: { colorway: 'apollo_red', accentColor: '', towerHeightRatio: 1.12, clampOpenRatio: 0.25, hasCraneAndFloodlights: true, nightMode: false, scale: 1.05 }
        },
        night_or_state: {
            label: 'Night Liftoff Retraction',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', towerHeightRatio: 1.05, clampOpenRatio: 0.85, hasCraneAndFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Orbital Slate Minimal',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', towerHeightRatio: 0.95, clampOpenRatio: 0.5, hasCraneAndFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['space_heavy_lift_rocket', 'space_crawler_transporter', 'space_cryo_fuel_depot', 'space_mission_control_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_red', 'orbital_slate', 'lunar_ivory'], 'apollo_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.85, 1.12, 1.0);
    const clampOpenRatio = clamp(options.clampOpenRatio, 0.0, 1.0, 0.15);
    const hasCraneAndFloodlights = options.hasCraneAndFloodlights !== undefined ? Boolean(options.hasCraneAndFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.05, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, clampOpenRatio, hasCraneAndFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_red: { tower: '#C83E2B', concrete: '#7A828E', darkSteel: '#363D47', brightMetal: '#B8C4D0', trim: '#D4A24C', glow: '#FF9E2C' },
        orbital_slate: { tower: '#3E4A59', concrete: '#5E6570', darkSteel: '#272C34', brightMetal: '#C4D0DC', trim: '#E0922B', glow: '#00E5FF' },
        lunar_ivory: { tower: '#E4DFD4', concrete: '#767E8A', darkSteel: '#383F49', brightMetal: '#B8C4D0', trim: '#D96B27', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 1.8 * S;
    const deckH = 1.8 * S;
    const deckTopY = plinthH + deckH;
    const towerH = 20.6 * S * towerHeightRatio;
    const crownH = 1.2 * S;
    const mastH = 3.8 * S;

    const L = strictLayout({
        S,
        towerHeightRatio,
        clampOpenRatio,
        hasCraneAndFloodlights,
        apronW: 11.4 * S,
        apronD: 11.0 * S,
        apronH: 0.48 * S,
        plinthW: 10.6 * S,
        plinthD: 10.2 * S,
        plinthH,
        deckW: 8.8 * S,
        deckD: 8.6 * S,
        deckH,
        deckTopY,
        towerW: 3.8 * S,
        towerD: 3.6 * S,
        towerH,
        towerZ: -1.85 * S,
        towerTopY: deckTopY + towerH,
        padZ: 2.05 * S,
        crownH,
        crownTopY: deckTopY + towerH + crownH,
        mastH,
        mastTopY: deckTopY + towerH + crownH + mastH,
        rCol: 0.24 * S,
        rTank: 1.08 * S,
        rBeacon: 0.26 * S
    });

    const matTower = makeMat('mat_lct_tower', 'primary_surface', {
        color: pal.tower, roughness: 0.46, metalness: 0.14, microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_lct_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDarkSteel = makeMat('mat_lct_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microTexture: true, microKind: 'panel_lines'
    });
    const matBrightMetal = makeMat('mat_lct_bright_metal', 'metal_hardware', {
        color: pal.brightMetal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_lct_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_lct_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lct_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_lct_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lct_tower) matByName.mat_lct_tower.color.set(p.tower);
        if (matByName.mat_lct_concrete) matByName.mat_lct_concrete.color.set(p.concrete);
        if (matByName.mat_lct_dark_steel) matByName.mat_lct_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_lct_bright_metal) matByName.mat_lct_bright_metal.color.set(p.brightMetal);
        if (matByName.mat_lct_trim) matByName.mat_lct_trim.color.set(p.trim);
        if (matByName.mat_lct_beacon) {
            matByName.mat_lct_beacon.color.set(g);
            setDayEmissive(matByName.mat_lct_beacon, g, 0.35);
            setNightEmissive(matByName.mat_lct_beacon, g, 1.65);
        }
    });

    // ---- 1. Stepped Launchpad Concrete Plinth, Flame Trench & Control Entry ----
    const baseApron = makeMesh('launchpad_base_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.12 * S, 1, 2.5), matConcrete);
    baseApron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(baseApron);

    const plinth = markNamedPart(makeMesh('launchpad_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.5), matDarkSteel));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const launchDeck = markNamedPart(makeMesh('launchpad_upper_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.14 * S, 2, 2.5, 0.96)), matConcrete));
    launchDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.03 * S, 0);
    animGroup.add(launchDeck);

    const deckRim = makeMesh('launchpad_deck_rim', makeRoundedBox(L.deckW + 0.28 * S, 0.28 * S, L.deckD + 0.28 * S, 0.06 * S, 1, 2.5), matTrim);
    deckRim.position.set(0, L.deckTopY - 0.14 * S, 0);
    animGroup.add(deckRim);

    const entryPortal = markNamedPart(makeMesh('launchpad_control_vestibule', makeRecessedPanel(2.3 * S, 1.55 * S, 0.62 * S, 0.26 * S, 0.42 * S, 0.05 * S), matDarkSteel));
    entryPortal.position.set(0, L.plinthH + 0.78 * S, L.deckD * 0.5 + 0.04 * S);
    animGroup.add(entryPortal);

    const matSign = makeCanvasDecal('mat_lct_signage', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.trim;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(28 + i * 26, h - 38, 14, 16);
        }
        ctx2d.fillStyle = '#F4F6F9';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PAD 39A · CLAMP TOWER', w * 0.5, h * 0.42, w - 72);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('launchpad_sign_plaque', launchDeck, matSign, [3.1 * S, 0.88 * S], {
        face: '+z', offsetUV: [0, 0.42 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // Flame trench exhaust pit & blast deflector wedges on +Z pad deck
    const flamePit = markNamedPart(makeMesh('launchpad_flame_trench', makeRecessedPanel(3.6 * S, 0.42 * S, 3.2 * S, 0.45 * S, 0.28 * S, 0.04 * S, { upAxis: '+y' }), matDarkSteel));
    flamePit.position.set(0, L.deckTopY + 0.08 * S, L.padZ);
    animGroup.add(flamePit);

    const blastWedgeGeo = makeRoundedBox(2.3 * S, 0.46 * S, 1.35 * S, 0.06 * S, 1, 2.5, 0.52);
    const blastWedge = makeMesh('launchpad_blast_deflector', blastWedgeGeo, matBrightMetal);
    blastWedge.position.set(0, L.deckTopY + 0.16 * S, L.padZ);
    animGroup.add(blastWedge);
    blastWedgeGeo.dispose();

    // Twin ground hold-down clamps flanking the rocket exhaust ring
    const holdDownBaseGeo = makeRoundedBox(0.76 * S, 0.85 * S, 0.92 * S, 0.08 * S, 1, 2.5, 0.78);
    const holdDownJawGeo = makeRoundedBox(0.56 * S, 0.42 * S, 0.64 * S, 0.06 * S, 1, 2.5);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const hdBase = markNamedPart(makeMesh(`holddown_clamp_${tag}`, holdDownBaseGeo, matTower));
        hdBase.position.set(sx * 2.15 * S, L.deckTopY + 0.40 * S, L.padZ);
        animGroup.add(hdBase);
        const hdJaw = makeMesh(`holddown_jaw_${tag}`, holdDownJawGeo, matTrim);
        hdJaw.position.set(sx * 1.82 * S, L.deckTopY + 0.88 * S, L.padZ);
        animGroup.add(hdJaw);
    }
    holdDownBaseGeo.dispose();
    holdDownJawGeo.dispose();

    // ---- 2. Main Lattice Gantry Tower (4 Columns, 5 Service Decks, Diagonal Bracing) ----
    const colHalfW = L.towerW * 0.5;
    const colHalfD = L.towerD * 0.5;
    const colCorners = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    const colGeo = makeRoundedBox(L.rCol * 2, L.towerH + 0.20 * S, L.rCol * 2, 0.06 * S, 1, 2.5);
    const shoeGeo = makeRoundedBox(0.92 * S, 0.65 * S, 0.92 * S, 0.08 * S, 1, 2.5, 0.72);
    for (const [tag, sx, sz] of colCorners) {
        const cx = sx * colHalfW;
        const cz = L.towerZ + sz * colHalfD;
        const col = markNamedPart(makeMesh(`gantry_column_${tag}`, colGeo, matTower));
        col.position.set(cx, L.deckTopY + L.towerH * 0.5 - 0.06 * S, cz);
        animGroup.add(col);
        const shoe = makeMesh(`gantry_anchor_shoe_${tag}`, shoeGeo, matDarkSteel);
        shoe.position.set(cx, L.deckTopY + 0.28 * S, cz);
        animGroup.add(shoe);
    }
    colGeo.dispose();
    shoeGeo.dispose();

    const bayCount = 5;
    const bayH = L.towerH / bayCount;
    const platGeo = makeRoundedBox(L.towerW + 0.48 * S, 0.34 * S, L.towerD + 0.48 * S, 0.06 * S, 1, 2.5);
    const railSideGeo = makeRoundedBox(0.10 * S, 0.52 * S, L.towerD + 0.32 * S, 0.02 * S, 1, 2.5);
    const railBackGeo = makeRoundedBox(L.towerW + 0.32 * S, 0.52 * S, 0.10 * S, 0.02 * S, 1, 2.5);

    for (let bi = 1; bi <= bayCount; bi++) {
        const yBot = L.deckTopY + (bi - 1) * bayH;
        const yTop = L.deckTopY + bi * bayH;

        if (bi < bayCount) {
            const plat = markNamedPart(makeMesh(`gantry_service_deck_${bi}`, platGeo, matDarkSteel));
            plat.position.set(0, yTop, L.towerZ);
            animGroup.add(plat);

            const railBack = makeMesh(`gantry_deck_rail_back_${bi}`, railBackGeo, matTrim);
            railBack.position.set(0, yTop + 0.40 * S, L.towerZ - colHalfD - 0.18 * S);
            animGroup.add(railBack);
            for (const [stag, sx] of [['l', 1], ['r', -1]]) {
                const railSide = makeMesh(`gantry_deck_rail_${stag}_${bi}`, railSideGeo, matTrim);
                railSide.position.set(sx * (colHalfW + 0.18 * S), yTop + 0.40 * S, L.towerZ);
                animGroup.add(railSide);
            }
        }

        // Diagonal X-bracing on Left (+X), Right (-X), and Rear (-Z) faces
        const zFront = L.towerZ + colHalfD;
        const zBack = L.towerZ - colHalfD;
        const xLeft = colHalfW;
        const xRight = -colHalfW;
        const braceR = 0.085 * S;

        makeStrutBetween(`gantry_brace_l_a_${bi}`, [xLeft, yBot + 0.18 * S, zFront], [xLeft, yTop - 0.18 * S, zBack], braceR, matTower, { embed: 0.05 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`gantry_brace_l_b_${bi}`, [xLeft, yBot + 0.18 * S, zBack], [xLeft, yTop - 0.18 * S, zFront], braceR, matTower, { embed: 0.05 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`gantry_brace_r_a_${bi}`, [xRight, yBot + 0.18 * S, zFront], [xRight, yTop - 0.18 * S, zBack], braceR, matTower, { embed: 0.05 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`gantry_brace_r_b_${bi}`, [xRight, yBot + 0.18 * S, zBack], [xRight, yTop - 0.18 * S, zFront], braceR, matTower, { embed: 0.05 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`gantry_brace_back_a_${bi}`, [xLeft, yBot + 0.18 * S, zBack], [xRight, yTop - 0.18 * S, zBack], braceR, matTower, { embed: 0.05 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`gantry_brace_back_b_${bi}`, [xRight, yBot + 0.18 * S, zBack], [xLeft, yTop - 0.18 * S, zBack], braceR, matTower, { embed: 0.05 * S, radialSeg: 6, parent: animGroup });
    }
    platGeo.dispose();
    railSideGeo.dispose();
    railBackGeo.dispose();

    // Central armored crew elevator core (provides solid core & back_34 depth)
    const elevCore = markNamedPart(makeMesh('gantry_elevator_core', makeRoundedBox(1.55 * S, L.towerH - 0.10 * S, 1.55 * S, 0.10 * S, 1, 2.5), matBrightMetal));
    elevCore.position.set(0, L.deckTopY + L.towerH * 0.5 - 0.05 * S, L.towerZ - 0.25 * S);
    animGroup.add(elevCore);

    const elevWindow = makeMesh('gantry_elevator_viewport', makeRoundedBox(0.68 * S, L.towerH * 0.78, 0.14 * S, 0.03 * S, 1, 2.5), matGlass, false);
    elevWindow.position.set(0, L.deckTopY + L.towerH * 0.5, L.towerZ - 0.25 * S - 0.78 * S);
    animGroup.add(elevWindow);

    // ---- 3. Hero Asymmetry: -X Cryogenic Pipe Stack + Sphere Tank & +X Telemetry Cabin ----
    const cryoPipeX = -colHalfW - 0.42 * S;
    const cryoPipeGeo = makeRoundedBox(0.28 * S, L.towerH * 0.92, 0.28 * S, 0.09 * S, 1, 2.5);
    const cryoCollarGeo = makeRoundedBox(0.46 * S, 0.20 * S, 0.46 * S, 0.05 * S, 1, 2.5);
    for (const [ptag, dz] of [['lox', -0.45 * S], ['lh2', 0.45 * S]]) {
        const pipe = markNamedPart(makeMesh(`cryo_riser_${ptag}`, cryoPipeGeo, matBrightMetal));
        pipe.position.set(cryoPipeX, L.deckTopY + L.towerH * 0.46, L.towerZ + dz);
        animGroup.add(pipe);
        for (let ci = 1; ci <= 4; ci++) {
            const collar = makeMesh(`cryo_collar_${ptag}_${ci}`, cryoCollarGeo, matTrim);
            collar.position.set(cryoPipeX, L.deckTopY + ci * bayH, L.towerZ + dz);
            animGroup.add(collar);
        }
    }
    cryoPipeGeo.dispose();
    cryoCollarGeo.dispose();

    // Spherical Cryo Fuel Tank seated on -X plinth apron via placeOnPlinth
    const cryoTankGroup = K.makeGroup('cryo_tank_assembly');
    const tankLatheGeo = makeLatheProfile([
        [0, 0], [0.72 * S, 0], [0.78 * S, 0.35 * S], [0.48 * S, 0.55 * S],
        [L.rTank, 1.45 * S], [L.rTank * 0.96, 1.85 * S], [0.68 * S, 2.38 * S], [0.22 * S, 2.65 * S], [0, 2.70 * S]
    ], 16);
    const cryoTankMesh = markNamedPart(makeMesh('cryo_storage_sphere', tankLatheGeo, matBrightMetal));
    cryoTankGroup.add(cryoTankMesh);
    const tankBand = makeMesh('cryo_sphere_equator_band', makeRoundedBox(L.rTank * 2.08, 0.22 * S, L.rTank * 2.08, 0.06 * S, 1, 2.5), matTrim);
    tankBand.position.set(0, 1.55 * S, 0);
    cryoTankGroup.add(tankBand);
    placeOnPlinth(cryoTankGroup, plinth, { xRatio: -0.78, zRatio: -0.35, margin: 0.28 * S, embed: 0.04 * S });
    animGroup.add(cryoTankGroup);

    // Bridge manifold pipe from cryo tank into -X tower riser
    makeStrutBetween(
        'cryo_feed_manifold',
        [cryoTankGroup.position.x + 0.45 * S, L.plinthH + 1.55 * S, cryoTankGroup.position.z],
        [cryoPipeX, L.deckTopY + 1.15 * S, L.towerZ - 0.45 * S],
        0.16 * S, matBrightMetal, { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
    );

    // Asymmetric +X Mid-Height Telemetry & Crew Control Cabin
    const cabinY = L.deckTopY + bayH * 3.0 + 0.85 * S;
    const cabinX = colHalfW + 1.05 * S;
    const cabin = markNamedPart(makeMesh('gantry_telemetry_cabin', makeRoundedBox(1.85 * S, 1.65 * S, 2.45 * S, 0.12 * S, 2, 2.5), matBrightMetal));
    cabin.position.set(cabinX, cabinY, L.towerZ);
    animGroup.add(cabin);

    const cabinGlass = makeMesh('gantry_telemetry_window', makeRoundedBox(1.42 * S, 0.72 * S, 0.18 * S, 0.04 * S, 1, 2.5), matGlass, false);
    cabinGlass.position.set(cabinX, cabinY + 0.18 * S, L.towerZ + 1.20 * S);
    animGroup.add(cabinGlass);

    const cabinStatus = makeMesh('gantry_telemetry_status_bar', makeRoundedBox(1.25 * S, 0.14 * S, 0.12 * S, 0.03 * S, 1, 2.5), matGlow, false);
    cabinStatus.position.set(cabinX, cabinY - 0.42 * S, L.towerZ + 1.22 * S);
    animGroup.add(cabinStatus);

    makeStrutBetween('cabin_support_strut_f', [colHalfW, cabinY - 1.55 * S, L.towerZ + 0.85 * S], [cabinX + 0.55 * S, cabinY - 0.78 * S, L.towerZ + 0.85 * S], 0.11 * S, matDarkSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('cabin_support_strut_b', [colHalfW, cabinY - 1.55 * S, L.towerZ - 0.85 * S], [cabinX + 0.55 * S, cabinY - 0.78 * S, L.towerZ - 0.85 * S], 0.11 * S, matDarkSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });

    // ---- 4. Articulated Retractable Clamp Arms & Umbilical Swing Arms (Zeroed Rest Pose) ----
    const armReachZ = L.padZ - (L.towerZ + colHalfD);
    const upperClampY = L.deckTopY + L.towerH * 0.78;
    const hingeFrontZ = L.towerZ + colHalfD;

    const upperArmGeo = makeRoundedBox(0.54 * S, 0.78 * S, armReachZ + 0.35 * S, 0.08 * S, 2, 2.5);
    const clampPadGeo = makeRoundedBox(0.32 * S, 0.96 * S, 1.35 * S, 0.06 * S, 1, 2.5);
    const hingeDrumGeo = makeLatheProfile([[0, -0.55 * S], [0.38 * S, -0.55 * S], [0.38 * S, 0.55 * S], [0, 0.55 * S]], 12);

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const pivot = mountPivotAtLocal(`clamp_upper_${tag}_pivot`, animGroup, [sx * colHalfW, upperClampY, hingeFrontZ], {
            role: 'clamp_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sx > 0 ? [-5, 80] : [-80, 5] }
        });
        const host = makeOffsetGroup(pivot, `clamp_upper_${tag}_offset`, {
            rot: [0, sx * clampOpenRatio * 1.15, 0]
        });

        const drum = makeMesh(`clamp_upper_hinge_${tag}`, hingeDrumGeo, matDarkSteel);
        host.add(drum);

        const boom = markNamedPart(makeMesh(`clamp_upper_boom_${tag}`, upperArmGeo, matTower));
        boom.position.set(-sx * 0.18 * S, 0, armReachZ * 0.52);
        host.add(boom);

        const pad = makeMesh(`clamp_upper_pad_${tag}`, clampPadGeo, matRubber);
        pad.position.set(-sx * 0.52 * S, 0, armReachZ - 0.12 * S);
        host.add(pad);

        const tipBeacon = makeMesh(`clamp_upper_beacon_${tag}`, makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.05 * S, 1, 2.5), matGlow, false);
        tipBeacon.position.set(-sx * 0.22 * S, 0.48 * S, armReachZ + 0.05 * S);
        host.add(tipBeacon);
    }
    upperArmGeo.dispose();
    clampPadGeo.dispose();
    hingeDrumGeo.dispose();

    // Mid-level Crew Access & Cryo Umbilical Swing Arm (+X front column)
    const umbY = L.deckTopY + L.towerH * 0.52;
    const umbPivot = mountPivotAtLocal('umbilical_arm_pivot', animGroup, [colHalfW, umbY, hingeFrontZ], {
        role: 'swing_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-5, 85] }
    });
    const umbHost = makeOffsetGroup(umbPivot, 'umbilical_arm_offset', { rot: [0, clampOpenRatio * 1.25, 0] });
    const umbBridge = markNamedPart(makeMesh('umbilical_access_bridge', makeRoundedBox(0.95 * S, 1.12 * S, armReachZ + 0.15 * S, 0.10 * S, 2, 2.5), matBrightMetal));
    umbBridge.position.set(-0.62 * S, 0, armReachZ * 0.50);
    umbHost.add(umbBridge);

    const umbCollar = makeMesh('umbilical_docking_collar', makeRoundedBox(1.18 * S, 1.28 * S, 0.48 * S, 0.08 * S, 1, 2.5), matTrim);
    umbCollar.position.set(-0.85 * S, 0, armReachZ + 0.02 * S);
    umbHost.add(umbCollar);

    const flexHoseGeo = makeTaperedTube([
        [-0.25 * S, -0.45 * S, 0.15 * S],
        [-0.35 * S, -0.92 * S, armReachZ * 0.38],
        [-0.55 * S, -0.82 * S, armReachZ * 0.72],
        [-0.75 * S, -0.35 * S, armReachZ - 0.10 * S]
    ], [0.13 * S, 0.11 * S, 0.11 * S, 0.13 * S], 14, 8);
    umbHost.add(makeMesh('umbilical_cryo_hose', flexHoseGeo, matDarkSteel));
    flexHoseGeo.dispose();

    // Lower Tail-Service Clamp Arm (-X front column)
    const lowArmY = L.deckTopY + L.towerH * 0.28;
    const lowPivot = mountPivotAtLocal('clamp_lower_pivot', animGroup, [-colHalfW, lowArmY, hingeFrontZ], {
        role: 'swing_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 5] }
    });
    const lowHost = makeOffsetGroup(lowPivot, 'clamp_lower_offset', { rot: [0, -clampOpenRatio * 1.25, 0] });
    const lowBoom = markNamedPart(makeMesh('clamp_lower_service_boom', makeRoundedBox(0.68 * S, 0.64 * S, armReachZ * 0.92, 0.08 * S, 1, 2.5), matTower));
    lowBoom.position.set(0.42 * S, 0, armReachZ * 0.46);
    lowHost.add(lowBoom);
    const lowHead = makeMesh('clamp_lower_head', makeRoundedBox(0.88 * S, 0.78 * S, 0.56 * S, 0.06 * S, 1, 2.5), matTrim);
    lowHead.position.set(0.55 * S, 0, armReachZ * 0.92);
    lowHost.add(lowHead);

    // ---- 5. Crown Equipment Deck, Lightning Arrestor Spire & Optional Crane/Floodlights ----
    const crownDeck = markNamedPart(makeMesh('gantry_crown_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.95 * S, L.crownH, L.towerD + 0.95 * S, 0.12 * S, 2, 2.5)), matDarkSteel));
    crownDeck.position.set(0, L.towerTopY + L.crownH * 0.5 - 0.04 * S, L.towerZ);
    animGroup.add(crownDeck);

    const crownTrim = makeMesh('gantry_crown_trim', makeRoundedBox(L.towerW + 1.12 * S, 0.26 * S, L.towerD + 1.12 * S, 0.06 * S, 1, 2.5), matTrim);
    crownTrim.position.set(0, L.crownTopY - 0.14 * S, L.towerZ);
    animGroup.add(crownTrim);

    const hvacUnit = makeMesh('gantry_crown_hvac', makeRoundedBox(1.45 * S, 0.72 * S, 1.15 * S, 0.08 * S, 1, 2.5), matBrightMetal);
    hvacUnit.position.set(-0.85 * S, L.crownTopY + 0.34 * S, L.towerZ - 0.55 * S);
    animGroup.add(hvacUnit);

    // Central Lightning Arrestor Mast + Helical Grounding Cable + Aviation Beacon
    const mastGeo = makeLatheProfile([
        [0, 0], [0.36 * S, 0], [0.28 * S, 0.65 * S], [0.14 * S, L.mastH * 0.75], [0.06 * S, L.mastH], [0, L.mastH]
    ], 12);
    const lightningMast = markNamedPart(makeMesh('gantry_lightning_mast', mastGeo, matBrightMetal));
    lightningMast.position.set(0, L.crownTopY - 0.04 * S, L.towerZ);
    animGroup.add(lightningMast);

    const groundRibbonGeo = wrapRibbonOnSurface((y, t) => (0.34 * S) * (1 - 0.72 * t) + 0.05 * S, L.crownTopY + 0.25 * S, L.mastTopY - 0.45 * S, {
        turns: 2.0, samples: 24, thickness: 0.06 * S, width: 0.12 * S, embed: 0.015 * S
    });
    const groundRibbon = makeMesh('gantry_lightning_coil', groundRibbonGeo, matTrim);
    groundRibbon.position.set(0, 0, L.towerZ);
    animGroup.add(groundRibbon);
    groundRibbonGeo.dispose();

    const aviationBeacon = markNamedPart(makeMesh('gantry_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    aviationBeacon.position.set(0, L.mastTopY + L.rBeacon * 0.65, L.towerZ);
    animGroup.add(aviationBeacon);

    if (hasCraneAndFloodlights) {
        // Asymmetric Top Hammerhead Jib Crane on +X crown corner
        const craneX = colHalfW * 0.55;
        const craneZ = L.towerZ + 0.45 * S;
        const craneMast = markNamedPart(makeMesh('gantry_crane_mast', makeRoundedBox(0.56 * S, 2.15 * S, 0.56 * S, 0.06 * S, 1, 2.5), matTrim));
        craneMast.position.set(craneX, L.crownTopY + 1.02 * S, craneZ);
        animGroup.add(craneMast);

        const craneJib = markNamedPart(makeMesh('gantry_crane_jib', makeRoundedBox(0.52 * S, 0.54 * S, 5.4 * S, 0.06 * S, 1, 2.5), matTrim));
        craneJib.position.set(craneX, L.crownTopY + 1.85 * S, craneZ + 1.25 * S);
        animGroup.add(craneJib);

        const craneCounter = makeMesh('gantry_crane_counterweight', makeRoundedBox(0.92 * S, 0.78 * S, 1.05 * S, 0.08 * S, 1, 2.5), matDarkSteel);
        craneCounter.position.set(craneX, L.crownTopY + 1.72 * S, craneZ - 1.35 * S);
        animGroup.add(craneCounter);

        const craneHook = makeMesh('gantry_crane_trolley', makeRoundedBox(0.46 * S, 0.42 * S, 0.58 * S, 0.05 * S, 1, 2.5), matDarkSteel);
        craneHook.position.set(craneX, L.crownTopY + 1.44 * S, craneZ + 3.15 * S);
        animGroup.add(craneHook);

        makeStrutBetween('crane_tie_front', [craneX, L.crownTopY + 2.08 * S, craneZ], [craneX, L.crownTopY + 2.04 * S, craneZ + 3.45 * S], 0.055 * S, matDarkSteel, { embed: 0.04 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween('crane_tie_rear', [craneX, L.crownTopY + 2.08 * S, craneZ], [craneX, L.crownTopY + 2.02 * S, craneZ - 1.35 * S], 0.055 * S, matDarkSteel, { embed: 0.04 * S, radialSeg: 6, parent: animGroup });

        // 4 Corner Launchpad Floodlight Towers seated safely via placeOnPlinth
        const flPoleGeo = makeRoundedBox(0.32 * S, 3.4 * S, 0.32 * S, 0.05 * S, 1, 2.5, 0.72);
        const flHeadGeo = makeRoundedBox(0.92 * S, 0.52 * S, 0.42 * S, 0.06 * S, 1, 2.5);
        const flLensGeo = makeRoundedBox(0.76 * S, 0.34 * S, 0.14 * S, 0.03 * S, 1, 2.5);
        const flCoords = [
            ['fl', 0.84, 0.84, -Math.PI * 0.75],
            ['fr', -0.84, 0.84, Math.PI * 0.75],
            ['bl', 0.84, -0.84, -Math.PI * 0.25],
            ['br', -0.84, -0.84, Math.PI * 0.25]
        ];
        for (const [ftag, fx, fz, fyaw] of flCoords) {
            const flGroup = K.makeGroup(`launchpad_floodlight_${ftag}`);
            const pole = makeMesh(`floodlight_pole_${ftag}`, flPoleGeo, matDarkSteel);
            pole.position.set(0, 1.70 * S, 0);
            flGroup.add(pole);

            const head = makeMesh(`floodlight_head_${ftag}`, flHeadGeo, matBrightMetal);
            head.position.set(0, 3.45 * S, 0);
            head.rotation.set(-0.32, fyaw, 0);
            flGroup.add(head);

            const lens = makeMesh(`floodlight_lens_${ftag}`, flLensGeo, matGlow, false);
            lens.position.set(0, 0, 0.18 * S);
            head.add(lens);

            placeOnPlinth(flGroup, plinth, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.04 * S });
            animGroup.add(flGroup);
        }
        flPoleGeo.dispose();
        flHeadGeo.dispose();
        flLensGeo.dispose();
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.deckD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.mastTopY + 0.55 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [0, L.deckTopY + 0.22 * S, L.padZ], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_impact'] });
    addSocket('pipe_port_1', animGroup, [cryoTankGroup.position.x - L.rTank - 0.18 * S, L.plinthH + 1.55 * S, cryoTankGroup.position.z], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, launchDeck], { name: 'col_launchpad_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_gantry_tower', type: 'box', parentNode: animGroup,
        center: [0, L.deckTopY + (L.towerH + L.crownH) * 0.5, L.towerZ],
        halfExtents: [L.towerW * 0.58, (L.towerH + L.crownH) * 0.5, L.towerD * 0.58],
        layer: 'architecture'
    });
    addAutoCollider(cryoTankGroup, { name: 'col_cryo_tank', type: 'box', parentNode: animGroup, layer: 'architecture' });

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