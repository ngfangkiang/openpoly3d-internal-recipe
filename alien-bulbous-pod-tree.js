// Asset: alien_bulbous_pod_tree | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Hero bioluminescent bulbous pod tree with flared roots, hanging nectar pods, and alien soil plinth.

export const meta = {
    id: 'alien_bulbous_pod_tree',
    name: 'Alien Bulbous Pod Tree',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'alien', 'exoplanet', 'pod', 'bioluminescent', 'flora', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_violet', options: ['biolum_violet', 'emerald_spore', 'amber_xeno'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.1, min: 2.3, max: 4.0, step: 0.2 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        podClusterTier: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Bioluminescent Violet',
            values: { colorway: 'biolum_violet', accentColor: '', trunkHeight: 3.1, foliageSpread: 1.0, podClusterTier: 'lush', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Spore Sapling',
            values: { colorway: 'emerald_spore', accentColor: '', trunkHeight: 2.3, foliageSpread: 0.8, podClusterTier: 'sparse', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Canopy Matriarch',
            values: { colorway: 'biolum_violet', accentColor: '#00E5FF', trunkHeight: 4.0, foliageSpread: 1.25, podClusterTier: 'overgrown', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Nocturnal Nectar Bloom',
            values: { colorway: 'biolum_violet', accentColor: '#00E5FF', trunkHeight: 3.3, foliageSpread: 1.05, podClusterTier: 'lush', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Xeno Broadcrown',
            values: { colorway: 'amber_xeno', accentColor: '#FF9E2C', trunkHeight: 2.7, foliageSpread: 1.25, podClusterTier: 'overgrown', nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['alien_spore_monolith', 'bioluminescent_fungus_cluster', 'exoplanet_crystal_arch', 'xenobotany_research_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeFaceted, makeTaperedTube, makeStrutBetween, makeBranchingTree,
        makeGroundFoliageClump, makeFoliageAlphaTexture, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_violet', 'emerald_spore', 'amber_xeno'], 'biolum_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.3, 4.0, 3.1);
    const foliageSpread = clamp(options.foliageSpread, 0.75, 1.3, 1.0);
    const podClusterTier = pick(options.podClusterTier, ['sparse', 'lush', 'overgrown'], 'lush');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, foliageSpread, podClusterTier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        biolum_violet: {
            soil: '#3D3B54', bark: '#4B3C5E', canopy: '#2B6E7D', podShell: '#7B4FA2',
            trim: '#9F86C0', fernBase: '#275966', fernTip: '#4ADBC8', glow: '#00E5FF'
        },
        emerald_spore: {
            soil: '#384642', bark: '#465448', canopy: '#2D8A68', podShell: '#58B368',
            trim: '#8FD9A8', fernBase: '#215E48', fernTip: '#8AF5A2', glow: '#5EFFA0'
        },
        amber_xeno: {
            soil: '#4B3E3B', bark: '#5C3D34', canopy: '#8E4A3E', podShell: '#C86D3B',
            trim: '#E3A869', fernBase: '#5C3A2E', fernTip: '#F2B866', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierCount = podClusterTier === 'sparse' ? 0 : (podClusterTier === 'overgrown' ? 2 : 1);
    const L = strictLayout({
        S,
        rPlinth: (1.58 + 0.14 * foliageSpread) * S,
        plinthH: 0.34 * S,
        plinthTopY: 0.34 * S,
        trunkBaseY: 0.28 * S,
        trunkH: trunkHeight * S,
        rTrunk: (0.28 + 0.03 * tierCount) * S,
        branchCount: 4 + tierCount,
        foliageSpread,
        rCrownCore: 0.86 * foliageSpread * S,
        rCrownLobe: 0.62 * foliageSpread * S,
        rPod: 0.22 * S,
        podH: 0.44 * S,
        hasVine: tierCount >= 1,
        hasUnderstory: tierCount >= 1,
        hasOvergrownPods: tierCount >= 2,
        canopyTopY: (0.28 + trunkHeight + 1.22 * foliageSpread) * S
    });

    const matSoil = makeMat('mat_alien_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBark = makeMat('mat_alien_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.03, microKind: 'bark',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCanopy = makeMat('mat_alien_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.56, metalness: 0.04, microKind: 'scales'
    });
    const matPodShell = makeMat('mat_alien_pod_shell', 'organic_skin', {
        color: pal.podShell, roughness: 0.44, metalness: 0.06, microKind: 'hide_wrinkle'
    });
    const matTrim = makeMat('mat_alien_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGlow = makeMat('mat_alien_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.42, pulseAmpRange: [0.75, 1.25] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: seed + 17, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_alien_fern', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.02, aoBottom: 0.48
    });

    const glyphMat = makeCanvasDecal('mat_alien_bio_glyph', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * h * 0.22);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.43, cy + Math.sin(a) * h * 0.43);
            ctx2d.stroke();
        }
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.20, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_bark) matByName.mat_alien_bark.color.set(p.bark);
        if (matByName.mat_alien_canopy) matByName.mat_alien_canopy.color.set(p.canopy);
        if (matByName.mat_alien_pod_shell) matByName.mat_alien_pod_shell.color.set(p.podShell);
        if (matByName.mat_alien_trim) matByName.mat_alien_trim.color.set(p.trim);
        if (matByName.mat_alien_glow) {
            matByName.mat_alien_glow.color.set(g);
            setDayEmissive(matByName.mat_alien_glow, g, 0.32);
            setNightEmissive(matByName.mat_alien_glow, g, 1.55);
        }
        if (matByName.mat_alien_bio_glyph) {
            setDayEmissive(matByName.mat_alien_bio_glyph, g, 0.30);
            setNightEmissive(matByName.mat_alien_bio_glyph, g, 1.35);
        }
    });

    // 1. Grounded Alien Soil Plinth & Rim Stones
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.93, L.plinthH * 0.72],
        [L.rPlinth * 0.76, L.plinthH],
        [0, L.plinthH * 1.04]
    ];
    const plinthMesh = markNamedPart(makeMesh('alien_soil_plinth', makeLatheProfile(plinthProfile, 24), matSoil));
    animGroup.add(plinthMesh);

    const mossPad = makeMesh('alien_moss_pad', makeLatheProfile([
        [0, L.plinthH * 0.94],
        [L.rPlinth * 0.68, L.plinthH * 0.94],
        [L.rPlinth * 0.72, L.plinthH * 1.03],
        [L.rPlinth * 0.54, L.plinthH * 1.12],
        [0, L.plinthH * 1.14]
    ], 20), matCanopy);
    animGroup.add(mossPad);

    const rockAngles = [0.45, 2.05, 3.65, 5.15];
    rockAngles.forEach((ang, idx) => {
        const dist = L.rPlinth * (0.58 + (idx % 2) * 0.08);
        const rRock = (0.20 + (idx % 3) * 0.05) * S;
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
            wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: seed + idx * 13
        })));
        const rock = makeMesh(`alien_plinth_rock_${idx + 1}`, rockGeo, matSoil);
        rock.position.set(Math.cos(ang) * dist, L.plinthH * 0.96 + rRock * 0.28, Math.sin(ang) * dist);
        rock.rotation.set((rand() - 0.5) * 0.12, ang + 0.5, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
    });

    // Asymmetric alien spore-glyph monolith stone on front-left plinth
    const monoW = 0.34 * S, monoH = 0.76 * S, monoD = 0.20 * S;
    const monolith = markNamedPart(makeMesh('alien_spore_monolith', bakeConvexEdgeHighlight(
        makeRoundedBox(monoW, monoH, monoD, 0.04 * S, 2, 2.45, 0.84)
    ), matSoil));
    monolith.position.set(-L.rPlinth * 0.44, L.plinthH * 0.94 + monoH * 0.46, L.rPlinth * 0.38);
    monolith.rotation.set(0.04, 0.36, -0.05);
    animGroup.add(monolith);
    mountSurfaceDecal('alien_monolith_glyph', monolith, glyphMat, [monoW * 0.72, monoW * 0.72], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.06 * S], surfaceOffset: 0.005 * S, parent: monolith
    });

    // 2. Branching Flared-Root Trunk & Sculpted Buttress Roots
    const tree = makeBranchingTree('alien_pod_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: L.branchCount,
        subBranches: 2,
        lean: 0.14,
        seed: seed + 5
    });
    tree.group.position.set(0, L.trunkBaseY, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    for (let rIdx = 0; rIdx < 5; rIdx++) {
        const a = (rIdx / 5) * Math.PI * 2 + 0.22;
        const rootPts = [
            [Math.cos(a) * L.rTrunk * 0.55, L.trunkBaseY + L.trunkH * 0.22, Math.sin(a) * L.rTrunk * 0.55],
            [Math.cos(a) * L.rTrunk * 1.48, L.trunkBaseY + L.trunkH * 0.08, Math.sin(a) * L.rTrunk * 1.48],
            [Math.cos(a) * L.rPlinth * 0.56, L.plinthH * 0.82, Math.sin(a) * L.rPlinth * 0.56]
        ];
        const rootGeo = makeTaperedTube(rootPts, [L.rTrunk * 0.36, L.rTrunk * 0.24, L.rTrunk * 0.11], 10, 8, { capEnds: true });
        const rootMesh = makeMesh(`alien_buttress_root_${rIdx + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    if (L.hasVine) {
        const vineGeo = wrapRibbonOnSurface(
            (y, t) => L.rTrunk * (1.28 - 0.56 * t),
            L.trunkBaseY + 0.18 * S,
            L.trunkBaseY + L.trunkH * 0.84,
            { turns: 1.65, samples: 28, thickness: 0.042 * S, width: 0.075 * S, embed: 0.014 * S, startDeg: 25, profile: 'round' }
        );
        const vineMesh = markNamedPart(makeMesh('alien_biolum_vine', vineGeo, matTrim));
        animGroup.add(vineMesh);
    }

    // 3. Bulbous Pod Canopy (Layered Vinyl Cloud-Puff Domes & Crown Bulbs)
    const canopyGroup = makeGroup('alien_pod_canopy_group');
    animGroup.add(canopyGroup);

    const crownBulbProfile = (rBulb, hBulb) => [
        [0, -hBulb * 0.36],
        [rBulb * 0.42, -hBulb * 0.32],
        [rBulb * 0.88, -hBulb * 0.10],
        [rBulb * 1.02, hBulb * 0.16],
        [rBulb * 0.90, hBulb * 0.42],
        [rBulb * 0.56, hBulb * 0.60],
        [0, hBulb * 0.66]
    ];

    const centerX = tree.canopyCenter[0];
    const centerY = L.trunkBaseY + tree.canopyCenter[1];
    const centerZ = tree.canopyCenter[2];

    const heroCrownCap = markNamedPart(makeMesh('alien_crown_dome_main', makeLatheProfile(
        crownBulbProfile(L.rCrownCore * 1.05, L.rCrownCore * 1.18), 20
    ), matCanopy));
    heroCrownCap.position.set(centerX, centerY + 0.14 * S, centerZ);
    heroCrownCap.rotation.set(0.05, 0, -0.04);
    canopyGroup.add(heroCrownCap);

    const crownCrest = makeMesh('alien_crown_crest_bulb', makeSmoothBlob(L.rCrownCore * 0.54, {
        wSeg: 14, hSeg: 10, amp: 0.09, scaleX: 1.12, scaleY: 0.78, scaleZ: 1.08, seed: seed + 31
    }), matPodShell);
    crownCrest.position.set(centerX + 0.10 * S, centerY + L.rCrownCore * 0.66, centerZ - 0.06 * S);
    canopyGroup.add(crownCrest);

    const crownNodules = [
        [0.42, 0.34, 0.32], [-0.38, 0.38, 0.28], [0.12, 0.44, -0.44], [-0.32, 0.28, -0.34]
    ];
    const noduleGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.85, seed: seed + 41 });
    crownNodules.forEach(([nx, ny, nz], ni) => {
        const nod = makeMesh(`crown_spore_nodule_${ni + 1}`, noduleGeo, matGlow, false);
        nod.position.set(
            centerX + nx * L.rCrownCore,
            centerY + 0.18 * S + ny * L.rCrownCore,
            centerZ + nz * L.rCrownCore
        );
        canopyGroup.add(nod);
    });
    noduleGeo.dispose();

    // Shared hanging pod geometries (watertight lathe calyx + ribbed bulbous pod + glowing lower nectar core)
    const podCalyxGeo = makeLatheProfile([
        [0, 0.02 * S],
        [L.rPod * 0.46, 0.01 * S],
        [L.rPod * 0.78, -0.06 * S],
        [L.rPod * 0.58, -0.14 * S],
        [0, -0.12 * S]
    ], 14);
    const podBodyGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rPod * 0.68, -0.10 * S],
        [L.rPod * 1.02, -L.podH * 0.48],
        [L.rPod * 0.86, -L.podH * 0.78],
        [L.rPod * 0.44, -L.podH * 0.94],
        [0, -L.podH]
    ], 16);
    const podCoreGeo = makeLatheProfile([
        [0, -L.podH * 0.62],
        [L.rPod * 0.56, -L.podH * 0.72],
        [L.rPod * 0.64, -L.podH * 0.88],
        [L.rPod * 0.36, -L.podH * 1.06],
        [0, -L.podH * 1.12]
    ], 14);

    // Mount layered bulbous lobes and hanging bioluminescent pods at branch tips
    const tips = tree.branchTips || [];
    const maxLobes = Math.min(tips.length, L.branchCount + 2);
    const maxPods = podClusterTier === 'sparse' ? 3 : (podClusterTier === 'overgrown' ? Math.min(tips.length, 7) : Math.min(tips.length, 5));

    for (let i = 0; i < maxLobes; i++) {
        const tip = tips[i];
        const tx = tip.pos[0];
        const ty = L.trunkBaseY + tip.pos[1];
        const tz = tip.pos[2];
        const rLobe = L.rCrownLobe * (0.86 + (i % 3) * 0.14);

        const lobeMesh = makeMesh(`alien_canopy_lobe_${i + 1}`, makeSmoothBlob(rLobe, {
            wSeg: 12, hSeg: 9, amp: 0.11, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.12, seed: seed + 60 + i * 7
        }), i % 2 === 0 ? matCanopy : matPodShell);
        lobeMesh.position.set(tx, ty + rLobe * 0.18, tz);
        lobeMesh.rotation.set((rand() - 0.5) * 0.14, i * 1.1, (rand() - 0.5) * 0.14);
        canopyGroup.add(lobeMesh);

        // Collar ring bridging branch tip into canopy lobe
        const collar = makeMesh(`branch_pod_collar_${i + 1}`, makeLatheProfile([
            [0, -0.06 * S],
            [tip.radius * 1.45, -0.06 * S],
            [tip.radius * 1.85, 0.04 * S],
            [0, 0.08 * S]
        ], 12), matTrim);
        collar.position.set(tx, ty - 0.02 * S, tz);
        canopyGroup.add(collar);

        if (i < maxPods) {
            const stemLen = (0.28 + (i % 3) * 0.10) * S;
            const podTopY = ty - stemLen;
            makeStrutBetween(
                `pod_stem_${i + 1}`,
                [tx, ty + 0.02 * S, tz],
                [tx, podTopY - 0.03 * S, tz],
                [0.028 * S, 0.022 * S],
                matTrim,
                { parent: canopyGroup, embed: 0.02 * S }
            );
            const podScale = 0.85 + (i % 3) * 0.14;
            const calyx = makeMesh(`hanging_pod_calyx_${i + 1}`, podCalyxGeo, matTrim);
            calyx.position.set(tx, podTopY, tz);
            calyx.scale.setScalar(podScale);
            const body = markNamedPart(makeMesh(`hanging_pod_body_${i + 1}`, podBodyGeo, matPodShell));
            body.position.set(tx, podTopY, tz);
            body.scale.setScalar(podScale);
            const core = makeMesh(`hanging_pod_glow_${i + 1}`, podCoreGeo, matGlow, false);
            core.position.set(tx, podTopY, tz);
            core.scale.setScalar(podScale);
            canopyGroup.add(calyx, body, core);
        }
    }

    // 4. Hero Asymmetric Side Bough Pod Cluster (Breaks Bilateral Symmetry)
    const boughStart = [L.rTrunk * 0.45, L.trunkBaseY + L.trunkH * 0.48, L.rTrunk * 0.35];
    const boughMid = [L.rTrunk * 1.85, L.trunkBaseY + L.trunkH * 0.56, L.rTrunk * 1.15];
    const boughEnd = [L.rTrunk * 2.55, L.trunkBaseY + L.trunkH * 0.50, L.rTrunk * 1.45];
    const sideBough = markNamedPart(makeMesh('alien_side_pod_bough', makeTaperedTube(
        [boughStart, boughMid, boughEnd],
        [L.rTrunk * 0.34, L.rTrunk * 0.24, L.rTrunk * 0.16], 10, 8, { capEnds: true }
    ), matBark));
    animGroup.add(sideBough);

    const sidePodCalyx = makeMesh('side_hero_pod_calyx', podCalyxGeo, matTrim);
    sidePodCalyx.position.set(boughEnd[0], boughEnd[1] - 0.02 * S, boughEnd[2]);
    sidePodCalyx.scale.setScalar(1.22);
    const sidePodBody = markNamedPart(makeMesh('side_hero_pod_body', podBodyGeo, matPodShell));
    sidePodBody.position.set(boughEnd[0], boughEnd[1] - 0.02 * S, boughEnd[2]);
    sidePodBody.scale.setScalar(1.22);
    const sidePodGlow = makeMesh('side_hero_pod_glow', podCoreGeo, matGlow, false);
    sidePodGlow.position.set(boughEnd[0], boughEnd[1] - 0.02 * S, boughEnd[2]);
    sidePodGlow.scale.setScalar(1.22);
    animGroup.add(sidePodCalyx, sidePodBody, sidePodGlow);

    podCalyxGeo.dispose();
    podBodyGeo.dispose();
    podCoreGeo.dispose();

    // 5. Understory Alien Ferns & Sprouting Baby Spore Pods (Clamped Inside Plinth Footprint)
    if (L.hasUnderstory) {
        const fernPlacements = [
            [L.rPlinth * 0.48, L.rPlinth * 0.28, 0.3],
            [-L.rPlinth * 0.50, -L.rPlinth * 0.26, 2.1],
            [L.rPlinth * 0.18, -L.rPlinth * 0.52, 4.2]
        ];
        fernPlacements.forEach(([fx, fz, fyRot], fi) => {
            const clump = makeGroundFoliageClump(`alien_fern_clump_${fi + 1}`, matFern, {
                blades: 6, width: 0.38 * S, height: 0.42 * S, tiltDeg: 34, shadow: false
            });
            clump.position.set(fx, L.plinthH * 0.96, fz);
            clump.rotation.y = fyRot;
            animGroup.add(clump);
        });

        const babyCapGeo = makeLatheProfile([
            [0, 0.06 * S],
            [0.14 * S, 0.08 * S],
            [0.18 * S, 0.16 * S],
            [0.11 * S, 0.24 * S],
            [0, 0.26 * S]
        ], 12);
        const babyPositions = L.hasOvergrownPods
            ? [[0.46, 0.38, 1.0], [0.62, 0.22, 0.72], [-0.36, -0.44, 0.85], [-0.54, -0.32, 0.65]]
            : [[0.46, 0.38, 1.0], [0.62, 0.22, 0.72]];
        babyPositions.forEach(([bx, bz, bs], bi) => {
            const wx = bx * L.rPlinth;
            const wz = bz * L.rPlinth;
            makeStrutBetween(
                `baby_pod_stalk_${bi + 1}`,
                [wx, L.plinthH * 0.90, wz],
                [wx, L.plinthH * 0.94 + 0.12 * S * bs, wz],
                [0.032 * S * bs, 0.024 * S * bs],
                matTrim,
                { parent: animGroup, embed: 0.02 * S }
            );
            const cap = makeMesh(`baby_pod_bulb_${bi + 1}`, babyCapGeo, bi % 2 === 0 ? matPodShell : matGlow, bi % 2 === 0);
            cap.position.set(wx, L.plinthH * 0.92, wz);
            cap.scale.setScalar(bs);
            animGroup.add(cap);
        });
        babyCapGeo.dispose();
    }

    // 6. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [centerX, L.canopyTopY, centerZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthMesh, { name: 'col_pod_tree_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.trunkMesh, { name: 'col_pod_tree_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_pod_tree_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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