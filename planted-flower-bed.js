// Asset: planted_flower_bed | Pack: nature | OpenPoly3D V1.0 Recipe
// Raised timber-and-stone garden flower bed with layered vinyl blooms, soil mound, botanical plaque, and optional garden lantern.
export const meta = {
    id: 'planted_flower_bed',
    name: 'Planted Flower Bed',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['garden_planter', 'floral_cluster', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['flower_bed', 'garden', 'planter', 'flowers', 'nature', 'park', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_bloom', options: ['spring_bloom', 'summer_meadow', 'autumn_harvest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.1, min: 1.5, max: 2.7, step: 0.3 },
        bloomDensity: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasGardenLanternAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spring Botanical Bed',
            values: { season: 'spring_bloom', accentColor: '', bedLength: 2.1, bloomDensity: 2, hasGardenLanternAndSign: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Herb Planter',
            values: { season: 'spring_bloom', accentColor: '', bedLength: 1.5, bloomDensity: 1, hasGardenLanternAndSign: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Park Flowerbed',
            values: { season: 'summer_meadow', accentColor: '', bedLength: 2.7, bloomDensity: 3, hasGardenLanternAndSign: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern-Lit Garden',
            values: { season: 'autumn_harvest', accentColor: '#FF9E2C', bedLength: 2.1, bloomDensity: 3, hasGardenLanternAndSign: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Border Strip',
            values: { season: 'summer_meadow', accentColor: '#FF4F8B', bedLength: 2.4, bloomDensity: 2, hasGardenLanternAndSign: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['garden_stone_pathway', 'wooden_watering_can', 'park_wooden_bench', 'ornamental_hedge_bush'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_bloom', 'summer_meadow', 'autumn_harvest'], 'spring_bloom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.5, 2.7, 2.1);
    const bloomDensity = clampInt(options.bloomDensity, 1, 3, 2);
    const hasGardenLanternAndSign = options.hasGardenLanternAndSign !== undefined ? Boolean(options.hasGardenLanternAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, bedLength, bloomDensity, hasGardenLanternAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_bloom: {
            timber: '#9C6B3F', timberDark: '#734B29', stone: '#7C8591', soil: '#4E3828',
            foliageDark: '#368046', foliageLight: '#5AB352',
            petalPrimary: '#F25C78', petalSecondary: '#FFCF48', petalCenter: '#FFF1B8',
            glow: '#FF9E2C'
        },
        summer_meadow: {
            timber: '#A87444', timberDark: '#7A502C', stone: '#868C94', soil: '#523B2A',
            foliageDark: '#2E7540', foliageLight: '#56A846',
            petalPrimary: '#4B82E8', petalSecondary: '#FF8A3D', petalCenter: '#FFE46B',
            glow: '#FFB84D'
        },
        autumn_harvest: {
            timber: '#7E5130', timberDark: '#59361D', stone: '#737880', soil: '#443022',
            foliageDark: '#4D6E36', foliageLight: '#8E9938',
            petalPrimary: '#E36B2C', petalSecondary: '#D93B4E', petalCenter: '#FFCC5C',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_bloom;
    const primaryPetalHex = resolveHex(accentColor, pal.petalPrimary);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: bedLength * S,
        bedD: 1.12 * S,
        vergeW: (bedLength + 0.24) * S,
        vergeD: 1.36 * S,
        vergeH: 0.085 * S,
        railThick: 0.095 * S,
        railH: 0.145 * S,
        bedWallH: 0.31 * S,
        postSize: 0.155 * S,
        postH: 0.39 * S,
        soilBaseY: 0.14 * S,
        soilTopY: 0.39 * S,
        innerHalfW: (bedLength * 0.5 - 0.14) * S,
        innerHalfD: (0.56 - 0.14) * S
    });

    const matStone = makeMat('mat_bed_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_bed_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.02, aoBottom: 0.52, aoTop: 0.96
    });
    const matTimber = makeMat('mat_bed_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matTimberDark = makeMat('mat_bed_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.78, metalness: 0.03
    });
    const matFoliageDark = makeMat('mat_bed_foliage_dark', 'primary_surface', {
        color: pal.foliageDark, roughness: 0.64, metalness: 0.02, aoBottom: 0.58
    });
    const matFoliageLight = makeMat('mat_bed_foliage_light', 'primary_surface', {
        color: pal.foliageLight, roughness: 0.58, metalness: 0.02, aoBottom: 0.64
    });
    const matPetalPrimary = makeMat('mat_bed_petal_primary', 'cloth_accent', {
        color: primaryPetalHex, roughness: 0.44, metalness: 0.02
    });
    const matPetalSecondary = makeMat('mat_bed_petal_secondary', 'secondary_trim', {
        color: pal.petalSecondary, roughness: 0.46, metalness: 0.02
    });
    const matPetalCenter = makeMat('mat_bed_petal_center', 'secondary_trim', {
        color: pal.petalCenter, roughness: 0.48, metalness: 0.04
    });
    const matIron = makeMat('mat_bed_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_bed_lantern_glass', 'glass_clear', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bed_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_bloom;
        const pHex = rHex(applied.accentColor, p.petalPrimary);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_timber) matByName.mat_bed_timber.color.set(p.timber);
        if (matByName.mat_bed_timber_dark) matByName.mat_bed_timber_dark.color.set(p.timberDark);
        if (matByName.mat_bed_stone) matByName.mat_bed_stone.color.set(p.stone);
        if (matByName.mat_bed_soil) matByName.mat_bed_soil.color.set(p.soil);
        if (matByName.mat_bed_foliage_dark) matByName.mat_bed_foliage_dark.color.set(p.foliageDark);
        if (matByName.mat_bed_foliage_light) matByName.mat_bed_foliage_light.color.set(p.foliageLight);
        if (matByName.mat_bed_petal_primary) matByName.mat_bed_petal_primary.color.set(pHex);
        if (matByName.mat_bed_petal_secondary) matByName.mat_bed_petal_secondary.color.set(p.petalSecondary);
        if (matByName.mat_bed_petal_center) matByName.mat_bed_petal_center.color.set(p.petalCenter);
        if (matByName.mat_bed_lantern_glow) {
            matByName.mat_bed_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bed_lantern_glow, gHex, 0.24);
            setNightEmissive(matByName.mat_bed_lantern_glow, gHex, 1.65);
        }
    });

    // 1. Stone Verge Plinth
    const vergeMesh = markNamedPart(makeMesh(
        'flower_bed_verge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.vergeW, L.vergeH, L.vergeD, 0.036 * S, 2, 2.45)),
        matStone
    ));
    vergeMesh.position.set(0, L.vergeH * 0.5, 0);
    animGroup.add(vergeMesh);

    // 2. Two-Tier Stepped Timber Border Frame + Corner Posts + Iron Hardware
    const frameBaseY = L.vergeH - 0.012 * S;
    const tierGap = 0.008 * S;
    const railLongLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.postSize * 0.6, L.railH, L.railThick, 0.022 * S, 2, 2.45));
    const railLongUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.postSize * 0.6, L.railH, L.railThick + 0.016 * S, 0.024 * S, 2, 2.45));
    const railSideLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, L.bedD - L.postSize * 0.6, 0.022 * S, 2, 2.45));
    const railSideUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick + 0.016 * S, L.railH, L.bedD - L.postSize * 0.6, 0.024 * S, 2, 2.45));

    const bedFrameMeshes = [vergeMesh];
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const zPos = sz * (L.bedD * 0.5 - L.railThick * 0.5);
        const rLow = makeMesh(`bed_rail_${tag}_low`, railLongLowerGeo, matTimberDark);
        rLow.position.set(0, frameBaseY + L.railH * 0.5, zPos);
        const rTop = makeMesh(`bed_rail_${tag}_top`, railLongUpperGeo, matTimber);
        rTop.position.set(0, frameBaseY + L.railH * 1.5 + tierGap, zPos);
        animGroup.add(rLow, rTop);
        bedFrameMeshes.push(rLow, rTop);
    }
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const xPos = sx * (L.bedW * 0.5 - L.railThick * 0.5);
        const rLow = makeMesh(`bed_rail_${tag}_low`, railSideLowerGeo, matTimberDark);
        rLow.position.set(xPos, frameBaseY + L.railH * 0.5, 0);
        const rTop = makeMesh(`bed_rail_${tag}_top`, railSideUpperGeo, matTimber);
        rTop.position.set(xPos, frameBaseY + L.railH * 1.5 + tierGap, 0);
        animGroup.add(rLow, rTop);
        bedFrameMeshes.push(rLow, rTop);
    }
    railLongLowerGeo.dispose();
    railLongUpperGeo.dispose();
    railSideLowerGeo.dispose();
    railSideUpperGeo.dispose();

    // Decorative center vertical timber battens on front & back rails
    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.bedWallH - 0.02 * S, 0.032 * S, 0.012 * S, 1, 2.5));
    const boltGeo = makeLatheProfile([[0, -0.012 * S], [0.018 * S, -0.012 * S], [0.020 * S, 0.008 * S], [0.012 * S, 0.016 * S], [0, 0.016 * S]], 8);
    const battenXs = bedLength >= 2.3 ? [-L.bedW * 0.24, 0, L.bedW * 0.24] : [-L.bedW * 0.18, L.bedW * 0.18];
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        for (const [bi, bx] of battenXs.entries()) {
            const bat = makeMesh(`bed_batten_${tag}_${bi + 1}`, battenGeo, matTimberDark);
            bat.position.set(bx, frameBaseY + L.bedWallH * 0.5, sz * (L.bedD * 0.5 + 0.010 * S));
            animGroup.add(bat);
            for (const by of [frameBaseY + 0.08 * S, frameBaseY + L.bedWallH - 0.07 * S]) {
                const bolt = makeMesh(`bed_bolt_${tag}_${bi + 1}_${by > frameBaseY + 0.15 * S ? 't' : 'b'}`, boltGeo, matBrass, false);
                bolt.position.set(bx, by, sz * (L.bedD * 0.5 + 0.024 * S));
                bolt.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                animGroup.add(bolt);
            }
        }
    }
    battenGeo.dispose();

    // 4 Corner Posts + Stepped Caps + Forged Iron Corner Straps
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.postH, L.postSize, 0.026 * S, 2, 2.45));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.036 * S, 0.048 * S, L.postSize + 0.036 * S, 0.018 * S, 2, 2.4));
    const strapGeo = makeRoundedBox(L.postSize + 0.020 * S, 0.046 * S, L.postSize + 0.020 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.bedW * 0.5 - L.postSize * 0.42);
            const pz = sz * (L.bedD * 0.5 - L.postSize * 0.42);
            const post = markNamedPart(makeMesh(`bed_post_${cTag}`, postGeo, matTimber));
            post.position.set(px, frameBaseY + L.postH * 0.5, pz);
            const cap = makeMesh(`bed_post_cap_${cTag}`, postCapGeo, matTimberDark);
            cap.position.set(px, frameBaseY + L.postH + 0.018 * S, pz);
            const strap = makeMesh(`bed_corner_strap_${cTag}`, strapGeo, matIron);
            strap.position.set(px, frameBaseY + L.railH + tierGap * 0.5, pz);
            animGroup.add(post, cap, strap);
            bedFrameMeshes.push(post);
        }
    }
    postGeo.dispose();
    postCapGeo.dispose();
    strapGeo.dispose();
    boltGeo.dispose();

    // 3. Sculpted Rich Soil Mound + Furrow Ridges + River Pebbles
    const soilMound = markNamedPart(makeMesh(
        'bed_soil_mound',
        makeSmoothBlob(0.5 * S, {
            wSeg: 18, hSeg: 12, amp: 0.06, freq: 2.2,
            scaleX: (L.bedW - L.railThick * 1.55) / (1.0 * S),
            scaleY: 0.44,
            scaleZ: (L.bedD - L.railThick * 1.55) / (1.0 * S),
            seed: 17
        }),
        matSoil
    ));
    soilMound.position.set(0, frameBaseY + 0.16 * S, 0);
    animGroup.add(soilMound);

    const ridgeGeo = makeSmoothBlob(0.18 * S, {
        wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.6,
        scaleX: (L.innerHalfW * 1.65) / (0.36 * S), scaleY: 0.48, scaleZ: 1.05, seed: 31
    });
    for (const [ri, rz] of [-0.20 * S, 0.19 * S].entries()) {
        const ridge = makeMesh(`soil_furrow_${ri + 1}`, ridgeGeo, matSoil);
        ridge.position.set(0, frameBaseY + 0.25 * S, rz);
        animGroup.add(ridge);
    }
    ridgeGeo.dispose();

    // River pebbles nestled along soil perimeter
    const rPebble = 0.055 * S;
    const pebbleGeo = makeSmoothBlob(rPebble, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.05, seed: 43 });
    const pebbleSpots = [
        [-L.innerHalfW * 0.78, L.innerHalfD * 0.72],
        [-L.innerHalfW * 0.18, L.innerHalfD * 0.80],
        [L.innerHalfW * 0.42, L.innerHalfD * 0.76],
        [L.innerHalfW * 0.74, -L.innerHalfD * 0.72],
        [L.innerHalfW * 0.05, -L.innerHalfD * 0.78],
        [-L.innerHalfW * 0.62, -L.innerHalfD * 0.70]
    ];
    for (const [pi, [px, pz]] of pebbleSpots.entries()) {
        const peb = makeMesh(`soil_pebble_${pi + 1}`, pebbleGeo, matStone);
        peb.position.set(px, L.soilTopY - 0.045 * S, pz);
        peb.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI * 2, (rand() - 0.5) * 0.22);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 4. Layered Cloud-Puff Foliage Cushions & Broad Basal Leaves
    const cushionCount = 3 + bloomDensity * 2;
    const cushionGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.15, freq: 2.5, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.18, seed: 59 });
    for (let ci = 0; ci < cushionCount; ci++) {
        const frac = cushionCount > 1 ? ci / (cushionCount - 1) : 0.5;
        const cx = (-L.innerHalfW * 0.78) + frac * (L.innerHalfW * 1.56);
        const cz = (ci % 2 === 0 ? -1 : 1) * (0.14 + (rand() - 0.5) * 0.10) * S;
        const cush = makeMesh(`foliage_cushion_${ci + 1}`, cushionGeo, ci % 2 === 0 ? matFoliageDark : matFoliageLight);
        const sc = 0.86 + rand() * 0.32;
        cush.scale.set(sc, sc * 0.92, sc);
        cush.position.set(cx, L.soilTopY + 0.025 * S, cz);
        cush.rotation.y = rand() * Math.PI * 2;
        animGroup.add(cush);
    }
    cushionGeo.dispose();

    // Broad sculpted rosette leaves
    const leafPatchGeo = makeCurvedPatch(0.11 * S, 0.22 * S, 0.018 * S, 0.24, 0.36, { segX: 4, segY: 5, oval: 0.88 });
    const petalGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.88, scaleY: 0.42, scaleZ: 1.48, seed: 71 });
    const diskGeo = makeLatheProfile([
        [0, -0.016 * S], [0.046 * S, -0.012 * S], [0.056 * S, 0.008 * S], [0.038 * S, 0.026 * S], [0, 0.032 * S]
    ], 12);
    const tulipCupGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0.012 * S], [0.072 * S, 0.068 * S], [0.068 * S, 0.135 * S],
        [0.052 * S, 0.155 * S], [0.036 * S, 0.120 * S], [0.022 * S, 0.058 * S], [0, 0.046 * S]
    ], 12);
    const budGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0.020 * S], [0.040 * S, 0.064 * S], [0.022 * S, 0.105 * S], [0, 0.118 * S]
    ], 10);

    // 5. Multi-Species Vinyl Flowers (Driven by bloomDensity: 1 -> 5, 2 -> 9, 3 -> 13)
    const flowerCount = 1 + bloomDensity * 4;
    const soilEmbedY = L.soilTopY - 0.055 * S;
    const foliageColliders = [];

    for (let fi = 0; fi < flowerCount; fi++) {
        const frac = flowerCount > 1 ? fi / (flowerCount - 1) : 0.5;
        let fx = (-L.innerHalfW * 0.82) + frac * (L.innerHalfW * 1.64);
        const rowSign = fi % 3 === 0 ? -1 : (fi % 3 === 1 ? 1 : 0);
        let fz = rowSign * (0.21 + (rand() - 0.5) * 0.06) * S + (rand() - 0.5) * 0.05 * S;

        // Keep clear of lantern stake (left-rear) and plaque (right-front) when active
        if (hasGardenLanternAndSign && fx > L.innerHalfW * 0.58 && fz < -L.innerHalfD * 0.30) {
            fx -= 0.22 * S;
        }
        if (hasGardenLanternAndSign && fx < -L.innerHalfW * 0.55 && fz > L.innerHalfD * 0.25) {
            fz -= 0.18 * S;
        }

        const kind = fi % 3; // 0: Daisy sunburst, 1: Tulip cup, 2: Twin bud sprig
        const stemH = (kind === 1 ? 0.34 : (kind === 0 ? 0.29 : 0.24)) * S * (0.88 + rand() * 0.24);
        const leanX = (rand() - 0.5) * 0.075 * S;
        const leanZ = (rand() - 0.5) * 0.075 * S;

        const stemPts = [
            [fx, soilEmbedY, fz],
            [fx + leanX * 0.45, soilEmbedY + stemH * 0.55, fz + leanZ * 0.45],
            [fx + leanX, soilEmbedY + stemH, fz + leanZ]
        ];
        const stemMesh = makeMesh(
            `flower_stem_${fi + 1}`,
            makeTaperedTube(stemPts, [0.020 * S, 0.015 * S, 0.012 * S], 7, 7),
            matFoliageDark
        );
        animGroup.add(stemMesh);

        // Twin basal rosette leaves at stem base
        for (let li = 0; li < 2; li++) {
            const ang = (fi * 1.15) + li * Math.PI + (rand() - 0.5) * 0.4;
            const leaf = makeMesh(`flower_leaf_${fi + 1}_${li + 1}`, leafPatchGeo, li === 0 ? matFoliageLight : matFoliageDark);
            leaf.position.set(fx + Math.sin(ang) * 0.045 * S, L.soilTopY + 0.045 * S, fz + Math.cos(ang) * 0.045 * S);
            leaf.rotation.set(0.95, ang, 0);
            animGroup.add(leaf);
        }

        const headX = fx + leanX;
        const headY = soilEmbedY + stemH;
        const headZ = fz + leanZ;

        if (kind === 0) {
            const daisyGroup = new THREE.Group();
            daisyGroup.name = `flower_daisy_${fi + 1}`;
            daisyGroup.position.set(headX, headY, headZ);
            daisyGroup.rotation.set((rand() - 0.5) * 0.38, rand() * Math.PI * 2, (rand() - 0.5) * 0.38);

            const centerDisk = makeMesh(`daisy_center_${fi + 1}`, diskGeo, matPetalCenter);
            daisyGroup.add(centerDisk);
            const pMat = fi % 2 === 0 ? matPetalPrimary : matPetalSecondary;
            for (let pi = 0; pi < 6; pi++) {
                const pa = (pi / 6) * Math.PI * 2;
                const pet = makeMesh(`daisy_petal_${fi + 1}_${pi + 1}`, petalGeo, pMat);
                pet.position.set(Math.sin(pa) * 0.072 * S, 0.004 * S, Math.cos(pa) * 0.072 * S);
                pet.rotation.set(-0.18, pa, 0);
                daisyGroup.add(pet);
            }
            animGroup.add(daisyGroup);
            foliageColliders.push(daisyGroup);
        } else if (kind === 1) {
            const cup = markNamedPart(makeMesh(`flower_tulip_${fi + 1}`, tulipCupGeo, fi % 2 === 1 ? matPetalPrimary : matPetalSecondary));
            cup.position.set(headX, headY - 0.012 * S, headZ);
            cup.rotation.set((rand() - 0.5) * 0.24, rand() * Math.PI * 2, (rand() - 0.5) * 0.24);
            animGroup.add(cup);
            foliageColliders.push(cup);
        } else {
            const bud = makeMesh(`flower_bud_${fi + 1}`, budGeo, fi % 4 === 2 ? matPetalSecondary : matPetalPrimary);
            bud.position.set(headX, headY - 0.010 * S, headZ);
            bud.rotation.set((rand() - 0.5) * 0.32, rand() * Math.PI * 2, (rand() - 0.5) * 0.32);
            animGroup.add(bud);
            foliageColliders.push(bud);
        }
    }
    leafPatchGeo.dispose();
    petalGeo.dispose();
    diskGeo.dispose();
    tulipCupGeo.dispose();
    budGeo.dispose();

    // 6. Hero Asymmetric Accents: Copper Garden Lantern + Botanical Plaque + Hand Trowel
    if (hasGardenLanternAndSign) {
        // Left-rear copper shepherd-hook lantern (clamped strictly inside bed footprint)
        const lanX = L.innerHalfW * 0.78;
        const lanZ = -L.innerHalfD * 0.52;
        const hookPts = [
            [lanX, soilEmbedY, lanZ],
            [lanX, L.soilTopY + 0.38 * S, lanZ],
            [lanX, L.soilTopY + 0.64 * S, lanZ + 0.02 * S],
            [lanX - 0.06 * S, L.soilTopY + 0.72 * S, lanZ + 0.09 * S],
            [lanX - 0.14 * S, L.soilTopY + 0.67 * S, lanZ + 0.14 * S]
        ];
        const lanternPost = markNamedPart(makeMesh(
            'garden_lantern_post',
            makeTaperedTube(hookPts, [0.022 * S, 0.018 * S, 0.016 * S, 0.015 * S, 0.014 * S], 14, 8),
            matIron
        ));
        animGroup.add(lanternPost);

        const hangX = lanX - 0.14 * S;
        const hangY = L.soilTopY + 0.67 * S;
        const hangZ = lanZ + 0.14 * S;
        makeStrutBetween('lantern_hanger_link', [hangX, hangY, hangZ], [hangX, hangY - 0.08 * S, hangZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

        const lanCenterY = hangY - 0.19 * S;
        const lanCapGeo = makeLatheProfile([
            [0, 0.065 * S], [0.048 * S, 0.060 * S], [0.095 * S, 0.012 * S], [0.105 * S, 0], [0, 0]
        ], 10);
        const lanCap = markNamedPart(makeMesh('garden_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(hangX, lanCenterY + 0.055 * S, hangZ);
        animGroup.add(lanCap);

        const lanBaseGeo = makeLatheProfile([
            [0, -0.028 * S], [0.062 * S, -0.028 * S], [0.078 * S, 0.012 * S], [0, 0.012 * S]
        ], 10);
        const lanBase = makeMesh('garden_lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(hangX, lanCenterY - 0.065 * S, hangZ);
        animGroup.add(lanBase);

        const lanGlassGeo = makeLatheProfile([
            [0, -0.060 * S], [0.062 * S, -0.058 * S], [0.070 * S, 0], [0.062 * S, 0.058 * S], [0, 0.060 * S]
        ], 10);
        const lanGlass = makeMesh('garden_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(hangX, lanCenterY, hangZ);
        animGroup.add(lanGlass);

        const lanCore = markNamedPart(makeMesh('garden_lantern_core', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.25 }), matGlow, false));
        lanCore.position.set(hangX, lanCenterY, hangZ);
        animGroup.add(lanCore);

        // Right-front wooden botanical nameplate staked into soil
        const signX = -L.innerHalfW * 0.72;
        const signZ = L.innerHalfD * 0.48;
        const signStake = makeMesh('garden_sign_stake', makeRoundedBox(0.048 * S, 0.34 * S, 0.038 * S, 0.010 * S, 1, 2.5), matTimberDark);
        signStake.position.set(signX, L.soilTopY + 0.07 * S, signZ);
        signStake.rotation.y = 0.24;
        animGroup.add(signStake);

        const signBoard = markNamedPart(makeMesh('garden_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.17 * S, 0.038 * S, 0.014 * S, 2, 2.45)), matTimber));
        signBoard.position.set(signX, L.soilTopY + 0.23 * S, signZ + 0.015 * S);
        signBoard.rotation.set(-0.22, 0.24, 0);
        animGroup.add(signBoard);

        const plaqueMat = makeCanvasDecal('mat_bed_botanical_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#3B8C5A';
            ctx2d.beginPath();
            ctx2d.arc(82, h * 0.5, 34, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#F25C78';
            ctx2d.beginPath();
            ctx2d.arc(82, h * 0.5, 16, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#4E3828';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('FLORA BED', 138, h * 0.5, w - 172);
        }, { width: 512, height: 256, roughness: 0.44, metalness: 0.04, transparent: false });
        mountSurfaceDecal('garden_sign_decal', signBoard, plaqueMat, [0.27 * S, 0.13 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: signBoard });

        // Chunky hand trowel tucked into right-rear soil margin
        const trX = -L.innerHalfW * 0.74;
        const trZ = -L.innerHalfD * 0.42;
        const trowelGroup = new THREE.Group();
        trowelGroup.name = 'garden_hand_trowel';
        trowelGroup.position.set(trX, L.soilTopY + 0.01 * S, trZ);
        trowelGroup.rotation.set(0.32, -0.45, 0.28);
        const blade = makeMesh('trowel_blade', makeCurvedPatch(0.085 * S, 0.16 * S, 0.014 * S, 0.32, 0.06, { segX: 4, segY: 4, oval: 0.85 }), matIron);
        blade.position.set(0, -0.02 * S, 0);
        const ferrule = makeMesh('trowel_ferrule', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.020 * S, 0.036 * S], [0, 0.036 * S]], 8), matBrass);
        ferrule.position.set(0, 0.055 * S, 0);
        const handle = makeMesh('trowel_handle', makeLatheProfile([[0, 0], [0.022 * S, 0.01 * S], [0.028 * S, 0.075 * S], [0.024 * S, 0.125 * S], [0, 0.135 * S]], 10), matTimber);
        handle.position.set(0, 0.085 * S, 0);
        trowelGroup.add(blade, ferrule, handle);
        animGroup.add(trowelGroup);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, L.vergeD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.soilTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [L.vergeW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-L.vergeW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider(bedFrameMeshes, { name: 'col_flower_bed_frame', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (foliageColliders.length > 0) {
        addAutoCollider(foliageColliders, { name: 'col_flower_bed_foliage', type: 'box', parentNode: animGroup, layer: 'foliage' });
    }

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