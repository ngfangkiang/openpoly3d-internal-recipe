// Asset: amusement_park_fountain | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi tiered amusement park plaza fountain with parabolic water jets,
// festive carnival lantern garland, 512px welcome plaque, underwater uplights, and asymmetric signpost.

export const meta = {
    id: 'amusement_park_fountain',
    name: 'Amusement Park Fountain',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['plaza_centerpiece', 'night_lights', 'equippable_sockets'],
    sceneTags: ['fountain', 'amusement_park', 'carnival', 'plaza', 'water', 'candy_fairytale', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_pastel', options: ['carnival_pastel', 'royal_carousel', 'twilight_wonder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 2.8, step: 0.2 },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasFestiveArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pastel Carnival Fountain', values: { colorway: 'carnival_pastel', accentColor: '', basinRadius: 2.4, tierCount: 3, hasFestiveArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Two-Tier Plaza', values: { colorway: 'carnival_pastel', accentColor: '', basinRadius: 2.0, tierCount: 2, hasFestiveArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Carousel', values: { colorway: 'royal_carousel', accentColor: '', basinRadius: 2.8, tierCount: 3, hasFestiveArch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Wonder Glow', values: { colorway: 'twilight_wonder', accentColor: '#00E5FF', basinRadius: 2.5, tierCount: 3, hasFestiveArch: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Two-Tier Festival', values: { colorway: 'royal_carousel', accentColor: '#FF9E2C', basinRadius: 2.6, tierCount: 2, hasFestiveArch: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carousel_pavilion', 'carnival_ticket_booth', 'park_lamp_post', 'ferris_wheel_landmark'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_pastel', 'royal_carousel', 'twilight_wonder'], 'carnival_pastel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 2.0, 2.8, 2.4);
    const tierCount = clampInt(options.tierCount, 2, 3, 3);
    const hasFestiveArch = options.hasFestiveArch !== undefined ? Boolean(options.hasFestiveArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, tierCount, hasFestiveArch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carnival_pastel: {
            stone: '#F5ECE0', plinth: '#C9BEB2', trim: '#FF6B8B', trimAlt: '#4ECDC4',
            brass: '#E2B04A', wood: '#9C6B3F', water: '#45D9E8', waterBed: '#1B8DA8',
            foam: '#F2FCFF', foliage: '#56A846', glow: '#FFAE38'
        },
        royal_carousel: {
            stone: '#EFE8DC', plinth: '#8C857D', trim: '#C93B4B', trimAlt: '#2F6FD6',
            brass: '#D8A43C', wood: '#7D4E28', water: '#3AC8E8', waterBed: '#1D6B94',
            foam: '#F4FBFF', foliage: '#3B8C5A', glow: '#FF9E2C'
        },
        twilight_wonder: {
            stone: '#DDE2F0', plinth: '#586078', trim: '#7A5AF8', trimAlt: '#FF5E9C',
            brass: '#C9D4E6', wood: '#5C445C', water: '#2EE6D6', waterBed: '#1A5278',
            foam: '#E6FCFF', foliage: '#3B8274', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_pastel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const plinthH = 0.28 * S;
    const basinH = 0.68 * S;
    const poolFloorY = plinthH + 0.14 * S;
    const waterY = plinthH + basinH - 0.14 * S;
    const bowl1Y = plinthH + 1.55 * S;
    const bowl2Y = tierCount >= 3 ? bowl1Y + 1.15 * S : bowl1Y;
    const finialBaseY = (tierCount >= 3 ? bowl2Y : bowl1Y) + 0.42 * S;
    const finialTopY = finialBaseY + 1.28 * S;

    const L = strictLayout({
        S,
        tierCount,
        hasFestiveArch,
        rPlinthOuter: rBasin + 0.92 * S,
        rPlinthStep: rBasin + 0.56 * S,
        plinthBaseH: 0.15 * S,
        plinthH,
        rBasin,
        rBasinInner: rBasin - 0.26 * S,
        basinH,
        poolFloorY,
        waterY,
        rCol1: 0.42 * S,
        rBowl1: rBasin * 0.48,
        bowl1Y,
        rCol2: 0.28 * S,
        rBowl2: rBasin * 0.30,
        bowl2Y,
        finialBaseY,
        finialTopY,
        rPostOrbit: rBasin + 0.40 * S,
        postH: 2.85 * S
    });

    const matStone = makeMat('mat_fnt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matPlinth = makeMat('mat_fnt_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02
    });
    const matTrim = makeMat('mat_fnt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.06
    });
    const matTrimAlt = makeMat('mat_fnt_trim_alt', 'cloth_accent', {
        color: pal.trimAlt, roughness: 0.48, metalness: 0.04
    });
    const matBrass = makeMat('mat_fnt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_fnt_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matWaterBed = makeMat('mat_fnt_water_bed', 'primary_surface', {
        color: pal.waterBed, roughness: 0.16, metalness: 0.10
    });
    const matWater = makeMat('mat_fnt_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.84, depthWrite: false, side: THREE.FrontSide
    });
    const matFoam = makeMat('mat_fnt_foam', 'primary_surface', {
        color: pal.foam, roughness: 0.36, metalness: 0.02
    });
    const matFoliage = makeMat('mat_fnt_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.80, metalness: 0.02
    });
    const matGlow = makeMat('mat_fnt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_pastel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fnt_stone) matByName.mat_fnt_stone.color.set(p.stone);
        if (matByName.mat_fnt_plinth) matByName.mat_fnt_plinth.color.set(p.plinth);
        if (matByName.mat_fnt_trim) matByName.mat_fnt_trim.color.set(p.trim);
        if (matByName.mat_fnt_trim_alt) matByName.mat_fnt_trim_alt.color.set(p.trimAlt);
        if (matByName.mat_fnt_brass) matByName.mat_fnt_brass.color.set(p.brass);
        if (matByName.mat_fnt_wood) matByName.mat_fnt_wood.color.set(p.wood);
        if (matByName.mat_fnt_water_bed) matByName.mat_fnt_water_bed.color.set(p.waterBed);
        if (matByName.mat_fnt_water) matByName.mat_fnt_water.color.set(p.water);
        if (matByName.mat_fnt_foliage) matByName.mat_fnt_foliage.color.set(p.foliage);
        if (matByName.mat_fnt_glow) {
            matByName.mat_fnt_glow.color.set(g);
            setDayEmissive(matByName.mat_fnt_glow, g, 0.28);
            setNightEmissive(matByName.mat_fnt_glow, g, 1.55);
        }
    });

    const segOct = lodSeg(24, 16);
    const segBowl = lodSeg(20, 14);
    const segTube = lodSeg(12, 8);

    // 1. Stepped Miniature Plaza Plinth
    const plinthBaseGeo = makeLatheProfile([
        [0, 0], [L.rPlinthOuter, 0], [L.rPlinthOuter, L.plinthBaseH - 0.03 * S],
        [L.rPlinthOuter - 0.04 * S, L.plinthBaseH], [0, L.plinthBaseH]
    ], segOct);
    const plinthBase = markNamedPart(makeMesh('fountain_plinth_base', plinthBaseGeo, matPlinth));
    animGroup.add(plinthBase);

    const plinthStepGeo = makeLatheProfile([
        [0, L.plinthBaseH - 0.02 * S], [L.rPlinthStep, L.plinthBaseH - 0.02 * S],
        [L.rPlinthStep, L.plinthH - 0.03 * S], [L.rPlinthStep - 0.04 * S, L.plinthH], [0, L.plinthH]
    ], segOct);
    const plinthStep = markNamedPart(makeMesh('fountain_plinth_step', plinthStepGeo, matStone));
    animGroup.add(plinthStep);

    // 2. Sculpted Outer Basin & Water Pool
    const basinProfile = [
        [0, L.plinthH - 0.03 * S],
        [L.rBasin + 0.08 * S, L.plinthH - 0.03 * S],
        [L.rBasin + 0.06 * S, L.plinthH + 0.14 * S],
        [L.rBasin - 0.04 * S, L.plinthH + 0.22 * S],
        [L.rBasin - 0.02 * S, L.plinthH + L.basinH - 0.14 * S],
        [L.rBasin + 0.12 * S, L.plinthH + L.basinH - 0.05 * S],
        [L.rBasin + 0.10 * S, L.plinthH + L.basinH],
        [L.rBasinInner + 0.02 * S, L.plinthH + L.basinH],
        [L.rBasinInner, L.plinthH + L.basinH - 0.08 * S],
        [L.rBasinInner, L.poolFloorY],
        [0, L.poolFloorY]
    ];
    const basinWall = markNamedPart(makeMesh('fountain_outer_basin', makeLatheProfile(basinProfile, segOct), matStone));
    animGroup.add(basinWall);

    const waterBedGeo = makeLatheProfile([
        [0, L.poolFloorY - 0.01 * S], [L.rBasinInner + 0.02 * S, L.poolFloorY - 0.01 * S],
        [L.rBasinInner + 0.02 * S, L.poolFloorY + 0.04 * S], [0, L.poolFloorY + 0.04 * S]
    ], segBowl);
    animGroup.add(makeMesh('fountain_pool_mosaic_bed', waterBedGeo, matWaterBed));

    const waterPoolGeo = makeLatheProfile([
        [0, L.waterY - 0.04 * S], [L.rBasinInner + 0.01 * S, L.waterY - 0.04 * S],
        [L.rBasinInner + 0.01 * S, L.waterY], [0, L.waterY]
    ], segBowl);
    const waterPool = markNamedPart(makeMesh('fountain_water_surface', waterPoolGeo, matWater, false));
    animGroup.add(waterPool);

    // 3. Central Fluted Pedestal, Tiered Bowls & Carousel Star Finial
    const col1Profile = [
        [0, L.poolFloorY - 0.03 * S], [L.rCol1 * 1.48, L.poolFloorY - 0.03 * S],
        [L.rCol1 * 1.42, L.poolFloorY + 0.22 * S], [L.rCol1 * 1.10, L.poolFloorY + 0.42 * S],
        [L.rCol1 * 0.88, L.poolFloorY + 0.82 * S], [L.rCol1 * 1.02, L.bowl1Y - 0.26 * S],
        [L.rCol1 * 1.28, L.bowl1Y - 0.08 * S], [0, L.bowl1Y - 0.08 * S]
    ];
    const centralColumn = markNamedPart(makeMesh('fountain_central_pedestal', makeLatheProfile(col1Profile, segBowl), matStone));
    animGroup.add(centralColumn);

    const collarGeo1 = makeLatheProfile([
        [0, L.waterY + 0.08 * S], [L.rCol1 * 1.24, L.waterY + 0.08 * S],
        [L.rCol1 * 1.30, L.waterY + 0.16 * S], [L.rCol1 * 1.20, L.waterY + 0.24 * S], [0, L.waterY + 0.24 * S]
    ], segBowl);
    animGroup.add(makeMesh('fountain_pedestal_brass_ring', collarGeo1, matBrass));

    const makeTierBowl = (name, yBase, rOuter, rInner) => {
        const bProf = [
            [0, yBase - 0.12 * S], [rOuter * 0.38, yBase - 0.12 * S],
            [rOuter * 0.78, yBase + 0.06 * S], [rOuter, yBase + 0.24 * S],
            [rOuter + 0.06 * S, yBase + 0.34 * S], [rOuter, yBase + 0.40 * S],
            [rInner, yBase + 0.40 * S], [rInner - 0.04 * S, yBase + 0.24 * S],
            [0, yBase + 0.18 * S]
        ];
        const bMesh = markNamedPart(makeMesh(name, makeLatheProfile(bProf, segBowl), matStone));
        animGroup.add(bMesh);

        const trimRing = makeMesh(`${name}_trim`, makeLatheProfile([
            [rOuter * 0.94, yBase + 0.26 * S], [rOuter + 0.08 * S, yBase + 0.31 * S],
            [rOuter + 0.07 * S, yBase + 0.38 * S], [rOuter * 0.95, yBase + 0.38 * S]
        ], segBowl), matTrim);
        animGroup.add(trimRing);

        const wDisc = makeMesh(`${name}_water`, makeLatheProfile([
            [0, yBase + 0.26 * S], [rInner + 0.01 * S, yBase + 0.26 * S],
            [rInner + 0.01 * S, yBase + 0.33 * S], [0, yBase + 0.33 * S]
        ], segBowl), matWater, false);
        animGroup.add(wDisc);
        return bMesh;
    };

    makeTierBowl('fountain_tier1_bowl', L.bowl1Y, L.rBowl1, L.rBowl1 - 0.14 * S);

    if (L.tierCount >= 3) {
        const col2Profile = [
            [0, L.bowl1Y + 0.24 * S], [L.rCol2 * 1.35, L.bowl1Y + 0.24 * S],
            [L.rCol2 * 0.96, L.bowl1Y + 0.62 * S], [L.rCol2 * 0.85, L.bowl2Y - 0.28 * S],
            [L.rCol2 * 1.18, L.bowl2Y - 0.06 * S], [0, L.bowl2Y - 0.06 * S]
        ];
        animGroup.add(markNamedPart(makeMesh('fountain_upper_pedestal', makeLatheProfile(col2Profile, segBowl), matStone)));
        makeTierBowl('fountain_tier2_bowl', L.bowl2Y, L.rBowl2, L.rBowl2 - 0.11 * S);
    }

    // Hero Carousel Dome & Star Crest Finial
    const domeGeo = makeLatheProfile([
        [0, L.finialBaseY - 0.18 * S], [0.34 * S, L.finialBaseY - 0.18 * S],
        [0.42 * S, L.finialBaseY + 0.04 * S], [0.38 * S, L.finialBaseY + 0.26 * S],
        [0.24 * S, L.finialBaseY + 0.46 * S], [0.10 * S, L.finialBaseY + 0.60 * S],
        [0, L.finialBaseY + 0.64 * S]
    ], segBowl);
    animGroup.add(markNamedPart(makeMesh('fountain_carousel_dome', domeGeo, matTrimAlt)));

    const spirePostGeo = makeLatheProfile([
        [0, L.finialBaseY + 0.56 * S], [0.12 * S, L.finialBaseY + 0.56 * S],
        [0.07 * S, L.finialBaseY + 0.78 * S], [0.10 * S, L.finialBaseY + 0.84 * S],
        [0, L.finialBaseY + 0.86 * S]
    ], 12);
    animGroup.add(makeMesh('fountain_finial_stem', spirePostGeo, matBrass));

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
        const rStar = i % 2 === 0 ? 0.32 * S : 0.14 * S;
        starPts.push([Math.cos(ang) * rStar, Math.sin(ang) * rStar]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.11 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.015 * S }));
    const starCrest = markNamedPart(makeMesh('fountain_star_crest', starGeo, matBrass));
    starCrest.position.set(0, L.finialBaseY + 1.06 * S, 0);
    animGroup.add(starCrest);

    const starCore = makeMesh('fountain_star_core_gem', new THREE.SphereGeometry(0.11 * S, 10, 8), matGlow, false);
    starCore.position.set(0, L.finialBaseY + 1.06 * S, 0);
    animGroup.add(starCore);

    // 4. Outer Basin Rim Piers, Brass Orbs, Carnival Medallions & Front Plaque
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, L.basinH + 0.16 * S, 0.34 * S, 0.05 * S, 2, 2.45, 0.90));
    const orbGeo = makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.03 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const px = Math.sin(ang) * (L.rBasin + 0.02 * S);
        const pz = Math.cos(ang) * (L.rBasin + 0.02 * S);
        const pier = makeMesh(`fountain_basin_pier_${i + 1}`, pierGeo, matStone);
        pier.position.set(px, L.plinthH + (L.basinH + 0.16 * S) * 0.5 - 0.02 * S, pz);
        pier.rotation.y = ang;
        animGroup.add(pier);

        const orb = makeMesh(`fountain_pier_orb_${i + 1}`, orbGeo, i % 2 === 0 ? matBrass : matTrim);
        orb.position.set(px, L.plinthH + L.basinH + 0.22 * S, pz);
        animGroup.add(orb);
    }
    pierGeo.dispose();
    orbGeo.dispose();

    const medalGeo = makeRoundedBox(0.54 * S, 0.34 * S, 0.10 * S, 0.04 * S, 2, 2.4);
    const medalDirs = [
        ['f', 0, L.rBasin + 0.02 * S, 0, matTrim],
        ['b', 0, -(L.rBasin + 0.02 * S), Math.PI, matTrim],
        ['l', L.rBasin + 0.02 * S, 0, Math.PI * 0.5, matTrimAlt],
        ['r', -(L.rBasin + 0.02 * S), 0, -Math.PI * 0.5, matTrimAlt]
    ];
    for (const [tag, mx, mz, ry, mMat] of medalDirs) {
        const med = makeMesh(`fountain_basin_medallion_${tag}`, medalGeo, mMat);
        med.position.set(mx, L.plinthH + L.basinH * 0.50, mz);
        med.rotation.y = ry;
        animGroup.add(med);
    }
    medalGeo.dispose();

    const plaqueTablet = markNamedPart(makeMesh(
        'fountain_front_plaque_tablet',
        bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.44 * S, 0.14 * S, 0.04 * S, 2, 2.5)),
        matBrass
    ));
    plaqueTablet.position.set(0, L.plinthH + L.basinH * 0.50, L.rBasin + 0.08 * S);
    animGroup.add(plaqueTablet);

    const matPlaqueDecal = makeCanvasDecal('mat_fnt_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242938';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(58, h * 0.5, 22, 0, Math.PI * 2);
        ctx2d.arc(w - 58, h * 0.5, 22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WONDER PLAZA', w * 0.5, h * 0.44, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('GRAND FOUNTAIN', w * 0.5, h * 0.72, w - 180);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('fountain_plaque_decal', plaqueTablet, matPlaqueDecal, [1.02 * S, 0.34 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Brass Spouts, Parabolic Water Jet Arcs, Foam Rings & Underwater Uplights
    const buildParabolicArc = (name, p0, p1, apexY, rStart, rEnd) => {
        const pts = [];
        const steps = 8;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const x = p0[0] + (p1[0] - p0[0]) * t;
            const z = p0[2] + (p1[2] - p0[2]) * t;
            const yLin = p0[1] + (p1[1] - p0[1]) * t;
            const arch = 4 * t * (1 - t) * Math.max(0.08 * S, apexY - Math.max(p0[1], p1[1]));
            pts.push([x, yLin + arch, z]);
        }
        const geo = makeTaperedTube(pts, [rStart, rEnd], segTube, 6, { capEnds: true });
        const mesh = makeMesh(name, geo, matWater, false);
        animGroup.add(mesh);
        return mesh;
    };

    const spoutGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0], [0.05 * S, 0.18 * S], [0.036 * S, 0.24 * S], [0, 0.24 * S]
    ], 10);
    const foamRingGeo = makeTaperedTube(
        Array.from({ length: 12 }, (_, k) => {
            const a = (k / 12) * Math.PI * 2;
            return [Math.cos(a) * 0.20 * S, 0, Math.sin(a) * 0.20 * S];
        }),
        0.042 * S, 12, 6, { closed: true }
    );
    const uplightHousingGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.13 * S, 0.08 * S], [0.09 * S, 0.12 * S], [0, 0.12 * S]
    ], 10);
    const uplightLensGeo = new THREE.SphereGeometry(0.085 * S, 8, 6);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const dx = Math.sin(ang);
        const dz = Math.cos(ang);

        // Lower bowl spout -> Main pool arc
        const sp1 = makeMesh(`fountain_spout_low_${i + 1}`, spoutGeo, matBrass);
        sp1.position.set(dx * (L.rBowl1 - 0.02 * S), L.bowl1Y + 0.30 * S, dz * (L.rBowl1 - 0.02 * S));
        sp1.rotation.set(0, ang, 0);
        sp1.rotateX(Math.PI * 0.5);
        animGroup.add(sp1);

        const landR = L.rBasinInner * 0.72;
        buildParabolicArc(
            `fountain_jet_low_${i + 1}`,
            [dx * (L.rBowl1 + 0.12 * S), L.bowl1Y + 0.30 * S, dz * (L.rBowl1 + 0.12 * S)],
            [dx * landR, L.waterY - 0.04 * S, dz * landR],
            L.bowl1Y + 0.44 * S, 0.044 * S, 0.062 * S
        );

        const foam = makeMesh(`fountain_splash_ring_${i + 1}`, foamRingGeo, matFoam, false);
        foam.position.set(dx * landR, L.waterY + 0.015 * S, dz * landR);
        animGroup.add(foam);

        // Crown / Upper tier arc -> Lower bowl
        const topOriginY = L.tierCount >= 3 ? L.bowl2Y + 0.30 * S : L.finialBaseY + 0.14 * S;
        const topOriginR = L.tierCount >= 3 ? L.rBowl2 + 0.04 * S : 0.30 * S;
        buildParabolicArc(
            `fountain_jet_high_${i + 1}`,
            [dx * topOriginR, topOriginY, dz * topOriginR],
            [dx * (L.rBowl1 * 0.62), L.bowl1Y + 0.28 * S, dz * (L.rBowl1 * 0.62)],
            topOriginY + 0.34 * S, 0.036 * S, 0.048 * S
        );

        // Outer basin inward arching rim jets (cardinal +45° offset)
        const angCard = (i / 4) * Math.PI * 2 + Math.PI * 0.5;
        const cx = Math.sin(angCard);
        const cz = Math.cos(angCard);
        buildParabolicArc(
            `fountain_rim_jet_${i + 1}`,
            [cx * (L.rBasinInner - 0.06 * S), L.waterY - 0.02 * S, cz * (L.rBasinInner - 0.06 * S)],
            [cx * (L.rCol1 * 1.48), L.waterY - 0.02 * S, cz * (L.rCol1 * 1.48)],
            L.waterY + 0.72 * S, 0.032 * S, 0.042 * S
        );

        // Underwater uplight pods
        const ulR = L.rCol1 * 1.85;
        const ulPod = makeMesh(`fountain_uplight_pod_${i + 1}`, uplightHousingGeo, matBrass);
        ulPod.position.set(cx * ulR, L.poolFloorY + 0.02 * S, cz * ulR);
        const ulLens = makeMesh(`fountain_uplight_lens_${i + 1}`, uplightLensGeo, matGlow, false);
        ulLens.position.set(cx * ulR, L.poolFloorY + 0.13 * S, cz * ulR);
        animGroup.add(ulPod, ulLens);
    }
    spoutGeo.dispose();
    foamRingGeo.dispose();
    uplightHousingGeo.dispose();
    uplightLensGeo.dispose();

    // 6. Structure Toggle: Festive Lantern Garland + Asymmetric Carnival Signpost & Park Bench
    if (L.hasFestiveArch) {
        const postBaseGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.28 * S], [0.08 * S, 0.42 * S],
            [0.065 * S, L.postH - 0.12 * S], [0.10 * S, L.postH], [0, L.postH]
        ], 10);
        const lanternHoodGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.11 * S, 0.12 * S], [0.04 * S, 0.20 * S], [0, 0.22 * S]
        ], 10);
        const lanternGlobeGeo = new THREE.SphereGeometry(0.11 * S, 10, 8);
        const bulbGeo = new THREE.SphereGeometry(0.055 * S, 8, 6);

        const postAnchors = [];
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const px = Math.sin(ang) * L.rPostOrbit;
            const pz = Math.cos(ang) * L.rPostOrbit;
            postAnchors.push([px, L.plinthH + L.postH - 0.10 * S, pz]);

            const post = markNamedPart(makeMesh(`fountain_lantern_post_${i + 1}`, postBaseGeo, matBrass));
            post.position.set(px, L.plinthH - 0.03 * S, pz);
            animGroup.add(post);

            const armEnd = [px - Math.sin(ang) * 0.46 * S, L.plinthH + L.postH + 0.04 * S, pz - Math.cos(ang) * 0.46 * S];
            const armPts = [
                [px, L.plinthH + L.postH - 0.08 * S, pz],
                [px - Math.sin(ang) * 0.22 * S, L.plinthH + L.postH + 0.22 * S, pz - Math.cos(ang) * 0.22 * S],
                armEnd
            ];
            animGroup.add(makeMesh(`fountain_lantern_arm_${i + 1}`, makeTaperedTube(armPts, 0.034 * S, 8, 6, { capEnds: true }), matBrass));

            const hood = makeMesh(`fountain_lantern_hood_${i + 1}`, lanternHoodGeo, i % 2 === 0 ? matTrim : matTrimAlt);
            hood.position.set(armEnd[0], armEnd[1] - 0.04 * S, armEnd[2]);
            const globe = makeMesh(`fountain_lantern_globe_${i + 1}`, lanternGlobeGeo, matGlow, false);
            globe.position.set(armEnd[0], armEnd[1] - 0.14 * S, armEnd[2]);
            animGroup.add(hood, globe);
        }

        // Scalloped festoon string lights between the 4 corner lantern posts
        for (let i = 0; i < 4; i++) {
            const a = postAnchors[i];
            const b = postAnchors[(i + 1) % 4];
            const wirePts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const sag = 4 * t * (1 - t) * 0.48 * S;
                wirePts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag, a[2] + (b[2] - a[2]) * t]);
            }
            animGroup.add(makeMesh(`fountain_festoon_wire_${i + 1}`, makeTaperedTube(wirePts, 0.018 * S, 10, 5, { capEnds: true }), matBrass));
            for (const bi of [2, 4, 6]) {
                const bp = wirePts[bi];
                const bulb = makeMesh(`fountain_festoon_bulb_${i + 1}_${bi}`, bulbGeo, matGlow, false);
                bulb.position.set(bp[0], bp[1] - 0.055 * S, bp[2]);
                animGroup.add(bulb);
            }
        }
        postBaseGeo.dispose();
        lanternHoodGeo.dispose();
        lanternGlobeGeo.dispose();
        bulbGeo.dispose();

        // Hero Asymmetric Accent 1: Carnival Directional Signpost on front-right plinth shoulder
        const signAng = -0.36;
        const sx = Math.sin(signAng) * (L.rPlinthOuter - 0.24 * S);
        const sz = Math.cos(signAng) * (L.rPlinthOuter - 0.24 * S);
        const signPole = markNamedPart(makeMesh('fountain_carnival_sign_pole', makeRoundedBox(0.11 * S, 1.85 * S, 0.11 * S, 0.03 * S, 2, 2.5), matWood));
        signPole.position.set(sx, L.plinthBaseH + 0.88 * S, sz);
        animGroup.add(signPole);

        makeStrutBetween('fountain_sign_bracket', [sx, L.plinthBaseH + 1.66 * S, sz], [sx - 0.62 * S, L.plinthBaseH + 1.66 * S, sz], 0.028 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const signBoard = markNamedPart(makeMesh('fountain_carnival_signboard', makeRoundedBox(0.68 * S, 0.34 * S, 0.08 * S, 0.02 * S, 2, 2.5), matTrim));
        signBoard.position.set(sx - 0.34 * S, L.plinthBaseH + 1.38 * S, sz);
        signBoard.rotation.z = -0.05;
        animGroup.add(signBoard);
        for (const dx of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`fountain_sign_chain_${dx > 0 ? 'l' : 'r'}`, [sx - 0.34 * S + dx, L.plinthBaseH + 1.66 * S, sz], [sx - 0.34 * S + dx, L.plinthBaseH + 1.54 * S, sz], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }
        const matSignDecal = makeCanvasDecal('mat_fnt_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.trimAlt;
            ctx2d.lineWidth = 12;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#2B2F3A';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CAROUSEL ->', w * 0.5, h * 0.5, w - 56);
        }, { width: 256, height: 128, roughness: 0.42 });
        mountSurfaceDecal('fountain_sign_decal', signBoard, matSignDecal, [0.58 * S, 0.26 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Hero Asymmetric Accent 2: Chunky Park Bench on back-left plinth shoulder
        const benchAng = Math.PI - 0.42;
        const bx = Math.sin(benchAng) * (L.rPlinthStep - 0.12 * S);
        const bz = Math.cos(benchAng) * (L.rPlinthStep - 0.12 * S);
        const benchSeat = markNamedPart(makeMesh('fountain_park_bench_seat', makeRoundedBox(1.06 * S, 0.10 * S, 0.38 * S, 0.03 * S, 2, 2.4), matWood));
        benchSeat.position.set(bx, L.plinthH + 0.36 * S, bz);
        benchSeat.rotation.y = benchAng;
        animGroup.add(benchSeat);

        const benchLegGeo = makeRoundedBox(0.10 * S, 0.38 * S, 0.34 * S, 0.025 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const ox = Math.cos(benchAng) * sgn * 0.38 * S;
            const oz = -Math.sin(benchAng) * sgn * 0.38 * S;
            const leg = makeMesh(`fountain_bench_leg_${sgn > 0 ? 'l' : 'r'}`, benchLegGeo, matBrass);
            leg.position.set(bx + ox, L.plinthH + 0.17 * S, bz + oz);
            leg.rotation.y = benchAng;
            animGroup.add(leg);
        }
        benchLegGeo.dispose();
    } else {
        // Compact asymmetric topiary planters on the plinth shoulders
        const urnGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.26 * S, 0.22 * S], [0.20 * S, 0.38 * S], [0.26 * S, 0.46 * S], [0, 0.46 * S]
        ], 12);
        const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.05, scaleY: 1.12, scaleZ: 1.05 });
        for (const [ui, ang] of [[1, 0.48], [2, -0.78]]) {
            const ux = Math.sin(ang) * (L.rPlinthStep - 0.14 * S);
            const uz = Math.cos(ang) * (L.rPlinthStep - 0.14 * S);
            const urn = makeMesh(`fountain_planter_urn_${ui}`, urnGeo, matTrim);
            urn.position.set(ux, L.plinthH - 0.02 * S, uz);
            const bush = makeMesh(`fountain_topiary_bush_${ui}`, bushGeo, matFoliage);
            bush.position.set(ux, L.plinthH + 0.62 * S, uz);
            animGroup.add(urn, bush);
        }
        urnGeo.dispose();
        bushGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinthOuter + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(basinWall, { name: 'col_fountain_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(centralColumn, { name: 'col_fountain_spire', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}