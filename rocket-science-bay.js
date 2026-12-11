// Asset: rocket_science_bay | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Monumental 16D_world_landmark vertical rocket assembly & science research bay with sliding blast doors, lab dome, cryo farm, and roof gantry.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only | Height: 24-33 m

export const meta = {
    id: 'rocket_science_bay',
    name: 'Rocket Science Bay',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'rocket_assembly_bay', 'night_beacon'],
    sceneTags: ['space', 'rocket', 'science', 'bay', 'hangar', 'launchpad', 'research', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_ceramic', options: ['nasa_ceramic', 'orbital_cobalt', 'mars_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gantryHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        bayDoorOpen: { type: 'number', group: 'structure', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        hasTelemetryArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ceramic Assembly Bay', values: { colorway: 'nasa_ceramic', accentColor: '', gantryHeightRatio: 1.0, bayDoorOpen: 0.25, hasTelemetryArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mars Hangar', values: { colorway: 'mars_foundry', accentColor: '', gantryHeightRatio: 0.9, bayDoorOpen: 0.0, hasTelemetryArray: false, nightMode: false, scale: 0.95 } },
        grand_max: { label: 'Grand Launch Complex', values: { colorway: 'nasa_ceramic', accentColor: '#FF9E2C', gantryHeightRatio: 1.15, bayDoorOpen: 0.85, hasTelemetryArray: true, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Night Countdown Bay', values: { colorway: 'orbital_cobalt', accentColor: '#00E5FF', gantryHeightRatio: 1.05, bayDoorOpen: 0.6, hasTelemetryArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Bay Cobalt Lab', values: { colorway: 'orbital_cobalt', accentColor: '#FF3B6B', gantryHeightRatio: 1.1, bayDoorOpen: 1.0, hasTelemetryArray: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['orbital_launch_gantry', 'cryo_fuel_depot', 'deep_space_radar_dish', 'lunar_rover_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        inferHeroMechVehicleRoleProfile, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_ceramic', 'orbital_cobalt', 'mars_foundry'], 'nasa_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gantryHeightRatio = clamp(options.gantryHeightRatio, 0.9, 1.15, 1.0);
    const bayDoorOpen = clamp(options.bayDoorOpen, 0.0, 1.0, 0.25);
    const hasTelemetryArray = options.hasTelemetryArray !== undefined ? Boolean(options.hasTelemetryArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, gantryHeightRatio, bayDoorOpen, hasTelemetryArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_ceramic: { ceramic: '#EAEFF4', trim: '#D95B38', steel: '#525C68', concrete: '#78808A', dark: '#2E343D', glow: '#00E5FF', glass: '#7BC8E8' },
        orbital_cobalt: { ceramic: '#354866', trim: '#D4A24C', steel: '#8B98A8', concrete: '#4C535E', dark: '#1E242E', glow: '#00E5FF', glass: '#8FD3F4' },
        mars_foundry: { ceramic: '#C8B8A2', trim: '#C94B32', steel: '#4D4744', concrete: '#6B5D54', dark: '#2B2523', glow: '#FF9E2C', glass: '#9AC4D6' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        apronW: 15.2 * S, apronH: 0.55 * S, apronD: 14.2 * S,
        plinthW: 13.6 * S, plinthH: 1.4 * S, plinthD: 12.6 * S,
        bayW: 10.4 * S, bayH: 14.8 * S * gantryHeightRatio, bayD: 9.4 * S, bayZ: -0.2 * S,
        vestW: 5.8 * S, vestH: 10.6 * S, vestD: 1.35 * S,
        roofDeckH: 1.55 * S,
        gantryH: 8.4 * S * gantryHeightRatio,
        mastH: 1.65 * S,
        rLabDrum: 2.35 * S, labDrumH: 6.6 * S, labX: -7.1 * S, labZ: -0.3 * S,
        rCryoTank: 1.45 * S, cryoX: 7.35 * S, cryoZ: -0.4 * S,
        doorSlideMax: 1.95 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_bay_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
    const matCeramic = makeMat('mat_bay_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.44, metalness: 0.06, microTexture: true, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_bay_trim', 'secondary_trim', { color: pal.trim, roughness: 0.48, metalness: 0.14 });
    const matSteel = makeMat('mat_bay_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matDark = makeMat('mat_bay_dark', 'metal_hardware', { color: pal.dark, roughness: 0.32, metalness: 0.48, hdrMetalness: 0.78 });
    const matGlass = makeMat('mat_bay_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.62, depthWrite: false });
    const matGlow = makeMat('mat_bay_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bay_concrete) matByName.mat_bay_concrete.color.set(p.concrete);
        if (matByName.mat_bay_ceramic) matByName.mat_bay_ceramic.color.set(p.ceramic);
        if (matByName.mat_bay_trim) matByName.mat_bay_trim.color.set(p.trim);
        if (matByName.mat_bay_steel) matByName.mat_bay_steel.color.set(p.steel);
        if (matByName.mat_bay_dark) matByName.mat_bay_dark.color.set(p.dark);
        if (matByName.mat_bay_glass) matByName.mat_bay_glass.color.set(p.glass);
        if (matByName.mat_bay_glow) {
            matByName.mat_bay_glow.color.set(g);
            setDayEmissive(matByName.mat_bay_glow, g, 0.38);
            setNightEmissive(matByName.mat_bay_glow, g, 1.65);
        }
    });

    // ---- 1. Foundation Apron & Blast Plinth ----
    const apron = markNamedPart(makeMesh('bay_apron_slab', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.12 * S, 1, L.smoothness), matConcrete));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh('bay_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, L.smoothness), matDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const rampStep1 = makeMesh('bay_ramp_step_upper', makeRoundedBox(6.4 * S, 0.96 * S, 1.35 * S, 0.08 * S, 1, L.smoothness), matConcrete);
    rampStep1.position.set(0, 0.48 * S, L.plinthD * 0.5 + 0.45 * S);
    const rampStep2 = makeMesh('bay_ramp_step_lower', makeRoundedBox(6.8 * S, 0.48 * S, 1.25 * S, 0.08 * S, 1, L.smoothness), matConcrete);
    rampStep2.position.set(0, 0.24 * S, L.plinthD * 0.5 + 1.52 * S);
    animGroup.add(rampStep1, rampStep2);

    const bollardGeo = makeRoundedBox(0.42 * S, 0.88 * S, 0.42 * S, 0.06 * S, 1, L.smoothness);
    for (const [bx, bz, tag] of [[-0.86, 0.86, 'fl'], [0.86, 0.86, 'fr'], [-0.86, -0.86, 'bl'], [0.86, -0.86, 'br']]) {
        const bol = makeMesh(`bay_plinth_bollard_${tag}`, bollardGeo, matTrim);
        placeOnPlinth(bol, plinth, { xRatio: bx, zRatio: bz, margin: 0.25 * S, embed: 0.05 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // ---- 2. Main Vertical Assembly Hall & Buttresses ----
    const bayBaseY = L.plinthH - 0.04 * S;
    const bayHall = markNamedPart(makeMesh('bay_main_hall', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.bayH, L.bayD, 0.22 * S, 2, L.smoothness, 0.94)), matCeramic));
    bayHall.position.set(0, bayBaseY + L.bayH * 0.5, L.bayZ);
    animGroup.add(bayHall);

    const buttressGeo = makeRoundedBox(0.95 * S, L.bayH * 0.96, 1.05 * S, 0.10 * S, 1, L.smoothness, 0.86);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const butt = makeMesh(`bay_corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matSteel);
            butt.position.set(sx * (L.bayW * 0.48), bayBaseY + L.bayH * 0.48, L.bayZ + sz * (L.bayD * 0.46));
            animGroup.add(butt);
        }
    }
    buttressGeo.dispose();

    const beltGeo = makeRoundedBox(1, 0.42 * S, 1, 0.06 * S, 1, L.smoothness);
    for (let bi = 1; bi <= 3; bi++) {
        const t = bi * 0.25;
        const bw = L.bayW * (1 - 0.06 * t) + 0.34 * S;
        const bd = L.bayD * (1 - 0.06 * t) + 0.34 * S;
        const belt = makeMesh(`bay_belt_rib_${bi}`, beltGeo, bi === 2 ? matTrim : matSteel);
        belt.scale.set(bw, 1, bd);
        belt.position.set(0, bayBaseY + L.bayH * t, L.bayZ);
        animGroup.add(belt);
    }
    beltGeo.dispose();

    // ---- 3. Recessed Front Vestibule & Articulated Sliding Blast Doors ----
    const frontWallZ = L.bayZ + L.bayD * 0.5;
    const vestZ = frontWallZ + 0.42 * S;
    const vestibule = markNamedPart(makeMesh('bay_front_vestibule', makeRecessedPanel(L.vestW, L.vestH, L.vestD, 0.45 * S, 0.85 * S, 0.08 * S), matDark));
    vestibule.position.set(0, bayBaseY + L.vestH * 0.5, vestZ);
    animGroup.add(vestibule);

    const alcoveLight = makeMesh('bay_alcove_strip_glow', makeRoundedBox(3.8 * S, 0.22 * S, 0.16 * S, 0.04 * S, 1, L.smoothness), matGlow, false);
    alcoveLight.position.set(0, bayBaseY + L.vestH - 0.72 * S, vestZ + L.vestD * 0.5 - 0.76 * S);
    animGroup.add(alcoveLight);

    const doorW = 2.38 * S;
    const doorH = 9.45 * S;
    const doorD = 0.24 * S;
    const doorY = bayBaseY + doorH * 0.5 + 0.08 * S;
    const doorZ = vestZ + 0.26 * S;
    const slideDist = bayDoorOpen * L.doorSlideMax;

    const doorGeo = makeRoundedBox(doorW, doorH, doorD, 0.06 * S, 1, L.smoothness);
    const doorRibGeo = makeRoundedBox(doorW * 0.76, 0.32 * S, 0.08 * S, 0.03 * S, 1, L.smoothness);

    const doorLPivot = mountPivotAtLocal('blast_door_l_pivot', animGroup, [doorW * 0.5 + 0.03 * S, doorY, doorZ], {
        role: 'door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.doorSlideMax] }, defaultOpenRatio: bayDoorOpen
    });
    const doorLOffset = makeOffsetGroup(doorLPivot, 'blast_door_l_offset', { rot: [0, 0, 0], pos: [slideDist, 0, 0] });
    const doorLMesh = markNamedPart(makeMesh('bay_blast_door_l', doorGeo, matSteel));
    const doorLRib1 = makeMesh('bay_blast_door_l_rib1', doorRibGeo, matTrim);
    doorLRib1.position.set(0, 2.2 * S, doorD * 0.5 + 0.03 * S);
    const doorLRib2 = makeMesh('bay_blast_door_l_rib2', doorRibGeo, matTrim);
    doorLRib2.position.set(0, -2.2 * S, doorD * 0.5 + 0.03 * S);
    doorLOffset.add(doorLMesh, doorLRib1, doorLRib2);

    const doorRPivot = mountPivotAtLocal('blast_door_r_pivot', animGroup, [-(doorW * 0.5 + 0.03 * S), doorY, doorZ], {
        role: 'door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.doorSlideMax, 0] }, defaultOpenRatio: bayDoorOpen
    });
    const doorROffset = makeOffsetGroup(doorRPivot, 'blast_door_r_offset', { rot: [0, 0, 0], pos: [-slideDist, 0, 0] });
    const doorRMesh = markNamedPart(makeMesh('bay_blast_door_r', doorGeo, matSteel));
    const doorRRib1 = makeMesh('bay_blast_door_r_rib1', doorRibGeo, matTrim);
    doorRRib1.position.set(0, 2.2 * S, doorD * 0.5 + 0.03 * S);
    const doorRRib2 = makeMesh('bay_blast_door_r_rib2', doorRibGeo, matTrim);
    doorRRib2.position.set(0, -2.2 * S, doorD * 0.5 + 0.03 * S);
    doorROffset.add(doorRMesh, doorRRib1, doorRRib2);
    doorGeo.dispose(); doorRibGeo.dispose();

    const lintel = markNamedPart(makeMesh('bay_vestibule_lintel', makeRoundedBox(L.vestW + 0.85 * S, 1.05 * S, 1.55 * S, 0.09 * S, 1, L.smoothness), matTrim));
    lintel.position.set(0, bayBaseY + L.vestH + 0.45 * S, vestZ + 0.08 * S);
    animGroup.add(lintel);

    const matFrontSign = makeCanvasDecal('mat_bay_front_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(34, h - 36, w - 68, 12);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAY 01 · ROCKET SCIENCE', w * 0.5, h * 0.44, w - 64);
    }, { width: 512, height: 144, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('bay_front_sign_plaque', lintel, matFrontSign, [4.6 * S, 0.78 * S], { face: '+z', surfaceOffset: 0.020 * S, parent: animGroup });

    // ---- 4. Mission Control Observation Deck (Upper Front Facade) ----
    const obsY = bayBaseY + L.bayH - 2.15 * S;
    const obsDeck = markNamedPart(makeMesh('bay_obs_deck_housing', makeRoundedBox(7.8 * S, 2.35 * S, 2.35 * S, 0.14 * S, 2, L.smoothness), matSteel));
    obsDeck.position.set(0, obsY, frontWallZ + 0.35 * S);
    animGroup.add(obsDeck);

    const obsGlass = markNamedPart(makeMesh('bay_obs_glass', makeRoundedBox(6.8 * S, 1.35 * S, 0.22 * S, 0.05 * S, 1, L.smoothness), matGlass, false));
    obsGlass.position.set(0, obsY + 0.08 * S, frontWallZ + 1.48 * S);
    const obsGlow = makeMesh('bay_obs_console_glow', makeRoundedBox(6.2 * S, 0.38 * S, 0.18 * S, 0.04 * S, 1, L.smoothness), matGlow, false);
    obsGlow.position.set(0, obsY - 0.12 * S, frontWallZ + 1.22 * S);
    animGroup.add(obsGlass, obsGlow);

    // ---- 5. Rear Exhaust Louvers, Catwalk & Heat Exchanger Pipes (back_34 detail) ----
    const rearWallZ = L.bayZ - L.bayD * 0.5;
    const rearExhaust = markNamedPart(makeMesh('bay_rear_exhaust_louver', makeRecessedPanel(5.4 * S, 4.2 * S, 0.75 * S, 0.35 * S, 0.42 * S, 0.06 * S, { upAxis: '-z' }), matDark));
    rearExhaust.position.set(0, bayBaseY + 3.1 * S, rearWallZ - 0.18 * S);
    animGroup.add(rearExhaust);

    const rearCatwalk = makeMesh('bay_rear_catwalk', makeRoundedBox(7.2 * S, 0.32 * S, 1.45 * S, 0.06 * S, 1, L.smoothness), matSteel);
    rearCatwalk.position.set(0, bayBaseY + 6.4 * S, rearWallZ - 0.65 * S);
    const rearRail = makeMesh('bay_rear_catwalk_rail', makeRoundedBox(7.0 * S, 0.16 * S, 0.16 * S, 0.03 * S, 1, L.smoothness), matTrim);
    rearRail.position.set(0, bayBaseY + 7.35 * S, rearWallZ - 1.25 * S);
    animGroup.add(rearCatwalk, rearRail);

    for (const [pi, px] of [[-2.4 * S, 1], [0, 2], [2.4 * S, 3]].map(([x, i]) => [i, x])) {
        animGroup.add(makeStrutBetween(`bay_rear_cooling_pipe_${pi}`, [px, bayBaseY + 0.4 * S, rearWallZ - 0.42 * S], [px, bayBaseY + L.bayH - 1.4 * S, rearWallZ - 0.38 * S], 0.24 * S, matSteel, { embed: 0.06 * S }));
    }

    const matRearSign = makeCanvasDecal('mat_bay_rear_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2523';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EXHAUST ZONE', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 144, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.0 });
    mountSurfaceDecal('bay_rear_sign_plaque', bayHall, matRearSign, [3.6 * S, 0.72 * S], { face: '-z', offsetUV: [0, 2.8 * S], surfaceOffset: 0.025 * S, parent: animGroup });

    // ---- 6. Asymmetric Science Lab Observatory Annex (-X Wing) ----
    const labPlinth = makeMesh('lab_annex_plinth', makeRoundedBox(5.2 * S, L.plinthH - 0.10 * S, 5.6 * S, 0.12 * S, 1, L.smoothness), matConcrete);
    labPlinth.position.set(L.labX, (L.plinthH - 0.10 * S) * 0.5, L.labZ);
    animGroup.add(labPlinth);

    const labDrumGeo = makeLatheProfile([
        [0, 0], [L.rLabDrum * 1.06, 0], [L.rLabDrum * 1.06, 0.45 * S],
        [L.rLabDrum, 0.65 * S], [L.rLabDrum * 0.96, L.labDrumH - 0.35 * S],
        [L.rLabDrum * 1.04, L.labDrumH], [0, L.labDrumH]
    ], lodSeg(18, 12));
    const labDrum = markNamedPart(makeMesh('lab_annex_drum', labDrumGeo, matCeramic));
    labDrum.position.set(L.labX, bayBaseY - 0.06 * S, L.labZ);
    animGroup.add(labDrum);
    labDrumGeo.dispose();

    const labCoilGeo = wrapRibbonOnSurface(() => L.rLabDrum * 1.02 + 0.06 * S, bayBaseY + 1.1 * S, bayBaseY + L.labDrumH - 0.8 * S, {
        turns: 1.5, samples: 24, thickness: 0.12 * S, width: 0.26 * S, embed: 0.02 * S
    });
    const labCoil = makeMesh('lab_annex_helical_coil', labCoilGeo, matTrim);
    labCoil.position.set(L.labX, 0, L.labZ);
    animGroup.add(labCoil);
    labCoilGeo.dispose();

    const domePts = [[0, 0], [L.rLabDrum * 0.94, 0]];
    for (let di = 1; di <= 7; di++) {
        const ang = (di / 8) * Math.PI * 0.5;
        domePts.push([Math.cos(ang) * L.rLabDrum * 0.94, Math.sin(ang) * L.rLabDrum * 0.88]);
    }
    domePts.push([0, L.rLabDrum * 0.88]);
    const labDomeGeo = makeLatheProfile(domePts, lodSeg(18, 12));
    const labDome = markNamedPart(makeMesh('lab_annex_dome', labDomeGeo, matSteel));
    labDome.position.set(L.labX, bayBaseY + L.labDrumH - 0.12 * S, L.labZ);
    animGroup.add(labDome);
    labDomeGeo.dispose();

    const labWin = makeMesh('lab_annex_viewport', makeRoundedBox(1.8 * S, 1.15 * S, 0.28 * S, 0.06 * S, 1, L.smoothness), matGlass, false);
    labWin.position.set(L.labX, bayBaseY + L.labDrumH * 0.58, L.labZ + L.rLabDrum - 0.04 * S);
    const labBridge = makeMesh('lab_bridge_corridor', makeRoundedBox(2.8 * S, 2.8 * S, 2.6 * S, 0.12 * S, 1, L.smoothness), matSteel);
    labBridge.position.set(L.labX + L.rLabDrum * 0.88, bayBaseY + 2.4 * S, L.labZ);
    animGroup.add(labWin, labBridge);

    // ---- 7. Roof Cornice, Crane Penthouse & Upper Launch Gantry Tower ----
    const roofY = bayBaseY + L.bayH;
    const roofCornice = makeMesh('bay_roof_cornice', makeRoundedBox(L.bayW + 0.35 * S, 0.55 * S, L.bayD + 0.35 * S, 0.09 * S, 1, L.smoothness), matTrim);
    roofCornice.position.set(0, roofY + 0.18 * S, L.bayZ);
    const penthouse = markNamedPart(makeMesh('bay_roof_penthouse', makeRoundedBox(L.bayW * 0.82, L.roofDeckH, L.bayD * 0.80, 0.14 * S, 2, L.smoothness), matDark));
    penthouse.position.set(0, roofY + 0.40 * S + L.roofDeckH * 0.5, L.bayZ);
    animGroup.add(roofCornice, penthouse);

    const gantryBaseY = roofY + 0.35 * S + L.roofDeckH;
    const gantryTopY = gantryBaseY + L.gantryH;
    const gBotX = 2.65 * S;
    const gBotZ = 2.45 * S;
    const gTopX = 1.95 * S;
    const gTopZ = 1.85 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            animGroup.add(makeStrutBetween(
                `gantry_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * gBotX, gantryBaseY - 0.15 * S, L.bayZ + sz * gBotZ],
                [sx * gTopX, gantryTopY + 0.10 * S, L.bayZ + sz * gTopZ],
                [0.24 * S, 0.18 * S], matTrim, { embed: 0.06 * S }
            ));
        }
    }

    const midY = gantryBaseY + L.gantryH * 0.5;
    const gMidX = (gBotX + gTopX) * 0.5;
    const gMidZ = (gBotZ + gTopZ) * 0.5;
    animGroup.add(
        makeStrutBetween('gantry_brace_f1', [-gBotX, gantryBaseY + 0.2 * S, L.bayZ + gBotZ], [gMidX, midY, L.bayZ + gMidZ], 0.10 * S, matSteel, { embed: 0.04 * S }),
        makeStrutBetween('gantry_brace_f2', [gBotX, gantryBaseY + 0.2 * S, L.bayZ + gBotZ], [-gMidX, midY, L.bayZ + gMidZ], 0.10 * S, matSteel, { embed: 0.04 * S }),
        makeStrutBetween('gantry_brace_b1', [-gBotX, gantryBaseY + 0.2 * S, L.bayZ - gBotZ], [gMidX, midY, L.bayZ - gMidZ], 0.10 * S, matSteel, { embed: 0.04 * S }),
        makeStrutBetween('gantry_brace_b2', [gBotX, gantryBaseY + 0.2 * S, L.bayZ - gBotZ], [-gMidX, midY, L.bayZ - gMidZ], 0.10 * S, matSteel, { embed: 0.04 * S })
    );

    const gantryRingMid = makeMesh('gantry_mid_collar', makeRoundedBox(gMidX * 2.15, 0.34 * S, gMidZ * 2.15, 0.06 * S, 1, L.smoothness), matSteel);
    gantryRingMid.position.set(0, midY, L.bayZ);
    const gantryCrown = markNamedPart(makeMesh('gantry_crown_bridge', makeRoundedBox(gTopX * 2.25, 0.58 * S, gTopZ * 2.25, 0.08 * S, 1, L.smoothness), matDark));
    gantryCrown.position.set(0, gantryTopY + 0.22 * S, L.bayZ);
    animGroup.add(gantryRingMid, gantryCrown);

    const mast = makeMesh('gantry_lightning_mast', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.08 * S, L.mastH], [0, L.mastH]], lodSeg(10, 8)), matSteel);
    mast.position.set(0, gantryTopY + 0.45 * S, L.bayZ);
    const beacon = markNamedPart(makeMesh('gantry_aviation_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matGlow, false));
    beacon.position.set(0, gantryTopY + 0.45 * S + L.mastH + 0.16 * S, L.bayZ);
    animGroup.add(mast, beacon);

    // ---- 8. Research Sounding Rocket Mounted Inside Upper Gantry ----
    const rocketBaseY = gantryBaseY + 0.85 * S;
    const rocketH = L.gantryH * 0.84;
    const rRocket = 0.82 * S;
    const rocketHullGeo = makeLatheProfile([
        [0, 0], [rRocket * 0.72, 0], [rRocket * 0.95, rocketH * 0.14],
        [rRocket, rocketH * 0.62], [rRocket * 0.86, rocketH * 0.76],
        [rRocket * 0.45, rocketH * 0.92], [0, rocketH]
    ], lodSeg(16, 12));
    const rocketHull = markNamedPart(makeMesh('rocket_research_hull', rocketHullGeo, matCeramic));
    rocketHull.position.set(0, rocketBaseY, L.bayZ);
    animGroup.add(rocketHull);
    rocketHullGeo.dispose();

    const rocketBand = makeMesh('rocket_stage_band', makeLatheProfile([
        [0, 0], [rRocket * 1.04, 0], [rRocket * 1.04, 0.42 * S], [0, 0.42 * S]
    ], lodSeg(16, 12)), matTrim);
    rocketBand.position.set(0, rocketBaseY + rocketH * 0.56, L.bayZ);

    const nozzleGeo = makeLatheProfile([[0, 0], [0.46 * S, 0], [0.34 * S, 0.48 * S], [0.52 * S, 0.78 * S], [0, 0.78 * S]], lodSeg(12, 8));
    const rocketNozzle = makeMesh('rocket_engine_nozzle', nozzleGeo, matDark);
    rocketNozzle.position.set(0, rocketBaseY - 0.68 * S, L.bayZ);
    const rocketGlow = makeMesh('rocket_engine_core_glow', new THREE.SphereGeometry(0.30 * S, 8, 6), matGlow, false);
    rocketGlow.position.set(0, rocketBaseY - 0.52 * S, L.bayZ);
    animGroup.add(rocketBand, rocketNozzle, rocketGlow);
    nozzleGeo.dispose();

    const finGeo = makeBeveledExtrude([[0, 0], [0.95 * S, 0], [0.25 * S, 1.45 * S], [0, 1.65 * S]], 0.12 * S, 0.03 * S);
    for (let fi = 0; fi < 4; fi++) {
        const ang = fi * Math.PI * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`rocket_delta_fin_${fi + 1}`, finGeo, matTrim);
        fin.position.set(Math.cos(ang) * (rRocket * 0.68), rocketBaseY + 0.15 * S, L.bayZ - Math.sin(ang) * (rRocket * 0.68));
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    animGroup.add(
        makeStrutBetween('gantry_umbilical_clamp_l', [gMidX, midY, L.bayZ], [rRocket * 0.85, midY, L.bayZ], 0.14 * S, matSteel, { embed: 0.05 * S }),
        makeStrutBetween('gantry_umbilical_clamp_r', [-gMidX, midY, L.bayZ], [-rRocket * 0.85, midY, L.bayZ], 0.14 * S, matSteel, { embed: 0.05 * S })
    );

    // ---- 9. Optional Telemetry Radar, Cryo Tank Farm & Floodlights (hasTelemetryArray) ----
    if (hasTelemetryArray) {
        const cryoPlinth = makeMesh('cryo_farm_plinth', makeRoundedBox(4.2 * S, L.plinthH - 0.12 * S, 7.6 * S, 0.12 * S, 1, L.smoothness), matConcrete);
        cryoPlinth.position.set(L.cryoX, (L.plinthH - 0.12 * S) * 0.5, L.cryoZ);
        animGroup.add(cryoPlinth);

        const tankH = 6.2 * S;
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rCryoTank * 0.88, 0], [L.rCryoTank, 0.75 * S],
            [L.rCryoTank, tankH - 0.95 * S], [L.rCryoTank * 0.78, tankH - 0.25 * S], [0, tankH]
        ], lodSeg(16, 12));
        const tankCollarGeo = makeLatheProfile([[0, 0], [L.rCryoTank * 1.06, 0], [L.rCryoTank * 1.06, 0.32 * S], [0, 0.32 * S]], lodSeg(16, 12));

        for (const [ti, tz] of [[1, L.cryoZ + 1.85 * S], [2, L.cryoZ - 1.85 * S]]) {
            const tank = markNamedPart(makeMesh(`cryo_fuel_tank_${ti}`, tankGeo, matCeramic));
            tank.position.set(L.cryoX, bayBaseY - 0.08 * S, tz);
            const collar = makeMesh(`cryo_tank_collar_${ti}`, tankCollarGeo, matTrim);
            collar.position.set(L.cryoX, bayBaseY + tankH * 0.52, tz);
            animGroup.add(tank, collar);
            animGroup.add(makeStrutBetween(`cryo_feed_pipe_${ti}`, [L.cryoX - L.rCryoTank * 0.85, bayBaseY + 2.4 * S, tz], [L.bayW * 0.46, bayBaseY + 3.2 * S, tz], 0.22 * S, matSteel, { embed: 0.08 * S }));
        }
        tankGeo.dispose(); tankCollarGeo.dispose();

        const radarBaseX = -L.bayW * 0.34;
        const radarBaseZ = L.bayZ - L.bayD * 0.28;
        const radarBaseY = gantryBaseY - 0.06 * S;
        const radarPed = makeMesh('radar_pedestal', makeRoundedBox(1.15 * S, 1.35 * S, 1.15 * S, 0.08 * S, 1, L.smoothness), matSteel);
        radarPed.position.set(radarBaseX, radarBaseY + 0.65 * S, radarBaseZ);
        animGroup.add(radarPed);

        const radarPivot = mountPivotAtLocal('radar_dish_pivot', animGroup, [radarBaseX, radarBaseY + 1.32 * S, radarBaseZ], {
            role: 'radar_yaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 4, spinAxis: 'y' }
        });
        const radarYoke = makeMesh('radar_yoke', makeRoundedBox(0.55 * S, 0.85 * S, 0.55 * S, 0.06 * S, 1, L.smoothness), matDark);
        radarYoke.position.set(0, 0.38 * S, 0);
        const dishGeo = makeLatheProfile([[0, 0], [0.45 * S, 0.05 * S], [1.15 * S, 0.28 * S], [1.45 * S, 0.55 * S], [1.38 * S, 0.62 * S], [0, 0.16 * S]], lodSeg(16, 10));
        const radarDish = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matCeramic));
        radarDish.position.set(0, 0.92 * S, 0.18 * S);
        radarDish.rotation.x = Math.PI * 0.32;
        const radarFeed = makeMesh('radar_feed_horn', new THREE.SphereGeometry(0.16 * S, 8, 6), matGlow, false);
        radarFeed.position.set(0, 1.32 * S, 0.62 * S);
        radarPivot.add(radarYoke, radarDish, radarFeed);
        dishGeo.dispose();

        const lampGeo = makeRoundedBox(0.52 * S, 1.15 * S, 0.52 * S, 0.07 * S, 1, L.smoothness);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [fx, fz, tag] of [[-0.88, 0.82, 'fl'], [0.88, 0.82, 'fr'], [-0.88, -0.82, 'bl'], [0.88, -0.82, 'br']]) {
            const post = makeMesh(`bay_floodlight_${tag}`, lampGeo, matDark);
            placeOnPlinth(post, apron, { xRatio: fx, zRatio: fz, margin: 0.25 * S, embed: 0.05 * S });
            animGroup.add(post);
            const lens = makeMesh(`bay_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.62 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose(); lensGeo.dispose();
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, vestZ + L.vestD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, gantryTopY + 0.45 * S + L.mastH + 0.52 * S, L.bayZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('thruster_fx', animGroup, [0, rocketBaseY - 0.72 * S, L.bayZ], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('wall_mount', animGroup, [0, obsY - 1.2 * S, frontWallZ + 1.56 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_bay_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bayHall, { name: 'col_bay_main_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(gantryCrown, { name: 'col_bay_gantry_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(labDrum, { name: 'col_lab_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}