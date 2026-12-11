// Asset: leaning_tower_pisa | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center
// Sculpted Romanesque campanile with sunken catino plinth, tiered colonnades, tilted belfry, bronze bells & night uplighting.

export const meta = {
    id: 'leaning_tower_pisa',
    name: 'Leaning Tower of Pisa',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'monument', 'tower', 'pisa', 'italy', 'campanile', 'city', 'architecture'],
    region: ['europe', 'italy'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_marble', options: ['carrara_marble', 'warm_travertine', 'sunset_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        leanAngleDeg: { type: 'number', group: 'proportion', default: 5.5, min: 0.0, max: 9.0, step: 0.5 },
        tierSegments: { type: 'number', group: 'structure', default: 6, min: 5, max: 7, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Carrara Marble Pisa',
            values: { colorway: 'carrara_marble', accentColor: '', leanAngleDeg: 5.5, tierSegments: 6, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Travertine Campanile',
            values: { colorway: 'warm_travertine', accentColor: '', leanAngleDeg: 3.5, tierSegments: 5, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand 7-Tier Monument',
            values: { colorway: 'carrara_marble', accentColor: '', leanAngleDeg: 7.0, tierSegments: 7, hasFloodlights: true, nightMode: false, scale: 1.04 }
        },
        night_or_state: {
            label: 'Piazza Night Illumination',
            values: { colorway: 'carrara_marble', accentColor: '#FF9E2C', leanAngleDeg: 5.5, tierSegments: 6, hasFloodlights: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Dramatic Sunset Lean',
            values: { colorway: 'sunset_terracotta', accentColor: '#FFD166', leanAngleDeg: 8.5, tierSegments: 5, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_city_asphalt_road', 'pisa_duomo_cathedral', 'italian_piazza_fountain', 'tuscan_cypress_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
        makeStrutBetween, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_marble', 'warm_travertine', 'sunset_terracotta'], 'carrara_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const leanAngleDeg = clamp(options.leanAngleDeg, 0.0, 9.0, 5.5);
    const tierSegments = clampInt(options.tierSegments, 5, 7, 6);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, leanAngleDeg, tierSegments, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_marble: {
            marble: '#EFECE4', band: '#D5CFC1', plaza: '#8D8980', turf: '#56A846',
            bronze: '#B88A44', iron: '#3A414A', flag: '#C93B4B', glow: '#FF9E2C'
        },
        warm_travertine: {
            marble: '#E5D5B8', band: '#C7B18E', plaza: '#7B7468', turf: '#4E9A42',
            bronze: '#A8793A', iron: '#3E3934', flag: '#B93842', glow: '#FFB84D'
        },
        sunset_terracotta: {
            marble: '#E8CBB4', band: '#C99678', plaza: '#7A6B62', turf: '#5D9944',
            bronze: '#C99648', iron: '#38343B', flag: '#D1453B', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const leanRad = THREE.MathUtils.degToRad(leanAngleDeg);
    const counterLeanRad = leanRad * 0.28;

    const L = strictLayout({
        S,
        tierSegments,
        hasFloodlights,
        leanRad,
        counterLeanRad,
        rPlaza: 6.2 * S,
        plazaH: 0.44 * S,
        rMarble: 5.35 * S,
        marblePlinthH: 0.82 * S,
        plinthTopY: 1.24 * S,
        rCatino: 4.15 * S,
        rBase: 3.45 * S,
        buriedDepth: 1.15 * S,
        groundH: 5.45 * S,
        tierH: 2.82 * S,
        belfryH: 4.55 * S,
        rBelfry: 2.48 * S,
        flagpoleH: 2.35 * S
    });

    const matMarble = makeMat('mat_pisa_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.84, metalness: 0.02, aoMode: 'warm'
    });
    const matBand = makeMat('mat_pisa_marble_band', 'stone_mineral', {
        color: pal.band, roughness: 0.88, metalness: 0.02, aoMode: 'warm'
    });
    const matPlaza = makeMat('mat_pisa_plaza', 'stone_mineral', {
        color: pal.plaza, roughness: 0.90, metalness: 0.02
    });
    const matTurf = makeMat('mat_pisa_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.91, metalness: 0.0, microKind: 'stone'
    });
    const matBronze = makeMat('mat_pisa_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_pisa_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matFlag = makeMat('mat_pisa_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_pisa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pisa_marble) matByName.mat_pisa_marble.color.set(p.marble);
        if (matByName.mat_pisa_marble_band) matByName.mat_pisa_marble_band.color.set(p.band);
        if (matByName.mat_pisa_plaza) matByName.mat_pisa_plaza.color.set(p.plaza);
        if (matByName.mat_pisa_turf) matByName.mat_pisa_turf.color.set(p.turf);
        if (matByName.mat_pisa_bronze) matByName.mat_pisa_bronze.color.set(p.bronze);
        if (matByName.mat_pisa_iron) matByName.mat_pisa_iron.color.set(p.iron);
        if (matByName.mat_pisa_flag) matByName.mat_pisa_flag.color.set(p.flag);
        if (matByName.mat_pisa_glow) {
            matByName.mat_pisa_glow.color.set(g);
            setDayEmissive(matByName.mat_pisa_glow, g, 0.18);
            setNightEmissive(matByName.mat_pisa_glow, g, 1.55);
        }
    });

    // ---- 1. Piazza dei Miracoli Stepped Plinth & Catino Basin ----
    const turfPlinthGeo = makeLatheProfile([
        [0, 0], [L.rPlaza + 0.18 * S, 0], [L.rPlaza, L.plazaH - 0.06 * S],
        [L.rPlaza - 0.12 * S, L.plazaH], [0, L.plazaH]
    ], 28);
    const turfPlinth = markNamedPart(makeMesh('pisa_piazza_turf_base', turfPlinthGeo, matTurf));
    animGroup.add(turfPlinth);
    turfPlinthGeo.dispose();

    const marblePlinthGeo = makeLatheProfile([
        [0, L.plazaH - 0.04 * S],
        [L.rMarble + 0.14 * S, L.plazaH - 0.04 * S],
        [L.rMarble + 0.10 * S, L.plazaH + 0.36 * S],
        [L.rMarble - 0.18 * S, L.plazaH + 0.42 * S],
        [L.rMarble - 0.22 * S, L.plinthTopY - 0.06 * S],
        [L.rMarble - 0.30 * S, L.plinthTopY],
        [0, L.plinthTopY]
    ], 28);
    const marblePlinth = markNamedPart(makeMesh('pisa_marble_terrace', marblePlinthGeo, matPlaza));
    animGroup.add(marblePlinth);
    marblePlinthGeo.dispose();

    // Excavated stone catino collar ringing the tilted tower base
    const catinoRimGeo = makeLatheProfile([
        [L.rCatino - 0.36 * S, L.plinthTopY - 0.05 * S],
        [L.rCatino + 0.14 * S, L.plinthTopY - 0.05 * S],
        [L.rCatino + 0.12 * S, L.plinthTopY + 0.24 * S],
        [L.rCatino - 0.34 * S, L.plinthTopY + 0.24 * S],
        [L.rCatino - 0.36 * S, L.plinthTopY - 0.05 * S]
    ], 28);
    const catinoRim = markNamedPart(makeMesh('pisa_catino_basin_rim', catinoRimGeo, matBand));
    animGroup.add(catinoRim);
    catinoRimGeo.dispose();

    // Front approach steps facing +Z
    const step1 = makeMesh('pisa_entry_step_lower', makeRoundedBox(3.4 * S, 0.38 * S, 1.15 * S, 0.06 * S, 1, 2.5), matMarble);
    step1.position.set(0, L.plazaH + 0.16 * S, L.rMarble + 0.22 * S);
    const step2 = makeMesh('pisa_entry_step_upper', makeRoundedBox(2.9 * S, 0.40 * S, 0.85 * S, 0.06 * S, 1, 2.5), matBand);
    step2.position.set(0, L.plazaH + 0.56 * S, L.rMarble - 0.12 * S);
    animGroup.add(step1, step2);

    // Asymmetric heritage plaque lectern on front-left of plaza (+X, +Z)
    const lecternBase = markNamedPart(makeMesh('pisa_heritage_lectern', makeRoundedBox(1.55 * S, 1.18 * S, 0.52 * S, 0.07 * S, 2, 2.5, 0.90), matPlaza));
    lecternBase.position.set(2.55 * S, L.plinthTopY + 0.55 * S, 3.85 * S);
    lecternBase.rotation.y = -0.34;
    animGroup.add(lecternBase);

    const matPlaque = makeCanvasDecal('mat_pisa_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#24272E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2EDE2';
        ctx2d.font = 'bold 42px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TORRE DI PISA', w * 0.5, 86, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('CAMPANILE · 1173', w * 0.5, 142, w - 64);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('pisa_heritage_plaque_decal', lecternBase, matPlaque, [1.28 * S, 0.48 * S], {
        face: '+z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.016 * S, parent: animGroup
    });

    // ---- 2. Tilted Tower Assembly (Leans along +X for dramatic 3/4 silhouette) ----
    const towerGroup = makeGroup('tower_lean_assembly');
    towerGroup.position.set(0, L.plinthTopY, 0);
    towerGroup.rotation.z = -L.leanRad;
    animGroup.add(towerGroup);

    // Ground Story Blind-Arcade Drum (buried deeply into plinth so lean never floats)
    const groundDrumGeo = makeLatheProfile([
        [0, -L.buriedDepth],
        [L.rBase + 0.10 * S, -L.buriedDepth],
        [L.rBase + 0.10 * S, 0.45 * S],
        [L.rBase, 0.65 * S],
        [L.rBase, L.groundH - 0.12 * S],
        [L.rBase + 0.16 * S, L.groundH - 0.08 * S],
        [L.rBase + 0.16 * S, L.groundH + 0.06 * S],
        [0, L.groundH + 0.06 * S]
    ], 24);
    const groundDrum = markNamedPart(makeMesh('pisa_ground_drum', groundDrumGeo, matMarble));
    towerGroup.add(groundDrum);
    groundDrumGeo.dispose();

    // Decorative marble horizontal bands on ground drum (stepped >= 0.02m proud)
    const gBandGeo = makeLatheProfile([
        [L.rBase - 0.02 * S, 0], [L.rBase + 0.04 * S, 0],
        [L.rBase + 0.04 * S, 0.24 * S], [L.rBase - 0.02 * S, 0.24 * S]
    ], 24);
    for (const [bi, by] of [[1, 1.35 * S], [2, 3.10 * S], [3, 4.65 * S]]) {
        const gBand = makeMesh(`pisa_ground_stripe_${bi}`, gBandGeo, matBand);
        gBand.position.set(0, by, 0);
        towerGroup.add(gBand);
    }
    gBandGeo.dispose();

    // 12 Blind-Arcade Engaged Pilasters + Arch Hoods around Ground Story
    const pilCount = 12;
    const pilGeo = makeRoundedBox(0.32 * S, L.groundH - 1.15 * S, 0.28 * S, 0.05 * S, 1, 2.4);
    const groundArchGeo = makeRoundedBox(1.52 * S, 0.34 * S, 0.26 * S, 0.06 * S, 1, 2.4);
    for (let i = 0; i < pilCount; i++) {
        const ang = (i / pilCount) * Math.PI * 2;
        const px = Math.sin(ang) * (L.rBase + 0.04 * S);
        const pz = Math.cos(ang) * (L.rBase + 0.04 * S);
        // Leave front +Z bay open for Romanesque portal
        if (Math.abs(Math.sin(ang)) > 0.18 || Math.cos(ang) < 0.7) {
            const pil = makeMesh(`pisa_ground_pilaster_${i + 1}`, pilGeo, matMarble);
            pil.position.set(px, 0.60 * S + (L.groundH - 1.15 * S) * 0.5, pz);
            pil.rotation.y = ang;
            towerGroup.add(pil);
        }
        const midAng = ((i + 0.5) / pilCount) * Math.PI * 2;
        const ax = Math.sin(midAng) * (L.rBase + 0.05 * S);
        const az = Math.cos(midAng) * (L.rBase + 0.05 * S);
        const gArch = makeMesh(`pisa_ground_arch_${i + 1}`, groundArchGeo, matBand);
        gArch.position.set(ax, L.groundH - 0.58 * S, az);
        gArch.rotation.y = midAng;
        towerGroup.add(gArch);
    }
    pilGeo.dispose();
    groundArchGeo.dispose();

    // Recessed Romanesque Entrance Portal on +Z (deep vestibule, zero blind door)
    const portalFrame = markNamedPart(makeMesh('pisa_entry_portal_frame', makeRecessedPanel(2.05 * S, 3.05 * S, 0.68 * S, 0.28 * S, 0.44 * S, 0.05 * S), matMarble));
    portalFrame.position.set(0, 1.56 * S, L.rBase + 0.06 * S);
    const portalDoor = markNamedPart(makeMesh('pisa_bronze_portal_door', makeRoundedBox(1.36 * S, 2.38 * S, 0.14 * S, 0.04 * S, 1, 2.4), matBronze));
    portalDoor.position.set(0, 1.48 * S, L.rBase - 0.04 * S);
    const portalTympanum = makeMesh('pisa_portal_tympanum', makeRoundedBox(2.28 * S, 0.42 * S, 0.76 * S, 0.08 * S, 1, 2.4, 0.86), matBand);
    portalTympanum.position.set(0, 3.22 * S, L.rBase + 0.08 * S);
    const portalLintelGlow = makeMesh('pisa_portal_lantern', makeRoundedBox(0.32 * S, 0.36 * S, 0.32 * S, 0.06 * S, 1, 2.4), matGlow, false);
    portalLintelGlow.position.set(0, 3.55 * S, L.rBase + 0.34 * S);
    towerGroup.add(portalFrame, portalDoor, portalTympanum, portalLintelGlow);

    // ---- 3. Open Romanesque Colonnade Gallery Tiers (5..7 Tiers) ----
    const totalGalleriesH = L.tierSegments * L.tierH;
    const coreRBot = L.rBase - 0.64 * S;
    const coreRTop = L.rBase - (L.tierSegments - 1) * 0.04 * S - 0.72 * S;
    const innerCoreGeo = makeLatheProfile([
        [0, L.groundH - 0.10 * S],
        [coreRBot, L.groundH - 0.10 * S],
        [coreRTop, L.groundH + totalGalleriesH + 0.12 * S],
        [0, L.groundH + totalGalleriesH + 0.12 * S]
    ], 22);
    const innerCore = markNamedPart(makeMesh('pisa_inner_cylinder_core', innerCoreGeo, matBand));
    towerGroup.add(innerCore);
    innerCoreGeo.dispose();

    // Shared sculpted column & arch hood geometries for all gallery tiers
    const colH = L.tierH - 0.56 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.14 * S],
        [0.115 * S, 0.22 * S], [0.10 * S, colH - 0.24 * S],
        [0.165 * S, colH - 0.08 * S], [0.165 * S, colH], [0, colH]
    ], 8);
    const archHoodGeo = makeRoundedBox(1.38 * S, 0.30 * S, 0.28 * S, 0.06 * S, 1, 2.4);
    const colCount = 12;

    for (let ti = 0; ti < L.tierSegments; ti++) {
        const y0 = L.groundH + ti * L.tierH;
        const rTier = L.rBase - ti * 0.04 * S;
        const rColRing = rTier - 0.10 * S;

        // Tier gallery floor & molded cornice overhang (stepped >= 0.025m from drum)
        const deckGeo = makeLatheProfile([
            [0, 0], [rTier + 0.06 * S, 0],
            [rTier + 0.18 * S, 0.14 * S], [rTier + 0.18 * S, 0.32 * S],
            [rTier + 0.04 * S, 0.36 * S], [0, 0.36 * S]
        ], 24);
        const deck = markNamedPart(makeMesh(`pisa_tier_${ti + 1}_deck`, deckGeo, matMarble));
        deck.position.set(0, y0, 0);
        towerGroup.add(deck);
        deckGeo.dispose();

        // Recessed warm architectural uplight cove ring inside colonnade (localized night accent)
        const glowRingGeo = makeLatheProfile([
            [rTier - 0.58 * S, 0.36 * S], [rTier - 0.50 * S, 0.36 * S],
            [rTier - 0.50 * S, 0.48 * S], [rTier - 0.58 * S, 0.48 * S]
        ], 18);
        const glowRing = makeMesh(`pisa_tier_${ti + 1}_uplight_cove`, glowRingGeo, matGlow, false);
        glowRing.position.set(0, y0, 0);
        towerGroup.add(glowRing);
        glowRingGeo.dispose();

        // 12 sculpted gallery columns + Romanesque arch lintel hoods
        for (let ci = 0; ci < colCount; ci++) {
            const ang = (ci / colCount) * Math.PI * 2;
            const col = makeMesh(`pisa_t${ti + 1}_col_${ci + 1}`, colGeo, matMarble);
            col.position.set(Math.sin(ang) * rColRing, y0 + 0.34 * S, Math.cos(ang) * rColRing);
            towerGroup.add(col);

            const midAng = ((ci + 0.5) / colCount) * Math.PI * 2;
            const arch = makeMesh(`pisa_t${ti + 1}_arch_${ci + 1}`, archHoodGeo, matBand);
            arch.position.set(Math.sin(midAng) * (rColRing + 0.02 * S), y0 + L.tierH - 0.14 * S, Math.cos(midAng) * (rColRing + 0.02 * S));
            arch.rotation.y = midAng;
            towerGroup.add(arch);
        }
    }
    colGeo.dispose();
    archHoodGeo.dispose();

    // Top gallery parapet cornice ring around the belfry terrace
    const topGalleryY = L.groundH + totalGalleriesH;
    const rTopDeck = L.rBase - (L.tierSegments - 1) * 0.04 * S;
    const topDeckGeo = makeLatheProfile([
        [0, 0], [rTopDeck + 0.16 * S, 0], [rTopDeck + 0.22 * S, 0.22 * S],
        [rTopDeck + 0.22 * S, 0.52 * S], [rTopDeck - 0.06 * S, 0.52 * S],
        [rTopDeck - 0.06 * S, 0.28 * S], [0, 0.28 * S]
    ], 24);
    const topDeck = markNamedPart(makeMesh('pisa_terrace_parapet', topDeckGeo, matMarble));
    topDeck.position.set(0, topGalleryY, 0);
    towerGroup.add(topDeck);
    topDeckGeo.dispose();

    // ---- 4. Belfry Chamber (Subtle Authentic Counter-Tilt + 4 Bronze Bells) ----
    const belfryGroup = makeGroup('pisa_belfry_assembly');
    belfryGroup.position.set(0, topGalleryY + 0.22 * S, 0);
    belfryGroup.rotation.z = L.counterLeanRad;
    towerGroup.add(belfryGroup);

    const belfryCoreGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rBelfry - 0.52 * S, -0.18 * S],
        [L.rBelfry - 0.52 * S, L.belfryH - 0.25 * S], [0, L.belfryH - 0.25 * S]
    ], 18);
    const belfryCore = markNamedPart(makeMesh('pisa_belfry_inner_core', belfryCoreGeo, matBand));
    belfryGroup.add(belfryCore);
    belfryCoreGeo.dispose();

    const belfryPlinthGeo = makeLatheProfile([
        [0, -0.16 * S], [L.rBelfry + 0.12 * S, -0.16 * S],
        [L.rBelfry + 0.12 * S, 0.55 * S], [L.rBelfry - 0.04 * S, 0.62 * S], [0, 0.62 * S]
    ], 20);
    belfryGroup.add(makeMesh('pisa_belfry_base_ring', belfryPlinthGeo, matMarble));
    belfryPlinthGeo.dispose();

    const belfryCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.belfryH - 0.58 * S], [L.rBelfry + 0.04 * S, L.belfryH - 0.58 * S],
        [L.rBelfry + 0.22 * S, L.belfryH - 0.36 * S], [L.rBelfry + 0.22 * S, L.belfryH + 0.12 * S],
        [L.rBelfry - 0.12 * S, L.belfryH + 0.12 * S], [L.rBelfry - 0.12 * S, L.belfryH - 0.22 * S],
        [0, L.belfryH - 0.22 * S]
    ], 20));
    const belfryCrown = markNamedPart(makeMesh('pisa_belfry_crown_cornice', belfryCrownGeo, matMarble));
    belfryGroup.add(belfryCrown);
    belfryCrownGeo.dispose();

    // 8 Belfry Piers + Arched Headers
    const bPierGeo = makeRoundedBox(0.56 * S, L.belfryH - 1.05 * S, 0.44 * S, 0.07 * S, 1, 2.4);
    const bArchGeo = makeRoundedBox(1.42 * S, 0.38 * S, 0.40 * S, 0.07 * S, 1, 2.4);
    for (let bi = 0; bi < 8; bi++) {
        const ang = (bi / 8) * Math.PI * 2;
        const pier = makeMesh(`pisa_belfry_pier_${bi + 1}`, bPierGeo, matMarble);
        pier.position.set(Math.sin(ang) * (L.rBelfry - 0.08 * S), 0.58 * S + (L.belfryH - 1.05 * S) * 0.5, Math.cos(ang) * (L.rBelfry - 0.08 * S));
        pier.rotation.y = ang;
        belfryGroup.add(pier);

        const midAng = ((bi + 0.5) / 8) * Math.PI * 2;
        const bArch = makeMesh(`pisa_belfry_arch_${bi + 1}`, bArchGeo, matBand);
        bArch.position.set(Math.sin(midAng) * (L.rBelfry - 0.06 * S), L.belfryH - 0.68 * S, Math.cos(midAng) * (L.rBelfry - 0.06 * S));
        bArch.rotation.y = midAng;
        belfryGroup.add(bArch);
    }
    bPierGeo.dispose();
    bArchGeo.dispose();

    // 4 Sculpted Bronze Bells hanging inside the cardinal belfry arches
    const bellGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.14 * S, 0.12 * S], [0.22 * S, 0.44 * S],
        [0.34 * S, 0.72 * S], [0.40 * S, 0.84 * S], [0.34 * S, 0.88 * S], [0, 0.80 * S]
    ], 10);
    bellGeo.rotateX(Math.PI);
    for (let k = 0; k < 4; k++) {
        const ang = ((k * 2 + 0.5) / 8) * Math.PI * 2;
        const bx = Math.sin(ang) * (L.rBelfry - 0.24 * S);
        const bz = Math.cos(ang) * (L.rBelfry - 0.24 * S);
        const bell = markNamedPart(makeMesh(`pisa_bronze_bell_${k + 1}`, bellGeo, matBronze));
        bell.position.set(bx, L.belfryH - 0.96 * S, bz);
        belfryGroup.add(bell);
        makeStrutBetween(
            `pisa_bell_yoke_${k + 1}`,
            [bx, L.belfryH - 0.88 * S, bz],
            [bx, L.belfryH - 0.52 * S, bz],
            0.05 * S, matIron, { embed: 0.04 * S, parent: belfryGroup }
        );
    }
    bellGeo.dispose();

    // Warm Belfry Interior Lantern Glow + Asymmetric Flagpole & Crimson Banner
    const belfryLantern = makeMesh('pisa_belfry_lantern_glow', new THREE.SphereGeometry(0.42 * S, 10, 8), matGlow, false);
    belfryLantern.position.set(0, L.belfryH * 0.52, 0);
    belfryGroup.add(belfryLantern);

    const poleX = -0.82 * S;
    const poleZ = 0.45 * S;
    makeStrutBetween(
        'pisa_summit_flagpole',
        [poleX, L.belfryH - 0.24 * S, poleZ],
        [poleX, L.belfryH + L.flagpoleH, poleZ],
        [0.06 * S, 0.035 * S], matBronze, { embed: 0.05 * S, parent: belfryGroup }
    );
    const flagGeo = makeSubdividedSheet(1.35 * S, 0.72 * S, 0.03 * S, {
        segX: 6, segY: 2, curveZ: 0.14 * S, pleatAmp: 0.05 * S, pleatCount: 2, centered: false
    });
    const flagMesh = markNamedPart(makeMesh('pisa_heraldic_banner', flagGeo, matFlag));
    flagMesh.position.set(poleX + 0.03 * S, L.belfryH + L.flagpoleH - 0.12 * S, poleZ);
    belfryGroup.add(flagMesh);
    flagGeo.dispose();

    const beacon = makeMesh('pisa_aviation_beacon', new THREE.SphereGeometry(0.24 * S, 10, 8), matGlow, false);
    beacon.position.set(poleX, L.belfryH + L.flagpoleH + 0.16 * S, poleZ);
    belfryGroup.add(beacon);

    // ---- 5. Conditional Plaza Floodlights & Heritage Bollards ----
    if (L.hasFloodlights) {
        const lampBodyGeo = makeRoundedBox(0.42 * S, 0.68 * S, 0.42 * S, 0.07 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        const floodAngles = [0.42, 1.38, 2.45, -2.45, -1.38, -0.42];
        for (let fi = 0; fi < floodAngles.length; fi++) {
            const ang = floodAngles[fi];
            const xr = Math.sin(ang) * 0.86;
            const zr = Math.cos(ang) * 0.86;
            const housing = makeMesh(`pisa_plaza_floodlight_${fi + 1}`, lampBodyGeo, matIron);
            placeOnPlinth(housing, marblePlinth, { xRatio: xr, zRatio: zr, margin: 0.26 * S, embed: 0.04 * S });
            housing.rotation.y = ang;
            animGroup.add(housing);
            const lens = makeMesh(`pisa_floodlight_lens_${fi + 1}`, lensGeo, matGlow, false);
            lens.position.set(housing.position.x, housing.position.y + 0.36 * S, housing.position.z);
            animGroup.add(lens);
        }
        lampBodyGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 6. Mandatory Sockets & Analytical OBB Colliders ----
    const totalTowerLocalH = topGalleryY + 0.22 * S + L.belfryH + L.flagpoleH + 0.40 * S;
    const roofX = Math.sin(L.leanRad) * (topGalleryY + 0.22 * S) + Math.sin(L.leanRad - L.counterLeanRad) * (L.belfryH + L.flagpoleH);
    const roofY = L.plinthTopY + Math.cos(L.leanRad) * (topGalleryY + 0.22 * S) + Math.cos(L.leanRad - L.counterLeanRad) * (L.belfryH + L.flagpoleH + 0.42 * S);

    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rMarble + 0.85 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [roofX, roofY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_pisa_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthTopY * 0.5, 0],
        halfExtents: [L.rPlaza * 0.92, L.plinthTopY * 0.5, L.rPlaza * 0.92],
        layer: 'architecture'
    });
    const shaftMidH = (totalTowerLocalH - 1.2 * S) * 0.5;
    addCollider({
        name: 'col_pisa_tower_obb', type: 'box', parentNode: animGroup,
        center: [Math.sin(L.leanRad) * shaftMidH, L.plinthTopY + Math.cos(L.leanRad) * shaftMidH, 0],
        rot: [0, 0, -L.leanRad],
        halfExtents: [L.rBase + 0.16 * S, shaftMidH, L.rBase + 0.16 * S],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}