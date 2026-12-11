// Asset: fantasy_elven_fountain | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'fantasy_elven_fountain',
    name: 'Fantasy Elven Moonwell Fountain',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_feature', 'night_glow', 'equippable_sockets'],
    sceneTags: ['fountain', 'elven', 'fantasy', 'moonwell', 'magic', 'water', 'nature', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_moonwell', options: ['silver_moonwell', 'golden_autumnglade', 'emerald_sylvan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasElvenArchAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Silver Moonwell',
            values: { colorway: 'silver_moonwell', accentColor: '', basinRadius: 2.1, tierCount: 3, hasElvenArchAndLanterns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sylvan Glade Basin',
            values: { colorway: 'emerald_sylvan', accentColor: '', basinRadius: 1.7, tierCount: 2, hasElvenArchAndLanterns: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Autumnglade Sanctum',
            values: { colorway: 'golden_autumnglade', accentColor: '', basinRadius: 2.5, tierCount: 3, hasElvenArchAndLanterns: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Luminous Starlight Well',
            values: { colorway: 'silver_moonwell', accentColor: '#00E5FF', basinRadius: 2.1, tierCount: 3, hasElvenArchAndLanterns: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Arched Two-Tier Shrine',
            values: { colorway: 'golden_autumnglade', accentColor: '#FF9E2C', basinRadius: 2.3, tierCount: 2, hasElvenArchAndLanterns: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_moonlight_archway', 'elven_silverleaf_tree', 'elven_lantern_post', 'elven_crystal_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeStrutBetween, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_moonwell', 'golden_autumnglade', 'emerald_sylvan'], 'silver_moonwell');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.7, 2.5, 2.1);
    const tierCount = clampInt(options.tierCount, 2, 3, 3);
    const hasElvenArchAndLanterns = options.hasElvenArchAndLanterns !== undefined ? Boolean(options.hasElvenArchAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, tierCount, hasElvenArchAndLanterns, nightMode, scale: S });

    const roleProfile = K.inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silver_moonwell: {
            marble: '#ECE9E1', slate: '#667282', filigree: '#C8D2DE', water: '#58CFE8',
            stream: '#8CE9FA', foliage: '#4B9B62', bark: '#BDB5A8', blossom: '#F6E8FF', glow: '#00E5FF'
        },
        golden_autumnglade: {
            marble: '#F2E9D8', slate: '#6E665C', filigree: '#D8A648', water: '#56C4C8',
            stream: '#8CE2E6', foliage: '#C97B36', bark: '#8E6A48', blossom: '#FFE2A8', glow: '#FF9E2C'
        },
        emerald_sylvan: {
            marble: '#E5ECE4', slate: '#546860', filigree: '#D4B05A', water: '#46C9B0',
            stream: '#84ECD8', foliage: '#3B8C5A', bark: '#7A6E5E', blossom: '#D8F5E0', glow: '#48F5B8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_moonwell;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const L = strictLayout({
        S,
        tierCount,
        hasElvenArchAndLanterns,
        rBasin,
        rPlinth: rBasin + 0.62 * S,
        rStep: rBasin + 0.28 * S,
        plinthH: 0.22 * S,
        stepH: 0.16 * S,
        basinH: 0.78 * S,
        basinBaseY: 0.36 * S,
        waterY: 0.98 * S,
        pedestalBaseY: 0.42 * S,
        tier2Y: 2.02 * S,
        rTier2: rBasin * 0.46,
        tier3Y: 3.04 * S,
        rTier3: rBasin * 0.26,
        finialBaseY: (tierCount >= 3 ? 3.26 : 2.24) * S,
        archApexY: (tierCount >= 3 ? 4.75 : 3.85) * S,
        archSpanX: rBasin + 0.24 * S
    });

    const matMarble = makeMat('mat_elf_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.85, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matSlate = makeMat('mat_elf_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matFiligree = makeMat('mat_elf_filigree', 'metal_hardware', {
        color: pal.filigree, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWater = makeMat('mat_elf_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.84, side: THREE.FrontSide, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matStream = makeMat('mat_elf_water_stream', 'glass_clear', {
        color: pal.stream, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.76, side: THREE.FrontSide, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.35 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06, nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matFoliage = makeMat('mat_elf_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.84, metalness: 0.02
    });
    const matBark = makeMat('mat_elf_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matBlossom = makeMat('mat_elf_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.46, metalness: 0.04
    });
    const matCrystal = makeMat('mat_elf_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerMaterialEffect(matWater, { scrollUV: [0.05, -0.04], pulseHz: 0.45, pulseAmpRange: [0.88, 1.12] });
    registerMaterialEffect(matStream, { scrollUV: [0.0, -0.35] });
    registerMaterialEffect(matCrystal, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    const matMedallion = makeCanvasDecal('mat_elf_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.slate, primaryColor: pal.filigree, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_moonwell;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elf_marble) matByName.mat_elf_marble.color.set(p.marble);
        if (matByName.mat_elf_slate) matByName.mat_elf_slate.color.set(p.slate);
        if (matByName.mat_elf_filigree) matByName.mat_elf_filigree.color.set(p.filigree);
        if (matByName.mat_elf_foliage) matByName.mat_elf_foliage.color.set(p.foliage);
        if (matByName.mat_elf_bark) matByName.mat_elf_bark.color.set(p.bark);
        if (matByName.mat_elf_blossom) matByName.mat_elf_blossom.color.set(p.blossom);
        if (matByName.mat_elf_water) {
            matByName.mat_elf_water.color.set(p.water);
            setDayEmissive(matByName.mat_elf_water, g, 0.08);
            setNightEmissive(matByName.mat_elf_water, g, 0.42);
        }
        if (matByName.mat_elf_water_stream) {
            matByName.mat_elf_water_stream.color.set(p.stream);
            setDayEmissive(matByName.mat_elf_water_stream, g, 0.06);
            setNightEmissive(matByName.mat_elf_water_stream, g, 0.35);
        }
        if (matByName.mat_elf_crystal) {
            matByName.mat_elf_crystal.color.set(g);
            setDayEmissive(matByName.mat_elf_crystal, g, 0.35);
            setNightEmissive(matByName.mat_elf_crystal, g, 1.55);
        }
    });

    const segMain = lodSeg(24, 14);
    const segMid = lodSeg(18, 12);

    const plinthBase = markNamedPart(makeMesh('fountain_plinth_base', makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.65],
        [L.rPlinth - 0.08 * S, L.plinthH],
        [0, L.plinthH]
    ], segMain), matSlate));
    animGroup.add(plinthBase);

    const plinthStep = markNamedPart(makeMesh('fountain_plinth_step', makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rStep, L.plinthH - 0.02 * S],
        [L.rStep, L.plinthH + L.stepH * 0.72],
        [L.rStep - 0.06 * S, L.plinthH + L.stepH],
        [0, L.plinthH + L.stepH]
    ], segMain), matMarble));
    animGroup.add(plinthStep);

    const stair1 = makeMesh('fountain_front_step_low', makeRoundedBox(1.18 * S, 0.16 * S, 0.42 * S, 0.04 * S, 2, 2.45), matMarble);
    stair1.position.set(0, L.plinthH + 0.06 * S, L.rStep + 0.10 * S);
    const stair2 = makeMesh('fountain_front_step_high', makeRoundedBox(0.92 * S, 0.14 * S, 0.30 * S, 0.03 * S, 2, 2.45), matSlate);
    stair2.position.set(0, L.plinthH + L.stepH + 0.04 * S, L.rBasin + 0.06 * S);
    animGroup.add(stair1, stair2);

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.28 * S, 0.18 * S, 0.04 * S, 1, 2.5, 0.86));
    const rBollard = L.rPlinth - 0.20 * S;
    for (let bi = 0; bi < 8; bi++) {
        const ang = (bi + 0.5) * (Math.PI * 2 / 8);
        const bol = makeMesh(`fountain_curb_post_${bi + 1}`, bollardGeo, matMarble);
        bol.position.set(Math.sin(ang) * rBollard, L.plinthH + 0.12 * S, Math.cos(ang) * rBollard);
        bol.rotation.y = ang;
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    const rBasinInner = L.rBasin - 0.22 * S;
    const mainBasin = markNamedPart(makeMesh('fountain_main_basin', makeLatheProfile([
        [0, L.basinBaseY],
        [L.rBasin * 0.88, L.basinBaseY],
        [L.rBasin * 0.94, L.basinBaseY + L.basinH * 0.35],
        [L.rBasin, L.basinBaseY + L.basinH * 0.80],
        [L.rBasin + 0.07 * S, L.basinBaseY + L.basinH * 0.92],
        [L.rBasin + 0.04 * S, L.basinBaseY + L.basinH],
        [rBasinInner + 0.02 * S, L.basinBaseY + L.basinH],
        [rBasinInner, L.basinBaseY + L.basinH * 0.86],
        [rBasinInner * 0.86, L.basinBaseY + 0.14 * S],
        [0, L.basinBaseY + 0.14 * S]
    ], segMain), matMarble));
    animGroup.add(mainBasin);

    const rimTrim = makeMesh('fountain_basin_rim_trim', makeLatheProfile([
        [L.rBasin + 0.02 * S, L.basinBaseY + L.basinH - 0.06 * S],
        [L.rBasin + 0.095 * S, L.basinBaseY + L.basinH - 0.03 * S],
        [L.rBasin + 0.095 * S, L.basinBaseY + L.basinH + 0.02 * S],
        [L.rBasin + 0.02 * S, L.basinBaseY + L.basinH + 0.03 * S],
        [L.rBasin + 0.02 * S, L.basinBaseY + L.basinH - 0.06 * S]
    ], segMain), matFiligree);
    animGroup.add(rimTrim);

    const mainWater = markNamedPart(makeMesh('fountain_water_pool', makeLatheProfile([
        [0, L.waterY - 0.04 * S],
        [rBasinInner + 0.02 * S, L.waterY - 0.04 * S],
        [rBasinInner + 0.02 * S, L.waterY],
        [0, L.waterY]
    ], segMain), matWater, false));
    animGroup.add(mainWater);

    for (const [ri, rr] of [[1, rBasinInner * 0.42], [2, rBasinInner * 0.72]]) {
        const ripGeo = new THREE.TorusGeometry(rr, 0.018 * S, 6, segMain);
        ripGeo.rotateX(Math.PI * 0.5);
        const rip = makeMesh(`fountain_ripple_${ri}`, ripGeo, matStream, false);
        rip.position.set(0, L.waterY + 0.008 * S, 0);
        animGroup.add(rip);
        ripGeo.dispose();
    }

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.basinH + 0.08 * S, 0.34 * S, 0.05 * S, 2, 2.45, 0.88));
    const pierCapGeo = makeRoundedBox(0.50 * S, 0.11 * S, 0.40 * S, 0.03 * S, 1, 2.5);
    const pierHosts = {};
    for (const [tag, px, pz, ry] of [
        ['f', 0, L.rBasin - 0.04 * S, 0],
        ['b', 0, -(L.rBasin - 0.04 * S), Math.PI],
        ['l', L.rBasin - 0.04 * S, 0, Math.PI * 0.5],
        ['r', -(L.rBasin - 0.04 * S), 0, -Math.PI * 0.5]
    ]) {
        const pier = makeMesh(`fountain_pier_${tag}`, pierGeo, matMarble);
        pier.position.set(px, L.basinBaseY + L.basinH * 0.50, pz);
        pier.rotation.y = ry;
        const cap = makeMesh(`fountain_pier_cap_${tag}`, pierCapGeo, matFiligree);
        cap.position.set(px, L.basinBaseY + L.basinH + 0.06 * S, pz);
        cap.rotation.y = ry;
        animGroup.add(pier, cap);
        pierHosts[tag] = pier;
    }
    pierGeo.dispose();
    pierCapGeo.dispose();

    mountSurfaceDecal('fountain_medallion_front', pierHosts.f, matMedallion, [0.30 * S, 0.30 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
    });
    mountSurfaceDecal('fountain_medallion_back', pierHosts.b, matMedallion, [0.30 * S, 0.30 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
    });

    const centralPedestal = markNamedPart(makeMesh('fountain_central_pedestal', makeLatheProfile([
        [0, L.pedestalBaseY],
        [0.54 * S, L.pedestalBaseY],
        [0.48 * S, L.pedestalBaseY + 0.24 * S],
        [0.32 * S, L.pedestalBaseY + 0.52 * S],
        [0.24 * S, L.pedestalBaseY + 1.05 * S],
        [0.30 * S, L.tier2Y - 0.14 * S],
        [0.42 * S, L.tier2Y - 0.04 * S],
        [0, L.tier2Y - 0.04 * S]
    ], segMid), matMarble));
    animGroup.add(centralPedestal);

    const vineGeo = wrapRibbonOnSurface(
        (y, t) => (0.34 - 0.10 * Math.sin(t * Math.PI)) * S + 0.03 * S,
        L.waterY + 0.04 * S,
        L.tier2Y - 0.18 * S,
        { turns: 1.5, samples: 24, thickness: 0.036 * S, width: 0.085 * S, embed: 0.01 * S }
    );
    animGroup.add(makeMesh('fountain_helical_filigree', vineGeo, matFiligree));
    vineGeo.dispose();

    const tier2Bowl = markNamedPart(makeMesh('fountain_tier2_bowl', makeLatheProfile([
        [0, L.tier2Y - 0.16 * S],
        [L.rTier2 * 0.45, L.tier2Y - 0.14 * S],
        [L.rTier2 * 0.88, L.tier2Y - 0.02 * S],
        [L.rTier2, L.tier2Y + 0.14 * S],
        [L.rTier2 + 0.04 * S, L.tier2Y + 0.19 * S],
        [L.rTier2 - 0.09 * S, L.tier2Y + 0.19 * S],
        [L.rTier2 - 0.14 * S, L.tier2Y + 0.04 * S],
        [0, L.tier2Y + 0.04 * S]
    ], segMid), matMarble));
    const tier2Water = makeMesh('fountain_tier2_water', makeLatheProfile([
        [0, L.tier2Y + 0.10 * S],
        [L.rTier2 - 0.08 * S, L.tier2Y + 0.10 * S],
        [L.rTier2 - 0.08 * S, L.tier2Y + 0.14 * S],
        [0, L.tier2Y + 0.14 * S]
    ], segMid), matWater, false);
    const tier2Trim = makeMesh('fountain_tier2_trim', makeLatheProfile([
        [L.rTier2 - 0.02 * S, L.tier2Y + 0.15 * S],
        [L.rTier2 + 0.055 * S, L.tier2Y + 0.17 * S],
        [L.rTier2 + 0.055 * S, L.tier2Y + 0.21 * S],
        [L.rTier2 - 0.02 * S, L.tier2Y + 0.21 * S],
        [L.rTier2 - 0.02 * S, L.tier2Y + 0.15 * S]
    ], segMid), matFiligree);
    animGroup.add(tier2Bowl, tier2Water, tier2Trim);

    for (let si = 0; si < 4; si++) {
        const ang = si * Math.PI * 0.5 + Math.PI * 0.25;
        const dx = Math.sin(ang), dz = Math.cos(ang);
        const spoutPts = [
            [dx * (L.rTier2 - 0.08 * S), L.tier2Y + 0.14 * S, dz * (L.rTier2 - 0.08 * S)],
            [dx * (L.rTier2 + 0.06 * S), L.tier2Y + 0.20 * S, dz * (L.rTier2 + 0.06 * S)],
            [dx * (L.rTier2 + 0.16 * S), L.tier2Y + 0.15 * S, dz * (L.rTier2 + 0.16 * S)]
        ];
        animGroup.add(makeMesh(`fountain_tier2_spout_${si + 1}`, makeTaperedTube(spoutPts, [0.055 * S, 0.042 * S, 0.026 * S], 10, 6), matFiligree));

        const rLand = L.rBasin * 0.64;
        const streamPts = [
            [dx * (L.rTier2 + 0.14 * S), L.tier2Y + 0.14 * S, dz * (L.rTier2 + 0.14 * S)],
            [dx * (L.rTier2 + 0.34 * S), L.tier2Y - 0.08 * S, dz * (L.rTier2 + 0.34 * S)],
            [dx * (rLand * 0.92), (L.tier2Y + L.waterY) * 0.50, dz * (rLand * 0.92)],
            [dx * rLand, L.waterY - 0.02 * S, dz * rLand]
        ];
        animGroup.add(makeMesh(`fountain_tier2_stream_${si + 1}`, makeTaperedTube(streamPts, [0.028 * S, 0.036 * S, 0.046 * S, 0.058 * S], 12, 6), matStream, false));
    }

    if (L.tierCount >= 3) {
        const upperStem = makeMesh('fountain_upper_stem', makeLatheProfile([
            [0, L.tier2Y + 0.02 * S],
            [0.24 * S, L.tier2Y + 0.02 * S],
            [0.16 * S, L.tier2Y + 0.48 * S],
            [0.22 * S, L.tier3Y - 0.06 * S],
            [0, L.tier3Y - 0.06 * S]
        ], segMid), matMarble);
        const tier3Bowl = markNamedPart(makeMesh('fountain_tier3_bowl', makeLatheProfile([
            [0, L.tier3Y - 0.10 * S],
            [L.rTier3 * 0.52, L.tier3Y - 0.08 * S],
            [L.rTier3, L.tier3Y + 0.08 * S],
            [L.rTier3 + 0.03 * S, L.tier3Y + 0.14 * S],
            [L.rTier3 - 0.07 * S, L.tier3Y + 0.14 * S],
            [L.rTier3 - 0.10 * S, L.tier3Y + 0.02 * S],
            [0, L.tier3Y + 0.02 * S]
        ], segMid), matMarble));
        const tier3Water = makeMesh('fountain_tier3_water', makeLatheProfile([
            [0, L.tier3Y + 0.08 * S],
            [L.rTier3 - 0.06 * S, L.tier3Y + 0.08 * S],
            [L.rTier3 - 0.06 * S, L.tier3Y + 0.11 * S],
            [0, L.tier3Y + 0.11 * S]
        ], segMid), matWater, false);
        animGroup.add(upperStem, tier3Bowl, tier3Water);

        for (let ui = 0; ui < 4; ui++) {
            const ang = ui * Math.PI * 0.5;
            const dx = Math.sin(ang), dz = Math.cos(ang);
            const rLand2 = L.rTier2 * 0.68;
            const arcPts = [
                [dx * (L.rTier3 + 0.01 * S), L.tier3Y + 0.12 * S, dz * (L.rTier3 + 0.01 * S)],
                [dx * (L.rTier3 + 0.16 * S), L.tier3Y - 0.04 * S, dz * (L.rTier3 + 0.16 * S)],
                [dx * rLand2, L.tier2Y + 0.10 * S, dz * rLand2]
            ];
            animGroup.add(makeMesh(`fountain_tier3_stream_${ui + 1}`, makeTaperedTube(arcPts, [0.020 * S, 0.028 * S, 0.038 * S], 10, 6), matStream, false));
        }
    }

    const finialCup = makeMesh('fountain_finial_cup', makeLatheProfile([
        [0, L.finialBaseY - 0.14 * S],
        [0.18 * S, L.finialBaseY - 0.12 * S],
        [0.12 * S, L.finialBaseY + 0.08 * S],
        [0.20 * S, L.finialBaseY + 0.24 * S],
        [0.14 * S, L.finialBaseY + 0.24 * S],
        [0, L.finialBaseY + 0.12 * S]
    ], segMid), matFiligree);
    animGroup.add(finialCup);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.finialBaseY + 0.54 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.65 }
    });
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.24 * S, 0)));
    crystalGeo.scale(0.82, 1.48, 0.82);
    const crystalCore = markNamedPart(makeMesh('fountain_moonstone_crystal', crystalGeo, matCrystal, false));
    corePivot.add(crystalCore);
    crystalGeo.dispose();

    for (let pi = 0; pi < 3; pi++) {
        const ang = pi * (Math.PI * 2 / 3);
        const dx = Math.sin(ang), dz = Math.cos(ang);
        const prongPts = [
            [dx * 0.14 * S, L.finialBaseY + 0.16 * S, dz * 0.14 * S],
            [dx * 0.30 * S, L.finialBaseY + 0.44 * S, dz * 0.30 * S],
            [dx * 0.24 * S, L.finialBaseY + 0.72 * S, dz * 0.24 * S]
        ];
        animGroup.add(makeMesh(`fountain_finial_prong_${pi + 1}`, makeTaperedTube(prongPts, [0.036 * S, 0.028 * S, 0.014 * S], 10, 6), matFiligree));
    }

    const sapX = -(L.rBasin + 0.18 * S), sapZ = -(L.rBasin * 0.62);
    const sapRootY = L.plinthH - 0.04 * S;
    const trunkPts = [
        [sapX, sapRootY, sapZ],
        [sapX - 0.08 * S, sapRootY + 0.72 * S, sapZ - 0.06 * S],
        [sapX + 0.14 * S, sapRootY + 1.48 * S, sapZ + 0.12 * S],
        [sapX + 0.44 * S, sapRootY + 2.08 * S, sapZ + 0.36 * S]
    ];
    animGroup.add(markNamedPart(makeMesh('elven_sapling_trunk', makeTaperedTube(trunkPts, [0.16 * S, 0.11 * S, 0.08 * S, 0.045 * S], 14, 7), matBark)));

    const bough1Pts = [
        [sapX + 0.06 * S, sapRootY + 1.24 * S, sapZ + 0.06 * S],
        [sapX - 0.26 * S, sapRootY + 1.66 * S, sapZ + 0.24 * S],
        [sapX - 0.44 * S, sapRootY + 1.92 * S, sapZ + 0.42 * S]
    ];
    const bough2Pts = [
        [sapX + 0.20 * S, sapRootY + 1.64 * S, sapZ + 0.18 * S],
        [sapX + 0.56 * S, sapRootY + 1.94 * S, sapZ - 0.06 * S]
    ];
    animGroup.add(
        makeMesh('elven_sapling_bough_1', makeTaperedTube(bough1Pts, [0.065 * S, 0.044 * S, 0.024 * S], 10, 6), matBark),
        makeMesh('elven_sapling_bough_2', makeTaperedTube(bough2Pts, [0.055 * S, 0.028 * S], 8, 6), matBark)
    );

    const puffSpecs = [
        [1, sapX + 0.44 * S, sapRootY + 2.18 * S, sapZ + 0.38 * S, 0.46 * S, 1.25, 0.72, 1.15],
        [2, sapX - 0.42 * S, sapRootY + 1.98 * S, sapZ + 0.40 * S, 0.36 * S, 1.20, 0.75, 1.10],
        [3, sapX + 0.58 * S, sapRootY + 2.00 * S, sapZ - 0.06 * S, 0.34 * S, 1.15, 0.78, 1.05]
    ];
    for (const [ci, cx, cy, cz, cr, sx, sy, sz] of puffSpecs) {
        const puff = makeMesh(`elven_sapling_canopy_${ci}`, makeSmoothBlob(cr, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: ci * 17 }), matFoliage);
        puff.position.set(cx, cy, cz);
        animGroup.add(puff);
    }

    const rockBaseX = L.rBasin + 0.14 * S, rockBaseZ = L.rBasin * 0.54;
    for (const [ri, rx, rz, rr, sy] of [
        [1, rockBaseX, rockBaseZ, 0.24 * S, 0.74],
        [2, rockBaseX - 0.18 * S, rockBaseZ + 0.22 * S, 0.17 * S, 0.68],
        [3, rockBaseX + 0.14 * S, rockBaseZ - 0.18 * S, 0.15 * S, 0.80]
    ]) {
        const rock = makeMesh(`elven_moss_stone_${ri}`, makeSmoothBlob(rr, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.18, scaleY: sy, scaleZ: 1.08, seed: ri * 31 }), matSlate);
        rock.position.set(rx, L.plinthH + rr * sy * 0.55, rz);
        rock.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(rock);
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0)));
    shardGeo.scale(0.65, 1.85, 0.65);
    for (const [si, sx, sz, tiltX, tiltZ] of [
        [1, rockBaseX - 0.04 * S, rockBaseZ + 0.06 * S, 0.18, -0.14],
        [2, rockBaseX + 0.09 * S, rockBaseZ - 0.04 * S, -0.12, 0.22]
    ]) {
        const shard = makeMesh(`elven_crystal_shard_${si}`, shardGeo, matCrystal, false);
        shard.position.set(sx, L.plinthH + 0.24 * S, sz);
        shard.rotation.set(tiltX, si * 0.9, tiltZ);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    const padGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.16, scaleZ: 1.05 });
    const flowerGeo = makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 });
    for (const [li, lx, lz, hasFlower] of [
        [1, rBasinInner * 0.48, rBasinInner * 0.36, true],
        [2, -rBasinInner * 0.52, rBasinInner * 0.28, false],
        [3, rBasinInner * 0.26, -rBasinInner * 0.54, true]
    ]) {
        const pad = makeMesh(`fountain_lily_pad_${li}`, padGeo, matFoliage);
        pad.position.set(lx, L.waterY + 0.014 * S, lz);
        pad.rotation.y = li * 1.1;
        animGroup.add(pad);
        if (hasFlower) {
            const flw = makeMesh(`fountain_lotus_blossom_${li}`, flowerGeo, matBlossom);
            flw.position.set(lx, L.waterY + 0.055 * S, lz);
            animGroup.add(flw);
        }
    }
    padGeo.dispose();
    flowerGeo.dispose();

    if (L.hasElvenArchAndLanterns) {
        const archZ = -L.rBasin * 0.28;
        const archFootY = L.plinthH + L.stepH - 0.04 * S;
        const archPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.72 * S, 0.46 * S, 0.06 * S, 2, 2.45, 0.88));
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const ax = sgn * L.archSpanX;
            const archPed = makeMesh(`elven_arch_pedestal_${side}`, archPedGeo, matMarble);
            archPed.position.set(ax, archFootY + 0.34 * S, archZ);
            animGroup.add(archPed);

            const ribPts = [
                [ax, archFootY + 0.64 * S, archZ],
                [ax + sgn * 0.12 * S, archFootY + 1.85 * S, archZ - 0.08 * S],
                [sgn * (L.archSpanX * 0.68), L.archApexY - 0.92 * S, archZ - 0.14 * S],
                [sgn * 0.22 * S, L.archApexY - 0.16 * S, archZ - 0.08 * S],
                [0, L.archApexY, archZ - 0.06 * S]
            ];
            animGroup.add(markNamedPart(makeMesh(`elven_arch_rib_${side}`, makeTaperedTube(ribPts, [0.14 * S, 0.12 * S, 0.10 * S, 0.085 * S, 0.075 * S], 16, 8), matMarble)));

            const innerRibPts = [
                [ax - sgn * 0.12 * S, archFootY + 0.68 * S, archZ + 0.04 * S],
                [ax - sgn * 0.04 * S, archFootY + 1.72 * S, archZ - 0.02 * S],
                [sgn * (L.archSpanX * 0.56), L.archApexY - 1.12 * S, archZ - 0.06 * S],
                [0, L.archApexY - 0.28 * S, archZ - 0.04 * S]
            ];
            animGroup.add(makeMesh(`elven_arch_filigree_${side}`, makeTaperedTube(innerRibPts, [0.048 * S, 0.042 * S, 0.036 * S, 0.032 * S], 14, 6), matFiligree));

            makeStrutBetween(
                `elven_arch_brace_${side}`,
                [sgn * (L.archSpanX * 0.88), archFootY + 1.78 * S, archZ - 0.06 * S],
                [sgn * (L.archSpanX * 0.68), L.archApexY - 1.10 * S, archZ - 0.06 * S],
                0.026 * S, matFiligree, { parent: animGroup, embed: 0.02 * S }
            );
        }
        archPedGeo.dispose();

        const keystone = markNamedPart(makeMesh('elven_arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.28 * S, 0.05 * S, 2, 2.5, 0.78)), matFiligree));
        keystone.position.set(0, L.archApexY + 0.04 * S, archZ - 0.06 * S);
        animGroup.add(keystone);

        const crescentPts = [
            [-0.28 * S, L.archApexY + 0.54 * S, archZ - 0.06 * S],
            [-0.18 * S, L.archApexY + 0.30 * S, archZ - 0.06 * S],
            [0, L.archApexY + 0.22 * S, archZ - 0.06 * S],
            [0.18 * S, L.archApexY + 0.30 * S, archZ - 0.06 * S],
            [0.28 * S, L.archApexY + 0.54 * S, archZ - 0.06 * S]
        ];
        animGroup.add(makeMesh('elven_arch_crescent', makeTaperedTube(crescentPts, [0.020 * S, 0.042 * S, 0.055 * S, 0.042 * S, 0.020 * S], 14, 6), matFiligree));

        const lampCapGeo = makeRoundedBox(0.24 * S, 0.09 * S, 0.24 * S, 0.03 * S, 1, 2.5, 0.65);
        const lampCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.10 * S, 0)));
        lampCoreGeo.scale(0.85, 1.35, 0.85);
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.rBasin * 0.76);
            const lz = L.rBasin * 0.78;
            const postBaseY = L.plinthH - 0.02 * S;
            const postPts = [
                [lx, postBaseY, lz],
                [lx + sgn * 0.04 * S, postBaseY + 1.05 * S, lz + 0.02 * S],
                [lx - sgn * 0.06 * S, postBaseY + 1.88 * S, lz - 0.04 * S],
                [lx - sgn * 0.28 * S, postBaseY + 1.98 * S, lz - 0.10 * S],
                [lx - sgn * 0.34 * S, postBaseY + 1.82 * S, lz - 0.12 * S]
            ];
            animGroup.add(markNamedPart(makeMesh(`elven_lantern_post_${side}`, makeTaperedTube(postPts, [0.085 * S, 0.058 * S, 0.045 * S, 0.036 * S, 0.024 * S], 14, 7), matFiligree)));

            const hx = lx - sgn * 0.34 * S, hz = lz - 0.12 * S;
            const chainTopY = postBaseY + 1.82 * S;
            const lampY = postBaseY + 1.54 * S;
            makeStrutBetween(`elven_lantern_chain_${side}`, [hx, chainTopY, hz], [hx, lampY + 0.14 * S, hz], 0.012 * S, matFiligree, { parent: animGroup, embed: 0.015 * S });

            const cap = makeMesh(`elven_lantern_cap_${side}`, lampCapGeo, matFiligree);
            cap.position.set(hx, lampY + 0.14 * S, hz);
            const core = makeMesh(`elven_lantern_core_${side}`, lampCoreGeo, matCrystal, false);
            core.position.set(hx, lampY, hz);
            animGroup.add(cap, core);
        }
        lampCapGeo.dispose();
        lampCoreGeo.dispose();
    }

    const topMountY = L.hasElvenArchAndLanterns ? L.archApexY + 0.56 * S : L.finialBaseY + 0.96 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, topMountY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthBase, plinthStep, mainBasin], { name: 'col_fountain_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([centralPedestal, tier2Bowl], { name: 'col_fountain_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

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