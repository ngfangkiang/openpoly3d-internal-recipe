// Asset: alien_carved_statue | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Monumental vinyl-chibi exoplanet monolith idol with stepped basalt plinth, recessed energy core,
// ceremonial halo arc, bioluminescent crystal cluster, and 512px carved alien glyph decals.

export const meta = {
    id: 'alien_carved_statue',
    name: 'Alien Carved Statue',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monolith', 'night_emissive_runes', 'energy_core_socket'],
    sceneTags: ['alien', 'statue', 'monolith', 'carved', 'ruin', 'exoplanet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'sandstone_amber', 'jade_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        statueHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.1, max: 3.2, step: 0.2 },
        relicTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasHaloAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Star Idol', values: { colorway: 'obsidian_cyan', accentColor: '', statueHeight: 2.6, relicTier: 2, hasHaloAndCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Waystone', values: { colorway: 'obsidian_cyan', accentColor: '', statueHeight: 2.1, relicTier: 1, hasHaloAndCrystals: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sovereign Monolith', values: { colorway: 'sandstone_amber', accentColor: '', statueHeight: 3.2, relicTier: 3, hasHaloAndCrystals: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Night Shrine', values: { colorway: 'jade_magenta', accentColor: '#00E5FF', statueHeight: 2.6, relicTier: 3, hasHaloAndCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Pillar Totem', values: { colorway: 'sandstone_amber', accentColor: '#FF9E2C', statueHeight: 2.8, relicTier: 2, hasHaloAndCrystals: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['exoplanet_crystal_cluster', 'alien_obelisk_beacon', 'bioluminescent_spore_tree', 'alien_ruin_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'sandstone_amber', 'jade_magenta'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const statueHeight = clamp(options.statueHeight, 2.1, 3.2, 2.6);
    const relicTier = clampInt(options.relicTier, 1, 3, 2);
    const hasHaloAndCrystals = options.hasHaloAndCrystals !== undefined ? Boolean(options.hasHaloAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, statueHeight, relicTier, hasHaloAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: {
            stone: '#48505E', trim: '#636D7E', alloy: '#B89B5E',
            flora: '#3B8C78', crystal: '#5CE6FF', glow: '#00E5FF', decalBg: '#2E3440'
        },
        sandstone_amber: {
            stone: '#8C7458', trim: '#A88E6E', alloy: '#C99846',
            flora: '#6B8C46', crystal: '#FFB84D', glow: '#FF9E2C', decalBg: '#5C4936'
        },
        jade_magenta: {
            stone: '#3E5C54', trim: '#56786E', alloy: '#C4A468',
            flora: '#7A4C8C', crystal: '#FF6B9D', glow: '#FF3B6B', decalBg: '#293D38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hRatio = statueHeight / 2.6;
    const L = strictLayout({
        S,
        relicTier,
        plinthW: 2.24 * S,
        plinthH: 0.28 * S,
        plinthD: 2.08 * S,
        tier2W: 1.66 * S,
        tier2H: 0.24 * S,
        tier2D: 1.52 * S,
        collarH: 0.16 * S,
        torsoW: 1.04 * S,
        torsoH: 1.18 * hRatio * S,
        torsoD: 0.78 * S,
        neckH: 0.14 * S,
        headW: 0.82 * S,
        headH: 0.92 * hRatio * S,
        headD: 0.72 * S,
        rCore: 0.145 * S,
        rEye: 0.088 * S,
        rHalo: 0.76 * S,
        rPillar: 0.13 * S
    });

    const tier2BaseY = L.plinthH - 0.02 * S;
    const collarBaseY = tier2BaseY + L.tier2H - 0.02 * S;
    const torsoBaseY = collarBaseY + L.collarH - 0.03 * S;
    const torsoTopY = torsoBaseY + L.torsoH;
    const headCenterY = torsoTopY + L.neckH + L.headH * 0.44;
    const crownTopY = headCenterY + L.headH * 0.68;
    const coreY = torsoBaseY + L.torsoH * 0.56;
    const coreZ = L.torsoD * 0.46 + 0.08 * S;

    const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.03,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoBottom: 0.62,
        aoTop: 1.02
    });
    const matTrim = makeMat('mat_statue_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.78,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matAlloy = makeMat('mat_statue_alloy', 'metal_hardware', {
        color: pal.alloy,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matFlora = makeMat('mat_statue_flora', 'organic_skin', {
        color: pal.flora,
        roughness: 0.48,
        metalness: 0.04,
        microKind: 'scales'
    });
    const matCrystal = makeMat('mat_statue_crystal', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.12,
        metalness: 0.18,
        hdrClearcoat: 0.85,
        transparent: true,
        opacity: 0.84,
        depthWrite: false
    });
    const matGlow = makeMat('mat_statue_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    const matGlyphDecal = makeCanvasDecal('mat_statue_glyphs', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.decalBg,
            primaryColor: pal.alloy,
            accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.024;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.moveTo(w * 0.22, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        roughness: 0.42,
        metalness: 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
        if (matByName.mat_statue_trim) matByName.mat_statue_trim.color.set(p.trim);
        if (matByName.mat_statue_alloy) matByName.mat_statue_alloy.color.set(p.alloy);
        if (matByName.mat_statue_flora) matByName.mat_statue_flora.color.set(p.flora);
        if (matByName.mat_statue_crystal) matByName.mat_statue_crystal.color.set(p.crystal);
        if (matByName.mat_statue_glow) {
            matByName.mat_statue_glow.color.set(g);
            setDayEmissive(matByName.mat_statue_glow, g, 0.34);
            setNightEmissive(matByName.mat_statue_glow, g, 1.55);
        }
        if (matByName.mat_statue_glyphs) {
            setDayEmissive(matByName.mat_statue_glyphs, g, 0.14);
            setNightEmissive(matByName.mat_statue_glyphs, g, 0.95);
        }
    });

    // --- 1. Stepped Basalt Plinth & Pedestal Collar ---
    const plinthBase = markNamedPart(makeMesh(
        'statue_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.35, 0.92)),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTier2 = markNamedPart(makeMesh(
        'statue_plinth_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.05 * S, 2, 2.4, 0.90)),
        matTrim
    ));
    plinthTier2.position.set(0, tier2BaseY + L.tier2H * 0.5, 0);
    animGroup.add(plinthTier2);

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.64 * S, 0],
        [0.60 * S, 0.06 * S],
        [0.54 * S, 0.11 * S],
        [0.56 * S, L.collarH],
        [0, L.collarH]
    ], 8));
    const altarCollar = markNamedPart(makeMesh('statue_altar_collar', collarGeo, matStone));
    altarCollar.position.set(0, collarBaseY, 0);
    altarCollar.rotation.y = Math.PI / 8;
    animGroup.add(altarCollar);

    const alloyRingGeo = makeLatheProfile([
        [0, 0],
        [0.62 * S, 0],
        [0.65 * S, 0.025 * S],
        [0.62 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 8);
    const alloyCollarRing = makeMesh('statue_alloy_ring', alloyRingGeo, matAlloy);
    alloyCollarRing.position.set(0, collarBaseY + 0.04 * S, 0);
    alloyCollarRing.rotation.y = Math.PI / 8;
    animGroup.add(alloyCollarRing);

    // Front stepped altar stair lip (non-overlapping, clamped inside plinth)
    const frontStep = makeMesh(
        'statue_front_step',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.16 * S, 0.34 * S, 0.03 * S, 2, 2.45)),
        matTrim
    );
    frontStep.position.set(0, L.plinthH + 0.06 * S, L.tier2D * 0.5 + 0.08 * S);
    animGroup.add(frontStep);

    // --- 2. Primary Carved Alien Torso & Ceremonial Arms ---
    const torsoMesh = markNamedPart(makeMesh(
        'statue_torso_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.09 * S, 2, 2.30, 0.86)),
        matStone
    ));
    torsoMesh.position.set(0, torsoBaseY + L.torsoH * 0.5, 0);
    animGroup.add(torsoMesh);

    // Recessed chest shrine panel strictly proud of tapered front face
    const chestZWall = L.torsoD * 0.5 * (1 - 0.14 * 0.56);
    const chestPanel = markNamedPart(makeMesh(
        'statue_chest_alcove',
        makeRecessedPanel(0.54 * S, 0.56 * S, 0.18 * S, 0.075 * S, 0.10 * S, 0.02 * S),
        matTrim
    ));
    chestPanel.position.set(0, coreY, chestZWall + 0.06 * S);
    animGroup.add(chestPanel);

    mountSurfaceDecal('statue_chest_glyph_decal', chestPanel, matGlyphDecal, [0.34 * S, 0.34 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Folded alien ceremonial arms cradling the energy core
    const shoulderGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.05 }));
    const forearmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.56 * S, 0.22 * S, 0.045 * S, 2, 2.35, 0.88));
    const handGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.24 * S, 0.04 * S, 2, 2.4));
    const cuffGeo = makeRoundedBox(0.23 * S, 0.07 * S, 0.25 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sh = markNamedPart(makeMesh(`statue_shoulder_${tag}`, shoulderGeo, matTrim));
        sh.position.set(sgn * (L.torsoW * 0.52), torsoTopY - 0.16 * S, 0.02 * S);
        const arm = makeMesh(`statue_arm_${tag}`, forearmGeo, matStone);
        arm.position.set(sgn * (L.torsoW * 0.54), coreY + 0.04 * S, 0.16 * S);
        arm.rotation.set(-0.36, 0, sgn * 0.22);
        const cuff = makeMesh(`statue_wrist_cuff_${tag}`, cuffGeo, matAlloy);
        cuff.position.set(sgn * (L.torsoW * 0.38), coreY - 0.10 * S, coreZ - 0.09 * S);
        cuff.rotation.set(-0.32, sgn * 0.45, 0);
        const hand = makeMesh(`statue_hand_${tag}`, handGeo, matTrim);
        hand.position.set(sgn * (L.rCore + 0.12 * S), coreY - 0.08 * S, coreZ - 0.02 * S);
        hand.rotation.set(0.15, -sgn * 0.52, 0);
        animGroup.add(sh, arm, cuff, hand);
    }
    shoulderGeo.dispose(); forearmGeo.dispose(); handGeo.dispose(); cuffGeo.dispose();

    // --- 3. Energy Core Pivot (Zeroed Rest Pose + Autonomous Idle Spin/Bob) ---
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.7 }
    });
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.45],
        [L.rCore * 0.88, -L.rCore * 0.25],
        [L.rCore, 0.02 * S],
        [L.rCore * 0.78, L.rCore * 0.55],
        [0, L.rCore * 1.55]
    ], 6)));
    const coreCrystal = markNamedPart(makeMesh('statue_energy_core', coreCrystalGeo, matGlow));
    corePivot.add(coreCrystal);

    const coreShellGeo = makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.62],
        [L.rCore * 1.12, 0],
        [0, L.rCore * 1.72]
    ], 6));
    const coreShell = makeMesh('statue_core_glass_shell', coreShellGeo, matCrystal, false);
    corePivot.add(coreShell);

    // --- 4. Carved Alien Neck, Elongated Cranium, Triple Eyes & Crown Crest ---
    const neckMesh = makeMesh(
        'statue_neck_column',
        makeLatheProfile([[0, 0], [0.28 * S, 0], [0.23 * S, L.neckH * 0.55], [0.26 * S, L.neckH + 0.06 * S], [0, L.neckH + 0.06 * S]], 10),
        matTrim
    );
    neckMesh.position.set(0, torsoTopY - 0.03 * S, 0);
    animGroup.add(neckMesh);

    const craniumGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.headH * 0.48],
        [L.headW * 0.26, -L.headH * 0.44],
        [L.headW * 0.44, -L.headH * 0.14],
        [L.headW * 0.52, L.headH * 0.16],
        [L.headW * 0.46, L.headH * 0.42],
        [L.headW * 0.26, L.headH * 0.56],
        [0, L.headH * 0.62]
    ], 10, [1.0, 1.0, 0.88])));
    const headMesh = markNamedPart(makeMesh('statue_carved_head', craniumGeo, matStone));
    headMesh.position.set(0, headCenterY, 0);
    animGroup.add(headMesh);

    // Sweeping Alien Crown Crest (Beveled Extrude)
    const crestPts = [
        [-0.56 * S, -0.06 * S],
        [-0.44 * S, 0.36 * S],
        [-0.22 * S, 0.18 * S],
        [0, 0.48 * S],
        [0.22 * S, 0.18 * S],
        [0.44 * S, 0.36 * S],
        [0.56 * S, -0.06 * S],
        [0.34 * S, -0.14 * S],
        [0, -0.04 * S],
        [-0.34 * S, -0.14 * S]
    ];
    const crownCrest = markNamedPart(makeMesh(
        'statue_crown_crest',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.16 * S, 0.028 * S, { axis: 'z', cornerRadius: 0.03 * S })),
        matTrim
    ));
    crownCrest.position.set(0, headCenterY + L.headH * 0.26, -0.02 * S);
    animGroup.add(crownCrest);

    const crownFinial = makeMesh(
        'statue_crown_finial',
        bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.09 * S, 0.02 * S], [0.06 * S, 0.16 * S], [0, 0.26 * S]], 6)),
        matAlloy
    );
    crownFinial.position.set(0, headCenterY + L.headH * 0.60, -0.02 * S);
    animGroup.add(crownFinial);

    // Sculpted Alien Brow Ridge & Triple Glowing Eyes
    const browBar = makeMesh(
        'statue_brow_ridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.86, 0.11 * S, 0.18 * S, 0.03 * S, 2, 2.4)),
        matTrim
    );
    browBar.position.set(0, headCenterY + L.headH * 0.12, L.headD * 0.40);
    animGroup.add(browBar);

    const eyeBezelGeo = makeRoundedBox(L.rEye * 2.25, L.rEye * 1.15, 0.10 * S, 0.03 * S, 2, 2.4);
    const eyeCoreGeo = makeSmoothBlob(L.rEye * 0.72, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.65 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bezel = makeMesh(`statue_eye_socket_${tag}`, eyeBezelGeo, matAlloy);
        bezel.position.set(sgn * 0.175 * S, headCenterY + 0.02 * S, L.headD * 0.41);
        bezel.rotation.set(0, sgn * 0.24, sgn * 0.26);
        const eye = makeMesh(`statue_eye_glow_${tag}`, eyeCoreGeo, matGlow);
        eye.position.set(sgn * 0.18 * S, headCenterY + 0.02 * S, L.headD * 0.445);
        eye.rotation.set(0, sgn * 0.24, sgn * 0.26);
        animGroup.add(bezel, eye);
    }
    eyeBezelGeo.dispose(); eyeCoreGeo.dispose();

    // Central Third-Eye Forehead Gem
    const thirdEyeBezel = makeMesh(
        'statue_third_eye_bezel',
        makeLatheProfile([[0, 0], [0.085 * S, 0], [0.075 * S, 0.045 * S], [0, 0.045 * S]], 6),
        matAlloy
    );
    thirdEyeBezel.position.set(0, headCenterY + L.headH * 0.28, L.headD * 0.36);
    thirdEyeBezel.rotation.x = Math.PI * 0.5;
    const thirdEyeGem = makeMesh(
        'statue_third_eye_glow',
        makeFaceted(makeLatheProfile([[0, -0.05 * S], [0.052 * S, 0], [0, 0.06 * S]], 6)),
        matGlow
    );
    thirdEyeGem.position.set(0, headCenterY + L.headH * 0.28, L.headD * 0.405);
    thirdEyeGem.rotation.x = Math.PI * 0.5;
    animGroup.add(thirdEyeBezel, thirdEyeGem);

    // Carved Jaw/Chin Ventilator Slit
    const chinPlate = makeMesh(
        'statue_chin_carving',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.14 * S, 0.025 * S, 2, 2.45, 0.82)),
        matTrim
    );
    chinPlate.position.set(0, headCenterY - L.headH * 0.28, L.headD * 0.35);
    animGroup.add(chinPlate);

    // --- 5. Back-3/4 Polish: Sculpted Dorsal Spine Ridges & Rear Glyph Tablet ---
    const spineFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.22 * S, 0.03 * S, 2, 2.45, 0.78));
    for (let i = 0; i < 4; i++) {
        const fy = torsoBaseY + (0.24 + i * 0.22) * L.torsoH;
        const fin = makeMesh(`statue_dorsal_fin_${i + 1}`, spineFinGeo, i % 2 === 0 ? matTrim : matAlloy);
        fin.position.set(0, fy, -(L.torsoD * 0.46 + 0.03 * S));
        fin.rotation.x = -0.22;
        animGroup.add(fin);
    }
    spineFinGeo.dispose();

    const rearTablet = makeMesh(
        'statue_rear_glyph_tablet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.48 * S, 0.10 * S, 0.02 * S, 2, 2.45)),
        matTrim
    );
    rearTablet.position.set(0, torsoBaseY + 0.32 * S, -(L.torsoD * 0.46 + 0.04 * S));
    animGroup.add(rearTablet);
    mountSurfaceDecal('statue_rear_glyph_decal', rearTablet, matGlyphDecal, [0.42 * S, 0.34 * S], {
        face: '-z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // --- 6. Front Plinth Altar Plaque & Chunky Corner Rivets ---
    const frontPlaque = makeMesh(
        'statue_plinth_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.20 * S, 0.09 * S, 0.02 * S, 2, 2.5)),
        matAlloy
    );
    frontPlaque.position.set(0, L.plinthH * 0.54, L.plinthD * 0.5 + 0.01 * S);
    animGroup.add(frontPlaque);
    mountSurfaceDecal('statue_plinth_glyph_decal', frontPlaque, matGlyphDecal, [0.46 * S, 0.15 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rivetGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.042 * S, 0.03 * S], [0, 0.052 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rv = makeMesh(`statue_plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matAlloy);
            rv.position.set(sx * (L.tier2W * 0.42), tier2BaseY + L.tier2H - 0.005 * S, sz * (L.tier2D * 0.42));
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // --- 7. Hero Asymmetry: Bioluminescent Exoplanet Vine (Left) + Tilted Relic Tablet (Right) ---
    const vinePts = [
        [L.tier2W * 0.44, L.plinthH - 0.01 * S, 0.22 * S],
        [L.torsoW * 0.48, torsoBaseY + 0.18 * S, 0.24 * S],
        [L.torsoW * 0.56, torsoBaseY + 0.56 * S, 0.10 * S],
        [L.torsoW * 0.54, torsoTopY - 0.18 * S, -0.06 * S],
        [L.headW * 0.42, headCenterY - 0.18 * S, -0.10 * S]
    ];
    const vineMesh = markNamedPart(makeMesh(
        'statue_alien_vine',
        makeTaperedTube(vinePts, [0.052 * S, 0.044 * S, 0.038 * S, 0.030 * S, 0.018 * S], 16, 7),
        matFlora
    ));
    animGroup.add(vineMesh);

    const podGeo = makeSmoothBlob(0.085 * S, { wSeg: 9, hSeg: 7, amp: 0.10, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05 });
    for (const [pi, px, py, pz, sc] of [
        [1, L.tier2W * 0.44, L.plinthH + 0.06 * S, 0.26 * S, 1.15],
        [2, L.torsoW * 0.57, torsoBaseY + 0.58 * S, 0.14 * S, 0.92],
        [3, L.torsoW * 0.52, torsoTopY - 0.12 * S, -0.08 * S, 0.78]
    ]) {
        const pod = makeMesh(`statue_spore_pod_${pi}`, podGeo, pi === 2 ? matGlow : matFlora);
        pod.position.set(px, py, pz);
        pod.scale.setScalar(sc);
        animGroup.add(pod);
    }
    podGeo.dispose();

    const tiltedTablet = makeMesh(
        'statue_offering_tablet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.08 * S, 0.02 * S, 2, 2.4)),
        matTrim
    );
    tiltedTablet.position.set(-(L.tier2W * 0.48), L.plinthH + 0.19 * S, L.tier2D * 0.44);
    tiltedTablet.rotation.set(-0.24, 0.38, -0.08 + (rand() - 0.5) * 0.05);
    animGroup.add(tiltedTablet);

    // --- 8. Structure Knob: Relic Tier 2 & 3 (Brazier Pillars, Cheek Guards, Conduits) ---
    if (L.relicTier >= 2) {
        const pillarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPillar * 1.15, 0],
            [L.rPillar * 0.85, 0.16 * S],
            [L.rPillar * 0.78, 0.56 * S],
            [L.rPillar * 1.12, 0.68 * S],
            [L.rPillar * 0.96, 0.76 * S],
            [0, 0.76 * S]
        ], 6));
        const flameGemGeo = makeFaceted(makeLatheProfile([[0, 0], [0.075 * S, 0.06 * S], [0, 0.20 * S]], 6));
        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.22 * S, 0.025 * S, 2, 2.45));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.plinthW * 0.5 - L.rPillar * 1.45);
            const pz = L.plinthD * 0.5 - L.rPillar * 1.55;
            const pil = markNamedPart(makeMesh(`statue_brazier_pillar_${tag}`, pillarGeo, matStone));
            pil.position.set(px, L.plinthH - 0.02 * S, pz);
            const fg = makeMesh(`statue_brazier_glow_${tag}`, flameGemGeo, matGlow);
            fg.position.set(px, L.plinthH + 0.72 * S, pz);
            const cheek = makeMesh(`statue_cheek_plate_${tag}`, cheekGeo, matAlloy);
            cheek.position.set(sgn * (L.headW * 0.46), headCenterY - 0.06 * S, 0.08 * S);
            cheek.rotation.z = sgn * 0.14;
            animGroup.add(pil, fg, cheek);
        }
        pillarGeo.dispose(); flameGemGeo.dispose(); cheekGeo.dispose();
    }

    if (L.relicTier >= 3) {
        const obeliskGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 1.18 * S, 0.24 * S, 0.03 * S, 2, 2.5, 0.62));
        const obTipGeo = makeFaceted(makeLatheProfile([[0, 0], [0.09 * S, 0.04 * S], [0, 0.24 * S]], 4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ox = sgn * (L.plinthW * 0.5 - 0.22 * S);
            const oz = -(L.plinthD * 0.5 - 0.24 * S);
            const ob = markNamedPart(makeMesh(`statue_rear_obelisk_${tag}`, obeliskGeo, matTrim));
            ob.position.set(ox, L.plinthH + 0.56 * S, oz);
            const tip = makeMesh(`statue_obelisk_tip_${tag}`, obTipGeo, matGlow);
            tip.position.set(ox, L.plinthH + 1.13 * S, oz);
            animGroup.add(ob, tip);

            const condPts = [
                [sgn * (L.torsoW * 0.52), torsoTopY - 0.12 * S, 0.0],
                [sgn * (L.torsoW * 0.62), coreY + 0.24 * S, 0.22 * S],
                [sgn * (L.rCore + 0.08 * S), coreY + 0.04 * S, coreZ - 0.04 * S]
            ];
            const conduit = makeMesh(`statue_energy_conduit_${tag}`, makeTaperedTube(condPts, [0.032 * S, 0.028 * S, 0.024 * S], 12, 6), matAlloy);
            animGroup.add(conduit);
        }
        obeliskGeo.dispose(); obTipGeo.dispose();
    }

    // --- 9. Structure Knob: Ceremonial Bridged Halo Arc & Exoplanet Crystal Cluster ---
    if (hasHaloAndCrystals) {
        const haloPts = [];
        const haloSegs = 14;
        for (let i = 0; i <= haloSegs; i++) {
            const ang = -Math.PI * 0.68 + (i / haloSegs) * Math.PI * 1.36;
            haloPts.push([
                Math.sin(ang) * L.rHalo,
                headCenterY + 0.08 * S + Math.cos(ang) * L.rHalo,
                -0.28 * S
            ]);
        }
        const haloArc = markNamedPart(makeMesh(
            'statue_ceremonial_halo',
            makeTaperedTube(haloPts, [0.042 * S, 0.062 * S, 0.072 * S, 0.062 * S, 0.042 * S], 20, 8, { profile: 'd_trim', aspect: 1.25 }),
            matAlloy
        ));
        animGroup.add(haloArc);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `statue_halo_strut_${tag}`,
                [sgn * (L.torsoW * 0.42), torsoTopY - 0.10 * S, -0.10 * S],
                [sgn * (L.rHalo * 0.84), headCenterY - 0.28 * S, -0.28 * S],
                0.036 * S,
                matAlloy,
                { parent: animGroup, embed: 0.03 * S }
            );
        }

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.10 * S, 0.04 * S],
            [0.085 * S, 0.36 * S],
            [0, 0.52 * S]
        ], 5)));
        const crystalPlacements = [
            [1, -0.78 * S, -0.18 * S, 1.05, 0.14, 0.24],
            [2, -0.66 * S, -0.34 * S, 0.72, -0.18, 0.34],
            [3, 0.76 * S, -0.22 * S, 0.92, 0.12, -0.22],
            [4, 0.64 * S, -0.38 * S, 0.64, -0.15, -0.32]
        ];
        for (const [ci, cx, cz, sc, rx, rz] of crystalPlacements) {
            const cMesh = makeMesh(`statue_exo_crystal_${ci}`, shardGeo, ci % 2 === 1 ? matCrystal : matGlow);
            cMesh.position.set(cx, L.plinthH - 0.02 * S, cz);
            cMesh.scale.setScalar(sc);
            cMesh.rotation.set(rx, ci * 0.9, rz);
            animGroup.add(cMesh);
        }
        shardGeo.dispose();
    }

    // --- 10. Mandatory Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, crownTopY + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('core_socket', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['pickup', 'vfx_status'],
        provides: 'vfx_status'
    });

    addAutoCollider([plinthBase, plinthTier2], {
        name: 'col_statue_plinth',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider([torsoMesh, headMesh, crownCrest], {
        name: 'col_statue_monolith',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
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