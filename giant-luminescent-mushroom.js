// Asset: giant_luminescent_mushroom | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted bioluminescent vinyl_chibi mushroom diorama with curved stem, radiating gills, and spore cluster.
export const meta = {
    id: 'giant_luminescent_mushroom',
    name: 'Giant Luminescent Mushroom',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_glow', 'equippable_sockets', 'night_glow'],
    sceneTags: ['mushroom', 'fungi', 'bioluminescent', 'giant', 'fantasy', 'elven', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_mycelium', options: ['azure_mycelium', 'violet_spores', 'amber_ambergris'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.6, step: 0.3 },
        capSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasSatelliteCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Mycelium', values: { colorway: 'azure_mycelium', accentColor: '', stemHeight: 3.6, capSpread: 1.0, hasSatelliteCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'azure_mycelium', accentColor: '', stemHeight: 2.8, capSpread: 0.85, hasSatelliteCluster: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Violet Spire', values: { colorway: 'violet_spores', accentColor: '', stemHeight: 4.6, capSpread: 1.2, hasSatelliteCluster: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Biolume', values: { colorway: 'azure_mycelium', accentColor: '#00E5FF', stemHeight: 3.9, capSpread: 1.05, hasSatelliteCluster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Amber Parasol', values: { colorway: 'amber_ambergris', accentColor: '#FF9E2C', stemHeight: 3.1, capSpread: 1.25, hasSatelliteCluster: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_crystal_lantern', 'enchanted_moss_boulder', 'fairy_ring_shrine', 'bioluminescent_fern_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeFoliageAlphaTexture, makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_mycelium', 'violet_spores', 'amber_ambergris'], 'azure_mycelium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 2.8, 4.6, 3.6);
    const capSpread = clamp(options.capSpread, 0.8, 1.25, 1.0);
    const hasSatelliteCluster = options.hasSatelliteCluster !== undefined ? Boolean(options.hasSatelliteCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, capSpread, hasSatelliteCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_mycelium: {
            cap: '#2458A8', stem: '#E8DFD2', veil: '#B6C9E0', moss: '#3B8C5A',
            soil: '#5E4B3C', stone: '#6E7784', glow: '#00E5FF', crystal: '#6EF2FF', fernTip: '#56D89A'
        },
        violet_spores: {
            cap: '#6B3494', stem: '#EAE0E8', veil: '#CFAFD8', moss: '#367D62',
            soil: '#574648', stone: '#6C687A', glow: '#FF4FD8', crystal: '#FF9AE8', fernTip: '#64C8A2'
        },
        amber_ambergris: {
            cap: '#B84A24', stem: '#F0E4CC', veil: '#E2C28E', moss: '#4E8E46',
            soil: '#634A34', stone: '#787268', glow: '#FFAE2E', crystal: '#FFD27A', fernTip: '#84C652'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_mycelium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.34 * S,
        rPlinth: 1.82 * S,
        stemH: stemHeight * S,
        rStemBase: 0.44 * S,
        rStemMid: 0.29 * S,
        rStemTop: 0.34 * S,
        stemLeanX: -0.14 * S,
        stemLeanZ: 0.08 * S,
        rCap: 1.56 * capSpread * S,
        capH: 1.12 * (0.9 + 0.1 * capSpread) * S,
        capTiltZ: 0.09,
        capTiltX: 0.06,
        hasSatelliteCluster: hasSatelliteCluster ? 1 : 0
    });

    const capBaseY = L.plinthH + L.stemH - 0.10 * S;
    const capCenterX = L.stemLeanX;
    const capCenterZ = L.stemLeanZ;

    const matSoil = makeMat('mat_mush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_mush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone'
    });
    const matMoss = makeMat('mat_mush_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matStem = makeMat('mat_mush_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.68, metalness: 0.02, microKind: 'bark', aoBottom: 0.52, aoTop: 1.0
    });
    const matVeil = makeMat('mat_mush_veil', 'secondary_trim', {
        color: pal.veil, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matCap = makeMat('mat_mush_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.42, metalness: 0.06, surfaceFinish: 'satin', aoBottom: 0.62, aoTop: 1.04
    });
    const matCrystal = makeMat('mat_mush_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matGlow = makeMat('mat_mush_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.78, 1.22] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', { baseColor: pal.moss, tipColor: pal.fernTip, seed: 41 });
    const matFoliage = makeMat('mat_mush_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, roughness: 0.78, metalness: 0.02, side: THREE.DoubleSide
    });

    const runeDecalMat = makeCanvasDecal('mat_mush_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#3E4852', primaryColor: glowHex, accentColor: '#E6F7FF'
        });
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_mycelium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mush_cap) matByName.mat_mush_cap.color.set(p.cap);
        if (matByName.mat_mush_stem) matByName.mat_mush_stem.color.set(p.stem);
        if (matByName.mat_mush_veil) matByName.mat_mush_veil.color.set(p.veil);
        if (matByName.mat_mush_moss) matByName.mat_mush_moss.color.set(p.moss);
        if (matByName.mat_mush_soil) matByName.mat_mush_soil.color.set(p.soil);
        if (matByName.mat_mush_stone) matByName.mat_mush_stone.color.set(p.stone);
        if (matByName.mat_mush_crystal) {
            matByName.mat_mush_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_mush_crystal, g, 0.14);
            setNightEmissive(matByName.mat_mush_crystal, g, 0.65);
        }
        if (matByName.mat_mush_glow) {
            matByName.mat_mush_glow.color.set(g);
            setDayEmissive(matByName.mat_mush_glow, g, 0.36);
            setNightEmissive(matByName.mat_mush_glow, g, 1.55);
        }
        if (matByName.mat_mush_rune_decal) {
            setDayEmissive(matByName.mat_mush_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_mush_rune_decal, g, 0.95);
        }
    });

    const evalStemCenter = (t) => {
        const y = L.plinthH * 0.55 + t * (capBaseY + 0.12 * S - L.plinthH * 0.55);
        const swayX = Math.sin(t * Math.PI) * 0.22 * S + t * L.stemLeanX;
        const swayZ = -Math.sin(t * Math.PI * 0.85) * 0.12 * S + t * L.stemLeanZ;
        return [swayX, y, swayZ];
    };

    const evalStemRadius = (t) => {
        if (t < 0.35) {
            const u = t / 0.35;
            return L.rStemBase * (1 - u) + L.rStemMid * u;
        }
        const u = (t - 0.35) / 0.65;
        return L.rStemMid * (1 - u) + L.rStemTop * u;
    };

    const moundProfile = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, 0.08 * S],
        [L.rPlinth * 0.96, 0.19 * S],
        [L.rPlinth * 0.78, L.plinthH * 0.86],
        [L.rPlinth * 0.45, L.plinthH],
        [0, L.plinthH + 0.02 * S]
    ];
    const moundMesh = markNamedPart(makeMesh('mushroom_mound_base', makeLatheProfile(moundProfile, 24), matSoil));
    animGroup.add(moundMesh);

    const mossCapProfile = [
        [0, L.plinthH * 0.62],
        [L.rPlinth * 0.84, L.plinthH * 0.66],
        [L.rPlinth * 0.80, L.plinthH * 0.88],
        [L.rPlinth * 0.50, L.plinthH + 0.04 * S],
        [0, L.plinthH + 0.06 * S]
    ];
    const mossLayer = makeMesh('mushroom_moss_blanket', makeLatheProfile(mossCapProfile, 22), matMoss);
    animGroup.add(mossLayer);

    const stoneSpecs = [
        [-1.08, 0.78, 0.30, 1.25, 0.72, 1.05],
        [1.12, 0.64, 0.26, 1.15, 0.68, 0.95],
        [-0.95, -0.92, 0.32, 1.30, 0.76, 1.10],
        [0.86, -1.04, 0.28, 1.20, 0.70, 1.00],
        [0.14, -1.24, 0.24, 1.15, 0.66, 0.95]
    ];
    for (let i = 0; i < stoneSpecs.length; i++) {
        const [sx, sz, rRock, scX, scY, scZ] = stoneSpecs[i];
        const rockGeo = makeSmoothBlob(rRock * S, { wSeg: 8, hSeg: 6, amp: 0.11, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: 11 + i * 7 });
        const rock = makeMesh(`mound_moss_stone_${i + 1}`, rockGeo, matStone);
        rock.position.set(sx * S, L.plinthH * 0.68, sz * S);
        rock.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(rock);
    }

    const runeTablet = markNamedPart(makeMesh('elven_rune_stone', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.66 * S, 0.22 * S, 0.06 * S, 2, 2.4, 0.86)), matStone));
    runeTablet.position.set(-0.56 * S, L.plinthH + 0.26 * S, 0.92 * S);
    runeTablet.rotation.set(-0.10, -0.34, 0.05);
    animGroup.add(runeTablet);
    mountSurfaceDecal('elven_rune_medallion', runeTablet, runeDecalMat, [0.36 * S, 0.36 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, offsetUV: [0, 0.03 * S], parent: animGroup
    });

    const fernSpots = [
        [0.62, 1.02, 0.52, 0.46],
        [-1.18, 0.12, 0.56, 0.48],
        [1.18, -0.26, 0.50, 0.44],
        [-0.36, -1.16, 0.54, 0.46]
    ];
    for (let i = 0; i < fernSpots.length; i++) {
        const [fx, fz, fw, fh] = fernSpots[i];
        const fern = makeGroundFoliageClump(`understory_fern_${i + 1}`, matFoliage, {
            blades: 6, width: fw * S, height: fh * S, tiltDeg: 38
        });
        fern.position.set(fx * S, L.plinthH * 0.78, fz * S);
        fern.rotation.y = i * 1.45;
        animGroup.add(fern);
    }

    const stemPts = [];
    const stemRadii = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        stemPts.push(evalStemCenter(t));
        stemRadii.push(evalStemRadius(t));
    }
    const stemMesh = markNamedPart(makeMesh('main_mushroom_stem', makeTaperedTube(stemPts, stemRadii, 18, 12, { capEnds: true }), matStem));
    animGroup.add(stemMesh);

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.25;
        const rLen = (0.86 + (i % 2) * 0.14) * S;
        const rootPts = [
            [Math.cos(ang) * L.rStemBase * 0.52, L.plinthH + 0.56 * S, Math.sin(ang) * L.rStemBase * 0.52],
            [Math.cos(ang) * L.rStemBase * 1.15, L.plinthH + 0.26 * S, Math.sin(ang) * L.rStemBase * 1.15],
            [Math.cos(ang) * (L.rStemBase + rLen * 0.55), L.plinthH + 0.04 * S, Math.sin(ang) * (L.rStemBase + rLen * 0.55)],
            [Math.cos(ang) * (L.rStemBase + rLen), L.plinthH * 0.45, Math.sin(ang) * (L.rStemBase + rLen)]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.16 * S, 0.13 * S, 0.09 * S, 0.045 * S], 10, 8, { capEnds: true });
        animGroup.add(makeMesh(`mycelium_root_${i + 1}`, rootGeo, matStem));
    }

    const annPos = evalStemCenter(0.68);
    const rAnn = evalStemRadius(0.68);
    const annProfile = [
        [0, -0.06 * S],
        [rAnn * 0.85, -0.06 * S],
        [rAnn * 1.48, -0.14 * S],
        [rAnn * 1.62, -0.05 * S],
        [rAnn * 1.24, 0.08 * S],
        [rAnn * 0.85, 0.12 * S],
        [0, 0.12 * S]
    ];
    const annulusMesh = markNamedPart(makeMesh('stem_annulus_skirt', makeLatheProfile(annProfile, 22), matVeil));
    annulusMesh.position.set(annPos[0], annPos[1], annPos[2]);
    annulusMesh.rotation.set(0.05, 0, 0.07);
    animGroup.add(annulusMesh);

    const vinePts = [];
    const vineSamples = 22;
    for (let i = 0; i <= vineSamples; i++) {
        const u = i / vineSamples;
        const t = 0.06 + u * 0.80;
        const c = evalStemCenter(t);
        const rLocal = evalStemRadius(t) + 0.016 * S;
        const theta = u * Math.PI * 3.2 + 0.5;
        vinePts.push([c[0] + Math.cos(theta) * rLocal, c[1], c[2] + Math.sin(theta) * rLocal]);
    }
    const vineMesh = markNamedPart(makeMesh('stem_mycelium_vine', makeTaperedTube(vinePts, [0.026 * S, 0.032 * S, 0.028 * S, 0.018 * S], 24, 6, { capEnds: true }), matGlow));
    animGroup.add(vineMesh);

    const shelfSpecs = [
        { t: 0.30, ang: 2.35, w: 0.46, d: 0.34, h: 0.10 },
        { t: 0.44, ang: 2.85, w: 0.38, d: 0.28, h: 0.09 },
        { t: 0.56, ang: 1.95, w: 0.32, d: 0.24, h: 0.08 }
    ];
    for (let i = 0; i < shelfSpecs.length; i++) {
        const sh = shelfSpecs[i];
        const c = evalStemCenter(sh.t);
        const rLocal = evalStemRadius(sh.t);
        const pts2D = [
            [-sh.w * 0.45 * S, -sh.d * 0.35 * S],
            [sh.w * 0.45 * S, -sh.d * 0.35 * S],
            [sh.w * 0.52 * S, sh.d * 0.25 * S],
            [sh.w * 0.24 * S, sh.d * 0.52 * S],
            [-sh.w * 0.24 * S, sh.d * 0.52 * S],
            [-sh.w * 0.52 * S, sh.d * 0.25 * S]
        ];
        const shelfGeo = makeBeveledExtrude(pts2D, sh.h * S, 0.022 * S, { axis: 'y', cornerRadius: 0.06 * S });
        const shelf = makeMesh(`stem_shelf_fungus_${i + 1}`, shelfGeo, matCap);
        shelf.position.set(c[0] + Math.cos(sh.ang) * (rLocal + sh.d * 0.22 * S), c[1], c[2] + Math.sin(sh.ang) * (rLocal + sh.d * 0.22 * S));
        shelf.rotation.set(0.06, -sh.ang + Math.PI * 0.5, 0);
        animGroup.add(shelf);
    }

    const capGroup = new THREE.Group();
    capGroup.name = 'main_cap_assembly';
    capGroup.position.set(capCenterX, capBaseY, capCenterZ);
    capGroup.rotation.set(L.capTiltX, 0, L.capTiltZ);
    animGroup.add(capGroup);

    const capProfile = [
        [0, 0.04 * S],
        [L.rCap * 0.88, -0.02 * S],
        [L.rCap * 1.00, 0.06 * S],
        [L.rCap * 0.97, 0.24 * L.capH],
        [L.rCap * 0.84, 0.54 * L.capH],
        [L.rCap * 0.56, 0.82 * L.capH],
        [L.rCap * 0.24, 0.96 * L.capH],
        [0, L.capH]
    ];
    const mainCapMesh = markNamedPart(makeMesh('main_mushroom_cap', makeLatheProfile(capProfile, 28), matCap));
    capGroup.add(mainCapMesh);

    const gillDiscProfile = [
        [0, -0.06 * S],
        [L.rCap * 0.34, -0.05 * S],
        [L.rCap * 0.86, -0.01 * S],
        [L.rCap * 0.88, 0.04 * S],
        [0, 0.06 * S]
    ];
    const gillDiscMesh = markNamedPart(makeMesh('cap_gill_hymenium', makeLatheProfile(gillDiscProfile, 24), matGlow, false));
    capGroup.add(gillDiscMesh);

    const gillCount = 14;
    const gillLen = L.rCap * 0.62;
    const gillGeo = makeRoundedBox(0.036 * S, 0.08 * S, gillLen, 0.012 * S, 1, 2.4);
    for (let i = 0; i < gillCount; i++) {
        const ang = (i / gillCount) * Math.PI * 2;
        const gill = makeMesh(`cap_gill_fin_${i + 1}`, gillGeo, matVeil, false);
        const rMid = L.rCap * 0.26 + gillLen * 0.5;
        gill.position.set(Math.sin(ang) * rMid, -0.045 * S, Math.cos(ang) * rMid);
        gill.rotation.y = ang;
        capGroup.add(gill);
    }
    gillGeo.dispose();

    const evalCapDome = (elevFrac) => {
        const u = clamp(elevFrac, 0.08, 0.98, 0.5);
        const r = L.rCap * Math.cos(u * Math.PI * 0.5) * (1.02 - 0.04 * u);
        const y = L.capH * Math.pow(Math.sin(u * Math.PI * 0.5), 0.88);
        return { r, y, tilt: (1 - u) * Math.PI * 0.42 };
    };

    const spotCoords = [
        [0.05, 0.88, 0.17],
        [0.45, 0.56, 0.21],
        [1.55, 0.64, 0.16],
        [2.65, 0.52, 0.20],
        [3.80, 0.60, 0.18],
        [4.95, 0.54, 0.19],
        [0.98, 0.30, 0.15],
        [2.15, 0.28, 0.16],
        [3.35, 0.32, 0.14],
        [5.60, 0.30, 0.15]
    ];
    for (let i = 0; i < spotCoords.length; i++) {
        const [ang, elev, rBase] = spotCoords[i];
        const dome = evalCapDome(elev);
        const rSpot = rBase * capSpread * S;
        const spotGeo = makeSmoothBlob(rSpot, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 1.08, scaleY: 0.44, scaleZ: 1.0, seed: 30 + i * 5 });
        const spot = makeMesh(`cap_biolume_spot_${i + 1}`, spotGeo, matGlow, false);
        const rSeat = dome.r - 0.02 * S;
        spot.position.set(Math.cos(ang) * rSeat, dome.y - 0.02 * S, Math.sin(ang) * rSeat);
        spot.rotation.order = 'YXZ';
        spot.rotation.y = -ang + Math.PI * 0.5;
        spot.rotation.x = dome.tilt;
        capGroup.add(spot);
    }

    const addCompanionMushroom = (tag, baseX, baseZ, hSub, rSubCap, leanX, leanZ) => {
        const subPts = [
            [baseX, L.plinthH * 0.60, baseZ],
            [baseX + leanX * 0.42, L.plinthH + hSub * 0.48, baseZ + leanZ * 0.42],
            [baseX + leanX, L.plinthH + hSub, baseZ + leanZ]
        ];
        const rSubStem = rSubCap * 0.24;
        const sMesh = makeMesh(`sub_mush_${tag}_stem`, makeTaperedTube(subPts, [rSubStem * 1.25, rSubStem * 0.85, rSubStem * 0.95], 12, 8, { capEnds: true }), matStem);
        animGroup.add(sMesh);

        const cGrp = new THREE.Group();
        cGrp.name = `sub_mush_${tag}_cap_grp`;
        cGrp.position.set(baseX + leanX, L.plinthH + hSub - 0.04 * S, baseZ + leanZ);
        cGrp.rotation.set(leanZ * 0.45, 0, -leanX * 0.45);
        animGroup.add(cGrp);

        const hSubCap = rSubCap * 0.78;
        const cProf = [
            [0, 0.02 * S],
            [rSubCap * 0.90, -0.01 * S],
            [rSubCap, 0.08 * hSubCap],
            [rSubCap * 0.82, 0.55 * hSubCap],
            [rSubCap * 0.42, 0.88 * hSubCap],
            [0, hSubCap]
        ];
        cGrp.add(makeMesh(`sub_mush_${tag}_cap`, makeLatheProfile(cProf, 18), matCap));

        const gProf = [
            [0, -0.03 * S],
            [rSubCap * 0.82, -0.005 * S],
            [rSubCap * 0.84, 0.02 * S],
            [0, 0.03 * S]
        ];
        cGrp.add(makeMesh(`sub_mush_${tag}_gills`, makeLatheProfile(gProf, 16), matGlow, false));

        for (let k = 0; k < 3; k++) {
            const a = k * 2.1 + 0.4;
            const spGeo = makeSmoothBlob(rSubCap * 0.16, { wSeg: 7, hSeg: 5, amp: 0.06, scaleY: 0.45, seed: 70 + k * 9 });
            const sp = makeMesh(`sub_mush_${tag}_spot_${k + 1}`, spGeo, matGlow, false);
            sp.position.set(Math.cos(a) * rSubCap * 0.56, hSubCap * 0.62, Math.sin(a) * rSubCap * 0.56);
            cGrp.add(sp);
        }
    };

    if (hasSatelliteCluster) {
        addCompanionMushroom('front_r', 0.78 * S, 0.56 * S, 1.48 * S, 0.62 * capSpread * S, 0.24 * S, 0.16 * S);
        addCompanionMushroom('rear_l', -0.82 * S, -0.44 * S, 1.12 * S, 0.48 * capSpread * S, -0.22 * S, -0.14 * S);

        const podSpecs = [
            { ang: 0.72, drop: 0.58 * S, rPod: 0.12 * S },
            { ang: 2.48, drop: 0.48 * S, rPod: 0.10 * S }
        ];
        for (let i = 0; i < podSpecs.length; i++) {
            const pd = podSpecs[i];
            const ax = Math.cos(pd.ang) * (L.rCap * 0.86);
            const az = Math.sin(pd.ang) * (L.rCap * 0.86);
            makeStrutBetween(`spore_pod_tendril_${i + 1}`, [ax, 0.02 * S, az], [ax, -pd.drop, az], [0.018 * S, 0.014 * S], matVeil, { parent: capGroup, embed: 0.02 * S });

            const cupProf = [
                [0, 0],
                [pd.rPod * 1.15, 0.02 * S],
                [pd.rPod * 0.75, 0.10 * S],
                [0, 0.12 * S]
            ];
            const cup = makeMesh(`spore_pod_calyx_${i + 1}`, makeLatheProfile(cupProf, 12), matVeil);
            cup.position.set(ax, -pd.drop + pd.rPod * 0.45, az);
            capGroup.add(cup);

            const bulbGeo = makeSmoothBlob(pd.rPod, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.25, seed: 91 + i * 5 });
            const bulb = makeMesh(`spore_pod_bulb_${i + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(ax, -pd.drop - pd.rPod * 0.35, az);
            capGroup.add(bulb);
        }

        const crystalSpecs = [
            { x: -0.96, z: 0.44, h: 0.58, r: 0.11, rx: 0.16, rz: 0.22 },
            { x: -0.78, z: 0.56, h: 0.42, r: 0.085, rx: 0.24, rz: -0.10 },
            { x: -1.10, z: 0.28, h: 0.36, r: 0.075, rx: -0.12, rz: 0.28 }
        ];
        for (let i = 0; i < crystalSpecs.length; i++) {
            const cr = crystalSpecs[i];
            const crProf = [
                [0, 0],
                [cr.r * S, 0.04 * S],
                [cr.r * 1.12 * S, cr.h * 0.68 * S],
                [0, cr.h * S]
            ];
            const crGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crProf, 6)));
            const crMesh = makeMesh(`biolume_crystal_${i + 1}`, crGeo, matCrystal);
            crMesh.position.set(cr.x * S, L.plinthH * 0.72, cr.z * S);
            crMesh.rotation.set(cr.rx, i * 0.9, cr.rz);
            animGroup.add(crMesh);
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [capCenterX, capBaseY + L.capH, capCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter_1', animGroup, [capCenterX, capBaseY - 0.08 * S, capCenterZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(moundMesh, { name: 'col_mound_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_mushroom_stem',
        type: 'capsule',
        parentNode: animGroup,
        center: [capCenterX * 0.5, L.plinthH + L.stemH * 0.5, capCenterZ * 0.5],
        radius: L.rStemBase * 0.95,
        height: L.stemH,
        axis: 'y',
        layer: 'foliage'
    });
    addAutoCollider(mainCapMesh, { name: 'col_mushroom_cap', type: 'box', parentNode: capGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}