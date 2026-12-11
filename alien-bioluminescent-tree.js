// Asset: alien_bioluminescent_tree | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi bioluminescent alien tree with flared branching trunk, layered cloud-puff canopies, helical glow vine, and crystal monolith plinth.

export const meta = {
    id: 'alien_bioluminescent_tree',
    name: 'Alien Bioluminescent Tree',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'bioluminescent_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'tree', 'exoplanet', 'bioluminescent', 'flora', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nebula_violet', options: ['nebula_violet', 'emerald_xenon', 'crimson_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.4, step: 0.5 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasSporeLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nebula Violet Tree', values: { colorway: 'nebula_violet', accentColor: '', trunkHeight: 4.4, canopyTiers: 4, hasSporeLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Xenon Sapling', values: { colorway: 'emerald_xenon', accentColor: '', trunkHeight: 3.4, canopyTiers: 3, hasSporeLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Canopy Spire', values: { colorway: 'nebula_violet', accentColor: '#00E5FF', trunkHeight: 5.4, canopyTiers: 5, hasSporeLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Spore Bloom', values: { colorway: 'crimson_spore', accentColor: '#FF3B6B', trunkHeight: 4.4, canopyTiers: 5, hasSporeLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Sparse Crown', values: { colorway: 'emerald_xenon', accentColor: '#00E5FF', trunkHeight: 4.9, canopyTiers: 3, hasSporeLanterns: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_pod', 'alien_hover_beacon', 'exoplanet_research_outpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight, makeTaperedTube,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nebula_violet', 'emerald_xenon', 'crimson_spore'], 'nebula_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.4, 5.4, 4.4);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasSporeLanterns = options.hasSporeLanterns !== undefined ? Boolean(options.hasSporeLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopyTiers, hasSporeLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nebula_violet: {
            bark: '#4D3B5E', canopy: '#6E4BC4', gill: '#382757', moss: '#3B6F78',
            rock: '#4B5263', band: '#8E9BB0', crystal: '#7C5CFF', glow: '#00E5FF', fernBase: '#285B66', fernTip: '#5EF2D6'
        },
        emerald_xenon: {
            bark: '#3E4A4B', canopy: '#2F9E78', gill: '#1E5447', moss: '#4C7A52',
            rock: '#525B64', band: '#B8C4D0', crystal: '#3EE6A8', glow: '#7CFF6B', fernBase: '#1F5C4A', fernTip: '#7CFF9E'
        },
        crimson_spore: {
            bark: '#543844', canopy: '#C93B6B', gill: '#6B203D', moss: '#5C4B66',
            rock: '#574E59', band: '#D4A24C', crystal: '#FF5C8A', glow: '#FF9E2C', fernBase: '#592340', fernTip: '#FF85A1'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nebula_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.34 * S,
        rPlinthBot: 2.05 * S,
        rPlinthTop: 1.72 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.44 * S,
        canopyTiers,
        hasSporeLanterns,
        rCanopyMain: 1.38 * S,
        canopySpread: 1.15 * S
    });

    const matRock = makeMat('mat_alien_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_alien_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoMode: 'cool'
    });
    const matBark = makeMat('mat_alien_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.82, metalness: 0.04, microKind: 'bark'
    });
    const matCanopy = makeMat('mat_alien_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.44, metalness: 0.06, aoBottom: 0.56, aoTop: 1.04
    });
    const matGill = makeMat('mat_alien_gill', 'secondary_trim', {
        color: pal.gill, roughness: 0.56, metalness: 0.05
    });
    const matBand = makeMat('mat_alien_band', 'metal_hardware', {
        color: pal.band, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_alien_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matGlow = makeMat('mat_alien_biolum', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.84, 1.16] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 17, baseColor: pal.fernBase, tipColor: pal.fernTip });
    const matFern = makeMat('mat_alien_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.52, metalness: 0.04, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nebula_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_rock) matByName.mat_alien_rock.color.set(p.rock);
        if (matByName.mat_alien_moss) matByName.mat_alien_moss.color.set(p.moss);
        if (matByName.mat_alien_bark) matByName.mat_alien_bark.color.set(p.bark);
        if (matByName.mat_alien_canopy) matByName.mat_alien_canopy.color.set(p.canopy);
        if (matByName.mat_alien_gill) matByName.mat_alien_gill.color.set(p.gill);
        if (matByName.mat_alien_band) matByName.mat_alien_band.color.set(p.band);
        if (matByName.mat_alien_crystal) {
            matByName.mat_alien_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_alien_crystal, g, 0.14);
            setNightEmissive(matByName.mat_alien_crystal, g, 0.65);
        }
        if (matByName.mat_alien_biolum) {
            matByName.mat_alien_biolum.color.set(g);
            setDayEmissive(matByName.mat_alien_biolum, g, 0.38);
            setNightEmissive(matByName.mat_alien_biolum, g, 1.65);
        }
    });

    // 1. Stepped Miniature Diorama Plinth (Basalt Base + Alien Moss Cap)
    const plinthBaseGeo = makeLatheProfile([
        [0, 0], [L.rPlinthBot * 0.94, 0], [L.rPlinthBot, L.plinthH * 0.28],
        [L.rPlinthBot * 0.95, L.plinthH * 0.72], [L.rPlinthTop, L.plinthH * 0.78], [0, L.plinthH * 0.78]
    ], 24);
    const plinthBase = markNamedPart(makeMesh('alien_plinth_base', plinthBaseGeo, matRock));
    animGroup.add(plinthBase);

    const plinthMossGeo = makeLatheProfile([
        [0, L.plinthH * 0.72], [L.rPlinthTop * 0.98, L.plinthH * 0.74], [L.rPlinthTop * 1.03, L.plinthH * 0.92],
        [L.rPlinthTop * 0.88, L.plinthH * 1.04], [L.rPlinthTop * 0.42, L.plinthH * 1.12], [0, L.plinthH * 1.14]
    ], 24);
    const plinthMoss = markNamedPart(makeMesh('alien_plinth_moss', plinthMossGeo, matMoss));
    animGroup.add(plinthMoss);

    const plinthSurfaceY = L.plinthH * 1.02;

    // 2. Flared Branching Alien Trunk
    const tree = makeBranchingTree('alien_tree_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.14,
        seed: 42
    });
    tree.group.position.set(0, plinthSurfaceY - 0.08 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // 3. Sculpted Buttress Root Ridges + Bioluminescent Sap Nodes
    for (let i = 0; i < 4; i++) {
        const ang = i * (Math.PI * 0.5) + 0.35 + (rand() - 0.5) * 0.18;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rootPts = [
            [c * L.rTrunkBase * 0.62, plinthSurfaceY + 0.72 * S, s * L.rTrunkBase * 0.62],
            [c * L.rTrunkBase * 1.32, plinthSurfaceY + 0.34 * S, s * L.rTrunkBase * 1.32],
            [c * L.rTrunkBase * 2.15, plinthSurfaceY - 0.04 * S, s * L.rTrunkBase * 2.15]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.16 * S, 0.13 * S, 0.06 * S], 10, 8, { capEnds: true });
        animGroup.add(makeMesh(`alien_root_buttress_${i + 1}`, rootGeo, matBark));

        const sapGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.75, scaleZ: 1.1, seed: 10 + i });
        const sap = makeMesh(`alien_root_sap_${i + 1}`, sapGeo, matGlow, false);
        sap.position.set(c * L.rTrunkBase * 1.48, plinthSurfaceY + 0.14 * S, s * L.rTrunkBase * 1.48);
        animGroup.add(sap);
    }

    // 4. Helical Bioluminescent Vine + Bio-Mineral Collar Rings Wrapping Trunk
    const vineY0 = plinthSurfaceY + 0.38 * S;
    const vineY1 = plinthSurfaceY + L.trunkH * 0.66;
    const evalTrunkRadiusAtY = (y, t) => L.rTrunkBase * (1.28 - 0.54 * t);
    const vineGeo = wrapRibbonOnSurface(evalTrunkRadiusAtY, vineY0, vineY1, {
        turns: 1.65, samples: 34, thickness: 0.045 * S, width: 0.09 * S, embed: 0.014 * S, startDeg: 25, profile: 'round'
    });
    const vineMesh = markNamedPart(makeMesh('alien_biolum_vine', vineGeo, matGlow, false));
    animGroup.add(vineMesh);

    const collarY = plinthSurfaceY + L.trunkH * 0.34;
    const rCollar = evalTrunkRadiusAtY(collarY, 0.34) + 0.045 * S;
    const collarGeo = makeLatheProfile([
        [rCollar * 0.78, -0.06 * S], [rCollar, -0.045 * S], [rCollar * 1.05, 0],
        [rCollar, 0.045 * S], [rCollar * 0.78, 0.06 * S], [rCollar * 0.78, -0.06 * S]
    ], 20);
    const collarMesh = markNamedPart(makeMesh('alien_trunk_collar', collarGeo, matBand));
    collarMesh.position.set(0.03 * S, collarY, 0.02 * S);
    collarMesh.rotation.set(0.06, 0, -0.08);
    animGroup.add(collarMesh);

    // 5. Layered Cloud-Puff Alien Canopies + Under-Gill Discs (3 to 5 Tiers)
    const treeOffsetY = plinthSurfaceY - 0.08 * S;
    const tips = (tree.branchTips || []).slice();
    const crownBaseY = treeOffsetY + L.trunkH * 0.94;
    const canopyCenters = [];

    const tierConfigs = [
        { pos: [0.06 * S, crownBaseY + 0.42 * S, 0.04 * S], rad: L.rCanopyMain * 1.02, sy: 0.56, tilt: [0.04, 0, -0.05] },
        { pos: [L.canopySpread * 0.86, crownBaseY - 0.28 * S, L.canopySpread * 0.46], rad: L.rCanopyMain * 0.78, sy: 0.54, tilt: [0.12, 0.3, -0.14] },
        { pos: [-L.canopySpread * 0.84, crownBaseY - 0.16 * S, L.canopySpread * 0.42], rad: L.rCanopyMain * 0.74, sy: 0.55, tilt: [0.10, -0.4, 0.16] },
        { pos: [-L.canopySpread * 0.42, crownBaseY - 0.34 * S, -L.canopySpread * 0.88], rad: L.rCanopyMain * 0.76, sy: 0.54, tilt: [-0.14, 0.2, 0.10] },
        { pos: [L.canopySpread * 0.52, crownBaseY + 0.10 * S, -L.canopySpread * 0.74], rad: L.rCanopyMain * 0.66, sy: 0.58, tilt: [-0.12, -0.25, -0.12] }
    ];

    for (let i = 0; i < L.canopyTiers; i++) {
        const cfg = tierConfigs[i];
        let cx = cfg.pos[0], cy = cfg.pos[1], cz = cfg.pos[2];
        if (i > 0 && tips[i - 1]) {
            const tp = tips[i - 1].pos;
            cx = tp[0] * 0.62 + cx * 0.38;
            cy = (tp[1] + treeOffsetY) * 0.55 + cy * 0.45;
            cz = tp[2] * 0.62 + cz * 0.38;
        }
        canopyCenters.push({ x: cx, y: cy, z: cz, r: cfg.rad, sy: cfg.sy });

        const capGeo = makeSmoothBlob(cfg.rad, {
            wSeg: 16, hSeg: 12, amp: 0.11, freq: 2.6, scaleX: 1.12, scaleY: cfg.sy, scaleZ: 1.08, seed: 31 + i * 7
        });
        const capMesh = markNamedPart(makeMesh(`alien_canopy_tier_${i + 1}`, capGeo, matCanopy));
        capMesh.position.set(cx, cy, cz);
        capMesh.rotation.set(cfg.tilt[0], cfg.tilt[1], cfg.tilt[2]);
        animGroup.add(capMesh);

        const rGill = cfg.rad * 0.84;
        const gillGeo = makeLatheProfile([
            [0, -0.14 * S], [rGill * 0.48, -0.12 * S], [rGill * 0.92, -0.02 * S],
            [rGill, 0.06 * S], [rGill * 0.52, 0.08 * S], [0, 0.08 * S]
        ], 18);
        const gillMesh = makeMesh(`alien_canopy_gill_${i + 1}`, gillGeo, matGill);
        gillMesh.position.set(cx, cy - cfg.rad * cfg.sy * 0.46, cz);
        gillMesh.rotation.set(cfg.tilt[0], cfg.tilt[1], cfg.tilt[2]);
        animGroup.add(gillMesh);

        // Bioluminescent crown crest node on top of canopy cap for top-down richness
        const crestGeo = makeSmoothBlob(cfg.rad * 0.22, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.52, scaleZ: 1.1, seed: 71 + i });
        const crestMesh = makeMesh(`alien_canopy_crest_${i + 1}`, crestGeo, matGlow, false);
        crestMesh.position.set(cx, cy + cfg.rad * cfg.sy * 0.78, cz);
        animGroup.add(crestMesh);

        // Solid connecting branch strut from trunk upper shoulder into canopy underside if distant
        if (i > 0) {
            const shoulderY = treeOffsetY + L.trunkH * 0.70;
            const bridgePts = [
                [0, shoulderY, 0],
                [cx * 0.55, (shoulderY + cy) * 0.52, cz * 0.55],
                [cx, cy - cfg.rad * cfg.sy * 0.25, cz]
            ];
            const bridgeGeo = makeTaperedTube(bridgePts, [0.16 * S, 0.12 * S, 0.09 * S], 10, 8, { capEnds: true });
            animGroup.add(makeMesh(`alien_branch_bridge_${i + 1}`, bridgeGeo, matBark));
        }
    }

    // 6. Hero Asymmetric Porous Alien Boulder + Crystal Outcrop (Clamped inside Plinth)
    const rockX = 0.98 * S, rockZ = -0.62 * S;
    const porousRockRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], r: 0.42 * S },
        { op: 'add', pos: [0.24 * S, 0.14 * S, 0.18 * S], r: 0.28 * S },
        { op: 'add', pos: [-0.18 * S, 0.34 * S, -0.14 * S], r: 0.24 * S },
        { op: 'sub', pos: [0.10 * S, 0.36 * S, 0.22 * S], r: 0.16 * S }
    ], { resolution: 16, blend: 0.16 * S, noiseAmp: 0.025 * S, seed: 19 });
    const porousRockGeo = bakeConvexEdgeHighlight(makeFaceted(porousRockRaw));
    const porousRock = markNamedPart(makeMesh('alien_porous_boulder', porousRockGeo, matRock));
    porousRock.position.set(rockX, plinthSurfaceY - 0.06 * S, rockZ);
    animGroup.add(porousRock);

    // 7. Front-Left Alien Glyph Waystone with 512px Canvas Decal
    const stoneX = -0.96 * S, stoneZ = 0.78 * S;
    const waystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.86 * S, 0.28 * S, 0.05 * S, 2, 2.35, 0.86));
    const waystone = markNamedPart(makeMesh('alien_glyph_waystone', waystoneGeo, matRock));
    waystone.position.set(stoneX, plinthSurfaceY + 0.36 * S, stoneZ);
    waystone.rotation.set(-0.06, 0.52, 0.05);
    animGroup.add(waystone);

    const glyphDecalMat = makeCanvasDecal('mat_alien_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.rock, primaryColor: glowHex, accentColor: pal.canopy
        });
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.1 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });
    mountSurfaceDecal('alien_waystone_rune', waystone, glyphDecalMat, [0.36 * S, 0.52 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: waystone
    });

    // 8. Grounded Understory Alien Fern Clumps (Clamped inside Plinth Radius)
    const fernPositions = [
        [0.82 * S, 0.88 * S, 0.4],
        [-1.08 * S, -0.46 * S, 2.1],
        [0.18 * S, -1.12 * S, 3.8]
    ];
    for (let f = 0; f < fernPositions.length; f++) {
        const [fx, fz, fry] = fernPositions[f];
        const fern = makeGroundFoliageClump(`alien_fern_clump_${f + 1}`, matFern, {
            blades: 6, width: 0.46 * S, height: 0.52 * S, tiltDeg: 36
        });
        fern.position.set(fx, plinthSurfaceY - 0.04 * S, fz);
        fern.rotation.y = fry;
        animGroup.add(fern);
    }

    // 9. Optional Structure Knob: Hanging Bioluminescent Spore Lanterns & Crystal Shards
    if (L.hasSporeLanterns) {
        const lanternCapGeo = makeLatheProfile([
            [0, 0.10 * S], [0.11 * S, 0.08 * S], [0.15 * S, 0], [0.06 * S, -0.02 * S], [0, -0.02 * S]
        ], 12);
        const lanternBulbGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.92, scaleY: 1.25, scaleZ: 0.92 });

        const lanternCount = Math.min(canopyCenters.length, 4);
        for (let k = 0; k < lanternCount; k++) {
            const c = canopyCenters[k];
            const ang = k * 1.65 + 0.5;
            const anchorR = c.r * 0.58;
            const lx = c.x + Math.cos(ang) * anchorR;
            const lz = c.z + Math.sin(ang) * anchorR;
            const topY = c.y - c.r * c.sy * 0.22;
            const dropLen = (0.58 + (k % 2) * 0.24) * S;
            const botY = topY - dropLen;

            const tendrilPts = [
                [lx, topY + 0.08 * S, lz],
                [lx + Math.cos(ang) * 0.06 * S, topY - dropLen * 0.5, lz + Math.sin(ang) * 0.06 * S],
                [lx, botY + 0.04 * S, lz]
            ];
            const tendrilGeo = makeTaperedTube(tendrilPts, [0.028 * S, 0.018 * S, 0.022 * S], 8, 6, { capEnds: true });
            animGroup.add(makeMesh(`alien_spore_tendril_${k + 1}`, tendrilGeo, matGill));

            const lCap = makeMesh(`alien_lantern_cap_${k + 1}`, lanternCapGeo, matBand);
            lCap.position.set(lx, botY + 0.02 * S, lz);
            const lBulb = markNamedPart(makeMesh(`alien_spore_lantern_${k + 1}`, lanternBulbGeo, matGlow, false));
            lBulb.position.set(lx, botY - 0.09 * S, lz);
            animGroup.add(lCap, lBulb);
        }
        lanternCapGeo.dispose();
        lanternBulbGeo.dispose();

        // Cluster of glowing exoplanet crystals sprouting beside the porous boulder
        const crystalSpecs = [
            { dx: 0.14 * S, dz: 0.26 * S, h: 0.72 * S, r: 0.11 * S, rx: 0.18, rz: -0.22 },
            { dx: -0.18 * S, dz: 0.30 * S, h: 0.52 * S, r: 0.085 * S, rx: 0.26, rz: 0.16 },
            { dx: 0.30 * S, dz: -0.06 * S, h: 0.44 * S, r: 0.075 * S, rx: -0.14, rz: -0.32 }
        ];
        for (let c = 0; c < crystalSpecs.length; c++) {
            const cs = crystalSpecs[c];
            const cryGeo = makeFaceted(makeLatheProfile([
                [0, 0], [cs.r * 0.85, 0], [cs.r, cs.h * 0.58], [cs.r * 0.42, cs.h * 0.86], [0, cs.h]
            ], 6));
            const cry = makeMesh(`alien_crystal_shard_${c + 1}`, cryGeo, matCrystal);
            cry.position.set(rockX + cs.dx, plinthSurfaceY - 0.04 * S, rockZ + cs.dz);
            cry.rotation.set(cs.rx, c * 0.9, cs.rz);
            animGroup.add(cry);
        }
    }

    // 10. Hardware Interface Sockets & Analytical Colliders
    const crownTop = canopyCenters[0];
    addSocket('front_entry', animGroup, [0, plinthSurfaceY, L.rPlinthTop * 0.86], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [crownTop.x, crownTop.y + crownTop.r * crownTop.sy * 0.92, crownTop.z], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    if (canopyCenters[1]) {
        const sideCap = canopyCenters[1];
        addSocket('familiar_perch', animGroup, [sideCap.x, sideCap.y + sideCap.r * sideCap.sy * 0.88, sideCap.z], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    }

    addAutoCollider(plinthBase, { name: 'col_alien_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_alien_trunk', type: 'capsule', parentNode: animGroup,
        center: [0, plinthSurfaceY + L.trunkH * 0.48, 0], radius: L.rTrunkBase * 1.15, height: L.trunkH * 0.92, axis: 'y', layer: 'foliage'
    });
    addCollider({
        name: 'col_alien_canopy', type: 'sphere', parentNode: animGroup,
        center: [crownTop.x, crownTop.y, crownTop.z], radius: L.rCanopyMain * 1.18, layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}