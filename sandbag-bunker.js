// Asset: sandbag_bunker | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi fortified sandbag bunker with staggered burlap courses, timber-log roof, recessed firing embrasure, rear blast door & asymmetric comms mast.
export const meta = {
    id: 'sandbag_bunker',
    name: 'Sandbag Bunker',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['bunker', 'sandbag', 'fortification', 'military', 'rts', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'woodland_khaki', options: ['woodland_khaki', 'desert_ochre', 'alpine_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunkerWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        bagCourses: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasRadioAndCrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Woodland Field Bunker', values: { colorway: 'woodland_khaki', accentColor: '', bunkerWidth: 4.4, bagCourses: 5, hasRadioAndCrate: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pillbox', values: { colorway: 'woodland_khaki', accentColor: '', bunkerWidth: 3.8, bagCourses: 4, hasRadioAndCrate: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Fortified Command Post', values: { colorway: 'desert_ochre', accentColor: '', bunkerWidth: 5.2, bagCourses: 6, hasRadioAndCrate: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Outpost', values: { colorway: 'alpine_slate', accentColor: '#FF9E2C', bunkerWidth: 4.6, bagCourses: 5, hasRadioAndCrate: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Desert Redoubt', values: { colorway: 'desert_ochre', accentColor: '#00E5FF', bunkerWidth: 4.8, bagCourses: 4, hasRadioAndCrate: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['barbed_wire_barricade', 'field_ammo_crate', 'tactical_watchtower', 'camouflage_command_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['woodland_khaki', 'desert_ochre', 'alpine_slate'], 'woodland_khaki');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunkerWidth = clamp(options.bunkerWidth, 3.8, 5.2, 4.4);
    const bagCourses = clampInt(options.bagCourses, 4, 6, 5);
    const hasRadioAndCrate = options.hasRadioAndCrate !== undefined ? Boolean(options.hasRadioAndCrate) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bunkerWidth, bagCourses, hasRadioAndCrate, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        woodland_khaki: {
            earth: '#6C5A45', apron: '#7C7466', concrete: '#7D848B',
            burlapA: '#C7AE82', burlapB: '#B3986B', timber: '#7E5432',
            roofTin: '#4E5E4B', steel: '#3E464F', crate: '#5D6E48',
            foliage: '#4D8B42', flag: '#C93B4B', glow: '#FF9E2C'
        },
        desert_ochre: {
            earth: '#B68E5C', apron: '#C6A778', concrete: '#9E9382',
            burlapA: '#E0C696', burlapB: '#CDAE7A', timber: '#8F6138',
            roofTin: '#8A7355', steel: '#4D4742', crate: '#96764A',
            foliage: '#7E8C48', flag: '#D4573B', glow: '#FFAE38'
        },
        alpine_slate: {
            earth: '#64707D', apron: '#CFDCE6', concrete: '#8996A4',
            burlapA: '#B9B5A8', burlapB: '#9E9B90', timber: '#684B36',
            roofTin: '#445568', steel: '#36414E', crate: '#526576',
            foliage: '#356E54', flag: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.woodland_khaki;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bagH = 0.23 * S;
    const coreH = (bagCourses * 0.22 + 0.92) * S;
    const L = strictLayout({
        S,
        bagCourses,
        hasRadioAndCrate: hasRadioAndCrate ? 1 : 0,
        plinthW: (bunkerWidth + 1.45) * S,
        plinthH: 0.24 * S,
        plinthD: 5.0 * S,
        coreW: bunkerWidth * 0.74 * S,
        coreH,
        coreD: 2.95 * S,
        coreBaseY: 0.21 * S,
        bagW: 0.58 * S,
        bagH,
        bagD: 0.34 * S,
        roofLogR: 0.13 * S,
        roofSlabW: (bunkerWidth * 0.84 + 0.36) * S,
        roofSlabH: 0.14 * S,
        roofSlabD: 3.45 * S,
        roofTopY: 0.21 * S + coreH + 0.34 * S,
        embrasureY: 0.21 * S + coreH * 0.64,
        embrasureW: bunkerWidth * 0.48 * S,
        embrasureH: 0.50 * S,
        rCupola: 0.38 * S,
        rDrum: 0.20 * S,
        rMast: 0.036 * S
    });

    const matEarth = makeMat('mat_bunker_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02 });
    const matApron = makeMat('mat_bunker_apron', 'stone_mineral', { color: pal.apron, roughness: 0.88, metalness: 0.02 });
    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.84, metalness: 0.03 });
    const matBurlapA = makeMat('mat_bunker_burlap_a', 'cloth_accent', { color: pal.burlapA, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matBurlapB = makeMat('mat_bunker_burlap_b', 'cloth_accent', { color: pal.burlapB, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTimber = makeMat('mat_bunker_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matCrate = makeMat('mat_bunker_crate', 'wood_natural', { color: pal.crate, roughness: 0.70, metalness: 0.04, microKind: 'wood' });
    const matRoofTin = makeMat('mat_bunker_roof_tin', 'secondary_trim', { color: pal.roofTin, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.74, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matFoliage = makeMat('mat_bunker_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.82, metalness: 0.02 });
    const matFlag = makeMat('mat_bunker_flag', 'cloth_accent', { color: pal.flag, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matDarkRecess = makeMat('mat_bunker_interior', 'secondary_trim', { color: '#1E2228', roughness: 0.92, metalness: 0.02 });
    const matGlow = makeMat('mat_bunker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.woodland_khaki;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_earth) matByName.mat_bunker_earth.color.set(p.earth);
        if (matByName.mat_bunker_apron) matByName.mat_bunker_apron.color.set(p.apron);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_burlap_a) matByName.mat_bunker_burlap_a.color.set(p.burlapA);
        if (matByName.mat_bunker_burlap_b) matByName.mat_bunker_burlap_b.color.set(p.burlapB);
        if (matByName.mat_bunker_timber) matByName.mat_bunker_timber.color.set(p.timber);
        if (matByName.mat_bunker_crate) matByName.mat_bunker_crate.color.set(p.crate);
        if (matByName.mat_bunker_roof_tin) matByName.mat_bunker_roof_tin.color.set(p.roofTin);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_foliage) matByName.mat_bunker_foliage.color.set(p.foliage);
        if (matByName.mat_bunker_flag) matByName.mat_bunker_flag.color.set(p.flag);
        if (matByName.mat_bunker_glow) {
            matByName.mat_bunker_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_glow, g, 0.18);
            setNightEmissive(matByName.mat_bunker_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('bunker_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35, 0.94), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apron = makeMesh('bunker_gravel_apron', makeRoundedBox(L.plinthW - 0.36 * S, 0.06 * S, L.plinthD - 0.36 * S, 0.03 * S, 1, 2.45), matApron);
    apron.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(apron);

    const coreMesh = markNamedPart(makeMesh('bunker_core_shell', makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.09 * S, 2, 2.45, 0.93), matConcrete));
    coreMesh.position.set(0, L.coreBaseY + L.coreH * 0.5, 0);
    animGroup.add(coreMesh);

    const foundationRing = makeMesh('bunker_foundation_plinth', makeRoundedBox(L.coreW + 0.16 * S, 0.32 * S, L.coreD + 0.16 * S, 0.05 * S, 1, 2.5), matConcrete);
    foundationRing.position.set(0, L.coreBaseY + 0.16 * S, 0);
    animGroup.add(foundationRing);

    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.coreH + 0.04 * S, 0.24 * S, 0.04 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`bunker_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matTimber);
            p.position.set(sx * (L.coreW * 0.47), L.coreBaseY + L.coreH * 0.5, sz * (L.coreD * 0.47));
            animGroup.add(p);
        }
    }
    pillarGeo.dispose();

    const taperAtEmb = 1 - 0.07 * ((L.embrasureY - L.coreBaseY) / L.coreH);
    const frontWallZ = L.coreD * 0.5 * taperAtEmb;
    const embFrame = markNamedPart(makeMesh('bunker_embrasure_frame', makeRecessedPanel(L.embrasureW, L.embrasureH, 0.30 * S, 0.09 * S, 0.20 * S, 0.02 * S), matSteel));
    embFrame.position.set(0, L.embrasureY, frontWallZ + 0.12 * S);
    animGroup.add(embFrame);

    const embBack = makeMesh('bunker_embrasure_recess', makeRoundedBox(L.embrasureW - 0.18 * S, L.embrasureH - 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.5), matDarkRecess, false);
    embBack.position.set(0, L.embrasureY, frontWallZ + 0.10 * S);
    animGroup.add(embBack);

    const embGlow = makeMesh('bunker_embrasure_glow', makeRoundedBox(L.embrasureW - 0.34 * S, 0.14 * S, 0.03 * S, 0.01 * S, 1, 2.6), matGlow, false);
    embGlow.position.set(0, L.embrasureY - 0.02 * S, frontWallZ + 0.13 * S);
    animGroup.add(embGlow);

    const embVisor = makeMesh('bunker_embrasure_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.embrasureW + 0.20 * S, 0.09 * S, 0.36 * S, 0.025 * S, 1, 2.5)), matSteel);
    embVisor.position.set(0, L.embrasureY + L.embrasureH * 0.5 + 0.04 * S, frontWallZ + 0.22 * S);
    embVisor.rotation.x = 0.24;
    animGroup.add(embVisor);

    const dividerGeo = makeRoundedBox(0.07 * S, L.embrasureH - 0.14 * S, 0.14 * S, 0.015 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const div = makeMesh(`bunker_slit_mullion_${sgn > 0 ? 'l' : 'r'}`, dividerGeo, matSteel);
        div.position.set(sgn * L.embrasureW * 0.22, L.embrasureY, frontWallZ + 0.20 * S);
        animGroup.add(div);
    }
    dividerGeo.dispose();

    const rearDoorH = Math.min(1.42 * S, L.coreH - 0.24 * S);
    const rearDoorW = 1.04 * S;
    const rearEntryY = L.coreBaseY + rearDoorH * 0.5 + 0.04 * S;
    const taperAtRear = 1 - 0.07 * ((rearEntryY - L.coreBaseY) / L.coreH);
    const rearWallZ = -(L.coreD * 0.5 * taperAtRear);

    const rearFrame = markNamedPart(makeMesh('bunker_rear_entry', makeRecessedPanel(rearDoorW + 0.22 * S, rearDoorH + 0.14 * S, 0.30 * S, 0.10 * S, 0.20 * S, 0.02 * S, { face: '-z' }), matTimber));
    rearFrame.position.set(0, rearEntryY, rearWallZ - 0.11 * S);
    animGroup.add(rearFrame);

    const blastDoor = markNamedPart(makeMesh('bunker_rear_blast_door', bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW - 0.06 * S, rearDoorH - 0.06 * S, 0.09 * S, 0.02 * S, 1, 2.55)), matSteel));
    blastDoor.position.set(0, rearEntryY, rearWallZ - 0.10 * S);
    animGroup.add(blastDoor);

    const doorBarGeo = makeRoundedBox(rearDoorW - 0.20 * S, 0.09 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    for (const dy of [-0.36 * S, 0.36 * S]) {
        const bar = makeMesh(`bunker_door_brace_${dy > 0 ? 'top' : 'bot'}`, doorBarGeo, matBrass);
        bar.position.set(0, rearEntryY + dy, rearWallZ - 0.155 * S);
        animGroup.add(bar);
    }
    doorBarGeo.dispose();

    const doorHandle = makeMesh('bunker_door_handle', makeRoundedBox(0.14 * S, 0.05 * S, 0.06 * S, 0.012 * S, 1, 2.5), matBrass);
    doorHandle.position.set(rearDoorW * 0.30, rearEntryY, rearWallZ - 0.165 * S);
    animGroup.add(doorHandle);

    const rearStep = makeMesh('bunker_rear_step', makeRoundedBox(rearDoorW + 0.34 * S, 0.12 * S, 0.42 * S, 0.025 * S, 1, 2.45), matTimber);
    rearStep.position.set(0, L.plinthH + 0.05 * S, rearWallZ - 0.34 * S);
    animGroup.add(rearStep);

    const rearLampCage = makeMesh('bunker_rear_lamp_cage', makeRoundedBox(0.24 * S, 0.16 * S, 0.16 * S, 0.03 * S, 1, 2.5), matSteel);
    rearLampCage.position.set(0, rearEntryY + rearDoorH * 0.5 + 0.16 * S, rearWallZ - 0.16 * S);
    const rearLampBulb = makeMesh('bunker_rear_lamp_bulb', makeRoundedBox(0.16 * S, 0.09 * S, 0.10 * S, 0.02 * S, 1, 2.4), matGlow, false);
    rearLampBulb.position.set(0, rearEntryY + rearDoorH * 0.5 + 0.15 * S, rearWallZ - 0.21 * S);
    animGroup.add(rearLampCage, rearLampBulb);

    const logStartY = L.coreBaseY + L.coreH - 0.02 * S;
    const logLen = L.roofSlabW + 0.16 * S;
    const logCount = 7;
    const logGeo = makeRoundedBox(logLen, L.roofLogR * 2.0, L.roofLogR * 2.0, L.roofLogR * 0.78, 1, 2.35);
    for (let li = 0; li < logCount; li++) {
        const lz = -L.coreD * 0.46 + (li / (logCount - 1)) * (L.coreD * 0.92);
        const logMesh = makeMesh(`bunker_roof_log_${li + 1}`, logGeo, matTimber);
        logMesh.position.set(0, logStartY + L.roofLogR * 0.85, lz);
        animGroup.add(logMesh);
    }
    logGeo.dispose();

    const roofSlabY = logStartY + L.roofLogR * 1.78 + L.roofSlabH * 0.5;
    const roofSlab = markNamedPart(makeMesh('bunker_roof_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.roofSlabW, L.roofSlabH, L.roofSlabD, 0.04 * S, 2, 2.45)), matRoofTin));
    roofSlab.position.set(0, roofSlabY, 0.08 * S);
    animGroup.add(roofSlab);

    const battenGeo = makeRoundedBox(L.roofSlabW - 0.22 * S, 0.045 * S, 0.09 * S, 0.012 * S, 1, 2.5);
    for (let ri = 0; ri < 4; ri++) {
        const rz = -L.roofSlabD * 0.34 + (ri / 3) * (L.roofSlabD * 0.68) + 0.08 * S;
        const rib = makeMesh(`bunker_roof_rib_${ri + 1}`, battenGeo, matSteel);
        rib.position.set(0, roofSlabY + L.roofSlabH * 0.5 + 0.018 * S, rz);
        animGroup.add(rib);
    }
    battenGeo.dispose();

    const cupolaBaseY = roofSlabY + L.roofSlabH * 0.5 - 0.015 * S;
    const cupolaGeo = makeLatheProfile([
        [0, 0], [L.rCupola, 0], [L.rCupola, 0.14 * S],
        [L.rCupola * 0.88, 0.24 * S], [L.rCupola * 0.52, 0.30 * S], [0, 0.32 * S]
    ], 14);
    const cupola = markNamedPart(makeMesh('bunker_roof_cupola', cupolaGeo, matSteel));
    cupola.position.set(-L.coreW * 0.18, cupolaBaseY, -0.25 * S);
    animGroup.add(cupola);

    const cupolaRimGeo = makeLatheProfile([
        [0, 0], [L.rCupola * 1.12, 0], [L.rCupola * 1.12, 0.07 * S], [0, 0.07 * S]
    ], 14);
    const cupolaRim = makeMesh('bunker_cupola_collar', cupolaRimGeo, matBrass);
    cupolaRim.position.set(-L.coreW * 0.18, cupolaBaseY + 0.01 * S, -0.25 * S);
    animGroup.add(cupolaRim);

    const bagGeo = makeRoundedBox(L.bagW, L.bagH, L.bagD, 0.075 * S, 1, 2.25);
    const bagStepY = L.bagH * 0.84;
    const bagBaseY = L.plinthH + L.bagH * 0.44;
    let bagIdx = 0;

    const placeSandbag = (x, y, z, rotY) => {
        bagIdx += 1;
        const mat = (bagIdx % 3 === 0) ? matBurlapB : matBurlapA;
        const bag = makeMesh(`sandbag_${bagIdx}`, bagGeo, mat);
        bag.position.set(x, y, z);
        bag.rotation.set((rand() - 0.5) * 0.06, rotY + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
        animGroup.add(bag);
    };

    const frontCourses = Math.max(3, bagCourses - 2);
    const frontCols = Math.max(5, Math.round((L.coreW + 0.45 * S) / (L.bagW * 0.94)));
    for (let row = 0; row < frontCourses; row++) {
        const cols = row % 2 === 0 ? frontCols : frontCols - 1;
        const spanW = (cols - 1) * L.bagW * 0.94;
        const zPos = L.coreD * 0.5 + 0.20 * S - row * 0.025 * S;
        for (let col = 0; col < cols; col++) {
            const xPos = -spanW * 0.5 + col * L.bagW * 0.94;
            placeSandbag(xPos, bagBaseY + row * bagStepY, zPos, 0);
        }
    }

    const sideCols = 4;
    const sideSpan = (sideCols - 1) * L.bagW * 0.94;
    for (const sgn of [-1, 1]) {
        for (let row = 0; row < bagCourses; row++) {
            const cols = row % 2 === 0 ? sideCols : sideCols - 1;
            const spanD = (cols - 1) * L.bagW * 0.94;
            const xPos = sgn * (L.coreW * 0.5 + 0.22 * S - row * 0.022 * S);
            for (let col = 0; col < cols; col++) {
                const zPos = -spanD * 0.5 + col * L.bagW * 0.94 + 0.06 * S;
                placeSandbag(xPos, bagBaseY + row * bagStepY, zPos, Math.PI * 0.5);
            }
        }
    }

    const parapetY = roofSlabY + L.roofSlabH * 0.5 + L.bagH * 0.42;
    const roofCols = Math.max(5, Math.round((L.roofSlabW - 0.35 * S) / (L.bagW * 0.94)));
    const roofSpanW = (roofCols - 1) * L.bagW * 0.94;
    for (let col = 0; col < roofCols; col++) {
        const xPos = -roofSpanW * 0.5 + col * L.bagW * 0.94;
        placeSandbag(xPos, parapetY, L.roofSlabD * 0.5 - 0.14 * S, 0);
    }
    for (const sgn of [-1, 1]) {
        for (let col = 0; col < 3; col++) {
            const zPos = -sideSpan * 0.35 + col * L.bagW * 0.94 + 0.12 * S;
            placeSandbag(sgn * (L.roofSlabW * 0.5 - 0.18 * S), parapetY, zPos, Math.PI * 0.5);
        }
    }
    bagGeo.dispose();

    const stencilPlate = markNamedPart(makeMesh('bunker_stencil_plate', makeRoundedBox(0.76 * S, 0.34 * S, 0.05 * S, 0.015 * S, 1, 2.5), matSteel));
    stencilPlate.position.set(L.coreW * 0.34, L.embrasureY, frontWallZ + 0.08 * S);
    animGroup.add(stencilPlate);

    const stencilMat = makeCanvasDecal('mat_bunker_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.steel;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8C568';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E8C568';
        ctx2d.beginPath();
        ctx2d.moveTo(46, h * 0.62);
        ctx2d.lineTo(86, h * 0.30);
        ctx2d.lineTo(126, h * 0.62);
        ctx2d.lineTo(110, h * 0.72);
        ctx2d.lineTo(86, h * 0.50);
        ctx2d.lineTo(62, h * 0.72);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('POST-04', 150, h * 0.52, w - 176);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('bunker_stencil_decal', stencilPlate, stencilMat, [0.68 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, L.plinthW * 0.38, L.plinthD * 0.36],
        [2, -L.plinthW * 0.38, -L.plinthD * 0.34]
    ]) {
        const bush = makeMesh(`bunker_scrub_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthH + 0.14 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (hasRadioAndCrate) {
        const mastX = L.coreW * 0.34;
        const mastZ = -L.coreD * 0.30;
        const radioBox = markNamedPart(makeMesh('bunker_comms_box', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.44 * S, 0.44 * S, 0.04 * S, 1, 2.5)), matSteel));
        radioBox.position.set(mastX, cupolaBaseY + 0.22 * S, mastZ);
        animGroup.add(radioBox);

        const mastTopY = cupolaBaseY + 1.95 * S;
        makeStrutBetween('bunker_radio_mast', [mastX, cupolaBaseY + 0.36 * S, mastZ], [mastX, mastTopY, mastZ], [L.rMast, L.rMast * 0.52], matSteel, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('bunker_radio_dipole', [mastX - 0.32 * S, mastTopY - 0.38 * S, mastZ], [mastX + 0.32 * S, mastTopY - 0.38 * S, mastZ], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const beaconOrb = makeMesh('bunker_mast_beacon', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matGlow, false);
        beaconOrb.position.set(mastX, mastTopY + 0.03 * S, mastZ);
        animGroup.add(beaconOrb);

        const pennantGeo = makeSubdividedSheet(0.46 * S, 0.22 * S, 0.014 * S, { segX: 6, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 0.35, curveZ: 0.05 * S, centered: false });
        const pennant = markNamedPart(makeMesh('bunker_signal_pennant', pennantGeo, matFlag));
        pennant.position.set(mastX + 0.02 * S, mastTopY - 0.56 * S, mastZ);
        pennant.rotation.y = -0.28;
        animGroup.add(pennant);

        const crateX = Math.max(-(L.plinthW * 0.5 - 0.55 * S), -(L.coreW * 0.5 + 0.58 * S));
        const crateZ = Math.min(L.plinthD * 0.5 - 0.62 * S, L.coreD * 0.5 - 0.15 * S);
        const crateLow = markNamedPart(makeMesh('bunker_ammo_crate_1', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.38 * S, 0.44 * S, 0.03 * S, 1, 2.5)), matCrate));
        crateLow.position.set(crateX, L.plinthH + 0.19 * S, crateZ);
        crateLow.rotation.y = 0.16;
        animGroup.add(crateLow);

        const crateHigh = makeMesh('bunker_ammo_crate_2', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.38 * S, 0.028 * S, 1, 2.5)), matCrate);
        crateHigh.position.set(crateX + 0.04 * S, L.plinthH + 0.52 * S, crateZ - 0.02 * S);
        crateHigh.rotation.y = -0.14;
        animGroup.add(crateHigh);

        const clasp = makeMesh('bunker_crate_clasp', makeRoundedBox(0.12 * S, 0.08 * S, 0.04 * S, 0.01 * S, 1, 2.5), matBrass);
        clasp.position.set(crateX + 0.04 * S, L.plinthH + 0.52 * S, crateZ + 0.18 * S);
        animGroup.add(clasp);

        const drumGeo = makeLatheProfile([
            [0, 0], [L.rDrum, 0], [L.rDrum * 1.04, 0.18 * S],
            [L.rDrum, 0.36 * S], [L.rDrum * 1.04, 0.52 * S],
            [L.rDrum, 0.64 * S], [0, 0.64 * S]
        ], 12);
        const fuelDrum = markNamedPart(makeMesh('bunker_supply_drum', drumGeo, matRoofTin));
        fuelDrum.position.set(crateX - 0.12 * S, L.plinthH - 0.01 * S, crateZ - 0.56 * S);
        animGroup.add(fuelDrum);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.coreD * 0.5 + 0.62 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0.22 * S, roofSlabY + L.roofSlabH * 0.5 + 0.06 * S, 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, L.embrasureY, frontWallZ + 0.24 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'vfx_muzzle'] });

    addAutoCollider(plinth, { name: 'col_bunker_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([coreMesh, roofSlab], { name: 'col_bunker_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}