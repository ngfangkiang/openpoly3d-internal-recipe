// Asset: hanging_jungle_liana | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Blueprint: Gnarled mossy rainforest canopy bough on a rounded stone plinth with a skinned
// swaying hero liana vine, catenary vine loops, sculpted vinyl heart-leaves, and optional orchids.

export const meta = {
    id: 'hanging_jungle_liana',
    name: 'Hanging Jungle Liana',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'vine_swing', 'bioluminescent_night'],
    sceneTags: ['jungle', 'liana', 'vine', 'tropical', 'rainforest', 'foliage', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_rainforest', options: ['emerald_rainforest', 'golden_monsoon', 'twilight_biolum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lianaLength: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        vineDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasOrchidBlossoms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Rainforest Liana', values: { colorway: 'emerald_rainforest', accentColor: '', lianaLength: 3.4, vineDensity: 'lush', hasOrchidBlossoms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Canopy Vine', values: { colorway: 'emerald_rainforest', accentColor: '', lianaLength: 2.8, vineDensity: 'sparse', hasOrchidBlossoms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Monsoon Overgrowth', values: { colorway: 'golden_monsoon', accentColor: '', lianaLength: 4.2, vineDensity: 'overgrown', hasOrchidBlossoms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Canopy', values: { colorway: 'twilight_biolum', accentColor: '#00E5FF', lianaLength: 3.6, vineDensity: 'lush', hasOrchidBlossoms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tangled Monsoon Arch', values: { colorway: 'golden_monsoon', accentColor: '#FF9E2C', lianaLength: 3.8, vineDensity: 'overgrown', hasOrchidBlossoms: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_palm_cluster', 'mossy_jungle_totem', 'giant_monstera_patch', 'bamboo_rope_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeSkinnedTube, registerJoint,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_rainforest', 'golden_monsoon', 'twilight_biolum'], 'emerald_rainforest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lianaLength = clamp(options.lianaLength, 2.8, 4.2, 3.4);
    const vineDensity = pick(options.vineDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasOrchidBlossoms = options.hasOrchidBlossoms !== undefined ? Boolean(options.hasOrchidBlossoms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lianaLength, vineDensity, hasOrchidBlossoms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_rainforest: { stone: '#6E7874', bark: '#68472D', vine: '#4F6B36', moss: '#4C9A42', leaf: '#2E7D3E', leafTip: '#76C043', orchid: '#E8527A', glow: '#FFE066' },
        golden_monsoon: { stone: '#7C7466', bark: '#5F3F26', vine: '#686A30', moss: '#6C9B3A', leaf: '#3E7A32', leafTip: '#D9A73E', orchid: '#F26B3A', glow: '#FF9E2C' },
        twilight_biolum: { stone: '#4E5B68', bark: '#443742', vine: '#36585A', moss: '#2E7E74', leaf: '#1E5B5E', leafTip: '#4ECDC4', orchid: '#B55CE6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_rainforest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const densityTier = vineDensity === 'sparse' ? 0 : (vineDensity === 'overgrown' ? 2 : 1);

    const L = strictLayout({
        S,
        plinthW: 2.55 * S,
        plinthH: 0.24 * S,
        plinthD: 2.15 * S,
        boughY: lianaLength * S,
        trunkX: -0.82 * S,
        trunkZ: -0.30 * S,
        rTrunkBase: 0.28 * S,
        rBoughMid: 0.145 * S,
        rBoughTip: 0.055 * S,
        heroVineX: 0.08 * S,
        heroVineY: lianaLength * 1.00 * S,
        heroVineZ: 0.04 * S,
        heroDropLen: lianaLength * 0.70 * S,
        rHeroVineTop: 0.048 * S,
        rHeroVineBot: 0.024 * S,
        densityTier,
        hasOrchidBlossoms
    });

    const matStone = makeMat('mat_liana_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset });
    const matBark = makeMat('mat_liana_bark', 'wood_natural', { color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark', weathering: 'subtle' });
    const matVine = makeMat('mat_liana_vine', 'wood_natural', { color: pal.vine, roughness: 0.72, metalness: 0.03, microKind: 'bark' });
    const matMoss = makeMat('mat_liana_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02, aoMode: 'warm' });
    const matLeaf = makeMat('mat_liana_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.42, metalness: 0.04, aoMode: 'warm' });
    const matLeafTip = makeMat('mat_liana_leaf_tip', 'secondary_trim', { color: pal.leafTip, roughness: 0.38, metalness: 0.05 });
    const matOrchid = makeMat('mat_liana_orchid', 'cloth_accent', { color: pal.orchid, roughness: 0.48, metalness: 0.04 });
    const matDew = makeMat('mat_liana_dew', 'glass_clear', { color: '#BCEEFF', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_liana_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.75, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_rainforest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_liana_stone) matByName.mat_liana_stone.color.set(p.stone);
        if (matByName.mat_liana_bark) matByName.mat_liana_bark.color.set(p.bark);
        if (matByName.mat_liana_vine) matByName.mat_liana_vine.color.set(p.vine);
        if (matByName.mat_liana_moss) matByName.mat_liana_moss.color.set(p.moss);
        if (matByName.mat_liana_leaf) matByName.mat_liana_leaf.color.set(p.leaf);
        if (matByName.mat_liana_leaf_tip) matByName.mat_liana_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_liana_orchid) matByName.mat_liana_orchid.color.set(p.orchid);
        if (matByName.mat_liana_glow) {
            matByName.mat_liana_glow.color.set(g);
            setDayEmissive(matByName.mat_liana_glow, g, 0.25);
            setNightEmissive(matByName.mat_liana_glow, g, 1.55);
        }
    });

    // 1. Grounded Mossy Stone Plinth & Forest Floor Understory
    const plinth = markNamedPart(makeMesh('liana_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.11 * S, 2, 2.35), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthMossCap = makeMesh('liana_plinth_moss_cap', makeRoundedBox(L.plinthW - 0.16 * S, 0.06 * S, L.plinthD - 0.16 * S, 0.03 * S, 2, 2.3), matMoss);
    plinthMossCap.position.set(0, L.plinthH + 0.012 * S, 0);
    animGroup.add(plinthMossCap);

    const stoneMarker = markNamedPart(makeMesh('liana_rune_stone', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, 0.18 * S, 0.04 * S, 2, 2.4, 0.90)), matStone));
    stoneMarker.position.set(0.56 * S, L.plinthH + 0.14 * S, 0.64 * S);
    stoneMarker.rotation.y = -0.18;
    animGroup.add(stoneMarker);

    const glyphMat = makeCanvasDecal('mat_jungle_glyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.stone, primaryColor: pal.leafTip, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.12 });
    mountSurfaceDecal('liana_stone_glyph', stoneMarker, glyphMat, [0.30 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const boulderGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 11 });
    for (const [bi, bx, bz, bs, byRot] of [
        [1, -0.42 * S, 0.52 * S, 0.95, 0.4],
        [2, 0.78 * S, -0.44 * S, 1.10, -0.7],
        [3, -0.84 * S, 0.46 * S, 0.72, 1.2]
    ]) {
        const rock = makeMesh(`liana_boulder_${bi}`, boulderGeo, matStone);
        rock.position.set(bx, L.plinthH + 0.06 * S, bz);
        rock.scale.setScalar(bs);
        rock.rotation.y = byRot;
        animGroup.add(rock);
    }
    boulderGeo.dispose();

    // Shared Sculpted Vinyl Heart-Leaf Geometry (stem origin at [0,0,0], blade extends +Y)
    const leafPts = [
        [0, 0], [0.06 * S, 0.05 * S], [0.115 * S, 0.13 * S], [0.105 * S, 0.22 * S],
        [0.055 * S, 0.29 * S], [0, 0.34 * S], [-0.055 * S, 0.29 * S],
        [-0.105 * S, 0.22 * S], [-0.115 * S, 0.13 * S], [-0.06 * S, 0.05 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.015 * S });

    // Ground Fern Clumps on Plinth
    for (const [fi, fx, fz, count] of [[1, 0.06 * S, 0.54 * S, 5], [2, -0.26 * S, -0.52 * S, 4]]) {
        const fernHub = makeMesh(`liana_fern_hub_${fi}`, makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.1, scaleY: 0.65, seed: 20 + fi }), matMoss);
        fernHub.position.set(fx, L.plinthH + 0.04 * S, fz);
        animGroup.add(fernHub);
        for (let k = 0; k < count; k++) {
            const ang = (k / count) * Math.PI * 2 + fi * 0.5;
            const frond = makeMesh(`liana_fern_${fi}_${k + 1}`, leafGeo, k % 2 === 0 ? matLeaf : matLeafTip);
            frond.position.set(fx + Math.cos(ang) * 0.03 * S, L.plinthH + 0.05 * S, fz + Math.sin(ang) * 0.03 * S);
            frond.rotation.set(0.82 + (rand() - 0.5) * 0.14, -ang + Math.PI * 0.5, 0);
            frond.scale.set(0.72, 0.95, 0.85);
            animGroup.add(frond);
        }
    }

    // 2. Gnarled Jungle Trunk & Overarching Canopy Bough
    const trunkPts = [
        [L.trunkX, L.plinthH * 0.35, L.trunkZ],
        [L.trunkX - 0.08 * S, L.boughY * 0.32, L.trunkZ + 0.06 * S],
        [L.trunkX - 0.02 * S, L.boughY * 0.68, L.trunkZ + 0.12 * S],
        [-0.50 * S, L.boughY * 0.95, -0.06 * S],
        [L.heroVineX, L.boughY * 1.02, L.heroVineZ],
        [0.68 * S, L.boughY * 0.99, 0.10 * S],
        [1.14 * S, L.boughY * 0.90, 0.06 * S]
    ];
    const trunkRadii = [L.rTrunkBase, 0.19 * S, 0.165 * S, 0.15 * S, 0.13 * S, 0.095 * S, L.rBoughTip];
    const trunkMesh = markNamedPart(makeMesh('liana_canopy_bough', makeTaperedTube(trunkPts, trunkRadii, 26, 10, { capEnds: true }), matBark));
    animGroup.add(trunkMesh);

    // Flared Root Buttresses Embedded into Plinth
    const rootDirs = [[0.42 * S, 0.36 * S], [-0.30 * S, 0.44 * S], [0.28 * S, -0.42 * S]];
    for (let ri = 0; ri < rootDirs.length; ri++) {
        const [dx, dz] = rootDirs[ri];
        const rPts = [
            [L.trunkX + dx * 0.15, L.plinthH + 0.42 * S, L.trunkZ + dz * 0.15],
            [L.trunkX + dx * 0.62, L.plinthH + 0.16 * S, L.trunkZ + dz * 0.62],
            [L.trunkX + dx, L.plinthH * 0.55, L.trunkZ + dz]
        ];
        const rootMesh = makeMesh(`liana_root_${ri + 1}`, makeTaperedTube(rPts, [0.11 * S, 0.08 * S, 0.045 * S], 10, 7, { capEnds: true }), matBark);
        animGroup.add(rootMesh);
    }

    // Secondary Forked Back-Right Canopy Limb (3D Depth for Back-3/4 & Top-Down)
    const forkPts = [
        [-0.44 * S, L.boughY * 0.94, -0.08 * S],
        [-0.08 * S, L.boughY * 1.07, -0.36 * S],
        [0.42 * S, L.boughY * 1.05, -0.52 * S],
        [0.78 * S, L.boughY * 0.96, -0.48 * S]
    ];
    const forkBranch = markNamedPart(makeMesh('liana_fork_branch', makeTaperedTube(forkPts, [0.11 * S, 0.085 * S, 0.065 * S, 0.04 * S], 14, 8, { capEnds: true }), matBark));
    animGroup.add(forkBranch);

    // Cloud-Puff Moss & Canopy Foliage Cushions atop Bough
    const puffGeo = makeSmoothBlob(0.28 * S, { wSeg: 12, hSeg: 9, amp: 0.14, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.15, seed: 33 });
    for (const [pi, px, py, pz, ps, matP] of [
        [1, -0.52 * S, L.boughY * 1.01, -0.06 * S, 1.12, matMoss],
        [2, 0.06 * S, L.boughY * 1.07, 0.02 * S, 1.00, matLeaf],
        [3, 0.62 * S, L.boughY * 1.03, 0.08 * S, 0.86, matMoss],
        [4, 0.24 * S, L.boughY * 1.09, -0.44 * S, 0.92, matLeaf]
    ]) {
        const puff = makeMesh(`liana_canopy_puff_${pi}`, puffGeo, matP);
        puff.position.set(px, py, pz);
        puff.scale.setScalar(ps);
        puff.rotation.set((rand() - 0.5) * 0.1, pi * 0.7, (rand() - 0.5) * 0.1);
        animGroup.add(puff);
    }
    puffGeo.dispose();

    // Shelf Fungi on Back-Left Trunk (Back-3/4 Polish)
    const fungusGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.2, scaleY: 0.28, scaleZ: 1.0, seed: 44 });
    for (const [si, sy, sxOff, szOff, ss] of [
        [1, L.boughY * 0.36, -0.14 * S, -0.12 * S, 1.0],
        [2, L.boughY * 0.46, -0.12 * S, -0.14 * S, 0.78],
        [3, L.boughY * 0.54, -0.10 * S, -0.13 * S, 0.62]
    ]) {
        const fung = makeMesh(`liana_shelf_fungus_${si}`, fungusGeo, si === 2 ? matLeafTip : matOrchid);
        fung.position.set(L.trunkX + sxOff, sy, L.trunkZ + szOff);
        fung.scale.setScalar(ss);
        fung.rotation.z = 0.14;
        animGroup.add(fung);
    }
    fungusGeo.dispose();

    // 3. Hero Skinned Swaying Hanging Liana (Zeroed Rest Pose)
    const lianaPivot = markNamedPart(mountPivotAtLocal('liana_pivot', animGroup, [L.heroVineX, L.heroVineY, L.heroVineZ], {
        role: 'vine_swing',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-35, 35], z: [-35, 35] },
        idleMotion: { swayAmpDeg: 4.5, swayHz: 0.35 }
    }));

    const heroPts = [
        [0, 0.04 * S, 0],
        [-0.03 * S, -L.heroDropLen * 0.25, 0.02 * S],
        [0.04 * S, -L.heroDropLen * 0.52, -0.02 * S],
        [-0.02 * S, -L.heroDropLen * 0.78, 0.03 * S],
        [0.05 * S, -L.heroDropLen, 0.01 * S]
    ];
    const heroRadii = [L.rHeroVineTop, 0.042 * S, 0.038 * S, 0.032 * S, L.rHeroVineBot];
    const heroVineRig = makeSkinnedTube('hero_liana_vine', heroPts, heroRadii, matVine, {
        boneCount: 4, bonePrefix: 'liana', parent: lianaPivot,
        pinRoot: true, ignoreGroundAlign: true, tubularSeg: 22, radialSeg: 8
    });
    for (let bi = 1; bi < heroVineRig.bones.length; bi++) {
        registerJoint(heroVineRig.bones[bi], {
            role: 'vine_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        });
    }

    // Coiled Knots & Leaves Mounted Directly to Hero Vine Bones (Zero Detachment on Swing)
    const knotGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 0.75, seed: 52 });
    for (let bi = 1; bi < heroVineRig.bones.length; bi++) {
        const bone = heroVineRig.bones[bi];
        const knot = makeMesh(`hero_vine_knot_${bi}`, knotGeo, matBark);
        knot.position.set(0, 0, 0);
        bone.add(knot);
        for (const side of [-1, 1]) {
            const lf = makeMesh(`hero_vine_leaf_${bi}_${side > 0 ? 'l' : 'r'}`, leafGeo, (bi + side) % 2 === 0 ? matLeaf : matLeafTip);
            lf.position.set(side * 0.018 * S, -0.02 * S, side * 0.012 * S);
            lf.rotation.set(0.65 + (rand() - 0.5) * 0.2, side * 1.15 + bi * 0.8, side * 0.35);
            lf.scale.setScalar(0.86 - bi * 0.08);
            bone.add(lf);
        }
    }
    const tipCurl = makeMesh('hero_vine_tip_leaf', leafGeo, matLeafTip);
    tipCurl.position.set(0, 0.01 * S, 0);
    tipCurl.rotation.set(Math.PI - 0.25, 0.4, 0.12);
    tipCurl.scale.setScalar(0.75);
    heroVineRig.tipBone.add(tipCurl);
    knotGeo.dispose();

    // 4. Spiral Trunk Wrap Vine
    const wrapPts = [];
    for (let k = 0; k <= 12; k++) {
        const t = k / 12;
        const idxF = t * 4;
        const i0 = Math.min(3, Math.floor(idxF));
        const frac = idxF - i0;
        const cx = trunkPts[i0][0] + (trunkPts[i0 + 1][0] - trunkPts[i0][0]) * frac;
        const cy = trunkPts[i0][1] + (trunkPts[i0 + 1][1] - trunkPts[i0][1]) * frac;
        const cz = trunkPts[i0][2] + (trunkPts[i0 + 1][2] - trunkPts[i0][2]) * frac;
        const rWrap = (trunkRadii[i0] + (trunkRadii[i0 + 1] - trunkRadii[i0]) * frac) * 0.96;
        const theta = t * Math.PI * 3.4;
        wrapPts.push([cx + Math.cos(theta) * rWrap, cy, cz + Math.sin(theta) * rWrap]);
    }
    const wrapVine = makeMesh('liana_trunk_wrap', makeTaperedTube(wrapPts, [0.030 * S, 0.026 * S, 0.022 * S], 22, 6, { capEnds: true }), matVine);
    animGroup.add(wrapVine);

    // 5. Draped Catenary Liana Loops (Structure Knob: vineDensity)
    const loopConfigs = [
        { pA: trunkPts[2], pB: trunkPts[5], sag: 0.72 * S, zBow: 0.24 * S, r: 0.030 * S, leaves: 4 },
        { pA: trunkPts[3], pB: forkPts[2], sag: 0.56 * S, zBow: -0.18 * S, r: 0.026 * S, leaves: 3 },
        { pA: trunkPts[1], pB: trunkPts[6], sag: 0.95 * S, zBow: 0.34 * S, r: 0.024 * S, leaves: 5 }
    ];
    const activeLoops = L.densityTier === 0 ? 1 : (L.densityTier === 1 ? 2 : 3);
    for (let li = 0; li < activeLoops; li++) {
        const cfg = loopConfigs[li];
        const lPts = [];
        for (let k = 0; k <= 10; k++) {
            const t = k / 10;
            const arch = 4 * t * (1 - t);
            lPts.push([
                cfg.pA[0] + (cfg.pB[0] - cfg.pA[0]) * t,
                cfg.pA[1] + (cfg.pB[1] - cfg.pA[1]) * t - cfg.sag * arch,
                cfg.pA[2] + (cfg.pB[2] - cfg.pA[2]) * t + cfg.zBow * arch
            ]);
        }
        const loopMesh = markNamedPart(makeMesh(`liana_catenary_loop_${li + 1}`, makeTaperedTube(lPts, [cfg.r, cfg.r * 0.85, cfg.r], 18, 6, { capEnds: true }), matVine));
        animGroup.add(loopMesh);

        for (let lfIdx = 0; lfIdx < cfg.leaves; lfIdx++) {
            const sampleIdx = Math.min(9, Math.max(1, Math.round(((lfIdx + 1) / (cfg.leaves + 1)) * 10)));
            const lp = lPts[sampleIdx];
            const leaf = makeMesh(`liana_loop_${li + 1}_leaf_${lfIdx + 1}`, leafGeo, lfIdx % 2 === 0 ? matLeaf : matLeafTip);
            leaf.position.set(lp[0], lp[1], lp[2]);
            leaf.rotation.set(2.1 + (rand() - 0.5) * 0.4, (lfIdx % 2 === 0 ? 0.6 : -0.8) + li * 0.5, (rand() - 0.5) * 0.4);
            leaf.scale.setScalar(0.78 + rand() * 0.22);
            animGroup.add(leaf);
        }
    }

    // 6. Secondary Vertical Hanging Curtain Tendrils (Structure Knob: vineDensity)
    const curtainSpecs = [
        { anchor: [0.64 * S, L.boughY * 0.98, 0.10 * S], drop: L.boughY * 0.48, swayX: 0.06 * S },
        { anchor: [-0.36 * S, L.boughY * 0.96, -0.04 * S], drop: L.boughY * 0.42, swayX: -0.05 * S },
        { anchor: [0.42 * S, L.boughY * 1.04, -0.50 * S], drop: L.boughY * 0.54, swayX: 0.05 * S },
        { anchor: [1.02 * S, L.boughY * 0.92, 0.07 * S], drop: L.boughY * 0.36, swayX: 0.07 * S }
    ];
    const activeCurtains = L.densityTier === 0 ? 0 : (L.densityTier === 1 ? 2 : 4);
    for (let ci = 0; ci < activeCurtains; ci++) {
        const cs = curtainSpecs[ci];
        const cPts = [
            [cs.anchor[0], cs.anchor[1] + 0.03 * S, cs.anchor[2]],
            [cs.anchor[0] + cs.swayX, cs.anchor[1] - cs.drop * 0.35, cs.anchor[2] + 0.03 * S],
            [cs.anchor[0] - cs.swayX * 0.7, cs.anchor[1] - cs.drop * 0.70, cs.anchor[2] - 0.02 * S],
            [cs.anchor[0] + cs.swayX * 0.5, cs.anchor[1] - cs.drop, cs.anchor[2] + 0.02 * S]
        ];
        const tendril = makeMesh(`liana_tendril_${ci + 1}`, makeTaperedTube(cPts, [0.024 * S, 0.020 * S, 0.016 * S, 0.011 * S], 14, 6, { capEnds: true }), matVine);
        animGroup.add(tendril);

        for (let k = 1; k <= 2; k++) {
            const tp = cPts[k];
            const tLeaf = makeMesh(`liana_tendril_${ci + 1}_leaf_${k}`, leafGeo, k === 2 ? matLeafTip : matLeaf);
            tLeaf.position.set(tp[0], tp[1], tp[2]);
            tLeaf.rotation.set(1.8 + (rand() - 0.5) * 0.3, ci * 1.3 + k * 2.1, (rand() - 0.5) * 0.3);
            tLeaf.scale.setScalar(0.68);
            animGroup.add(tLeaf);
        }
    }

    // 7. Tropical Orchid Blossoms & Bioluminescent Dew-Pods (Structure Knob: hasOrchidBlossoms)
    if (L.hasOrchidBlossoms) {
        const petalGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.32, scaleZ: 1.45, seed: 71 });
        const coreGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 72 });
        const orchidSpots = [
            [-0.64 * S, L.boughY * 0.88, 0.02 * S, [0.3, 0.4, 0]],
            [0.36 * S, L.boughY * 1.03, 0.14 * S, [0.2, -0.3, 0.1]],
            [-0.42 * S, L.plinthH + 0.18 * S, 0.56 * S, [-0.15, 0.25, 0]]
        ];
        for (let oi = 0; oi < orchidSpots.length; oi++) {
            const [ox, oy, oz, oRot] = orchidSpots[oi];
            const core = makeMesh(`liana_orchid_core_${oi + 1}`, coreGeo, matGlow, false);
            core.position.set(ox, oy, oz);
            animGroup.add(core);
            for (let p = 0; p < 4; p++) {
                const pAng = (p / 4) * Math.PI * 2 + oi * 0.6;
                const petal = makeMesh(`liana_orchid_${oi + 1}_petal_${p + 1}`, petalGeo, matOrchid);
                petal.position.set(ox + Math.cos(pAng) * 0.065 * S, oy + 0.01 * S, oz + Math.sin(pAng) * 0.065 * S);
                petal.rotation.set(oRot[0] + 0.25, -pAng + Math.PI * 0.5, oRot[2]);
                animGroup.add(petal);
            }
        }
        petalGeo.dispose();
        coreGeo.dispose();

        const dewShellGeo = makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 81 });
        const dewCoreGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.04, seed: 82 });
        const podAnchors = [
            [-0.18 * S, L.boughY * 0.99, 0.02 * S, 0.26 * S],
            [0.52 * S, L.boughY * 0.98, 0.10 * S, 0.32 * S],
            [0.88 * S, L.boughY * 0.94, 0.08 * S, 0.22 * S]
        ];
        for (let di = 0; di < podAnchors.length; di++) {
            const [dx, dy, dz, stemLen] = podAnchors[di];
            makeStrutBetween(`liana_dew_stem_${di + 1}`, [dx, dy + 0.03 * S, dz], [dx, dy - stemLen, dz], 0.010 * S, matVine, { parent: animGroup, embed: 0.015 * S });
            const podCore = makeMesh(`liana_dew_core_${di + 1}`, dewCoreGeo, matGlow, false);
            podCore.position.set(dx, dy - stemLen - 0.05 * S, dz);
            const podShell = makeMesh(`liana_dew_shell_${di + 1}`, dewShellGeo, matDew, false);
            podShell.position.set(dx, dy - stemLen - 0.05 * S, dz);
            animGroup.add(podCore, podShell);
        }
        dewShellGeo.dispose();
        dewCoreGeo.dispose();
    }

    leafGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.06 * S, L.boughY * 1.16, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('custom_vine_grip', heroVineRig.bones[2], [0, 0, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_liana_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([trunkMesh, forkBranch], { name: 'col_liana_bough', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(heroVineRig.mesh, { name: 'col_liana_vine', type: 'capsule', parentNode: lianaPivot, axis: 'y', layer: 'foliage' });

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