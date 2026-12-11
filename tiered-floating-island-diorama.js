// Asset: tiered_floating_island_diorama | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Tiered floating island miniature diorama with cascading waterfalls, branching vinyl tree, lantern shrine, and collector plinth.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'tiered_floating_island_diorama',
    name: 'Tiered Floating Island Miniature Diorama',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['diorama_showcase', 'water_feature', 'night_glow', 'equippable_sockets'],
    sceneTags: ['diorama', 'floating_island', 'tiered', 'waterfall', 'fantasy', 'miniature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_sky', options: ['emerald_sky', 'sakura_mist', 'golden_autumn'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        islandSpan: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasLanternShrine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Sky Sanctuary', values: { colorway: 'emerald_sky', accentColor: '', islandSpan: 4.8, tierCount: 3, hasLanternShrine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Twin-Tier Sky Islet', values: { colorway: 'emerald_sky', accentColor: '', islandSpan: 4.0, tierCount: 2, hasLanternShrine: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Citadel', values: { colorway: 'golden_autumn', accentColor: '', islandSpan: 5.6, tierCount: 3, hasLanternShrine: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Sakura Shrine', values: { colorway: 'sakura_mist', accentColor: '#00E5FF', islandSpan: 5.2, tierCount: 3, hasLanternShrine: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Amber Twin Shrine', values: { colorway: 'golden_autumn', accentColor: '#FF9E2C', islandSpan: 4.4, tierCount: 2, hasLanternShrine: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['floating_sky_bridge_arch', 'miniature_cloud_windmill', 'crystal_levitation_obelisk', 'sky_harbor_airship_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal, mountOnBounds,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeBranchingTree, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_sky', 'sakura_mist', 'golden_autumn'], 'emerald_sky');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const islandSpan = clamp(options.islandSpan, 4.0, 5.6, 4.8);
    const tierCount = clampInt(options.tierCount, 2, 3, 3);
    const hasLanternShrine = options.hasLanternShrine !== undefined ? Boolean(options.hasLanternShrine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, islandSpan, tierCount, hasLanternShrine, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_sky: {
            grass: '#56A846', foliageMain: '#3B8C5A', foliageAccent: '#7CC65C',
            rock: '#78818D', rockDark: '#565E6A', wood: '#7A4F2C', plinthWood: '#4E331F',
            roof: '#2E6378', water: '#4ECBF0', crystal: '#00E5FF', lantern: '#FF9E2C', brass: '#D4A24C'
        },
        sakura_mist: {
            grass: '#64AD62', foliageMain: '#F29BB5', foliageAccent: '#FFD0DF',
            rock: '#7F7B8E', rockDark: '#5A5668', wood: '#6E4538', plinthWood: '#452A2C',
            roof: '#5B4675', water: '#66D4F5', crystal: '#00E5FF', lantern: '#FFB24A', brass: '#D8AE5C'
        },
        golden_autumn: {
            grass: '#8BA844', foliageMain: '#D97236', foliageAccent: '#F0AE42',
            rock: '#837A72', rockDark: '#5E564F', wood: '#6A4225', plinthWood: '#472B19',
            roof: '#8A3B36', water: '#4AB8D8', crystal: '#FF9E2C', lantern: '#FFB84D', brass: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_sky;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const spanRatio = islandSpan / 4.8;
    const L = strictLayout({
        S,
        rPlinth: 1.92 * spanRatio * S,
        plinthH: 0.34 * S,
        spireBaseY: 0.30 * S,
        tier1Y: 1.52 * S,
        rTier1: 2.15 * spanRatio * S,
        tier1RockH: 1.12 * S,
        tier1CapH: 0.24 * S,
        tier2X: -0.42 * spanRatio * S,
        tier2Z: -0.26 * spanRatio * S,
        tier2Y: 2.54 * S,
        rTier2: 1.24 * spanRatio * S,
        tier2RockH: 0.96 * S,
        tier2CapH: 0.20 * S,
        tier3X: 0.56 * spanRatio * S,
        tier3Z: -0.58 * spanRatio * S,
        tier3Y: 3.52 * S,
        rTier3: 0.88 * spanRatio * S,
        tier3RockH: 1.04 * S,
        tier3CapH: 0.18 * S,
        shrineW: 0.96 * S,
        shrineD: 0.88 * S,
        shrineH: 0.82 * S,
        shrineRoofPitch: 0.52 * S,
        roofSag: Math.max(0.06, roleProfile.roofSag || 0.08) * S
    });

    const matPlinthWood = makeMat('mat_diorama_plinth_wood', 'wood_natural', { color: pal.plinthWood, roughness: 0.70, metalness: 0.04 });
    const matBrass = makeMat('mat_diorama_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matRock = makeMat('mat_diorama_rock', 'stone_mineral', { color: pal.rock, roughness: 0.88, metalness: 0.02 });
    const matRockDark = makeMat('mat_diorama_rock_dark', 'stone_mineral', { color: pal.rockDark, roughness: 0.90, metalness: 0.02 });
    const matGrass = makeMat('mat_diorama_grass', 'primary_surface', { color: pal.grass, roughness: 0.84, metalness: 0.02 });
    const matBark = makeMat('mat_diorama_bark', 'wood_natural', { color: pal.wood, roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matTimber = makeMat('mat_diorama_timber', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matFoliageMain = makeMat('mat_diorama_foliage_main', 'primary_surface', { color: pal.foliageMain, roughness: 0.78, metalness: 0.02 });
    const matFoliageAccent = makeMat('mat_diorama_foliage_accent', 'secondary_trim', { color: pal.foliageAccent, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_diorama_roof', 'secondary_trim', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matWater = makeMat('mat_diorama_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.84, depthWrite: false
    });
    registerMaterialEffect(matWater, { scrollUV: [0, -0.45] });
    const matFoam = makeMat('mat_diorama_foam', 'primary_surface', { color: '#EEF8FF', roughness: 0.62, metalness: 0.02 });
    const matCrystal = makeMat('mat_diorama_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.18,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.28,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matLantern = makeMat('mat_diorama_lantern', 'emissive_core', {
        color: pal.lantern, roughness: 0.18, metalness: 0.05,
        emissive: pal.lantern, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: pal.lantern, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.lantern, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_sky;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_diorama_plinth_wood) matByName.mat_diorama_plinth_wood.color.set(p.plinthWood);
        if (matByName.mat_diorama_brass) matByName.mat_diorama_brass.color.set(p.brass);
        if (matByName.mat_diorama_rock) matByName.mat_diorama_rock.color.set(p.rock);
        if (matByName.mat_diorama_rock_dark) matByName.mat_diorama_rock_dark.color.set(p.rockDark);
        if (matByName.mat_diorama_grass) matByName.mat_diorama_grass.color.set(p.grass);
        if (matByName.mat_diorama_bark) matByName.mat_diorama_bark.color.set(p.wood);
        if (matByName.mat_diorama_timber) matByName.mat_diorama_timber.color.set(p.wood);
        if (matByName.mat_diorama_foliage_main) matByName.mat_diorama_foliage_main.color.set(p.foliageMain);
        if (matByName.mat_diorama_foliage_accent) matByName.mat_diorama_foliage_accent.color.set(p.foliageAccent);
        if (matByName.mat_diorama_roof) matByName.mat_diorama_roof.color.set(p.roof);
        if (matByName.mat_diorama_water) matByName.mat_diorama_water.color.set(p.water);
        if (matByName.mat_diorama_crystal) {
            matByName.mat_diorama_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_diorama_crystal, cHex, 0.28);
            setNightEmissive(matByName.mat_diorama_crystal, cHex, 1.50);
        }
        if (matByName.mat_diorama_lantern) {
            matByName.mat_diorama_lantern.color.set(p.lantern);
            setDayEmissive(matByName.mat_diorama_lantern, p.lantern, 0.24);
            setNightEmissive(matByName.mat_diorama_lantern, p.lantern, 1.55);
        }
    });

    // 1. Grounded Miniature Collector Plinth & Levitation Crystal Core
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, 0.08 * S],
        [L.rPlinth * 0.94, 0.16 * S],
        [L.rPlinth * 0.91, L.plinthH - 0.05 * S],
        [L.rPlinth * 0.86, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(16, 12));
    const plinthMesh = markNamedPart(makeMesh('diorama_collector_plinth', plinthGeo, matPlinthWood));
    animGroup.add(plinthMesh);

    const brassRimGeo = makeLatheProfile([
        [0, L.plinthH - 0.06 * S],
        [L.rPlinth * 0.935, L.plinthH - 0.06 * S],
        [L.rPlinth * 0.945, L.plinthH - 0.015 * S],
        [L.rPlinth * 0.895, L.plinthH + 0.015 * S],
        [0, L.plinthH + 0.015 * S]
    ], lodSeg(16, 12));
    const brassRim = makeMesh('diorama_plinth_brass_rim', brassRimGeo, matBrass);
    animGroup.add(brassRim);

    const basinWaterGeo = makeLatheProfile([
        [0, L.plinthH - 0.005 * S],
        [L.rPlinth * 0.78, L.plinthH - 0.005 * S],
        [L.rPlinth * 0.76, L.plinthH + 0.032 * S],
        [0, L.plinthH + 0.032 * S]
    ], lodSeg(14, 10));
    const basinWater = makeMesh('diorama_basin_pool', basinWaterGeo, matWater, false);
    animGroup.add(basinWater);

    const plaqueHousing = makeMesh('diorama_name_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.22 * S, 0.10 * S, 0.02 * S, 2, 2.5)), matBrass);
    mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.018 * S, [0, -0.04 * S, 0], animGroup);
    const plaqueMat = makeCanvasDecal('mat_diorama_plaque_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A1E16';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5B95C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F5DCA0';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SKY SANCTUARY', w * 0.5, h * 0.44, w - 64);
        ctx2d.fillStyle = '#B89A64';
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText('FLOATING ISLE DIORAMA', w * 0.5, h * 0.74, w - 64);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.28, transparent: false });
    mountSurfaceDecal('diorama_plaque_face', plaqueHousing, plaqueMat, [0.80 * S, 0.16 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const beaconCorePivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.spireBaseY + 0.32 * S, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.7 }
    }));

    const crystalCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.34 * S],
        [0.24 * S, -0.18 * S],
        [0.34 * S, 0.04 * S],
        [0.26 * S, 0.30 * S],
        [0, 0.44 * S]
    ], 6)));
    const crystalCoreMesh = markNamedPart(makeMesh('levitation_crystal_core', crystalCoreGeo, matCrystal));
    beaconCorePivot.add(crystalCoreMesh);

    for (let p = 0; p < 4; p++) {
        const ang = (p * Math.PI * 0.5) + Math.PI * 0.25;
        const rInner = 0.28 * S;
        const rOuter = 0.54 * S;
        makeStrutBetween(
            `plinth_cradle_prong_${p + 1}`,
            [Math.cos(ang) * rOuter, L.plinthH - 0.02 * S, Math.sin(ang) * rOuter],
            [Math.cos(ang) * rInner, L.tier1Y - L.tier1RockH * 0.52, Math.sin(ang) * rInner],
            [0.055 * S, 0.038 * S], matBrass, { parent: animGroup, embed: 0.04 * S }
        );
    }

    // 2. Tier 1: Primary Broad Floating Meadow Island
    const tier1RockGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.tier1Y - L.tier1RockH],
        [0.32 * S, L.tier1Y - L.tier1RockH * 0.84],
        [L.rTier1 * 0.42, L.tier1Y - L.tier1RockH * 0.62],
        [L.rTier1 * 0.76, L.tier1Y - L.tier1RockH * 0.32],
        [L.rTier1 * 0.96, L.tier1Y - 0.08 * S],
        [L.rTier1 * 0.92, L.tier1Y + 0.02 * S],
        [0, L.tier1Y + 0.02 * S]
    ], lodSeg(10, 8))));
    const tier1Rock = markNamedPart(makeMesh('tier1_cliff_underside', tier1RockGeo, matRock));
    animGroup.add(tier1Rock);

    const tier1CapGeo = makeLatheProfile([
        [0, L.tier1Y - 0.02 * S],
        [L.rTier1 * 0.96, L.tier1Y - 0.02 * S],
        [L.rTier1 * 1.03, L.tier1Y + L.tier1CapH * 0.45],
        [L.rTier1 * 0.98, L.tier1Y + L.tier1CapH],
        [0, L.tier1Y + L.tier1CapH]
    ], lodSeg(16, 12));
    const tier1Cap = markNamedPart(makeMesh('tier1_meadow_cap', tier1CapGeo, matGrass));
    animGroup.add(tier1Cap);
    const tier1TopY = L.tier1Y + L.tier1CapH;

    const buttressSpecs = [
        [0.88, -0.45, 0.36, 0.52, 0.34, 0.14],
        [-0.92, 0.52, 0.38, 0.48, 0.36, -0.12],
        [-0.65, -0.82, 0.34, 0.56, 0.32, 0.18],
        [0.42, 0.88, 0.30, 0.44, 0.30, -0.15]
    ];
    for (let bi = 0; bi < buttressSpecs.length; bi++) {
        const [fx, fz, rx, ry, rz, tilt] = buttressSpecs[bi];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.95 * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: rx, scaleY: ry, scaleZ: rz, seed: 101 + bi * 17
        })));
        const bMesh = makeMesh(`tier1_cliff_buttress_${bi + 1}`, bGeo, bi % 2 === 0 ? matRockDark : matRock);
        bMesh.position.set(fx * L.rTier1 * 0.72, L.tier1Y - L.tier1RockH * 0.38, fz * L.rTier1 * 0.72);
        bMesh.rotation.set(tilt, bi * 1.3, -tilt * 0.8);
        animGroup.add(bMesh);
    }

    // Tier 1 Pond, Rim, & Lower Waterfall into Plinth Basin
    const pond1X = 0.62 * spanRatio * S;
    const pond1Z = 0.54 * spanRatio * S;
    const rPond1 = 0.68 * spanRatio * S;
    const pond1RimGeo = makeLatheProfile([
        [0, tier1TopY - 0.02 * S],
        [rPond1 + 0.10 * S, tier1TopY - 0.02 * S],
        [rPond1 + 0.08 * S, tier1TopY + 0.08 * S],
        [rPond1 - 0.04 * S, tier1TopY + 0.09 * S],
        [0, tier1TopY + 0.03 * S]
    ], lodSeg(12, 10));
    const pond1Rim = makeMesh('tier1_pond_rim', pond1RimGeo, matRockDark);
    pond1Rim.position.set(pond1X, 0, pond1Z);
    animGroup.add(pond1Rim);

    const pond1WaterGeo = makeLatheProfile([
        [0, tier1TopY + 0.01 * S],
        [rPond1 - 0.02 * S, tier1TopY + 0.01 * S],
        [rPond1 - 0.03 * S, tier1TopY + 0.068 * S],
        [0, tier1TopY + 0.068 * S]
    ], lodSeg(12, 10));
    const pond1Water = markNamedPart(makeMesh('tier1_pond_water', pond1WaterGeo, matWater, false));
    pond1Water.position.set(pond1X, 0, pond1Z);
    animGroup.add(pond1Water);

    const wfOutDirX = 0.62;
    const wfOutDirZ = 0.78;
    const wfLipX = wfOutDirX * (L.rTier1 * 0.96);
    const wfLipZ = wfOutDirZ * (L.rTier1 * 0.96);
    const wfLowerGeo = makeTaperedTube([
        [pond1X + 0.18 * S, tier1TopY + 0.055 * S, pond1Z + 0.18 * S],
        [wfLipX, tier1TopY + 0.03 * S, wfLipZ],
        [wfLipX + wfOutDirX * 0.20 * S, tier1TopY - 0.42 * S, wfLipZ + wfOutDirZ * 0.20 * S],
        [wfLipX + wfOutDirX * 0.18 * S, L.plinthH + 0.02 * S, wfLipZ + wfOutDirZ * 0.18 * S]
    ], [0.22 * S, 0.24 * S, 0.21 * S, 0.26 * S], 14, 8, { profile: 'ribbon', aspect: 0.22, widthHint: [-wfOutDirZ, 0, wfOutDirX] });
    const wfLower = markNamedPart(makeMesh('waterfall_lower_cascade', wfLowerGeo, matWater, false));
    animGroup.add(wfLower);

    const foamGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.45, scaleY: 0.55, scaleZ: 1.25, seed: 303 });
    const wfMist = makeMesh('waterfall_basin_mist', foamGeo, matFoam);
    wfMist.position.set(wfLipX + wfOutDirX * 0.18 * S, L.plinthH + 0.08 * S, wfLipZ + wfOutDirZ * 0.18 * S);
    animGroup.add(wfMist);

    // Stepping Stones on Tier 1 Front-Left Path
    const stepStoneGeo = makeRoundedBox(0.36 * S, 0.08 * S, 0.28 * S, 0.03 * S, 2, 2.4);
    for (const [si, sx, sz, syaw] of [
        [1, -0.78 * spanRatio * S, 1.18 * spanRatio * S, 0.22],
        [2, -0.48 * spanRatio * S, 0.88 * spanRatio * S, -0.14],
        [3, -0.22 * spanRatio * S, 0.58 * spanRatio * S, 0.10]
    ]) {
        const st = makeMesh(`tier1_stepping_stone_${si}`, stepStoneGeo, matRock);
        st.position.set(sx, tier1TopY + 0.025 * S, sz);
        st.rotation.y = syaw;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    // 3. Tier 2: Mid Terraced Plateau, Stone Stairway, Mid Waterfall & Hero Branching Tree
    const tier2RockGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, tier1TopY - 0.12 * S],
        [L.rTier2 * 0.72, tier1TopY - 0.10 * S],
        [L.rTier2 * 0.86, tier1TopY + L.tier2RockH * 0.45],
        [L.rTier2 * 0.96, L.tier2Y - 0.06 * S],
        [L.rTier2 * 0.92, L.tier2Y + 0.02 * S],
        [0, L.tier2Y + 0.02 * S]
    ], lodSeg(10, 8))));
    const tier2Rock = markNamedPart(makeMesh('tier2_cliff_pedestal', tier2RockGeo, matRock));
    tier2Rock.position.set(L.tier2X, 0, L.tier2Z);
    animGroup.add(tier2Rock);

    const tier2CapGeo = makeLatheProfile([
        [0, L.tier2Y - 0.02 * S],
        [L.rTier2 * 0.96, L.tier2Y - 0.02 * S],
        [L.rTier2 * 1.04, L.tier2Y + L.tier2CapH * 0.48],
        [L.rTier2 * 0.97, L.tier2Y + L.tier2CapH],
        [0, L.tier2Y + L.tier2CapH]
    ], lodSeg(14, 10));
    const tier2Cap = markNamedPart(makeMesh('tier2_meadow_cap', tier2CapGeo, matGrass));
    tier2Cap.position.set(L.tier2X, 0, L.tier2Z);
    animGroup.add(tier2Cap);
    const tier2TopY = L.tier2Y + L.tier2CapH;

    // Stepped Stone Stairway from Tier 1 to Tier 2
    const stairCount = 5;
    const stairStartX = L.tier2X + 0.18 * S;
    const stairStartZ = L.tier2Z + L.rTier2 + 0.44 * S;
    const stairEndZ = L.tier2Z + L.rTier2 * 0.78;
    for (let k = 0; k < stairCount; k++) {
        const t = (k + 0.5) / stairCount;
        const stepH = (tier2TopY - tier1TopY) / stairCount;
        const sy = tier1TopY + stepH * (k + 0.5);
        const sz = stairStartZ + (stairEndZ - stairStartZ) * t;
        const stepSlab = makeMesh(`tier1_to_tier2_step_${k + 1}`, makeRoundedBox(0.56 * S, stepH + 0.04 * S, 0.24 * S, 0.025 * S, 2, 2.4), matRockDark);
        stepSlab.position.set(stairStartX, sy, sz);
        animGroup.add(stepSlab);
    }
    for (const sgn of [-1, 1]) {
        const railX = stairStartX + sgn * 0.30 * S;
        const pBot = [railX, tier1TopY + 0.30 * S, stairStartZ + 0.05 * S];
        const pTop = [railX, tier2TopY + 0.30 * S, stairEndZ - 0.04 * S];
        makeStrutBetween(`stair_post_bot_${sgn > 0 ? 'l' : 'r'}`, [railX, tier1TopY - 0.02 * S, stairStartZ + 0.05 * S], [railX, tier1TopY + 0.34 * S, stairStartZ + 0.05 * S], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`stair_post_top_${sgn > 0 ? 'l' : 'r'}`, [railX, tier2TopY - 0.02 * S, stairEndZ - 0.04 * S], [railX, tier2TopY + 0.34 * S, stairEndZ - 0.04 * S], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`stair_handrail_${sgn > 0 ? 'l' : 'r'}`, pBot, pTop, 0.028 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }

    // Tier 2 Spring Pool & Mid Waterfall into Tier 1 Pond
    const spring2X = L.tier2X + L.rTier2 * 0.54;
    const spring2Z = L.tier2Z + L.rTier2 * 0.36;
    const spring2Geo = makeLatheProfile([
        [0, tier2TopY - 0.01 * S],
        [0.36 * S, tier2TopY - 0.01 * S],
        [0.34 * S, tier2TopY + 0.052 * S],
        [0, tier2TopY + 0.052 * S]
    ], lodSeg(10, 8));
    const spring2Mesh = makeMesh('tier2_spring_pool', spring2Geo, matWater, false);
    spring2Mesh.position.set(spring2X, 0, spring2Z);
    animGroup.add(spring2Mesh);

    const wfMidGeo = makeTaperedTube([
        [spring2X, tier2TopY + 0.045 * S, spring2Z],
        [spring2X + 0.32 * S, tier2TopY + 0.01 * S, spring2Z + 0.24 * S],
        [pond1X - 0.08 * S, (tier2TopY + tier1TopY) * 0.5, pond1Z - 0.08 * S],
        [pond1X - 0.04 * S, tier1TopY + 0.04 * S, pond1Z - 0.04 * S]
    ], [0.16 * S, 0.18 * S, 0.15 * S, 0.20 * S], 12, 8, { profile: 'ribbon', aspect: 0.24, widthHint: [-0.7, 0, 0.7] });
    const wfMid = markNamedPart(makeMesh('waterfall_mid_cascade', wfMidGeo, matWater, false));
    animGroup.add(wfMid);

    // Hero Branching Vinyl Tree with Cloud-Puff Canopies on Tier 2 Back-Left
    const heroTreeX = L.tier2X - L.rTier2 * 0.38;
    const heroTreeZ = L.tier2Z - L.rTier2 * 0.24;
    const heroTree = makeBranchingTree('hero_island_tree', matBark, {
        trunkHeight: 1.24 * S, baseRadius: 0.17 * S, rootFlare: 1.65,
        branchCount: 4, subBranches: 1, lean: 0.14, seed: 77
    });
    heroTree.group.position.set(heroTreeX, tier2TopY - 0.04 * S, heroTreeZ);
    markNamedPart(heroTree.group);
    animGroup.add(heroTree.group);

    const canopyPuffs = [
        [0.0, 1.38, 0.0, 0.62, 0.44, 0.58, matFoliageMain],
        [-0.42, 1.18, 0.24, 0.46, 0.34, 0.44, matFoliageAccent],
        [0.44, 1.14, -0.18, 0.48, 0.35, 0.44, matFoliageMain],
        [-0.12, 1.26, -0.38, 0.44, 0.32, 0.42, matFoliageAccent],
        [0.14, 1.58, 0.10, 0.38, 0.28, 0.36, matFoliageAccent]
    ];
    for (let ci = 0; ci < canopyPuffs.length; ci++) {
        const [cx, cy, cz, rx, ry, rz, cMat] = canopyPuffs[ci];
        const puff = makeMesh(`hero_tree_canopy_${ci + 1}`, makeSmoothBlob(1.0 * S, {
            wSeg: 10, hSeg: 8, amp: 0.10, scaleX: rx, scaleY: ry, scaleZ: rz, seed: 210 + ci * 13
        }), cMat);
        puff.position.set(heroTreeX + cx * S, tier2TopY + cy * S, heroTreeZ + cz * S);
        animGroup.add(puff);
    }

    // 4. Tier 3: Upper Sanctuary Peak & Arched Timber Bridge (when tierCount >= 3)
    let shrineBaseX = L.tier2X + L.rTier2 * 0.20;
    let shrineBaseZ = L.tier2Z - L.rTier2 * 0.18;
    let shrineBaseY = tier2TopY;
    let peakTopY = tier2TopY + 1.55 * S;

    if (tierCount >= 3) {
        const tier3RockGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, tier1TopY - 0.10 * S],
            [L.rTier3 * 0.64, tier1TopY + 0.15 * S],
            [L.rTier3 * 0.80, L.tier2Y + 0.10 * S],
            [L.rTier3 * 0.96, L.tier3Y - 0.05 * S],
            [L.rTier3 * 0.91, L.tier3Y + 0.02 * S],
            [0, L.tier3Y + 0.02 * S]
        ], lodSeg(10, 8))));
        const tier3Rock = markNamedPart(makeMesh('tier3_sanctuary_spire', tier3RockGeo, matRockDark));
        tier3Rock.position.set(L.tier3X, 0, L.tier3Z);
        animGroup.add(tier3Rock);

        const tier3CapGeo = makeLatheProfile([
            [0, L.tier3Y - 0.02 * S],
            [L.rTier3 * 0.96, L.tier3Y - 0.02 * S],
            [L.rTier3 * 1.05, L.tier3Y + L.tier3CapH * 0.48],
            [L.rTier3 * 0.98, L.tier3Y + L.tier3CapH],
            [0, L.tier3Y + L.tier3CapH]
        ], lodSeg(12, 10));
        const tier3Cap = markNamedPart(makeMesh('tier3_sanctuary_cap', tier3CapGeo, matGrass));
        tier3Cap.position.set(L.tier3X, 0, L.tier3Z);
        animGroup.add(tier3Cap);

        const tier3TopY = L.tier3Y + L.tier3CapH;
        shrineBaseX = L.tier3X;
        shrineBaseZ = L.tier3Z;
        shrineBaseY = tier3TopY;
        peakTopY = tier3TopY;

        // Arched Timber Footbridge spanning Tier 2 -> Tier 3
        const brStart = [L.tier2X + L.rTier2 * 0.58, tier2TopY + 0.02 * S, L.tier2Z - L.rTier2 * 0.12];
        const brEnd = [L.tier3X - L.rTier3 * 0.62, tier3TopY + 0.02 * S, L.tier3Z + L.rTier3 * 0.22];
        const brMid = [(brStart[0] + brEnd[0]) * 0.5, (brStart[1] + brEnd[1]) * 0.5 + 0.26 * S, (brStart[2] + brEnd[2]) * 0.5];
        const bridgeArchGeo = makeTaperedTube([brStart, brMid, brEnd], [0.18 * S, 0.18 * S, 0.18 * S], 12, 8, {
            profile: 'rect', aspect: 0.24, normalHint: [0, 1, 0]
        });
        const bridgeArch = markNamedPart(makeMesh('tier2_to_tier3_bridge', bridgeArchGeo, matTimber));
        animGroup.add(bridgeArch);

        for (const rOff of [-0.15 * S, 0.15 * S]) {
            const pA = [brStart[0], brStart[1] + 0.24 * S, brStart[2] + rOff];
            const pM = [brMid[0], brMid[1] + 0.24 * S, brMid[2] + rOff];
            const pB = [brEnd[0], brEnd[1] + 0.24 * S, brEnd[2] + rOff];
            makeStrutBetween(`bridge_rail_a_${rOff > 0 ? 'f' : 'b'}`, pA, pM, 0.020 * S, matTimber, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`bridge_rail_b_${rOff > 0 ? 'f' : 'b'}`, pM, pB, 0.020 * S, matTimber, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`bridge_post_m_${rOff > 0 ? 'f' : 'b'}`, [brMid[0], brMid[1], brMid[2] + rOff], pM, 0.022 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 5. Hero Miniature Lantern Shrine Pavilion & Orbiting Crystal Shards (when hasLanternShrine)
    if (hasLanternShrine) {
        const sPlinthH = 0.14 * S;
        const sPlinth = makeMesh('shrine_stone_plinth', makeRoundedBox(L.shrineW + 0.18 * S, sPlinthH, L.shrineD + 0.18 * S, 0.03 * S, 2, 2.4), matRock);
        sPlinth.position.set(shrineBaseX, shrineBaseY + sPlinthH * 0.5 - 0.02 * S, shrineBaseZ);
        animGroup.add(sPlinth);

        const sWallBaseY = shrineBaseY + sPlinthH - 0.03 * S;
        const sAlcove = markNamedPart(makeMesh('shrine_alcove_body', makeRecessedPanel(L.shrineW * 0.84, L.shrineH * 0.86, L.shrineD * 0.80, 0.08 * S, 0.18 * S, 0.02 * S), matTimber));
        sAlcove.position.set(shrineBaseX, sWallBaseY + L.shrineH * 0.43, shrineBaseZ);
        animGroup.add(sAlcove);

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.shrineH + 0.04 * S, 0.08 * S, 0.018 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`shrine_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
                post.position.set(shrineBaseX + sx * L.shrineW * 0.44, sWallBaseY + L.shrineH * 0.5, shrineBaseZ + sz * L.shrineD * 0.42);
                animGroup.add(post);
            }
        }
        postGeo.dispose();

        const sRoofY = sWallBaseY + L.shrineH - 0.04 * S;
        const sRoofW = L.shrineW + 0.44 * S;
        const sRoofD = L.shrineD + 0.42 * S;
        const sRoof = markNamedPart(makeMesh('shrine_flared_roof', makeFlaredRoof(sRoofW, L.shrineRoofPitch, sRoofD, 0.08 * S, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        sRoof.position.set(shrineBaseX, sRoofY, shrineBaseZ);
        animGroup.add(sRoof);

        const gHalfD = L.shrineD * 0.40;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -gHalfD + (k / 6) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.shrineW * 0.40, gz, sRoofW, L.shrineRoofPitch, sRoofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.08 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`shrine_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
            g.position.set(shrineBaseX + sgn * L.shrineW * 0.39, sRoofY, shrineBaseZ);
            animGroup.add(g);
        }
        gableGeo.dispose();

        const ridgeFinial = makeMesh('shrine_ridge_finial', bakeConvexEdgeHighlight(makeRoundedBox(sRoofW + 0.08 * S, 0.09 * S, 0.11 * S, 0.02 * S, 2, 2.5)), matBrass);
        ridgeFinial.position.set(shrineBaseX, sRoofY + L.shrineRoofPitch + 0.04 * S, shrineBaseZ);
        animGroup.add(ridgeFinial);

        const lanternZ = shrineBaseZ + L.shrineD * 0.46;
        const lanternTopY = sRoofY + 0.02 * S;
        const lanternY = sWallBaseY + L.shrineH * 0.62;
        makeStrutBetween('shrine_lantern_chain', [shrineBaseX, lanternTopY, lanternZ], [shrineBaseX, lanternY + 0.10 * S, lanternZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        const lanternGeo = makeLatheProfile([
            [0, -0.10 * S],
            [0.06 * S, -0.08 * S],
            [0.095 * S, 0],
            [0.06 * S, 0.08 * S],
            [0, 0.10 * S]
        ], lodSeg(10, 8));
        const lanternMesh = markNamedPart(makeMesh('shrine_hanging_lantern', lanternGeo, matLantern, false));
        lanternMesh.position.set(shrineBaseX, lanternY, lanternZ);
        animGroup.add(lanternMesh);

        const motifMat = makeCanvasDecal('mat_shrine_motif_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.wood, primaryColor: '#F2C96B', accentColor: pal.roof });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
        mountSurfaceDecal('shrine_lintel_motif', sAlcove, motifMat, [0.32 * S, 0.18 * S], { face: '+z', offsetUV: [0, 0.28 * S], surfaceOffset: 0.006 * S, parent: animGroup });

        peakTopY = sRoofY + L.shrineRoofPitch + 0.12 * S;

        // Two Levitating Satellite Crystal Islets (marked allowFloat = true)
        const satGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.34 * S],
            [0.24 * S, -0.06 * S],
            [0.26 * S, 0.06 * S],
            [0, 0.14 * S]
        ], 6)));
        const satCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.09 * S, 0.12 * S], [0.06 * S, 0.30 * S], [0, 0.38 * S]
        ], 5)));
        for (const [si, sx, sy, sz] of [
            [1, -L.rTier1 * 0.98, L.tier2Y + 0.35 * S, 0.32 * S],
            [2, L.rTier1 * 0.94, L.tier2Y + 0.62 * S, -0.46 * S]
        ]) {
            const satRock = makeMesh(`floating_satellite_rock_${si}`, satGeo, matRockDark);
            satRock.position.set(sx, sy, sz);
            satRock.userData.allowFloat = true;
            const satGem = makeMesh(`floating_satellite_crystal_${si}`, satCrystalGeo, matCrystal);
            satGem.position.set(sx, sy + 0.06 * S, sz);
            satGem.userData.allowFloat = true;
            animGroup.add(satRock, satGem);
        }
        satGeo.dispose();
        satCrystalGeo.dispose();
    } else {
        // Standalone Crystal Obelisk Marker when shrine is disabled
        const obeliskGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.22 * S, 0.08 * S], [0.16 * S, 0.78 * S], [0, 1.04 * S]
        ], 6)));
        const obelisk = markNamedPart(makeMesh('sanctuary_crystal_obelisk', obeliskGeo, matCrystal));
        obelisk.position.set(shrineBaseX, shrineBaseY - 0.03 * S, shrineBaseZ);
        animGroup.add(obelisk);
        peakTopY = shrineBaseY + 1.04 * S;
    }

    // 6. Back-3/4 & Perimeter Detail: Hanging Vines, Bushes, and Ground Boulders
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15, seed: 411 });
    for (const [bi, bx, by, bz, matB] of [
        [1, -1.25 * spanRatio * S, tier1TopY + 0.14 * S, 0.45 * spanRatio * S, matFoliageMain],
        [2, 1.22 * spanRatio * S, tier1TopY + 0.14 * S, -0.35 * spanRatio * S, matFoliageAccent],
        [3, -0.18 * spanRatio * S, tier1TopY + 0.14 * S, -1.36 * spanRatio * S, matFoliageMain],
        [4, L.tier2X + 0.15 * S, tier2TopY + 0.12 * S, L.tier2Z - L.rTier2 * 0.68, matFoliageAccent]
    ]) {
        const bush = makeMesh(`diorama_shrub_${bi}`, bushGeo, matB);
        bush.position.set(bx, by, bz);
        bush.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.22 * S, { wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.0, seed: 523 })));
    for (const [ri, rx, ry, rz] of [
        [1, 1.38 * spanRatio * S, tier1TopY + 0.08 * S, 0.25 * spanRatio * S],
        [2, -1.12 * spanRatio * S, tier1TopY + 0.08 * S, -0.98 * spanRatio * S],
        [3, 0.48 * spanRatio * S, tier1TopY + 0.08 * S, -1.42 * spanRatio * S]
    ]) {
        const b = makeMesh(`diorama_boulder_${ri}`, boulderGeo, matRockDark);
        b.position.set(rx, ry, rz);
        b.rotation.set(0.08, ri * 1.1, -0.06);
        animGroup.add(b);
    }
    boulderGeo.dispose();

    for (const [vi, vx, vz, vLen] of [
        [1, -L.rTier1 * 0.94, 0.18 * S, 0.68 * S],
        [2, 0.18 * S, -L.rTier1 * 0.94, 0.76 * S],
        [3, L.rTier1 * 0.88, -0.42 * S, 0.58 * S]
    ]) {
        const vineGeo = makeTaperedTube([
            [vx, tier1TopY - 0.02 * S, vz],
            [vx * 1.04, tier1TopY - vLen * 0.45, vz * 1.04],
            [vx * 0.98, tier1TopY - vLen, vz * 0.98]
        ], [0.036 * S, 0.028 * S, 0.012 * S], 8, 6);
        const vine = makeMesh(`tier1_hanging_vine_${vi}`, vineGeo, matFoliageMain);
        animGroup.add(vine);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [-0.52 * spanRatio * S, tier1TopY, 1.25 * spanRatio * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [shrineBaseX, peakTopY + 0.05 * S, shrineBaseZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, tier1TopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_diorama_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([tier1Rock, tier1Cap], { name: 'col_island_tier1', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([tier2Rock, tier2Cap], { name: 'col_island_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}