// Asset: alien_ancient_ruin | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sanctuary archway ruin on a stepped exoplanet plinth with pulsing energy core, porous boulders & optional crystal cluster.

export const meta = {
    id: 'alien_ancient_ruin',
    name: 'Alien Ancient Ruin Sanctuary',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ruin_sanctuary', 'ancient_portal', 'bioluminescent_crystals', 'night_beacon'],
    sceneTags: ['alien', 'ancient', 'ruin', 'exoplanet', 'monolith', 'portal', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'violet_nebula', 'amber_monolith'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasCrystalCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Cyan Sanctuary', values: { colorway: 'obsidian_cyan', accentColor: '', archHeight: 1.0, hasCrystalCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Outpost Arch', values: { colorway: 'obsidian_cyan', accentColor: '', archHeight: 0.85, hasCrystalCluster: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Nebula Temple', values: { colorway: 'violet_nebula', accentColor: '', archHeight: 1.15, hasCrystalCluster: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Night Ruin', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', archHeight: 1.05, hasCrystalCluster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deserted Amber Monolith', values: { colorway: 'amber_monolith', accentColor: '#FF9E2C', archHeight: 1.1, hasCrystalCluster: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['alien_spore_tree', 'alien_crystal_obelisk', 'alien_hover_beacon', 'alien_mossy_boulder_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, registerMaterialEffect,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'violet_nebula', 'amber_monolith'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.85, 1.15, 1.0);
    const hasCrystalCluster = options.hasCrystalCluster !== undefined ? Boolean(options.hasCrystalCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archHeight, hasCrystalCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: { stone: '#3A4252', trim: '#5B677B', bronze: '#9E875C', moss: '#3B7D6E', glow: '#00E5FF' },
        violet_nebula: { stone: '#403856', trim: '#6B5E87', bronze: '#AE9D76', moss: '#2E7E78', glow: '#E040FB' },
        amber_monolith: { stone: '#5B4C41', trim: '#8B745D', bronze: '#C4924A', moss: '#5B7C47', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        archHeight,
        hasCrystalCluster: hasCrystalCluster ? 1 : 0,
        plinthW: 5.6 * S,
        plinthH: 0.38 * S,
        plinthD: 4.9 * S,
        diasW: 4.5 * S,
        diasH: 0.34 * S,
        diasD: 3.8 * S,
        pillarSpanX: 1.52 * S,
        pillarW: 0.86 * S,
        pillarD: 0.92 * S,
        pillarH: 3.45 * S * archHeight,
        archPeakY: 4.75 * S * archHeight,
        altarH: 0.86 * S,
        rAltar: 0.56 * S,
        rCore: 0.28 * S
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: roleProfile.roughnessLadder.primary || 0.88,
        metalness: 0.03,
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        weathering: 'subtle'
    });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matMoss = makeMat('mat_ruin_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.02,
        aoBottom: 0.52
    });
    const matGlow = makeMat('mat_ruin_energy', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.7, 1.45] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_energy) {
            matByName.mat_ruin_energy.color.set(g);
            setDayEmissive(matByName.mat_ruin_energy, g, 0.42);
            setNightEmissive(matByName.mat_ruin_energy, g, 1.55);
        }
    });

    // 1. Stepped Alien Plinth, Dais & Front Steps (Strict non-coplanar insets >= 12mm)
    const plinth = markNamedPart(makeMesh(
        'ruin_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.4, 0.96)),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const diasBaseY = L.plinthH - 0.02 * S;
    const dias = markNamedPart(makeMesh(
        'ruin_sanctuary_dias',
        bakeConvexEdgeHighlight(makeRoundedBox(L.diasW, L.diasH, L.diasD, 0.10 * S, 2, 2.45, 0.94)),
        matTrim
    ));
    dias.position.set(0, diasBaseY + L.diasH * 0.5, -0.10 * S);
    animGroup.add(dias);
    const diasTopY = diasBaseY + L.diasH;

    const step1 = makeMesh('ruin_entry_step_low', makeRoundedBox(2.24 * S, 0.18 * S, 0.62 * S, 0.04 * S, 2, 2.5), matTrim);
    step1.position.set(0, L.plinthH + 0.07 * S, L.diasD * 0.5 + 0.18 * S);
    const step2 = makeMesh('ruin_entry_step_high', makeRoundedBox(1.88 * S, 0.18 * S, 0.44 * S, 0.04 * S, 2, 2.5), matStone);
    step2.position.set(0, L.plinthH + 0.23 * S, L.diasD * 0.5 - 0.02 * S);
    animGroup.add(step1, step2);

    // Top-down bronze ritual ring & floor conduits (proud of daisTopY by >= 0.018*S)
    const ringGeo = new THREE.TorusGeometry(1.18 * S, 0.045 * S, 8, 24);
    ringGeo.rotateX(Math.PI * 0.5);
    const floorRing = markNamedPart(makeMesh('ruin_floor_ritual_ring', ringGeo, matBronze));
    floorRing.position.set(0, diasTopY + 0.022 * S, -0.05 * S);
    animGroup.add(floorRing);
    ringGeo.dispose();

    const conduitGeo = makeRoundedBox(0.14 * S, 0.04 * S, 1.12 * S, 0.015 * S, 1, 2.5);
    for (const [ci, cx, cz, ry] of [
        [1, 0, 0.85 * S, 0],
        [2, 0, -0.95 * S, 0],
        [3, 0.88 * S, -0.05 * S, Math.PI * 0.5],
        [4, -0.88 * S, -0.05 * S, Math.PI * 0.5]
    ]) {
        const cond = makeMesh(`ruin_floor_conduit_${ci}`, conduitGeo, matBronze);
        cond.position.set(cx, diasTopY + 0.018 * S, cz);
        cond.rotation.y = ry;
        animGroup.add(cond);
    }
    conduitGeo.dispose();

    // 2. Monumental Twin Alien Monolith Pillars & Asymmetric Crown
    const pillarBaseY = diasTopY - 0.03 * S;
    const pillarGeoL = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH * 0.94, L.pillarD, 0.09 * S, 2, 2.45, 0.84));
    const pillarL = markNamedPart(makeMesh('ruin_monolith_pillar_l', pillarGeoL, matStone));
    pillarL.position.set(L.pillarSpanX, pillarBaseY + L.pillarH * 0.47, -0.05 * S);
    pillarL.rotation.z = 0.055;
    animGroup.add(pillarL);
    pillarGeoL.dispose();

    const pillarGeoR = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.09 * S, 2, 2.45, 0.84));
    const pillarR = markNamedPart(makeMesh('ruin_monolith_pillar_r', pillarGeoR, matStone));
    pillarR.position.set(-L.pillarSpanX, pillarBaseY + L.pillarH * 0.50, -0.05 * S);
    pillarR.rotation.z = -0.055;
    animGroup.add(pillarR);
    pillarGeoR.dispose();

    // Stepped outer buttresses, bronze collar bands & glowing vertical rune strips
    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.pillarH * 0.54, 0.72 * S, 0.07 * S, 2, 2.5, 0.72));
    const collarGeo = makeRoundedBox(L.pillarW + 0.16 * S, 0.22 * S, L.pillarD + 0.16 * S, 0.04 * S, 2, 2.5);
    const glyphStripGeo = makeRoundedBox(0.11 * S, L.pillarH * 0.52, 0.08 * S, 0.02 * S, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const butt = makeMesh(`ruin_buttress_${tag}`, buttGeo, matTrim);
        butt.position.set(sgn * (L.pillarSpanX + 0.48 * S), pillarBaseY + L.pillarH * 0.27, -0.05 * S);
        animGroup.add(butt);

        const collarLow = makeMesh(`ruin_collar_low_${tag}`, collarGeo, matBronze);
        collarLow.position.set(sgn * (L.pillarSpanX - 0.02 * S), pillarBaseY + L.pillarH * 0.22, -0.05 * S);
        collarLow.rotation.z = sgn * 0.055;

        const collarHigh = makeMesh(`ruin_collar_high_${tag}`, collarGeo, matBronze);
        collarHigh.scale.set(0.90, 0.85, 0.90);
        collarHigh.position.set(sgn * (L.pillarSpanX - 0.10 * S), pillarBaseY + L.pillarH * 0.74, -0.05 * S);
        collarHigh.rotation.z = sgn * 0.055;
        animGroup.add(collarLow, collarHigh);

        const stripF = makeMesh(`ruin_glyph_strip_f_${tag}`, glyphStripGeo, matGlow, false);
        stripF.position.set(sgn * (L.pillarSpanX - 0.06 * S), pillarBaseY + L.pillarH * 0.48, -0.05 * S + L.pillarD * 0.46);
        stripF.rotation.z = sgn * 0.055;

        const stripB = makeMesh(`ruin_glyph_strip_b_${tag}`, glyphStripGeo, matGlow, false);
        stripB.position.set(sgn * (L.pillarSpanX - 0.06 * S), pillarBaseY + L.pillarH * 0.48, -0.05 * S - L.pillarD * 0.46);
        stripB.rotation.z = sgn * 0.055;
        animGroup.add(stripF, stripB);
    }
    buttGeo.dispose();
    collarGeo.dispose();
    glyphStripGeo.dispose();

    // 3. Curved Alien Capstone Arch & Bronze Portal Arcs
    const archTopY = pillarBaseY + L.archPeakY - 0.55 * S;
    const archPts = [
        [-L.pillarSpanX + 0.05 * S, pillarBaseY + L.pillarH * 0.82, -0.05 * S],
        [-L.pillarSpanX * 0.82, archTopY - 0.28 * S, -0.05 * S],
        [-L.pillarSpanX * 0.38, archTopY + 0.20 * S, -0.05 * S],
        [0, archTopY + 0.34 * S, -0.05 * S],
        [L.pillarSpanX * 0.38, archTopY + 0.16 * S, -0.05 * S],
        [L.pillarSpanX * 0.82, archTopY - 0.34 * S, -0.05 * S],
        [L.pillarSpanX - 0.05 * S, pillarBaseY + L.pillarH * 0.78, -0.05 * S]
    ];
    const archRadii = [0.38 * S, 0.40 * S, 0.44 * S, 0.48 * S, 0.43 * S, 0.39 * S, 0.36 * S];
    const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, archRadii, 20, 8, {
        profile: 'rect', aspect: 1.08, squareness: 0.72, capEnds: true, normalHint: [0, 0, 1]
    }));
    const archMesh = markNamedPart(makeMesh('ruin_capstone_arch', archGeo, matStone));
    animGroup.add(archMesh);
    archGeo.dispose();

    // Central keystone medallion block + 512px Alien Glyph Decal
    const keystone = markNamedPart(makeMesh(
        'ruin_arch_keystone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.88 * S, 1.04 * S, 0.08 * S, 2, 2.5, 0.88)),
        matTrim
    ));
    keystone.position.set(0, archTopY + 0.34 * S, -0.05 * S);
    keystone.rotation.z = -0.04;
    animGroup.add(keystone);

    const matGlyphDecal = makeCanvasDecal('mat_ruin_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.stone, primaryColor: pal.bronze, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('ruin_keystone_glyph_f', keystone, matGlyphDecal, [0.58 * S, 0.58 * S], {
        face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });
    mountSurfaceDecal('ruin_keystone_glyph_b', keystone, matGlyphDecal, [0.58 * S, 0.58 * S], {
        face: '-z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    // Bronze inner portal ring segments bridged to pillars via makeStrutBetween
    const portalArcGeo = new THREE.TorusGeometry(1.18 * S, 0.075 * S, 8, 20, Math.PI * 1.15);
    const portalArc = markNamedPart(makeMesh('ruin_portal_bronze_arc', portalArcGeo, matBronze));
    portalArc.position.set(0, pillarBaseY + L.pillarH * 0.72, -0.05 * S);
    portalArc.rotation.z = -Math.PI * 0.075;
    animGroup.add(portalArc);
    portalArcGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `ruin_arc_strut_upper_${tag}`,
            [sgn * (L.pillarSpanX - 0.18 * S), pillarBaseY + L.pillarH * 0.80, -0.05 * S],
            [sgn * 0.96 * S, pillarBaseY + L.pillarH * 0.90, -0.05 * S],
            0.048 * S, matBronze, { parent: animGroup, embed: 0.04 * S }
        );
        makeStrutBetween(
            `ruin_arc_strut_mid_${tag}`,
            [sgn * (L.pillarSpanX - 0.14 * S), pillarBaseY + L.pillarH * 0.64, -0.05 * S],
            [sgn * 1.14 * S, pillarBaseY + L.pillarH * 0.70, -0.05 * S],
            0.044 * S, matBronze, { parent: animGroup, embed: 0.04 * S }
        );
    }

    // Hero Asymmetry: Intact right crown crest fin vs weathered fractured left cap & leaning side obelisk
    const crownFinR = markNamedPart(makeMesh(
        'ruin_crown_fin_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.96 * S, 0.54 * S, 0.05 * S, 2, 2.5, 0.58)),
        matBronze
    ));
    crownFinR.position.set(-L.pillarSpanX + 0.12 * S, pillarBaseY + L.pillarH + 0.34 * S, -0.05 * S);
    crownFinR.rotation.z = -0.14;
    animGroup.add(crownFinR);

    const sideObeliskL = markNamedPart(makeMesh(
        'ruin_side_obelisk_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 1.85 * S, 0.56 * S, 0.06 * S, 2, 2.5, 0.62)),
        matStone
    ));
    sideObeliskL.position.set(L.plinthW * 0.38, L.plinthH + 0.88 * S, 0.78 * S);
    sideObeliskL.rotation.set(0.04, 0.22, -0.07);
    animGroup.add(sideObeliskL);

    const sideObeliskBand = makeMesh('ruin_side_obelisk_band', makeRoundedBox(0.52 * S, 0.16 * S, 0.52 * S, 0.03 * S, 1, 2.5), matGlow, false);
    sideObeliskBand.position.set(L.plinthW * 0.38 - 0.03 * S, L.plinthH + 1.38 * S, 0.78 * S + 0.02 * S);
    sideObeliskBand.rotation.set(0.04, 0.22, -0.07);
    animGroup.add(sideObeliskBand);

    // 4. Central Sanctuary Altar Pedestal & Levitating Energy Core (core_pivot)
    const altarProfile = [
        [0, 0],
        [L.rAltar, 0],
        [L.rAltar * 0.92, L.altarH * 0.24],
        [L.rAltar * 0.68, L.altarH * 0.55],
        [L.rAltar * 0.84, L.altarH * 0.86],
        [L.rAltar * 0.74, L.altarH],
        [0, L.altarH]
    ];
    const altarGeo = bakeConvexEdgeHighlight(makeLatheProfile(altarProfile, 8));
    const altarPedestal = markNamedPart(makeMesh('ruin_altar_pedestal', altarGeo, matStone));
    altarPedestal.position.set(0, diasTopY - 0.02 * S, -0.05 * S);
    animGroup.add(altarPedestal);
    altarGeo.dispose();

    const altarRimGeo = new THREE.TorusGeometry(L.rAltar * 0.74, 0.048 * S, 8, 16);
    altarRimGeo.rotateX(Math.PI * 0.5);
    const altarRim = makeMesh('ruin_altar_bronze_rim', altarRimGeo, matBronze);
    altarRim.position.set(0, diasTopY + L.altarH - 0.03 * S, -0.05 * S);
    animGroup.add(altarRim);
    altarRimGeo.dispose();

    const coreCenterY = diasTopY + L.altarH + 0.64 * S;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, -0.05 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.65 }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.86, 1.38, 0.86);
    const coreCrystal = markNamedPart(makeMesh('ruin_energy_core', coreGeo, matGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    const gimbalGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.036 * S, 8, 20);
    const coreGimbal = makeMesh('ruin_core_gimbal', gimbalGeo, matBronze);
    coreGimbal.rotation.set(0.45, 0.35, 0);
    coreGimbal.userData.allowFloat = true;
    corePivot.add(coreGimbal);
    gimbalGeo.dispose();

    // 5. Rear Sanctuary Apse Monoliths & Recessed Tablet (Back-3/4 Polish)
    const rearCurb = makeMesh('ruin_rear_curb', makeRoundedBox(2.96 * S, 0.36 * S, 0.44 * S, 0.06 * S, 2, 2.5), matStone);
    rearCurb.position.set(0, diasTopY + 0.16 * S, -L.diasD * 0.42);
    animGroup.add(rearCurb);

    const rearCenter = markNamedPart(makeMesh(
        'ruin_rear_monolith_center',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 1.78 * S, 0.48 * S, 0.07 * S, 2, 2.5, 0.86)),
        matStone
    ));
    rearCenter.position.set(0, diasTopY + 0.86 * S, -L.diasD * 0.44);
    animGroup.add(rearCenter);

    const rearTablet = makeMesh('ruin_rear_recess_tablet', makeRecessedPanel(0.76 * S, 1.08 * S, 0.14 * S, 0.09 * S, 0.08 * S, 0.02 * S), matTrim);
    rearTablet.position.set(0, diasTopY + 0.92 * S, -L.diasD * 0.44 - 0.24 * S);
    rearTablet.rotation.y = Math.PI;
    animGroup.add(rearTablet);

    const rearFlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 1.24 * S, 0.42 * S, 0.06 * S, 2, 2.5, 0.78));
    for (const [ri, rx, rz, ry, rzTilt] of [
        [1, 1.08 * S, -L.diasD * 0.38, -0.32, 0.05],
        [2, -1.08 * S, -L.diasD * 0.38, 0.32, -0.06]
    ]) {
        const rf = makeMesh(`ruin_rear_monolith_${ri}`, rearFlankGeo, matTrim);
        rf.position.set(rx, diasTopY + 0.60 * S, rz);
        rf.rotation.set(0, ry, rzTilt);
        animGroup.add(rf);
    }
    rearFlankGeo.dispose();

    // 6. Porous Alien Boulders (makeImplicitBlob) & Clamped Exoplanet Moss Cushions
    const boulderGeoL = makeImplicitBlob([
        { op: 'add', pos: [0, 0.24 * S, 0], r: 0.46 * S },
        { op: 'add', pos: [0.28 * S, 0.18 * S, 0.12 * S], r: 0.32 * S },
        { op: 'sub', pos: [-0.14 * S, 0.32 * S, 0.22 * S], r: 0.16 * S }
    ], { resolution: 14, blend: 0.16, noiseAmp: 0.03, seed: 19 });
    const boulderL = markNamedPart(makeMesh('ruin_porous_boulder_l', boulderGeoL, matStone));
    boulderL.position.set(L.plinthW * 0.36, L.plinthH - 0.04 * S, -L.plinthD * 0.32);
    animGroup.add(boulderL);
    boulderGeoL.dispose();

    const boulderGeoR = makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], r: 0.42 * S },
        { op: 'add', pos: [-0.26 * S, 0.16 * S, -0.10 * S], r: 0.30 * S },
        { op: 'sub', pos: [0.16 * S, 0.28 * S, 0.18 * S], r: 0.14 * S }
    ], { resolution: 14, blend: 0.16, noiseAmp: 0.03, seed: 47 });
    const boulderR = markNamedPart(makeMesh('ruin_porous_boulder_r', boulderGeoR, matStone));
    boulderR.position.set(-L.plinthW * 0.36, L.plinthH - 0.04 * S, L.plinthD * 0.30);
    animGroup.add(boulderR);
    boulderGeoR.dispose();

    const mossGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 7 });
    for (const [mi, mx, my, mz, sc] of [
        [1, L.plinthW * 0.34, L.plinthH + 0.08 * S, L.plinthD * 0.32, 1.0],
        [2, -L.plinthW * 0.34, L.plinthH + 0.08 * S, -L.plinthD * 0.30, 0.92],
        [3, L.diasW * 0.38, diasTopY + 0.06 * S, L.diasD * 0.32, 0.78]
    ]) {
        const moss = makeMesh(`ruin_exoplanet_moss_${mi}`, mossGeo, matMoss);
        moss.scale.setScalar(sc);
        moss.position.set(mx, my, mz);
        moss.rotation.y = rand() * Math.PI;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 7. Structure Knob: Bioluminescent Crystal Clusters, Fallen Column Drum & Relay Pylon
    if (hasCrystalCluster) {
        const makeShardGeo = (rCrystal, hCrystal) => {
            const pts = [
                [0, 0],
                [rCrystal, 0],
                [rCrystal * 0.86, hCrystal * 0.72],
                [0, hCrystal]
            ];
            return bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pts, 6)));
        };

        const shardSpecs = [
            ['r1', -L.plinthW * 0.38, L.plinthH - 0.02 * S, -0.35 * S, 0.20 * S, 1.18 * S, 0.14, 0.25, 0.18],
            ['r2', -L.plinthW * 0.33, L.plinthH - 0.02 * S, -0.68 * S, 0.15 * S, 0.84 * S, -0.16, 0.60, 0.26],
            ['r3', -L.plinthW * 0.42, L.plinthH - 0.02 * S, -0.08 * S, 0.13 * S, 0.68 * S, 0.22, -0.40, 0.30],
            ['l1', L.plinthW * 0.36, L.plinthH - 0.02 * S, -L.plinthD * 0.22, 0.18 * S, 1.02 * S, -0.18, 0.35, -0.20],
            ['l2', L.plinthW * 0.30, L.plinthH - 0.02 * S, -L.plinthD * 0.34, 0.13 * S, 0.72 * S, 0.15, -0.50, -0.28]
        ];
        for (const [tag, cx, cy, cz, rC, hC, rx, ry, rz] of shardSpecs) {
            const sGeo = makeShardGeo(rC, hC);
            const shard = markNamedPart(makeMesh(`ruin_crystal_shard_${tag}`, sGeo, matGlow, false));
            shard.position.set(cx, cy, cz);
            shard.rotation.set(rx, ry, rz);
            animGroup.add(shard);
            sGeo.dispose();
        }

        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.44 * S],
            [0.34 * S, -0.44 * S],
            [0.36 * S, 0],
            [0.34 * S, 0.44 * S],
            [0, 0.44 * S]
        ], 8));
        drumGeo.rotateZ(Math.PI * 0.5);
        const fallenDrum = markNamedPart(makeMesh('ruin_fallen_column_drum', drumGeo, matTrim));
        fallenDrum.position.set(-L.plinthW * 0.26, L.plinthH + 0.28 * S, L.plinthD * 0.34);
        fallenDrum.rotation.y = 0.42;
        animGroup.add(fallenDrum);
        drumGeo.dispose();

        makeStrutBetween(
            'ruin_obelisk_energy_bridge',
            [L.pillarSpanX, pillarBaseY + 1.15 * S, -0.05 * S],
            [L.plinthW * 0.38, L.plinthH + 1.38 * S, 0.78 * S],
            0.038 * S, matBronze, { parent: animGroup, embed: 0.05 * S }
        );
    }

    // 8. Standard Sockets & Analytical Colliders (Passable Central Archway)
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, archTopY + 0.84 * S, -0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, diasTopY + L.altarH, -0.05 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_ruin_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(pillarL, { name: 'col_ruin_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarR, { name: 'col_ruin_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(archMesh, { name: 'col_ruin_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rearCenter, { name: 'col_ruin_rear', type: 'box', parentNode: animGroup, layer: 'architecture' });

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