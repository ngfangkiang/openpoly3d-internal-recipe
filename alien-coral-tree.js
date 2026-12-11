// Asset: alien_coral_tree | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Vinyl-chibi bioluminescent exoplanet coral tree on a porous basalt reef plinth.
// Hybrid PBR shading with pulsing spore-pod cores, layered coral shelves, and 4-view detail.

export const meta = {
    id: 'alien_coral_tree',
    name: 'Alien Coral Tree',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'scenic_landmark', 'equippable_sockets'],
    sceneTags: ['tree', 'coral', 'alien', 'exoplanet', 'bioluminescent', 'flora', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_magenta', options: ['biolum_magenta', 'abyssal_cyan', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.2, step: 0.4 },
        canopyTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSporePods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Biolum Magenta Reef',
            values: { colorway: 'biolum_magenta', accentColor: '', trunkHeight: 4.8, canopyTiers: 3, hasSporePods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Coral Sapling',
            values: { colorway: 'biolum_magenta', accentColor: '', trunkHeight: 3.6, canopyTiers: 2, hasSporePods: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Abyssal Canopy',
            values: { colorway: 'abyssal_cyan', accentColor: '', trunkHeight: 6.2, canopyTiers: 4, hasSporePods: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Spore Bloom',
            values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', trunkHeight: 5.2, canopyTiers: 3, hasSporePods: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solar Amber Crown',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', trunkHeight: 4.4, canopyTiers: 4, hasSporePods: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_pod', 'biolum_fungal_arch', 'alien_research_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeImplicitBlob, makeBranchingTree, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_magenta', 'abyssal_cyan', 'solar_amber'], 'biolum_magenta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.6, 6.2, 4.8);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasSporePods = options.hasSporePods !== undefined ? Boolean(options.hasSporePods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopyTiers, hasSporePods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        biolum_magenta: {
            soil: '#3D3B4E', trunk: '#6B4E71', canopy: '#D94B8C',
            trim: '#F78FB3', moss: '#2E8B7A', metal: '#7E8FA6',
            bulb: '#B8F2FF', glow: '#FF3B9A'
        },
        abyssal_cyan: {
            soil: '#2F3B4C', trunk: '#3E5C76', canopy: '#249EA0',
            trim: '#7CE8E8', moss: '#4F6D9A', metal: '#8FA4B8',
            bulb: '#C4F7FF', glow: '#00E5FF'
        },
        solar_amber: {
            soil: '#463A38', trunk: '#7A5448', canopy: '#E06D3B',
            trim: '#F7B267', moss: '#4C8565', metal: '#B89B72',
            bulb: '#FFE9B8', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_magenta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 2.15 * S,
        plinthH: 0.36 * S,
        rSoilCap: 1.88 * S,
        soilCapH: 0.12 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.44 * S,
        rCanopyBase: 1.18 * S,
        canopyTiers,
        hasSporePods,
        rPod: 0.16 * S,
        podStemLen: 0.42 * S,
        monolithW: 0.46 * S,
        monolithH: 0.78 * S,
        monolithD: 0.22 * S
    });

    const matSoil = makeMat('mat_coral_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrunk = makeMat('mat_coral_trunk', 'organic_skin', {
        color: pal.trunk, roughness: 0.72, metalness: 0.04,
        microKind: 'bark', aoMode: 'warm'
    });
    const matCanopy = makeMat('mat_coral_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.46, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.64, aoTop: 1.04
    });
    const matTrim = makeMat('mat_coral_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.06,
        aoMode: 'warm'
    });
    const matMoss = makeMat('mat_coral_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.84, metalness: 0.02,
        aoMode: 'cool'
    });
    const matMetal = makeMat('mat_coral_mineral_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBulb = makeMat('mat_coral_spore_glass', 'glass_clear', {
        color: pal.bulb, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_coral_biolum_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.24] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_magenta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coral_soil) matByName.mat_coral_soil.color.set(p.soil);
        if (matByName.mat_coral_trunk) matByName.mat_coral_trunk.color.set(p.trunk);
        if (matByName.mat_coral_canopy) matByName.mat_coral_canopy.color.set(p.canopy);
        if (matByName.mat_coral_trim) matByName.mat_coral_trim.color.set(p.trim);
        if (matByName.mat_coral_moss) matByName.mat_coral_moss.color.set(p.moss);
        if (matByName.mat_coral_mineral_ring) matByName.mat_coral_mineral_ring.color.set(p.metal);
        if (matByName.mat_coral_spore_glass) matByName.mat_coral_spore_glass.color.set(p.bulb);
        if (matByName.mat_coral_biolum_core) {
            matByName.mat_coral_biolum_core.color.set(g);
            setDayEmissive(matByName.mat_coral_biolum_core, g, 0.28);
            setNightEmissive(matByName.mat_coral_biolum_core, g, 1.55);
        }
    });

    // 1. Stepped miniature exoplanet basalt plinth
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.94, L.plinthH * 0.82],
        [L.rPlinth * 0.86, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('alien_coral_plinth', makeLatheProfile(plinthPts, 20, [1.05, 1, 0.96], 42), matSoil));
    animGroup.add(plinthMesh);

    const soilCapPts = [
        [0, 0],
        [L.rSoilCap * 0.98, 0],
        [L.rSoilCap * 0.94, L.soilCapH * 0.65],
        [L.rSoilCap * 0.80, L.soilCapH],
        [0, L.soilCapH]
    ];
    const soilCap = makeMesh('alien_regolith_mound', makeLatheProfile(soilCapPts, 18, [1.02, 1, 0.98], 40), matMoss);
    soilCap.position.set(0, L.plinthH - 0.015 * S, 0);
    animGroup.add(soilCap);

    const deckY = L.plinthH + L.soilCapH - 0.02 * S;

    // 2. Porous reef boulders via makeImplicitBlob (strictly inside plinth footprint)
    const reefGeoA = makeImplicitBlob([
        { op: 'add', a: [-0.26 * S, 0.14 * S, 0], b: [0.22 * S, 0.22 * S, 0.08 * S], r: 0.24 * S },
        { op: 'add', pos: [0.06 * S, 0.34 * S, -0.06 * S], r: 0.20 * S },
        { op: 'sub', pos: [-0.04 * S, 0.26 * S, 0.14 * S], r: 0.11 * S },
        { op: 'sub', pos: [0.16 * S, 0.18 * S, -0.12 * S], r: 0.09 * S }
    ], { resolution: 18, blend: 0.10 * S, noiseAmp: 0.024 * S, seed: seed + 11 });
    const reefBoulderA = markNamedPart(makeMesh('coral_reef_boulder_l', reefGeoA, matSoil));
    reefBoulderA.position.set(-1.08 * S, L.plinthH - 0.04 * S, 0.64 * S);
    reefBoulderA.rotation.y = 0.45;
    animGroup.add(reefBoulderA);

    const reefGeoB = makeImplicitBlob([
        { op: 'add', a: [-0.18 * S, 0.12 * S, -0.10 * S], b: [0.24 * S, 0.20 * S, 0.12 * S], r: 0.22 * S },
        { op: 'add', pos: [-0.08 * S, 0.30 * S, 0.04 * S], r: 0.17 * S },
        { op: 'sub', pos: [0.08 * S, 0.22 * S, 0.14 * S], r: 0.09 * S }
    ], { resolution: 18, blend: 0.09 * S, noiseAmp: 0.022 * S, seed: seed + 23 });
    const reefBoulderB = makeMesh('coral_reef_boulder_b', reefGeoB, matSoil);
    reefBoulderB.position.set(0.88 * S, L.plinthH - 0.04 * S, -0.96 * S);
    reefBoulderB.rotation.y = -0.82;
    animGroup.add(reefBoulderB);

    // 3. Branching coral trunk with 1.65x root flare + sculptural buttress root arches
    const treeRes = makeBranchingTree('alien_coral_trunk', matTrunk, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.10,
        seed: seed + 3
    });
    treeRes.group.position.set(0, deckY - 0.06 * S, 0);
    markNamedPart(treeRes.trunkMesh);
    animGroup.add(treeRes.group);

    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2 + 0.38;
        const cA = Math.cos(ang), sA = Math.sin(ang);
        const rootPts = [
            [cA * L.rTrunkBase * 0.42, deckY + L.trunkH * 0.20, sA * L.rTrunkBase * 0.42],
            [cA * L.rTrunkBase * 1.45, deckY + L.trunkH * 0.11, sA * L.rTrunkBase * 1.45],
            [cA * L.rTrunkBase * 2.25, deckY + 0.06 * S, sA * L.rTrunkBase * 2.25],
            [cA * L.rTrunkBase * 2.55, deckY - 0.05 * S, sA * L.rTrunkBase * 2.55]
        ];
        const rootArch = makeMesh(
            `coral_root_buttress_${ri + 1}`,
            makeTaperedTube(rootPts, [0.16 * S, 0.13 * S, 0.10 * S, 0.08 * S], 10, 8),
            matTrunk
        );
        animGroup.add(rootArch);
    }

    // Fossilized mineral collar hugging lower trunk
    const collarPts = [
        [0, 0],
        [L.rTrunkBase * 1.18, 0],
        [L.rTrunkBase * 1.24, 0.09 * S],
        [L.rTrunkBase * 1.12, 0.18 * S],
        [0, 0.18 * S]
    ];
    const trunkCollar = makeMesh('coral_trunk_mineral_collar', makeLatheProfile(collarPts, 16, null, 38), matMetal);
    trunkCollar.position.set(0, deckY + L.trunkH * 0.24, 0);
    trunkCollar.rotation.z = 0.08;
    animGroup.add(trunkCollar);

    // 4. Layered coral fan shelves & vinyl-chibi polyp clusters across canopyTiers
    const shelfAnchors = [];
    const saucerProfile = (rOuter, thick) => [
        [0, 0],
        [rOuter * 0.34, 0.01 * S],
        [rOuter * 0.78, thick * 0.42],
        [rOuter, thick * 0.78],
        [rOuter * 0.92, thick],
        [rOuter * 0.48, thick * 0.68],
        [0, thick * 0.48]
    ];

    const tipCount = treeRes.branchTips.length;
    const shelfCount = Math.max(4, Math.min(tipCount, L.canopyTiers * 2 + 2));
    for (let si = 0; si < shelfCount; si++) {
        const tip = treeRes.branchTips[si % tipCount];
        const tierIdx = si % L.canopyTiers;
        const tierFrac = L.canopyTiers > 1 ? tierIdx / (L.canopyTiers - 1) : 0.5;
        const rShelf = L.rCanopyBase * (0.76 - tierFrac * 0.18) * (0.90 + rand() * 0.20);
        const shelfH = rShelf * 0.34;

        const wx = tip.pos[0];
        const wy = deckY - 0.06 * S + tip.pos[1];
        const wz = tip.pos[2];

        const shelfGeo = makeSmoothBlob(rShelf, {
            wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.6,
            scaleX: 1.14, scaleY: 0.36, scaleZ: 1.06, seed: seed + 100 + si * 7
        });
        const shelfMesh = makeMesh(`coral_canopy_shelf_${si + 1}`, shelfGeo, matCanopy);
        shelfMesh.position.set(wx, wy + shelfH * 0.22, wz);
        shelfMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        if (si === 0) markNamedPart(shelfMesh);
        animGroup.add(shelfMesh);

        // Ruffled coral gill rim tucked cleanly under each shelf
        const rimGeo = makeLatheProfile(saucerProfile(rShelf * 0.92, shelfH * 0.75), 16, [1.08, 1, 1.02], 45);
        const rimMesh = makeMesh(`coral_shelf_rim_${si + 1}`, rimGeo, matTrim);
        rimMesh.position.set(wx, wy - shelfH * 0.16, wz);
        rimMesh.rotation.copy(shelfMesh.rotation);
        animGroup.add(rimMesh);

        // Bioluminescent polyp crown node embedded on upper shelf surface
        const polypGeo = makeSmoothBlob(rShelf * 0.22, {
            wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.1, scaleY: 0.62, scaleZ: 1.1, seed: seed + 200 + si
        });
        const polyp = makeMesh(`coral_polyp_node_${si + 1}`, polypGeo, matGlow, false);
        polyp.position.set(wx, wy + shelfH * 0.52, wz);
        animGroup.add(polyp);

        shelfAnchors.push({ x: wx, y: wy - shelfH * 0.08, z: wz, rShelf });
    }

    // Extra upper canopy tier ring when canopyTiers >= 3 for rich vertical hierarchy
    const crownCenterY = deckY - 0.06 * S + treeRes.canopyCenter[1] + L.trunkH * 0.20;
    const crownX = treeRes.canopyCenter[0];
    const crownZ = treeRes.canopyCenter[2];

    const crownAntlerGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], r: 0.54 * S },
        { op: 'add', a: [0, 0.18 * S, 0], b: [0.58 * S, 0.76 * S, 0.22 * S], r: 0.22 * S },
        { op: 'add', a: [0, 0.18 * S, 0], b: [-0.52 * S, 0.84 * S, -0.18 * S], r: 0.20 * S },
        { op: 'add', a: [0, 0.20 * S, 0], b: [0.12 * S, 0.92 * S, -0.48 * S], r: 0.19 * S },
        { op: 'sub', pos: [0, 0.44 * S, 0.06 * S], r: 0.26 * S }
    ], { resolution: 20, blend: 0.14 * S, noiseAmp: 0.025 * S, seed: seed + 301 });
    const crownMesh = markNamedPart(makeMesh('alien_coral_crown', crownAntlerGeo, matCanopy));
    crownMesh.position.set(crownX, crownCenterY, crownZ);
    animGroup.add(crownMesh);

    const crownCore = makeMesh('coral_crown_biolum_orb', makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.06 }), matGlow, false);
    crownCore.position.set(crownX, crownCenterY + 0.34 * S, crownZ + 0.04 * S);
    animGroup.add(crownCore);

    // 5. Hero asymmetric focal accents: leaning side coral bough + faceted exoplanet crystal cluster + rune monolith
    const sideBoughPts = [
        [0.14 * S, deckY + L.trunkH * 0.44, -0.06 * S],
        [0.72 * S, deckY + L.trunkH * 0.50, -0.28 * S],
        [1.22 * S, deckY + L.trunkH * 0.46, -0.46 * S],
        [1.46 * S, deckY + L.trunkH * 0.56, -0.52 * S]
    ];
    const sideBough = markNamedPart(makeMesh(
        'coral_asymmetric_bough',
        makeTaperedTube(sideBoughPts, [0.15 * S, 0.11 * S, 0.09 * S, 0.12 * S], 12, 8),
        matTrunk
    ));
    animGroup.add(sideBough);

    const tideCupPts = [
        [0, 0], [0.18 * S, 0], [0.36 * S, 0.14 * S], [0.32 * S, 0.24 * S], [0.20 * S, 0.14 * S], [0, 0.12 * S]
    ];
    const tideCup = makeMesh('coral_tide_cup', makeLatheProfile(tideCupPts, 14, null, 36), matTrim);
    tideCup.position.set(1.46 * S, deckY + L.trunkH * 0.54, -0.52 * S);
    animGroup.add(tideCup);

    const tideOrb = makeMesh('coral_tide_cup_glow', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.05 }), matGlow, false);
    tideOrb.position.set(1.46 * S, deckY + L.trunkH * 0.54 + 0.14 * S, -0.52 * S);
    animGroup.add(tideOrb);

    // Faceted crystal cluster on -X / +Z plinth quadrant (strictly inside plinth)
    const crystalProfile = (rC, hC) => [
        [0, 0], [rC * 0.85, 0], [rC, hC * 0.68], [0, hC]
    ];
    const crystalSpecs = [
        { name: 'exoplanet_crystal_main', r: 0.14 * S, h: 0.66 * S, pos: [-0.94 * S, deckY - 0.03 * S, 0.96 * S], rot: [0.14, 0.3, 0.18] },
        { name: 'exoplanet_crystal_sub_1', r: 0.10 * S, h: 0.44 * S, pos: [-1.14 * S, deckY - 0.03 * S, 0.82 * S], rot: [-0.12, 1.1, 0.28] },
        { name: 'exoplanet_crystal_sub_2', r: 0.09 * S, h: 0.36 * S, pos: [-0.78 * S, deckY - 0.03 * S, 1.10 * S], rot: [0.22, -0.5, -0.14] }
    ];
    for (const c of crystalSpecs) {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile(c.r, c.h), 6)));
        const cMesh = makeMesh(c.name, cGeo, matGlow, false);
        cMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
        cMesh.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
        if (c.name === 'exoplanet_crystal_main') markNamedPart(cMesh);
        animGroup.add(cMesh);
    }

    // Alien xenobiology survey monolith tablet + 512px decal on +X / +Z plinth apron
    const monolith = markNamedPart(makeMesh(
        'coral_glyph_monolith',
        bakeConvexEdgeHighlight(makeRoundedBox(L.monolithW, L.monolithH, L.monolithD, 0.04 * S, 2, 2.4, 0.84)),
        matSoil
    ));
    monolith.position.set(0.96 * S, deckY + L.monolithH * 0.44, 0.98 * S);
    monolith.rotation.y = -0.42;
    animGroup.add(monolith);

    const glyphMat = makeCanvasDecal('mat_coral_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.soil, primaryColor: pal.trim, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('coral_monolith_glyph', monolith, glyphMat, [L.monolithW * 0.72, L.monolithH * 0.68], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Structure toggle: Hanging bioluminescent spore pods + ground polyp buds
    if (L.hasSporePods) {
        const podCount = Math.min(4, shelfAnchors.length);
        const capPts = [
            [0, 0], [L.rPod * 0.82, 0], [L.rPod * 0.96, 0.06 * S], [L.rPod * 0.56, 0.12 * S], [0, 0.12 * S]
        ];
        const capGeo = makeLatheProfile(capPts, 12, null, 40);
        const bulbGeo = makeSmoothBlob(L.rPod, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.92, scaleY: 1.24, scaleZ: 0.92, seed: seed + 401 });
        const coreGeo = makeSmoothBlob(L.rPod * 0.54, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.90, scaleY: 1.15, scaleZ: 0.90, seed: seed + 405 });

        for (let pi = 0; pi < podCount; pi++) {
            const anc = shelfAnchors[pi];
            const hangY = anc.y - L.podStemLen;
            makeStrutBetween(
                `spore_pod_stem_${pi + 1}`,
                [anc.x, anc.y + 0.06 * S, anc.z],
                [anc.x, hangY + L.rPod * 0.85, anc.z],
                [0.032 * S, 0.022 * S],
                matTrunk,
                { parent: animGroup, embed: 0.03 * S }
            );
            const podCap = makeMesh(`spore_pod_collar_${pi + 1}`, capGeo, matMetal);
            podCap.position.set(anc.x, hangY + L.rPod * 0.72, anc.z);

            const podCore = makeMesh(`spore_pod_core_${pi + 1}`, coreGeo, matGlow, false);
            podCore.position.set(anc.x, hangY, anc.z);

            const podBulb = makeMesh(`spore_pod_bulb_${pi + 1}`, bulbGeo, matBulb, false);
            podBulb.position.set(anc.x, hangY, anc.z);
            if (pi === 0) markNamedPart(podBulb);

            animGroup.add(podCap, podCore, podBulb);
        }
        capGeo.dispose(); bulbGeo.dispose(); coreGeo.dispose();

        // Ground-level miniature coral polyp buds nestled inside plinth
        const budGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15, seed: seed + 420 });
        for (const [bi, bx, bz] of [
            [1, 0.42 * S, 1.12 * S],
            [2, -0.62 * S, -1.04 * S],
            [3, 1.18 * S, -0.18 * S]
        ]) {
            const bud = makeMesh(`ground_coral_bud_${bi}`, budGeo, matTrim);
            bud.position.set(bx, deckY + 0.05 * S, bz);
            animGroup.add(bud);
        }
        budGeo.dispose();
    }

    // 7. Ground velvet-moss cushions for 360-degree diorama richness
    const mossGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.32, scaleY: 0.48, scaleZ: 1.12, seed: seed + 501 });
    for (const [mi, mx, mz, ry] of [
        [1, -0.32 * S, 1.24 * S, 0.2],
        [2, 1.16 * S, 0.34 * S, 1.3],
        [3, -1.12 * S, -0.52 * S, 2.4],
        [4, 0.18 * S, -1.26 * S, 0.8]
    ]) {
        const cushion = makeMesh(`alien_moss_cushion_${mi}`, mossGeo, matMoss);
        cushion.position.set(mx, deckY + 0.04 * S, mz);
        cushion.rotation.y = ry;
        animGroup.add(cushion);
    }
    mossGeo.dispose();

    // 8. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, deckY, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [crownX, crownCenterY + 0.88 * S, crownZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_coral_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.rPlinth * 0.95, L.plinthH * 0.55, L.rPlinth * 0.92],
        layer: 'terrain'
    });
    addAutoCollider(animGroup, { name: 'col_coral_tree', type: 'box', parentNode: animGroup, layer: 'foliage' });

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