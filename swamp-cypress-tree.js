// Asset: swamp_cypress_tree | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Vinyl-chibi bayou bald cypress on a mossy marsh plinth with buttress roots, cypress knees, cloud-puff canopy, and hanging moss/lantern.

export const meta = {
    id: 'swamp_cypress_tree',
    name: 'Swamp Cypress Tree',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['diorama_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'swamp', 'cypress', 'marsh', 'nature', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'bayou_moss', options: ['bayou_moss', 'autumn_rust', 'twilight_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 6.2, step: 0.4 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasHangingMossAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bayou Moss Cypress', values: { season: 'bayou_moss', accentColor: '', trunkHeight: 4.8, foliageSpread: 1.0, hasHangingMossAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Marsh Sapling', values: { season: 'bayou_moss', accentColor: '', trunkHeight: 3.8, foliageSpread: 0.8, hasHangingMossAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Autumn Giant', values: { season: 'autumn_rust', accentColor: '', trunkHeight: 6.2, foliageSpread: 1.25, hasHangingMossAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Bog', values: { season: 'twilight_bog', accentColor: '#7DFF9E', trunkHeight: 5.2, foliageSpread: 1.05, hasHangingMossAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Cypress', values: { season: 'autumn_rust', accentColor: '#FF9E2C', trunkHeight: 4.4, foliageSpread: 1.15, hasHangingMossAndLantern: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['marsh_lantern_post', 'swamp_wooden_dock', 'bog_mushroom_cluster', 'bayou_wooden_skiff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['bayou_moss', 'autumn_rust', 'twilight_bog'], 'bayou_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.8, 6.2, 4.8);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const hasHangingMossAndLantern = options.hasHangingMossAndLantern !== undefined ? Boolean(options.hasHangingMossAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, hasHangingMossAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        bayou_moss: {
            bark: '#6A5341', soil: '#5C4B3B', stone: '#6D7675', water: '#2B6E68',
            foliage: '#3D7A4A', foliageHi: '#6AA654', moss: '#8FB06E', reed: '#5E8C4A',
            cattail: '#5B3A24', glow: '#FFAE38'
        },
        autumn_rust: {
            bark: '#6E4E3A', soil: '#634C38', stone: '#76746E', water: '#36655F',
            foliage: '#B65E2E', foliageHi: '#DC8B38', moss: '#A7A173', reed: '#8A8B45',
            cattail: '#57331E', glow: '#FF9E2C'
        },
        twilight_bog: {
            bark: '#4D4754', soil: '#3F424A', stone: '#5B6472', water: '#244F62',
            foliage: '#2B615A', foliageHi: '#458B78', moss: '#6B998E', reed: '#3D7366',
            cattail: '#45353B', glow: '#7DFF9E'
        }
    };
    const pal = PALETTES[season] || PALETTES.bayou_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 2.15 * S,
        plinthH: 0.28 * S,
        rWater: 1.92 * S,
        waterY: 0.285 * S,
        rMound: 1.28 * S,
        moundH: 0.34 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.44 * S,
        spread: foliageSpread * S,
        lanternX: 1.38 * S,
        lanternHookY: (trunkHeight * 0.56) * S,
        lanternZ: 0.52 * S,
        hasHangingMossAndLantern
    });

    const matBark = makeMat('mat_cypress_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_marsh_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02 });
    const matStone = makeMat('mat_marsh_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.04 });
    const matWater = makeMat('mat_marsh_water', 'glass_clear', { color: pal.water, roughness: 0.12, metalness: 0.14 });
    const matFoliage = makeMat('mat_cypress_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.72, metalness: 0.02, aoBottom: 0.58 });
    const matFoliageHi = makeMat('mat_cypress_foliage_hi', 'secondary_trim', { color: pal.foliageHi, roughness: 0.66, metalness: 0.02, aoBottom: 0.64 });
    const matMoss = makeMat('mat_spanish_moss', 'cloth_accent', { color: pal.moss, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCattail = makeMat('mat_marsh_cattail', 'wood_natural', { color: pal.cattail, roughness: 0.82, metalness: 0.02 });
    const matIron = makeMat('mat_lantern_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEFF7', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 41, baseColor: pal.foliage, tipColor: pal.foliageHi });
    const matFern = makeMat('mat_marsh_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.68, metalness: 0.02, aoBottom: 0.48
    });
    const matGlow = makeMat('mat_swamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.bayou_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cypress_bark) matByName.mat_cypress_bark.color.set(p.bark);
        if (matByName.mat_marsh_soil) matByName.mat_marsh_soil.color.set(p.soil);
        if (matByName.mat_marsh_stone) matByName.mat_marsh_stone.color.set(p.stone);
        if (matByName.mat_marsh_water) matByName.mat_marsh_water.color.set(p.water);
        if (matByName.mat_cypress_foliage) matByName.mat_cypress_foliage.color.set(p.foliage);
        if (matByName.mat_cypress_foliage_hi) matByName.mat_cypress_foliage_hi.color.set(p.foliageHi);
        if (matByName.mat_spanish_moss) matByName.mat_spanish_moss.color.set(p.moss);
        if (matByName.mat_marsh_cattail) matByName.mat_marsh_cattail.color.set(p.cattail);
        if (matByName.mat_swamp_glow) {
            matByName.mat_swamp_glow.color.set(g);
            setDayEmissive(matByName.mat_swamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_swamp_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Marsh Plinth + Glossy Swamp Water Lens + Mossy Root Hummock
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.85],
        [L.rPlinth * 0.91, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('marsh_plinth_base', plinthGeo, matSoil));
    animGroup.add(plinthMesh);

    const waterGeo = makeLatheProfile([
        [0, L.plinthH - 0.03 * S],
        [L.rWater, L.plinthH - 0.03 * S],
        [L.rWater * 0.98, L.waterY],
        [0, L.waterY]
    ], 24);
    const waterMesh = markNamedPart(makeMesh('marsh_water_pool', waterGeo, matWater));
    animGroup.add(waterMesh);

    const moundGeo = makeSmoothBlob(L.rMound, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.1, scaleX: 1.06, scaleY: 0.34, scaleZ: 0.98, seed: 19 });
    const moundMesh = markNamedPart(makeMesh('marsh_moss_mound', moundGeo, matFoliage));
    moundMesh.position.set(0, L.plinthH + 0.06 * S, 0);
    animGroup.add(moundMesh);

    // 2. Branching Flared-Root Cypress Trunk
    const tree = makeBranchingTree('cypress_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.85,
        branchCount: 5,
        subBranches: 2,
        lean: 0.05,
        seed: 107
    });
    tree.group.position.set(0, L.plinthH + 0.02 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // 3. Sculpted Buttress Root Flutes Sweeping into the Moss Hummock
    const buttressCount = 5;
    for (let i = 0; i < buttressCount; i++) {
        const ang = (i / buttressCount) * Math.PI * 2 + 0.32 + (rand() - 0.5) * 0.18;
        const reach = (0.98 + (i % 2) * 0.18) * S;
        const startH = L.plinthH + (1.05 + (i % 3) * 0.18) * S;
        const c = Math.cos(ang), sn = Math.sin(ang);
        const pts = [
            [c * L.rTrunkBase * 0.42, startH, sn * L.rTrunkBase * 0.42],
            [c * (L.rTrunkBase * 0.95), L.plinthH + 0.56 * S, sn * (L.rTrunkBase * 0.95)],
            [c * reach, L.plinthH + 0.16 * S, sn * reach],
            [c * (reach + 0.16 * S), L.plinthH - 0.02 * S, sn * (reach + 0.16 * S)]
        ];
        const bGeo = makeTaperedTube(pts, [0.11 * S, 0.19 * S, 0.14 * S, 0.07 * S], 10, 7, { profile: 'round', capEnds: true });
        const bMesh = makeMesh(`cypress_buttress_${i + 1}`, bGeo, matBark);
        animGroup.add(bMesh);
    }

    // 4. Iconic Rounded Cypress Knees (Clamped Strictly Inside Plinth)
    const kneeSpecs = [
        [1.18, 0.92, 0.58, 0.13],
        [-1.24, 0.78, 0.46, 0.11],
        [-0.95, -1.16, 0.64, 0.14],
        [1.32, -0.82, 0.50, 0.12]
    ];
    if (L.hasHangingMossAndLantern) {
        kneeSpecs.push([0.48, 1.38, 0.42, 0.10], [-1.42, -0.22, 0.54, 0.12]);
    }
    for (let i = 0; i < kneeSpecs.length; i++) {
        const [kx, kz, kh, rKnee] = kneeSpecs[i];
        const kGeo = makeLatheProfile([
            [0, 0],
            [rKnee * 1.25 * S, 0],
            [rKnee * 1.05 * S, kh * 0.35 * S],
            [rKnee * 0.72 * S, kh * 0.78 * S],
            [rKnee * 0.34 * S, kh * 0.96 * S],
            [0, kh * S]
        ], 10);
        const knee = makeMesh(`cypress_knee_${i + 1}`, kGeo, matBark);
        knee.position.set(kx * S, L.plinthH - 0.02 * S, kz * S);
        knee.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(knee);
    }

    // 5. Layered Cloud-Puff Vinyl Canopy Anchored Around Branch Tips & Crown Center
    const crownCenterY = L.plinthH + 0.02 * S + tree.canopyCenter[1];
    const crownCenterX = tree.canopyCenter[0];
    const crownCenterZ = tree.canopyCenter[2];

    const mainCrownGeo = makeSmoothBlob(1.38 * L.spread, { wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.0, scaleX: 1.22, scaleY: 0.62, scaleZ: 1.18, seed: 31 });
    const mainCrown = markNamedPart(makeMesh('cypress_canopy_crown', mainCrownGeo, matFoliage));
    mainCrown.position.set(crownCenterX, crownCenterY + 0.32 * S, crownCenterZ);
    animGroup.add(mainCrown);

    const topCapGeo = makeSmoothBlob(0.96 * L.spread, { wSeg: 12, hSeg: 9, amp: 0.10, freq: 2.2, scaleX: 1.18, scaleY: 0.56, scaleZ: 1.12, seed: 53 });
    const topCap = makeMesh('cypress_canopy_top_puff', topCapGeo, matFoliageHi);
    topCap.position.set(crownCenterX - 0.14 * S, crownCenterY + 0.86 * S, crownCenterZ + 0.10 * S);
    animGroup.add(topCap);

    const tipCount = Math.min(tree.branchTips.length, 7);
    for (let i = 0; i < tipCount; i++) {
        const tip = tree.branchTips[i];
        const rPuff = (0.76 + (i % 3) * 0.14) * L.spread;
        const pGeo = makeSmoothBlob(rPuff, {
            wSeg: 12, hSeg: 9, amp: 0.12, freq: 2.1,
            scaleX: 1.24, scaleY: 0.56 + (i % 2) * 0.08, scaleZ: 1.16, seed: 71 + i * 13
        });
        const puff = makeMesh(`cypress_canopy_puff_${i + 1}`, pGeo, i % 2 === 0 ? matFoliage : matFoliageHi);
        puff.position.set(
            tip.pos[0] * (0.85 + 0.15 * foliageSpread),
            L.plinthH + 0.02 * S + tip.pos[1] + 0.08 * S,
            tip.pos[2] * (0.85 + 0.15 * foliageSpread)
        );
        animGroup.add(puff);
    }

    // 6. Grounded Marsh Understory: Boulders, Ferns, Cattails, Bioluminescent Shelf Fungi & Trail Marker
    const rockSpecs = [
        [-0.92, 0.96, 0.34],
        [0.98, -1.04, 0.30],
        [-1.18, -0.74, 0.26]
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const [rx, rz, rRock] = rockSpecs[i];
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.1, seed: 201 + i })));
        const rock = makeMesh(`marsh_boulder_${i + 1}`, rockGeo, matStone);
        rock.position.set(rx * S, L.plinthH + 0.06 * S, rz * S);
        rock.rotation.y = i * 1.4;
        animGroup.add(rock);
    }

    const fernCoords = [[0.78, 1.18], [-1.05, 0.35], [0.18, -1.32]];
    for (let i = 0; i < fernCoords.length; i++) {
        const [fx, fz] = fernCoords[i];
        const fern = makeGroundFoliageClump(`marsh_fern_${i + 1}`, matFern, {
            blades: 6, width: 0.44 * S, height: 0.56 * S, tiltDeg: 34
        });
        fern.position.set(fx * S, L.plinthH + 0.02 * S, fz * S);
        fern.rotation.y = i * 2.1;
        animGroup.add(fern);
    }

    const cattailCoords = [[-1.48, 0.46, 0.86], [-1.36, 0.62, 0.74], [1.46, 0.34, 0.82]];
    for (let i = 0; i < cattailCoords.length; i++) {
        const [cx, cz, ch] = cattailCoords[i];
        const leanX = (i === 2 ? 0.08 : -0.07) * S;
        const stalkGeo = makeTaperedTube([
            [0, 0, 0], [leanX * 0.4, ch * 0.5 * S, 0.02 * S], [leanX, ch * S, 0.04 * S]
        ], [0.022 * S, 0.016 * S, 0.012 * S], 6, 6);
        const stalk = makeMesh(`marsh_cattail_stalk_${i + 1}`, stalkGeo, matFoliageHi);
        stalk.position.set(cx * S, L.plinthH - 0.02 * S, cz * S);
        animGroup.add(stalk);

        const headGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0.03 * S], [0.042 * S, 0.11 * S], [0.036 * S, 0.19 * S], [0, 0.22 * S]
        ], 8);
        const head = makeMesh(`marsh_cattail_head_${i + 1}`, headGeo, matCattail);
        head.position.set(cx * S + leanX * 0.86, L.plinthH + (ch * 0.74) * S, cz * S + 0.03 * S);
        animGroup.add(head);
    }

    // Bioluminescent Swamp Mushrooms on Lower Bark & Root Mound (Localized <= 10% Night Glow)
    const mushSpecs = [
        [0.42, L.plinthH + 0.38 * S, 0.56, 0.11, 0.16],
        [0.56, L.plinthH + 0.26 * S, 0.44, 0.08, 0.12],
        [-0.54, L.plinthH + 0.24 * S, -0.48, 0.09, 0.14]
    ];
    for (let i = 0; i < mushSpecs.length; i++) {
        const [mx, my, mz, rCap, mH] = mushSpecs[i];
        const stemGeo = makeLatheProfile([[0, 0], [rCap * 0.34 * S, 0], [rCap * 0.24 * S, mH * S], [0, mH * S]], 8);
        const stem = makeMesh(`swamp_mush_stem_${i + 1}`, stemGeo, matMoss);
        stem.position.set(mx * S, my - 0.03 * S, mz * S);
        const capGeo = makeLatheProfile([
            [0, 0], [rCap * S, 0], [rCap * 0.88 * S, rCap * 0.48 * S], [rCap * 0.44 * S, rCap * 0.74 * S], [0, rCap * 0.80 * S]
        ], 10);
        const cap = makeMesh(`swamp_mush_cap_${i + 1}`, capGeo, matGlow, false);
        cap.position.set(mx * S, my + mH * 0.85 * S, mz * S);
        animGroup.add(stem, cap);
    }

    // Carved Wooden Bayou Trail Marker Post on Front-Left Plinth + 512px Marsh Emblem Decal
    const postX = -0.76 * S, postZ = 1.32 * S;
    const markerPost = markNamedPart(makeMesh('marsh_marker_post', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.82 * S, 0.16 * S, 0.03 * S, 2, 2.4)), matBark));
    markerPost.position.set(postX, L.plinthH + 0.36 * S, postZ);
    markerPost.rotation.set(0.04, 0.32, -0.05);
    animGroup.add(markerPost);

    const markerPlaque = makeMesh('marsh_marker_plaque', makeRoundedBox(0.38 * S, 0.32 * S, 0.06 * S, 0.02 * S, 2, 2.4), matCattail);
    markerPlaque.position.set(postX + 0.02 * S, L.plinthH + 0.62 * S, postZ + 0.08 * S);
    markerPlaque.rotation.set(0.04, 0.32, -0.05);
    animGroup.add(markerPlaque);

    const emblemMat = makeCanvasDecal('mat_marsh_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.cattail, primaryColor: '#E6C26E', accentColor: pal.foliageHi });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('marsh_marker_emblem', markerPlaque, emblemMat, [0.24 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // 7. Hero Asymmetric Focal Accents: Draped Spanish Moss Curtains, Lily Pads & Hanging Bayou Lantern
    if (L.hasHangingMossAndLantern) {
        const mossAnchors = [
            [crownCenterX + 1.15 * L.spread, crownCenterY - 0.18 * S, crownCenterZ + 0.55 * L.spread, 1.35],
            [crownCenterX - 1.10 * L.spread, crownCenterY - 0.12 * S, crownCenterZ + 0.68 * L.spread, 1.18],
            [crownCenterX + 0.72 * L.spread, crownCenterY - 0.22 * S, crownCenterZ - 1.05 * L.spread, 1.45],
            [crownCenterX - 0.88 * L.spread, crownCenterY - 0.16 * S, crownCenterZ - 0.86 * L.spread, 1.12],
            [crownCenterX + 0.12 * L.spread, crownCenterY - 0.26 * S, crownCenterZ + 1.16 * L.spread, 0.96],
            [crownCenterX - 0.24 * L.spread, crownCenterY - 0.20 * S, crownCenterZ - 1.18 * L.spread, 1.24]
        ];
        for (let i = 0; i < mossAnchors.length; i++) {
            const [ax, ay, az, mLen] = mossAnchors[i];
            const swayX = ((i % 2 === 0 ? 1 : -1) * 0.08) * S;
            const swayZ = ((i % 3 === 0 ? 1 : -1) * 0.06) * S;
            const mGeo = makeTaperedTube([
                [ax, ay + 0.12 * S, az],
                [ax + swayX * 0.5, ay - mLen * 0.45 * S, az + swayZ * 0.5],
                [ax + swayX, ay - mLen * S, az + swayZ]
            ], [0.11 * S, 0.085 * S, 0.025 * S], 8, 6, { profile: 'ribbon', aspect: 0.65, capEnds: true });
            const moss = makeMesh(`spanish_moss_${i + 1}`, mGeo, matMoss);
            animGroup.add(moss);
        }

        // Asymmetric Wooden Lantern Bough + Wrought-Iron Bayou Lantern
        const boughStart = [L.rTrunkBase * 0.45, L.lanternHookY - 0.18 * S, L.lanternZ * 0.35];
        const boughEnd = [L.lanternX, L.lanternHookY, L.lanternZ];
        makeStrutBetween('cypress_lantern_bough', boughStart, boughEnd, [0.095 * S, 0.062 * S], matBark, { parent: animGroup, embed: 0.06 * S });

        const chainTopY = L.lanternHookY - 0.02 * S;
        const lanternTopY = L.lanternHookY - 0.42 * S;
        makeStrutBetween('lantern_iron_chain', [L.lanternX, chainTopY, L.lanternZ], [L.lanternX, lanternTopY, L.lanternZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const capGeo = makeLatheProfile([
            [0, 0], [0.19 * S, 0], [0.16 * S, 0.06 * S], [0.08 * S, 0.14 * S], [0, 0.17 * S]
        ], 10);
        const lanCap = markNamedPart(makeMesh('bayou_lantern_cap', capGeo, matIron));
        lanCap.position.set(L.lanternX, lanternTopY - 0.14 * S, L.lanternZ);
        animGroup.add(lanCap);

        const lanGlass = makeMesh('bayou_lantern_glass', makeRoundedBox(0.24 * S, 0.30 * S, 0.24 * S, 0.04 * S, 2, 2.4), matGlass, false);
        lanGlass.position.set(L.lanternX, lanternTopY - 0.29 * S, L.lanternZ);
        animGroup.add(lanGlass);

        const lanCore = makeMesh('bayou_lantern_core', makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.25 }), matGlow, false);
        lanCore.position.set(L.lanternX, lanternTopY - 0.29 * S, L.lanternZ);
        animGroup.add(lanCore);

        const lanBase = makeMesh('bayou_lantern_base', makeRoundedBox(0.28 * S, 0.07 * S, 0.28 * S, 0.02 * S, 2, 2.5), matIron);
        lanBase.position.set(L.lanternX, lanternTopY - 0.46 * S, L.lanternZ);
        animGroup.add(lanBase);

        // Floating Marsh Lily Pads Seated Directly on Swamp Water Lens
        const padCoords = [[1.15, 1.32, 0.24], [-0.15, 1.62, 0.20], [1.52, -0.18, 0.22]];
        for (let i = 0; i < padCoords.length; i++) {
            const [px, pz, rPad] = padCoords[i];
            const padGeo = makeLatheProfile([
                [0, 0], [rPad * S, 0], [rPad * 0.96 * S, 0.024 * S], [0, 0.026 * S]
            ], 12);
            const pad = makeMesh(`marsh_lily_pad_${i + 1}`, padGeo, matFoliageHi);
            pad.position.set(px * S, L.waterY - 0.006 * S, pz * S);
            animGroup.add(pad);
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [crownCenterX, crownCenterY + 1.38 * L.spread * 0.62 + 0.45 * S, crownCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('bough_hang', animGroup, [L.lanternX, L.lanternHookY - 0.04 * S, L.lanternZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_marsh_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_cypress_trunk', type: 'capsule', parentNode: animGroup,
        center: [0, L.plinthH + L.trunkH * 0.45, 0], radius: L.rTrunkBase * 1.15, height: L.trunkH * 0.9, axis: 'y', layer: 'foliage'
    });
    addCollider({
        name: 'col_cypress_canopy', type: 'sphere', parentNode: animGroup,
        center: [crownCenterX, crownCenterY + 0.25 * S, crownCenterZ], radius: 1.55 * L.spread, layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}