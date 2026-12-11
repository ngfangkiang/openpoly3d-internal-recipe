// Asset: obelisk_flanked_solar_pyramid_sanctuary | Pack: ancient_egypt | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi stepped sandstone solar pyramid sanctuary with recessed pylon portal,
// flanking gilded obelisks & braziers, rear funerary niche, and asymmetric courtyard storytelling props.

export const meta = {
    id: 'obelisk_flanked_solar_pyramid_sanctuary',
    name: 'Obelisk-Flanked Solar Pyramid Sanctuary',
    pack: 'ancient_egypt',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['pyramid', 'obelisk', 'sanctuary', 'temple', 'ancient_egypt', 'desert', 'solar', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_sandstone', options: ['sun_sandstone', 'lapis_pharaoh', 'obsidian_eclipse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.6, step: 0.35 },
        pyramidTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFlankingObelisks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sun Sandstone Sanctuary',
            values: { colorway: 'sun_sandstone', accentColor: '', footprintWidth: 4.8, pyramidTiers: 4, hasFlankingObelisks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Desert Shrine',
            values: { colorway: 'sun_sandstone', accentColor: '', footprintWidth: 4.2, pyramidTiers: 3, hasFlankingObelisks: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Pharaoh Ziggurat',
            values: { colorway: 'lapis_pharaoh', accentColor: '', footprintWidth: 5.6, pyramidTiers: 5, hasFlankingObelisks: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Eclipse Solar Beacon',
            values: { colorway: 'obsidian_eclipse', accentColor: '#FF9E2C', footprintWidth: 4.8, pyramidTiers: 4, hasFlankingObelisks: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Lapis Stepped Citadel',
            values: { colorway: 'lapis_pharaoh', accentColor: '#00E5FF', footprintWidth: 5.15, pyramidTiers: 5, hasFlankingObelisks: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'egyptian_canopic_offering_altar',
        'desert_sandstone_sphinx_guardian',
        'nile_palm_oasis_diorama',
        'pharaoh_solar_brazier_pillar'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_sandstone', 'lapis_pharaoh', 'obsidian_eclipse'], 'sun_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.6, 4.8);
    const pyramidTiers = clampInt(options.pyramidTiers, 3, 5, 4);
    const hasFlankingObelisks = options.hasFlankingObelisks !== undefined ? Boolean(options.hasFlankingObelisks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, pyramidTiers, hasFlankingObelisks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sun_sandstone: {
            stone: '#DFC18C',
            darkStone: '#7A634A',
            lapis: '#255D8A',
            gold: '#D8A646',
            cloth: '#C9483B',
            terracotta: '#B86240',
            glow: '#FF9E2C'
        },
        lapis_pharaoh: {
            stone: '#E8D9B8',
            darkStone: '#4B5262',
            lapis: '#1F4E8C',
            gold: '#E2B24E',
            cloth: '#2E7D6B',
            terracotta: '#C4724E',
            glow: '#00E5FF'
        },
        obsidian_eclipse: {
            stone: '#484D5A',
            darkStone: '#262A34',
            lapis: '#8E2E4A',
            gold: '#D4A24C',
            cloth: '#9E3240',
            terracotta: '#7D4B3A',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_sandstone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pyramidTiers,
        plinthW: (footprintWidth + 2.4) * S,
        plinthH: 0.44 * S,
        plinthD: (footprintWidth + 2.7) * S,
        courtInset: 0.24 * S,
        courtH: 0.16 * S,
        pyrBaseW: footprintWidth * S,
        pyrZOffset: -0.32 * S,
        tierH: 1.08 * S,
        capH: 1.38 * S,
        pylonW: 0.86 * S,
        pylonH: 2.05 * S,
        pylonD: 0.72 * S,
        obeliskH: (3.6 + pyramidTiers * 0.35) * S,
        obeliskBaseW: 0.78 * S,
        obeliskPedH: 0.68 * S,
        wallTaper: roleProfile.wallTaper || 0.86
    });

    const matSandstone = makeMat('mat_pyr_sandstone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDarkStone = makeMat('mat_pyr_dark', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.90,
        metalness: 0.04,
        weathering: 'subtle'
    });
    const matLapis = makeMat('mat_pyr_lapis', 'secondary_trim', {
        color: pal.lapis,
        roughness: 0.42,
        metalness: 0.08
    });
    const matGold = makeMat('mat_pyr_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_pyr_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_pyr_wood', 'wood_natural', {
        color: '#7A5230',
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matTerracotta = makeMat('mat_pyr_terracotta', 'primary_surface', {
        color: pal.terracotta,
        roughness: 0.72,
        metalness: 0.02
    });
    const matFoliage = makeMat('mat_pyr_foliage', 'primary_surface', {
        color: '#4B8E44',
        roughness: 0.62,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_pyr_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_sandstone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pyr_sandstone) matByName.mat_pyr_sandstone.color.set(p.stone);
        if (matByName.mat_pyr_dark) matByName.mat_pyr_dark.color.set(p.darkStone);
        if (matByName.mat_pyr_lapis) matByName.mat_pyr_lapis.color.set(p.lapis);
        if (matByName.mat_pyr_gold) matByName.mat_pyr_gold.color.set(p.gold);
        if (matByName.mat_pyr_cloth) matByName.mat_pyr_cloth.color.set(p.cloth);
        if (matByName.mat_pyr_terracotta) matByName.mat_pyr_terracotta.color.set(p.terracotta);
        if (matByName.mat_pyr_glow) {
            matByName.mat_pyr_glow.color.set(g);
            setDayEmissive(matByName.mat_pyr_glow, g, 0.32);
            setNightEmissive(matByName.mat_pyr_glow, g, 1.65);
        }
    });

    // 1. Stepped Diorama Plinth, Inner Courtyard Terrace & Processional Steps
    const plinth = markNamedPart(makeMesh(
        'sanctuary_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45, 0.96),
        matDarkStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const courtW = L.plinthW - L.courtInset * 2;
    const courtD = L.plinthD - L.courtInset * 2;
    const courtY = L.plinthH + L.courtH - 0.02 * S;
    const courtSlab = markNamedPart(makeMesh(
        'sanctuary_court_terrace',
        makeRoundedBox(courtW, L.courtH, courtD, 0.06 * S, 2, 2.45),
        matSandstone
    ));
    courtSlab.position.set(0, L.plinthH + L.courtH * 0.5 - 0.02 * S, 0);
    animGroup.add(courtSlab);

    for (let si = 0; si < 3; si++) {
        const stepW = (2.25 - si * 0.24) * S;
        const stepH = (0.15 + si * 0.14) * S;
        const stepD = 0.36 * S;
        const stepGeo = makeRoundedBox(stepW, stepH, stepD, 0.03 * S, 1, 2.5);
        const step = makeMesh(`sanctuary_front_step_${si + 1}`, stepGeo, matSandstone);
        step.position.set(0, stepH * 0.5, L.plinthD * 0.5 + (2 - si) * 0.28 * S - 0.12 * S);
        animGroup.add(step);
        stepGeo.dispose();
    }

    // Perimeter low parapet walls (left, right, rear) + corner capstones
    const paraH = 0.34 * S;
    const paraThick = 0.24 * S;
    const sideParaGeo = makeRoundedBox(paraThick, paraH, courtD * 0.62, 0.04 * S, 1, 2.45);
    for (const sx of [-1, 1]) {
        const sidePara = makeMesh(`sanctuary_parapet_${sx > 0 ? 'l' : 'r'}`, sideParaGeo, matDarkStone);
        sidePara.position.set(sx * (courtW * 0.5 - paraThick * 0.5 - 0.04 * S), courtY + paraH * 0.5 - 0.02 * S, -courtD * 0.14);
        animGroup.add(sidePara);
    }
    sideParaGeo.dispose();

    const rearPara = makeMesh(
        'sanctuary_parapet_rear',
        makeRoundedBox(courtW - paraThick * 2 - 0.08 * S, paraH, paraThick, 0.04 * S, 1, 2.45),
        matDarkStone
    );
    rearPara.position.set(0, courtY + paraH * 0.5 - 0.02 * S, -(courtD * 0.5 - paraThick * 0.5 - 0.04 * S));
    animGroup.add(rearPara);

    const capStoneGeo = makeRoundedBox(0.36 * S, 0.44 * S, 0.36 * S, 0.05 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cz = sz > 0 ? courtD * 0.16 : -(courtD * 0.5 - 0.18 * S);
            const cStone = makeMesh(`sanctuary_parapet_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capStoneGeo, matGold);
            cStone.position.set(sx * (courtW * 0.5 - 0.18 * S), courtY + 0.20 * S, cz);
            animGroup.add(cStone);
        }
    }
    capStoneGeo.dispose();

    // 2. Stepped Solar Pyramid Core & Alternating Lapis/Gold Frieze Bands
    let curY = courtY - 0.03 * S;
    let topTierW = L.pyrBaseW;
    for (let ti = 0; ti < L.pyramidTiers; ti++) {
        const frac = ti / L.pyramidTiers;
        const tierW = L.pyrBaseW * (1 - frac * 0.68);
        const tH = L.tierH * (1 - frac * 0.14);
        const tierGeo = bakeConvexEdgeHighlight(makeRoundedBox(tierW, tH, tierW, 0.08 * S, 2, 2.45, 0.86));
        const tierMesh = markNamedPart(makeMesh(`pyramid_tier_${ti + 1}`, tierGeo, matSandstone));
        tierMesh.position.set(0, curY + tH * 0.5, L.pyrZOffset);
        animGroup.add(tierMesh);
        tierGeo.dispose();

        if (ti > 0) {
            const trimW = tierW * 0.90 + 0.08 * S;
            const trimGeo = makeRoundedBox(trimW, 0.14 * S, trimW, 0.03 * S, 1, 2.5);
            const trimMat = ti % 2 === 1 ? matLapis : matGold;
            const trim = makeMesh(`pyramid_frieze_${ti + 1}`, trimGeo, trimMat);
            trim.position.set(0, curY + tH - 0.12 * S, L.pyrZOffset);
            animGroup.add(trim);
            trimGeo.dispose();
        }
        curY += tH - 0.04 * S;
        topTierW = tierW * 0.86;
    }

    // Corner buttress quoins on tier 1 for crisp silhouette breakup
    const quoinGeo = makeRoundedBox(0.46 * S, L.tierH * 0.88, 0.46 * S, 0.06 * S, 1, 2.45, 0.84);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const quoin = makeMesh(`pyramid_base_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matDarkStone);
            quoin.position.set(
                sx * (L.pyrBaseW * 0.46),
                courtY + L.tierH * 0.42,
                L.pyrZOffset + sz * (L.pyrBaseW * 0.46)
            );
            animGroup.add(quoin);
        }
    }
    quoinGeo.dispose();

    // Gilded Solar Pyramidion Apex + Twin Solar Horns + Glowing Solar Orb
    const apexBaseY = curY;
    const capRadius = topTierW * 0.64;
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(capRadius, L.capH, 4)));
    capGeo.rotateY(Math.PI * 0.25);
    const pyramidion = markNamedPart(makeMesh('pyramid_solar_pyramidion', capGeo, matGold));
    pyramidion.position.set(0, apexBaseY + L.capH * 0.5 - 0.04 * S, L.pyrZOffset);
    animGroup.add(pyramidion);
    capGeo.dispose();

    const crownCollar = makeMesh(
        'pyramid_apex_collar',
        makeRoundedBox(topTierW * 0.96, 0.16 * S, topTierW * 0.96, 0.04 * S, 1, 2.5),
        matLapis
    );
    crownCollar.position.set(0, apexBaseY + 0.04 * S, L.pyrZOffset);
    animGroup.add(crownCollar);

    const orbCenterY = apexBaseY + L.capH + 0.36 * S;
    const rOrb = 0.34 * S;
    const hornGeoL = makeTaperedTube([
        [0.06 * S, apexBaseY + L.capH - 0.16 * S, L.pyrZOffset],
        [0.44 * S, orbCenterY - 0.14 * S, L.pyrZOffset],
        [0.52 * S, orbCenterY + 0.24 * S, L.pyrZOffset],
        [0.34 * S, orbCenterY + 0.56 * S, L.pyrZOffset]
    ], [0.08 * S, 0.07 * S, 0.055 * S, 0.03 * S], 12, 8);
    const hornL = makeMesh('solar_crown_horn_l', hornGeoL, matGold);
    animGroup.add(hornL);
    hornGeoL.dispose();

    const hornGeoR = makeTaperedTube([
        [-0.06 * S, apexBaseY + L.capH - 0.16 * S, L.pyrZOffset],
        [-0.44 * S, orbCenterY - 0.14 * S, L.pyrZOffset],
        [-0.52 * S, orbCenterY + 0.24 * S, L.pyrZOffset],
        [-0.34 * S, orbCenterY + 0.56 * S, L.pyrZOffset]
    ], [0.08 * S, 0.07 * S, 0.055 * S, 0.03 * S], 12, 8);
    const hornR = makeMesh('solar_crown_horn_r', hornGeoR, matGold);
    animGroup.add(hornR);
    hornGeoR.dispose();

    const solarOrb = markNamedPart(makeMesh('solar_crown_orb', new THREE.SphereGeometry(rOrb, 14, 12), matGlow, false));
    solarOrb.position.set(0, orbCenterY, L.pyrZOffset);
    animGroup.add(solarOrb);

    const orbRing = makeMesh('solar_crown_ring', new THREE.TorusGeometry(rOrb + 0.07 * S, 0.045 * S, 8, 20), matGold);
    orbRing.position.set(0, orbCenterY, L.pyrZOffset);
    orbRing.rotation.x = Math.PI * 0.42;
    animGroup.add(orbRing);

    // 3. Front Recessed Pylon Sanctuary Portal (+Z) & 512px Hieroglyphic Lintel
    const portalZ = L.pyrZOffset + L.pyrBaseW * 0.5 + 0.16 * S;
    const portalRecess = markNamedPart(makeMesh(
        'sanctuary_front_portal',
        makeRecessedPanel(1.56 * S, 1.88 * S, 0.56 * S, 0.22 * S, 0.36 * S, 0.04 * S),
        matDarkStone
    ));
    portalRecess.position.set(0, courtY + 0.92 * S, portalZ);
    animGroup.add(portalRecess);

    const ankhVert = makeMesh('portal_ankh_stem', makeRoundedBox(0.14 * S, 0.72 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
    ankhVert.position.set(0, courtY + 0.76 * S, portalZ - 0.04 * S);
    const ankhBar = makeMesh('portal_ankh_crossbar', makeRoundedBox(0.46 * S, 0.13 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
    ankhBar.position.set(0, courtY + 0.94 * S, portalZ - 0.04 * S);
    const ankhLoop = makeMesh('portal_ankh_loop', new THREE.TorusGeometry(0.16 * S, 0.048 * S, 8, 16), matGlow, false);
    ankhLoop.position.set(0, courtY + 1.18 * S, portalZ - 0.04 * S);
    animGroup.add(ankhVert, ankhBar, ankhLoop);

    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.07 * S, 2, 2.45, 0.84));
    const pylonCapGeo = makeRoundedBox(L.pylonW * 0.92, 0.16 * S, L.pylonD * 0.92, 0.03 * S, 1, 2.5, 1.12);
    for (const sx of [-1, 1]) {
        const pylon = markNamedPart(makeMesh(`sanctuary_pylon_${sx > 0 ? 'l' : 'r'}`, pylonGeo, matSandstone));
        pylon.position.set(sx * (1.12 * S), courtY + L.pylonH * 0.5 - 0.02 * S, portalZ + 0.08 * S);
        const pCap = makeMesh(`sanctuary_pylon_cap_${sx > 0 ? 'l' : 'r'}`, pylonCapGeo, matLapis);
        pCap.position.set(sx * (1.12 * S), courtY + L.pylonH + 0.04 * S, portalZ + 0.08 * S);
        animGroup.add(pylon, pCap);
    }
    pylonGeo.dispose();
    pylonCapGeo.dispose();

    const lintel = markNamedPart(makeMesh(
        'sanctuary_portal_lintel',
        makeRoundedBox(2.96 * S, 0.44 * S, 0.68 * S, 0.05 * S, 2, 2.5, 1.10),
        matSandstone
    ));
    lintel.position.set(0, courtY + L.pylonH - 0.02 * S, portalZ + 0.12 * S);
    animGroup.add(lintel);

    const matHieroglyph = makeCanvasDecal('mat_pyr_hieroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.darkStone,
            primaryColor: pal.gold,
            accentColor: glowHex
        });
    }, {
        width: 512,
        height: 256,
        roughness: 0.42,
        metalness: 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('sanctuary_lintel_glyph', lintel, matHieroglyph, [2.1 * S, 0.34 * S], {
        face: '+z',
        surfaceOffset: 0.014 * S,
        parent: animGroup
    });

    // 4. Back-3/4 Polish: Rear Funerary False-Door Niche & Sunburst Relief (-Z)
    const rearZ = L.pyrZOffset - L.pyrBaseW * 0.5 - 0.10 * S;
    const rearNiche = markNamedPart(makeMesh(
        'sanctuary_rear_false_door',
        makeRecessedPanel(1.38 * S, 1.46 * S, 0.36 * S, 0.18 * S, 0.22 * S, 0.03 * S, { upAxis: '-z' }),
        matDarkStone
    ));
    rearNiche.position.set(0, courtY + 0.72 * S, rearZ);
    animGroup.add(rearNiche);

    const matSunburst = makeCanvasDecal('mat_pyr_sunburst', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.lapis,
            primaryColor: pal.gold,
            accentColor: glowHex
        });
    }, {
        width: 512,
        height: 512,
        roughness: 0.38,
        metalness: 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.75
    });
    mountSurfaceDecal('sanctuary_rear_sunburst_decal', rearNiche, matSunburst, [0.84 * S, 0.84 * S], {
        face: '-z',
        insideRecess: true,
        recessDepth: 0.20 * S,
        surfaceOffset: 0.014 * S,
        parent: animGroup
    });

    const rearShelf = makeMesh('sanctuary_rear_offering_shelf', makeRoundedBox(1.52 * S, 0.16 * S, 0.42 * S, 0.03 * S, 1, 2.5), matSandstone);
    rearShelf.position.set(0, courtY + 0.08 * S, rearZ - 0.24 * S);
    animGroup.add(rearShelf);

    // 5. Forecourt Solar Offering Altar
    const altarZ = portalZ + 1.12 * S;
    const altarBase = markNamedPart(makeMesh('forecourt_solar_altar', makeRoundedBox(1.04 * S, 0.62 * S, 0.72 * S, 0.05 * S, 2, 2.45, 0.90), matSandstone));
    altarBase.position.set(0, courtY + 0.30 * S, altarZ);
    const altarTop = makeMesh('forecourt_altar_slab', makeRoundedBox(1.16 * S, 0.12 * S, 0.82 * S, 0.03 * S, 1, 2.5), matGold);
    altarTop.position.set(0, courtY + 0.64 * S, altarZ);
    const altarCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.18 * S, 0)));
    const altarCrystal = makeMesh('forecourt_altar_crystal', altarCrystalGeo, matGlow, false);
    altarCrystal.position.set(0, courtY + 0.86 * S, altarZ);
    animGroup.add(altarBase, altarTop, altarCrystal);
    altarCrystalGeo.dispose();

    // 6. Flanking Twin Solar Obelisks & Plinth-Clamped Braziers (Structure Toggle)
    if (hasFlankingObelisks) {
        const obXRatio = 0.74;
        const obZRatio = 0.66;
        const pedGeo = makeRoundedBox(L.obeliskBaseW * 1.18, L.obeliskPedH, L.obeliskBaseW * 1.18, 0.06 * S, 2, 2.45, 0.92);
        const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.obeliskBaseW * 0.76, L.obeliskH, L.obeliskBaseW * 0.76, 0.06 * S, 2, 2.5, 0.58));
        const obCollarGeo = makeRoundedBox(L.obeliskBaseW * 0.64, 0.16 * S, L.obeliskBaseW * 0.64, 0.03 * S, 1, 2.5);
        const obTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.obeliskBaseW * 0.32, 0.68 * S, 4)));
        obTipGeo.rotateY(Math.PI * 0.25);
        const obFinialGeo = new THREE.SphereGeometry(0.10 * S, 8, 6);

        const rBowl = 0.24 * S;
        const brazierStandGeo = makeRoundedBox(0.36 * S, 0.54 * S, 0.36 * S, 0.04 * S, 1, 2.45, 0.86);
        const brazierBowlGeo = makeLatheProfile([
            [0, 0],
            [rBowl * 0.45, 0],
            [rBowl * 0.95, 0.12 * S],
            [rBowl, 0.22 * S],
            [rBowl * 0.78, 0.22 * S],
            [rBowl * 0.55, 0.10 * S],
            [0, 0.08 * S]
        ], 12);
        const emberGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0 });

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ped = markNamedPart(makeMesh(`obelisk_pedestal_${tag}`, pedGeo, matDarkStone));
            placeOnPlinth(ped, courtSlab, { xRatio: sx * obXRatio, zRatio: obZRatio, margin: 0.18 * S, embed: 0.03 * S });
            animGroup.add(ped);

            const px = ped.position.x;
            const pz = ped.position.z;
            const pedTopY = ped.position.y + L.obeliskPedH * 0.5 - 0.03 * S;

            const shaft = markNamedPart(makeMesh(`solar_obelisk_shaft_${tag}`, shaftGeo, matSandstone));
            shaft.position.set(px, pedTopY + L.obeliskH * 0.5, pz);
            animGroup.add(shaft);

            const collar = makeMesh(`obelisk_collar_${tag}`, obCollarGeo, matLapis);
            collar.position.set(px, pedTopY + L.obeliskH * 0.62, pz);
            animGroup.add(collar);

            const tip = markNamedPart(makeMesh(`obelisk_pyramidion_${tag}`, obTipGeo, matGold));
            tip.position.set(px, pedTopY + L.obeliskH + 0.30 * S, pz);
            animGroup.add(tip);

            const finial = makeMesh(`obelisk_finial_${tag}`, obFinialGeo, matGlow, false);
            finial.position.set(px, pedTopY + L.obeliskH + 0.68 * S, pz);
            animGroup.add(finial);

            mountSurfaceDecal(`obelisk_cartouche_${tag}`, shaft, matHieroglyph, [0.34 * S, 1.35 * S], {
                face: '+z',
                offsetUV: [0, 0.10 * S],
                surfaceOffset: 0.015 * S,
                parent: animGroup
            });

            // Flanking solar brazier strictly inside plinth margin
            const bStand = makeMesh(`solar_brazier_stand_${tag}`, brazierStandGeo, matDarkStone);
            placeOnPlinth(bStand, courtSlab, { xRatio: sx * 0.44, zRatio: 0.80, margin: 0.16 * S, embed: 0.03 * S });
            animGroup.add(bStand);

            const bBowl = makeMesh(`solar_brazier_bowl_${tag}`, brazierBowlGeo, matGold);
            bBowl.position.set(bStand.position.x, bStand.position.y + 0.24 * S, bStand.position.z);
            animGroup.add(bBowl);

            const ember = makeMesh(`solar_brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(bStand.position.x, bStand.position.y + 0.44 * S, bStand.position.z);
            animGroup.add(ember);
        }

        pedGeo.dispose();
        shaftGeo.dispose();
        obCollarGeo.dispose();
        obTipGeo.dispose();
        obFinialGeo.dispose();
        brazierStandGeo.dispose();
        brazierBowlGeo.dispose();
        emberGeo.dispose();
    }

    // 7. Hero Asymmetry — Left Courtyard (+X): Desert Cloth Shade Awning & Terracotta Amphorae
    const awnX = courtW * 0.5 - 0.88 * S;
    const awnZ = L.pyrZOffset - 0.10 * S;
    const awnTopY = courtY + 1.42 * S;
    const awning = markNamedPart(makeMesh('courtyard_shade_awning', makeRoundedBox(0.96 * S, 0.09 * S, 1.38 * S, 0.03 * S, 2, 2.4), matCloth));
    awning.position.set(awnX, awnTopY, awnZ);
    awning.rotation.z = -0.22;
    animGroup.add(awning);

    for (const [pi, dz] of [[-0.52 * S], [0.52 * S]].map((v, i) => [i + 1, v[0]])) {
        makeStrutBetween(
            `awning_pole_${pi}`,
            [awnX + 0.34 * S, courtY - 0.02 * S, awnZ + dz],
            [awnX + 0.34 * S, awnTopY - 0.06 * S, awnZ + dz],
            0.042 * S,
            matWood,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    const rJar = 0.16 * S;
    const jarGeo = makeLatheProfile([
        [0, 0],
        [rJar * 0.62, 0],
        [rJar, 0.20 * S],
        [rJar * 0.86, 0.38 * S],
        [rJar * 0.42, 0.46 * S],
        [rJar * 0.56, 0.54 * S],
        [0, 0.54 * S]
    ], 12);
    for (const [ji, jx, jz, jScale] of [
        [1, awnX - 0.12 * S, awnZ - 0.24 * S, 1.0],
        [2, awnX + 0.14 * S, awnZ + 0.08 * S, 0.86],
        [3, awnX - 0.08 * S, awnZ + 0.32 * S, 0.78]
    ]) {
        const jar = makeMesh(`courtyard_amphora_${ji}`, jarGeo, matTerracotta);
        jar.scale.setScalar(jScale);
        jar.position.set(jx, courtY - 0.015 * S, jz);
        jar.rotation.set((rand() - 0.5) * 0.07, rand() * Math.PI * 2, (rand() - 0.5) * 0.07);
        animGroup.add(jar);
    }
    jarGeo.dispose();

    // 8. Hero Asymmetry — Right Courtyard (-X): Stone Planter, Vinyl Oasis Palm & Boundary Stele
    const planX = -(courtW * 0.5 - 0.84 * S);
    const planZ = L.pyrZOffset - 0.22 * S;
    const planter = makeMesh('courtyard_oasis_planter', makeRoundedBox(0.92 * S, 0.34 * S, 0.92 * S, 0.05 * S, 1, 2.45), matDarkStone);
    planter.position.set(planX, courtY + 0.15 * S, planZ);
    animGroup.add(planter);

    const palmTrunkGeo = makeTaperedTube([
        [planX, courtY + 0.26 * S, planZ],
        [planX - 0.10 * S, courtY + 1.02 * S, planZ + 0.06 * S],
        [planX - 0.24 * S, courtY + 1.72 * S, planZ + 0.14 * S]
    ], [0.15 * S, 0.11 * S, 0.075 * S], 10, 8);
    const palmTrunk = markNamedPart(makeMesh('courtyard_palm_trunk', palmTrunkGeo, matWood));
    animGroup.add(palmTrunk);
    palmTrunkGeo.dispose();

    const frondGeo = makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.55, scaleY: 0.42, scaleZ: 0.72 });
    const crownX = planX - 0.24 * S;
    const crownY = courtY + 1.74 * S;
    const crownZ = planZ + 0.14 * S;
    for (let fi = 0; fi < 4; fi++) {
        const ang = fi * (Math.PI * 0.5) + 0.35;
        const frond = makeMesh(`courtyard_palm_frond_${fi + 1}`, frondGeo, matFoliage);
        frond.position.set(crownX + Math.cos(ang) * 0.30 * S, crownY - 0.04 * S, crownZ + Math.sin(ang) * 0.30 * S);
        frond.rotation.set(0.18, -ang, -0.22);
        animGroup.add(frond);
    }
    frondGeo.dispose();

    const stele = markNamedPart(makeMesh('courtyard_boundary_stele', makeRoundedBox(0.56 * S, 1.04 * S, 0.22 * S, 0.08 * S, 2, 2.4, 0.88), matSandstone));
    stele.position.set(planX + 0.06 * S, courtY + 0.48 * S, planZ + 0.92 * S);
    stele.rotation.y = 0.28;
    stele.rotation.z = -0.04;
    animGroup.add(stele);

    mountSurfaceDecal('courtyard_stele_emblem', stele, matSunburst, [0.36 * S, 0.36 * S], {
        face: '+z',
        offsetUV: [0, 0.14 * S],
        surfaceOffset: 0.014 * S,
        parent: animGroup
    });

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, courtY, portalZ + 0.46 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, orbCenterY + rOrb + 0.24 * S, L.pyrZOffset], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, courtY + 0.72 * S, altarZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_sanctuary_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_sanctuary_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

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