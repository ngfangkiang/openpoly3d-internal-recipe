// Asset: pillbox_bunker | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Reinforced concrete pillbox bunker with firing embrasure, rear blast vestibule, cupola/flat-deck roof, and sandbag revetment.

export const meta = {
    id: 'pillbox_bunker',
    name: 'Reinforced Pillbox Bunker',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'defensive_fortification', 'night_windows', 'equippable_sockets'],
    sceneTags: ['bunker', 'pillbox', 'fortification', 'military', 'rts', 'concrete', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_concrete', options: ['olive_concrete', 'desert_sand', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunkerWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        hasSandbagsAndComms: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'cupola', options: ['cupola', 'flat_deck'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Cupola Pillbox', values: { colorway: 'olive_concrete', accentColor: '', bunkerWidth: 4.4, hasSandbagsAndComms: true, roofStyle: 'cupola', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Bunker', values: { colorway: 'olive_concrete', accentColor: '', bunkerWidth: 3.6, hasSandbagsAndComms: false, roofStyle: 'flat_deck', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Desert Heavy Bastion', values: { colorway: 'desert_sand', accentColor: '', bunkerWidth: 5.2, hasSandbagsAndComms: true, roofStyle: 'cupola', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arctic Night Watch', values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', bunkerWidth: 4.8, hasSandbagsAndComms: true, roofStyle: 'cupola', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Flat-Deck Bunker', values: { colorway: 'desert_sand', accentColor: '#00E5FF', bunkerWidth: 4.4, hasSandbagsAndComms: false, roofStyle: 'flat_deck', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sandbag_barricade_wall', 'watchtower_guard_post', 'anti_tank_hedgehog', 'field_radar_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_concrete', 'desert_sand', 'arctic_slate'], 'olive_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunkerWidth = clamp(options.bunkerWidth, 3.6, 5.2, 4.4);
    const hasSandbagsAndComms = options.hasSandbagsAndComms !== undefined ? Boolean(options.hasSandbagsAndComms) : true;
    const roofStyle = pick(options.roofStyle, ['cupola', 'flat_deck'], 'cupola');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bunkerWidth, hasSandbagsAndComms, roofStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_concrete: { concrete: '#838B8E', trim: '#4F6347', earth: '#5D6E48', sandbag: '#B8A27A', steel: '#3E4650', glow: '#FF9E2C', decalBg: '#3D4C38', decalAccent: '#E2B646' },
        desert_sand: { concrete: '#B8A88E', trim: '#7E6548', earth: '#C7AE7E', sandbag: '#D4BE92', steel: '#4A4640', glow: '#FFAE38', decalBg: '#6B553C', decalAccent: '#F2C955' },
        arctic_slate: { concrete: '#A8B6C2', trim: '#455A6B', earth: '#D2DEE8', sandbag: '#9AA8B2', steel: '#36414D', glow: '#00E5FF', decalBg: '#344656', decalAccent: '#78D8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.90;
    const L = strictLayout({
        S,
        plinthW: (bunkerWidth + 1.55) * S,
        plinthH: 0.24 * S,
        plinthD: 5.05 * S,
        padW: (bunkerWidth + 0.52) * S,
        padH: 0.14 * S,
        padD: 3.92 * S,
        wallW: bunkerWidth * S,
        wallH: 2.05 * S,
        wallD: 3.35 * S,
        roofW: (bunkerWidth + 0.28) * S,
        roofH: 0.34 * S,
        roofD: 3.62 * S,
        embW: Math.min(bunkerWidth * 0.56, 2.55) * S,
        embH: 0.64 * S,
        embD: 0.32 * S,
        embRecess: 0.20 * S,
        rCupola: 0.72 * S,
        cupolaH: 0.66 * S,
        rBarrel: 0.055 * S,
        rVent: 0.22 * S,
        rDish: 0.32 * S,
        rBeacon: 0.055 * S
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_bunker_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
    });
    const matEarth = makeMat('mat_bunker_earth', 'primary_surface', {
        color: pal.earth, roughness: 0.90, metalness: 0.01, microKind: 'stone'
    });
    const matSandbag = makeMat('mat_bunker_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matDarkBay = makeMat('mat_bunker_dark_bay', 'secondary_trim', {
        color: '#1E2329', roughness: 0.78, metalness: 0.18
    });
    const matGlow = makeMat('mat_bunker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.08,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.75
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_earth) matByName.mat_bunker_earth.color.set(p.earth);
        if (matByName.mat_bunker_sandbag) matByName.mat_bunker_sandbag.color.set(p.sandbag);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_glow) {
            matByName.mat_bunker_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_glow, g, 0.22);
            setNightEmissive(matByName.mat_bunker_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Earth Plinth & Concrete Foundation Pad ----
    const plinthEarth = markNamedPart(makeMesh('bunker_earth_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35), matEarth));
    plinthEarth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthEarth);

    const padBaseY = L.plinthH - 0.02 * S;
    const concretePad = markNamedPart(makeMesh('bunker_foundation_pad', bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.05 * S, 2, 2.45)), matConcrete));
    concretePad.position.set(0, padBaseY + L.padH * 0.5, 0);
    animGroup.add(concretePad);

    // ---- 2. Primary Reinforced Concrete Casemate ----
    const wallBaseY = padBaseY + L.padH - 0.02 * S;
    const bunkerBody = markNamedPart(makeMesh('bunker_casemate_body', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.14 * S, 2, 2.45, wallTaper)), matConcrete));
    bunkerBody.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(bunkerBody);

    const wallHalfZAt = (y) => L.wallD * 0.5 * (1 - (1 - wallTaper) * Math.max(0, Math.min(1, (y - wallBaseY) / L.wallH)));
    const wallHalfXAt = (y) => L.wallW * 0.5 * (1 - (1 - wallTaper) * Math.max(0, Math.min(1, (y - wallBaseY) / L.wallH)));

    const dadoH = 0.44 * S;
    const bunkerDado = makeMesh('bunker_lower_dado', makeRoundedBox(L.wallW + 0.14 * S, dadoH, L.wallD + 0.14 * S, 0.06 * S, 2, 2.45, 0.94), matTrim);
    bunkerDado.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(bunkerDado);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.wallH - 0.06 * S, 0.56 * S, 0.07 * S, 2, 2.45, 0.80));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const butt = makeMesh(`bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matConcrete);
            butt.position.set(sx * (L.wallW * 0.46), wallBaseY + (L.wallH - 0.06 * S) * 0.5, sz * (L.wallD * 0.46));
            animGroup.add(butt);
        }
    }
    buttressGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.04 * S;
    const roofSlab = markNamedPart(makeMesh('bunker_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.09 * S, 2, 2.40, 0.95)), matConcrete));
    roofSlab.position.set(0, roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(roofSlab);
    const roofTopY = roofBaseY + L.roofH;

    // ---- 3. Front Hero Firing Embrasure (+Z) ----
    const embY = wallBaseY + L.wallH * 0.62;
    const zFrontWallAtEmbBot = wallHalfZAt(embY - L.embH * 0.5);
    const embCenterZ = zFrontWallAtEmbBot + L.embD * 0.5 - (L.embD - L.embRecess) + 0.03 * S;
    const embFrame = markNamedPart(makeMesh('bunker_front_embrasure', makeRecessedPanel(L.embW, L.embH, L.embD, 0.11 * S, L.embRecess, 0.025 * S, { upAxis: '+z' }), matTrim));
    embFrame.position.set(0, embY, embCenterZ);
    animGroup.add(embFrame);

    const embBackZ = embCenterZ + L.embD * 0.5 - L.embRecess;
    const embBacking = makeMesh('embrasure_dark_bay', makeRoundedBox(L.embW - 0.24 * S, L.embH - 0.22 * S, 0.05 * S, 0.01 * S, 1, 2.6), matDarkBay);
    embBacking.position.set(0, embY, embBackZ + 0.03 * S);
    animGroup.add(embBacking);

    const embGlowStrip = makeMesh('embrasure_interior_glow', makeRoundedBox(L.embW - 0.36 * S, 0.08 * S, 0.03 * S, 0.008 * S, 1, 2.6), matGlow, false);
    embGlowStrip.position.set(0, embY + L.embH * 0.20, embBackZ + 0.055 * S);
    animGroup.add(embGlowStrip);

    const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.embH - 0.20 * S, 0.07 * S, 0.015 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const sh = makeMesh(`embrasure_shutter_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matSteel);
        sh.position.set(sgn * (L.embW * 0.5 - 0.26 * S), embY, embCenterZ + L.embD * 0.22);
        animGroup.add(sh);
    }
    shutterGeo.dispose();

    const gunShield = markNamedPart(makeMesh('embrasure_gun_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.36 * S, 0.12 * S, 0.03 * S, 2, 2.45)), matSteel));
    gunShield.position.set(0, embY - 0.02 * S, embCenterZ + L.embD * 0.28);
    animGroup.add(gunShield);

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.45, 0], [L.rBarrel * 1.45, 0.16 * S],
        [L.rBarrel * 1.05, 0.20 * S], [L.rBarrel * 1.05, 0.52 * S],
        [L.rBarrel * 0.72, 0.54 * S], [L.rBarrel * 0.72, 0.68 * S],
        [L.rBarrel * 1.20, 0.70 * S], [L.rBarrel * 1.15, 0.80 * S], [0, 0.80 * S]
    ], 12);
    const gunBarrel = markNamedPart(makeMesh('embrasure_mg_barrel', barrelGeo, matSteel));
    gunBarrel.rotation.x = Math.PI * 0.5;
    gunBarrel.position.set(0, embY - 0.01 * S, embCenterZ + L.embD * 0.26);
    animGroup.add(gunBarrel);

    const browY = embY + L.embH * 0.5 + 0.12 * S;
    const frontBrow = markNamedPart(makeMesh('bunker_front_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.embW + 0.38 * S, 0.18 * S, 0.46 * S, 0.035 * S, 2, 2.45)), matConcrete));
    frontBrow.position.set(0, browY, embCenterZ + 0.12 * S);
    animGroup.add(frontBrow);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`brow_corbel_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.embW * 0.46), embY + L.embH * 0.18, zFrontWallAtEmbBot - 0.04 * S], [sgn * (L.embW * 0.46), browY - 0.04 * S, embCenterZ + 0.26 * S], 0.065 * S, matConcrete, { parent: animGroup, embed: 0.04 * S });
    }

    // ---- 4. Flanking Side Firing Ports & Louver Vents (+X / -X) ----
    const sidePortY = wallBaseY + L.wallH * 0.60;
    const xWallAtPort = wallHalfXAt(sidePortY - 0.26 * S);
    const sidePortD = 0.24 * S;
    const sidePortRec = 0.14 * S;
    const sidePortCenterX = xWallAtPort + sidePortD * 0.5 - (sidePortD - sidePortRec) + 0.025 * S;
    const sideGlowGeo = makeRoundedBox(0.03 * S, 0.07 * S, 0.64 * S, 0.008 * S, 1, 2.6);
    const ventGeo = makeRoundedBox(0.14 * S, 0.38 * S, 0.56 * S, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sp = makeMesh(`bunker_side_port_${tag}`, makeRecessedPanel(sidePortD, 0.48 * S, 1.02 * S, 0.09 * S, sidePortRec, 0.02 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sp.position.set(sgn * sidePortCenterX, sidePortY, 0.28 * S);
        const sg = makeMesh(`side_port_glow_${tag}`, sideGlowGeo, matGlow, false);
        sg.position.set(sgn * (sidePortCenterX + sidePortD * 0.5 - sidePortRec + 0.02 * S), sidePortY, 0.28 * S);
        const vent = makeMesh(`bunker_side_vent_${tag}`, ventGeo, matSteel);
        vent.position.set(sgn * (wallHalfXAt(wallBaseY + 0.72 * S) + 0.04 * S), wallBaseY + 0.76 * S, -0.78 * S);
        animGroup.add(sp, sg, vent);
    }
    sideGlowGeo.dispose();
    ventGeo.dispose();

    // ---- 5. Rear Blast Door Vestibule (-Z Back-3/4 Polish) ----
    const doorH = 1.48 * S;
    const doorW = 1.12 * S;
    const doorY = wallBaseY + doorH * 0.5;
    const zRearWallAtBot = wallHalfZAt(wallBaseY);
    const vestD = 0.34 * S;
    const vestRec = 0.22 * S;
    const vestCenterZ = -(zRearWallAtBot + vestD * 0.5 - (vestD - vestRec) + 0.02 * S);
    const rearVestibule = markNamedPart(makeMesh('bunker_rear_vestibule', makeRecessedPanel(doorW + 0.28 * S, doorH + 0.18 * S, vestD, 0.14 * S, vestRec, 0.025 * S, { upAxis: '-z' }), matConcrete));
    rearVestibule.position.set(0, doorY + 0.06 * S, vestCenterZ);
    animGroup.add(rearVestibule);

    const blastDoor = markNamedPart(makeMesh('bunker_blast_door', bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.04 * S, doorH - 0.04 * S, 0.08 * S, 0.02 * S, 2, 2.5)), matSteel));
    blastDoor.position.set(0, doorY + 0.02 * S, vestCenterZ - vestD * 0.5 + vestRec - 0.05 * S);
    animGroup.add(blastDoor);

    const wheelGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S], [0.11 * S, 0.05 * S], [0.06 * S, 0.08 * S], [0, 0.08 * S]], 12);
    const doorWheel = makeMesh('blast_door_wheel', wheelGeo, matTrim);
    doorWheel.rotation.x = -Math.PI * 0.5;
    doorWheel.position.set(-0.24 * S, doorY + 0.04 * S, blastDoor.position.z - 0.04 * S);
    animGroup.add(doorWheel);

    const hingeGeo = makeRoundedBox(0.10 * S, 0.18 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    for (const dy of [-0.42 * S, 0.42 * S]) {
        const hg = makeMesh(`door_hinge_${dy > 0 ? 'top' : 'bot'}`, hingeGeo, matTrim);
        hg.position.set(doorW * 0.44, doorY + dy, blastDoor.position.z - 0.03 * S);
        animGroup.add(hg);
    }
    hingeGeo.dispose();

    const rearStep = makeMesh('bunker_rear_step', makeRoundedBox(doorW + 0.36 * S, 0.14 * S, 0.48 * S, 0.03 * S, 2, 2.45), matConcrete);
    rearStep.position.set(0, padBaseY + L.padH + 0.05 * S, vestCenterZ - vestD * 0.5 - 0.16 * S);
    animGroup.add(rearStep);

    const lampHousing = makeMesh('rear_bulkhead_lamp', makeRoundedBox(0.28 * S, 0.16 * S, 0.14 * S, 0.03 * S, 1, 2.5), matSteel);
    lampHousing.position.set(0, doorY + doorH * 0.5 + 0.16 * S, vestCenterZ - vestD * 0.5 - 0.02 * S);
    const lampLens = makeMesh('rear_bulkhead_lens', makeRoundedBox(0.18 * S, 0.08 * S, 0.04 * S, 0.015 * S, 1, 2.5), matGlow, false);
    lampLens.position.set(0, lampHousing.position.y, lampHousing.position.z - 0.06 * S);
    animGroup.add(lampHousing, lampLens);

    // ---- 6. Top-Down Roof Architecture (Parapet + roofStyle Knob) ----
    const parH = 0.20 * S;
    const parThick = 0.22 * S;
    const parFBGeo = makeRoundedBox(L.roofW - 0.08 * S, parH, parThick, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const pf = makeMesh(`roof_parapet_${sz > 0 ? 'f' : 'b'}`, parFBGeo, matConcrete);
        pf.position.set(0, roofTopY + parH * 0.5 - 0.02 * S, sz * (L.roofD * 0.5 - parThick * 0.5 - 0.04 * S));
        animGroup.add(pf);
    }
    parFBGeo.dispose();
    const parLRGeo = makeRoundedBox(parThick, parH - 0.02 * S, L.roofD - parThick * 2 - 0.12 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pl = makeMesh(`roof_parapet_${sx > 0 ? 'l' : 'r'}`, parLRGeo, matConcrete);
        pl.position.set(sx * (L.roofW * 0.5 - parThick * 0.5 - 0.04 * S), roofTopY + (parH - 0.02 * S) * 0.5 - 0.02 * S, 0);
        animGroup.add(pl);
    }
    parLRGeo.dispose();

    let roofSocketY = roofTopY + 0.04 * S;
    let roofSocketX = 0;

    if (roofStyle === 'cupola') {
        const cupX = -0.28 * S;
        const cupZ = 0.14 * S;
        roofSocketX = cupX;

        const cupBaseGeo = makeLatheProfile([
            [0, 0], [L.rCupola * 1.12, 0], [L.rCupola * 1.10, 0.14 * S],
            [L.rCupola * 0.98, 0.18 * S], [L.rCupola * 0.94, L.cupolaH * 0.78],
            [L.rCupola * 0.80, L.cupolaH], [0, L.cupolaH]
        ], 10);
        const cupola = markNamedPart(makeMesh('roof_observation_cupola', cupBaseGeo, matTrim));
        cupola.position.set(cupX, roofTopY - 0.03 * S, cupZ);
        animGroup.add(cupola);

        const visorBandGeo = makeLatheProfile([
            [0, 0], [L.rCupola * 0.99, 0], [L.rCupola * 0.99, 0.14 * S], [0, 0.14 * S]
        ], 10);
        const visorBand = makeMesh('cupola_visor_slit', visorBandGeo, matDarkBay);
        visorBand.position.set(cupX, roofTopY + L.cupolaH * 0.42, cupZ);
        animGroup.add(visorBand);

        const cupolaGlow = makeMesh('cupola_visor_glow', makeRoundedBox(0.46 * S, 0.065 * S, 0.05 * S, 0.01 * S, 1, 2.5), matGlow, false);
        cupolaGlow.position.set(cupX, roofTopY + L.cupolaH * 0.49, cupZ + L.rCupola * 0.96);
        animGroup.add(cupolaGlow);

        const hatchGeo = makeLatheProfile([
            [0, 0], [L.rCupola * 0.64, 0], [L.rCupola * 0.60, 0.08 * S], [L.rCupola * 0.44, 0.12 * S], [0, 0.12 * S]
        ], 10);
        const cupolaHatch = makeMesh('cupola_top_hatch', hatchGeo, matSteel);
        cupolaHatch.position.set(cupX, roofTopY + L.cupolaH - 0.03 * S, cupZ);
        animGroup.add(cupolaHatch);

        const spotX = cupX + L.rCupola * 0.82;
        const spotY = roofTopY + L.cupolaH * 0.72;
        const spotZ = cupZ + L.rCupola * 0.48;
        makeStrutBetween('spotlight_mount_arm', [cupX + L.rCupola * 0.56, spotY - 0.10 * S, cupZ + L.rCupola * 0.22], [spotX, spotY, spotZ], 0.035 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        const spotBody = markNamedPart(makeMesh('roof_spotlight_housing', makeRoundedBox(0.24 * S, 0.24 * S, 0.26 * S, 0.05 * S, 2, 2.4), matSteel));
        spotBody.position.set(spotX, spotY, spotZ);
        const spotLens = makeMesh('roof_spotlight_lens', makeRoundedBox(0.16 * S, 0.16 * S, 0.04 * S, 0.04 * S, 1, 2.4), matGlow, false);
        spotLens.position.set(spotX, spotY, spotZ + 0.13 * S);
        animGroup.add(spotBody, spotLens);

        roofSocketY = roofTopY + L.cupolaH + 0.09 * S;
    } else {
        const deckRing = markNamedPart(makeMesh('roof_tactical_deck', makeRoundedBox(L.roofW * 0.66, 0.14 * S, L.roofD * 0.56, 0.05 * S, 2, 2.45), matTrim));
        deckRing.position.set(0, roofTopY + 0.05 * S, 0);
        animGroup.add(deckRing);

        const hatch = markNamedPart(makeMesh('roof_access_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.10 * S, 0.84 * S, 0.03 * S, 2, 2.45)), matSteel));
        hatch.position.set(-0.36 * S, roofTopY + 0.15 * S, -0.10 * S);
        animGroup.add(hatch);

        const cowlGeo = makeLatheProfile([
            [0, 0], [L.rVent * 0.68, 0], [L.rVent * 0.68, 0.24 * S],
            [L.rVent * 1.15, 0.26 * S], [L.rVent * 1.05, 0.36 * S], [0, 0.39 * S]
        ], 10);
        for (const [vi, vx, vz] of [[1, 0.64 * S, -0.34 * S], [2, 0.64 * S, 0.38 * S]]) {
            const vc = makeMesh(`roof_vent_cowl_${vi}`, cowlGeo, matSteel);
            vc.position.set(vx, roofTopY + 0.10 * S, vz);
            animGroup.add(vc);
        }
        cowlGeo.dispose();

        roofSocketY = roofTopY + 0.20 * S;
    }

    // ---- 7. Asymmetric Tactical Stencil Decal (512px) ----
    const stencilMat = makeCanvasDecal('mat_bunker_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.decalBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.decalAccent;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = pal.decalAccent;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(36 + i * 76, h - 68, 44, 28);
        }
        ctx2d.font = 'bold 124px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('B-04', w * 0.5, h * 0.36, w - 88);
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('DEFENSE SECTOR', w * 0.5, h * 0.64, w - 88);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('bunker_sector_plaque', bunkerDado, stencilMat, [0.82 * S, 0.34 * S], {
        face: '+z', offsetUV: [L.wallW * 0.30, 0], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // ---- 8. Sandbag Revetments, Comms Mast & Field Gear (Structure Knob) ----
    if (hasSandbagsAndComms) {
        const mastX = L.roofW * 0.32;
        const mastZ = -L.roofD * 0.28;
        const mastBase = makeMesh('comms_mast_base', makeRoundedBox(0.38 * S, 0.14 * S, 0.38 * S, 0.03 * S, 1, 2.5), matSteel);
        mastBase.position.set(mastX, roofTopY + 0.05 * S, mastZ);
        animGroup.add(mastBase);

        const mastTopY = roofTopY + 1.58 * S;
        makeStrutBetween('comms_antenna_mast', [mastX, roofTopY + 0.06 * S, mastZ], [mastX, mastTopY, mastZ], [0.048 * S, 0.024 * S], matSteel, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('comms_crossbar', [mastX - 0.26 * S, mastTopY - 0.26 * S, mastZ], [mastX + 0.26 * S, mastTopY - 0.26 * S, mastZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.01 * S });

        const dishGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0], [L.rDish, 0.10 * S], [L.rDish * 0.94, 0.13 * S], [0.05 * S, 0.04 * S], [0, 0.04 * S]
        ], 12);
        const dish = markNamedPart(makeMesh('comms_radar_dish', dishGeo, matTrim));
        dish.position.set(mastX, mastTopY - 0.56 * S, mastZ + 0.08 * S);
        dish.rotation.x = Math.PI * 0.42;
        animGroup.add(dish);

        const beacon = makeMesh('comms_warning_beacon', makeSmoothBlob(L.rBeacon, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBeacon, false);
        beacon.position.set(mastX, mastTopY + L.rBeacon * 0.65, mastZ);
        animGroup.add(beacon);

        // Plinth-clamped front sandbag revetment (two staggered rows on left & right flanks)
        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.48, scaleY: 0.62, scaleZ: 0.88 });
        const bagHalfW = 0.36 * S;
        const bagHalfD = 0.22 * S;
        const maxBagX = L.plinthW * 0.5 - bagHalfW - 0.06 * S;
        const maxBagZ = L.plinthD * 0.5 - bagHalfD - 0.06 * S;
        const rowZ = Math.min(L.padD * 0.5 + 0.24 * S, maxBagZ);
        let bagIdx = 0;
        for (const side of [-1, 1]) {
            for (let layer = 0; layer < 2; layer++) {
                const count = layer === 0 ? 3 : 2;
                for (let k = 0; k < count; k++) {
                    bagIdx++;
                    const baseX = side * (0.72 * S + (k + layer * 0.45) * 0.56 * S);
                    const bx = Math.max(-maxBagX, Math.min(maxBagX, baseX));
                    const bag = makeMesh(`bunker_sandbag_${bagIdx}`, bagGeo, matSandbag);
                    bag.position.set(bx, L.plinthH + 0.11 * S + layer * 0.21 * S, rowZ - layer * 0.02 * S);
                    bag.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.05);
                    animGroup.add(bag);
                }
            }
        }
        bagGeo.dispose();

        // Clamped side field ammo crate & jerrycan on left-front plinth
        const crateX = Math.min(L.wallW * 0.5 + 0.34 * S, L.plinthW * 0.5 - 0.34 * S);
        const crateZ = 0.72 * S;
        const ammoCrate = markNamedPart(makeMesh('bunker_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.34 * S, 0.68 * S, 0.03 * S, 2, 2.45)), matTrim));
        ammoCrate.position.set(crateX, L.plinthH + 0.16 * S, crateZ);
        const crateLid = makeMesh('ammo_crate_lid', makeRoundedBox(0.54 * S, 0.08 * S, 0.72 * S, 0.02 * S, 1, 2.5), matSteel);
        crateLid.position.set(crateX, L.plinthH + 0.34 * S, crateZ);
        const jerryCan = makeMesh('bunker_fuel_can', makeRoundedBox(0.18 * S, 0.38 * S, 0.30 * S, 0.03 * S, 2, 2.45), matSteel);
        jerryCan.position.set(crateX, L.plinthH + 0.18 * S, crateZ - 0.60 * S);
        jerryCan.rotation.y = 0.24;
        animGroup.add(ammoCrate, crateLid, jerryCan);
    }

    // ---- 9. Grounded Diorama Plinth Rocks ----
    const rockGeo = makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.1 });
    const maxRockX = L.plinthW * 0.5 - 0.30 * S;
    const maxRockZ = L.plinthD * 0.5 - 0.28 * S;
    for (const [ri, rx, rz, sc] of [
        [1, -maxRockX + 0.10 * S, -maxRockZ + 0.14 * S, 1.0],
        [2, maxRockX - 0.12 * S, -maxRockZ + 0.18 * S, 0.85],
        [3, -maxRockX + 0.14 * S, 0.18 * S, 0.78]
    ]) {
        const rock = makeMesh(`plinth_rock_${ri}`, rockGeo, matConcrete);
        rock.scale.setScalar(sc);
        rock.position.set(rx, L.plinthH + 0.09 * S * sc, rz);
        rock.rotation.y = rand() * Math.PI;
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, padBaseY + L.padH, vestCenterZ - vestD * 0.5 - 0.42 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [roofSocketX, roofSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, embY - 0.01 * S, embCenterZ + L.embD * 0.26 + 0.80 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'weapon_ranged'] });

    addAutoCollider([plinthEarth, bunkerBody, roofSlab], { name: 'col_bunker_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}