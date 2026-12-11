// Asset: crystal_cave_spire | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi basalt cavern plinth with faceted crystal spire cluster, helical bronze mineral band,
// recessed rune monolith plaque, hanging explorer crystal lantern, and bioluminescent cave mushrooms.

export const meta = {
    id: 'crystal_cave_spire',
    name: 'Crystal Cave Spire',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.25,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['natural_landmark', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['crystal', 'cave', 'spire', 'geode', 'rock', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'amethyst_cavern',
            options: ['amethyst_cavern', 'azure_quartz', 'emerald_geode', 'amber_citrine']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.4, step: 0.2 },
        clusterTier: {
            type: 'select',
            group: 'structure',
            default: 'hero_cluster',
            options: ['minimal_spire', 'hero_cluster', 'crowned_citadel']
        },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Cavern Spire',
            values: {
                colorway: 'amethyst_cavern',
                accentColor: '',
                spireHeight: 4.4,
                clusterTier: 'hero_cluster',
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Quartz Outcrop',
            values: {
                colorway: 'azure_quartz',
                accentColor: '',
                spireHeight: 3.4,
                clusterTier: 'minimal_spire',
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Emerald Citadel',
            values: {
                colorway: 'emerald_geode',
                accentColor: '',
                spireHeight: 5.4,
                clusterTier: 'crowned_citadel',
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Bioluminescent Cavern',
            values: {
                colorway: 'amethyst_cavern',
                accentColor: '#00E5FF',
                spireHeight: 4.6,
                clusterTier: 'hero_cluster',
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Citrine Crown Geode',
            values: {
                colorway: 'amber_citrine',
                accentColor: '#FF9E2C',
                spireHeight: 3.8,
                clusterTier: 'crowned_citadel',
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'glowing_cave_mushroom_cluster',
        'cavern_mineral_cart',
        'runic_stalagmite_arch',
        'subterranean_crystal_lantern'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(
        options.colorway,
        ['amethyst_cavern', 'azure_quartz', 'emerald_geode', 'amber_citrine'],
        'amethyst_cavern'
    );
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 3.4, 5.4, 4.4);
    const clusterTier = pick(
        options.clusterTier,
        ['minimal_spire', 'hero_cluster', 'crowned_citadel'],
        'hero_cluster'
    );
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterTier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        amethyst_cavern: {
            rock: '#4E5462',
            rockDark: '#363B47',
            moss: '#3E7A56',
            crystal: '#8E4CE6',
            crystalLight: '#C59BFF',
            glow: '#E066FF',
            bronze: '#C99748',
            water: '#4EA8DE',
            shroom: '#68D8D6'
        },
        azure_quartz: {
            rock: '#525C68',
            rockDark: '#38414C',
            moss: '#428068',
            crystal: '#2E86E5',
            crystalLight: '#8AD4FF',
            glow: '#00E5FF',
            bronze: '#C4A058',
            water: '#3CC8E8',
            shroom: '#7AE582'
        },
        emerald_geode: {
            rock: '#4B5654',
            rockDark: '#333C3A',
            moss: '#4F9446',
            crystal: '#28A86E',
            crystalLight: '#8CF0B8',
            glow: '#48FFB0',
            bronze: '#D4A24C',
            water: '#40B8A8',
            shroom: '#FFBE42'
        },
        amber_citrine: {
            rock: '#5C524C',
            rockDark: '#3E3632',
            moss: '#6A8442',
            crystal: '#E08A24',
            crystalLight: '#FFD27A',
            glow: '#FF9E2C',
            bronze: '#B87E3C',
            water: '#52A4B8',
            shroom: '#FF6B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_cavern;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasMidRing = clusterTier === 'hero_cluster' || clusterTier === 'crowned_citadel';
    const hasCrownExtras = clusterTier === 'crowned_citadel';

    const L = strictLayout({
        S,
        rPlinthBot: 2.15 * S,
        rPlinthTop: 1.92 * S,
        plinthH: 0.28 * S,
        rTier2Bot: 1.62 * S,
        rTier2Top: 1.44 * S,
        tier2H: 0.22 * S,
        moundBaseY: 0.44 * S,
        spireBaseY: 0.62 * S,
        spireH: spireHeight * S,
        rSpireBase: 0.68 * S,
        rSpireMid: 0.56 * S,
        rSpireShoulder: 0.44 * S,
        spireTipH: 0.88 * S,
        spireTopY: 0.62 * S + spireHeight * S,
        hasMidRing,
        hasCrownExtras
    });

    const matRock = makeMat('mat_cave_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRockDark = makeMat('mat_cave_basalt', 'stone_mineral', {
        color: pal.rockDark,
        roughness: 0.88,
        metalness: 0.03,
        microKind: 'stone'
    });
    const matMoss = makeMat('mat_cave_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.85,
        metalness: 0.01,
        aoBottom: 0.52
    });
    const matBronze = makeMat('mat_cave_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_cave_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matCrystal = makeMat('mat_crystal_primary', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.14,
        metalness: 0.16,
        clearcoat: 0.85,
        clearcoatRoughness: 0.10,
        emissive: pal.crystal,
        emissiveIntensity: nightMode ? 0.24 : 0.06,
        dayEmissive: pal.crystal,
        dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.28
    });
    const matCrystalLight = makeMat('mat_crystal_secondary', 'glass_clear', {
        color: pal.crystalLight,
        roughness: 0.12,
        metalness: 0.14,
        clearcoat: 0.9,
        clearcoatRoughness: 0.08,
        emissive: pal.crystalLight,
        emissiveIntensity: nightMode ? 0.30 : 0.08,
        dayEmissive: pal.crystalLight,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.34
    });
    const matCore = makeMat('mat_crystal_core_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matWater = makeMat('mat_cave_pool', 'glass_clear', {
        color: pal.water,
        roughness: 0.08,
        metalness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05
    });
    const matShroomCap = makeMat('mat_shroom_cap', 'cloth_accent', {
        color: pal.shroom,
        roughness: 0.42,
        metalness: 0.04,
        emissive: pal.shroom,
        emissiveIntensity: nightMode ? 0.72 : 0.14,
        dayEmissive: pal.shroom,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85
    });
    const matShroomStem = makeMat('mat_shroom_stem', 'organic_skin', {
        color: '#EAE2D3',
        roughness: 0.68,
        metalness: 0.02
    });

    registerMaterialEffect(matCore, {
        pulseHz: 0.48,
        pulseAmpRange: [0.72, 1.32]
    });

    const runeDecalMat = makeCanvasDecal('mat_cave_rune_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.rockDark,
            primaryColor: pal.bronze,
            accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(4, w * 0.016);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.66, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.82);
        ctx2d.lineTo(w * 0.34, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();

        ctx2d.fillStyle = pal.crystalLight;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.50, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = `bold ${Math.round(h * 0.085)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AETHER', w * 0.50, h * 0.92, w * 0.72);
    }, {
        width: 512,
        height: 512,
        roughness: 0.38,
        metalness: 0.16,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_cavern;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cave_rock) matByName.mat_cave_rock.color.set(p.rock);
        if (matByName.mat_cave_basalt) matByName.mat_cave_basalt.color.set(p.rockDark);
        if (matByName.mat_cave_moss) matByName.mat_cave_moss.color.set(p.moss);
        if (matByName.mat_cave_bronze) matByName.mat_cave_bronze.color.set(p.bronze);
        if (matByName.mat_cave_pool) matByName.mat_cave_pool.color.set(p.water);
        if (matByName.mat_crystal_primary) {
            matByName.mat_crystal_primary.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_primary, p.crystal, 0.06);
            setNightEmissive(matByName.mat_crystal_primary, g, 0.28);
        }
        if (matByName.mat_crystal_secondary) {
            matByName.mat_crystal_secondary.color.set(p.crystalLight);
            setDayEmissive(matByName.mat_crystal_secondary, p.crystalLight, 0.08);
            setNightEmissive(matByName.mat_crystal_secondary, g, 0.34);
        }
        if (matByName.mat_crystal_core_glow) {
            matByName.mat_crystal_core_glow.color.set(g);
            setDayEmissive(matByName.mat_crystal_core_glow, g, 0.55);
            setNightEmissive(matByName.mat_crystal_core_glow, g, 1.65);
        }
        if (matByName.mat_shroom_cap) {
            matByName.mat_shroom_cap.color.set(p.shroom);
            setDayEmissive(matByName.mat_shroom_cap, p.shroom, 0.14);
            setNightEmissive(matByName.mat_shroom_cap, g, 0.85);
        }
        if (matByName.mat_cave_rune_plaque) {
            setDayEmissive(matByName.mat_cave_rune_plaque, g, 0.18);
            setNightEmissive(matByName.mat_cave_rune_plaque, g, 0.95);
        }
    });

    function makeCrystalColumnGeo(h, rBot, rMid, rShoulder, tipH, sides) {
        const bodyH = Math.max(0.18 * S, h - tipH);
        const pts = [
            [0, 0],
            [rBot * 0.94, 0],
            [rBot, 0.04 * bodyH],
            [rMid, 0.48 * bodyH],
            [rShoulder, bodyH],
            [rShoulder * 0.48, bodyH + tipH * 0.58],
            [0, h]
        ];
        const raw = makeLatheProfile(pts, sides, [1.0, 1.0, 0.92]);
        const faceted = makeFaceted(raw);
        return bakeConvexEdgeHighlight(faceted, 0.24, 0.32);
    }

    function addMushroom(name, baseX, baseY, baseZ, stemH, rCap, leanX, leanZ) {
        const stemPts = [
            [baseX, baseY - 0.02 * S, baseZ],
            [baseX + leanX * 0.45, baseY + stemH * 0.52, baseZ + leanZ * 0.45],
            [baseX + leanX, baseY + stemH, baseZ + leanZ]
        ];
        const stemGeo = makeTaperedTube(stemPts, [rCap * 0.34, rCap * 0.24, rCap * 0.20], lodSeg(8, 6), lodSeg(8, 6));
        const stem = makeMesh(`${name}_stem`, stemGeo, matShroomStem);
        animGroup.add(stem);

        const capPts = [
            [0, 0],
            [rCap * 0.92, 0.01 * S],
            [rCap, rCap * 0.18],
            [rCap * 0.78, rCap * 0.52],
            [rCap * 0.36, rCap * 0.74],
            [0, rCap * 0.80]
        ];
        const capGeo = makeLatheProfile(capPts, lodSeg(12, 8));
        const cap = makeMesh(`${name}_cap`, capGeo, matShroomCap);
        cap.position.set(baseX + leanX, baseY + stemH - 0.03 * S, baseZ + leanZ);
        cap.rotation.set(leanZ * 1.1, rand() * Math.PI * 2, -leanX * 1.1);
        animGroup.add(cap);
    }

    // 1. Stepped Basalt Plinth (Watertight Lathe Tiers, bottom at y = 0)
    const plinth1Geo = bakeConvexEdgeHighlight(
        makeFaceted(
            makeLatheProfile([
                [0, 0],
                [L.rPlinthBot, 0],
                [L.rPlinthBot * 0.98, L.plinthH * 0.62],
                [L.rPlinthTop, L.plinthH],
                [0, L.plinthH]
            ], 12)
        ),
        0.16,
        0.35
    );
    const plinth1 = markNamedPart(makeMesh('cavern_plinth_base', plinth1Geo, matRockDark));
    animGroup.add(plinth1);

    const plinth2Geo = bakeConvexEdgeHighlight(
        makeFaceted(
            makeLatheProfile([
                [0, L.plinthH - 0.015 * S],
                [L.rTier2Bot, L.plinthH - 0.015 * S],
                [L.rTier2Top, L.plinthH + L.tier2H],
                [0, L.plinthH + L.tier2H]
            ], 10)
        ),
        0.16,
        0.35
    );
    const plinth2 = markNamedPart(makeMesh('cavern_plinth_terrace', plinth2Geo, matRock));
    animGroup.add(plinth2);

    // 2. Porous Hero Cavern Rock Mound (makeImplicitBlob + makeFaceted)
    const moundGeo = bakeConvexEdgeHighlight(
        makeFaceted(
            makeImplicitBlob([
                { op: 'add', pos: [0, L.moundBaseY + 0.34 * S, 0], r: [1.18 * S, 0.56 * S, 1.12 * S] },
                { op: 'add', pos: [-0.62 * S, L.moundBaseY + 0.24 * S, 0.42 * S], r: [0.68 * S, 0.42 * S, 0.62 * S] },
                { op: 'add', pos: [0.68 * S, L.moundBaseY + 0.22 * S, -0.38 * S], r: [0.72 * S, 0.46 * S, 0.64 * S] },
                { op: 'add', pos: [0.10 * S, L.moundBaseY + 0.28 * S, -0.68 * S], r: [0.66 * S, 0.48 * S, 0.58 * S] },
                { op: 'sub', pos: [0.72 * S, L.moundBaseY + 0.20 * S, 0.62 * S], r: 0.48 * S },
                { op: 'sub', pos: [-0.52 * S, L.moundBaseY + 0.46 * S, -0.58 * S], r: 0.32 * S }
            ], { resolution: 22, blend: 0.18 * S, noiseAmp: 0.032 * S, noiseFreq: 2.2, seed: 42 })
        ),
        0.18,
        0.34
    );
    const moundMesh = markNamedPart(makeMesh('cavern_rock_mound', moundGeo, matRock));
    animGroup.add(moundMesh);

    // 3. Glossy Mineral Spring Pool + Rim Pebbles (Front-Right Terrace)
    const poolX = 0.86 * S;
    const poolZ = 0.78 * S;
    const poolY = L.plinthH + 0.014 * S;
    const poolGeo = makeLatheProfile([
        [0, 0],
        [0.54 * S, 0],
        [0.52 * S, 0.035 * S],
        [0, 0.035 * S]
    ], lodSeg(14, 10), [1.15, 1.0, 0.88]);
    const poolMesh = markNamedPart(makeMesh('cavern_mineral_pool', poolGeo, matWater, false));
    poolMesh.position.set(poolX, poolY, poolZ);
    animGroup.add(poolMesh);

    const rimRockGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.0, seed: 19 }))
    );
    for (let i = 0; i < 6; i++) {
        const ang = -0.35 + i * 0.52;
        const rx = poolX + Math.cos(ang) * 0.56 * S;
        const rz = poolZ + Math.sin(ang) * 0.46 * S;
        const rr = makeMesh(`pool_rim_stone_${i + 1}`, rimRockGeo, matRockDark);
        rr.position.set(rx, poolY + 0.045 * S, rz);
        rr.rotation.set((rand() - 0.5) * 0.12, ang + 0.5, (rand() - 0.5) * 0.12);
        animGroup.add(rr);
    }
    rimRockGeo.dispose();

    // 4. Primary Hero Crystal Spire
    const mainSpireGeo = makeCrystalColumnGeo(
        L.spireH,
        L.rSpireBase,
        L.rSpireMid,
        L.rSpireShoulder,
        L.spireTipH,
        6
    );
    const mainSpire = markNamedPart(makeMesh('hero_crystal_spire', mainSpireGeo, matCrystal));
    mainSpire.position.set(0, L.spireBaseY, 0);
    mainSpire.rotation.set(0.035, 0.26, -0.042);
    animGroup.add(mainSpire);

    // 5. Helical Bronze & Mineral Collar wrapped cleanly onto the tapered primary spire
    const spireBodyH = L.spireH - L.spireTipH;
    const evalHeroSpireRadius = (y) => {
        const localY = Math.max(0, Math.min(spireBodyH, y - L.spireBaseY));
        const u = localY / spireBodyH;
        if (u < 0.48) {
            const t = u / 0.48;
            return L.rSpireBase + (L.rSpireMid - L.rSpireBase) * t;
        }
        const t = (u - 0.48) / 0.52;
        return L.rSpireMid + (L.rSpireShoulder - L.rSpireMid) * t;
    };
    const ribbonGeo = bakeConvexEdgeHighlight(
        wrapRibbonOnSurface(
            evalHeroSpireRadius,
            L.spireBaseY + spireBodyH * 0.18,
            L.spireBaseY + spireBodyH * 0.72,
            {
                turns: 1.25,
                samples: lodSeg(34, 24),
                thickness: 0.048 * S,
                width: 0.11 * S,
                embed: 0.016 * S,
                startDeg: 24,
                profile: 'strap'
            }
        ),
        0.16,
        0.35
    );
    const ribbonMesh = markNamedPart(makeMesh('spire_helical_band', ribbonGeo, matBronze));
    ribbonMesh.rotation.copy(mainSpire.rotation);
    animGroup.add(ribbonMesh);

    // 6. Standard core_pivot Energy Heart (Zeroed Rest Pose, physically seated in upper bronze cradle)
    const coreY = L.spireBaseY + spireBodyH * 0.76;
    const coreZ = evalHeroSpireRadius(coreY) + 0.06 * S;
    const cradleCupGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.18 * S, 0.10 * S],
        [0.15 * S, 0.14 * S],
        [0, 0.10 * S]
    ], 8);
    const cradleCup = makeMesh('core_bronze_cradle', cradleCupGeo, matBronze);
    cradleCup.position.set(0, coreY - 0.10 * S, coreZ);
    animGroup.add(cradleCup);
    makeStrutBetween(
        'core_cradle_bracket',
        [0, coreY - 0.06 * S, coreZ - 0.22 * S],
        [0, coreY - 0.04 * S, coreZ],
        0.045 * S,
        matBronze,
        { parent: animGroup, embed: 0.03 * S }
    );

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });
    const coreGemGeo = makeFaceted(
        makeLatheProfile([
            [0, -0.06 * S],
            [0.11 * S, 0.08 * S],
            [0.09 * S, 0.22 * S],
            [0, 0.32 * S]
        ], 6)
    );
    const coreGem = markNamedPart(makeMesh('crystal_energy_heart', coreGemGeo, matCore, false));
    corePivot.add(coreGem);

    // 7. Inner Ring of Secondary Crystal Spires (Explicit non-overlapping polar footprint)
    const innerSpecs = [
        { ang: 0.52, dist: 0.72 * S, h: 0.56 * L.spireH, r: 0.34 * S, tilt: 0.28, light: false },
        { ang: 1.62, dist: 0.74 * S, h: 0.64 * L.spireH, r: 0.36 * S, tilt: 0.22, light: true },
        { ang: 2.75, dist: 0.78 * S, h: 0.50 * L.spireH, r: 0.32 * S, tilt: 0.32, light: false },
        { ang: 3.92, dist: 0.74 * S, h: 0.60 * L.spireH, r: 0.35 * S, tilt: 0.24, light: true },
        { ang: 5.10, dist: 0.70 * S, h: 0.44 * L.spireH, r: 0.29 * S, tilt: 0.34, light: false }
    ];
    for (let i = 0; i < innerSpecs.length; i++) {
        const sp = innerSpecs[i];
        const geo = makeCrystalColumnGeo(sp.h, sp.r, sp.r * 0.84, sp.r * 0.68, sp.h * 0.22, 6);
        const mesh = makeMesh(`crystal_cluster_inner_${i + 1}`, geo, sp.light ? matCrystalLight : matCrystal);
        const cx = Math.cos(sp.ang) * sp.dist;
        const cz = Math.sin(sp.ang) * sp.dist;
        mesh.position.set(cx, L.moundBaseY + 0.14 * S, cz);
        mesh.rotation.set(Math.sin(sp.ang) * sp.tilt, sp.ang, -Math.cos(sp.ang) * sp.tilt);
        animGroup.add(mesh);
    }

    // 8. Front-Left Recessed Rune Monolith Stele + 512px Glyph Decal (Hero Asymmetry #1)
    const steleX = -0.96 * S;
    const steleZ = 0.76 * S;
    const steleH = 1.32 * S;
    const steleMesh = markNamedPart(
        makeMesh(
            'cavern_rune_stele',
            bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, steleH, 0.36 * S, 0.05 * S, 2, 2.4, 0.86)),
            matRockDark
        )
    );
    steleMesh.position.set(steleX, L.plinthH + steleH * 0.46, steleZ);
    steleMesh.rotation.y = 0.42;
    animGroup.add(steleMesh);

    const steleCap = makeMesh(
        'cavern_rune_stele_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.12 * S, 0.40 * S, 0.03 * S, 2, 2.5)),
        matBronze
    );
    steleCap.position.set(steleX, L.plinthH + steleH * 0.96, steleZ);
    steleCap.rotation.y = 0.42;
    animGroup.add(steleCap);

    const tabletFrame = markNamedPart(
        makeMesh(
            'cavern_rune_tablet_bezel',
            makeRecessedPanel(0.46 * S, 0.62 * S, 0.10 * S, 0.05 * S, 0.05 * S, 0.014 * S),
            matBronze
        )
    );
    mountOnBounds(tabletFrame, steleMesh, '+z', 0.016 * S, [0, 0.08 * S, 0], steleMesh);
    mountSurfaceDecal('cavern_rune_glyph_decal', tabletFrame, runeDecalMat, [0.34 * S, 0.48 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.05 * S,
        surfaceOffset: 0.005 * S,
        parent: tabletFrame
    });

    // 9. Back-Right Asymmetric Rock Buttress & Hanging Explorer Crystal Lantern (4-View Back Detail #2)
    const buttressPts = [
        [0.42 * S, L.moundBaseY + 0.08 * S, -0.58 * S],
        [1.06 * S, L.moundBaseY + 0.64 * S, -0.92 * S],
        [1.24 * S, L.moundBaseY + 1.24 * S, -0.68 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeTaperedTube(buttressPts, [0.32 * S, 0.22 * S, 0.14 * S], lodSeg(10, 8), 6))
    );
    const buttress = markNamedPart(makeMesh('cavern_back_buttress', buttressGeo, matRock));
    animGroup.add(buttress);

    const pitonTip = [1.46 * S, L.moundBaseY + 1.18 * S, -0.44 * S];
    makeStrutBetween(
        'lantern_piton_arm',
        [1.14 * S, L.moundBaseY + 1.14 * S, -0.72 * S],
        pitonTip,
        0.026 * S,
        matIron,
        { parent: animGroup, embed: 0.04 * S }
    );
    makeStrutBetween(
        'lantern_hang_chain',
        pitonTip,
        [pitonTip[0], pitonTip[1] - 0.24 * S, pitonTip[2]],
        0.016 * S,
        matIron,
        { parent: animGroup, embed: 0.02 * S }
    );
    const lanternY = pitonTip[1] - 0.36 * S;
    const lanternCapGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.11 * S, 0.08 * S],
        [0, 0.12 * S]
    ], 8);
    const lanternCap = makeMesh('explorer_lantern_cap', lanternCapGeo, matBronze);
    lanternCap.position.set(pitonTip[0], lanternY + 0.09 * S, pitonTip[2]);
    const lanternBase = makeMesh('explorer_lantern_base', makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.02 * S, 1, 2.5), matBronze);
    lanternBase.position.set(pitonTip[0], lanternY - 0.12 * S, pitonTip[2]);
    const lanternCore = markNamedPart(
        makeMesh(
            'explorer_lantern_core',
            makeFaceted(makeLatheProfile([
                [0, -0.10 * S],
                [0.09 * S, -0.02 * S],
                [0.09 * S, 0.06 * S],
                [0, 0.10 * S]
            ], 6)),
            matCore,
            false
        )
    );
    lanternCore.position.set(pitonTip[0], lanternY, pitonTip[2]);
    animGroup.add(lanternCap, lanternBase, lanternCore);

    // 10. Moss Cushions tucked into rock crevices
    const mossGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.56, scaleZ: 1.15, seed: 7 });
    const mossCoords = [
        [-0.46 * S, L.plinthH + L.tier2H + 0.06 * S, 1.04 * S],
        [0.52 * S, L.plinthH + L.tier2H + 0.08 * S, -1.06 * S],
        [-1.12 * S, L.plinthH + 0.08 * S, -0.46 * S],
        [1.18 * S, L.plinthH + 0.08 * S, 0.08 * S]
    ];
    for (let m = 0; m < mossCoords.length; m++) {
        const [mx, my, mz] = mossCoords[m];
        const cushion = makeMesh(`cavern_moss_cushion_${m + 1}`, mossGeo, matMoss);
        cushion.position.set(mx, my, mz);
        cushion.rotation.y = m * 1.4;
        animGroup.add(cushion);
    }
    mossGeo.dispose();

    // 11. Structure Tier: Mid Outer Ring Shards + Bioluminescent Cave Mushrooms (hero_cluster / crowned_citadel)
    if (L.hasMidRing) {
        const outerSpecs = [
            { ang: 0.06, dist: 1.18 * S, h: 0.30 * L.spireH, r: 0.22 * S, tilt: 0.44, light: true },
            { ang: 1.12, dist: 1.16 * S, h: 0.34 * L.spireH, r: 0.23 * S, tilt: 0.38, light: false },
            { ang: 2.18, dist: 1.24 * S, h: 0.28 * L.spireH, r: 0.20 * S, tilt: 0.46, light: true },
            { ang: 3.36, dist: 1.22 * S, h: 0.32 * L.spireH, r: 0.22 * S, tilt: 0.40, light: false },
            { ang: 4.55, dist: 1.16 * S, h: 0.26 * L.spireH, r: 0.19 * S, tilt: 0.48, light: true }
        ];
        for (let j = 0; j < outerSpecs.length; j++) {
            const os = outerSpecs[j];
            const geo = makeCrystalColumnGeo(os.h, os.r, os.r * 0.82, os.r * 0.64, os.h * 0.25, 6);
            const shard = makeMesh(`crystal_cluster_outer_${j + 1}`, geo, os.light ? matCrystalLight : matCrystal);
            shard.position.set(Math.cos(os.ang) * os.dist, L.plinthH + 0.16 * S, Math.sin(os.ang) * os.dist);
            shard.rotation.set(Math.sin(os.ang) * os.tilt, os.ang, -Math.cos(os.ang) * os.tilt);
            animGroup.add(shard);
        }

        // Dedicated non-overlapping mushroom grove on the left-rear terrace
        addMushroom('cave_shroom_1', -1.24 * S, L.plinthH + 0.04 * S, -0.62 * S, 0.42 * S, 0.26 * S, -0.06 * S, -0.04 * S);
        addMushroom('cave_shroom_2', -0.96 * S, L.plinthH + 0.06 * S, -0.94 * S, 0.30 * S, 0.19 * S, 0.05 * S, -0.05 * S);
        addMushroom('cave_shroom_3', -1.42 * S, L.plinthH + 0.02 * S, -0.26 * S, 0.24 * S, 0.15 * S, -0.04 * S, 0.04 * S);
        addMushroom('cave_shroom_4', 0.22 * S, L.plinthH + 0.04 * S, 1.38 * S, 0.28 * S, 0.18 * S, 0.03 * S, 0.05 * S);
    }

    // 12. Structure Tier: Crown Satellite Spires, Bronze Braces & Plinth Obelisks (crowned_citadel)
    if (L.hasCrownExtras) {
        const satAngles = [0.85, 2.95, 5.05];
        for (let k = 0; k < satAngles.length; k++) {
            const sa = satAngles[k];
            const sy = L.spireBaseY + spireBodyH * 0.58;
            const rHost = evalHeroSpireRadius(sy);
            const sx = Math.cos(sa) * (rHost + 0.24 * S);
            const sz = Math.sin(sa) * (rHost + 0.24 * S);
            const satH = 0.34 * L.spireH;
            const satGeo = makeCrystalColumnGeo(satH, 0.18 * S, 0.15 * S, 0.12 * S, satH * 0.26, 6);
            const satMesh = makeMesh(`crown_satellite_spire_${k + 1}`, satGeo, k % 2 === 0 ? matCrystalLight : matCrystal);
            satMesh.position.set(sx, sy - 0.16 * S, sz);
            satMesh.rotation.set(Math.sin(sa) * 0.22, sa, -Math.cos(sa) * 0.22);
            animGroup.add(satMesh);

            makeStrutBetween(
                `crown_clamp_strut_${k + 1}`,
                [Math.cos(sa) * (rHost - 0.04 * S), sy, Math.sin(sa) * (rHost - 0.04 * S)],
                [sx, sy + 0.04 * S, sz],
                0.032 * S,
                matBronze,
                { parent: animGroup, embed: 0.03 * S }
            );
        }

        const obeliskCoords = [
            [-0.18 * S, -1.52 * S],
            [1.46 * S, 0.24 * S]
        ];
        for (let ob = 0; ob < obeliskCoords.length; ob++) {
            const [ox, oz] = obeliskCoords[ob];
            const obPlinth = makeMesh(
                `plinth_obelisk_base_${ob + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.38 * S, 0.03 * S, 2, 2.5)),
                matRockDark
            );
            obPlinth.position.set(ox, L.plinthH + 0.10 * S, oz);
            const obShard = makeMesh(
                `plinth_obelisk_crystal_${ob + 1}`,
                makeCrystalColumnGeo(0.78 * S, 0.14 * S, 0.12 * S, 0.09 * S, 0.22 * S, 6),
                matCrystalLight
            );
            obShard.position.set(ox, L.plinthH + 0.18 * S, oz);
            obShard.rotation.y = ob * 0.8 + 0.3;
            animGroup.add(obPlinth, obShard);
        }
    }

    // 13. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinthTop * 0.88], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, L.spireTopY + 0.04 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });
    addSocket('vfx_emitter', corePivot, [0, 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([plinth1, plinth2, moundMesh], {
        name: 'col_spire_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });
    addCollider({
        name: 'col_spire_column',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.spireBaseY + L.spireH * 0.50, 0],
        radius: L.rSpireBase * 1.12,
        height: L.spireH * 0.96,
        axis: 'y',
        layer: 'terrain'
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