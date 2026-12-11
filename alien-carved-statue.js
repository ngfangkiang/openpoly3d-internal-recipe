// Asset: alien_carved_statue | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi alien monolith idol on stepped exoplanet dais with cradled energy core,
// bioluminescent rune plaques, optional levitating halo ring, and flanking crystal clusters.

export const meta = {
    id: 'alien_carved_statue',
    name: 'Alien Carved Statue',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monolith', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['alien', 'statue', 'carved', 'monolith', 'exoplanet', 'ruins', 'idol', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'jade_amber', 'basalt_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        statueHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.3 },
        crystalClusters: { type: 'integer', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        hasFloatingHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Oracle',
            values: { colorway: 'obsidian_cyan', accentColor: '', statueHeight: 2.8, crystalClusters: 4, hasFloatingHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Totem',
            values: { colorway: 'obsidian_cyan', accentColor: '', statueHeight: 2.2, crystalClusters: 0, hasFloatingHalo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Jade Sovereign',
            values: { colorway: 'jade_amber', accentColor: '', statueHeight: 3.4, crystalClusters: 6, hasFloatingHalo: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Awakened Night Idol',
            values: { colorway: 'basalt_magenta', accentColor: '#00E5FF', statueHeight: 3.1, crystalClusters: 6, hasFloatingHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunken Basalt Relic',
            values: { colorway: 'jade_amber', accentColor: '#FF9E2C', statueHeight: 2.5, crystalClusters: 2, hasFloatingHalo: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alien_bioluminescent_spire', 'alien_crystal_altar', 'alien_spore_tree', 'alien_ruin_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeImplicitBlob, makeSmoothBlob,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'jade_amber', 'basalt_magenta'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const statueHeight = clamp(options.statueHeight, 2.2, 3.4, 2.8);
    const crystalClusters = clampInt(options.crystalClusters, 0, 6, 4);
    const hasFloatingHalo = options.hasFloatingHalo !== undefined ? Boolean(options.hasFloatingHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, statueHeight, crystalClusters, hasFloatingHalo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: { stone: '#4B5568', plinth: '#383F4F', trim: '#29303E', bronze: '#C79B52', glow: '#00E5FF', crystal: '#38D9F5', moss: '#2E7D6B' },
        jade_amber: { stone: '#3F6A62', plinth: '#2F4D48', trim: '#243B38', bronze: '#D4A24C', glow: '#FF9E2C', crystal: '#F7B750', moss: '#528A48' },
        basalt_magenta: { stone: '#544B63', plinth: '#3E374B', trim: '#2B2536', bronze: '#B896A8', glow: '#FF3B8D', crystal: '#E864B0', moss: '#4A6E6A' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hRatio = statueHeight / 2.8;
    const plinthH = 0.24 * S;
    const daisH = 0.30 * S;
    const daisTopY = plinthH + daisH - 0.02 * S;
    const robeH = 0.78 * hRatio * S;
    const torsoH = 0.74 * hRatio * S;
    const neckH = 0.16 * hRatio * S;
    const headH = 0.64 * hRatio * S;
    const torsoBaseY = daisTopY + robeH - 0.04 * S;
    const shoulderY = torsoBaseY + torsoH * 0.82;
    const headCenterY = torsoBaseY + torsoH + neckH + headH * 0.44;
    const crownTopY = headCenterY + headH * 0.68;

    const L = strictLayout({
        S,
        hRatio,
        plinthW: 2.18 * S,
        plinthD: 2.08 * S,
        plinthH,
        daisW: 1.56 * S,
        daisD: 1.48 * S,
        daisH,
        daisTopY,
        robeH,
        torsoH,
        neckH,
        headH,
        torsoBaseY,
        shoulderY,
        headCenterY,
        crownTopY,
        coreY: torsoBaseY + torsoH * 0.46,
        coreZ: 0.46 * S,
        rCore: 0.145 * S,
        rHalo: 0.76 * S,
        crystalClusters,
        hasFloatingHalo
    });

    const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: roleProfile.roughnessLadder?.primary ?? 0.86,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle',
        aoMode: 'cool'
    });
    const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle',
        aoBottom: 0.56
    });
    const matTrim = makeMat('mat_carved_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.66,
        metalness: 0.08,
        microKind: 'stone'
    });
    const matBronze = makeMat('mat_alien_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matMoss = makeMat('mat_exo_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.84,
        metalness: 0.02,
        aoBottom: 0.52
    });
    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_exo_crystal', 'emissive_core', {
        color: pal.crystal,
        roughness: 0.12,
        metalness: 0.16,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinth);
        if (matByName.mat_carved_trim) matByName.mat_carved_trim.color.set(p.trim);
        if (matByName.mat_alien_bronze) matByName.mat_alien_bronze.color.set(p.bronze);
        if (matByName.mat_exo_moss) matByName.mat_exo_moss.color.set(p.moss);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.28);
            setNightEmissive(matByName.mat_rune_glow, g, 1.55);
        }
        if (matByName.mat_exo_crystal) {
            matByName.mat_exo_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_exo_crystal, g, 0.20);
            setNightEmissive(matByName.mat_exo_crystal, g, 1.15);
        }
    });

    const glyphFrontMat = makeCanvasDecal('mat_alien_glyph_front', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: pal.bronze, accentColor: glowHex });
        ctx.save();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.moveTo(w * 0.28, h * 0.68);
        ctx.lineTo(w * 0.5, h * 0.54);
        ctx.lineTo(w * 0.72, h * 0.68);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const glyphBackMat = makeCanvasDecal('mat_alien_glyph_back', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', { bgColor: pal.trim, primaryColor: pal.bronze, accentColor: glowHex });
    }, {
        width: 512, height: 512, roughness: 0.38, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.82, nightUseAccent: true
    });

    // ---- 1. Stepped Exoplanet Plinth & Altar Dais ----
    const plinthBase = markNamedPart(makeMesh(
        'statue_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4, 0.93)),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const altarDais = markNamedPart(makeMesh(
        'statue_altar_dais',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.05 * S, 2, 2.45, 0.90)),
        matStone
    ));
    altarDais.position.set(0, L.plinthH + L.daisH * 0.5 - 0.02 * S, 0);
    animGroup.add(altarDais);

    const daisCollar = makeMesh(
        'dais_bronze_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisW * 0.94, 0.065 * S, L.daisD * 0.94, 0.02 * S, 2, 2.5)),
        matBronze
    );
    daisCollar.position.set(0, L.daisTopY - 0.015 * S, 0);
    animGroup.add(daisCollar);

    const frontStep = makeMesh(
        'altar_front_step',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.15 * S, 0.28 * S, 0.03 * S, 2, 2.45, 0.94)),
        matPlinth
    );
    frontStep.position.set(0, L.plinthH + 0.055 * S, L.daisD * 0.5 + 0.08 * S);
    animGroup.add(frontStep);

    const frontTablet = markNamedPart(makeMesh(
        'altar_rune_tablet',
        makeRecessedPanel(0.62 * S, 0.34 * S, 0.10 * S, 0.055 * S, 0.045 * S, 0.014 * S, { face: '+z' }),
        matTrim
    ));
    frontTablet.position.set(0, L.plinthH + L.daisH * 0.52, L.daisD * 0.5 + 0.02 * S);
    animGroup.add(frontTablet);
    mountSurfaceDecal('altar_glyph_decal', frontTablet, glyphFrontMat, [0.46 * S, 0.21 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.105 * S, 0.06 * S], [0.08 * S, 0.22 * S],
        [0.095 * S, 0.28 * S], [0.055 * S, 0.34 * S], [0, 0.36 * S]
    ], 8));
    const bollardCapGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.048 * S, 0.03 * S], [0.032 * S, 0.08 * S], [0, 0.11 * S]
    ], 6));
    const bxOff = L.plinthW * 0.5 - 0.18 * S;
    const bzOff = L.plinthD * 0.5 - 0.18 * S;
    for (const [bi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const bol = makeMesh(`plinth_bollard_${bi}`, bollardGeo, matTrim);
        bol.position.set(sx * bxOff, L.plinthH - 0.025 * S, sz * bzOff);
        bol.rotation.z = (rand() - 0.5) * 0.05;
        const cap = makeMesh(`plinth_bollard_gem_${bi}`, bollardCapGeo, matGlow);
        cap.position.set(sx * bxOff, L.plinthH + 0.31 * S, sz * bzOff);
        animGroup.add(bol, cap);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // ---- 2. Carved Totemic Robe Pedestal & Sculpted Alien Torso ----
    const robeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.54 * S, 0], [0.56 * S, 0.08 * L.robeH], [0.48 * S, 0.36 * L.robeH],
        [0.40 * S, 0.72 * L.robeH], [0.43 * S, 0.92 * L.robeH], [0.36 * S, L.robeH], [0, L.robeH]
    ], 12, [1.08, 1.0, 0.90]));
    const robeBase = markNamedPart(makeMesh('statue_robe_column', robeGeo, matStone));
    robeBase.position.set(0, L.daisTopY - 0.025 * S, -0.02 * S);
    animGroup.add(robeBase);

    const waistRing = makeMesh(
        'statue_waist_girdle',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.44 * S, 0.02 * S], [0.46 * S, 0.07 * S], [0.43 * S, 0.12 * S], [0, 0.13 * S]
        ], 12, [1.08, 1.0, 0.90])),
        matBronze
    );
    waistRing.position.set(0, L.torsoBaseY - 0.04 * S, -0.02 * S);
    animGroup.add(waistRing);

    const torsoStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.36 * S, scaleY: 0.30 * S },
        { t: 0.28, profile: 'rect', scaleX: 0.33 * S, scaleY: 0.28 * S },
        { t: 0.68, profile: 'rect', scaleX: 0.50 * S, scaleY: 0.35 * S },
        { t: 0.90, profile: 'rect', scaleX: 0.44 * S, scaleY: 0.30 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.22 * S, scaleY: 0.20 * S }
    ];
    const torsoPath = [
        [0, 0, 0],
        [0, L.torsoH * 0.35, 0.02 * S],
        [0, L.torsoH * 0.72, 0.04 * S],
        [0, L.torsoH, 0.01 * S]
    ];
    const torsoMesh = markNamedPart(makeMesh(
        'statue_alien_torso',
        bakeConvexEdgeHighlight(makeLoftSurface(torsoPath, torsoStations, { tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] })),
        matStone
    ));
    torsoMesh.position.set(0, L.torsoBaseY, -0.02 * S);
    animGroup.add(torsoMesh);

    for (const [ri, ryFrac, rw] of [[1, 0.26, 0.37 * S], [2, 0.48, 0.43 * S], [3, 0.70, 0.51 * S]]) {
        const rib = makeMesh(
            `torso_carved_rib_${ri}`,
            bakeConvexEdgeHighlight(makeRoundedBox(rw * 2.0, 0.075 * S, 0.64 * S, 0.025 * S, 2, 2.4)),
            matTrim
        );
        rib.position.set(0, L.torsoBaseY + L.torsoH * ryFrac, 0.01 * S);
        animGroup.add(rib);
    }

    const collarYoke = makeMesh(
        'statue_shoulder_yoke',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.46 * S, 0.01 * S], [0.49 * S, 0.06 * S], [0.36 * S, 0.13 * S], [0.22 * S, 0.15 * S], [0, 0.15 * S]
        ], 14, [1.14, 1.0, 0.82])),
        matBronze
    );
    collarYoke.position.set(0, L.shoulderY - 0.04 * S, 0.01 * S);
    animGroup.add(collarYoke);

    // Hero Asymmetric Accent #1: Diagonal Carved Ritual Sash across Torso
    const sashPts = [
        [-0.44 * S, L.shoulderY + 0.05 * S, -0.18 * S],
        [-0.36 * S, L.shoulderY + 0.07 * S, 0.24 * S],
        [0.02 * S, L.torsoBaseY + L.torsoH * 0.48, 0.35 * S],
        [0.36 * S, L.torsoBaseY + L.torsoH * 0.14, 0.24 * S],
        [0.38 * S, L.torsoBaseY + L.torsoH * 0.08, -0.18 * S]
    ];
    const ritualSash = markNamedPart(makeMesh(
        'statue_asymmetric_sash',
        bakeConvexEdgeHighlight(makeTaperedTube(sashPts, 0.055 * S, 18, 8, { profile: 'strap', aspect: 0.45 })),
        matBronze
    ));
    animGroup.add(ritualSash);

    // ---- 3. Sculpted Ceremonial Arms & Cradled Energy Core ----
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const armPts = [
            [sgn * 0.46 * S, L.shoulderY - 0.02 * S, 0.02 * S],
            [sgn * 0.58 * S, L.torsoBaseY + L.torsoH * 0.56, 0.14 * S],
            [sgn * 0.44 * S, L.coreY - 0.06 * S, 0.34 * S],
            [sgn * 0.19 * S, L.coreY - 0.03 * S, L.coreZ + 0.01 * S]
        ];
        const armMesh = markNamedPart(makeMesh(
            `statue_carved_arm_${sideTag}`,
            bakeConvexEdgeHighlight(makeTaperedTube(armPts, [0.13 * S, 0.115 * S, 0.095 * S, 0.078 * S], 18, 10)),
            matStone
        ));
        animGroup.add(armMesh);

        const pauldron = makeMesh(
            `statue_pauldron_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.30 * S, 0.06 * S, 2, 2.35, 0.86)),
            matTrim
        );
        pauldron.position.set(sgn * 0.52 * S, L.shoulderY + 0.02 * S, 0.02 * S);
        pauldron.rotation.z = -sgn * 0.32;
        animGroup.add(pauldron);

        const cuff = makeMesh(
            `statue_wrist_cuff_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.14 * S, 0.028 * S, 2, 2.5)),
            matBronze
        );
        cuff.position.set(sgn * 0.26 * S, L.coreY - 0.04 * S, L.coreZ - 0.04 * S);
        cuff.rotation.y = -sgn * 0.42;
        animGroup.add(cuff);
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.8 }
    });
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.35],
        [L.rCore * 0.92, -L.rCore * 0.22],
        [L.rCore, 0.0],
        [L.rCore * 0.92, L.rCore * 0.22],
        [0, L.rCore * 1.35]
    ], 6)));
    const coreGem = markNamedPart(makeMesh('statue_energy_core', coreGemGeo, matGlow));
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    const coreRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        coreRingPts.push([Math.cos(a) * L.rCore * 1.32, Math.sin(a) * L.rCore * 0.34, Math.sin(a) * L.rCore * 1.24]);
    }
    const coreRing = makeMesh(
        'statue_core_gimbal',
        makeTaperedTube(coreRingPts, 0.018 * S, 24, 6, { closed: true }),
        matBronze
    );
    coreRing.userData.allowFloat = true;
    corePivot.add(coreRing);

    // ---- 4. Sculpted Alien Head, Eyes, Cranial Crest & Back Dorsal Spine ----
    const neckCol = makeMesh(
        'statue_neck_column',
        makeLatheProfile([
            [0, 0], [0.21 * S, 0], [0.18 * S, L.neckH * 0.5], [0.20 * S, L.neckH + 0.06 * S], [0, L.neckH + 0.06 * S]
        ], 12),
        matTrim
    );
    neckCol.position.set(0, L.torsoBaseY + L.torsoH - 0.03 * S, 0.02 * S);
    animGroup.add(neckCol);

    const headGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.12 * L.headH, -0.02 * L.headH], rx: 0.42 * L.headH, ry: 0.38 * L.headH, rz: 0.44 * L.headH },
        { op: 'add', pos: [0, -0.24 * L.headH, 0.08 * L.headH], rx: 0.24 * L.headH, ry: 0.30 * L.headH, rz: 0.26 * L.headH },
        { op: 'add', pos: [-0.20 * L.headH, 0.04 * L.headH, 0.24 * L.headH], rx: 0.16 * L.headH, ry: 0.11 * L.headH, rz: 0.15 * L.headH },
        { op: 'add', pos: [0.20 * L.headH, 0.04 * L.headH, 0.24 * L.headH], rx: 0.16 * L.headH, ry: 0.11 * L.headH, rz: 0.15 * L.headH }
    ], { resolution: 22, blend: 0.16, noiseAmp: 0.008, noiseFreq: 4.5, creaseAO: 0.22 }));
    const alienHead = markNamedPart(makeMesh('statue_alien_head', headGeo, matStone));
    alienHead.position.set(0, L.headCenterY, 0.05 * S);
    animGroup.add(alienHead);

    const eyeBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.072 * S, 0.06 * S, 0.024 * S, 2, 2.2));
    const eyeIrisGeo = makeRoundedBox(0.098 * S, 0.046 * S, 0.035 * S, 0.016 * S, 2, 2.2);
    for (const [eTag, sgn] of [['l', 1], ['r', -1]]) {
        const ex = sgn * 0.135 * S;
        const ey = L.headCenterY - 0.02 * L.headH;
        const ez = 0.05 * S + 0.33 * L.headH;
        const bezel = makeMesh(`alien_eye_bezel_${eTag}`, eyeBezelGeo, matTrim);
        bezel.position.set(ex, ey, ez);
        bezel.rotation.set(0.08, sgn * 0.34, sgn * 0.28);
        const iris = makeMesh(`alien_eye_glow_${eTag}`, eyeIrisGeo, matGlow);
        iris.position.set(ex + sgn * 0.008 * S, ey, ez + 0.022 * S);
        iris.rotation.set(0.08, sgn * 0.34, sgn * 0.28);
        animGroup.add(bezel, iris);
    }
    eyeBezelGeo.dispose();
    eyeIrisGeo.dispose();

    const thirdEye = makeMesh(
        'alien_third_eye_glyph',
        bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.065 * S], [0.034 * S, 0], [0, 0.065 * S]
        ], 4))),
        matGlow
    );
    thirdEye.position.set(0, L.headCenterY + 0.17 * L.headH, 0.05 * S + 0.37 * L.headH);
    animGroup.add(thirdEye);

    const crestPts = [
        [0.0, -0.18 * L.headH],
        [0.24 * L.headH, -0.06 * L.headH],
        [0.34 * L.headH, 0.34 * L.headH],
        [0.14 * L.headH, 0.68 * L.headH],
        [-0.22 * L.headH, 0.56 * L.headH],
        [-0.36 * L.headH, 0.14 * L.headH],
        [-0.26 * L.headH, -0.22 * L.headH]
    ];
    const crownCrest = markNamedPart(makeMesh(
        'statue_cranial_crest',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.12 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.02 * S })),
        matTrim
    ));
    crownCrest.position.set(0, L.headCenterY + 0.08 * L.headH, -0.08 * S);
    animGroup.add(crownCrest);

    const earFinPts = [
        [0, -0.16 * S], [0.16 * S, -0.06 * S], [0.24 * S, 0.22 * S], [0.08 * S, 0.30 * S], [-0.04 * S, 0.10 * S]
    ];
    const earFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earFinPts, 0.055 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S }));
    for (const [fTag, sgn] of [['l', 1], ['r', -1]]) {
        const fin = makeMesh(`statue_head_fin_${fTag}`, earFinGeo, matBronze);
        fin.position.set(sgn * 0.24 * S, L.headCenterY + 0.04 * L.headH, 0.02 * S);
        fin.scale.x = sgn;
        fin.rotation.y = -sgn * 0.35;
        if (sgn > 0) fin.rotation.z = 0.08;
        animGroup.add(fin);
    }
    earFinGeo.dispose();

    // Hero Asymmetric Accent #2: Left Cranial Ritual Antenna / Carved Horn Extension
    const asymHorn = makeMesh(
        'statue_asymmetric_horn_l',
        bakeConvexEdgeHighlight(makeTaperedTube([
            [0.18 * S, L.headCenterY + 0.24 * L.headH, -0.04 * S],
            [0.34 * S, L.headCenterY + 0.48 * L.headH, -0.10 * S],
            [0.28 * S, L.headCenterY + 0.68 * L.headH, -0.12 * S]
        ], [0.048 * S, 0.032 * S, 0.014 * S], 12, 8)),
        matBronze
    );
    animGroup.add(asymHorn);

    // Back-3/4 Polish: Recessed Dorsal Rune Plaque & Stepped Spine Plates
    const backPlaque = markNamedPart(makeMesh(
        'statue_back_rune_plaque',
        makeRecessedPanel(0.46 * S, 0.56 * S, 0.09 * S, 0.05 * S, 0.04 * S, 0.012 * S, { face: '-z' }),
        matTrim
    ));
    backPlaque.position.set(0, L.torsoBaseY + L.torsoH * 0.48, -0.34 * S);
    animGroup.add(backPlaque);
    mountSurfaceDecal('statue_back_glyph_decal', backPlaque, glyphBackMat, [0.32 * S, 0.42 * S], {
        face: '-z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (let v = 0; v < 4; v++) {
        const vy = L.daisTopY + 0.22 * S + v * 0.24 * L.hRatio * S;
        const spineNode = makeMesh(
            `dorsal_spine_plate_${v + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.14 * S, 0.03 * S, 2, 2.4, 0.84)),
            v % 2 === 0 ? matBronze : matTrim
        );
        spineNode.position.set(0, vy, -0.44 * S + v * 0.025 * S);
        animGroup.add(spineNode);
    }

    // Hero Asymmetric Accent #3: Side Exoplanet Spore/Moss Cluster & Carved Offering Bowl on Right Plinth
    const offerBowl = markNamedPart(makeMesh(
        'statue_offering_censer',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.10 * S, 0.09 * S], [0.19 * S, 0.18 * S],
            [0.21 * S, 0.24 * S], [0.16 * S, 0.24 * S], [0.13 * S, 0.17 * S], [0, 0.16 * S]
        ], 10)),
        matBronze
    ));
    offerBowl.position.set(-0.58 * S, L.daisTopY - 0.02 * S, 0.44 * S);
    animGroup.add(offerBowl);

    const emberOrb = makeMesh('offering_censer_ember', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.08 }), matGlow);
    emberOrb.position.set(-0.58 * S, L.daisTopY + 0.19 * S, 0.44 * S);
    animGroup.add(emberOrb);

    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.15 });
    for (const [mi, mx, mz] of [[1, 0.58 * S, 0.46 * S], [2, -0.62 * S, -0.42 * S]]) {
        const moss = makeMesh(`exo_moss_tuft_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.daisTopY + 0.04 * S, mz);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // ---- 5. Structure Knob A: Levitating Carved Halo & Flanking Wing Pylons ----
    if (L.hasFloatingHalo) {
        const haloPivot = mountPivotAtLocal('halo_pivot', animGroup, [0, L.headCenterY + 0.06 * L.headH, -0.26 * S], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0.02 * S, bobHz: 0.6 }
        });

        const haloPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo, 0]);
        }
        const haloRing = markNamedPart(makeMesh(
            'statue_floating_halo',
            bakeConvexEdgeHighlight(makeTaperedTube(haloPts, 0.042 * S, 36, 8, { closed: true, profile: 'rect', aspect: 0.62 })),
            matTrim
        ));
        haloRing.userData.allowFloat = true;
        haloPivot.add(haloRing);

        const haloNodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.13 * S, 0.075 * S, 0.018 * S, 2, 2.4));
        const haloGemGeo = makeRoundedBox(0.042 * S, 0.075 * S, 0.088 * S, 0.012 * S, 1, 2.5);
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
            const hx = Math.cos(a) * L.rHalo;
            const hy = Math.sin(a) * L.rHalo;
            const hNode = makeMesh(`halo_glyph_node_${k + 1}`, haloNodeGeo, matBronze);
            hNode.position.set(hx, hy, 0);
            hNode.rotation.z = a - Math.PI * 0.5;
            hNode.userData.allowFloat = true;
            const hGem = makeMesh(`halo_glyph_glow_${k + 1}`, haloGemGeo, matGlow);
            hGem.position.set(hx, hy, 0);
            hGem.rotation.z = a - Math.PI * 0.5;
            hGem.userData.allowFloat = true;
            haloPivot.add(hNode, hGem);
        }
        haloNodeGeo.dispose();
        haloGemGeo.dispose();

        for (const [pTag, sgn] of [['l', 1], ['r', -1]]) {
            const px = sgn * 0.64 * S;
            const pz = -0.34 * S;
            const pylon = makeMesh(
                `statue_wing_pylon_${pTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 1.05 * L.hRatio * S, 0.22 * S, 0.03 * S, 2, 2.45, 0.72)),
                matStone
            );
            pylon.position.set(px, L.daisTopY + 0.50 * L.hRatio * S, pz);
            pylon.rotation.z = -sgn * 0.14;
            animGroup.add(pylon);
            makeStrutBetween(
                `pylon_brace_${pTag}`,
                [sgn * 0.34 * S, L.torsoBaseY + 0.18 * S, -0.22 * S],
                [px, L.daisTopY + 0.68 * L.hRatio * S, pz],
                0.038 * S, matBronze, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    // ---- 6. Structure Knob B: Bioluminescent Exoplanet Crystal Clusters ----
    if (L.crystalClusters > 0) {
        const crystalSlots = [
            [0.78 * S, 0.56 * S, 0.42 * S, 0.22, -0.18],
            [-0.78 * S, -0.52 * S, 0.46 * S, -0.20, 0.22],
            [0.76 * S, -0.58 * S, 0.38 * S, 0.18, 0.20],
            [-0.80 * S, 0.54 * S, 0.36 * S, -0.22, -0.16],
            [0.86 * S, 0.02 * S, 0.34 * S, 0.26, 0.04],
            [-0.86 * S, -0.02 * S, 0.35 * S, -0.24, -0.06]
        ];
        const baseRingGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.55, scaleZ: 1.2 });
        for (let ci = 0; ci < L.crystalClusters; ci++) {
            const [cx, cz, cH, tiltZ, tiltX] = crystalSlots[ci];
            const rC = 0.075 * S * (0.88 + (ci % 3) * 0.12);
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [rC * 0.85, 0], [rC, cH * 0.24], [rC * 0.78, cH * 0.76], [0, cH]
            ], 6)));
            const crystal = markNamedPart(makeMesh(`exo_crystal_spire_${ci + 1}`, cGeo, matCrystal));
            crystal.position.set(cx, L.plinthH - 0.03 * S, cz);
            crystal.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);

            const collar = makeMesh(`exo_crystal_collar_${ci + 1}`, baseRingGeo, matPlinth);
            collar.position.set(cx, L.plinthH + 0.01 * S, cz);
            animGroup.add(crystal, collar);
        }
        baseRingGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.04 * S, -0.04 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('core_socket', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['pickup', 'vfx_status']
    });

    addAutoCollider([plinthBase, altarDais], {
        name: 'col_statue_plinth', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([robeBase, torsoMesh, alienHead, crownCrest], {
        name: 'col_statue_monolith', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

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