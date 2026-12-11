// Asset: forest_mushroom_cluster | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stylized forest mushroom diorama with organic curved stems, ruffled annulus, radial gills, mossy plinth, and localized night bioluminescence.

export const meta = {
    id: 'forest_mushroom_cluster',
    name: 'Forest Mushroom Cluster',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['mushroom', 'toadstool', 'forest', 'nature', 'fungi', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amanita_red', options: ['amanita_red', 'golden_chanterelle', 'azure_glowcap', 'violet_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        stemHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        clusterCount: { type: 'select', group: 'structure', default: 'trio', options: ['solo', 'trio', 'grove'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amanita Trio', values: { colorway: 'amanita_red', accentColor: '', capSpread: 1.0, stemHeight: 1.0, clusterCount: 'trio', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solo Chanterelle', values: { colorway: 'golden_chanterelle', accentColor: '', capSpread: 0.85, stemHeight: 0.8, clusterCount: 'solo', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Toadstool Grove', values: { colorway: 'amanita_red', accentColor: '', capSpread: 1.2, stemHeight: 1.25, clusterCount: 'grove', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Glowcap', values: { colorway: 'azure_glowcap', accentColor: '#00E5FF', capSpread: 1.05, stemHeight: 1.05, clusterCount: 'trio', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Twilight Cluster', values: { colorway: 'violet_twilight', accentColor: '#FF3B6B', capSpread: 1.25, stemHeight: 0.85, clusterCount: 'grove', nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mossy_forest_boulder', 'hollow_oak_stump', 'glowing_fern_patch', 'woodland_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amanita_red', 'golden_chanterelle', 'azure_glowcap', 'violet_twilight'], 'amanita_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capSpread = clamp(options.capSpread, 0.8, 1.25, 1.0);
    const stemHeight = clamp(options.stemHeight, 0.75, 1.3, 1.0);
    const clusterCount = pick(options.clusterCount, ['solo', 'trio', 'grove'], 'trio');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, capSpread, stemHeight, clusterCount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amanita_red: { cap: '#C93B4B', spots: '#FFF6E5', stem: '#F5E8D3', gills: '#E3CFAF', moss: '#4F9E43', soil: '#5E4634', glow: '#FF9E2C' },
        golden_chanterelle: { cap: '#DF9B35', spots: '#FFF3CC', stem: '#F4DFB0', gills: '#D9A95B', moss: '#56A846', soil: '#634A36', glow: '#FFD15C' },
        azure_glowcap: { cap: '#2E78B8', spots: '#D6F6FF', stem: '#DDEAEF', gills: '#8CC9DC', moss: '#3B8C5A', soil: '#464C54', glow: '#00E5FF' },
        violet_twilight: { cap: '#7E459C', spots: '#F8DCF5', stem: '#EDE2EE', gills: '#C3A3CE', moss: '#428A5B', soil: '#4E4452', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.amanita_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCompanions = clusterCount !== 'solo' ? 1 : 0;
    const hasGrove = clusterCount === 'grove' ? 1 : 0;

    const L = strictLayout({
        S,
        rPlinth: (hasGrove ? 0.68 : (hasCompanions ? 0.62 : 0.52)) * S,
        plinthH: 0.14 * S,
        heroStemH: 0.72 * stemHeight * S,
        rHeroStemBase: 0.115 * S,
        rHeroStemTop: 0.072 * S,
        rHeroCap: 0.36 * capSpread * S,
        heroCapH: 0.25 * S,
        midStemH: 0.39 * stemHeight * S,
        rMidCap: 0.195 * capSpread * S,
        smallStemH: 0.27 * stemHeight * S,
        rSmallCap: 0.135 * capSpread * S,
        babyStemH: 0.19 * stemHeight * S,
        rBabyCap: 0.095 * capSpread * S,
        hasCompanions,
        hasGrove
    });

    const matSoil = makeMat('mat_shroom_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, aoMode: 'warm', microKind: 'stone'
    });
    const matMoss = makeMat('mat_shroom_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoMode: 'warm'
    });
    const matStone = makeMat('mat_shroom_stone', 'stone_mineral', {
        color: '#7A828E', roughness: 0.84, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBark = makeMat('mat_shroom_bark', 'wood_natural', {
        color: '#6E4726', roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matStem = makeMat('mat_shroom_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.48, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.0
    });
    const matGills = makeMat('mat_shroom_gills', 'secondary_trim', {
        color: pal.gills, roughness: 0.56, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.32 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0, nightEmissive: glowHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });
    const matCap = makeMat('mat_shroom_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.34, metalness: 0.04, clearcoat: 0.24, clearcoatRoughness: 0.28, aoMode: 'warm'
    });
    const matSpots = makeMat('mat_shroom_spots', 'cloth_accent', {
        color: pal.spots, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
    });
    const matDew = makeMat('mat_shroom_dew', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_shroom_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: '#2E6F40', tipColor: '#69BC54' });
    const matFern = makeMat('mat_shroom_fern', 'primary_surface', {
        map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.78, metalness: 0.02, aoBottom: 0.48, aoTop: 1.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amanita_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shroom_cap) matByName.mat_shroom_cap.color.set(p.cap);
        if (matByName.mat_shroom_spots) matByName.mat_shroom_spots.color.set(p.spots);
        if (matByName.mat_shroom_stem) matByName.mat_shroom_stem.color.set(p.stem);
        if (matByName.mat_shroom_moss) matByName.mat_shroom_moss.color.set(p.moss);
        if (matByName.mat_shroom_soil) matByName.mat_shroom_soil.color.set(p.soil);
        if (matByName.mat_shroom_gills) {
            matByName.mat_shroom_gills.color.set(p.gills);
            setDayEmissive(matByName.mat_shroom_gills, g, 0.0);
            setNightEmissive(matByName.mat_shroom_gills, g, 0.32);
        }
        if (matByName.mat_shroom_spore_glow) {
            matByName.mat_shroom_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_shroom_spore_glow, g, 0.20);
            setNightEmissive(matByName.mat_shroom_spore_glow, g, 1.55);
        }
    });

    // 1. Grounded Forest Loam Plinth & Moss Mound
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth * 1.0, L.plinthH * 0.35],
        [L.rPlinth * 0.96, L.plinthH * 0.82],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('mushroom_earth_plinth', makeLatheProfile(plinthPts, 24), matSoil));
    animGroup.add(plinthMesh);

    const mossPad = markNamedPart(makeMesh('mushroom_moss_pad', makeSmoothBlob(L.rPlinth * 0.86, {
        wSeg: 16, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.0, scaleY: 0.14, scaleZ: 0.96, seed: 11
    }), matMoss));
    mossPad.position.set(0, L.plinthH - 0.015 * S, 0);
    animGroup.add(mossPad);

    const tuftSpecs = [
        [0.16 * S, 0.14 * S, 0.11 * S, 17],
        [-0.14 * S, 0.12 * S, 0.095 * S, 23],
        [-0.08 * S, -0.18 * S, 0.105 * S, 31]
    ];
    for (let i = 0; i < tuftSpecs.length; i++) {
        const [tx, tz, rTuft, tSeed] = tuftSpecs[i];
        const tuft = makeMesh(`moss_pillow_${i + 1}`, makeSmoothBlob(rTuft, {
            wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.56, scaleZ: 1.1, seed: tSeed
        }), matMoss);
        tuft.position.set(tx, L.plinthH + 0.015 * S, tz);
        animGroup.add(tuft);
    }

    // Helper inside buildAsset to sculpt a complete vinyl-chibi mushroom with curved stem, cap, gills, and spots
    function buildMushroomUnit(prefix, cfg) {
        const unit = makeGroup(`${prefix}_group`);
        const baseY = L.plinthH - 0.025 * S;
        const p0 = [cfg.bx, baseY, cfg.bz];
        const p1 = [cfg.bx + cfg.leanX * 0.25, baseY + cfg.stemH * 0.34, cfg.bz + cfg.leanZ * 0.25];
        const p2 = [cfg.bx + cfg.leanX * 0.72, baseY + cfg.stemH * 0.72, cfg.bz + cfg.leanZ * 0.72];
        const p3 = [cfg.bx + cfg.leanX, baseY + cfg.stemH + 0.025 * S, cfg.bz + cfg.leanZ];

        const stemRadii = [cfg.rStemBase * 1.18, cfg.rStemBase * 0.88, cfg.rStemTop * 1.06, cfg.rStemTop * 0.94];
        const stemMesh = makeMesh(`${prefix}_stem`, makeTaperedTube([p0, p1, p2, p3], stemRadii, 12, 12, { capEnds: true }), matStem);
        if (cfg.isHero) markNamedPart(stemMesh);
        unit.add(stemMesh);

        // Optional ruffled annulus collar on hero mushroom
        if (cfg.hasAnnulus) {
            const collarY = baseY + cfg.stemH * 0.66;
            const collarX = cfg.bx + cfg.leanX * 0.64;
            const collarZ = cfg.bz + cfg.leanZ * 0.64;
            const rInner = cfg.rStemTop * 0.86;
            const rOuter = cfg.rStemTop * 1.68;
            const ringPts = [
                [0, -0.025 * S],
                [rInner, -0.025 * S],
                [rOuter, -0.048 * S],
                [rOuter * 1.04, -0.018 * S],
                [rInner * 1.15, 0.028 * S],
                [0, 0.028 * S]
            ];
            const ringMesh = markNamedPart(makeMesh(`${prefix}_annulus`, makeLatheProfile(ringPts, 20), matStem));
            ringMesh.position.set(collarX, collarY, collarZ);
            ringMesh.rotation.set(cfg.tiltX * 0.6, 0, cfg.tiltZ * 0.6);
            unit.add(ringMesh);
        }

        // Cap assembly anchored at top of stem
        const capAnchor = makeGroup(`${prefix}_cap_anchor`);
        capAnchor.position.set(p3[0], p3[1] - 0.02 * S, p3[2]);
        capAnchor.rotation.set(cfg.tiltX, cfg.yawY || 0, cfg.tiltZ);
        unit.add(capAnchor);

        const rCap = cfg.rCap;
        const capH = cfg.capH;
        const capPts = [
            [0, 0.012 * S],
            [rCap * 0.82, -0.012 * S],
            [rCap * 0.98, 0.008 * S],
            [rCap * 1.02, capH * 0.24],
            [rCap * 0.90, capH * 0.56],
            [rCap * 0.64, capH * 0.84],
            [rCap * 0.30, capH * 0.97],
            [0, capH]
        ];
        const capMesh = makeMesh(`${prefix}_cap`, makeLatheProfile(capPts, cfg.isHero ? 24 : 18), matCap);
        if (cfg.isHero) markNamedPart(capMesh);
        capAnchor.add(capMesh);

        // Stepped underside gills cone (inset >= 0.01 * S from cap rim)
        const gillPts = [
            [0, -0.032 * S],
            [cfg.rStemTop * 0.92, -0.032 * S],
            [rCap * 0.48, -0.018 * S],
            [rCap * 0.86, -0.006 * S],
            [rCap * 0.84, 0.016 * S],
            [0, 0.016 * S]
        ];
        const gillMesh = makeMesh(`${prefix}_gills`, makeLatheProfile(gillPts, cfg.isHero ? 20 : 14), matGills);
        capAnchor.add(gillMesh);

        // Radial gill ribs & bioluminescent inner ring on hero & medium mushrooms
        if (cfg.gillRibCount > 0) {
            const ribLen = rCap * 0.72;
            const ribGeo = makeRoundedBox(0.012 * S, 0.016 * S, ribLen, 0.003 * S, 1, 2.4);
            for (let g = 0; g < cfg.gillRibCount; g++) {
                const ang = (g / cfg.gillRibCount) * Math.PI * 2;
                const rib = makeMesh(`${prefix}_gill_rib_${g + 1}`, ribGeo, matGills);
                const rMid = cfg.rStemTop * 0.7 + ribLen * 0.46;
                rib.position.set(Math.sin(ang) * rMid, -0.016 * S, Math.cos(ang) * rMid);
                rib.rotation.y = ang;
                capAnchor.add(rib);
            }
            ribGeo.dispose();
        }

        if (cfg.hasGlowRing) {
            const rGlow = cfg.rStemTop * 1.45;
            const glowPts = [
                [0, -0.036 * S],
                [rGlow * 0.72, -0.036 * S],
                [rGlow, -0.026 * S],
                [rGlow * 0.88, -0.010 * S],
                [0, -0.010 * S]
            ];
            const glowRing = makeMesh(`${prefix}_glow_ring`, makeLatheProfile(glowPts, 18), matGlow, false);
            capAnchor.add(glowRing);
        }

        // Plump vinyl spots seated directly onto the cap dome
        for (let s = 0; s < cfg.spots.length; s++) {
            const [azDeg, elFrac, rSpot] = cfg.spots[s];
            const az = (azDeg * Math.PI) / 180;
            const rSurf = rCap * Math.cos(elFrac * Math.PI * 0.5) * 0.99;
            const ySurf = capH * Math.sin(elFrac * Math.PI * 0.5) * 0.97 + 0.01 * S;
            const sx = Math.sin(az) * rSurf;
            const sz = Math.cos(az) * rSurf;
            const spotGeo = makeSmoothBlob(rSpot, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.12, scaleY: 0.42, scaleZ: 1.0, seed: 40 + s * 7 });
            const spot = makeMesh(`${prefix}_spot_${s + 1}`, spotGeo, matSpots);
            spot.position.set(sx, ySurf, sz);
            const normalTilt = (1 - elFrac) * 1.15;
            spot.rotation.order = 'YXZ';
            spot.rotation.y = az;
            spot.rotation.x = normalTilt;
            capAnchor.add(spot);
        }

        animGroup.add(unit);
        return { unit, capAnchor, topWorld: [p3[0], p3[1] + capH, p3[2]] };
    }

    // 2. Hero Mushroom (Center-Offset Organic Lean)
    const heroSpots = [
        [0, 0.90, 0.056 * S],
        [28, 0.56, 0.048 * S],
        [92, 0.46, 0.044 * S],
        [152, 0.60, 0.052 * S],
        [214, 0.48, 0.045 * S],
        [278, 0.58, 0.049 * S],
        [332, 0.38, 0.038 * S],
        [60, 0.28, 0.034 * S],
        [188, 0.26, 0.036 * S]
    ];
    const heroRes = buildMushroomUnit('hero_shroom', {
        isHero: true,
        bx: 0.03 * S, bz: -0.02 * S,
        leanX: 0.06 * S, leanZ: 0.03 * S,
        stemH: L.heroStemH,
        rStemBase: L.rHeroStemBase, rStemTop: L.rHeroStemTop,
        rCap: L.rHeroCap, capH: L.heroCapH,
        tiltX: 0.11, tiltZ: -0.14, yawY: 0.15,
        hasAnnulus: true, gillRibCount: 10, hasGlowRing: true,
        spots: heroSpots
    });

    // Glossy morning dewdrops on hero cap shoulder
    const dewSpecs = [
        [-0.16 * capSpread * S, L.heroCapH * 0.78, 0.18 * capSpread * S, 0.022 * S],
        [0.19 * capSpread * S, L.heroCapH * 0.72, -0.14 * capSpread * S, 0.017 * S]
    ];
    for (let d = 0; d < dewSpecs.length; d++) {
        const [dx, dy, dz, rDew] = dewSpecs[d];
        const dew = makeMesh(`hero_dewdrop_${d + 1}`, makeSmoothBlob(rDew, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.78, seed: 90 + d }), matDew, false);
        dew.position.set(dx, dy, dz);
        heroRes.capAnchor.add(dew);
    }

    // 3. Companion Mushrooms (Trio / Grove Structure Knob)
    if (L.hasCompanions) {
        buildMushroomUnit('mid_shroom', {
            isHero: false,
            bx: -0.26 * S, bz: 0.20 * S,
            leanX: -0.06 * S, leanZ: 0.05 * S,
            stemH: L.midStemH,
            rStemBase: 0.065 * S, rStemTop: 0.044 * S,
            rCap: L.rMidCap, capH: 0.145 * S,
            tiltX: 0.18, tiltZ: 0.22, yawY: 0.8,
            hasAnnulus: false, gillRibCount: 6, hasGlowRing: true,
            spots: [[15, 0.86, 0.032 * S], [75, 0.48, 0.028 * S], [165, 0.52, 0.029 * S], [250, 0.44, 0.026 * S], [325, 0.36, 0.024 * S]]
        });

        buildMushroomUnit('small_shroom', {
            isHero: false,
            bx: 0.27 * S, bz: -0.18 * S,
            leanX: 0.05 * S, leanZ: -0.04 * S,
            stemH: L.smallStemH,
            rStemBase: 0.048 * S, rStemTop: 0.034 * S,
            rCap: L.rSmallCap, capH: 0.11 * S,
            tiltX: -0.16, tiltZ: -0.20, yawY: 2.1,
            hasAnnulus: false, gillRibCount: 0, hasGlowRing: false,
            spots: [[30, 0.84, 0.024 * S], [140, 0.46, 0.021 * S], [260, 0.50, 0.022 * S]]
        });
    }

    if (L.hasGrove) {
        buildMushroomUnit('baby_shroom_1', {
            isHero: false,
            bx: -0.24 * S, bz: -0.26 * S,
            leanX: -0.04 * S, leanZ: -0.04 * S,
            stemH: L.babyStemH,
            rStemBase: 0.036 * S, rStemTop: 0.026 * S,
            rCap: L.rBabyCap, capH: 0.085 * S,
            tiltX: -0.18, tiltZ: 0.18, yawY: 1.2,
            hasAnnulus: false, gillRibCount: 0, hasGlowRing: false,
            spots: [[45, 0.80, 0.018 * S], [210, 0.45, 0.016 * S]]
        });

        buildMushroomUnit('baby_shroom_2', {
            isHero: false,
            bx: 0.26 * S, bz: 0.25 * S,
            leanX: 0.05 * S, leanZ: 0.05 * S,
            stemH: L.babyStemH * 1.15,
            rStemBase: 0.038 * S, rStemTop: 0.028 * S,
            rCap: L.rBabyCap * 1.08, capH: 0.09 * S,
            tiltX: 0.20, tiltZ: -0.16, yawY: 0.4,
            hasAnnulus: false, gillRibCount: 0, hasGlowRing: false,
            spots: [[10, 0.82, 0.019 * S], [185, 0.48, 0.016 * S]]
        });

        // Stalked bioluminescent spore buds (grounded via curved stalks)
        const budSpecs = [
            [-0.42 * S, 0.04 * S, 0.16 * S, -0.04 * S, 0.02 * S],
            [0.39 * S, 0.06 * S, 0.14 * S, 0.04 * S, 0.02 * S],
            [0.02 * S, -0.38 * S, 0.15 * S, 0.01 * S, -0.04 * S]
        ];
        for (let b = 0; b < budSpecs.length; b++) {
            const [bx, bz, bh, lx, lz] = budSpecs[b];
            const stalkPts = [
                [bx, L.plinthH - 0.02 * S, bz],
                [bx + lx * 0.5, L.plinthH + bh * 0.55, bz + lz * 0.5],
                [bx + lx, L.plinthH + bh, bz + lz]
            ];
            const stalk = makeMesh(`spore_stalk_${b + 1}`, makeTaperedTube(stalkPts, [0.012 * S, 0.008 * S, 0.006 * S], 8, 6), matStem);
            const orb = makeMesh(`spore_bud_${b + 1}`, makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 120 + b }), matGlow, false);
            orb.position.set(bx + lx, L.plinthH + bh + 0.012 * S, bz + lz);
            animGroup.add(stalk, orb);
        }
    }

    // 4. Hero Asymmetric Forest Details (Fallen Mossy Log, Shelf Fungi, Stepping Stone & Ferns)
    const logPts = [
        [-L.rPlinth * 0.52, L.plinthH + 0.015 * S, -L.rPlinth * 0.16],
        [-L.rPlinth * 0.34, L.plinthH + 0.042 * S, -L.rPlinth * 0.42],
        [-L.rPlinth * 0.04, L.plinthH + 0.028 * S, -L.rPlinth * 0.52]
    ];
    const fallenLog = markNamedPart(makeMesh('forest_fallen_log', makeTaperedTube(logPts, [0.055 * S, 0.048 * S, 0.036 * S], 10, 10, { capEnds: true }), matBark));
    animGroup.add(fallenLog);

    const shelfPts = [[0, -0.01 * S], [0.045 * S, 0.015 * S], [0.058 * S, 0.045 * S], [0.032 * S, 0.068 * S], [-0.032 * S, 0.068 * S], [-0.058 * S, 0.045 * S], [-0.045 * S, 0.015 * S]];
    const shelfGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shelfPts, 0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.01 * S }));
    for (let f = 0; f < 2; f++) {
        const sf = makeMesh(`log_shelf_fungus_${f + 1}`, shelfGeo, matSpots);
        sf.position.set((-0.26 + f * 0.09) * S, L.plinthH + (0.048 - f * 0.01) * S, (-0.28 - f * 0.03) * S);
        sf.rotation.set(0.12, -0.6 + f * 0.4, -0.15);
        animGroup.add(sf);
    }
    shelfGeo.dispose();

    // Flat-topped mossy river stone with circular lichen medallion decal
    const rStepStone = 0.115 * S;
    const stepStonePts = [
        [0, 0],
        [rStepStone * 0.92, 0],
        [rStepStone, 0.022 * S],
        [rStepStone * 0.90, 0.048 * S],
        [0, 0.048 * S]
    ];
    const stepStone = markNamedPart(makeMesh('forest_stepping_stone', makeLatheProfile(stepStonePts, 16), matStone));
    stepStone.position.set(L.rPlinth * 0.34, L.plinthH - 0.014 * S, L.rPlinth * 0.42);
    animGroup.add(stepStone);

    const lichenDecalMat = makeCanvasDecal('mat_stone_lichen_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = '#7DC466';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0.3, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.fillStyle = '#A8DF8E';
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * w * 0.18, w * 0.06, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.78, metalness: 0.02 });
    mountSurfaceDecal('stone_lichen_emblem', stepStone, lichenDecalMat, [rStepStone * 1.35, rStepStone * 1.35], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Secondary river pebbles clamped strictly inside plinth radius
    const pebbleSpecs = [
        [-L.rPlinth * 0.44, L.rPlinth * 0.36, 0.068 * S, 61],
        [L.rPlinth * 0.46, -L.rPlinth * 0.12, 0.058 * S, 73]
    ];
    for (let p = 0; p < pebbleSpecs.length; p++) {
        const [px, pz, rPeb, pSeed] = pebbleSpecs[p];
        const peb = makeMesh(`forest_pebble_${p + 1}`, makeSmoothBlob(rPeb, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.62, scaleZ: 0.95, seed: pSeed
        }), matStone);
        peb.position.set(px, L.plinthH + 0.012 * S, pz);
        peb.rotation.y = (rand() - 0.5) * 1.2;
        animGroup.add(peb);
    }

    // Grounded understory fern clumps
    const fernPositions = [
        [L.rPlinth * 0.40, -L.rPlinth * 0.34, 0.5],
        [-L.rPlinth * 0.48, -L.rPlinth * 0.06, 2.1],
        [-L.rPlinth * 0.05, L.rPlinth * 0.46, -0.8]
    ];
    for (let fi = 0; fi < fernPositions.length; fi++) {
        const [fx, fz, fry] = fernPositions[fi];
        const fern = makeGroundFoliageClump(`forest_fern_${fi + 1}`, matFern, {
            blades: 6, width: 0.16 * S, height: 0.18 * S, tiltDeg: 38, shadow: true
        });
        fern.position.set(fx, L.plinthH - 0.01 * S, fz);
        fern.rotation.y = fry;
        animGroup.add(fern);
    }

    // 5. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [heroRes.topWorld[0], heroRes.topWorld[1] + 0.01 * S, heroRes.topWorld[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, mossPad], { name: 'col_mushroom_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_mushroom_cluster', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}