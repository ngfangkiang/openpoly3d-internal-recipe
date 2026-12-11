// Asset: rafflesia_giant_flower | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'rafflesia_giant_flower',
    name: 'Rafflesia Giant Flower',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['rafflesia', 'flower', 'giant_flower', 'tropical', 'rainforest', 'flora', 'nature', 'southeast_asia', 'vinyl_chibi'],
    region: ['southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_borneo', options: ['crimson_borneo', 'ochre_sumatra', 'biolum_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        petalSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.22, step: 0.04 },
        growthStage: { type: 'select', group: 'structure', default: 'full_bloom', options: ['budding', 'full_bloom', 'overgrown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Borneo Full Bloom', values: { colorway: 'crimson_borneo', accentColor: '', petalSpread: 1.0, growthStage: 'full_bloom', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Rainforest Bud', values: { colorway: 'crimson_borneo', accentColor: '', petalSpread: 0.78, growthStage: 'budding', nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Giant Ancient Bloom', values: { colorway: 'ochre_sumatra', accentColor: '', petalSpread: 1.22, growthStage: 'overgrown', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Twilight Biolum Bloom', values: { colorway: 'biolum_twilight', accentColor: '#FF9E2C', petalSpread: 1.04, growthStage: 'full_bloom', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Ochre Cluster', values: { colorway: 'ochre_sumatra', accentColor: '#FF9E2C', petalSpread: 1.18, growthStage: 'overgrown', nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['tropical_pitcher_plant', 'rainforest_banyan_tree', 'mossy_jungle_totem', 'giant_monstera_clump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_borneo', 'ochre_sumatra', 'biolum_twilight'], 'crimson_borneo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const petalSpread = clamp(options.petalSpread, 0.78, 1.22, 1.0);
    const growthStage = pick(options.growthStage, ['budding', 'full_bloom', 'overgrown'], 'full_bloom');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, petalSpread, growthStage, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_borneo: {
            petal: '#B8342A', diaphragm: '#7A1F24', wart: '#F3DFC1', bract: '#4E2A2B',
            vine: '#62432A', soil: '#524034', stone: '#6E747B', moss: '#4C8F3F',
            fern: '#3B7D3A', glow: '#FF9E2C'
        },
        ochre_sumatra: {
            petal: '#C95428', diaphragm: '#862E1F', wart: '#F7E7C8', bract: '#593326',
            vine: '#6D4A2E', soil: '#5B4535', stone: '#76797B', moss: '#5A9642',
            fern: '#44853B', glow: '#FFB838'
        },
        biolum_twilight: {
            petal: '#8C2748', diaphragm: '#4B1533', wart: '#EED6E8', bract: '#381B34',
            vine: '#4A343B', soil: '#3C323B', stone: '#5B5E6D', moss: '#327A66',
            fern: '#2A6B5C', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_borneo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stageBudFactor = growthStage === 'budding' ? 0.76 : (growthStage === 'overgrown' ? 1.12 : 1.0);
    const L = strictLayout({
        S,
        rPlinth: 1.18 * S,
        plinthH: 0.19 * S,
        rSoil: 1.04 * S,
        soilH: 0.05 * S,
        rCalyx: 0.34 * S,
        calyxH: 0.24 * S,
        rDiaphragm: 0.33 * S,
        diaphragmH: 0.22 * S,
        rDisc: 0.21 * S,
        discH: 0.14 * S,
        petalLen: 0.64 * petalSpread * stageBudFactor * S,
        petalHalfW: 0.30 * (0.86 + 0.14 * petalSpread) * S,
        petalThick: 0.052 * S,
        petalArchH: (growthStage === 'budding' ? 0.28 : 0.15) * S,
        petalDroop: (growthStage === 'budding' ? 0.02 : 0.11 * petalSpread) * S,
        rBud: 0.165 * S,
        hasSecondBud: growthStage === 'overgrown' ? 1 : 0,
        hasSporeStalks: growthStage === 'overgrown' ? 1 : 0,
        fernCount: growthStage === 'budding' ? 2 : (growthStage === 'overgrown' ? 6 : 4)
    });

    const matSoil = makeMat('mat_rafflesia_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, aoMode: 'warm' });
    const matStone = makeMat('mat_rafflesia_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, aoMode: 'warm' });
    const matVine = makeMat('mat_rafflesia_vine', 'wood_natural', { color: pal.vine, roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matMoss = makeMat('mat_rafflesia_moss', 'primary_surface', { color: pal.moss, roughness: 0.82, metalness: 0.02, aoMode: 'warm' });
    const matPetal = makeMat('mat_rafflesia_petal', 'organic_skin', { color: pal.petal, roughness: 0.46, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matDiaphragm = makeMat('mat_rafflesia_diaphragm', 'organic_skin', { color: pal.diaphragm, roughness: 0.54, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matBract = makeMat('mat_rafflesia_bract', 'secondary_trim', { color: pal.bract, roughness: 0.66, metalness: 0.03, microKind: 'bark' });
    const matWart = makeMat('mat_rafflesia_wart', 'secondary_trim', { color: pal.wart, roughness: 0.40, metalness: 0.04, aoMode: 'warm' });
    const matGlow = makeMat('mat_rafflesia_nectar', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: pal.fern, tipColor: pal.moss });
    const matFern = makeMat('mat_rafflesia_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.58, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_borneo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rafflesia_petal) matByName.mat_rafflesia_petal.color.set(p.petal);
        if (matByName.mat_rafflesia_diaphragm) matByName.mat_rafflesia_diaphragm.color.set(p.diaphragm);
        if (matByName.mat_rafflesia_wart) matByName.mat_rafflesia_wart.color.set(p.wart);
        if (matByName.mat_rafflesia_bract) matByName.mat_rafflesia_bract.color.set(p.bract);
        if (matByName.mat_rafflesia_vine) matByName.mat_rafflesia_vine.color.set(p.vine);
        if (matByName.mat_rafflesia_soil) matByName.mat_rafflesia_soil.color.set(p.soil);
        if (matByName.mat_rafflesia_stone) matByName.mat_rafflesia_stone.color.set(p.stone);
        if (matByName.mat_rafflesia_moss) matByName.mat_rafflesia_moss.color.set(p.moss);
        if (matByName.mat_rafflesia_nectar) {
            matByName.mat_rafflesia_nectar.color.set(g);
            setDayEmissive(matByName.mat_rafflesia_nectar, g, 0.18);
            setNightEmissive(matByName.mat_rafflesia_nectar, g, 1.55);
        }
    });

    // 1. Forest-Floor Diorama Plinth & Loamy Humus Mound
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.36],
        [L.rPlinth * 0.96, L.plinthH * 0.82],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH * 1.04]
    ], lodSeg(24, 14), [1.05, 1.0, 0.97], 38);
    const plinthMesh = markNamedPart(makeMesh('rafflesia_moss_plinth', plinthGeo, matSoil));
    animGroup.add(plinthMesh);

    const soilBedY = L.plinthH - 0.015 * S;
    const soilGeo = makeLatheProfile([
        [0, 0],
        [L.rSoil, 0],
        [L.rSoil * 0.94, L.soilH * 0.65],
        [L.rSoil * 0.62, L.soilH * 1.15],
        [0, L.soilH * 1.35]
    ], lodSeg(20, 12), [1.02, 1.0, 0.98], 42);
    const soilMesh = markNamedPart(makeMesh('rafflesia_soil_bed', soilGeo, matMoss));
    soilMesh.position.set(0, soilBedY, 0);
    animGroup.add(soilMesh);

    const floorY = soilBedY + L.soilH;

    // 2. Parasitic Tetrastigma Host Vines Snaking Across Plinth
    const vineSpecs = [
        { ang: 0.42, len: L.rSoil * 0.90, r0: 0.072 * S, r1: 0.032 * S, lift: 0.055 * S, bend: 0.22 },
        { ang: 2.05, len: L.rSoil * 0.86, r0: 0.064 * S, r1: 0.028 * S, lift: 0.045 * S, bend: -0.25 },
        { ang: 3.68, len: L.rSoil * 0.88, r0: 0.068 * S, r1: 0.030 * S, lift: 0.050 * S, bend: 0.18 },
        { ang: 5.18, len: L.rSoil * 0.82, r0: 0.058 * S, r1: 0.026 * S, lift: 0.042 * S, bend: -0.20 }
    ];
    for (let vi = 0; vi < vineSpecs.length; vi++) {
        const vs = vineSpecs[vi];
        const pts = [];
        const radii = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const rr = 0.08 * S + t * (vs.len - 0.08 * S);
            const a = vs.ang + Math.sin(t * Math.PI) * vs.bend;
            const yOff = t < 0.8 ? vs.lift * Math.sin(t * Math.PI * 1.15) : -0.025 * S;
            pts.push([Math.cos(a) * rr, floorY + 0.015 * S + yOff, Math.sin(a) * rr]);
            radii.push(vs.r0 + (vs.r1 - vs.r0) * t);
        }
        const vineGeo = makeTaperedTube(pts, radii, lodSeg(14, 8), lodSeg(7, 6), { capEnds: true });
        const vineMesh = markNamedPart(makeMesh(`rafflesia_vine_${vi + 1}`, vineGeo, matVine));
        animGroup.add(vineMesh);
    }

    // 3. Mossy Rainforest Stones & Plump Vinyl Moss Cushions (Clamped Inside Plinth)
    const stoneLayout = [
        [0.64 * S, 0.56 * S, 0.15 * S, 1.25, 0.72, 1.05],
        [-0.68 * S, 0.42 * S, 0.14 * S, 1.18, 0.68, 0.96],
        [-0.52 * S, -0.66 * S, 0.16 * S, 1.32, 0.78, 1.10],
        [0.60 * S, -0.58 * S, 0.13 * S, 1.15, 0.65, 0.95]
    ];
    for (let si = 0; si < stoneLayout.length; si++) {
        const [sx, sz, sr, scx, scy, scz] = stoneLayout[si];
        const rawStone = makeSmoothBlob(sr, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.16, scaleX: scx, scaleY: scy, scaleZ: scz, seed: 31 + si * 7 });
        const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(rawStone));
        const stone = makeMesh(`rafflesia_stone_${si + 1}`, stoneGeo, matStone);
        stone.position.set(sx, floorY + sr * scy * 0.38, sz);
        stone.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(stone);
    }

    const mossCushions = [
        [-0.44 * S, 0.58 * S, 0.17 * S],
        [0.48 * S, -0.44 * S, 0.19 * S],
        [-0.56 * S, -0.22 * S, 0.16 * S]
    ];
    for (let mi = 0; mi < mossCushions.length; mi++) {
        const [mx, mz, mr] = mossCushions[mi];
        const mossGeo = makeSmoothBlob(mr, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.12, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 91 + mi * 11 });
        const moss = makeMesh(`rafflesia_moss_cushion_${mi + 1}`, mossGeo, matMoss);
        moss.position.set(mx, floorY + mr * 0.22, mz);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }

    // 4. Primary Hero Calyx Cup & Overlapping Basal Bracts
    const calyxBaseY = floorY - 0.02 * S;
    const calyxGeo = makeLatheProfile([
        [0, 0],
        [L.rCalyx * 0.62, 0],
        [L.rCalyx * 0.92, L.calyxH * 0.35],
        [L.rCalyx * 1.06, L.calyxH * 0.78],
        [L.rCalyx * 0.96, L.calyxH],
        [0, L.calyxH * 0.92]
    ], lodSeg(20, 12), null, 45);
    const calyxMesh = markNamedPart(makeMesh('rafflesia_calyx_cup', calyxGeo, matBract));
    calyxMesh.position.set(0, calyxBaseY, 0);
    animGroup.add(calyxMesh);

    const bractGeo = makeSmoothBlob(0.14 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.08, scaleX: 1.15, scaleY: 1.25, scaleZ: 0.42, seed: 17 });
    for (let bi = 0; bi < 7; bi++) {
        const bAng = (bi / 7) * Math.PI * 2 + 0.25;
        const bract = makeMesh(`rafflesia_bract_${bi + 1}`, bractGeo, matBract);
        const rBract = L.rCalyx * 0.92;
        bract.position.set(Math.sin(bAng) * rBract, calyxBaseY + L.calyxH * 0.48, Math.cos(bAng) * rBract);
        bract.rotation.set(0.32 + (rand() - 0.5) * 0.10, bAng, (rand() - 0.5) * 0.12);
        animGroup.add(bract);
    }
    bractGeo.dispose();

    // 5. Five Giant Fleshy Perigone Lobes (Lofted Petals) + Embedded Cream Warts
    const petalRimY = calyxBaseY + L.calyxH * 0.88;
    const rInnerPetal = L.rDiaphragm * 0.72;
    const petalCrossProfile = [];
    const profPts = 10;
    for (let p = 0; p < profPts; p++) {
        const a = (p / profPts) * Math.PI * 2;
        const px = Math.cos(a);
        const cupBias = Math.sin(a) > 0 ? 0.85 : 1.05;
        const py = Math.sin(a) * cupBias - 0.18 * (1 - px * px);
        petalCrossProfile.push([px, py]);
    }

    const evalPetalSpine = (t) => {
        const z = rInnerPetal + t * L.petalLen;
        const y = L.petalArchH * Math.sin(t * Math.PI * 0.86) - L.petalDroop * Math.pow(t, 2.2);
        const halfW = L.petalHalfW * (0.28 + 0.78 * Math.sin(Math.pow(t, 0.72) * Math.PI));
        const halfH = L.petalThick * (0.42 + 0.62 * Math.sin(Math.pow(t, 0.8) * Math.PI));
        return { z, y, halfW, halfH };
    };

    const wartGeo = makeSmoothBlob(0.036 * S, { wSeg: lodSeg(7, 5), hSeg: lodSeg(5, 4), amp: 0.10, scaleX: 1.22, scaleY: 0.56, scaleZ: 1.08, seed: 53 });
    const wartSeeds = [
        [0.24, 0.0, 1.15],
        [0.42, -0.44, 0.95],
        [0.46, 0.42, 1.05],
        [0.66, -0.26, 0.88],
        [0.72, 0.28, 0.82]
    ];

    for (let pi = 0; pi < 5; pi++) {
        const pAng = (pi / 5) * Math.PI * 2 + 0.18;
        const petalGroup = makeGroup(`rafflesia_petal_grp_${pi + 1}`);
        petalGroup.position.set(0, petalRimY, 0);
        petalGroup.rotation.set(
            (rand() - 0.5) * 0.05,
            pAng + (rand() - 0.5) * 0.04,
            (rand() - 0.5) * 0.05
        );
        animGroup.add(petalGroup);

        const pathPts = [];
        const stations = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const sp = evalPetalSpine(t);
            pathPts.push([0, sp.y, sp.z]);
            stations.push({ t, profile: petalCrossProfile, scaleX: sp.halfW, scaleY: sp.halfH });
        }
        const petalGeo = makeLoftSurface(pathPts, stations, {
            tubularSeg: lodSeg(12, 8),
            radialSeg: lodSeg(10, 8),
            normalHint: [1, 0, 0],
            binormalHint: [0, 1, 0],
            smoothStep: true,
            smoothCapNormals: true
        });
        const petalMesh = markNamedPart(makeMesh(`rafflesia_petal_${pi + 1}`, petalGeo, matPetal));
        petalGroup.add(petalMesh);

        for (let wi = 0; wi < wartSeeds.length; wi++) {
            const [wt, wu, wScale] = wartSeeds[wi];
            const sp = evalPetalSpine(wt);
            const wx = wu * sp.halfW;
            const domeSurfY = sp.y + sp.halfH * 0.72 * Math.sqrt(Math.max(0.2, 1 - wu * wu));
            const wart = makeMesh(`rafflesia_wart_${pi + 1}_${wi + 1}`, wartGeo, matWart);
            wart.position.set(wx, domeSurfY - 0.008 * S, sp.z);
            wart.scale.setScalar(wScale * (0.90 + rand() * 0.22));
            wart.rotation.y = rand() * Math.PI * 2;
            petalGroup.add(wart);
        }
    }
    wartGeo.dispose();

    // 6. Central Raised Diaphragm Dome, Rim Spots, Column Disc & Processi Spikes
    const diaphragmY = petalRimY - 0.02 * S;
    const diaphragmGeo = makeLatheProfile([
        [0, 0],
        [L.rDiaphragm * 0.94, 0],
        [L.rDiaphragm * 1.04, L.diaphragmH * 0.45],
        [L.rDiaphragm * 0.92, L.diaphragmH * 0.88],
        [L.rDiaphragm * 0.74, L.diaphragmH],
        [L.rDiaphragm * 0.56, L.diaphragmH * 0.94],
        [L.rDiaphragm * 0.52, L.diaphragmH * 0.22],
        [0, L.diaphragmH * 0.16]
    ], lodSeg(24, 14), null, 42);
    const diaphragmMesh = markNamedPart(makeMesh('rafflesia_diaphragm_dome', diaphragmGeo, matDiaphragm));
    diaphragmMesh.position.set(0, diaphragmY, 0);
    animGroup.add(diaphragmMesh);

    const rimSpotGeo = makeSmoothBlob(0.024 * S, { wSeg: lodSeg(6, 5), hSeg: lodSeg(5, 4), amp: 0.08, scaleX: 1.2, scaleY: 0.5, scaleZ: 1.0, seed: 71 });
    for (let ri = 0; ri < 8; ri++) {
        const rAng = (ri / 8) * Math.PI * 2;
        const rRing = L.rDiaphragm * 0.82;
        const spot = makeMesh(`rafflesia_rim_spot_${ri + 1}`, rimSpotGeo, matWart);
        spot.position.set(Math.sin(rAng) * rRing, diaphragmY + L.diaphragmH * 0.95, Math.cos(rAng) * rRing);
        spot.rotation.y = rAng;
        animGroup.add(spot);
    }
    rimSpotGeo.dispose();

    const discY = diaphragmY + L.diaphragmH * 0.14;
    const discGeo = makeLatheProfile([
        [0, 0],
        [L.rDisc * 0.64, 0],
        [L.rDisc * 0.84, L.discH * 0.45],
        [L.rDisc, L.discH * 0.88],
        [L.rDisc * 0.92, L.discH],
        [0, L.discH]
    ], lodSeg(20, 12), null, 38);
    const discMesh = markNamedPart(makeMesh('rafflesia_central_disc', discGeo, matDiaphragm));
    discMesh.position.set(0, discY, 0);
    animGroup.add(discMesh);

    // 512px Circular Botanical Nectar-Ring Motif on Central Disc Top (+Y)
    const discDecalMat = makeCanvasDecal('mat_rafflesia_disc_motif', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
        ctx2d.fillStyle = pal.diaphragm;
        ctx2d.fillRect(0, 0, w, h);
        const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
        grad.addColorStop(0, glowHex);
        grad.addColorStop(0.45, pal.petal);
        grad.addColorStop(1, pal.diaphragm);
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.wart;
        ctx2d.lineWidth = w * 0.022;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.78, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.wart;
        for (let d = 0; d < 12; d++) {
            const a = (d / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * rMax * 0.56, cy + Math.sin(a) * rMax * 0.56, w * 0.028, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const discDecalDiam = L.rDisc * 1.72;
    mountSurfaceDecal('rafflesia_disc_motif', discMesh, discDecalMat, [discDecalDiam, discDecalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Sculpted Processi Spikes Inside Central Chamber (Localized Night Glow Accent)
    const spikeGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.020 * S, 0.055 * S],
        [0.010 * S, 0.095 * S],
        [0, 0.108 * S]
    ], lodSeg(10, 6), null, 45);
    const spikeBaseY = discY + L.discH - 0.012 * S;
    const centerSpike = markNamedPart(makeMesh('rafflesia_processus_center', spikeGeo, matGlow));
    centerSpike.position.set(0, spikeBaseY, 0);
    centerSpike.scale.set(1.25, 1.22, 1.25);
    animGroup.add(centerSpike);

    for (let ki = 0; ki < 8; ki++) {
        const kAng = (ki / 8) * Math.PI * 2 + 0.15;
        const rSp = L.rDisc * 0.52;
        const spMesh = makeMesh(`rafflesia_processus_${ki + 1}`, spikeGeo, ki % 2 === 0 ? matGlow : matPetal);
        spMesh.position.set(Math.sin(kAng) * rSp, spikeBaseY, Math.cos(kAng) * rSp);
        spMesh.rotation.set(Math.cos(kAng) * 0.22, 0, -Math.sin(kAng) * 0.22);
        animGroup.add(spMesh);
    }
    spikeGeo.dispose();

    // 7. Hero Asymmetric Satellite Cabbage-Bud(s) Mounted on Host Vine
    const budList = [{ x: 0.62 * S, z: 0.34 * S, rad: L.rBud, tag: 'primary' }];
    if (L.hasSecondBud) {
        budList.push({ x: -0.66 * S, z: -0.28 * S, rad: L.rBud * 0.78, tag: 'secondary' });
    }
    for (let bi = 0; bi < budList.length; bi++) {
        const b = budList[bi];
        const budCoreGeo = makeLatheProfile([
            [0, 0],
            [b.rad * 0.68, 0],
            [b.rad * 1.02, b.rad * 0.58],
            [b.rad * 0.88, b.rad * 1.12],
            [b.rad * 0.42, b.rad * 1.38],
            [0, b.rad * 1.44]
        ], lodSeg(14, 10), null, 45);
        const budCore = markNamedPart(makeMesh(`rafflesia_bud_${b.tag}`, budCoreGeo, matDiaphragm));
        budCore.position.set(b.x, floorY - 0.015 * S, b.z);
        animGroup.add(budCore);

        const budScaleGeo = makeSmoothBlob(b.rad * 0.62, { wSeg: lodSeg(7, 5), hSeg: lodSeg(5, 4), amp: 0.08, scaleX: 1.05, scaleY: 1.25, scaleZ: 0.45, seed: 113 + bi * 9 });
        for (let sc = 0; sc < 4; sc++) {
            const sAng = (sc / 4) * Math.PI * 2 + bi * 0.6;
            const bScale = makeMesh(`rafflesia_bud_${b.tag}_bract_${sc + 1}`, budScaleGeo, matBract);
            bScale.position.set(b.x + Math.sin(sAng) * b.rad * 0.68, floorY + b.rad * 0.42, b.z + Math.cos(sAng) * b.rad * 0.68);
            bScale.rotation.set(0.26, sAng, 0);
            animGroup.add(bScale);
        }
        budScaleGeo.dispose();
    }

    // 8. Grounded Rainforest Fern Understory Clumps (Clamped Inside Plinth)
    const fernAngles = [0.95, 2.58, 4.18, 5.55, 1.72, 3.35];
    for (let fi = 0; fi < L.fernCount; fi++) {
        const fAng = fernAngles[fi % fernAngles.length];
        const fRad = L.rSoil * 0.72;
        const fern = makeGroundFoliageClump(`rafflesia_fern_${fi + 1}`, matFern, {
            blades: 5, width: 0.24 * S, height: 0.36 * S, tiltDeg: 38
        });
        fern.position.set(Math.cos(fAng) * fRad, floorY - 0.01 * S, Math.sin(fAng) * fRad);
        fern.rotation.y = fAng + 0.5;
        animGroup.add(fern);
    }

    // 9. Overgrown Stage Bioluminescent Spore Stalks
    if (L.hasSporeStalks) {
        const capGeo = makeSmoothBlob(0.038 * S, { wSeg: lodSeg(7, 5), hSeg: lodSeg(5, 4), amp: 0.10, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15, seed: 141 });
        const stalkSpecs = [
            [-0.48 * S, 0.46 * S, 0.34 * S, -0.10 * S, 0.08 * S],
            [0.36 * S, -0.58 * S, 0.38 * S, 0.09 * S, -0.09 * S],
            [-0.22 * S, -0.64 * S, 0.29 * S, -0.06 * S, -0.07 * S]
        ];
        for (let si = 0; si < stalkSpecs.length; si++) {
            const [sx, sz, sh, dx, dz] = stalkSpecs[si];
            const tipPos = [sx + dx, floorY + sh, sz + dz];
            const stalkGeo = makeTaperedTube([
                [sx, floorY - 0.015 * S, sz],
                [sx + dx * 0.45, floorY + sh * 0.55, sz + dz * 0.45],
                tipPos
            ], [0.022 * S, 0.014 * S, 0.010 * S], lodSeg(10, 6), lodSeg(6, 5), { capEnds: true });
            const stalk = makeMesh(`rafflesia_spore_stalk_${si + 1}`, stalkGeo, matVine);
            const cap = makeMesh(`rafflesia_spore_bulb_${si + 1}`, capGeo, matGlow);
            cap.position.set(tipPos[0], tipPos[1] + 0.018 * S, tipPos[2]);
            animGroup.add(stalk, cap);
        }
        capGeo.dispose();
    }

    // 10. Sockets & Analytical Physics Collider
    addSocket('front_entry', animGroup, [0, floorY, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, spikeBaseY + 0.14 * S, 0], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_rafflesia_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}