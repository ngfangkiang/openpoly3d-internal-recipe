// Asset: alien_statue | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi exoplanet alien monolith statue on stepped basalt plinth with levitating core & halo rings.
// Supports 3 alien palettes, adjustable statue height, 0-3 orbiting halo rings, asymmetric offering crystals & night mode.

export const meta = {
    id: 'alien_statue',
    name: 'Exoplanet Alien Statue',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'statue', 'exoplanet', 'monolith', 'shrine', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'jade_amber', 'amethyst_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        statueHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        haloRings: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasOfferingCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Sentinel', values: { colorway: 'obsidian_cyan', accentColor: '', statueHeight: 4.4, haloRings: 2, hasOfferingCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Relic', values: { colorway: 'obsidian_cyan', accentColor: '', statueHeight: 3.6, haloRings: 0, hasOfferingCrystals: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Jade Idol', values: { colorway: 'jade_amber', accentColor: '', statueHeight: 5.2, haloRings: 3, hasOfferingCrystals: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Shrine', values: { colorway: 'amethyst_magenta', accentColor: '#FF3B6B', statueHeight: 4.8, haloRings: 3, hasOfferingCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solo Ring Monolith', values: { colorway: 'jade_amber', accentColor: '#FF9E2C', statueHeight: 4.0, haloRings: 1, hasOfferingCrystals: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_fungal_tree', 'alien_portal_arch', 'exoplanet_altar_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, mountPivotAtLocal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, inferWorldTerrainRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'jade_amber', 'amethyst_magenta'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const statueHeight = clamp(options.statueHeight, 3.6, 5.2, 4.4);
    const haloRings = clampInt(options.haloRings, 0, 3, 2);
    const hasOfferingCrystals = options.hasOfferingCrystals !== undefined ? Boolean(options.hasOfferingCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, statueHeight, haloRings, hasOfferingCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: {
            stone: '#48505E', plinth: '#343A46', skin: '#68768A', trim: '#C8A85A',
            flora: '#2D8A7B', eye: '#0E1420', glow: '#00E5FF', crystal: '#38F2FF'
        },
        jade_amber: {
            stone: '#42635A', plinth: '#2F4741', skin: '#5E8A7C', trim: '#D6A34B',
            flora: '#569E4A', eye: '#121B18', glow: '#FF9E2C', crystal: '#FFB84D'
        },
        amethyst_magenta: {
            stone: '#524468', plinth: '#392E4A', skin: '#746292', trim: '#C2B2D6',
            flora: '#3F7D8C', eye: '#160E24', glow: '#FF3B6B', crystal: '#FF6699'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hRatio = statueHeight / 4.4;
    const L = strictLayout({
        S,
        hRatio,
        plinthW: 2.75 * S,
        plinthD: 2.75 * S,
        plinthH1: 0.28 * S,
        plinthH2: 0.26 * S,
        pedW: 1.56 * S,
        pedD: 1.48 * S,
        pedH: 0.78 * S * hRatio,
        skirtH: 1.12 * S * hRatio,
        torsoW: 0.96 * S,
        torsoH: 0.74 * S * hRatio,
        torsoD: 0.68 * S,
        rHead: 0.44 * S,
        headH: 0.86 * S,
        rOrb: 0.19 * S,
        haloBaseR: 0.78 * S
    });

    const matPlinth = makeMat('mat_statue_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSkin = makeMat('mat_statue_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.46, metalness: 0.08
    });
    const matTrim = makeMat('mat_statue_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlora = makeMat('mat_statue_flora', 'primary_surface', {
        color: pal.flora, roughness: 0.78, metalness: 0.02
    });
    const matEye = makeMat('mat_statue_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.10, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matCore = makeMat('mat_statue_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_statue_crystal', 'emissive_core', {
        color: pal.crystal, roughness: 0.16, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_plinth) matByName.mat_statue_plinth.color.set(p.plinth);
        if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
        if (matByName.mat_statue_skin) matByName.mat_statue_skin.color.set(p.skin);
        if (matByName.mat_statue_trim) matByName.mat_statue_trim.color.set(p.trim);
        if (matByName.mat_statue_flora) matByName.mat_statue_flora.color.set(p.flora);
        if (matByName.mat_statue_eye) {
            matByName.mat_statue_eye.color.set(p.eye);
            setDayEmissive(matByName.mat_statue_eye, g, 0.12);
            setNightEmissive(matByName.mat_statue_eye, g, 0.55);
        }
        if (matByName.mat_statue_core) {
            matByName.mat_statue_core.color.set(g);
            setDayEmissive(matByName.mat_statue_core, g, 0.42);
            setNightEmissive(matByName.mat_statue_core, g, 1.55);
        }
        if (matByName.mat_statue_crystal) {
            matByName.mat_statue_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_statue_crystal, g, 0.28);
            setNightEmissive(matByName.mat_statue_crystal, g, 1.15);
        }
    });

    // 1. Stepped Alien Plinth & Altar Pedestal
    const plinthBase = markNamedPart(makeMesh(
        'alien_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.09 * S, 2, 2.4, 0.96),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthBase);

    const tier2W = L.plinthW - 0.36 * S;
    const tier2D = L.plinthD - 0.36 * S;
    const tier2BaseY = L.plinthH1 - 0.015 * S;
    const plinthTier2 = markNamedPart(makeMesh(
        'alien_plinth_tier2',
        makeRoundedBox(tier2W, L.plinthH2, tier2D, 0.07 * S, 2, 2.45, 0.94),
        matStone
    ));
    plinthTier2.position.set(0, tier2BaseY + L.plinthH2 * 0.5, 0);
    animGroup.add(plinthTier2);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.32 * S, 0.24 * S, 0.035 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const clampMesh = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matTrim);
            clampMesh.position.set(sx * (tier2W * 0.45), tier2BaseY + L.plinthH2 * 0.42, sz * (tier2D * 0.45));
            clampMesh.rotation.y = Math.PI * 0.25;
            animGroup.add(clampMesh);
        }
    }
    clampGeo.dispose();

    const frontStep = makeMesh('plinth_front_step', makeRoundedBox(1.16 * S, 0.16 * S, 0.46 * S, 0.04 * S, 2, 2.4), matStone);
    frontStep.position.set(0, L.plinthH1 + 0.06 * S, tier2D * 0.5 + 0.12 * S);
    animGroup.add(frontStep);

    const stepGlyphBar = makeMesh('plinth_step_glow', makeRoundedBox(0.76 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.5), matCore, false);
    stepGlyphBar.position.set(0, L.plinthH1 + 0.09 * S, tier2D * 0.5 + 0.34 * S);
    animGroup.add(stepGlyphBar);

    const pedBaseY = tier2BaseY + L.plinthH2 - 0.02 * S;
    const altarPedestal = markNamedPart(makeMesh(
        'alien_altar_pedestal',
        makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.08 * S, 2, 2.45, 0.88),
        matPlinth
    ));
    altarPedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(altarPedestal);

    const pedCapY = pedBaseY + L.pedH - 0.02 * S;
    const pedCap = makeMesh('altar_cap_collar', makeRoundedBox(L.pedW * 0.96, 0.12 * S, L.pedD * 0.96, 0.03 * S, 2, 2.5), matTrim);
    pedCap.position.set(0, pedCapY + 0.06 * S, 0);
    animGroup.add(pedCap);

    // Front recessed alien glyph tablet + 512px canvas decals (front & back)
    const frontTablet = markNamedPart(makeMesh(
        'altar_front_tablet',
        makeRecessedPanel(0.78 * S, 0.52 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S),
        matTrim
    ));
    frontTablet.position.set(0, pedBaseY + L.pedH * 0.52, L.pedD * 0.47 + 0.03 * S);
    animGroup.add(frontTablet);

    const glyphDecalMat = makeCanvasDecal('mat_statue_tablet', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#1E2530', primaryColor: pal.trim, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.66, h * 0.46);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.lineTo(w * 0.34, h * 0.46);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('EXO-IX', w * 0.5, h * 0.90, w * 0.76);
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });
    mountSurfaceDecal('altar_front_glyph_decal', frontTablet, glyphDecalMat, [0.58 * S, 0.34 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });
    mountSurfaceDecal('altar_back_glyph_decal', altarPedestal, glyphDecalMat, [0.54 * S, 0.42 * S], {
        face: '-z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 2. Sculpted Alien Sentinel Lower Robe & Helical Conduit Ribbon
    const skirtBaseY = pedCapY + 0.10 * S;
    const skirtPairs = [
        [0, 0],
        [0.56 * S, 0],
        [0.58 * S, 0.10 * S],
        [0.48 * S, L.skirtH * 0.38],
        [0.40 * S, L.skirtH * 0.76],
        [0.44 * S, L.skirtH],
        [0, L.skirtH]
    ];
    const skirtMesh = markNamedPart(makeMesh(
        'alien_robe_skirt',
        makeLatheProfile(skirtPairs, lodSeg(16, 10), [1.06, 1.0, 0.86], 42),
        matStone
    ));
    skirtMesh.position.set(0, skirtBaseY, 0);
    animGroup.add(skirtMesh);

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (0.55 - 0.14 * t) * S,
        skirtBaseY + 0.08 * S,
        skirtBaseY + L.skirtH - 0.08 * S,
        { turns: 1.5, samples: 40, thickness: 0.042 * S, width: 0.075 * S, embed: 0.015 * S, startDeg: 30, profile: 'strap' }
    );
    const skirtRibbon = makeMesh('alien_robe_ribbon', ribbonGeo, matTrim);
    animGroup.add(skirtRibbon);

    const waistY = skirtBaseY + L.skirtH - 0.03 * S;
    const waistRing = makeMesh('alien_waist_ring', makeRoundedBox(0.88 * S, 0.14 * S, 0.72 * S, 0.04 * S, 2, 2.4), matTrim);
    waistRing.position.set(0, waistY + 0.05 * S, 0);
    animGroup.add(waistRing);

    const waistGem = makeMesh('alien_waist_gem', makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.65 })), matCore, false);
    waistGem.position.set(0, waistY + 0.05 * S, 0.36 * S);
    animGroup.add(waistGem);

    // 3. Upper Torso, Dorsal Collar Crest, Spine Plates & Sculpted Arms
    const torsoBaseY = waistY + 0.08 * S;
    const torsoMesh = markNamedPart(makeMesh(
        'alien_torso',
        makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.14 * S, 2, 2.35, 1.12),
        matStone
    ));
    torsoMesh.position.set(0, torsoBaseY + L.torsoH * 0.5, 0);
    animGroup.add(torsoMesh);

    const chestPlate = makeMesh('alien_chest_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.16 * S, 0.04 * S, 2, 2.5, 1.1)), matTrim);
    chestPlate.position.set(0, torsoBaseY + L.torsoH * 0.56, L.torsoD * 0.46);
    animGroup.add(chestPlate);

    const chestCore = makeMesh('alien_chest_rune', makeRoundedBox(0.14 * S, 0.24 * S, 0.06 * S, 0.02 * S, 1, 2.5), matCore, false);
    chestCore.position.set(0, torsoBaseY + L.torsoH * 0.56, L.torsoD * 0.53);
    animGroup.add(chestCore);

    // Sweeping dorsal high collar behind shoulders & head (iconic front & back silhouette)
    const collarPts = [
        [-0.56 * S, 0],
        [-0.72 * S, 0.56 * S],
        [-0.44 * S, 1.16 * S],
        [0, 1.32 * S],
        [0.44 * S, 1.16 * S],
        [0.72 * S, 0.56 * S],
        [0.56 * S, 0]
    ];
    const dorsalCollar = markNamedPart(makeMesh(
        'alien_dorsal_collar',
        makeBeveledExtrude(collarPts, 0.14 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.05 * S }),
        matPlinth
    ));
    dorsalCollar.position.set(0, torsoBaseY + L.torsoH * 0.35, -L.torsoD * 0.44);
    dorsalCollar.rotation.x = -0.16;
    animGroup.add(dorsalCollar);

    // Back-3/4 sculpted dorsal vertebrae plates
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.18 * S, 0.035 * S, 1, 2.5, 0.85));
    for (let k = 0; k < 4; k++) {
        const sp = makeMesh(`alien_spine_plate_${k + 1}`, spineGeo, matTrim);
        sp.position.set(0, skirtBaseY + L.skirtH * (0.35 + k * 0.24), -(0.40 - k * 0.015) * S);
        sp.rotation.x = 0.22;
        animGroup.add(sp);
    }
    spineGeo.dispose();

    // Sculpted shoulders, meditative cradling arms & hands
    const shoulderY = torsoBaseY + L.torsoH * 0.78;
    const coreCenterY = torsoBaseY + L.torsoH * 0.48;
    const coreCenterZ = L.torsoD * 0.5 + 0.38 * S;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const pauldron = makeMesh(`alien_pauldron_${sideTag}`, makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.05 }), matTrim);
        pauldron.position.set(sgn * (L.torsoW * 0.54), shoulderY + 0.04 * S, 0);
        pauldron.rotation.z = -sgn * 0.22;
        animGroup.add(pauldron);

        const armPts = [
            [sgn * (L.torsoW * 0.52), shoulderY - 0.02 * S, 0.02 * S],
            [sgn * (L.torsoW * 0.64), torsoBaseY + L.torsoH * 0.36, 0.18 * S],
            [sgn * 0.32 * S, coreCenterY - 0.10 * S, coreCenterZ - 0.04 * S]
        ];
        const armMesh = markNamedPart(makeMesh(
            `alien_arm_${sideTag}`,
            makeTaperedTube(armPts, [0.14 * S, 0.115 * S, 0.095 * S], 14, 10),
            matSkin
        ));
        animGroup.add(armMesh);

        const cuffMesh = makeMesh(`alien_wrist_cuff_${sideTag}`, makeRoundedBox(0.18 * S, 0.12 * S, 0.18 * S, 0.03 * S, 1, 2.5), matTrim);
        cuffMesh.position.set(sgn * 0.36 * S, coreCenterY - 0.08 * S, coreCenterZ - 0.08 * S);
        cuffMesh.rotation.y = -sgn * 0.45;
        animGroup.add(cuffMesh);

        const handMesh = makeMesh(`alien_hand_${sideTag}`, makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.72, scaleY: 1.12, scaleZ: 1.32 }), matSkin);
        handMesh.position.set(sgn * 0.25 * S, coreCenterY - 0.09 * S, coreCenterZ + 0.04 * S);
        handMesh.rotation.set(0.18, -sgn * 0.35, sgn * 0.25);
        animGroup.add(handMesh);
    }

    // Levitating Energy Orb cradled between hands (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, coreCenterZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 1.1 }
    });
    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rOrb, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.92 })), 0.14);
    const coreOrb = markNamedPart(makeMesh('alien_energy_orb', orbGeo, matCore, false));
    coreOrb.userData.allowFloat = true;
    corePivot.add(coreOrb);

    const orbRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        orbRingPts.push([Math.cos(a) * (L.rOrb + 0.07 * S), Math.sin(a) * 0.06 * S, Math.sin(a) * (L.rOrb + 0.07 * S)]);
    }
    const orbRing = makeMesh('alien_orb_ring', makeTaperedTube(orbRingPts, 0.022 * S, 18, 8, { closed: true }), matTrim);
    orbRing.rotation.set(0.45, 0, 0.32);
    orbRing.userData.allowFloat = true;
    corePivot.add(orbRing);

    // 4. Sculpted Vinyl-Chibi Alien Head, Tri-Eyes & Cranial Horns
    const neckY = torsoBaseY + L.torsoH - 0.03 * S;
    const neckCollar = makeMesh('alien_neck_collar', makeLatheProfile([[0, 0], [0.28 * S, 0], [0.22 * S, 0.18 * S], [0.24 * S, 0.24 * S], [0, 0.24 * S]], 12), matTrim);
    neckCollar.position.set(0, neckY, 0);
    animGroup.add(neckCollar);

    const headCenterY = neckY + 0.20 * S + L.headH * 0.44;
    const headPairs = [
        [0, -L.headH * 0.48],
        [0.14 * S, -L.headH * 0.44],
        [0.29 * S, -L.headH * 0.18],
        [L.rHead, L.headH * 0.14],
        [L.rHead * 0.94, L.headH * 0.36],
        [0.24 * S, L.headH * 0.50],
        [0, L.headH * 0.54]
    ];
    const headMesh = markNamedPart(makeMesh(
        'alien_head',
        makeLatheProfile(headPairs, lodSeg(18, 12), [0.92, 1.0, 1.08], 55),
        matSkin
    ));
    headMesh.position.set(0, headCenterY, 0.03 * S);
    animGroup.add(headMesh);

    // Large tilted almond alien eyes + third-eye forehead gem
    const eyeGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.52 });
    for (const sgn of [-1, 1]) {
        const eyeMesh = makeMesh(`alien_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matEye, false);
        eyeMesh.position.set(sgn * 0.18 * S, headCenterY - 0.03 * S, 0.40 * S);
        eyeMesh.rotation.set(0.08, sgn * 0.38, sgn * 0.34);
        animGroup.add(eyeMesh);
    }
    eyeGeo.dispose();

    const thirdEye = makeMesh('alien_third_eye', makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.62, scaleY: 1.48, scaleZ: 0.55 }), matCore, false);
    thirdEye.position.set(0, headCenterY + 0.16 * S, 0.44 * S);
    thirdEye.rotation.x = -0.18;
    animGroup.add(thirdEye);

    const browCrest = makeMesh('alien_crown_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.34 * S, 0.48 * S, 0.03 * S, 2, 2.5, 0.78)), matTrim);
    browCrest.position.set(0, headCenterY + L.headH * 0.42, -0.02 * S);
    browCrest.rotation.x = -0.22;
    animGroup.add(browCrest);

    // Twin swept alien cranial horns framing the head
    for (const sgn of [-1, 1]) {
        const hornPts = [
            [sgn * 0.28 * S, headCenterY + 0.14 * S, 0.04 * S],
            [sgn * 0.56 * S, headCenterY + 0.38 * S, -0.12 * S],
            [sgn * 0.44 * S, headCenterY + 0.74 * S, -0.24 * S]
        ];
        const horn = makeMesh(`alien_horn_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hornPts, [0.09 * S, 0.062 * S, 0.022 * S], 12, 8), matTrim);
        animGroup.add(horn);
    }

    // 5. Structure Knob 1: Levitating Celestial Halo Rings (beacon_core_pivot)
    const haloCenterY = headCenterY + 0.10 * S;
    const haloPivot = mountPivotAtLocal('beacon_core_pivot', animGroup, [0, haloCenterY, -0.18 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.6 }
    });
    if (haloRings > 0) {
        const ringTilts = [
            [0.14, 0, 0.06],
            [-0.22, 0.35, -0.18],
            [0.30, -0.40, 0.26]
        ];
        for (let r = 0; r < haloRings; r++) {
            const rHalo = L.haloBaseR + r * 0.22 * S;
            const ringPts = [];
            const segs = lodSeg(24, 14);
            for (let i = 0; i < segs; i++) {
                const a = (i / segs) * Math.PI * 2;
                ringPts.push([Math.cos(a) * rHalo, Math.sin(a) * rHalo, 0]);
            }
            const ringMat = r === 1 ? matCore : matTrim;
            const ringMesh = markNamedPart(makeMesh(
                `alien_halo_ring_${r + 1}`,
                makeTaperedTube(ringPts, (r === 1 ? 0.026 : 0.036) * S, segs, 8, { closed: true, profile: 'd_trim' }),
                ringMat,
                r !== 1
            ));
            ringMesh.rotation.set(ringTilts[r][0], ringTilts[r][1], ringTilts[r][2]);
            ringMesh.userData.allowFloat = true;
            haloPivot.add(ringMesh);
        }
        const shardGeo = makeFaceted(makeSmoothBlob(0.075 * S, { wSeg: 6, hSeg: 5, amp: 0.04, scaleX: 0.65, scaleY: 1.65, scaleZ: 0.65 }));
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rOrbit = L.haloBaseR + (haloRings - 1) * 0.22 * S + 0.14 * S;
            const shard = makeMesh(`alien_halo_shard_${k + 1}`, shardGeo, matCrystal, false);
            shard.position.set(Math.cos(ang) * rOrbit, Math.sin(ang) * rOrbit, 0);
            shard.rotation.z = ang - Math.PI * 0.5;
            shard.userData.allowFloat = true;
            haloPivot.add(shard);
        }
        shardGeo.dispose();
    }

    // 6. Structure Knob 2: Asymmetric Exoplanet Crystals, Censer & Flora Pads
    if (hasOfferingCrystals) {
        const plinthTopY = tier2BaseY + L.plinthH2;
        const crystalSpecs = [
            { name: 'exo_crystal_1', x: -0.94 * S, z: 0.84 * S, h: 0.78 * S, r: 0.13 * S, rx: 0.16, rz: 0.22 },
            { name: 'exo_crystal_2', x: -1.06 * S, z: 0.62 * S, h: 0.52 * S, r: 0.095 * S, rx: -0.14, rz: 0.30 },
            { name: 'exo_crystal_3', x: 0.96 * S, z: -0.82 * S, h: 0.68 * S, r: 0.12 * S, rx: -0.18, rz: -0.20 },
            { name: 'exo_crystal_4', x: 0.80 * S, z: -0.96 * S, h: 0.44 * S, r: 0.085 * S, rx: -0.24, rz: -0.10 }
        ];
        for (const c of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [c.r, 0.06 * S], [c.r * 0.92, c.h * 0.68], [0, c.h]
            ], 6)), 0.16);
            const cMesh = makeMesh(c.name, cGeo, matCrystal, false);
            cMesh.position.set(c.x, plinthTopY - 0.05 * S, c.z);
            cMesh.rotation.set(c.rx, rand() * Math.PI, c.rz);
            animGroup.add(cMesh);
        }

        // Asymmetric ritual censer pedestal on front-left (+X, +Z) plinth corner
        const censerX = 0.92 * S;
        const censerZ = 0.86 * S;
        const censerPed = markNamedPart(makeMesh('alien_censer_pedestal', makeRoundedBox(0.38 * S, 0.44 * S, 0.38 * S, 0.04 * S, 2, 2.5, 0.84), matPlinth));
        censerPed.position.set(censerX, plinthTopY + 0.20 * S, censerZ);
        animGroup.add(censerPed);

        const censerBowl = makeMesh('alien_censer_bowl', makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.22 * S, 0.12 * S], [0.18 * S, 0.18 * S], [0, 0.14 * S]
        ], 10), matTrim);
        censerBowl.position.set(censerX, plinthTopY + 0.40 * S, censerZ);
        animGroup.add(censerBowl);

        const censerSpore = makeMesh('alien_censer_spore', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08 }), matCore, false);
        censerSpore.position.set(censerX, plinthTopY + 0.56 * S, censerZ);
        animGroup.add(censerSpore);

        // Grounded exoplanet moss/fungus pads embedded on plinth corners
        const padGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.3, scaleY: 0.45, scaleZ: 1.15 });
        for (const [idx, px, pz] of [[1, -0.84 * S, -0.82 * S], [2, -0.78 * S, 0.94 * S]]) {
            const pad = makeMesh(`exo_flora_pad_${idx}`, padGeo, matFlora);
            pad.position.set(px, plinthTopY + 0.02 * S, pz);
            pad.rotation.y = rand() * Math.PI * 2;
            animGroup.add(pad);
        }
        padGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH1 + 0.14 * S, tier2D * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, headCenterY + L.headH * 0.56, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('offering_slot', animGroup, [0, pedCapY + 0.12 * S, L.pedD * 0.36], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });

    addAutoCollider([plinthBase, plinthTier2, altarPedestal], { name: 'col_statue_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([skirtMesh, torsoMesh, headMesh, dorsalCollar], { name: 'col_statue_body', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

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