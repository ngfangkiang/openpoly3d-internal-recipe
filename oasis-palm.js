// Asset: oasis_palm | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'oasis_palm',
    name: 'Oasis Date Palm',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'shade_canopy', 'equippable_sockets', 'night_glow'],
    sceneTags: ['tree', 'palm', 'oasis', 'desert', 'nature', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_oasis', options: ['golden_oasis', 'emerald_mirage', 'sunset_dune'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.0, step: 0.4 },
        frondTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasOasisPool: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Oasis Palm', values: { colorway: 'golden_oasis', accentColor: '', trunkHeight: 4.8, frondTiers: 2, hasOasisPool: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Dune Sapling', values: { colorway: 'golden_oasis', accentColor: '', trunkHeight: 3.6, frondTiers: 1, hasOasisPool: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mirage Grove', values: { colorway: 'emerald_mirage', accentColor: '', trunkHeight: 6.0, frondTiers: 3, hasOasisPool: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Oasis', values: { colorway: 'sunset_dune', accentColor: '#FF9E2C', trunkHeight: 4.8, frondTiers: 2, hasOasisPool: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Arid Sentinel', values: { colorway: 'sunset_dune', accentColor: '#00E5FF', trunkHeight: 5.2, frondTiers: 3, hasOasisPool: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_sandstone_ruin', 'arabian_market_tent', 'caravan_camel_mount', 'oasis_water_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeLoftSurface, makeSmoothBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_oasis', 'emerald_mirage', 'sunset_dune'], 'golden_oasis');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.6, 6.0, 4.8);
    const frondTiers = clampInt(options.frondTiers, 1, 3, 2);
    const hasOasisPool = options.hasOasisPool !== undefined ? Boolean(options.hasOasisPool) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, frondTiers, hasOasisPool, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_oasis: {
            sand: '#E4C487', bark: '#8E5B34', barkRing: '#693E20',
            frond: '#4CA64C', frondTip: '#7EC850', date: '#C96A2B',
            stone: '#C69C6D', water: '#28BFB4', brass: '#D4A24C', glow: '#FF9E2C'
        },
        emerald_mirage: {
            sand: '#DFC592', bark: '#7D5132', barkRing: '#5A361E',
            frond: '#2F8F54', frondTip: '#5EC268', date: '#B84B32',
            stone: '#B29674', water: '#1FB2C6', brass: '#CFA44E', glow: '#4DE8D0'
        },
        sunset_dune: {
            sand: '#DDA970', bark: '#7E4A2D', barkRing: '#562F1B',
            frond: '#589A3F', frondTip: '#8FBF45', date: '#D4572A',
            stone: '#B97E58', water: '#2FA6B2', brass: '#D99B3E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_oasis;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: (hasOasisPool ? 1.95 : 1.38) * S,
        moundH: 0.34 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.25 * S,
        rTrunkTop: 0.14 * S,
        trunkLeanX: 0.42 * S,
        trunkLeanZ: 0.24 * S,
        rPool: 0.86 * S,
        poolCenterX: 0.62 * S,
        poolCenterZ: 0.56 * S,
        frondLen: (1.58 + (trunkHeight - 3.6) * 0.14) * S,
        frondW: 0.36 * S,
        frondTiers,
        hasOasisPool
    });

    const matSand = makeMat('mat_palm_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBark = makeMat('mat_palm_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matBarkRing = makeMat('mat_palm_bark_ring', 'secondary_trim', {
        color: pal.barkRing, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matFrond = makeMat('mat_palm_frond', 'primary_surface', {
        color: pal.frond, roughness: 0.56, metalness: 0.02, aoBottom: 0.62, aoTop: 1.06
    });
    const matFrondTip = makeMat('mat_palm_frond_tip', 'cloth_accent', {
        color: pal.frondTip, roughness: 0.48, metalness: 0.02, aoBottom: 0.68, aoTop: 1.08
    });
    const matDate = makeMat('mat_palm_date', 'organic_skin', {
        color: pal.date, roughness: 0.34, metalness: 0.04
    });
    const matStone = makeMat('mat_palm_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matWater = makeMat('mat_palm_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.10
    });
    const matBrass = makeMat('mat_palm_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_palm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matMotif = makeCanvasDecal('mat_oasis_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.stone, primaryColor: '#5B3A21', accentColor: pal.brass
        });
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_oasis;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_palm_sand) matByName.mat_palm_sand.color.set(p.sand);
        if (matByName.mat_palm_bark) matByName.mat_palm_bark.color.set(p.bark);
        if (matByName.mat_palm_bark_ring) matByName.mat_palm_bark_ring.color.set(p.barkRing);
        if (matByName.mat_palm_frond) matByName.mat_palm_frond.color.set(p.frond);
        if (matByName.mat_palm_frond_tip) matByName.mat_palm_frond_tip.color.set(p.frondTip);
        if (matByName.mat_palm_date) matByName.mat_palm_date.color.set(p.date);
        if (matByName.mat_palm_stone) matByName.mat_palm_stone.color.set(p.stone);
        if (matByName.mat_palm_water) matByName.mat_palm_water.color.set(p.water);
        if (matByName.mat_palm_brass) matByName.mat_palm_brass.color.set(p.brass);
        if (matByName.mat_palm_glow) {
            matByName.mat_palm_glow.color.set(g);
            setDayEmissive(matByName.mat_palm_glow, g, 0.22);
            setNightEmissive(matByName.mat_palm_glow, g, 1.55);
        }
    });

    // 1. Miniature Diorama Sand Plinth (Watertight Lathe Mound)
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.moundH * 0.22],
        [L.rPlinth * 0.97, L.moundH * 0.58],
        [L.rPlinth * 0.84, L.moundH * 0.86],
        [L.rPlinth * 0.42, L.moundH * 0.98],
        [0, L.moundH]
    ];
    const plinthGeo = makeLatheProfile(plinthPts, lodSeg(24, 16), [1.04, 1.0, 0.96]);
    const dunePlinth = markNamedPart(makeMesh('oasis_dune_plinth', plinthGeo, matSand));
    dunePlinth.position.set(0, 0, 0);
    animGroup.add(dunePlinth);

    const moundCapGeo = makeSmoothBlob(0.58 * S, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.08, scaleX: 1.35, scaleY: 0.36, scaleZ: 1.25
    });
    const treeMound = makeMesh('palm_root_mound', moundCapGeo, matSand);
    treeMound.position.set(-0.24 * S, L.moundH * 0.88, -0.18 * S);
    animGroup.add(treeMound);

    // 2. Hero Curving Segmented Palm Trunk + 1.6x Flared Roots
    const rootX = L.hasOasisPool ? -0.34 * S : 0;
    const rootZ = L.hasOasisPool ? -0.26 * S : 0;
    const rootBaseY = L.moundH * 0.82;

    const evalTrunkPoint = (t) => {
        const y = rootBaseY + t * L.trunkH;
        const bend = Math.sin(t * Math.PI * 0.88);
        const sWave = Math.sin(t * Math.PI * 1.15 - 0.35);
        const x = rootX + L.trunkLeanX * bend + 0.14 * S * sWave;
        const z = rootZ + L.trunkLeanZ * bend - 0.08 * S * Math.sin(t * Math.PI);
        return [x, y, z];
    };

    const trunkSamples = 10;
    const trunkPts = [];
    const trunkRadii = [];
    for (let i = 0; i <= trunkSamples; i++) {
        const t = i / trunkSamples;
        trunkPts.push(evalTrunkPoint(t));
        const flare = t < 0.18 ? (1 - t / 0.18) * 0.60 : 0;
        const r = L.rTrunkBase * (1 - 0.44 * t) * (1 + flare);
        trunkRadii.push(r);
    }

    const trunkGeo = makeTaperedTube(trunkPts, trunkRadii, lodSeg(18, 12), lodSeg(10, 8), { capEnds: true });
    const trunkMesh = markNamedPart(makeMesh('palm_hero_trunk', trunkGeo, matBark));
    animGroup.add(trunkMesh);

    const rootCollarPts = [
        [0, 0],
        [L.rTrunkBase * 1.65, 0],
        [L.rTrunkBase * 1.56, 0.12 * S],
        [L.rTrunkBase * 1.24, 0.28 * S],
        [L.rTrunkBase * 0.96, 0.44 * S],
        [0, 0.44 * S]
    ];
    const rootCollar = makeMesh('palm_root_collar', makeLatheProfile(rootCollarPts, lodSeg(14, 10)), matBark);
    rootCollar.position.set(rootX, rootBaseY - 0.08 * S, rootZ);
    animGroup.add(rootCollar);

    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2 + 0.35;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const spurPts = [
            [rootX + ca * L.rTrunkBase * 0.72, rootBaseY + 0.22 * S, rootZ + sa * L.rTrunkBase * 0.72],
            [rootX + ca * L.rTrunkBase * 1.55, rootBaseY + 0.08 * S, rootZ + sa * L.rTrunkBase * 1.55],
            [rootX + ca * L.rTrunkBase * 2.15, rootBaseY - 0.08 * S, rootZ + sa * L.rTrunkBase * 2.15]
        ];
        const spurGeo = makeTaperedTube(spurPts, [0.11 * S, 0.08 * S, 0.035 * S], 6, 6, { capEnds: true });
        animGroup.add(makeMesh(`palm_root_spur_${ri + 1}`, spurGeo, matBarkRing));
    }

    // Chunky Vinyl Bark Collars along the trunk spline
    const ringCount = 8;
    const upVec = new THREE.Vector3(0, 1, 0);
    const tangentVec = new THREE.Vector3();
    for (let bi = 1; bi <= ringCount; bi++) {
        const t = 0.12 + (bi / (ringCount + 1)) * 0.80;
        const p0 = evalTrunkPoint(Math.max(0, t - 0.02));
        const p1 = evalTrunkPoint(Math.min(1, t + 0.02));
        const pm = evalTrunkPoint(t);
        const rBase = L.rTrunkBase * (1 - 0.44 * t);
        const ringH = 0.15 * S;
        const ringGeo = makeLatheProfile([
            [0, -ringH * 0.5],
            [rBase * 1.06, -ringH * 0.5],
            [rBase * 1.24, -ringH * 0.15],
            [rBase * 1.26, ringH * 0.28],
            [rBase * 1.02, ringH * 0.5],
            [0, ringH * 0.5]
        ], lodSeg(12, 8));
        const ringMesh = makeMesh(`palm_bark_ring_${bi}`, ringGeo, bi % 2 === 0 ? matBarkRing : matBark);
        ringMesh.position.set(pm[0], pm[1], pm[2]);
        tangentVec.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
        ringMesh.quaternion.setFromUnitVectors(upVec, tangentVec);
        animGroup.add(ringMesh);
    }

    // 3. Crown Heart, Hanging Date Clusters & Sculpted Layered Palm Fronds
    const crownPt = evalTrunkPoint(1.0);
    const crownHeart = markNamedPart(makeMesh('palm_crown_heart', makeSmoothBlob(0.24 * S, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.07, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.15
    }), matBarkRing));
    crownHeart.position.set(crownPt[0], crownPt[1] + 0.04 * S, crownPt[2]);
    animGroup.add(crownHeart);

    const buildFrondGeo = (len, width, liftH, droopH) => {
        const path = [];
        const stations = [];
        const steps = 6;
        const leafProfile = [
            [-0.50, -0.10],
            [-0.22, 0.08],
            [0.0, 0.18],
            [0.22, 0.08],
            [0.50, -0.10],
            [0.0, -0.04]
        ];
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const z = u * len;
            const y = Math.sin(u * Math.PI * 0.72) * liftH - Math.pow(u, 2.2) * droopH;
            path.push([0, y, z]);
            const wScale = Math.max(0.08, Math.sin(Math.pow(u, 0.78) * Math.PI) * 1.08 + (1 - u) * 0.14);
            const tScale = Math.max(0.18, 1 - u * 0.65);
            stations.push({ t: u, profile: leafProfile, scaleX: width * wScale, scaleY: 0.14 * S * tScale });
        }
        return makeLoftSurface(path, stations, {
            tubularSeg: lodSeg(10, 6), radialSeg: 6,
            normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
    };

    const tier1Geo = buildFrondGeo(L.frondLen, L.frondW, 0.44 * S, 0.72 * S);
    const tier1Count = 6;
    for (let fi = 0; fi < tier1Count; fi++) {
        const yaw = (fi / tier1Count) * Math.PI * 2 + (rand() - 0.5) * 0.12;
        const frond = makeMesh(`palm_frond_t1_${fi + 1}`, tier1Geo, matFrond);
        frond.position.set(crownPt[0], crownPt[1] + 0.06 * S, crownPt[2]);
        frond.rotation.set(0.06 + (rand() - 0.5) * 0.08, yaw, (rand() - 0.5) * 0.06);
        animGroup.add(frond);
    }
    tier1Geo.dispose();

    if (L.frondTiers >= 2) {
        const tier2Geo = buildFrondGeo(L.frondLen * 0.84, L.frondW * 0.90, 0.66 * S, 0.38 * S);
        const tier2Count = 5;
        for (let fi = 0; fi < tier2Count; fi++) {
            const yaw = ((fi + 0.5) / tier2Count) * Math.PI * 2 + (rand() - 0.5) * 0.12;
            const frond = makeMesh(`palm_frond_t2_${fi + 1}`, tier2Geo, matFrondTip);
            frond.position.set(crownPt[0], crownPt[1] + 0.14 * S, crownPt[2]);
            frond.rotation.set(-0.14 + (rand() - 0.5) * 0.08, yaw, (rand() - 0.5) * 0.06);
            animGroup.add(frond);
        }
        tier2Geo.dispose();
    }

    if (L.frondTiers >= 3) {
        const tier3Geo = buildFrondGeo(L.frondLen * 0.58, L.frondW * 0.76, 0.72 * S, 0.12 * S);
        const tier3Count = 4;
        for (let fi = 0; fi < tier3Count; fi++) {
            const yaw = ((fi + 0.25) / tier3Count) * Math.PI * 2;
            const frond = makeMesh(`palm_frond_t3_${fi + 1}`, tier3Geo, matFrondTip);
            frond.position.set(crownPt[0], crownPt[1] + 0.20 * S, crownPt[2]);
            frond.rotation.set(-0.34, yaw, 0);
            animGroup.add(frond);
        }
        tier3Geo.dispose();
    }

    // Hanging Date / Coconut Clusters beneath crown
    const dateGeo = makeSmoothBlob(0.115 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.92 });
    const clusterCount = 3;
    for (let ci = 0; ci < clusterCount; ci++) {
        const ang = (ci / clusterCount) * Math.PI * 2 + 0.5;
        const cx = crownPt[0] + Math.cos(ang) * 0.24 * S;
        const cz = crownPt[2] + Math.sin(ang) * 0.24 * S;
        const cy = crownPt[1] - 0.16 * S;
        makeStrutBetween(
            `palm_date_stem_${ci + 1}`,
            [crownPt[0] + Math.cos(ang) * 0.10 * S, crownPt[1] + 0.02 * S, crownPt[2] + Math.sin(ang) * 0.10 * S],
            [cx, cy, cz],
            0.024 * S, matBarkRing, { parent: animGroup, embed: 0.02 * S }
        );
        for (let di = 0; di < 2; di++) {
            const dMesh = makeMesh(`palm_date_${ci + 1}_${di + 1}`, dateGeo, matDate);
            dMesh.position.set(cx + (di === 0 ? -0.05 : 0.06) * S, cy - di * 0.08 * S, cz + (di === 0 ? 0.04 : -0.04) * S);
            animGroup.add(dMesh);
        }
    }
    dateGeo.dispose();

    // 4. Hero Asymmetric Companion Sapling Palm (when frondTiers >= 2)
    if (L.frondTiers >= 2) {
        const sapBaseX = rootX - 0.42 * S;
        const sapBaseZ = rootZ - 0.34 * S;
        const sapH = L.trunkH * 0.56;
        const sapPts = [
            [sapBaseX, rootBaseY - 0.06 * S, sapBaseZ],
            [sapBaseX - 0.34 * S, rootBaseY + sapH * 0.46, sapBaseZ - 0.22 * S],
            [sapBaseX - 0.62 * S, rootBaseY + sapH * 0.84, sapBaseZ - 0.32 * S],
            [sapBaseX - 0.72 * S, rootBaseY + sapH, sapBaseZ - 0.34 * S]
        ];
        const sapGeo = makeTaperedTube(sapPts, [0.16 * S, 0.13 * S, 0.10 * S, 0.085 * S], lodSeg(12, 8), 8, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('palm_sapling_trunk', sapGeo, matBark)));

        const sapTop = sapPts[sapPts.length - 1];
        const sapHeart = makeMesh('palm_sapling_heart', makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.06 }), matBarkRing);
        sapHeart.position.set(sapTop[0], sapTop[1] + 0.02 * S, sapTop[2]);
        animGroup.add(sapHeart);

        const sapFrondGeo = buildFrondGeo(L.frondLen * 0.66, L.frondW * 0.78, 0.38 * S, 0.42 * S);
        for (let si = 0; si < 5; si++) {
            const yaw = (si / 5) * Math.PI * 2 + 0.4;
            const sf = makeMesh(`palm_sapling_frond_${si + 1}`, sapFrondGeo, si % 2 === 0 ? matFrond : matFrondTip);
            sf.position.set(sapTop[0], sapTop[1] + 0.05 * S, sapTop[2]);
            sf.rotation.set(0.04, yaw, 0);
            animGroup.add(sf);
        }
        sapFrondGeo.dispose();
    }

    // 5. Oasis Spring Pool, Reeds & Brass Desert Lantern (when hasOasisPool)
    if (L.hasOasisPool) {
        const rimGeo = makeLatheProfile([
            [0, 0],
            [L.rPool * 1.18, 0],
            [L.rPool * 1.15, 0.10 * S],
            [L.rPool * 0.96, 0.12 * S],
            [L.rPool * 0.88, 0.04 * S],
            [0, 0.04 * S]
        ], lodSeg(20, 14), [1.12, 1.0, 0.90]);
        const poolRim = makeMesh('oasis_pool_rim', rimGeo, matSand);
        poolRim.position.set(L.poolCenterX, L.moundH * 0.76, L.poolCenterZ);
        animGroup.add(poolRim);

        const waterGeo = makeLatheProfile([
            [0, 0],
            [L.rPool * 0.96, 0],
            [L.rPool * 0.96, 0.05 * S],
            [0, 0.05 * S]
        ], lodSeg(20, 14), [1.10, 1.0, 0.88]);
        const waterSurface = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
        waterSurface.position.set(L.poolCenterX, L.moundH * 0.86, L.poolCenterZ);
        animGroup.add(waterSurface);

        // Hanging Oasis Lantern on a grounded wooden crook post inside the plinth
        const postX = L.poolCenterX + L.rPool * 0.62;
        const postZ = L.poolCenterZ - L.rPool * 0.68;
        const postBaseY = L.moundH * 0.72;
        const crookPts = [
            [postX, postBaseY - 0.06 * S, postZ],
            [postX + 0.04 * S, postBaseY + 0.62 * S, postZ - 0.02 * S],
            [postX - 0.08 * S, postBaseY + 1.18 * S, postZ + 0.06 * S],
            [postX - 0.34 * S, postBaseY + 1.24 * S, postZ + 0.22 * S]
        ];
        animGroup.add(markNamedPart(makeMesh('oasis_lantern_post', makeTaperedTube(crookPts, [0.06 * S, 0.048 * S, 0.038 * S, 0.028 * S], 10, 7, { capEnds: true }), matBarkRing)));

        const hookPt = crookPts[crookPts.length - 1];
        const lanY = hookPt[1] - 0.28 * S;
        makeStrutBetween('oasis_lantern_chain', hookPt, [hookPt[0], lanY + 0.14 * S, hookPt[2]], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.11 * S, 0.06 * S], [0.04 * S, 0.13 * S], [0, 0.15 * S]
        ], 8);
        const lanCap = makeMesh('oasis_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(hookPt[0], lanY + 0.06 * S, hookPt[2]);
        const lanBase = makeMesh('oasis_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.018 * S, 1, 2.5)), matBrass);
        lanBase.position.set(hookPt[0], lanY - 0.12 * S, hookPt[2]);
        const lanCore = markNamedPart(makeMesh('beacon_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.028 * S, 2, 2.5), matGlow, false));
        lanCore.position.set(hookPt[0], lanY - 0.02 * S, hookPt[2]);
        animGroup.add(lanCap, lanBase, lanCore);

        // Sculpted Oasis Reed Tufts along pool edge
        const reedPositions = [
            [L.poolCenterX - L.rPool * 0.78, L.poolCenterZ + L.rPool * 0.42],
            [L.poolCenterX + L.rPool * 0.72, L.poolCenterZ + L.rPool * 0.36],
            [L.poolCenterX - L.rPool * 0.12, L.poolCenterZ - L.rPool * 0.82]
        ];
        for (let rIdx = 0; rIdx < reedPositions.length; rIdx++) {
            const [rx, rz] = reedPositions[rIdx];
            for (let b = 0; b < 3; b++) {
                const ba = b * 2.1 + rIdx * 0.9;
                const bh = (0.34 + b * 0.09) * S;
                const reedPts = [
                    [rx, L.moundH * 0.78, rz],
                    [rx + Math.cos(ba) * 0.08 * S, L.moundH * 0.78 + bh * 0.55, rz + Math.sin(ba) * 0.08 * S],
                    [rx + Math.cos(ba) * 0.18 * S, L.moundH * 0.78 + bh, rz + Math.sin(ba) * 0.18 * S]
                ];
                animGroup.add(makeMesh(`oasis_reed_${rIdx + 1}_${b + 1}`, makeTaperedTube(reedPts, [0.028 * S, 0.020 * S, 0.006 * S], 5, 5, { capEnds: true }), b === 1 ? matFrondTip : matFrond));
            }
        }
    }

    // 6. Chiseled Sandstone Boulders & Ancient Hieroglyph Waystone (Grounded inside plinth)
    const rockSpecs = [
        { x: rootX + 0.56 * S, z: rootZ - 0.44 * S, r: 0.32 * S, sx: 1.25, sy: 0.78, sz: 1.05 },
        { x: rootX - 0.62 * S, z: rootZ + 0.42 * S, r: 0.26 * S, sx: 1.15, sy: 0.84, sz: 1.18 },
        { x: L.hasOasisPool ? L.poolCenterX + 0.24 * S : 0.48 * S, z: L.hasOasisPool ? L.poolCenterZ + 0.72 * S : 0.56 * S, r: 0.22 * S, sx: 1.32, sy: 0.72, sz: 0.95 }
    ];
    for (let rk = 0; rk < rockSpecs.length; rk++) {
        const rs = rockSpecs[rk];
        const rawRock = makeSmoothBlob(rs.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: rs.sx, scaleY: rs.sy, scaleZ: rs.sz, seed: rk * 17 + 3 });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
        const rockMesh = makeMesh(`oasis_sandstone_rock_${rk + 1}`, rockGeo, matStone);
        rockMesh.position.set(rs.x, L.moundH * 0.80 + rs.r * rs.sy * 0.42, rs.z);
        rockMesh.rotation.y = rk * 1.15 + 0.3;
        animGroup.add(rockMesh);
    }

    // Ancient Desert Waystone with 512px Arid Hieroglyph Decal
    const steleW = 0.44 * S, steleH = 0.74 * S, steleD = 0.22 * S;
    const steleX = L.hasOasisPool ? -0.92 * S : 0.64 * S;
    const steleZ = L.hasOasisPool ? 0.84 * S : 0.42 * S;
    const waystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(steleW, steleH, steleD, 0.04 * S, 2, 2.45, 0.84));
    const waystone = markNamedPart(makeMesh('oasis_waystone', waystoneGeo, matStone));
    waystone.position.set(steleX, L.moundH * 0.72 + steleH * 0.5, steleZ);
    waystone.rotation.set(0.04, L.hasOasisPool ? 0.38 : -0.32, -0.05);
    animGroup.add(waystone);
    mountSurfaceDecal('oasis_waystone_hieroglyph', waystone, matMotif, [steleW * 0.72, steleH * 0.68], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.moundH * 0.65, L.rPlinth * 0.84], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [crownPt[0], crownPt[1] + 0.28 * S, crownPt[2]], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status', 'familiar_perch']
    });

    addAutoCollider(dunePlinth, { name: 'col_oasis_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_palm_trunk', type: 'capsule', parentNode: animGroup,
        center: [(rootX + crownPt[0]) * 0.5, rootBaseY + L.trunkH * 0.5, (rootZ + crownPt[2]) * 0.5],
        radius: L.rTrunkBase * 1.15, height: L.trunkH, axis: 'y', layer: 'foliage'
    });
    addCollider({
        name: 'col_palm_canopy', type: 'sphere', parentNode: animGroup,
        center: [crownPt[0], crownPt[1] + 0.15 * S, crownPt[2]],
        radius: L.frondLen * 0.82, layer: 'foliage'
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