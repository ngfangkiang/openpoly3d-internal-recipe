// Asset: strangler_fig_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi strangler fig with braided aerial root lattice, host core, cloud-puff canopy & rainforest understory.

export const meta = {
    id: 'strangler_fig_tree',
    name: 'Strangler Fig Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_landmark', 'hollow_root_alcove', 'night_bioluminescence'],
    sceneTags: ['tree', 'strangler_fig', 'banyan', 'tropical', 'rainforest', 'jungle', 'roots', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'rainforest_emerald', options: ['rainforest_emerald', 'monsoon_moss', 'golden_banyan', 'twilight_mystic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.6, step: 0.3 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasAerialRootsAndEpiphytes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Rainforest Strangler Fig',
            values: { season: 'rainforest_emerald', accentColor: '', trunkHeight: 4.6, foliageSpread: 1.0, canopyTiers: 3, hasAerialRootsAndEpiphytes: true, nightMode: false }
        },
        compact_min: {
            label: 'Young Sapling Fig',
            values: { season: 'monsoon_moss', accentColor: '', trunkHeight: 3.8, foliageSpread: 0.85, canopyTiers: 2, hasAerialRootsAndEpiphytes: false, nightMode: false }
        },
        grand_max: {
            label: 'Ancient Golden Banyan',
            values: { season: 'golden_banyan', accentColor: '', trunkHeight: 5.6, foliageSpread: 1.2, canopyTiers: 4, hasAerialRootsAndEpiphytes: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bioluminescent Canopy',
            values: { season: 'twilight_mystic', accentColor: '#00E5FF', trunkHeight: 4.9, foliageSpread: 1.05, canopyTiers: 3, hasAerialRootsAndEpiphytes: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Broad Crown Fig',
            values: { season: 'golden_banyan', accentColor: '#FF9E2C', trunkHeight: 4.3, foliageSpread: 1.15, canopyTiers: 4, hasAerialRootsAndEpiphytes: false, nightMode: false }
        }
    },
    relatedAssets: ['tropical_moss_boulder', 'jungle_fern_cluster', 'ancient_moss_shrine_pillar', 'hanging_vine_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['rainforest_emerald', 'monsoon_moss', 'golden_banyan', 'twilight_mystic'], 'rainforest_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.8, 5.6, 4.6);
    const foliageSpread = clamp(options.foliageSpread, 0.85, 1.2, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasAerialRootsAndEpiphytes = options.hasAerialRootsAndEpiphytes !== undefined ? Boolean(options.hasAerialRootsAndEpiphytes) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, canopyTiers, hasAerialRootsAndEpiphytes, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        rainforest_emerald: {
            bark: '#7B5E45', hostWood: '#523C2B', soil: '#5E4B3A', moss: '#4F8B3E', stone: '#767E78',
            foliageMain: '#2E7A44', foliageBright: '#54A84E', epiphyte: '#E86A8C', fig: '#8F3D5E', glow: '#FFBE42'
        },
        monsoon_moss: {
            bark: '#6E5A49', hostWood: '#463A30', soil: '#4F4438', moss: '#3F7E44', stone: '#687470',
            foliageMain: '#246642', foliageBright: '#479458', epiphyte: '#F0A44B', fig: '#7A3B52', glow: '#78F59A'
        },
        golden_banyan: {
            bark: '#8A6744', hostWood: '#5C412A', soil: '#6A533C', moss: '#6B943D', stone: '#847E72',
            foliageMain: '#5C8A34', foliageBright: '#A6B83E', epiphyte: '#F27D42', fig: '#B54A42', glow: '#FF9E2C'
        },
        twilight_mystic: {
            bark: '#5B4E5C', hostWood: '#3B313E', soil: '#443E4B', moss: '#367568', stone: '#636A78',
            foliageMain: '#245E64', foliageBright: '#3D968A', epiphyte: '#D966B8', fig: '#784696', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.rainforest_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = trunkHeight / 4.6;
    const L = strictLayout({
        hScale,
        trunkHeight,
        foliageSpread,
        canopyTiers,
        hasAerialRootsAndEpiphytes,
        plinthH: 0.34 * hScale,
        rPlinth: 2.15 * Math.max(0.92, hScale * 0.96),
        rBase: 0.56 * hScale,
        rHost: 0.28 * hScale,
        hostHeight: trunkHeight * 0.56,
        collarY: trunkHeight * 0.54,
        canopyBaseY: trunkHeight * 0.72,
        rCanopy: 2.15 * foliageSpread * hScale,
        rPuff: 0.92 * foliageSpread * hScale,
        rFruit: 0.085 * hScale,
        rPod: 0.095 * hScale
    });

    const matBark = makeMat('mat_fig_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark',
        weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.64, aoTop: 1.04
    });
    const matHostWood = makeMat('mat_fig_host_wood', 'wood_natural', {
        color: pal.hostWood, roughness: 0.85, metalness: 0.02, microKind: 'wood',
        aoBottom: 0.54, aoTop: 0.96
    });
    const matSoil = makeMat('mat_fig_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02, microKind: 'stone',
        aoBottom: 0.62, aoTop: 1.02
    });
    const matMoss = makeMat('mat_fig_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.68, aoTop: 1.05
    });
    const matStone = makeMat('mat_fig_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone',
        weathering: 'subtle', aoBottom: 0.66, aoTop: 1.04
    });
    const matFoliageMain = makeMat('mat_fig_foliage_main', 'primary_surface', {
        color: pal.foliageMain, roughness: 0.72, metalness: 0.02, aoBottom: 0.66, aoTop: 1.08
    });
    const matFoliageBright = makeMat('mat_fig_foliage_bright', 'primary_surface', {
        color: pal.foliageBright, roughness: 0.66, metalness: 0.02, aoBottom: 0.72, aoTop: 1.10
    });
    const matFigFruit = makeMat('mat_fig_fruit', 'organic_skin', {
        color: pal.fig, roughness: 0.24, metalness: 0.06, aoBottom: 0.74, aoTop: 1.08
    });
    const matEpiphyte = makeMat('mat_fig_epiphyte', 'cloth_accent', {
        color: pal.epiphyte, roughness: 0.42, metalness: 0.04, aoBottom: 0.76, aoTop: 1.08
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 41, baseColor: pal.foliageMain, tipColor: pal.foliageBright
    });
    const matFern = makeMat('mat_fig_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.70, metalness: 0.02, aoBottom: 0.50, aoTop: 1.05
    });
    const matGlow = makeMat('mat_fig_biolum_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.rainforest_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fig_bark) matByName.mat_fig_bark.color.set(p.bark);
        if (matByName.mat_fig_host_wood) matByName.mat_fig_host_wood.color.set(p.hostWood);
        if (matByName.mat_fig_soil) matByName.mat_fig_soil.color.set(p.soil);
        if (matByName.mat_fig_moss) matByName.mat_fig_moss.color.set(p.moss);
        if (matByName.mat_fig_stone) matByName.mat_fig_stone.color.set(p.stone);
        if (matByName.mat_fig_foliage_main) matByName.mat_fig_foliage_main.color.set(p.foliageMain);
        if (matByName.mat_fig_foliage_bright) matByName.mat_fig_foliage_bright.color.set(p.foliageBright);
        if (matByName.mat_fig_fruit) matByName.mat_fig_fruit.color.set(p.fig);
        if (matByName.mat_fig_epiphyte) matByName.mat_fig_epiphyte.color.set(p.epiphyte);
        if (matByName.mat_fig_biolum_glow) {
            matByName.mat_fig_biolum_glow.color.set(g);
            setDayEmissive(matByName.mat_fig_biolum_glow, g, 0.24);
            setNightEmissive(matByName.mat_fig_biolum_glow, g, 1.55);
        }
    });

    // 1. Miniature Diorama Plinth (Soil Base + Mossy Turf Cap)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.38],
        [L.rPlinth * 0.96, L.plinthH * 0.84],
        [L.rPlinth * 0.82, L.plinthH],
        [0, L.plinthH * 1.06]
    ], 18);
    const plinthMesh = markNamedPart(makeMesh('fig_earth_plinth', plinthGeo, matSoil));
    animGroup.add(plinthMesh);

    const mossCapGeo = makeLatheProfile([
        [0, L.plinthH * 0.82],
        [L.rPlinth * 0.89, L.plinthH * 0.82],
        [L.rPlinth * 0.86, L.plinthH * 1.02],
        [L.rPlinth * 0.52, L.plinthH * 1.14],
        [0, L.plinthH * 1.18]
    ], 16);
    const mossCap = markNamedPart(makeMesh('fig_moss_mound', mossCapGeo, matMoss));
    animGroup.add(mossCap);

    const groundY = L.plinthH * 0.95;

    // 2. Decaying Inner Host Trunk Core (Enveloped inside the strangler lattice)
    const hostPts = [
        [0.02 * L.hScale, groundY - 0.08 * L.hScale, -0.02 * L.hScale],
        [-0.03 * L.hScale, groundY + L.hostHeight * 0.36, 0.04 * L.hScale],
        [0.04 * L.hScale, groundY + L.hostHeight * 0.72, -0.03 * L.hScale],
        [-0.02 * L.hScale, groundY + L.hostHeight, 0.01 * L.hScale]
    ];
    const hostGeo = makeTaperedTube(hostPts, [L.rHost * 1.18, L.rHost * 0.92, L.rHost * 0.74, L.rHost * 0.56], 12, 8);
    const hostCore = markNamedPart(makeMesh('fig_host_trunk_core', hostGeo, matHostWood));
    animGroup.add(hostCore);

    // 3. Upper Branching Trunk & Spreading Crown Boughs (starts at strangler collar)
    const treeRes = makeBranchingTree('fig_crown_boughs', matBark, {
        trunkHeight: L.trunkHeight * 0.62,
        baseRadius: L.rBase * 0.86,
        rootFlare: 1.35,
        branchCount: 5,
        subBranches: 2,
        lean: 0.08,
        seed: 73
    });
    treeRes.group.position.set(0, groundY + L.collarY * 0.68, 0);
    markNamedPart(treeRes.trunkMesh);
    animGroup.add(treeRes.group);

    // 4. Signature Strangler Fig Braided Root Lattice Cage (7 sinuous buttress columns)
    const rootCount = 7;
    const rootAngles = [];
    const rootMidPoints = [];
    for (let i = 0; i < rootCount; i++) {
        // Leave a slightly wider arched opening on front (+Z) so the hollow lattice reads dramatically
        const baseAng = (i / rootCount) * Math.PI * 2 + 0.34;
        const twistDir = i % 2 === 0 ? 1 : -1;
        const flareRadius = L.rPlinth * (0.64 + (i % 3) * 0.065);
        const midRadius = L.rBase * (0.98 + (i % 2) * 0.16);
        const topRadius = L.rBase * 0.56;

        const a0 = baseAng + twistDir * 0.32;
        const a1 = baseAng + twistDir * 0.16;
        const a2 = baseAng - twistDir * 0.10;
        const a3 = baseAng - twistDir * 0.24;

        const yTop = groundY + L.collarY + 0.38 * L.hScale;
        const yUpper = groundY + L.collarY * 0.72;
        const yMid = groundY + L.collarY * 0.36;
        const yFoot = groundY - 0.06 * L.hScale;

        const pTop = [Math.sin(a0) * topRadius, yTop, Math.cos(a0) * topRadius];
        const pUpper = [Math.sin(a1) * midRadius * 0.92, yUpper, Math.cos(a1) * midRadius * 0.92];
        const pMid = [Math.sin(a2) * midRadius * 1.18, yMid, Math.cos(a2) * midRadius * 1.18];
        const pFlare = [Math.sin(a3) * flareRadius * 0.84, groundY + 0.24 * L.hScale, Math.cos(a3) * flareRadius * 0.84];
        const pFoot = [Math.sin(a3) * flareRadius, yFoot, Math.cos(a3) * flareRadius];

        const rThick = (0.145 + (i % 3) * 0.022) * L.hScale;
        const rootGeo = makeTaperedTube(
            [pTop, pUpper, pMid, pFlare, pFoot],
            [rThick * 0.92, rThick * 0.82, rThick * 1.05, rThick * 1.24, rThick * 0.65],
            14, 7
        );
        const rootMesh = makeMesh(`fig_strangler_root_${i + 1}`, rootGeo, matBark);
        if (i === 0 || i === 3) markNamedPart(rootMesh);
        animGroup.add(rootMesh);
        rootAngles.push(a2);
        rootMidPoints.push({ pUpper, pMid });
    }

    // Anastomosing lateral root bridges fusing adjacent strangler columns into a lattice cage
    for (let i = 0; i < rootCount; i++) {
        if (i === 6) continue; // Keep front arch visually open
        const next = (i + 1) % rootCount;
        const ptA = i % 2 === 0 ? rootMidPoints[i].pUpper : rootMidPoints[i].pMid;
        const ptB = i % 2 === 0 ? rootMidPoints[next].pMid : rootMidPoints[next].pUpper;
        makeStrutBetween(`fig_root_bridge_${i + 1}`, ptA, ptB, [0.068 * L.hScale, 0.058 * L.hScale], matBark, {
            parent: animGroup, embed: 0.05 * L.hScale, radialSeg: 6
        });
    }

    // 5. Layered Cloud-Puff Vinyl Canopy (Tiered, Two-Tone Depth, 4-View Silhouette)
    const canopyAnchorY = groundY + L.canopyBaseY;
    const lowerRingCount = 5;
    const boughAnchors = [];
    for (let i = 0; i < lowerRingCount; i++) {
        const ang = (i / lowerRingCount) * Math.PI * 2 + 0.22;
        const dist = L.rCanopy * (0.52 + (i % 2) * 0.14);
        const px = Math.sin(ang) * dist;
        const pz = Math.cos(ang) * dist;
        const py = canopyAnchorY + (i % 2 === 0 ? 0.18 : -0.06) * L.hScale;
        const puffScale = 0.88 + (i % 3) * 0.10;
        const puffGeo = makeSmoothBlob(L.rPuff * puffScale, {
            wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.2,
            scaleX: 1.24, scaleY: 0.68, scaleZ: 1.18, seed: 100 + i * 17
        });
        const puff = makeMesh(`fig_canopy_lower_${i + 1}`, puffGeo, i % 2 === 0 ? matFoliageMain : matFoliageBright);
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        if (i === 0) markNamedPart(puff);
        animGroup.add(puff);
        boughAnchors.push([px, py - L.rPuff * 0.34, pz]);

        // Structural bough limb bridging trunk crown to outer puff so canopy never floats
        makeStrutBetween(
            `fig_crown_strut_${i + 1}`,
            [Math.sin(ang) * L.rBase * 0.35, groundY + L.collarY + 0.55 * L.hScale, Math.cos(ang) * L.rBase * 0.35],
            [px * 0.82, py - 0.08 * L.hScale, pz * 0.82],
            [0.14 * L.hScale, 0.08 * L.hScale],
            matBark,
            { parent: animGroup, embed: 0.12 * L.hScale, radialSeg: 7 }
        );
    }

    // Mid Crown Tier (always present for tiers >= 2)
    let highestCanopyY = canopyAnchorY + L.rPuff * 0.85;
    const midCount = canopyTiers >= 3 ? 4 : 3;
    for (let i = 0; i < midCount; i++) {
        const ang = (i / midCount) * Math.PI * 2 + 0.68;
        const dist = L.rCanopy * 0.34;
        const py = canopyAnchorY + 0.62 * L.hScale + (i % 2) * 0.14 * L.hScale;
        const puffGeo = makeSmoothBlob(L.rPuff * 0.86, {
            wSeg: 12, hSeg: 9, amp: 0.10, freq: 2.4,
            scaleX: 1.22, scaleY: 0.72, scaleZ: 1.15, seed: 200 + i * 23
        });
        const puff = makeMesh(`fig_canopy_mid_${i + 1}`, puffGeo, matFoliageBright);
        puff.position.set(Math.sin(ang) * dist, py, Math.cos(ang) * dist);
        animGroup.add(puff);
        highestCanopyY = Math.max(highestCanopyY, py + L.rPuff * 0.62);
    }

    // Upper Crown Dome (tiers >= 3)
    if (canopyTiers >= 3) {
        const domeY = canopyAnchorY + 1.12 * L.hScale;
        const domeGeo = makeSmoothBlob(L.rPuff * 0.96, {
            wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.1,
            scaleX: 1.28, scaleY: 0.72, scaleZ: 1.22, seed: 311
        });
        const dome = markNamedPart(makeMesh('fig_canopy_crown_dome', domeGeo, matFoliageBright));
        dome.position.set(0.12 * L.hScale, domeY, -0.08 * L.hScale);
        animGroup.add(dome);
        highestCanopyY = Math.max(highestCanopyY, domeY + L.rPuff * 0.70);
    }

    // Hero Asymmetric Crest Puff (tiers === 4)
    if (canopyTiers >= 4) {
        const crestY = canopyAnchorY + 1.54 * L.hScale;
        const crestGeo = makeSmoothBlob(L.rPuff * 0.70, {
            wSeg: 12, hSeg: 8, amp: 0.11, freq: 2.5,
            scaleX: 1.18, scaleY: 0.76, scaleZ: 1.14, seed: 419
        });
        const crest = markNamedPart(makeMesh('fig_canopy_crest_puff', crestGeo, matFoliageMain));
        crest.position.set(-0.28 * L.hScale, crestY, 0.18 * L.hScale);
        animGroup.add(crest);
        highestCanopyY = Math.max(highestCanopyY, crestY + L.rPuff * 0.56);
    }

    // 6. Ripe Glossy Fig Fruit Clusters nestled under the lower boughs
    const figGeo = makeSmoothBlob(L.rFruit, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.92, scaleY: 1.16, scaleZ: 0.92, seed: 55 });
    for (let i = 0; i < boughAnchors.length; i++) {
        const [bx, by, bz] = boughAnchors[i];
        const fruit = makeMesh(`fig_fruit_cluster_${i + 1}`, figGeo, matFigFruit);
        fruit.position.set(bx * 0.76, by + 0.04 * L.hScale, bz * 0.76);
        animGroup.add(fruit);
    }
    figGeo.dispose();

    // 7. Mossy Base Boulders & Grounded Tropical Ferns (clamped strictly inside plinth)
    const boulderSpecs = [
        [0.98 * L.hScale, 0.62 * L.hScale, 0.34 * L.hScale, 1.25, 0.74, 1.05],
        [-1.08 * L.hScale, 0.44 * L.hScale, 0.28 * L.hScale, 1.15, 0.68, 1.20],
        [-0.76 * L.hScale, -1.04 * L.hScale, 0.38 * L.hScale, 1.32, 0.78, 1.12],
        [0.86 * L.hScale, -0.88 * L.hScale, 0.26 * L.hScale, 1.10, 0.72, 1.08]
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const [bx, bz, rBld, sx, sy, sz] = boulderSpecs[i];
        const maxDist = L.rPlinth * 0.78 - rBld;
        const curDist = Math.hypot(bx, bz) || 1;
        const clampScale = curDist > maxDist ? maxDist / curDist : 1;
        const bGeo = makeSmoothBlob(rBld, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.3, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 501 + i * 19 });
        const bMesh = makeMesh(`fig_moss_boulder_${i + 1}`, bGeo, matStone);
        bMesh.position.set(bx * clampScale, groundY + rBld * sy * 0.38, bz * clampScale);
        bMesh.rotation.y = i * 1.15;
        animGroup.add(bMesh);
    }

    const fernCoords = [
        [0.62 * L.hScale, 1.12 * L.hScale, 0.42 * L.hScale],
        [-0.68 * L.hScale, 1.06 * L.hScale, 0.38 * L.hScale],
        [1.18 * L.hScale, -0.22 * L.hScale, 0.44 * L.hScale],
        [-1.12 * L.hScale, -0.48 * L.hScale, 0.40 * L.hScale]
    ];
    for (let i = 0; i < fernCoords.length; i++) {
        const [fx, fz, fh] = fernCoords[i];
        const maxF = L.rPlinth * 0.74;
        const curF = Math.hypot(fx, fz) || 1;
        const fClamp = curF > maxF ? maxF / curF : 1;
        const fern = makeGroundFoliageClump(`fig_understory_fern_${i + 1}`, matFern, {
            blades: 6, width: fh * 1.05, height: fh, tiltDeg: 38, shadow: true
        });
        fern.position.set(fx * fClamp, groundY - 0.02 * L.hScale, fz * fClamp);
        fern.rotation.y = i * 0.95;
        animGroup.add(fern);
    }

    // 8. Structure Toggle: Hanging Aerial Prop Roots, Engulfed Shrine Stone, Shelf Fungi & Bioluminescent Orchids
    if (hasAerialRootsAndEpiphytes) {
        // 5 Hanging Aerial Prop Roots descending from spreading boughs into plinth soil
        for (let i = 0; i < boughAnchors.length; i++) {
            const [ax, ay, az] = boughAnchors[i];
            const distFromCenter = Math.hypot(ax, az) || 1;
            const footR = Math.min(distFromCenter * 0.88, L.rPlinth * 0.78);
            const fx = (ax / distFromCenter) * footR;
            const fz = (az / distFromCenter) * footR;
            const swayX = ((i % 2 === 0 ? 1 : -1) * 0.14) * L.hScale;
            const swayZ = ((i % 3 === 0 ? -1 : 1) * 0.12) * L.hScale;

            const aerialPts = [
                [ax * 0.94, ay + 0.24 * L.hScale, az * 0.94],
                [ax * 0.92 + swayX, ay * 0.68 + groundY * 0.32, az * 0.92 + swayZ],
                [fx - swayX * 0.5, ay * 0.34 + groundY * 0.66, fz - swayZ * 0.5],
                [fx, groundY - 0.05 * L.hScale, fz]
            ];
            const rAer = (0.042 + (i % 2) * 0.014) * L.hScale;
            const aerGeo = makeTaperedTube(aerialPts, [rAer * 1.15, rAer * 0.85, rAer * 0.95, rAer * 1.35], 12, 6);
            const aerMesh = makeMesh(`fig_aerial_root_${i + 1}`, aerGeo, matBark);
            if (i === 0) markNamedPart(aerMesh);
            animGroup.add(aerMesh);
        }

        // Hero Asymmetric Accent: Engulfed Ancient Forest Shrine Stone with 512px Carved Glyph Decal
        const shrineW = 0.54 * L.hScale;
        const shrineH = 0.96 * L.hScale;
        const shrineD = 0.36 * L.hScale;
        const shrineStone = markNamedPart(makeMesh(
            'fig_engulfed_shrine_stone',
            bakeConvexEdgeHighlight(makeRoundedBox(shrineW, shrineH, shrineD, 0.05 * L.hScale, 2, 2.45, 0.86)),
            matStone
        ));
        shrineStone.position.set(0.84 * L.hScale, groundY + shrineH * 0.44, 0.72 * L.hScale);
        shrineStone.rotation.set(0.05, 0.42, -0.07);
        animGroup.add(shrineStone);

        const glyphMat = makeCanvasDecal('mat_fig_shrine_glyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.stone, primaryColor: '#C8D8B8', accentColor: glowHex, transparentBg: true
            });
        }, { width: 512, height: 512, roughness: 0.45, metalness: 0.12 });
        mountSurfaceDecal('fig_shrine_glyph_decal', shrineStone, glyphMat, [shrineW * 0.66, shrineH * 0.62], {
            face: '+z', surfaceOffset: 0.006 * L.hScale, conformToSurface: 'auto', parent: animGroup
        });

        // Shelf Fungi / Bracket Mushrooms on Strangler Root Flanks
        const shelfGeo = makeSmoothBlob(0.14 * L.hScale, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.45, scaleY: 0.36, scaleZ: 1.15, seed: 610 });
        const shelfSpecs = [
            [-0.56 * L.hScale, groundY + 0.92 * L.hScale, 0.44 * L.hScale, 0.4],
            [-0.64 * L.hScale, groundY + 0.74 * L.hScale, 0.36 * L.hScale, 0.8],
            [0.52 * L.hScale, groundY + 1.38 * L.hScale, -0.38 * L.hScale, -2.2],
            [0.36 * L.hScale, groundY + 1.62 * L.hScale, 0.48 * L.hScale, 0.5]
        ];
        for (let i = 0; i < shelfSpecs.length; i++) {
            const [sx, sy, sz, ry] = shelfSpecs[i];
            const shelf = makeMesh(`fig_shelf_fungus_${i + 1}`, shelfGeo, matEpiphyte);
            shelf.position.set(sx, sy, sz);
            shelf.rotation.y = ry;
            animGroup.add(shelf);
        }
        shelfGeo.dispose();

        // Localized Bioluminescent Forest Orchid / Firefly Pods (<= 10% night accent)
        const podGeo = makeSmoothBlob(L.rPod, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 707 });
        const podSpecs = [
            [0.48 * L.hScale, groundY + 1.25 * L.hScale, 0.44 * L.hScale],
            [-0.54 * L.hScale, groundY + 1.58 * L.hScale, 0.34 * L.hScale],
            [0.12 * L.hScale, groundY + 0.58 * L.hScale, 0.32 * L.hScale],
            [-0.42 * L.hScale, groundY + 2.15 * L.hScale, -0.44 * L.hScale],
            [0.64 * L.hScale, groundY + 2.48 * L.hScale, 0.22 * L.hScale]
        ];
        for (let i = 0; i < podSpecs.length; i++) {
            const [px, py, pz] = podSpecs[i];
            const pod = makeMesh(`fig_biolum_pod_${i + 1}`, podGeo, matGlow, false);
            pod.position.set(px, py, pz);
            animGroup.add(pod);
        }
        podGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, groundY, L.rPlinth * 0.76], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, highestCanopyY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('interior_socket', animGroup, [0, groundY + 0.14 * L.hScale, L.rBase * 0.58], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinthMesh, hostCore], { name: 'col_fig_base_trunk', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addCollider({
        name: 'col_fig_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, canopyAnchorY + 0.45 * L.hScale, 0],
        radius: L.rCanopy * 0.88,
        layer: 'foliage'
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