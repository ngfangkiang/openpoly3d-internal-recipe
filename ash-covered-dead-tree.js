// Asset: ash_covered_dead_tree | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi charred dead tree with flared gnarled roots, settled ash drifts, basalt plinth & trail lantern.

export const meta = {
    id: 'ash_covered_dead_tree',
    name: 'Ash-Covered Dead Tree',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_landmark', 'night_embers', 'biome_diorama'],
    sceneTags: ['tree', 'dead_tree', 'ash', 'volcanic', 'charred', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cinder_ash', options: ['cinder_ash', 'pale_pompeii', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 6.2, step: 0.4 },
        branchCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasAshShrineAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cinder Ash Tree', values: { colorway: 'cinder_ash', accentColor: '', trunkHeight: 4.8, branchCount: 5, hasAshShrineAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stunted Ash Snag', values: { colorway: 'pale_pompeii', accentColor: '', trunkHeight: 3.8, branchCount: 4, hasAshShrineAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Caldera Husk', values: { colorway: 'obsidian_ember', accentColor: '', trunkHeight: 6.2, branchCount: 7, hasAshShrineAndLantern: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Smoldering Night Husk', values: { colorway: 'obsidian_ember', accentColor: '#FF6B2C', trunkHeight: 5.2, branchCount: 6, hasAshShrineAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pale Bare Ashwood', values: { colorway: 'pale_pompeii', accentColor: '#FF9E2C', trunkHeight: 4.4, branchCount: 6, hasAshShrineAndLantern: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['volcanic_basalt_arch', 'smoldering_lava_fissure', 'charred_ash_cairn', 'obsidian_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cinder_ash', 'pale_pompeii', 'obsidian_ember'], 'cinder_ash');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.8, 6.2, 4.8);
    const branchCount = clampInt(options.branchCount, 4, 7, 5);
    const hasAshShrineAndLantern = options.hasAshShrineAndLantern !== undefined ? Boolean(options.hasAshShrineAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, branchCount, hasAshShrineAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cinder_ash: { bark: '#3D3735', deadWood: '#786D66', ash: '#C9C6C1', basalt: '#4E535C', obsidian: '#1E242E', ember: '#FF7B29', reedTip: '#C6C2BC' },
        pale_pompeii: { bark: '#524D4A', deadWood: '#8E867E', ash: '#DFDCD6', basalt: '#666A70', obsidian: '#2B313B', ember: '#FF9E2C', reedTip: '#DEDBD4' },
        obsidian_ember: { bark: '#2B272B', deadWood: '#5F5654', ash: '#B3B0B5', basalt: '#3A3E48', obsidian: '#161A24', ember: '#FF4E24', reedTip: '#AEAAB0' }
    };
    const pal = PALETTES[colorway] || PALETTES.cinder_ash;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        rPlinth: 1.58 * S,
        plinthH: 0.28 * S,
        plinthTopY: 0.26 * S,
        trunkH: trunkHeight * S,
        rTrunk: 0.34 * S,
        rKnot: 0.16 * S,
        rLantern: 0.15 * S,
        cairnX: -0.78 * S,
        cairnZ: 0.56 * S,
        branchCount,
        hasAshShrineAndLantern
    });

    const matBark = makeMat('mat_tree_charred_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'cool'
    });
    const matDeadWood = makeMat('mat_tree_heartwood', 'wood_natural', {
        color: pal.deadWood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matAsh = makeMat('mat_volcanic_ash', 'stone_mineral', {
        color: pal.ash, roughness: 0.90, metalness: 0.01,
        microKind: 'stone', aoMode: 'cool', aoBottom: 0.72, aoTop: 1.0
    });
    const matBasalt = makeMat('mat_basalt_rock', 'stone_mineral', {
        color: pal.basalt, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', aoMode: 'cool'
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: '#3A404A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matObsidian = makeMat('mat_obsidian_shard', 'glass_clear', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.32, hdrMetalness: 0.65
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: emberHex, roughness: 0.18, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const reedTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 407, baseColor: '#363230', tipColor: pal.reedTip
    });
    const matAshReed = makeMat('mat_ash_reed_clump', 'primary_surface', {
        color: '#FFFFFF', map: reedTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.86, metalness: 0.01, aoBottom: 0.50
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cinder_ash;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_tree_charred_bark) matByName.mat_tree_charred_bark.color.set(p.bark);
        if (matByName.mat_tree_heartwood) matByName.mat_tree_heartwood.color.set(p.deadWood);
        if (matByName.mat_volcanic_ash) matByName.mat_volcanic_ash.color.set(p.ash);
        if (matByName.mat_basalt_rock) matByName.mat_basalt_rock.color.set(p.basalt);
        if (matByName.mat_obsidian_shard) matByName.mat_obsidian_shard.color.set(p.obsidian);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(g);
            setDayEmissive(matByName.mat_ember_core, g, 0.22);
            setNightEmissive(matByName.mat_ember_core, g, 1.55);
        }
    });

    // 1. Stepped Volcanic Basalt Plinth + Contoured Ash Mound
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.98, 0],
        [L.rPlinth * 1.02, 0.06 * S],
        [L.rPlinth * 0.96, L.plinthH * 0.62],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ], 18, [1.04, 1.0, 0.96], 34);
    const plinthMesh = markNamedPart(makeMesh('volcanic_plinth_base', plinthGeo, matBasalt));
    animGroup.add(plinthMesh);

    const ashMoundGeo = makeSmoothBlob(L.rPlinth * 0.84, {
        wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.2, scaleX: 1.02, scaleY: 0.22, scaleZ: 0.96, seed: 41
    });
    const ashMound = markNamedPart(makeMesh('ash_drift_mound', ashMoundGeo, matAsh));
    ashMound.position.set(0.04 * S, L.plinthTopY + 0.04 * S, -0.02 * S);
    animGroup.add(ashMound);

    // 2. Hero Branching Charred Dead Tree
    const tree = makeBranchingTree('ash_dead_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: L.branchCount,
        subBranches: 2,
        lean: 0.14,
        seed: 407
    });
    tree.group.position.set(0, L.plinthTopY - 0.05 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // Sculpted gnarled buttress roots + ash blankets on root shoulders
    const rootAngles = [0.35, 1.85, 3.35, 4.95];
    for (let i = 0; i < rootAngles.length; i++) {
        const ang = rootAngles[i] + (rand() - 0.5) * 0.22;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const reach = (0.82 + (i % 2) * 0.18) * S;
        const rootPts = [
            [ca * L.rTrunk * 0.55, L.plinthTopY + 0.54 * S, sa * L.rTrunk * 0.55],
            [ca * reach * 0.52, L.plinthTopY + 0.34 * S, sa * reach * 0.52],
            [ca * reach * 0.86, L.plinthTopY + 0.14 * S, sa * reach * 0.86],
            [ca * reach, L.plinthTopY - 0.05 * S, sa * reach]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.16 * S, 0.13 * S, 0.09 * S, 0.05 * S], 10, 8, { capEnds: true });
        const rootMesh = makeMesh(`gnarled_root_${i + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);

        const rootAshGeo = makeSmoothBlob(0.16 * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.45, scaleY: 0.42, scaleZ: 0.95, seed: 80 + i
        });
        const rootAsh = makeMesh(`root_ash_drift_${i + 1}`, rootAshGeo, matAsh);
        rootAsh.position.set(ca * reach * 0.56, L.plinthTopY + 0.36 * S, sa * reach * 0.56);
        rootAsh.rotation.y = -ang;
        animGroup.add(rootAsh);
    }

    // 3. Settled Ash Caps on Upper Boughs & Snapped Heartwood Stubs
    const ashDriftGeo = makeSmoothBlob(0.20 * S, {
        wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.6, scaleX: 1.35, scaleY: 0.44, scaleZ: 1.05, seed: 112
    });
    const maxTips = Math.min(tree.branchTips.length, 10);
    for (let i = 0; i < maxTips; i++) {
        const tip = tree.branchTips[i];
        const worldX = tip.pos[0];
        const worldY = tip.pos[1] + L.plinthTopY - 0.05 * S;
        const worldZ = tip.pos[2];
        const pull = 0.24 * S;
        const capX = worldX - tip.dir[0] * pull;
        const capY = worldY - tip.dir[1] * pull + Math.max(tip.radius, 0.05 * S) * 0.55;
        const capZ = worldZ - tip.dir[2] * pull;
        const capScale = clamp(0.68 + (i % 3) * 0.24, 0.65, 1.25, 0.9);
        const cap = makeMesh(`branch_ash_cap_${i + 1}`, ashDriftGeo, matAsh);
        cap.position.set(capX, capY, capZ);
        cap.scale.set(capScale, capScale * 0.85, capScale);
        cap.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
        animGroup.add(cap);
    }
    ashDriftGeo.dispose();

    // Snapped bleached deadwood stubs on trunk mid-body (front-right & back-left for 360° silhouette)
    const stubSpecs = [
        { ang: -0.75, yFrac: 0.42, len: 0.56 * S, pitch: 0.48 },
        { ang: 2.55, yFrac: 0.56, len: 0.48 * S, pitch: 0.62 },
        { ang: -2.15, yFrac: 0.34, len: 0.44 * S, pitch: 0.38 }
    ];
    for (let i = 0; i < stubSpecs.length; i++) {
        const st = stubSpecs[i];
        const baseY = L.plinthTopY + L.trunkH * st.yFrac;
        const ca = Math.cos(st.ang), sa = Math.sin(st.ang);
        const p0 = [ca * L.rTrunk * 0.52, baseY, sa * L.rTrunk * 0.52];
        const p1 = [ca * (L.rTrunk * 0.8 + st.len * 0.55), baseY + st.len * st.pitch * 0.5, sa * (L.rTrunk * 0.8 + st.len * 0.55)];
        const p2 = [ca * (L.rTrunk * 0.85 + st.len), baseY + st.len * st.pitch, sa * (L.rTrunk * 0.85 + st.len)];
        const stubMesh = makeMesh(`broken_stub_${i + 1}`, makeTaperedTube([p0, p1, p2], [0.11 * S, 0.08 * S, 0.055 * S], 8, 7, { capEnds: true }), matBark);
        animGroup.add(stubMesh);

        const splinterCap = makeMesh(`stub_heartwood_${i + 1}`, makeFaceted(makeSmoothBlob(0.052 * S, { wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: 200 + i })), matDeadWood);
        splinterCap.position.set(p2[0], p2[1], p2[2]);
        animGroup.add(splinterCap);
    }

    // 4. Charred Hollow Knot & Smoldering Heartwood Cavity (+Z front face)
    const knotY = L.plinthTopY + L.trunkH * 0.31;
    const knotRingGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rKnot * 1.18, -0.05 * S], [L.rKnot * 1.24, 0.03 * S],
        [L.rKnot * 1.05, 0.10 * S], [L.rKnot * 0.72, 0.10 * S], [L.rKnot * 0.62, 0.02 * S], [0, 0.02 * S]
    ], 12, [0.92, 1.0, 1.32], 32);
    const knotCollar = markNamedPart(makeMesh('charred_knot_collar', knotRingGeo, matBark));
    knotCollar.position.set(0.06 * S, knotY, L.rTrunk * 0.76);
    knotCollar.rotation.set(Math.PI * 0.5, 0.12, 0);
    animGroup.add(knotCollar);

    const knotEmber = makeMesh('knot_ember_core', makeSmoothBlob(L.rKnot * 0.56, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.55, seed: 301 }), matEmber, false);
    knotEmber.position.set(0.07 * S, knotY, L.rTrunk * 0.81);
    animGroup.add(knotEmber);

    // Back-side vertical charred bark scar & ash pocket (-Z rear detail)
    const rearScar = makeMesh('rear_bark_scar', makeRoundedBox(0.18 * S, 0.92 * S, 0.14 * S, 0.04 * S, 2, 2.4, 0.76), matDeadWood);
    rearScar.position.set(-0.04 * S, L.plinthTopY + L.trunkH * 0.36, -L.rTrunk * 0.78);
    rearScar.rotation.y = 0.14;
    animGroup.add(rearScar);

    // 5. Chiseled Basalt Boulders, Obsidian Shards, Fallen Log & Ash Reeds (Clamped Inside Plinth)
    const boulderSpecs = [
        { x: 0.82 * S, z: -0.48 * S, r: 0.28 * S, s: 51 },
        { x: -0.68 * S, z: -0.64 * S, r: 0.24 * S, s: 52 },
        { x: 0.44 * S, z: 0.86 * S, r: 0.20 * S, s: 53 }
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const b = boulderSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { pos: [0, 0, 0], r: b.r },
            { pos: [b.r * 0.45, -b.r * 0.12, b.r * 0.22], r: b.r * 0.72 },
            { pos: [-b.r * 0.38, b.r * 0.18, -b.r * 0.2], r: b.r * 0.64 }
        ], { resolution: 14, blend: 0.16, noiseAmp: 0.025, seed: b.s })));
        const rock = makeMesh(`basalt_boulder_${i + 1}`, bGeo, matBasalt);
        rock.position.set(b.x, L.plinthTopY + b.r * 0.56, b.z);
        rock.rotation.y = i * 1.3;
        animGroup.add(rock);

        const rockAsh = makeMesh(`boulder_ash_cap_${i + 1}`, makeSmoothBlob(b.r * 0.68, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.34, scaleZ: 1.0, seed: 60 + i }), matAsh);
        rockAsh.position.set(b.x, L.plinthTopY + b.r * 1.12, b.z);
        animGroup.add(rockAsh);
    }

    const shardPts = [[-0.06 * S, 0], [0.06 * S, 0], [0.038 * S, 0.28 * S], [0, 0.36 * S], [-0.042 * S, 0.24 * S]];
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(shardPts, 0.08 * S, 0.012 * S, { cornerRadius: 0.008 * S })));
    for (const [si, sx, sz, tiltZ, ry] of [
        [1, 0.64 * S, -0.34 * S, 0.22, 0.5],
        [2, 0.72 * S, -0.26 * S, -0.18, 1.9],
        [3, -0.52 * S, -0.54 * S, 0.15, -0.8]
    ]) {
        const shard = makeMesh(`obsidian_shard_${si}`, shardGeo, matObsidian);
        shard.position.set(sx, L.plinthTopY + 0.02 * S, sz);
        shard.rotation.set(0.08, ry, tiltZ);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    // Fallen charred log resting on front-left ash drift
    const fallenLog = markNamedPart(makeMesh('fallen_charred_log', makeTaperedTube([
        [0.52 * S, L.plinthTopY + 0.14 * S, 0.52 * S],
        [0.86 * S, L.plinthTopY + 0.13 * S, 0.32 * S],
        [1.10 * S, L.plinthTopY + 0.10 * S, 0.12 * S]
    ], [0.11 * S, 0.095 * S, 0.075 * S], 8, 8, { capEnds: true }), matBark));
    animGroup.add(fallenLog);

    for (const [ri, rx, rz, ry] of [
        [1, 0.96 * S, -0.16 * S, 0.4],
        [2, -0.94 * S, -0.22 * S, 1.8],
        [3, 0.18 * S, -0.96 * S, 2.7]
    ]) {
        const reed = makeGroundFoliageClump(`ash_reed_clump_${ri}`, matAshReed, {
            blades: 5, width: 0.30 * S, height: 0.34 * S, tiltDeg: 22
        });
        reed.position.set(rx, L.plinthTopY + 0.04 * S, rz);
        reed.rotation.y = ry;
        animGroup.add(reed);
    }

    // 6. Hero Asymmetric Focal Accents: Ash Waymarker Cairn + Hanging Forged Trail Lantern
    if (L.hasAshShrineAndLantern) {
        const cBase = markNamedPart(makeMesh('ash_cairn_base', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.48 * S, 0.05 * S, 2, 2.4, 0.90)), matBasalt));
        cBase.position.set(L.cairnX, L.plinthTopY + 0.14 * S, L.cairnZ);
        cBase.rotation.y = 0.42;
        const cMid = makeMesh('ash_cairn_mid', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.48 * S, 0.34 * S, 0.04 * S, 2, 2.4, 0.86)), matBasalt);
        cMid.position.set(L.cairnX, L.plinthTopY + 0.46 * S, L.cairnZ);
        cMid.rotation.y = 0.42;
        const cCap = makeMesh('ash_cairn_ash_cap', makeSmoothBlob(0.24 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.15, scaleY: 0.42, scaleZ: 0.95, seed: 77 }), matAsh);
        cCap.position.set(L.cairnX, L.plinthTopY + 0.72 * S, L.cairnZ);
        cCap.rotation.y = 0.42;
        animGroup.add(cBase, cMid, cCap);

        const runeDecalMat = makeCanvasDecal('mat_cairn_volcanic_rune', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.basalt, primaryColor: pal.ash, accentColor: emberHex
            });
        }, { width: 512, height: 512, roughness: 0.56, metalness: 0.08 });
        mountSurfaceDecal('cairn_rune_plaque', cMid, runeDecalMat, [0.24 * S, 0.28 * S], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });

        // Forged iron branch bracket + chain + hanging smoldering lantern (+X left side)
        const hookY = L.plinthTopY + L.trunkH * 0.48;
        const hookX = L.rTrunk * 0.72;
        const hookTipX = hookX + 0.62 * S;
        const hookZ = 0.16 * S;
        const bracketCollar = makeMesh('lantern_trunk_band', makeLatheProfile([
            [0, -0.05 * S], [L.rTrunk * 0.88, -0.05 * S], [L.rTrunk * 0.94, 0], [L.rTrunk * 0.88, 0.05 * S], [0, 0.05 * S]
        ], 14), matIron);
        bracketCollar.position.set(0.05 * S, hookY, 0.04 * S);
        animGroup.add(bracketCollar);

        makeStrutBetween('lantern_bracket_arm', [hookX - 0.08 * S, hookY, hookZ], [hookTipX, hookY + 0.10 * S, hookZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_bracket_brace', [hookX - 0.06 * S, hookY - 0.30 * S, hookZ], [hookTipX - 0.14 * S, hookY + 0.06 * S, hookZ], 0.02 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const lanTopY = hookY - 0.26 * S;
        makeStrutBetween('lantern_chain_link', [hookTipX, hookY + 0.09 * S, hookZ], [hookTipX, lanTopY + 0.08 * S, hookZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanCap = markNamedPart(makeMesh('trail_lantern_cap', makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.88, 0.08 * S], [L.rLantern * 0.34, 0.14 * S], [0, 0.16 * S]
        ], 6), matIron));
        lanCap.position.set(hookTipX, lanTopY, hookZ);

        const lanBotY = lanTopY - 0.28 * S;
        const lanBase = makeMesh('trail_lantern_base', makeLatheProfile([
            [0, -0.05 * S], [L.rLantern * 0.64, -0.05 * S], [L.rLantern * 0.98, 0], [L.rLantern * 0.96, 0.05 * S], [0, 0.05 * S]
        ], 6), matIron);
        lanBase.position.set(hookTipX, lanBotY, hookZ);

        const lanCore = makeMesh('trail_lantern_ember', makeLatheProfile([
            [0, 0], [L.rLantern * 0.56, 0.02 * S], [L.rLantern * 0.62, 0.14 * S], [L.rLantern * 0.52, 0.25 * S], [0, 0.26 * S]
        ], 8), matEmber, false);
        lanCore.position.set(hookTipX, lanBotY + 0.03 * S, hookZ);
        animGroup.add(lanCap, lanBase, lanCore);

        for (let ci = 0; ci < 4; ci++) {
            const ca = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
            const cx = hookTipX + Math.cos(ca) * L.rLantern * 0.82;
            const cz = hookZ + Math.sin(ca) * L.rLantern * 0.82;
            makeStrutBetween(`lantern_bar_${ci + 1}`, [cx, lanBotY + 0.02 * S, cz], [cx, lanTopY + 0.02 * S, cz], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        // Ground smoldering ember fissure on front-left plinth
        const fissureRim = makeMesh('ground_fissure_rim', makeRoundedBox(0.38 * S, 0.06 * S, 0.16 * S, 0.02 * S, 1, 2.5), matBasalt);
        fissureRim.position.set(-0.20 * S, L.plinthTopY + 0.06 * S, 0.78 * S);
        fissureRim.rotation.y = -0.35;
        const fissureGlow = makeMesh('ground_fissure_ember', makeRoundedBox(0.28 * S, 0.072 * S, 0.065 * S, 0.014 * S, 1, 2.5), matEmber, false);
        fissureGlow.position.set(-0.20 * S, L.plinthTopY + 0.062 * S, 0.78 * S);
        fissureGlow.rotation.y = -0.35;
        animGroup.add(fissureRim, fissureGlow);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY + 0.06 * S, L.rPlinth * 0.76], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [tree.canopyCenter[0], L.plinthTopY + L.trunkH * 0.86, tree.canopyCenter[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('ember_fx', animGroup, [0.08 * S, knotY, L.rTrunk * 0.90], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, ashMound], { name: 'col_ash_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.group, { name: 'col_dead_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}