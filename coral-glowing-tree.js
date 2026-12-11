// Asset: coral_glowing_tree | Pack: underwater | OpenPoly3D V1.0 Recipe
// Bioluminescent vinyl-chibi coral tree diorama with porous reef arch, branching trunk, layered polyp canopies, and glowing lantern pods.
export const meta = {
    id: 'coral_glowing_tree',
    name: 'Coral Glowing Tree',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_reef', 'night_glow', 'equippable_sockets'],
    sceneTags: ['coral', 'tree', 'underwater', 'reef', 'bioluminescent', 'glowing', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_coral', options: ['abyssal_coral', 'sunlit_reef', 'emerald_kelp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.6, step: 0.2 },
        canopySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasLanternPodsAndReefClam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Coral Tree', values: { colorway: 'abyssal_coral', accentColor: '', trunkHeight: 4.4, canopySpread: 1.0, hasLanternPodsAndReefClam: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Reef Sapling', values: { colorway: 'sunlit_reef', accentColor: '', trunkHeight: 3.4, canopySpread: 0.8, hasLanternPodsAndReefClam: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Reef Monarch', values: { colorway: 'abyssal_coral', accentColor: '#00E5FF', trunkHeight: 5.6, canopySpread: 1.25, hasLanternPodsAndReefClam: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Bioluminescence', values: { colorway: 'abyssal_coral', accentColor: '#FF3B6B', trunkHeight: 4.6, canopySpread: 1.05, hasLanternPodsAndReefClam: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Kelp Canopy', values: { colorway: 'emerald_kelp', accentColor: '#00E5FF', trunkHeight: 4.0, canopySpread: 1.2, hasLanternPodsAndReefClam: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bioluminescent_jellyfish', 'sunken_reef_shrine', 'glowing_sea_anemone_cluster', 'deep_sea_manta_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeBranchingTree, makeGroundFoliageClump,
        makeStrutBetween, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_coral', 'sunlit_reef', 'emerald_kelp'], 'abyssal_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.4, 5.6, 4.4);
    const canopySpread = clamp(options.canopySpread, 0.8, 1.25, 1.0);
    const hasLanternPodsAndReefClam = options.hasLanternPodsAndReefClam !== undefined ? Boolean(options.hasLanternPodsAndReefClam) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopySpread, hasLanternPodsAndReefClam, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_coral: {
            sand: '#C9B38C', rock: '#5A6578', bark: '#8E4B68', canopy: '#F06A7E',
            trim: '#F8B5A8', kelp: '#2D8A7B', pearl: '#E8FAFF', glow: '#00E5FF'
        },
        sunlit_reef: {
            sand: '#E2C285', rock: '#7A7E86', bark: '#A65B43', canopy: '#FF7D5C',
            trim: '#FFD19C', kelp: '#48A66A', pearl: '#FFF6E5', glow: '#FF9E2C'
        },
        emerald_kelp: {
            sand: '#B8B899', rock: '#4E5D66', bark: '#466B6E', canopy: '#3CB896',
            trim: '#9CE8C8', kelp: '#287A5C', pearl: '#E6FFF8', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.85 * S,
        plinthH: 0.34 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.34 * S,
        spread: canopySpread,
        rCrown: 0.78 * canopySpread * S,
        canopyCrownLift: 0.36 * S,
        hasPods: hasLanternPodsAndReefClam ? 1 : 0
    });

    const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matBark = makeMat('mat_coral_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.74, metalness: 0.04, microKind: 'bark', aoBottom: 0.56
    });
    const matCanopy = makeMat('mat_coral_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.46, metalness: 0.04, microKind: 'scales', aoBottom: 0.62
    });
    const matTrim = makeMat('mat_coral_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.06, aoBottom: 0.68
    });
    const matKelp = makeMat('mat_kelp_frond', 'cloth_accent', {
        color: pal.kelp, roughness: 0.64, metalness: 0.02, aoBottom: 0.48
    });
    const matBrass = makeMat('mat_reef_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matPearl = makeMat('mat_pearl_glass', 'glass_clear', {
        color: pal.pearl, roughness: 0.12, metalness: 0.16, clearcoat: 0.6, clearcoatRoughness: 0.12
    });
    const matGlow = makeMat('mat_coral_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_coral_bark) matByName.mat_coral_bark.color.set(p.bark);
        if (matByName.mat_coral_canopy) matByName.mat_coral_canopy.color.set(p.canopy);
        if (matByName.mat_coral_trim) matByName.mat_coral_trim.color.set(p.trim);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.kelp);
        if (matByName.mat_pearl_glass) matByName.mat_pearl_glass.color.set(p.pearl);
        if (matByName.mat_coral_glow) {
            matByName.mat_coral_glow.color.set(g);
            setDayEmissive(matByName.mat_coral_glow, g, 0.35);
            setNightEmissive(matByName.mat_coral_glow, g, 1.55);
        }
    });

    // 1. Miniature Seabed Reef Plinth (watertight lathe + stepped limestone collar)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.32],
        [L.rPlinth * 0.96, L.plinthH * 0.82],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH * 1.04]
    ], lodSeg(22, 14));
    const plinthMesh = markNamedPart(makeMesh('coral_reef_plinth', plinthGeo, matSand));
    animGroup.add(plinthMesh);

    const reefMoundGeo = makeSmoothBlob(L.rPlinth * 0.56, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 7), amp: 0.10, scaleX: 1.12, scaleY: 0.36, scaleZ: 1.04, seed: 11
    });
    const reefMound = makeMesh('coral_root_mound', reefMoundGeo, matRock);
    reefMound.position.set(0, L.plinthH + 0.08 * S, 0);
    animGroup.add(reefMound);

    // 2. Asymmetric Porous Reef Arch Outcrop (Back-Left Storytelling)
    const archGeo = makeImplicitBlob([
        { op: 'add', a: [-0.95 * S, L.plinthH * 0.85, -0.78 * S], b: [-0.62 * S, L.plinthH + 0.78 * S, -0.58 * S], r: [0.34 * S, 0.24 * S] },
        { op: 'add', a: [-0.62 * S, L.plinthH + 0.78 * S, -0.58 * S], b: [-0.14 * S, L.plinthH + 0.62 * S, -0.84 * S], r: [0.24 * S, 0.22 * S] },
        { op: 'add', a: [-0.14 * S, L.plinthH + 0.62 * S, -0.84 * S], b: [0.02 * S, L.plinthH * 0.85, -0.96 * S], r: [0.24 * S, 0.32 * S] },
        { op: 'sub', pos: [-0.46 * S, L.plinthH + 0.24 * S, -0.74 * S], r: 0.24 * S },
        { op: 'sub', pos: [-0.82 * S, L.plinthH + 0.42 * S, -0.62 * S], r: 0.14 * S }
    ], { resolution: lodSeg(18, 13), blend: 0.14 * S, noiseAmp: 0.025 * S, noiseFreq: 4.5, seed: 27 });
    const reefArch = markNamedPart(makeMesh('reef_porous_arch', archGeo, matRock));
    animGroup.add(reefArch);

    // 3. Branching Coral Trunk with 1.65x Flared Roots
    const tree = makeBranchingTree('coral_tree_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.07,
        seed: 42
    });
    const trunkBaseY = L.plinthH + 0.04 * S;
    tree.group.position.set(0, trunkBaseY, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // Sculpted Buttress Root Spurs gripping the reef plinth
    const rootAngles = [0.25, 1.85, 3.45, 5.05];
    for (let i = 0; i < rootAngles.length; i++) {
        const ang = rootAngles[i];
        const reach = (0.76 + (i % 2) * 0.18) * S;
        const pts = [
            [Math.cos(ang) * L.rTrunkBase * 0.72, trunkBaseY + 0.52 * S, Math.sin(ang) * L.rTrunkBase * 0.72],
            [Math.cos(ang) * reach * 0.62, trunkBaseY + 0.26 * S, Math.sin(ang) * reach * 0.62],
            [Math.cos(ang) * reach, L.plinthH - 0.04 * S, Math.sin(ang) * reach]
        ];
        const spurGeo = makeTaperedTube(pts, [0.13 * S, 0.10 * S, 0.07 * S], lodSeg(10, 7), lodSeg(7, 6), { capEnds: true });
        const spur = makeMesh(`coral_root_spur_${i + 1}`, spurGeo, matBark);
        animGroup.add(spur);
    }

    // Helical Bioluminescent Vein Ribbon hugging the coral trunk
    const veinY0 = trunkBaseY + 0.28 * S;
    const veinY1 = trunkBaseY + L.trunkH * 0.56;
    const veinGeo = wrapRibbonOnSurface(
        (y, t) => L.rTrunkBase * (1.16 - 0.36 * t),
        veinY0, veinY1,
        { turns: 1.35, samples: lodSeg(26, 18), thickness: 0.032 * S, width: 0.068 * S, embed: 0.012 * S, startDeg: 25, profile: 'strap' }
    );
    const veinRibbon = markNamedPart(makeMesh('coral_glow_vein', veinGeo, matGlow, false));
    animGroup.add(veinRibbon);

    // 4. Central Glowing Heart Chalice & Energy Core Pivot at Upper Trunk Fork
    const forkY = trunkBaseY + L.trunkH * 0.58;
    const chaliceGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.24 * S, 0.10 * S],
        [0.28 * S, 0.24 * S],
        [0.20 * S, 0.28 * S],
        [0, 0.16 * S]
    ], lodSeg(14, 10));
    const chalice = markNamedPart(makeMesh('coral_heart_chalice', chaliceGeo, matTrim));
    chalice.position.set(0.06 * S, forkY - 0.08 * S, 0.14 * S);
    animGroup.add(chalice);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0.06 * S, forkY + 0.20 * S, 0.14 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.7 }
    });
    const heartCrystalGeo = makeLatheProfile([
        [0, -0.18 * S],
        [0.12 * S, -0.02 * S],
        [0.10 * S, 0.08 * S],
        [0, 0.22 * S]
    ], 8);
    const heartCrystal = markNamedPart(makeMesh('coral_heart_crystal', heartCrystalGeo, matGlow, false));
    corePivot.add(heartCrystal);

    // 5. Layered Vinyl Cloud-Puff Coral Canopy + Glowing Polyp Buds
    const canopyCenterWorld = [
        tree.canopyCenter[0],
        trunkBaseY + tree.canopyCenter[1],
        tree.canopyCenter[2]
    ];
    const crownMesh = markNamedPart(makeMesh('coral_canopy_crown', makeSmoothBlob(L.rCrown, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.14, freq: 2.2,
        scaleX: 1.24, scaleY: 0.64, scaleZ: 1.18, seed: 55
    }), matCanopy));
    crownMesh.position.set(canopyCenterWorld[0], canopyCenterWorld[1] + L.canopyCrownLift, canopyCenterWorld[2]);
    animGroup.add(crownMesh);

    const crownCollar = makeMesh('coral_canopy_crown_rim', makeSmoothBlob(L.rCrown * 0.72, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.11, scaleX: 1.32, scaleY: 0.34, scaleZ: 1.26, seed: 61
    }), matTrim);
    crownCollar.position.set(canopyCenterWorld[0], canopyCenterWorld[1] + L.canopyCrownLift - 0.24 * S, canopyCenterWorld[2]);
    animGroup.add(crownCollar);

    const budGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1, seed: 73 });
    const tipCount = Math.min(tree.branchTips.length, 10);
    const lanternAnchors = [];

    for (let i = 0; i < tipCount; i++) {
        const tip = tree.branchTips[i];
        const wx = tip.pos[0] * L.spread;
        const wy = trunkBaseY + tip.pos[1];
        const wz = tip.pos[2] * L.spread;
        const rPuff = (0.44 + (i % 3) * 0.09) * L.spread * S;

        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: lodSeg(12, 9), hSeg: lodSeg(9, 7), amp: 0.13, freq: 2.4,
            scaleX: 1.22, scaleY: 0.60, scaleZ: 1.14, seed: 80 + i * 7
        });
        const puff = makeMesh(`coral_canopy_puff_${i + 1}`, puffGeo, i % 3 === 0 ? matTrim : matCanopy);
        puff.position.set(wx, wy + 0.06 * S, wz);
        puff.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
        animGroup.add(puff);

        // Bridge branch tip cleanly into spread canopy puff if spread widens it
        if (Math.abs(L.spread - 1.0) > 0.04) {
            makeStrutBetween(
                `coral_branch_ext_${i + 1}`,
                [tip.pos[0], wy, tip.pos[2]],
                [wx, wy + 0.04 * S, wz],
                [Math.max(0.05 * S, tip.radius * 0.9), 0.045 * S],
                matBark,
                { parent: animGroup, embed: 0.04 * S }
            );
        }

        // Bioluminescent coral polyp bud embedded on outer puff rim
        if (i % 2 === 0) {
            const bud = makeMesh(`coral_glow_bud_${i + 1}`, budGeo, matGlow, false);
            const dirLen = Math.hypot(wx, wz) || 1;
            bud.position.set(wx + (wx / dirLen) * rPuff * 0.72, wy + 0.08 * S, wz + (wz / dirLen) * rPuff * 0.72);
            animGroup.add(bud);
        }

        if (i < 3) {
            lanternAnchors.push([wx, wy - rPuff * 0.34, wz]);
        }
    }
    budGeo.dispose();

    // 6. Structure Toggle: Hanging Bioluminescent Lantern Pods, Giant Reef Clam & Sea Fans
    if (hasLanternPodsAndReefClam) {
        const podCapGeo = makeLatheProfile([
            [0, 0.14 * S],
            [0.09 * S, 0.12 * S],
            [0.15 * S, 0.02 * S],
            [0.12 * S, -0.02 * S],
            [0, 0.02 * S]
        ], lodSeg(12, 8));
        const podOrbGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.92, scaleY: 1.24, scaleZ: 0.92, seed: 101 });
        const podRingGeo = makeLatheProfile([
            [0.08 * S, -0.015 * S],
            [0.13 * S, 0],
            [0.08 * S, 0.015 * S]
        ], 12);

        for (let i = 0; i < lanternAnchors.length; i++) {
            const [ax, ay, az] = lanternAnchors[i];
            const dropLen = (0.48 + (i % 2) * 0.16) * S;
            const podY = ay - dropLen;
            makeStrutBetween(`lantern_tendril_${i + 1}`, [ax, ay + 0.06 * S, az], [ax, podY + 0.11 * S, az], [0.024 * S, 0.016 * S], matBark, {
                parent: animGroup, embed: 0.03 * S
            });
            const cap = makeMesh(`lantern_pod_cap_${i + 1}`, podCapGeo, matTrim);
            cap.position.set(ax, podY + 0.06 * S, az);
            const ring = makeMesh(`lantern_pod_ring_${i + 1}`, podRingGeo, matBrass);
            ring.position.set(ax, podY + 0.05 * S, az);
            const orb = markNamedPart(makeMesh(`lantern_pod_orb_${i + 1}`, podOrbGeo, matGlow, false));
            orb.position.set(ax, podY - 0.05 * S, az);
            animGroup.add(cap, ring, orb);
        }
        podCapGeo.dispose(); podOrbGeo.dispose(); podRingGeo.dispose();

        // Asymmetric Giant Reef Clam + Glowing Pearl (clamped safely inside plinth)
        const clamX = 0.86 * S, clamZ = 0.68 * S, clamY = L.plinthH + 0.05 * S;
        const clamBot = markNamedPart(makeMesh('reef_clam_lower', makeSmoothBlob(0.32 * S, {
            wSeg: 12, hSeg: 8, amp: 0.10, scaleX: 1.28, scaleY: 0.42, scaleZ: 1.05, seed: 121
        }), matTrim));
        clamBot.position.set(clamX, clamY, clamZ);
        clamBot.rotation.y = -0.55;
        const clamTop = makeMesh('reef_clam_upper', makeSmoothBlob(0.30 * S, {
            wSeg: 12, hSeg: 8, amp: 0.10, scaleX: 1.25, scaleY: 0.36, scaleZ: 1.02, seed: 122
        }), matCanopy);
        clamTop.position.set(clamX - 0.06 * S, clamY + 0.24 * S, clamZ - 0.10 * S);
        clamTop.rotation.set(-0.62, -0.55, 0.08);
        const pearl = markNamedPart(makeMesh('reef_clam_pearl', makeSmoothBlob(0.11 * S, {
            wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1, scaleY: 1, scaleZ: 1, seed: 123
        }), matPearl));
        pearl.position.set(clamX, clamY + 0.11 * S, clamZ + 0.02 * S);
        animGroup.add(clamBot, clamTop, pearl);

        // Twin Sculpted Fan Corals on Back-Right & Front-Left Reef Flanks
        const fanConfigs = [
            { tag: 'fl', x: -0.96 * S, z: 0.46 * S, rotY: 0.7 },
            { tag: 'br', x: 0.92 * S, z: -0.64 * S, rotY: -2.2 }
        ];
        for (const fc of fanConfigs) {
            for (let b = -1; b <= 1; b++) {
                const bx = fc.x + Math.cos(fc.rotY) * b * 0.16 * S;
                const bz = fc.z + Math.sin(fc.rotY) * b * 0.16 * S;
                const topH = L.plinthH + (0.62 - Math.abs(b) * 0.12) * S;
                const fanGeo = makeTaperedTube([
                    [fc.x, L.plinthH - 0.02 * S, fc.z],
                    [(fc.x + bx) * 0.5, L.plinthH + 0.28 * S, (fc.z + bz) * 0.5],
                    [bx + Math.cos(fc.rotY) * b * 0.12 * S, topH, bz + Math.sin(fc.rotY) * b * 0.12 * S]
                ], [0.055 * S, 0.042 * S, 0.026 * S], 8, 6, { capEnds: true });
                animGroup.add(makeMesh(`reef_sea_fan_${fc.tag}_${b + 2}`, fanGeo, matCanopy));
            }
        }
    }

    // 7. Grounded Tube Corals, Kelp Clumps & Maritime Relic Medallion Stone
    const tubeSpecs = [
        [1, -0.58 * S, 0.88 * S, 0.44 * S, 0.075 * S],
        [2, -0.44 * S, 0.98 * S, 0.32 * S, 0.062 * S],
        [3, 0.64 * S, -0.82 * S, 0.48 * S, 0.080 * S],
        [4, 0.80 * S, -0.74 * S, 0.34 * S, 0.064 * S]
    ];
    for (const [ti, tx, tz, th, rTube] of tubeSpecs) {
        const tGeo = makeLatheProfile([
            [0, 0],
            [rTube * 1.15, 0],
            [rTube * 0.88, th * 0.55],
            [rTube * 1.18, th * 0.92],
            [rTube * 0.72, th],
            [0, th * 0.86]
        ], 12);
        const tube = makeMesh(`tube_coral_${ti}`, tGeo, matTrim);
        tube.position.set(tx, L.plinthH - 0.02 * S, tz);
        tube.rotation.set((rand() - 0.5) * 0.14, 0, (rand() - 0.5) * 0.14);
        const tipGlow = makeMesh(`tube_coral_tip_${ti}`, makeSmoothBlob(rTube * 0.68, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.65 }), matGlow, false);
        tipGlow.position.set(tx, L.plinthH + th - 0.03 * S, tz);
        animGroup.add(tube, tipGlow);
    }

    const kelpPositions = [
        [-1.08 * S, -0.12 * S],
        [1.12 * S, 0.10 * S],
        [0.18 * S, -1.06 * S]
    ];
    for (let i = 0; i < kelpPositions.length; i++) {
        const [kx, kz] = kelpPositions[i];
        const clump = makeGroundFoliageClump(`reef_kelp_clump_${i + 1}`, matKelp, {
            blades: 6, width: 0.14 * S, height: 0.54 * S, tiltDeg: 24
        });
        clump.position.set(kx, L.plinthH - 0.02 * S, kz);
        clump.rotation.y = i * 2.1;
        animGroup.add(clump);
    }

    // Sunken Maritime Compass Marker Stone + 512px Circular Decal
    const markerStone = markNamedPart(makeMesh('reef_marker_stone', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.64 * S, 0.24 * S, 0.06 * S, 2, 2.45, 0.88)), matRock));
    markerStone.position.set(-0.76 * S, L.plinthH + 0.26 * S, 0.78 * S);
    markerStone.rotation.set(-0.08, 0.42, 0.04);
    animGroup.add(markerStone);

    const compassDecalMat = makeCanvasDecal('mat_reef_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.rock, primaryColor: '#E6C27A', accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20, clipCircle: true });
    mountSurfaceDecal('reef_marker_medallion', markerStone, compassDecalMat, [0.32 * S, 0.32 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [canopyCenterWorld[0], canopyCenterWorld[1] + L.canopyCrownLift + L.rCrown * 0.68, canopyCenterWorld[2]], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    if (lanternAnchors.length > 0) {
        const [px, py, pz] = lanternAnchors[0];
        addSocket('familiar_perch', animGroup, [px, py + 0.48 * S, pz], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(plinthMesh, { name: 'col_coral_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([tree.trunkMesh, crownMesh], { name: 'col_coral_tree', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}