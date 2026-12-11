// Asset: military_watchtower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi tactical RTS military watchtower with braced steel truss, armored observation cabin, sandbag base & 360-deg searchlight turret.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot + optional rotor_pivot radar) | Sockets: front_entry, roof_mount, turret_muzzle, wall_mount.

export const meta = {
    id: 'military_watchtower',
    name: 'Military Watchtower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_watchtower', 'rotary_searchlight', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['military', 'watchtower', 'rts', 'defense', 'tower', 'outpost', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.5, min: 5.2, max: 7.8, step: 0.65 },
        hasArmorAndRadar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Outpost Tower', values: { colorway: 'olive_drab', accentColor: '', towerHeight: 6.5, hasArmorAndRadar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Recon Post', values: { colorway: 'olive_drab', accentColor: '', towerHeight: 5.2, hasArmorAndRadar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Desert Heavy Bastion', values: { colorway: 'desert_sand', accentColor: '', towerHeight: 7.8, hasArmorAndRadar: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arctic Night Beacon', values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', towerHeight: 7.15, hasArmorAndRadar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Stripped Tower', values: { colorway: 'desert_sand', accentColor: '#00E5FF', towerHeight: 5.85, hasArmorAndRadar: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_bunker', 'tactical_radar_array', 'sandbag_barricade_wall', 'armored_sentry_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 5.2, 7.8, 6.5);
    const hasArmorAndRadar = options.hasArmorAndRadar !== undefined ? Boolean(options.hasArmorAndRadar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasArmorAndRadar, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4F5D46', trim: '#384233', concrete: '#7D848C', sandbag: '#B8A27A', steel: '#464E58', glow: '#FF9E2C', beam: '#FFF0C2' },
        desert_sand: { armor: '#B89B6E', trim: '#7A6343', concrete: '#8E887E', sandbag: '#C9B38C', steel: '#4D4B48', glow: '#FF9E2C', beam: '#FFF4D0' },
        arctic_slate: { armor: '#6E7F91', trim: '#3F4C5A', concrete: '#8E99A6', sandbag: '#B5BEC8', steel: '#3B4450', glow: '#00E5FF', beam: '#DDF8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beamHex = resolveHex(accentColor, pal.beam);

    const plinthH = 0.28 * S;
    const deckY = (towerHeight - 2.35) * S;
    const deckH = 0.22 * S;
    const parapetH = 1.04 * S;
    const glassH = 0.68 * S;
    const lintelH = 0.22 * S;
    const cabinBaseY = deckY + deckH - 0.02 * S;
    const roofBaseY = cabinBaseY + parapetH + glassH + lintelH - 0.04 * S;
    const roofH = 0.24 * S;
    const roofTopY = roofBaseY + roofH;

    const L = strictLayout({
        S,
        plinthW: 3.85 * S, plinthH, plinthD: 3.85 * S,
        pierOffset: 1.32 * S, pierH: 0.42 * S, pierW: 0.48 * S,
        legTopOffset: 1.06 * S,
        shaftW: 1.18 * S, shaftD: 1.18 * S, shaftH: Math.max(1.2 * S, deckY - plinthH + 0.10 * S),
        deckW: 3.16 * S, deckD: 3.16 * S, deckH, deckY,
        cabinW: 2.48 * S, cabinD: 2.48 * S, cabinBaseY,
        parapetH, glassH, lintelH,
        roofW: 3.24 * S, roofD: 3.24 * S, roofH, roofBaseY, roofTopY,
        turretYawY: roofTopY + 0.38 * S,
        rLamp: 0.26 * S, lampLen: 0.54 * S,
        hasArmorAndRadar
    });

    const matConcrete = makeMat('mat_wt_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matSandbag = makeMat('mat_wt_sandbag', 'cloth_accent', { color: pal.sandbag, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_wt_armor', 'primary_surface', { color: pal.armor, roughness: 0.52, metalness: 0.16, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset });
    const matTrim = makeMat('mat_wt_trim', 'secondary_trim', { color: pal.trim, roughness: 0.48, metalness: 0.24, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_wt_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_wt_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_wt_glass', 'glass_clear', { color: '#78B6CC', roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.56, depthWrite: false });
    const matGlow = makeMat('mat_wt_console_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matSearchlight = makeMat('mat_wt_searchlight_lens', 'emissive_core', {
        color: beamHex, roughness: 0.10, metalness: 0.08,
        emissive: beamHex, emissiveIntensity: nightMode ? 2.10 : 0.35,
        dayEmissive: beamHex, dayEmissiveIntensity: 0.35, nightEmissive: beamHex, nightEmissiveIntensity: 2.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.beam);
        if (matByName.mat_wt_armor) matByName.mat_wt_armor.color.set(p.armor);
        if (matByName.mat_wt_trim) matByName.mat_wt_trim.color.set(p.trim);
        if (matByName.mat_wt_concrete) matByName.mat_wt_concrete.color.set(p.concrete);
        if (matByName.mat_wt_sandbag) matByName.mat_wt_sandbag.color.set(p.sandbag);
        if (matByName.mat_wt_steel) matByName.mat_wt_steel.color.set(p.steel);
        if (matByName.mat_wt_console_glow) {
            matByName.mat_wt_console_glow.color.set(g);
            setDayEmissive(matByName.mat_wt_console_glow, g, 0.22);
            setNightEmissive(matByName.mat_wt_console_glow, g, 1.50);
        }
        if (matByName.mat_wt_searchlight_lens) {
            matByName.mat_wt_searchlight_lens.color.set(b);
            setDayEmissive(matByName.mat_wt_searchlight_lens, b, 0.35);
            setNightEmissive(matByName.mat_wt_searchlight_lens, b, 2.10);
        }
    });

    // 1. Concrete Foundation Plinth & Corner Footing Piers
    const plinth = markNamedPart(makeMesh('watchtower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh('watchtower_plinth_cap', makeRoundedBox(L.plinthW - 0.14 * S, 0.08 * S, L.plinthD - 0.14 * S, 0.03 * S, 2, 2.5), matTrim);
    plinthCap.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(plinthCap);

    const entryStep = makeMesh('watchtower_entry_step', makeRoundedBox(1.06 * S, 0.14 * S, 0.52 * S, 0.03 * S, 2, 2.4), matConcrete);
    entryStep.position.set(0, 0.07 * S, L.plinthD * 0.5 + 0.16 * S);
    animGroup.add(entryStep);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierW, 0.05 * S, 2, 2.4, 0.86));
    const plateGeo = makeRoundedBox(0.34 * S, 0.06 * S, 0.34 * S, 0.015 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pier = makeMesh(`concrete_pier_${tag}`, pierGeo, matConcrete);
            pier.position.set(sx * L.pierOffset, L.plinthH + L.pierH * 0.5 - 0.02 * S, sz * L.pierOffset);
            const plate = makeMesh(`anchor_plate_${tag}`, plateGeo, matSteel);
            plate.position.set(sx * L.pierOffset, L.plinthH + L.pierH - 0.01 * S, sz * L.pierOffset);
            animGroup.add(pier, plate);
        }
    }
    pierGeo.dispose();
    plateGeo.dispose();

    // 2. Central Utility Shaft & Recessed Armored Hatch (with Taper-Safe Offset)
    const shaftBaseY = L.plinthH + 0.04 * S;
    const shaftTaper = 0.92;
    const shaftMesh = markNamedPart(makeMesh('watchtower_core_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.06 * S, 2, 2.5, shaftTaper), matConcrete));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const hatchH = 1.24 * S;
    const hatchD = 0.20 * S;
    const hatchBotY = shaftBaseY + 0.12 * S;
    const hatchWallZ = L.shaftD * 0.5 * (1 - (1 - shaftTaper) * ((hatchBotY - shaftBaseY) / L.shaftH));
    const hatchMesh = markNamedPart(makeMesh('watchtower_comms_hatch', makeRecessedPanel(0.76 * S, hatchH, hatchD, 0.08 * S, 0.10 * S, 0.018 * S), matTrim));
    hatchMesh.position.set(0, hatchBotY + hatchH * 0.5, hatchWallZ + hatchD * 0.5 - 0.015 * S);
    animGroup.add(hatchMesh);

    const hatchHandle = makeMesh('comms_hatch_handle', makeRoundedBox(0.05 * S, 0.24 * S, 0.06 * S, 0.012 * S, 1, 2.5), matBrass);
    hatchHandle.position.set(0.22 * S, hatchBotY + hatchH * 0.5, hatchWallZ + hatchD - 0.02 * S);
    animGroup.add(hatchHandle);

    // 3. Tapered 4-Leg Steel Truss Structure & Non-Coplanar Cross-Bracing
    const rLeg = 0.11 * S;
    const rBeam = 0.065 * S;
    const rBrace = 0.036 * S;
    const legBotY = L.plinthH + L.pierH - 0.02 * S;
    const legTopY = L.deckY + 0.04 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(`truss_leg_${tag}`, [sx * L.pierOffset, legBotY, sz * L.pierOffset], [sx * L.legTopOffset, legTopY, sz * L.legTopOffset], rLeg, matSteel, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
        }
    }

    const tierFracs = [0.36, 0.70];
    const evalLegOff = (f) => L.pierOffset + (L.legTopOffset - L.pierOffset) * f;
    const evalLegY = (f) => legBotY + (legTopY - legBotY) * f;

    for (let ti = 0; ti < tierFracs.length; ti++) {
        const f = tierFracs[ti];
        const off = evalLegOff(f);
        const y = evalLegY(f);
        makeStrutBetween(`truss_ring_f_${ti}`, [-off, y, off], [off, y, off], rBeam, matTrim, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        makeStrutBetween(`truss_ring_b_${ti}`, [-off, y, -off], [off, y, -off], rBeam, matTrim, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        makeStrutBetween(`truss_ring_l_${ti}`, [off, y - 0.02 * S, -off], [off, y - 0.02 * S, off], rBeam, matTrim, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        makeStrutBetween(`truss_ring_r_${ti}`, [-off, y - 0.02 * S, -off], [-off, y - 0.02 * S, off], rBeam, matTrim, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
    }

    const bayBounds = [[0.04, 0.36], [0.36, 0.70], [0.70, 0.98]];
    for (let bi = 0; bi < bayBounds.length; bi++) {
        const [f0, f1] = bayBounds[bi];
        const o0 = evalLegOff(f0), o1 = evalLegOff(f1);
        const y0 = evalLegY(f0), y1 = evalLegY(f1);
        // Back face X-braces (offset in Z by 0.025*S so bars clear each other cleanly)
        makeStrutBetween(`brace_back_a_${bi}`, [-o0, y0, -o0], [o1, y1, -o1], rBrace, matSteel, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
        makeStrutBetween(`brace_back_b_${bi}`, [o0, y0, -o0 - 0.025 * S], [-o1, y1, -o1 - 0.025 * S], rBrace, matSteel, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
        // Left & Right side X-braces (offset in X by 0.025*S)
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`brace_${side}_a_${bi}`, [sx * o0, y0, -o0], [sx * o1, y1, o1], rBrace, matSteel, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
            makeStrutBetween(`brace_${side}_b_${bi}`, [sx * (o0 + 0.025 * S), y0, o0], [sx * (o1 + 0.025 * S), y1, -o1], rBrace, matSteel, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
        }
    }

    // 4. Exterior Access Ladder on Front-Right (+Z, -X side of shaft)
    const ladX = -0.68 * S;
    const ladZBot = L.pierOffset - 0.08 * S;
    const ladZTop = L.legTopOffset + 0.24 * S;
    const ladYBot = L.plinthH + 0.02 * S;
    const ladYTop = L.deckY + 0.24 * S;
    const rRail = 0.028 * S;
    const ladHalfW = 0.22 * S;

    for (const dx of [-ladHalfW, ladHalfW]) {
        makeStrutBetween(`ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladX + dx, ladYBot, ladZBot], [ladX + dx, ladYTop, ladZTop], rRail, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    }
    const rungCount = Math.max(7, Math.round((ladYTop - ladYBot) / (0.42 * S)));
    for (let ri = 1; ri < rungCount; ri++) {
        const t = ri / rungCount;
        const ry = ladYBot + (ladYTop - ladYBot) * t;
        const rz = ladZBot + (ladZTop - ladZBot) * t;
        makeStrutBetween(`ladder_rung_${ri}`, [ladX - ladHalfW, ry, rz], [ladX + ladHalfW, ry, rz], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
    }

    // 5. Overhanging Observation Deck, Corbel Struts & Safety Railings
    const deckMesh = markNamedPart(makeMesh('watchtower_deck_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45)), matTrim));
    deckMesh.position.set(0, L.deckY + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const deckSkirt = makeMesh('watchtower_deck_skirt', makeRoundedBox(L.deckW - 0.16 * S, 0.14 * S, L.deckD - 0.16 * S, 0.03 * S, 2, 2.5), matSteel);
    deckSkirt.position.set(0, L.deckY - 0.05 * S, 0);
    animGroup.add(deckSkirt);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(`deck_corbel_${tag}`, [sx * (L.legTopOffset + 0.04 * S), L.deckY - 0.62 * S, sz * (L.legTopOffset + 0.04 * S)], [sx * (L.deckW * 0.45), L.deckY + 0.02 * S, sz * (L.deckD * 0.45)], 0.055 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        }
    }

    // Catwalk Safety Railings (Corner posts + bridged top & mid rails)
    const railOffX = L.deckW * 0.5 - 0.09 * S;
    const railOffZ = L.deckD * 0.5 - 0.09 * S;
    const railBaseY = L.deckY + L.deckH - 0.02 * S;
    const railH = 0.72 * S;
    const postGeoR = makeRoundedBox(0.065 * S, railH, 0.065 * S, 0.015 * S, 1, 2.5);
    const railPostCoords = [
        [-railOffX, railOffZ], [railOffX, railOffZ],
        [-railOffX, -railOffZ], [railOffX, -railOffZ],
        [0, -railOffZ], [railOffX, 0], [-railOffX, 0]
    ];
    for (let pi = 0; pi < railPostCoords.length; pi++) {
        const [px, pz] = railPostCoords[pi];
        const rp = makeMesh(`deck_rail_post_${pi}`, postGeoR, matSteel);
        rp.position.set(px, railBaseY + railH * 0.5, pz);
        animGroup.add(rp);
    }
    postGeoR.dispose();

    const railSpans = [
        [[-railOffX, -railOffZ], [railOffX, -railOffZ]],
        [[railOffX, -railOffZ], [railOffX, railOffZ]],
        [[-railOffX, -railOffZ], [-railOffX, railOffZ]],
        [[0.08 * S, railOffZ], [railOffX, railOffZ]]
    ];
    for (let si = 0; si < railSpans.length; si++) {
        const [[x0, z0], [x1, z1]] = railSpans[si];
        makeStrutBetween(`deck_rail_top_${si}`, [x0, railBaseY + railH - 0.04 * S, z0], [x1, railBaseY + railH - 0.04 * S, z1], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`deck_rail_mid_${si}`, [x0, railBaseY + railH * 0.52, z0], [x1, railBaseY + railH * 0.52, z1], 0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    }

    // 6. Armored Observation Cabin (Parapet, Panoramic Tinted Glass, Corner Mullions & Glowing Interior Console)
    const parapetMesh = markNamedPart(makeMesh('watchtower_cabin_parapet', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.parapetH, L.cabinD, 0.06 * S, 2, 2.45, 0.96)), matArmor));
    parapetMesh.position.set(0, L.cabinBaseY + L.parapetH * 0.5, 0);
    animGroup.add(parapetMesh);

    const armorBelt = makeMesh('cabin_armor_belt', makeRoundedBox(L.cabinW + 0.08 * S, 0.16 * S, L.cabinD + 0.08 * S, 0.03 * S, 2, 2.5), matTrim);
    armorBelt.position.set(0, L.cabinBaseY + L.parapetH - 0.06 * S, 0);
    animGroup.add(armorBelt);

    const glassCenterY = L.cabinBaseY + L.parapetH + L.glassH * 0.5 - 0.02 * S;
    const glassBox = markNamedPart(makeMesh('watchtower_cabin_glass', makeRoundedBox(L.cabinW - 0.22 * S, L.glassH, L.cabinD - 0.22 * S, 0.04 * S, 2, 2.5), matGlass, false));
    glassBox.position.set(0, glassCenterY, 0);
    animGroup.add(glassBox);

    // Interior Glowing Tactical Console (visible through glass in day & night)
    const consoleBase = makeMesh('cabin_interior_console', makeRoundedBox(0.92 * S, 0.42 * S, 0.56 * S, 0.04 * S, 2, 2.4), matTrim);
    consoleBase.position.set(0, L.cabinBaseY + L.parapetH - 0.08 * S, 0.36 * S);
    const consoleScreen = makeMesh('cabin_console_screen', makeRoundedBox(0.74 * S, 0.24 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
    consoleScreen.position.set(0, L.cabinBaseY + L.parapetH + 0.22 * S, 0.46 * S);
    consoleScreen.rotation.x = -0.35;
    animGroup.add(consoleBase, consoleScreen);

    // Corner Structural Mullions & Side Blast Louvers
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.glassH + 0.14 * S, 0.24 * S, 0.035 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const m = makeMesh(`cabin_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matTrim);
            m.position.set(sx * (L.cabinW * 0.46), glassCenterY, sz * (L.cabinD * 0.46));
            animGroup.add(m);
        }
    }
    mullionGeo.dispose();

    const lintelMesh = makeMesh('cabin_upper_lintel', makeRoundedBox(L.cabinW + 0.06 * S, L.lintelH, L.cabinD + 0.06 * S, 0.04 * S, 2, 2.5), matArmor);
    lintelMesh.position.set(0, L.cabinBaseY + L.parapetH + L.glassH + L.lintelH * 0.5 - 0.04 * S, 0);
    animGroup.add(lintelMesh);

    // Hero Asymmetric Accents: External Loudhailer Siren (+X) & Side Power Conduit (-X)
    const sirenBox = makeMesh('cabin_siren_mount', makeRoundedBox(0.18 * S, 0.22 * S, 0.20 * S, 0.03 * S, 2, 2.5), matSteel);
    sirenBox.position.set(L.cabinW * 0.5 + 0.07 * S, L.cabinBaseY + L.parapetH + 0.62 * S, 0.42 * S);
    const sirenHornGeo = makeLatheProfile([[0, 0], [0.05 * S, 0], [0.13 * S, 0.24 * S], [0.11 * S, 0.24 * S], [0.03 * S, 0.03 * S], [0, 0.03 * S]], lodSeg(14, 10));
    const sirenHorn = markNamedPart(makeMesh('watchtower_loudhailer', sirenHornGeo, matBrass));
    sirenHorn.position.set(L.cabinW * 0.5 + 0.14 * S, L.cabinBaseY + L.parapetH + 0.62 * S, 0.48 * S);
    sirenHorn.rotation.x = Math.PI * 0.5;
    sirenHorn.rotation.z = -0.35;
    animGroup.add(sirenBox, sirenHorn);

    const powerBox = markNamedPart(makeMesh('watchtower_power_unit', makeRoundedBox(0.32 * S, 0.66 * S, 0.58 * S, 0.04 * S, 2, 2.4), matArmor));
    powerBox.position.set(-(L.shaftW * 0.5 + 0.14 * S), shaftBaseY + 0.92 * S, -0.05 * S);
    animGroup.add(powerBox);
    makeStrutBetween('power_conduit_pipe', [-(L.shaftW * 0.5 + 0.10 * S), shaftBaseY + 1.22 * S, -0.05 * S], [-(L.shaftW * 0.46), L.deckY + 0.04 * S, -0.05 * S], 0.038 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });

    // 7. Overhanging Armored Roof & Low-Profile Details (Strictly Clear of 360-deg Turret Sweep)
    const roofSlab = markNamedPart(makeMesh('watchtower_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.06 * S, 2, 2.45)), matArmor));
    roofSlab.position.set(0, L.roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(roofSlab);

    const roofCrown = makeMesh('watchtower_roof_crown', makeRoundedBox(L.roofW - 0.34 * S, 0.10 * S, L.roofD - 0.34 * S, 0.03 * S, 2, 2.5), matTrim);
    roofCrown.position.set(0, L.roofTopY + 0.03 * S, 0);
    animGroup.add(roofCrown);

    // 4 Corner Roof Warning Beacons (low profile, well outside searchlight sweep)
    const beaconGeo = makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.03 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`roof_beacon_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, beaconGeo, matGlow, false);
            b.position.set(sx * (L.roofW * 0.44), L.roofTopY + 0.06 * S, sz * (L.roofD * 0.44));
            animGroup.add(b);
        }
    }
    beaconGeo.dispose();

    // 8. 360-Degree Rotating Tactical Searchlight Turret (rotary_mechanism)
    const pedGeo = makeLatheProfile([[0, 0], [0.42 * S, 0], [0.38 * S, 0.14 * S], [0.28 * S, 0.28 * S], [0.28 * S, 0.36 * S], [0, 0.36 * S]], lodSeg(18, 12));
    const turretPedestal = markNamedPart(makeMesh('searchlight_pedestal', pedGeo, matSteel));
    turretPedestal.position.set(0, L.roofTopY + 0.04 * S, 0);
    animGroup.add(turretPedestal);

    const turretYaw = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretYawY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const yawCollar = makeMesh('turret_yaw_collar', makeRoundedBox(0.56 * S, 0.12 * S, 0.42 * S, 0.03 * S, 2, 2.5), matTrim);
    yawCollar.position.set(0, 0.06 * S, 0);
    turretYaw.add(yawCollar);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.42 * S, 0.24 * S, 0.02 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const ck = makeMesh(`turret_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matSteel);
        ck.position.set(sx * 0.30 * S, 0.26 * S, 0);
        turretYaw.add(ck);
    }
    cheekGeo.dispose();

    const barrelPitch = mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.38 * S, 0], {
        role: 'turret_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 30] }
    });
    const lampOffset = makeOffsetGroup(barrelPitch, 'searchlight_aim_offset', { rot: [0.12, 0, 0] });

    const lampBodyGeo = makeLatheProfile([
        [0, -L.lampLen * 0.5],
        [L.rLamp * 0.62, -L.lampLen * 0.5],
        [L.rLamp * 0.92, -L.lampLen * 0.32],
        [L.rLamp, L.lampLen * 0.32],
        [L.rLamp * 1.08, L.lampLen * 0.38],
        [L.rLamp * 1.08, L.lampLen * 0.50],
        [L.rLamp * 0.88, L.lampLen * 0.50],
        [L.rLamp * 0.88, L.lampLen * 0.36],
        [0, L.lampLen * 0.36]
    ], lodSeg(20, 12));
    const lampBody = markNamedPart(makeMesh('watchtower_searchlight_housing', lampBodyGeo, matArmor));
    lampBody.rotation.x = Math.PI * 0.5;
    lampOffset.add(lampBody);

    const lensGeo = makeLatheProfile([[0, 0], [L.rLamp * 0.84, 0], [L.rLamp * 0.84, 0.05 * S], [L.rLamp * 0.50, 0.09 * S], [0, 0.10 * S]], lodSeg(18, 12));
    const lampLens = markNamedPart(makeMesh('watchtower_searchlight_lens', lensGeo, matSearchlight, false));
    lampLens.position.set(0, 0, L.lampLen * 0.35);
    lampLens.rotation.x = Math.PI * 0.5;
    lampOffset.add(lampLens);

    const lampHood = makeMesh('searchlight_glare_hood', makeRoundedBox(L.rLamp * 1.65, 0.06 * S, 0.22 * S, 0.015 * S, 1, 2.5), matTrim);
    lampHood.position.set(0, L.rLamp * 0.96, L.lampLen * 0.48);
    lampOffset.add(lampHood);

    // 9. Optional Armor & Tactical Radar Package (Structure Knob)
    if (hasArmorAndRadar) {
        // Plinth-Clamped Sandbag Barricade Skirt (left, right & rear edges)
        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.88 });
        const maxBagX = L.plinthW * 0.5 - 0.38 * S;
        const maxBagZ = L.plinthD * 0.5 - 0.32 * S;
        for (let row = 0; row < 2; row++) {
            const by = L.plinthH + 0.14 * S + row * 0.22 * S;
            for (let i = -2; i <= 2; i++) {
                const bx = clamp(i * 0.58 * S + (row % 2) * 0.14 * S, -maxBagX, maxBagX, 0);
                const bagB = makeMesh(`sandbag_back_${row}_${i + 2}`, bagGeo, matSandbag);
                bagB.position.set(bx, by, -maxBagZ);
                bagB.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
                animGroup.add(bagB);
            }
            for (const sx of [-1, 1]) {
                for (let j = -1; j <= 1; j++) {
                    const bz = clamp(j * 0.58 * S + (row % 2) * 0.12 * S, -maxBagZ + 0.42 * S, maxBagZ - 0.35 * S, 0);
                    const bagS = makeMesh(`sandbag_${sx > 0 ? 'l' : 'r'}_${row}_${j + 1}`, bagGeo, matSandbag);
                    bagS.position.set(sx * maxBagX, by, bz);
                    bagS.rotation.set((rand() - 0.5) * 0.06, Math.PI * 0.5 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
                    animGroup.add(bagS);
                }
            }
        }
        bagGeo.dispose();

        // Armored Window Visor Shutters on Front & Back Cabin Faces
        const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW - 0.44 * S, 0.14 * S, 0.26 * S, 0.025 * S, 2, 2.5));
        for (const sz of [-1, 1]) {
            const sh = makeMesh(`cabin_blast_visor_${sz > 0 ? 'f' : 'b'}`, shutterGeo, matTrim);
            sh.position.set(0, L.cabinBaseY + L.parapetH + L.glassH - 0.02 * S, sz * (L.cabinD * 0.5 + 0.06 * S));
            sh.rotation.x = sz * 0.32;
            animGroup.add(sh);
        }
        shutterGeo.dispose();

        // Corner-Mounted Spinning Tactical Radar Array (Clear of 360-deg Searchlight Sweep)
        const mastX = -L.roofW * 0.38;
        const mastZ = -L.roofD * 0.38;
        const mastH = 0.86 * S;
        makeStrutBetween('radar_mast_pole', [mastX, L.roofTopY - 0.02 * S, mastZ], [mastX, L.roofTopY + mastH, mastZ], 0.045 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });

        const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [mastX, L.roofTopY + mastH, mastZ], {
            role: 'radar_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const radarHub = makeMesh('radar_rotor_hub', makeRoundedBox(0.16 * S, 0.16 * S, 0.16 * S, 0.03 * S, 2, 2.4), matTrim);
        const radarBar = markNamedPart(makeMesh('watchtower_radar_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.14 * S, 0.10 * S, 0.025 * S, 2, 2.5)), matArmor));
        radarBar.position.set(0, 0.10 * S, 0.06 * S);
        const radarFinL = makeMesh('radar_fin_l', makeRoundedBox(0.06 * S, 0.22 * S, 0.16 * S, 0.015 * S, 1, 2.5), matBrass);
        radarFinL.position.set(0.36 * S, 0.10 * S, 0.08 * S);
        const radarFinR = makeMesh('radar_fin_r', makeRoundedBox(0.06 * S, 0.22 * S, 0.16 * S, 0.015 * S, 1, 2.5), matBrass);
        radarFinR.position.set(-0.36 * S, 0.10 * S, 0.08 * S);
        rotorPivot.add(radarHub, radarBar, radarFinL, radarFinR);

        // Tactical Ammo Crate Seated on Catwalk Deck
        const crate = makeMesh('catwalk_ammo_crate', makeRoundedBox(0.46 * S, 0.28 * S, 0.30 * S, 0.03 * S, 2, 2.4), matArmor);
        crate.position.set(L.cabinW * 0.5 + 0.14 * S, L.deckY + L.deckH + 0.13 * S, -0.45 * S);
        crate.rotation.y = 0.08;
        animGroup.add(crate);
    }

    // 10. 512px Military Stencil Signage & Hazard Decals
    const stencilMat = makeCanvasDecal('mat_wt_stencil_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A3028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        // Hazard stripe band along bottom
        ctx2d.fillStyle = '#E6B84C';
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 86);
            ctx2d.lineTo(sx + 28, h - 86);
            ctx2d.lineTo(sx - 12, h - 28);
            ctx2d.lineTo(sx - 40, h - 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        // Tactical Chevron Emblem
        ctx2d.strokeStyle = '#F2EFE6';
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.42);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.72, h * 0.42);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2EFE6';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OUTPOST 04', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.12 });

    mountSurfaceDecal('watchtower_hatch_decal', hatchMesh, stencilMat, [0.54 * S, 0.54 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup
    });
    mountSurfaceDecal('watchtower_parapet_sign', parapetMesh, stencilMat, [0.84 * S, 0.58 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 11. Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.cabinBaseY + L.parapetH * 0.55, L.cabinD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', lampOffset, [0, 0, L.lampLen * 0.52], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addCollider({ name: 'col_tower_base', type: 'box', parentNode: animGroup, center: [0, L.deckY * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.deckY * 0.5, L.plinthD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_tower_cabin', type: 'box', parentNode: animGroup, center: [0, L.deckY + (L.roofTopY - L.deckY) * 0.5, 0], halfExtents: [L.roofW * 0.5, (L.roofTopY - L.deckY) * 0.5, L.roofD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_turret_head', type: 'box', parentNode: turretYaw, center: [0, 0.36 * S, 0], halfExtents: [0.42 * S, 0.36 * S, 0.42 * S], layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}