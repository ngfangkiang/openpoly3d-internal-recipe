// Asset: giant_glowing_mushroom | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Vinyl-chibi bioluminescent giant mushroom diorama with curved flared stem, gill ribs, glowing spots, shelf fungi, rune stone & optional sub-cluster.

export const meta = {
    id: 'giant_glowing_mushroom',
    name: 'Giant Glowing Mushroom',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_glow', 'equippable_sockets', 'nature_landmark'],
    sceneTags: ['mushroom', 'fungi', 'glowing', 'bioluminescent', 'fantasy', 'elven', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_mycelium', options: ['azure_mycelium', 'amethyst_spore', 'amber_lantern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.0, max: 5.4, step: 0.3 },
        capSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasSubClusterAndSpores: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Azure Mycelium Hero',
            values: { colorway: 'azure_mycelium', accentColor: '', trunkHeight: 4.2, capSpread: 1.0, hasSubClusterAndSpores: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Forest Toadstool',
            values: { colorway: 'azure_mycelium', accentColor: '', trunkHeight: 3.0, capSpread: 0.8, hasSubClusterAndSpores: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Amethyst Canopy',
            values: { colorway: 'amethyst_spore', accentColor: '', trunkHeight: 5.4, capSpread: 1.25, hasSubClusterAndSpores: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Biolume Bloom',
            values: { colorway: 'azure_mycelium', accentColor: '#00E5FF', trunkHeight: 4.5, capSpread: 1.05, hasSubClusterAndSpores: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Amber Parasol',
            values: { colorway: 'amber_lantern', accentColor: '#FF9E2C', trunkHeight: 3.6, capSpread: 1.2, hasSubClusterAndSpores: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['elven_crystal_lantern', 'bioluminescent_fern_cluster', 'glowing_spore_shrine', 'ancient_moss_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_mycelium', 'amethyst_spore', 'amber_lantern'], 'azure_mycelium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.0, 5.4, 4.2);
    const capSpread = clamp(options.capSpread, 0.8, 1.25, 1.0);
    const hasSubClusterAndSpores = options.hasSubClusterAndSpores !== undefined ? Boolean(options.hasSubClusterAndSpores) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, capSpread, hasSubClusterAndSpores, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_mycelium: {
            cap: '#1D5E96', capGill: '#A9E6F5', stem: '#F1E8D8', ring: '#D9E5EC',
            moss: '#3F8E5B', soil: '#5A4A3E', stone: '#6E7A85',
            glow: '#00E5FF', crystal: '#6EF2FF', fernBase: '#276B45', fernTip: '#63D6A4'
        },
        amethyst_spore: {
            cap: '#6C2F8C', capGill: '#E6B8F5', stem: '#F2E7E4', ring: '#DFC7E8',
            moss: '#3B7A62', soil: '#52434C', stone: '#706C80',
            glow: '#FF4FD8', crystal: '#E09EFF', fernBase: '#2D6056', fernTip: '#9A84E8'
        },
        amber_lantern: {
            cap: '#B34329', capGill: '#FFE0A3', stem: '#F5EAD6', ring: '#EAD7B7',
            moss: '#528A42', soil: '#5E4938', stone: '#78756E',
            glow: '#FF9E2C', crystal: '#FFD27A', fernBase: '#3A6B33', fernTip: '#B8C94B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_mycelium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthR: 1.92 * S,
        plinthH: 0.34 * S,
        stemBotY: 0.16 * S,
        stemH: trunkHeight * 0.74 * S,
        rStemBase: 0.42 * S,
        rStemMid: 0.28 * S,
        rStemTop: 0.36 * S,
        rCap: 1.62 * capSpread * S,
        capH: 1.18 * (0.88 + capSpread * 0.12) * S,
        capLeanX: 0.26 * S,
        capLeanZ: 0.12 * S,
        hasSubClusterAndSpores: hasSubClusterAndSpores ? 1 : 0
    });

    const matSoil = makeMat('mat_mush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_mush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matMoss = makeMat('mat_mush_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoMode: 'warm'
    });
    const matStem = makeMat('mat_mush_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.48, metalness: 0.03, microKind: 'bark', aoMode: 'warm', aoBottom: 0.72
    });
    const matRing = makeMat('mat_mush_ring', 'cloth_accent', {
        color: pal.ring, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCap = makeMat('mat_mush_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.36, metalness: 0.06, clearcoat: 0.34, clearcoatRoughness: 0.26, aoMode: 'cool'
    });
    const matGill = makeMat('mat_mush_gill', 'secondary_trim', {
        color: pal.capGill, roughness: 0.42, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42,
        nightUseAccent: true
    });
    const matGlow = makeMat('mat_mush_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_mush_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.86, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: pal.fernBase, tipColor: pal.fernTip });
    const matFern = makeMat('mat_mush_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.76, metalness: 0.02, aoBottom: 0.52
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.86, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_mycelium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mush_cap) matByName.mat_mush_cap.color.set(p.cap);
        if (matByName.mat_mush_gill) {
            matByName.mat_mush_gill.color.set(p.capGill);
            setDayEmissive(matByName.mat_mush_gill, g, 0.08);
            setNightEmissive(matByName.mat_mush_gill, g, 0.42);
        }
        if (matByName.mat_mush_stem) matByName.mat_mush_stem.color.set(p.stem);
        if (matByName.mat_mush_ring) matByName.mat_mush_ring.color.set(p.ring);
        if (matByName.mat_mush_moss) matByName.mat_mush_moss.color.set(p.moss);
        if (matByName.mat_mush_soil) matByName.mat_mush_soil.color.set(p.soil);
        if (matByName.mat_mush_stone) matByName.mat_mush_stone.color.set(p.stone);
        if (matByName.mat_mush_glow) {
            matByName.mat_mush_glow.color.set(g);
            setDayEmissive(matByName.mat_mush_glow, g, 0.42);
            setNightEmissive(matByName.mat_mush_glow, g, 1.85);
        }
        if (matByName.mat_mush_crystal) {
            matByName.mat_mush_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_mush_crystal, g, 0.18);
            setNightEmissive(matByName.mat_mush_crystal, g, 0.95);
        }
    });

    // 1. Grounded Mossy Diorama Plinth (watertight closed lathe, bottom strictly at y = 0)
    const plinthPairs = [
        [0, 0],
        [L.plinthR * 0.94, 0],
        [L.plinthR, L.plinthH * 0.28],
        [L.plinthR * 0.95, L.plinthH * 0.68],
        [L.plinthR * 0.76, L.plinthH * 0.94],
        [L.plinthR * 0.36, L.plinthH],
        [0, L.plinthH * 1.02]
    ];
    const plinthMesh = markNamedPart(makeMesh('mushroom_plinth_mound', makeLatheProfile(plinthPairs, lodSeg(24, 16), [1.04, 1, 0.96]), matSoil));
    animGroup.add(plinthMesh);

    const mossGeo = makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.45, scaleY: 0.34, scaleZ: 1.2 });
    const mossSpots = [
        [0.62 * S, L.plinthH * 0.82, 0.56 * S, 0.95, 0.3],
        [-0.78 * S, L.plinthH * 0.80, 0.42 * S, 1.05, -0.5],
        [-0.44 * S, L.plinthH * 0.82, -0.78 * S, 0.92, 1.2],
        [0.72 * S, L.plinthH * 0.80, -0.54 * S, 0.88, -1.1]
    ];
    for (const [mi, [mx, my, mz, ms, mrot]] of mossSpots.entries()) {
        const mossPad = makeMesh(`plinth_moss_pad_${mi + 1}`, mossGeo, matMoss);
        mossPad.position.set(mx, my, mz);
        mossPad.scale.setScalar(ms);
        mossPad.rotation.y = mrot;
        animGroup.add(mossPad);
    }
    mossGeo.dispose();

    // Organic chiseled boulders via makeImplicitBlob + makeFaceted seated cleanly inside plinth
    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], r: 0.34 * S },
        { op: 'add', pos: [0.22 * S, 0.14 * S, 0.08 * S], r: 0.24 * S },
        { op: 'add', pos: [-0.18 * S, 0.12 * S, -0.10 * S], r: 0.22 * S },
        { op: 'sub', pos: [0.06 * S, 0.34 * S, 0.24 * S], r: 0.12 * S }
    ], { resolution: 14, blend: 0.12 * S, noiseAmp: 0.025 * S, seed: 19 })));
    const heroRock = markNamedPart(makeMesh('plinth_moss_boulder_1', heroRockGeo, matStone));
    heroRock.position.set(-1.08 * S, L.plinthH * 0.46, -0.68 * S);
    heroRock.rotation.y = 0.65;
    animGroup.add(heroRock);

    const smallRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 41 })));
    for (const [ri, [rx, rz, rs, rrot]] of [
        [0.98 * S, -0.82 * S, 0.92, 0.4],
        [-0.32 * S, 1.18 * S, 0.78, -0.8]
    ].entries()) {
        const rock = makeMesh(`plinth_stone_${ri + 1}`, smallRockGeo, matStone);
        rock.position.set(rx, L.plinthH * 0.62, rz);
        rock.scale.setScalar(rs);
        rock.rotation.set(0.06 * (ri === 0 ? 1 : -1), rrot, 0.05);
        animGroup.add(rock);
    }
    smallRockGeo.dispose();

    // 2. Hero Curved Mushroom Stem & Flared Root Buttresses
    const evalStemCenter = (t) => {
        const y = L.stemBotY + t * L.stemH;
        const x = Math.sin(t * Math.PI * 0.82) * L.capLeanX;
        const z = Math.sin(t * Math.PI * 1.05) * L.capLeanZ;
        return [x, y, z];
    };
    const evalStemRadius = (t) => {
        const rootFlare = Math.pow(Math.max(0, 1 - t * 3.2), 2) * 0.24 * S;
        const capFlare = Math.pow(Math.max(0, (t - 0.72) / 0.28), 2) * 0.14 * S;
        const waist = L.rStemBase * (1 - t) + L.rStemTop * t - Math.sin(t * Math.PI) * (L.rStemBase - L.rStemMid) * 0.82;
        return waist + rootFlare + capFlare;
    };

    const stemPts = [];
    const stemRadii = [];
    const stemSamples = 12;
    for (let i = 0; i <= stemSamples; i++) {
        const t = i / stemSamples;
        stemPts.push(evalStemCenter(t));
        stemRadii.push(evalStemRadius(t));
    }
    const stemMesh = markNamedPart(makeMesh('mushroom_hero_stem', makeTaperedTube(stemPts, stemRadii, lodSeg(18, 12), lodSeg(14, 10), { capEnds: true }), matStem));
    animGroup.add(stemMesh);

    // 5 Flared Root Buttresses radiating into the mossy plinth
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.18;
        const c0 = evalStemCenter(0.14);
        const rStart = evalStemRadius(0.14) * 0.65;
        const rMid = L.rStemBase * 1.55;
        const rEnd = L.rStemBase * 2.25;
        const rootPts = [
            [c0[0] + Math.cos(ang) * rStart, c0[1] + 0.12 * S, c0[2] + Math.sin(ang) * rStart],
            [c0[0] + Math.cos(ang) * rMid, L.plinthH * 0.96, c0[2] + Math.sin(ang) * rMid],
            [c0[0] + Math.cos(ang) * rEnd, L.plinthH * 0.45, c0[2] + Math.sin(ang) * rEnd]
        ];
        const rootMesh = makeMesh(`stem_root_buttress_${i + 1}`, makeTaperedTube(rootPts, [0.15 * S, 0.11 * S, 0.045 * S], 8, 8, { capEnds: true }), matStem);
        animGroup.add(rootMesh);
    }

    // Ruffled Annulus Collar Veil around upper stem
    const ringT = 0.72;
    const ringPos = evalStemCenter(ringT);
    const rRingInner = evalStemRadius(ringT) * 0.86;
    const rRingOuter = evalStemRadius(ringT) * 1.72;
    const ringPairs = [
        [rRingInner, 0.16 * S],
        [rRingInner * 1.18, 0.18 * S],
        [rRingOuter * 0.92, 0.02 * S],
        [rRingOuter, -0.14 * S],
        [rRingOuter * 0.88, -0.19 * S],
        [rRingInner * 1.05, -0.02 * S],
        [rRingInner, 0.16 * S]
    ];
    const annulusMesh = markNamedPart(makeMesh('stem_annulus_collar', makeLatheProfile(ringPairs, lodSeg(18, 12)), matRing));
    annulusMesh.position.set(ringPos[0], ringPos[1], ringPos[2]);
    annulusMesh.rotation.set(0.05, 0.2, -0.08);
    animGroup.add(annulusMesh);

    // Helical Bioluminescent Mycelium Vine hugging the curved stem skin
    const vinePts = [];
    const vineRadii = [];
    const vineSamples = 24;
    const rVine = 0.032 * S;
    for (let i = 0; i <= vineSamples; i++) {
        const u = i / vineSamples;
        const t = 0.10 + u * 0.58;
        const c = evalStemCenter(t);
        const rAttach = evalStemRadius(t) + rVine * 0.65;
        const ang = u * Math.PI * 3.4 + 0.5;
        vinePts.push([c[0] + Math.cos(ang) * rAttach, c[1], c[2] + Math.sin(ang) * rAttach]);
        vineRadii.push(rVine * (0.7 + 0.35 * Math.sin(u * Math.PI)));
    }
    const vineMesh = markNamedPart(makeMesh('stem_mycelium_vine', makeTaperedTube(vinePts, vineRadii, 22, 6, { capEnds: true }), matGlow));
    animGroup.add(vineMesh);

    // 3. Asymmetric Bracket Shelf Fungi on back-left flank (strong back-3/4 silhouette)
    const shelfGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.35, scaleY: 0.28, scaleZ: 1.15 });
    const shelfConfigs = [
        [0.36, Math.PI * 1.18, 0.92],
        [0.45, Math.PI * 1.34, 1.08],
        [0.54, Math.PI * 1.08, 0.78]
    ];
    for (const [si, [st, sang, sScale]] of shelfConfigs.entries()) {
        const sc = evalStemCenter(st);
        const rAttach = evalStemRadius(st) - 0.05 * S;
        const shelf = makeMesh(`stem_shelf_fungus_${si + 1}`, shelfGeo, matCap);
        shelf.position.set(sc[0] + Math.cos(sang) * rAttach, sc[1], sc[2] + Math.sin(sang) * rAttach);
        shelf.scale.setScalar(sScale);
        shelf.rotation.set(0.08, -sang, -0.06);
        animGroup.add(shelf);
    }
    shelfGeo.dispose();

    // 4. Hero Sculpted Giant Mushroom Cap + Radial Gill Ribs + Flush Glowing Spots
    const capTopCenter = evalStemCenter(1.0);
    const capGroup = makeGroup('hero_cap_assembly');
    capGroup.position.set(capTopCenter[0], capTopCenter[1] - 0.20 * S, capTopCenter[2]);
    capGroup.rotation.set(0.06, 0, -0.09);
    animGroup.add(capGroup);

    const evalCapDome = (u) => {
        const theta = u * Math.PI * 0.5;
        const r = L.rCap * Math.sin(theta) * (1 + 0.07 * Math.sin(u * Math.PI));
        const y = L.capH * Math.pow(Math.cos(theta), 0.78) + 0.09 * L.capH * Math.sin(theta);
        return [r, y];
    };

    const capPairs = [];
    const capSteps = 12;
    for (let i = 0; i <= capSteps; i++) {
        capPairs.push(evalCapDome(i / capSteps));
    }
    // Thick rolled vinyl rim & recessed underside pocket (watertight closed)
    capPairs.push([L.rCap * 1.02, 0.04 * L.capH]);
    capPairs.push([L.rCap * 0.96, -0.02 * L.capH]);
    capPairs.push([L.rCap * 0.85, 0.03 * L.capH]);
    capPairs.push([L.rCap * 0.45, 0.24 * L.capH]);
    capPairs.push([0, 0.28 * L.capH]);

    const capMesh = markNamedPart(makeMesh('mushroom_hero_cap', makeLatheProfile(capPairs, lodSeg(26, 16)), matCap));
    capGroup.add(capMesh);

    // Recessed Luminous Under-Cap Gill Plate
    const gillPairs = [
        [0, 0.06 * L.capH],
        [L.rCap * 0.82, 0.02 * L.capH],
        [L.rCap * 0.84, 0.06 * L.capH],
        [L.rCap * 0.42, 0.24 * L.capH],
        [0, 0.26 * L.capH]
    ];
    const gillPlate = markNamedPart(makeMesh('mushroom_gill_plate', makeLatheProfile(gillPairs, lodSeg(20, 14)), matGill));
    capGroup.add(gillPlate);

    // 12 Radial Sculpted Gill Fins embedded into underside
    const finLen = L.rCap * 0.62;
    const finGeo = makeRoundedBox(0.042 * S, 0.14 * S, finLen, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rMidFin = L.rCap * 0.48;
        const fin = makeMesh(`cap_gill_fin_${i + 1}`, finGeo, matGill);
        fin.position.set(Math.sin(ang) * rMidFin, 0.10 * L.capH, Math.cos(ang) * rMidFin);
        fin.rotation.y = ang;
        capGroup.add(fin);
    }
    finGeo.dispose();

    // 12 Flush-Mounted Glowing Cap Spots evaluated analytically on the cap dome (full 360° coverage)
    const spotGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0 });
    const upVec = new THREE.Vector3(0, 1, 0);
    const spotDefs = [
        [0.24, 0.4, 1.15], [0.28, 2.45, 0.95], [0.26, 4.55, 1.05],
        [0.54, 0.05, 1.25], [0.56, 1.32, 0.90], [0.52, 2.68, 1.12], [0.58, 3.85, 0.96], [0.54, 5.12, 1.18],
        [0.78, 0.68, 0.85], [0.80, 2.02, 0.92], [0.76, 3.35, 0.82], [0.79, 4.65, 0.88]
    ];
    for (const [si, [u, ang, sScale]] of spotDefs.entries()) {
        const [r0, y0] = evalCapDome(u);
        const [rA, yA] = evalCapDome(Math.max(0.02, u - 0.02));
        const [rB, yB] = evalCapDome(Math.min(0.98, u + 0.02));
        const dr = rB - rA;
        const dy = yB - yA;
        const tLen = Math.hypot(dr, dy) || 1;
        const nR = -dy / tLen;
        const nY = dr / tLen;
        const nVec = new THREE.Vector3(Math.cos(ang) * nR, nY, Math.sin(ang) * nR).normalize();
        const embed = 0.022 * S;
        const spot = makeMesh(`cap_glow_spot_${si + 1}`, spotGeo, matGlow);
        spot.position.set(
            Math.cos(ang) * r0 - nVec.x * embed,
            y0 - nVec.y * embed,
            Math.sin(ang) * r0 - nVec.z * embed
        );
        spot.quaternion.setFromUnitVectors(upVec, nVec);
        spot.scale.setScalar(sScale * (0.85 + capSpread * 0.15));
        capGroup.add(spot);
    }
    spotGeo.dispose();

    // 5. Ancient Elven Rune Stone + 512px Filigree Decal (clamped cleanly inside front-right plinth)
    const runeStoneW = 0.56 * S, runeStoneH = 0.78 * S, runeStoneD = 0.34 * S;
    const runeStone = markNamedPart(makeMesh('elven_rune_monolith', bakeConvexEdgeHighlight(makeRoundedBox(runeStoneW, runeStoneH, runeStoneD, 0.06 * S, 2, 2.45, 0.86)), matStone));
    runeStone.position.set(0.94 * S, L.plinthH * 0.72 + runeStoneH * 0.5 - 0.08 * S, 0.78 * S);
    runeStone.rotation.set(0.04, -0.42, -0.05);
    animGroup.add(runeStone);

    const elvenDecalMat = makeCanvasDecal('mat_elven_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stone, primaryColor: glowHex, accentColor: '#FFF6E5', transparentBg: true
        });
    }, {
        width: 512, height: 512, roughness: 0.26, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('elven_monolith_rune_decal', runeStone, elvenDecalMat, [0.34 * S, 0.44 * S], {
        face: '+z', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Grounded Understory Fern Clumps (strictly within plinth)
    const fernPositions = [
        [0.36 * S, L.plinthH * 0.86, 1.06 * S, 0.85],
        [-1.12 * S, L.plinthH * 0.78, 0.22 * S, 0.95],
        [1.18 * S, L.plinthH * 0.76, -0.18 * S, 0.82],
        [-0.12 * S, L.plinthH * 0.82, -1.16 * S, 0.90]
    ];
    for (const [fi, [fx, fy, fz, fs]] of fernPositions.entries()) {
        const clump = makeGroundFoliageClump(`understory_fern_${fi + 1}`, matFern, {
            blades: 6, width: 0.34 * S * fs, height: 0.48 * S * fs, tiltDeg: 36
        });
        clump.position.set(fx, fy, fz);
        clump.rotation.y = fi * 1.4 + 0.3;
        animGroup.add(clump);
    }

    // 7. Structure Toggle: Companion Baby Mushrooms, Bioluminescent Crystals & Hanging Spore Tendrils
    if (hasSubClusterAndSpores) {
        const babyConfigs = [
            { tag: 'l', bx: -0.92 * S, bz: 0.74 * S, h: 1.28 * S, rCapB: 0.62 * S, capHB: 0.48 * S, leanX: -0.22 * S, leanZ: 0.16 * S, rotZ: 0.18 },
            { tag: 'r', bx: 0.86 * S, bz: -0.68 * S, h: 0.96 * S, rCapB: 0.46 * S, capHB: 0.36 * S, leanX: 0.18 * S, leanZ: -0.14 * S, rotZ: -0.16 }
        ];
        const babySpotGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.35, scaleZ: 1.0 });

        for (const cfg of babyConfigs) {
            const bPts = [
                [cfg.bx, L.plinthH * 0.62, cfg.bz],
                [cfg.bx + cfg.leanX * 0.55, L.plinthH * 0.62 + cfg.h * 0.52, cfg.bz + cfg.leanZ * 0.55],
                [cfg.bx + cfg.leanX, L.plinthH * 0.62 + cfg.h, cfg.bz + cfg.leanZ]
            ];
            const bStem = markNamedPart(makeMesh(`baby_mushroom_stem_${cfg.tag}`, makeTaperedTube(bPts, [0.16 * S, 0.11 * S, 0.13 * S], 10, 10, { capEnds: true }), matStem));
            animGroup.add(bStem);

            const bCapGroup = makeGroup(`baby_cap_group_${cfg.tag}`);
            bCapGroup.position.set(bPts[2][0], bPts[2][1] - 0.08 * S, bPts[2][2]);
            bCapGroup.rotation.set(cfg.leanZ * 0.4, 0, cfg.rotZ);
            animGroup.add(bCapGroup);

            const bCapPairs = [
                [0, cfg.capHB],
                [cfg.rCapB * 0.48, cfg.capHB * 0.86],
                [cfg.rCapB * 0.88, cfg.capHB * 0.46],
                [cfg.rCapB, cfg.capHB * 0.08],
                [cfg.rCapB * 0.88, 0],
                [cfg.rCapB * 0.36, cfg.capHB * 0.20],
                [0, cfg.capHB * 0.22]
            ];
            const bCap = markNamedPart(makeMesh(`baby_mushroom_cap_${cfg.tag}`, makeLatheProfile(bCapPairs, lodSeg(16, 12)), matCap));
            bCapGroup.add(bCap);

            const bGillPairs = [
                [0, cfg.capHB * 0.05],
                [cfg.rCapB * 0.80, cfg.capHB * 0.02],
                [cfg.rCapB * 0.34, cfg.capHB * 0.18],
                [0, cfg.capHB * 0.20]
            ];
            const bGill = makeMesh(`baby_mushroom_gill_${cfg.tag}`, makeLatheProfile(bGillPairs, lodSeg(14, 10)), matGill);
            bCapGroup.add(bGill);

            for (let k = 0; k < 4; k++) {
                const a = k * Math.PI * 0.5 + 0.4;
                const spot = makeMesh(`baby_spot_${cfg.tag}_${k + 1}`, babySpotGeo, matGlow);
                spot.position.set(Math.cos(a) * cfg.rCapB * 0.56, cfg.capHB * 0.68, Math.sin(a) * cfg.rCapB * 0.56);
                const nv = new THREE.Vector3(Math.cos(a) * 0.55, 0.82, Math.sin(a) * 0.55).normalize();
                spot.quaternion.setFromUnitVectors(upVec, nv);
                spot.scale.setScalar(cfg.rCapB / (0.58 * S));
                bCapGroup.add(spot);
            }
        }
        babySpotGeo.dispose();

        // 3 Faceted Bioluminescent Crystal Shards nestled around roots
        const crystalGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.11 * S, 0.02 * S], [0.13 * S, 0.34 * S], [0.09 * S, 0.52 * S], [0, 0.66 * S]
        ], 6));
        const crystalSpecs = [
            [-0.48 * S, 0.66 * S, 0.92, 0.18, 0.22, -0.15],
            [-0.64 * S, 0.56 * S, 0.66, -0.14, 0.85, 0.24],
            [0.64 * S, 0.38 * S, 0.78, 0.12, -0.60, -0.20]
        ];
        for (const [ci, [cx, cz, cs, rx, ry, rz]] of crystalSpecs.entries()) {
            const crys = makeMesh(`biolum_crystal_${ci + 1}`, crystalGeo, matCrystal);
            crys.position.set(cx, L.plinthH * 0.72, cz);
            crys.scale.setScalar(cs);
            crys.rotation.set(rx, ry, rz);
            animGroup.add(crys);
        }
        crystalGeo.dispose();

        // 4 Hanging Bioluminescent Spore Tendrils suspended beneath hero cap rim
        const bulbGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85 });
        const tendrilSpecs = [
            [0.35, 0.56 * S],
            [1.92, 0.44 * S],
            [3.65, 0.52 * S],
            [5.18, 0.48 * S]
        ];
        for (const [ti, [tang, tLen]] of tendrilSpecs.entries()) {
            const rx = Math.cos(tang) * L.rCap * 0.86;
            const rz = Math.sin(tang) * L.rCap * 0.86;
            const tPts = [
                [rx, 0.05 * L.capH, rz],
                [rx * 1.02, -tLen * 0.52, rz * 1.02],
                [rx * 1.01, -tLen, rz * 1.01]
            ];
            const tCord = makeMesh(`cap_spore_tendril_${ti + 1}`, makeTaperedTube(tPts, [0.022 * S, 0.015 * S, 0.012 * S], 6, 6, { capEnds: true }), matRing);
            const tBulb = makeMesh(`cap_spore_bulb_${ti + 1}`, bulbGeo, matGlow);
            tBulb.position.set(tPts[2][0], tPts[2][1] - 0.04 * S, tPts[2][2]);
            capGroup.add(tCord, tBulb);
        }
        bulbGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthR * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [capTopCenter[0], capTopCenter[1] - 0.20 * S + L.capH, capTopCenter[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_mushroom_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(stemMesh, { name: 'col_mushroom_stem', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(capMesh, { name: 'col_mushroom_cap', type: 'box', parentNode: animGroup, layer: 'foliage' });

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