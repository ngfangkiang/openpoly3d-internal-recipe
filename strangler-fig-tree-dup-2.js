// Asset: strangler_fig_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Hero tropical strangler fig tree with braided aerial root lattice, cloud-puff canopy, and mossy shrine accent.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'strangler_fig_tree',
    name: 'Strangler Fig Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['tree', 'strangler_fig', 'banyan', 'jungle', 'tropical', 'nature', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_rainforest', options: ['emerald_rainforest', 'autumn_banyan', 'twilight_sacred'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.3 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasAerialVinesAndShrine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Strangler Fig', values: { colorway: 'emerald_rainforest', accentColor: '', trunkHeight: 3.4, foliageSpread: 1.0, hasAerialVinesAndShrine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Fig Sapling', values: { colorway: 'emerald_rainforest', accentColor: '', trunkHeight: 2.6, foliageSpread: 0.8, hasAerialVinesAndShrine: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Banyan Giant', values: { colorway: 'autumn_banyan', accentColor: '', trunkHeight: 4.4, foliageSpread: 1.25, hasAerialVinesAndShrine: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sacred Twilight Fig', values: { colorway: 'twilight_sacred', accentColor: '#00E5FF', trunkHeight: 3.7, foliageSpread: 1.05, hasAerialVinesAndShrine: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Golden Canopy', values: { colorway: 'autumn_banyan', accentColor: '#FF9E2C', trunkHeight: 3.1, foliageSpread: 1.15, hasAerialVinesAndShrine: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mossy_jungle_ruin_arch', 'giant_monstera_fern_clump', 'ancient_banyan_shrine_lantern', 'tropical_river_stepping_stones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeBranchingTree, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_rainforest', 'autumn_banyan', 'twilight_sacred'], 'emerald_rainforest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.6, 4.4, 3.4);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const hasAerialVinesAndShrine = options.hasAerialVinesAndShrine !== undefined ? Boolean(options.hasAerialVinesAndShrine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, foliageSpread, hasAerialVinesAndShrine, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_rainforest: {
            bark: '#8C6239', hostBark: '#5C3D24', soil: '#6B6862', moss: '#529A42',
            canopy: '#2F7D3C', canopyTip: '#5CB84E', fruit: '#C9483B',
            fernBase: '#286434', fernTip: '#64BD52', glow: '#FFAE38'
        },
        autumn_banyan: {
            bark: '#94673E', hostBark: '#634126', soil: '#746A5E', moss: '#6C9440',
            canopy: '#B85B2E', canopyTip: '#E09236', fruit: '#A83246',
            fernBase: '#4B6E30', fernTip: '#9BB042', glow: '#FF9E2C'
        },
        twilight_sacred: {
            bark: '#6E5A52', hostBark: '#473B3C', soil: '#59606E', moss: '#3B7E68',
            canopy: '#225D58', canopyTip: '#3FA18A', fruit: '#D45478',
            fernBase: '#1F524C', fernTip: '#4AC2A6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_rainforest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.28 * S,
        rPlinth: 1.92 * S,
        trunkH: trunkHeight * S,
        rBase: 0.44 * S,
        rCageTop: 0.48 * S,
        rCageFoot: 1.12 * S,
        canopySpread: foliageSpread * S,
        rCanopyMain: 1.38 * foliageSpread * S,
        hasAerialVinesAndShrine: hasAerialVinesAndShrine ? 1 : 0
    });

    const matSoil = makeMat('mat_fig_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matBark = makeMat('mat_fig_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matHostBark = makeMat('mat_fig_host_bark', 'wood_natural', {
        color: pal.hostBark, roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });
    const matMoss = makeMat('mat_fig_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02
    });
    const matCanopy = makeMat('mat_fig_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.66, metalness: 0.03, aoBottom: 0.62, aoTop: 1.06
    });
    const matCanopyTip = makeMat('mat_fig_canopy_tip', 'primary_surface', {
        color: pal.canopyTip, roughness: 0.60, metalness: 0.03, aoBottom: 0.70, aoTop: 1.08
    });
    const matFruit = makeMat('mat_fig_fruit', 'organic_skin', {
        color: pal.fruit, roughness: 0.34, metalness: 0.05
    });
    const matBronze = makeMat('mat_fig_bronze', 'metal_hardware', {
        color: '#8C6E3B', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_fig_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: seed + 17, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_fig_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_rainforest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fig_bark) matByName.mat_fig_bark.color.set(p.bark);
        if (matByName.mat_fig_host_bark) matByName.mat_fig_host_bark.color.set(p.hostBark);
        if (matByName.mat_fig_soil) matByName.mat_fig_soil.color.set(p.soil);
        if (matByName.mat_fig_moss) matByName.mat_fig_moss.color.set(p.moss);
        if (matByName.mat_fig_canopy) matByName.mat_fig_canopy.color.set(p.canopy);
        if (matByName.mat_fig_canopy_tip) matByName.mat_fig_canopy_tip.color.set(p.canopyTip);
        if (matByName.mat_fig_fruit) matByName.mat_fig_fruit.color.set(p.fruit);
        if (matByName.mat_fig_glow) {
            matByName.mat_fig_glow.color.set(g);
            setDayEmissive(matByName.mat_fig_glow, g, 0.18);
            setNightEmissive(matByName.mat_fig_glow, g, 1.55);
        }
    });

    const plinthGroup = makeGroup('fig_plinth_group');
    const trunkGroup = makeGroup('fig_trunk_group');
    const canopyGroup = makeGroup('fig_canopy_group');
    animGroup.add(plinthGroup, trunkGroup, canopyGroup);

    const plinthBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.25],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.90, L.plinthH * 0.88],
        [0, L.plinthH * 0.88]
    ], 24);
    const plinthBase = markNamedPart(makeMesh('fig_plinth_stone', plinthBaseGeo, matSoil));
    plinthGroup.add(plinthBase);

    const mossCapGeo = makeLatheProfile([
        [0, L.plinthH * 0.74],
        [L.rPlinth * 0.92, L.plinthH * 0.74],
        [L.rPlinth * 0.95, L.plinthH * 0.88],
        [L.rPlinth * 0.84, L.plinthH * 1.02],
        [L.rPlinth * 0.45, L.plinthH * 1.12],
        [0, L.plinthH * 1.15]
    ], 24);
    const mossCap = markNamedPart(makeMesh('fig_plinth_moss_cap', mossCapGeo, matMoss));
    plinthGroup.add(mossCap);

    const groundY = L.plinthH * 0.96;

    const tree = makeBranchingTree('fig_host_trunk', matHostBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rBase * 0.68,
        rootFlare: 1.55,
        branchCount: 5,
        subBranches: 2,
        lean: 0.06,
        seed: seed + 101
    });
    tree.group.position.set(0, groundY - 0.05 * S, 0);
    markNamedPart(tree.trunkMesh);
    trunkGroup.add(tree.group);

    const rootCount = 7;
    const rootAnchors = [];
    for (let i = 0; i < rootCount; i++) {
        const baseAng = (i / rootCount) * Math.PI * 2 + 0.22;
        const twistDir = i % 2 === 0 ? 1 : -1;
        const topY = groundY + L.trunkH * (0.64 + (i % 3) * 0.08);
        const rTop = L.rCageTop * (0.62 + (i % 2) * 0.14);
        const rMid = L.rCageTop * (0.98 + (i % 3) * 0.10);
        const rFoot = Math.min(L.rCageFoot * (0.92 + (i % 3) * 0.12), L.rPlinth * 0.80);
        const pts = [];
        const rads = [];
        const steps = 7;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const ang = baseAng + twistDir * (0.58 * Math.sin(t * Math.PI * 0.95) + 0.28 * t);
            const y = topY * (1 - t) + (groundY - 0.08 * S) * t;
            const r = t < 0.45
                ? rTop + (rMid - rTop) * (t / 0.45)
                : rMid + (rFoot - rMid) * Math.pow((t - 0.45) / 0.55, 1.35);
            pts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
            rads.push((0.065 + 0.095 * Math.pow(t, 0.85)) * S);
        }
        rootAnchors.push(pts);
        const rootGeo = makeTaperedTube(pts, rads, 14, 7, { capEnds: true });
        const rootMesh = markNamedPart(makeMesh(`strangler_root_${i + 1}`, rootGeo, matBark));
        trunkGroup.add(rootMesh);
    }

    for (let i = 0; i < 5; i++) {
        const aPts = rootAnchors[i];
        const bPts = rootAnchors[(i + 1) % rootCount];
        const pStart = aPts[2 + (i % 2)];
        const pEnd = bPts[4 - (i % 2)];
        const midX = (pStart[0] + pEnd[0]) * 0.56;
        const midY = (pStart[1] + pEnd[1]) * 0.5 + 0.08 * S;
        const midZ = (pStart[2] + pEnd[2]) * 0.56;
        const bridgeGeo = makeTaperedTube([pStart, [midX, midY, midZ], pEnd], [0.055 * S, 0.042 * S, 0.055 * S], 8, 6, { capEnds: true });
        const bridgeMesh = makeMesh(`root_graft_bridge_${i + 1}`, bridgeGeo, matBark);
        trunkGroup.add(bridgeMesh);
    }

    const crownOriginY = groundY - 0.05 * S;
    const crownCenterY = crownOriginY + tree.canopyCenter[1];
    let canopyTopY = crownCenterY + L.rCanopyMain * 0.65;

    const mainCrownGeo = makeSmoothBlob(L.rCanopyMain * 0.82, {
        wSeg: 16, hSeg: 12, amp: 0.11, freq: 2.2,
        scaleX: 1.24, scaleY: 0.72, scaleZ: 1.18, seed: seed + 31
    });
    const mainCrown = markNamedPart(makeMesh('fig_canopy_crown_main', mainCrownGeo, matCanopy));
    mainCrown.position.set(tree.canopyCenter[0], crownCenterY + 0.14 * S, tree.canopyCenter[2]);
    canopyGroup.add(mainCrown);

    const upperPuffGeo = makeSmoothBlob(L.rCanopyMain * 0.58, {
        wSeg: 14, hSeg: 10, amp: 0.12, freq: 2.5,
        scaleX: 1.16, scaleY: 0.68, scaleZ: 1.12, seed: seed + 47
    });
    const upperPuff = markNamedPart(makeMesh('fig_canopy_crown_top', upperPuffGeo, matCanopyTip));
    upperPuff.position.set(tree.canopyCenter[0] + 0.12 * S, crownCenterY + L.rCanopyMain * 0.44, tree.canopyCenter[2] - 0.08 * S);
    canopyGroup.add(upperPuff);
    canopyTopY = Math.max(canopyTopY, upperPuff.position.y + L.rCanopyMain * 0.58 * 0.68);

    const tipSlice = tree.branchTips.slice(0, 7);
    const boughAnchors = [];
    for (let ti = 0; ti < tipSlice.length; ti++) {
        const tip = tipSlice[ti];
        const wx = tip.pos[0] * L.canopySpread / S;
        const wy = crownOriginY + tip.pos[1];
        const wz = tip.pos[2] * L.canopySpread / S;
        boughAnchors.push([wx, wy, wz]);

        const rPuff = (0.56 + (ti % 3) * 0.11) * L.canopySpread;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 12, hSeg: 9, amp: 0.13, freq: 2.4,
            scaleX: 1.22, scaleY: 0.66, scaleZ: 1.15, seed: seed + 61 + ti * 13
        });
        const useBright = ti % 2 === 0;
        const puff = makeMesh(`fig_canopy_lobe_${ti + 1}`, puffGeo, useBright ? matCanopyTip : matCanopy);
        puff.position.set(wx, wy + 0.16 * S, wz);
        puff.rotation.y = (rand() - 0.5) * 0.6;
        canopyGroup.add(puff);
    }

    const fruitGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.92, scaleY: 1.16, scaleZ: 0.92, seed: seed + 88 });
    for (let fi = 0; fi < Math.min(5, boughAnchors.length); fi++) {
        const ba = boughAnchors[fi];
        const fruit = makeMesh(`fig_fruit_cluster_${fi + 1}`, fruitGeo, matFruit);
        fruit.position.set(ba[0] * 0.84, ba[1] - 0.14 * S, ba[2] * 0.84);
        canopyGroup.add(fruit);
    }
    fruitGeo.dispose();

    const boulderA = markNamedPart(makeMesh('fig_moss_boulder_l', makeImplicitBlob([
        { op: 'add', pos: [0, 0.18 * S, 0], r: 0.26 * S },
        { op: 'add', pos: [0.22 * S, 0.14 * S, 0.08 * S], r: 0.20 * S },
        { op: 'sub', pos: [-0.08 * S, 0.34 * S, 0.14 * S], r: 0.12 * S }
    ], { resolution: 14, blend: 0.14 * S, noiseAmp: 0.025, seed: seed + 203 }), matSoil));
    boulderA.position.set(-L.rPlinth * 0.56, groundY - 0.04 * S, L.rPlinth * 0.34);
    plinthGroup.add(boulderA);

    const boulderB = makeMesh('fig_moss_boulder_b', makeImplicitBlob([
        { op: 'add', pos: [0, 0.15 * S, 0], r: 0.22 * S },
        { op: 'add', pos: [-0.18 * S, 0.12 * S, -0.10 * S], r: 0.18 * S }
    ], { resolution: 12, blend: 0.12 * S, noiseAmp: 0.02, seed: seed + 219 }), matSoil);
    boulderB.position.set(L.rPlinth * 0.44, groundY - 0.04 * S, -L.rPlinth * 0.52);
    plinthGroup.add(boulderB);

    const tabletStone = markNamedPart(makeMesh('fig_sanctuary_tablet', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.54 * S, 0.18 * S, 0.04 * S, 2, 2.4, 0.90)), matSoil));
    tabletStone.position.set(-L.rPlinth * 0.42, groundY + 0.23 * S, L.rPlinth * 0.52);
    tabletStone.rotation.set(-0.06, 0.38, 0.03);
    plinthGroup.add(tabletStone);

    const tabletDecalMat = makeCanvasDecal('mat_fig_tablet_glyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.soil, primaryColor: '#DCE8C8', accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('fig_tablet_motif', tabletStone, tabletDecalMat, [0.32 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: plinthGroup
    });

    const fernPlacements = [
        [L.rPlinth * 0.62, L.rPlinth * 0.22, 0.44 * S],
        [-L.rPlinth * 0.28, -L.rPlinth * 0.62, 0.48 * S],
        [-L.rPlinth * 0.64, -L.rPlinth * 0.18, 0.40 * S]
    ];
    for (let fi = 0; fi < fernPlacements.length; fi++) {
        const [fx, fz, fh] = fernPlacements[fi];
        const fern = makeGroundFoliageClump(`fig_understory_fern_${fi + 1}`, matFern, {
            blades: 7, width: fh * 0.72, height: fh, tiltDeg: 42
        });
        fern.position.set(fx, groundY - 0.03 * S, fz);
        fern.rotation.y = fi * 2.1;
        plinthGroup.add(fern);
    }

    if (hasAerialVinesAndShrine) {
        const vineCount = Math.min(6, boughAnchors.length);
        for (let vi = 0; vi < vineCount; vi++) {
            const ba = boughAnchors[vi];
            const distXZ = Math.hypot(ba[0], ba[2]) || 0.001;
            const clampDist = Math.min(distXZ * 0.88, L.rPlinth * 0.76);
            const vx = (ba[0] / distXZ) * clampDist;
            const vz = (ba[2] / distXZ) * clampDist;
            const topVineY = ba[1] + 0.04 * S;
            const groundedVine = vi % 2 === 0;
            const botVineY = groundedVine ? groundY - 0.05 * S : groundY + L.trunkH * 0.26;
            const swayX = Math.cos(vi * 1.7) * 0.09 * S;
            const swayZ = Math.sin(vi * 1.7) * 0.09 * S;
            const vPts = [
                [vx * 0.92, topVineY, vz * 0.92],
                [vx + swayX, topVineY * 0.68 + botVineY * 0.32, vz + swayZ],
                [vx - swayX * 0.7, topVineY * 0.34 + botVineY * 0.66, vz - swayZ * 0.7],
                [vx, botVineY, vz]
            ];
            const vRads = groundedVine
                ? [0.036 * S, 0.028 * S, 0.026 * S, 0.042 * S]
                : [0.032 * S, 0.024 * S, 0.018 * S, 0.010 * S];
            const vineGeo = makeTaperedTube(vPts, vRads, 12, 6, { capEnds: true });
            const vineMesh = makeMesh(`aerial_curtain_root_${vi + 1}`, vineGeo, matBark);
            trunkGroup.add(vineMesh);
        }

        const lanX = L.rCageFoot * 0.58;
        const lanZ = L.rCageFoot * 0.64;
        const lanTopY = groundY + L.trunkH * 0.44;
        const lanBodyY = lanTopY - 0.36 * S;
        makeStrutBetween('shrine_lantern_arm', [L.rBase * 0.55, lanTopY + 0.06 * S, L.rBase * 0.48], [lanX, lanTopY, lanZ], 0.030 * S, matBark, { parent: trunkGroup, embed: 0.03 * S });
        makeStrutBetween('shrine_lantern_chain', [lanX, lanTopY, lanZ], [lanX, lanBodyY + 0.18 * S, lanZ], 0.014 * S, matBronze, { parent: trunkGroup, embed: 0.02 * S });

        const lanRoofGeo = makeLatheProfile([
            [0, 0.16 * S], [0.04 * S, 0.14 * S], [0.18 * S, 0.04 * S], [0.20 * S, 0], [0, 0]
        ], 8);
        const lanRoof = markNamedPart(makeMesh('shrine_lantern_cap', lanRoofGeo, matBronze));
        lanRoof.position.set(lanX, lanBodyY + 0.07 * S, lanZ);
        trunkGroup.add(lanRoof);

        const lanCore = markNamedPart(makeMesh('shrine_lantern_core', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 2, 2.5), matGlow, false));
        lanCore.position.set(lanX, lanBodyY - 0.03 * S, lanZ);
        trunkGroup.add(lanCore);

        const lanBase = makeMesh('shrine_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5), matBronze);
        lanBase.position.set(lanX, lanBodyY - 0.15 * S, lanZ);
        trunkGroup.add(lanBase);

        const mushSpecs = [
            [L.rPlinth * 0.34, groundY + 0.08 * S, L.rPlinth * 0.56, 0.11 * S],
            [L.rPlinth * 0.46, groundY + 0.05 * S, L.rPlinth * 0.48, 0.08 * S],
            [-L.rPlinth * 0.18, groundY + 0.07 * S, L.rPlinth * 0.62, 0.09 * S],
            [L.rPlinth * 0.22, groundY + 0.05 * S, -L.rPlinth * 0.58, 0.08 * S]
        ];
        for (let mi = 0; mi < mushSpecs.length; mi++) {
            const [mx, my, mz, mr] = mushSpecs[mi];
            const stem = makeMesh(`glow_mushroom_stem_${mi + 1}`, makeLatheProfile([
                [0, 0], [mr * 0.34, 0], [mr * 0.24, mr * 1.1], [0, mr * 1.1]
            ], 8), matSoil);
            stem.position.set(mx, my - mr * 0.85, mz);
            const cap = makeMesh(`glow_mushroom_cap_${mi + 1}`, makeLatheProfile([
                [0, mr * 0.65], [mr * 0.72, mr * 0.52], [mr, mr * 0.12], [mr * 0.88, 0], [0, 0]
            ], 10), matGlow, false);
            cap.position.set(mx, my + mr * 0.15, mz);
            plinthGroup.add(stem, cap);
        }
    }

    addSocket('front_entry', animGroup, [0, groundY, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('familiar_perch', animGroup, [L.rBase * 0.92, groundY + L.trunkH * 0.86, L.rBase * 0.45], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, canopyTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthGroup, { name: 'col_fig_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkGroup, { name: 'col_fig_trunk', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_fig_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}