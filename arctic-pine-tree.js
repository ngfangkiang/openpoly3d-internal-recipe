// Asset: arctic_pine_tree | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Vinyl-chibi layered snow-laden Arctic pine tree on a frosted tundra plinth

export const meta = {
    id: 'arctic_pine_tree',
    name: 'Arctic Pine Tree',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_prop', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'pine', 'arctic', 'snow', 'winter', 'nature', 'tundra', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_spruce', options: ['frost_spruce', 'glacier_blue', 'twilight_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.2, max: 6.8, step: 0.2 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasLanternAndStones: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Frost Spruce Pine',
            values: { colorway: 'frost_spruce', accentColor: '', trunkHeight: 5.4, canopyTiers: 4, hasLanternAndStones: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Sapling Pine',
            values: { colorway: 'frost_spruce', accentColor: '', trunkHeight: 4.2, canopyTiers: 3, hasLanternAndStones: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Tundra Giant',
            values: { colorway: 'glacier_blue', accentColor: '', trunkHeight: 6.8, canopyTiers: 5, hasLanternAndStones: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aurora Lantern Pine',
            values: { colorway: 'twilight_cedar', accentColor: '#00E5FF', trunkHeight: 5.6, canopyTiers: 4, hasLanternAndStones: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Windswept Bare Pine',
            values: { colorway: 'glacier_blue', accentColor: '#FF9E2C', trunkHeight: 5.0, canopyTiers: 5, hasLanternAndStones: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arctic_ice_crystal_cluster', 'tundra_timber_cabin', 'snow_covered_boulder', 'nordic_trail_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_spruce', 'glacier_blue', 'twilight_cedar'], 'frost_spruce');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 4.2, 6.8, 5.4);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasLanternAndStones = options.hasLanternAndStones !== undefined ? Boolean(options.hasLanternAndStones) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopyTiers, hasLanternAndStones, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        frost_spruce: {
            foliage: '#2B684E', foliageDark: '#1E4C3A', bark: '#6A4732',
            snow: '#EEF5FB', stone: '#6E7A88', ice: '#8EDCF8', glow: '#FF9E2C'
        },
        glacier_blue: {
            foliage: '#2E6774', foliageDark: '#1E4954', bark: '#5F463B',
            snow: '#F1F7FD', stone: '#667586', ice: '#7CE4FF', glow: '#FFB140'
        },
        twilight_cedar: {
            foliage: '#29575C', foliageDark: '#1B3C42', bark: '#593D31',
            snow: '#E5EFFA', stone: '#5F697A', ice: '#72D4FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frost_spruce;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.28 * S,
        rPlinth: 1.58 * S,
        moundH: 0.24 * S,
        rMound: 1.38 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.34 * S,
        rTrunkMid: 0.22 * S,
        rTrunkTop: 0.08 * S,
        canopyStartY: (0.28 + 0.20 + trunkHeight * 0.26) * S,
        canopySpanH: trunkHeight * 0.78 * S,
        rTierBase: (1.28 + (trunkHeight - 4.2) * 0.12) * S,
        rTierTop: 0.42 * S,
        crownTopY: (0.28 + trunkHeight + 0.44) * S,
        tiers: canopyTiers
    });

    const matBark = makeMat('mat_pine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matFoliage = makeMat('mat_pine_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.72, metalness: 0.02, aoMode: 'cool', aoBottom: 0.62
    });
    const matFoliageDark = makeMat('mat_pine_foliage_dark', 'secondary_trim', {
        color: pal.foliageDark, roughness: 0.78, metalness: 0.02, aoMode: 'cool', aoBottom: 0.56
    });
    const matSnow = makeMat('mat_pine_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.46, metalness: 0.04, aoMode: 'cool', aoBottom: 0.76
    });
    const matStone = makeMat('mat_pine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
    });
    const matCone = makeMat('mat_pine_cone', 'wood_natural', {
        color: '#7A4E2A', roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_pine_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIce = makeMat('mat_pine_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.84, depthWrite: false,
        emissive: pal.ice, emissiveIntensity: nightMode ? 0.35 : 0.04,
        dayEmissive: pal.ice, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.ice, nightEmissiveIntensity: 0.35
    });
    const matGlow = makeMat('mat_pine_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_spruce;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pine_bark) matByName.mat_pine_bark.color.set(p.bark);
        if (matByName.mat_pine_foliage) matByName.mat_pine_foliage.color.set(p.foliage);
        if (matByName.mat_pine_foliage_dark) matByName.mat_pine_foliage_dark.color.set(p.foliageDark);
        if (matByName.mat_pine_snow) matByName.mat_pine_snow.color.set(p.snow);
        if (matByName.mat_pine_stone) matByName.mat_pine_stone.color.set(p.stone);
        if (matByName.mat_pine_ice) {
            matByName.mat_pine_ice.color.set(p.ice);
            setDayEmissive(matByName.mat_pine_ice, p.ice, 0.04);
            setNightEmissive(matByName.mat_pine_ice, p.ice, 0.35);
        }
        if (matByName.mat_pine_glow) {
            matByName.mat_pine_glow.color.set(g);
            setDayEmissive(matByName.mat_pine_glow, g, 0.18);
            setNightEmissive(matByName.mat_pine_glow, g, 1.55);
        }
    });

    // 1. Grounded Tundra Stone Plinth & Snow Mound
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('pine_stone_plinth', makeLatheProfile(plinthProfile, 16), matStone));
    animGroup.add(plinthMesh);

    const snowMound = markNamedPart(makeMesh(
        'pine_snow_mound',
        makeSmoothBlob(L.rMound, { wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 0.98, seed: 11 }),
        matSnow
    ));
    snowMound.position.set(0, L.plinthH + L.moundH * 0.26, 0);
    animGroup.add(snowMound);

    const groundTopY = L.plinthH + L.moundH * 0.78;

    // 2. Sculpted Flared-Root Trunk & Buttress Roots
    const trunkGroup = makeGroup('pine_trunk_group');
    animGroup.add(trunkGroup);

    const trunkBaseY = L.plinthH * 0.65;
    const trunkProfile = [
        [0, 0],
        [L.rTrunkBase * 1.62, 0],
        [L.rTrunkBase * 1.44, L.trunkH * 0.06],
        [L.rTrunkBase * 1.08, L.trunkH * 0.16],
        [L.rTrunkMid * 1.06, L.trunkH * 0.36],
        [L.rTrunkMid * 0.88, L.trunkH * 0.60],
        [L.rTrunkTop * 1.45, L.trunkH * 0.84],
        [L.rTrunkTop, L.trunkH],
        [0, L.trunkH]
    ];
    const trunkMesh = markNamedPart(makeMesh('pine_trunk_main', makeLatheProfile(trunkProfile, 12), matBark));
    trunkMesh.position.set(0, trunkBaseY, 0);
    trunkGroup.add(trunkMesh);

    const rootCount = 5;
    for (let i = 0; i < rootCount; i++) {
        const ang = (i / rootCount) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.24;
        const rReach = L.rTrunkBase * (2.35 + rand() * 0.45);
        const pts = [
            [Math.cos(ang) * L.rTrunkBase * 0.52, groundTopY + 0.34 * S, Math.sin(ang) * L.rTrunkBase * 0.52],
            [Math.cos(ang) * rReach * 0.54, groundTopY + 0.14 * S, Math.sin(ang) * rReach * 0.54],
            [Math.cos(ang) * rReach, L.plinthH + 0.02 * S, Math.sin(ang) * rReach]
        ];
        const rootMesh = makeMesh(
            `pine_root_${i + 1}`,
            makeTaperedTube(pts, [L.rTrunkBase * 0.44, L.rTrunkBase * 0.28, L.rTrunkBase * 0.12], 6, 6),
            matBark
        );
        trunkGroup.add(rootMesh);
    }

    // Exposed lower bark stubs for authentic pine silhouette
    const stubAngles = [0.65, 2.75, 4.65];
    for (let i = 0; i < stubAngles.length; i++) {
        const ang = stubAngles[i];
        const stubY = groundTopY + (0.68 + i * 0.28) * S;
        const stubLen = (0.34 + (i % 2) * 0.10) * S;
        const pts = [
            [Math.cos(ang) * L.rTrunkMid * 0.45, stubY, Math.sin(ang) * L.rTrunkMid * 0.45],
            [Math.cos(ang) * (L.rTrunkMid + stubLen * 0.65), stubY + 0.05 * S, Math.sin(ang) * (L.rTrunkMid + stubLen * 0.65)],
            [Math.cos(ang) * (L.rTrunkMid + stubLen), stubY + 0.12 * S, Math.sin(ang) * (L.rTrunkMid + stubLen)]
        ];
        const stubMesh = makeMesh(
            `pine_branch_stub_${i + 1}`,
            makeTaperedTube(pts, [0.075 * S, 0.052 * S, 0.026 * S], 5, 6),
            matBark
        );
        trunkGroup.add(stubMesh);
    }

    // 3. Plump Layered Vinyl-Chibi Snow-Laden Canopy Tiers
    const canopyGroup = makeGroup('pine_canopy_group');
    animGroup.add(canopyGroup);

    const coneGeo = makeLatheProfile([
        [0, 0],
        [0.048 * S, 0.03 * S],
        [0.068 * S, 0.08 * S],
        [0.054 * S, 0.14 * S],
        [0.024 * S, 0.19 * S],
        [0, 0.20 * S]
    ], 8);

    let lowestBoughPos = [L.rTierBase * 0.72, L.canopyStartY + 0.18 * S, 0];

    for (let t = 0; t < L.tiers; t++) {
        const u = L.tiers > 1 ? t / (L.tiers - 1) : 0;
        const tierY = L.canopyStartY + u * L.canopySpanH * 0.80;
        const tierH = (1.18 - u * 0.34) * S;
        const rOuter = L.rTierBase * (1 - u * 0.62);
        const rInner = Math.max(L.rTrunkTop * 1.15, rOuter * 0.28);

        // Dark underside bough bell
        const bellProfile = [
            [0, 0.02 * S],
            [rOuter * 0.76, 0.02 * S],
            [rOuter * 0.96, tierH * 0.14],
            [rOuter * 0.84, tierH * 0.42],
            [rOuter * 0.56, tierH * 0.74],
            [rInner, tierH],
            [0, tierH]
        ];
        const tierCore = markNamedPart(makeMesh(`pine_tier_core_${t + 1}`, makeLatheProfile(bellProfile, 12), matFoliageDark));
        tierCore.position.set(0, tierY, 0);
        tierCore.rotation.set((rand() - 0.5) * 0.04, t * 0.52, (rand() - 0.5) * 0.04);
        canopyGroup.add(tierCore);

        // Radial scalloped bough puffs around the tier skirt
        const lobeCount = t === L.tiers - 1 ? 5 : 6;
        const rLobe = rOuter * 0.40;
        const puffGeo = makeSmoothBlob(rLobe, {
            wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: 1.08, scaleY: 0.62, scaleZ: 1.18, seed: 23 + t * 7
        });
        const snowPuffGeo = makeSmoothBlob(rLobe * 0.74, {
            wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 1.04, scaleY: 0.44, scaleZ: 1.08, seed: 41 + t * 7
        });

        for (let b = 0; b < lobeCount; b++) {
            const bAng = (b / lobeCount) * Math.PI * 2 + t * 0.55;
            const rDist = rOuter * 0.68;
            const bx = Math.cos(bAng) * rDist;
            const bz = Math.sin(bAng) * rDist;
            const by = tierY + tierH * 0.24 + (rand() - 0.5) * 0.04 * S;

            const bough = makeMesh(`pine_bough_${t + 1}_${b + 1}`, puffGeo, matFoliage);
            bough.position.set(bx, by, bz);
            bough.rotation.set((rand() - 0.5) * 0.08, -bAng + Math.PI * 0.5, (rand() - 0.5) * 0.08);
            canopyGroup.add(bough);

            // Plump snowdrift cushions on alternating boughs for chunky vinyl winter silhouette
            if (b % 2 === 0 || t >= L.tiers - 2) {
                const drift = makeMesh(`pine_snow_drift_${t + 1}_${b + 1}`, snowPuffGeo, matSnow);
                drift.position.set(bx * 0.96, by + rLobe * 0.42, bz * 0.96);
                drift.rotation.set(0.14 * Math.sin(bAng), -bAng, -0.14 * Math.cos(bAng));
                canopyGroup.add(drift);
            }

            // Hanging pine cones beneath lower/mid boughs
            if (t <= 1 && b % 2 === 1) {
                const cone = makeMesh(`pine_cone_${t + 1}_${b + 1}`, coneGeo, matCone);
                cone.position.set(bx * 0.92, by - rLobe * 0.44, bz * 0.92);
                cone.rotation.x = Math.PI;
                canopyGroup.add(cone);
            }

            if (t === 0 && b === 0) {
                lowestBoughPos = [bx * 0.95, by + rLobe * 0.52, bz * 0.95];
            }
        }
        puffGeo.dispose();
        snowPuffGeo.dispose();

        // Thick snow mantle cap crowning each foliage tier
        const snowCapProfile = [
            [0, tierH * 0.50],
            [rOuter * 0.78, tierH * 0.52],
            [rOuter * 0.86, tierH * 0.62],
            [rOuter * 0.64, tierH * 0.84],
            [rInner * 1.18, tierH * 1.06],
            [0, tierH * 1.08]
        ];
        const snowCap = markNamedPart(makeMesh(`pine_tier_snow_${t + 1}`, makeLatheProfile(snowCapProfile, 12), matSnow));
        snowCap.position.set(0, tierY + 0.02 * S, 0);
        snowCap.rotation.y = t * 0.52;
        canopyGroup.add(snowCap);
    }
    coneGeo.dispose();

    // Crown Apex Leader & Snow Cap
    const apexBaseY = L.canopyStartY + L.canopySpanH * 0.80 + 0.58 * S;
    const apexProfile = [
        [0, 0],
        [L.rTierTop * 0.82, 0.02 * S],
        [L.rTierTop * 0.68, 0.24 * S],
        [L.rTierTop * 0.34, 0.58 * S],
        [0.06 * S, 0.82 * S],
        [0, 0.86 * S]
    ];
    const crownSpire = markNamedPart(makeMesh('pine_crown_spire', makeLatheProfile(apexProfile, 10), matFoliage));
    crownSpire.position.set(0, apexBaseY, 0);
    crownSpire.rotation.z = 0.04;
    canopyGroup.add(crownSpire);

    const crownSnow = markNamedPart(makeMesh(
        'pine_crown_snow_cap',
        makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.02, scaleY: 1.18, scaleZ: 1.02, seed: 77 }),
        matSnow
    ));
    crownSnow.position.set(-0.02 * S, apexBaseY + 0.72 * S, 0);
    canopyGroup.add(crownSnow);

    // 4. Hero Asymmetric Accents: Frost Boulders, Ice Crystals & Hanging Trail Lantern
    if (hasLanternAndStones) {
        // Two chiseled frost boulders clamped strictly inside plinth footprint
        const rockA = markNamedPart(makeMesh(
            'pine_frost_boulder_a',
            bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.38 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.22, scaleY: 0.78, scaleZ: 0.96, seed: 31 }))),
            matStone
        ));
        rockA.position.set(-0.78 * S, groundTopY + 0.14 * S, 0.56 * S);
        rockA.rotation.set(0.08, 0.42, -0.06);
        animGroup.add(rockA);

        const rockASnow = makeMesh(
            'pine_boulder_a_snow',
            makeSmoothBlob(0.26 * S, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 1.18, scaleY: 0.38, scaleZ: 0.92, seed: 33 }),
            matSnow
        );
        rockASnow.position.set(-0.78 * S, groundTopY + 0.38 * S, 0.56 * S);
        animGroup.add(rockASnow);

        const rockB = makeMesh(
            'pine_frost_boulder_b',
            bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.26 * S, { wSeg: 7, hSeg: 5, amp: 0.15, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.05, seed: 39 }))),
            matStone
        );
        rockB.position.set(-0.46 * S, groundTopY + 0.10 * S, -0.82 * S);
        rockB.rotation.y = 1.1;
        animGroup.add(rockB);

        // Faceted Arctic Ice Crystal Cluster emerging beside boulder A
        const crystalSpecs = [
            { dx: -0.96 * S, dz: 0.24 * S, h: 0.58 * S, r: 0.10 * S, rx: 0.14, rz: 0.22 },
            { dx: -0.82 * S, dz: 0.14 * S, h: 0.42 * S, r: 0.08 * S, rx: -0.18, rz: 0.12 },
            { dx: -1.04 * S, dz: 0.38 * S, h: 0.34 * S, r: 0.07 * S, rx: 0.22, rz: -0.16 }
        ];
        for (let ci = 0; ci < crystalSpecs.length; ci++) {
            const cs = crystalSpecs[ci];
            const cGeo = makeFaceted(makeLatheProfile([
                [0, 0],
                [cs.r * 0.92, 0],
                [cs.r, cs.h * 0.68],
                [0, cs.h]
            ], 6));
            const crystal = makeMesh(`pine_ice_crystal_${ci + 1}`, cGeo, matIce, false);
            crystal.position.set(cs.dx, groundTopY - 0.02 * S, cs.dz);
            crystal.rotation.set(cs.rx, ci * 0.8, cs.rz);
            animGroup.add(crystal);
        }

        // Asymmetric Trail Lantern Post on front-right (+X, +Z) inside plinth radius
        const postX = 0.78 * S;
        const postZ = 0.62 * S;
        const postH = 1.56 * S;
        const lanternPost = markNamedPart(makeMesh(
            'pine_trail_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, postH, 0.14 * S, 0.025 * S, 2, 2.5)),
            matBark
        ));
        lanternPost.position.set(postX, groundTopY + postH * 0.5 - 0.08 * S, postZ);
        animGroup.add(lanternPost);

        const postSnow = makeMesh(
            'pine_trail_post_snow',
            makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.15, seed: 55 }),
            matSnow
        );
        postSnow.position.set(postX, groundTopY + postH - 0.05 * S, postZ);
        animGroup.add(postSnow);

        const armTopY = groundTopY + postH - 0.24 * S;
        const lanternX = postX + 0.30 * S;
        const lanternZ = postZ + 0.16 * S;
        makeStrutBetween(
            'pine_lantern_arm',
            [postX, armTopY, postZ],
            [lanternX, armTopY, lanternZ],
            0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            'pine_lantern_brace',
            [postX, armTopY - 0.26 * S, postZ],
            [postX + 0.16 * S, armTopY, postZ + 0.09 * S],
            0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            'pine_lantern_chain',
            [lanternX, armTopY, lanternZ],
            [lanternX, armTopY - 0.16 * S, lanternZ],
            0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );

        const lanternY = armTopY - 0.28 * S;
        const lanternCap = makeMesh('pine_lantern_cap', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.12 * S, 0.05 * S], [0.04 * S, 0.12 * S], [0, 0.13 * S]
        ], 8), matIron);
        lanternCap.position.set(lanternX, lanternY + 0.10 * S, lanternZ);
        animGroup.add(lanternCap);

        const lanternCore = markNamedPart(makeMesh(
            'pine_lantern_core',
            makeRoundedBox(0.16 * S, 0.20 * S, 0.16 * S, 0.03 * S, 2, 2.4),
            matGlow, false
        ));
        lanternCore.position.set(lanternX, lanternY, lanternZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh('pine_lantern_base', makeLatheProfile([
            [0, 0], [0.08 * S, 0], [0.13 * S, 0.05 * S], [0, 0.06 * S]
        ], 8), matIron);
        lanternBase.position.set(lanternX, lanternY - 0.14 * S, lanternZ);
        animGroup.add(lanternBase);

        // Carved Nordic Trail Plaque with 512px Compass Motif
        const trailPlaque = makeMesh(
            'pine_trail_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.05 * S, 0.012 * S, 1, 2.5)),
            matBark
        );
        trailPlaque.position.set(postX, groundTopY + 0.66 * S, postZ + 0.085 * S);
        animGroup.add(trailPlaque);

        const compassDecalMat = makeCanvasDecal('mat_pine_trail_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
                bgColor: pal.bark, primaryColor: '#EEF5FB', accentColor: pal.ice
            });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
        mountSurfaceDecal('pine_trail_decal', trailPlaque, compassDecalMat, [0.22 * S, 0.19 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Two frosted tundra understory shrubs on the back-right quadrant
        const shrubGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.12, seed: 63 });
        for (const [si, sx, sz] of [[1, 0.68 * S, -0.66 * S], [2, 0.92 * S, -0.34 * S]]) {
            const shrub = makeMesh(`pine_tundra_shrub_${si}`, shrubGeo, matFoliage);
            shrub.position.set(sx, groundTopY + 0.10 * S, sz);
            animGroup.add(shrub);
        }
        shrubGeo.dispose();
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, groundTopY, L.rPlinth * 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, apexBaseY + 0.96 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('canopy_perch', animGroup, lowestBoughPos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_pine_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkGroup, { name: 'col_pine_trunk', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_pine_canopy', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });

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