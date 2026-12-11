// Asset: tropical_palm_tree | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Sculpted vinyl-chibi tropical palm with curved ringed trunk, layered fronds, sand plinth, coconuts & harbor lantern.

export const meta = {
    id: 'tropical_palm_tree',
    name: 'Tropical Palm Tree',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'diorama_landmark', 'night_glow_accent', 'equippable_sockets'],
    sceneTags: ['palm', 'tree', 'tropical', 'island', 'beach', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'island_emerald', options: ['island_emerald', 'sunset_gold', 'lagoon_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.2, step: 0.2 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasCoconutsAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Island Emerald Palm', values: { colorway: 'island_emerald', accentColor: '', trunkHeight: 4.8, foliageSpread: 1.0, hasCoconutsAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Cove Palm', values: { colorway: 'island_emerald', accentColor: '', trunkHeight: 3.6, foliageSpread: 0.82, hasCoconutsAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sunset Palm', values: { colorway: 'sunset_gold', accentColor: '', trunkHeight: 6.2, foliageSpread: 1.22, hasCoconutsAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Harbor Lantern Palm', values: { colorway: 'lagoon_mint', accentColor: '#FF9E2C', trunkHeight: 5.0, foliageSpread: 1.05, hasCoconutsAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Breeze Palm', values: { colorway: 'sunset_gold', accentColor: '#00E5FF', trunkHeight: 4.4, foliageSpread: 1.15, hasCoconutsAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_tiki_torch', 'tropical_beach_hut', 'tropical_treasure_crate', 'tropical_coral_rock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeSmoothBlob, makeBeveledExtrude, makeStrutBetween, makeGroundFoliageClump,
        makeFoliageAlphaTexture, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['island_emerald', 'sunset_gold', 'lagoon_mint'], 'island_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.6, 6.2, 4.8);
    const foliageSpread = clamp(options.foliageSpread, 0.78, 1.25, 1.0);
    const hasCoconutsAndLantern = options.hasCoconutsAndLantern !== undefined ? Boolean(options.hasCoconutsAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, foliageSpread, hasCoconutsAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        island_emerald: { frond: '#46A246', frondLight: '#6EC254', bark: '#8E623C', barkDark: '#6A4426', sand: '#E6C88C', star: '#E86B58', glow: '#FF9E2C' },
        sunset_gold: { frond: '#5A9E3C', frondLight: '#98BE48', bark: '#96643A', barkDark: '#6D4222', sand: '#E8C082', star: '#FF7B54', glow: '#FFB347' },
        lagoon_mint: { frond: '#339A70', frondLight: '#58C496', bark: '#825E44', barkDark: '#5B3E2B', sand: '#EAD7A6', star: '#F26B8A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.island_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        plinthH: 0.30 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.34 * S,
        rTrunkMid: 0.21 * S,
        rTrunkTop: 0.16 * S,
        leanX: 0.42 * S,
        leanZ: 0.18 * S,
        frondLenOuter: 2.05 * foliageSpread * S,
        frondLenInner: 1.42 * foliageSpread * S,
        frondW: 0.56 * foliageSpread * S,
        rCoconut: 0.135 * S,
        rLantern: 0.15 * S,
        lanternH: 0.34 * S,
        rMedallion: 0.22 * S,
        ringCount: Math.max(7, Math.min(11, Math.round(trunkHeight * 1.8)))
    });

    const matSand = makeMat('mat_palm_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.01, weathering: roleProfile.weatheringPreset });
    const matRock = makeMat('mat_palm_rock', 'stone_mineral', { color: '#7A828E', roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBark = makeMat('mat_palm_bark', 'wood_natural', { color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matBarkRing = makeMat('mat_palm_bark_ring', 'secondary_trim', { color: pal.barkDark, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matFrond = makeMat('mat_palm_frond', 'primary_surface', { color: pal.frond, roughness: 0.56, metalness: 0.02 });
    const matFrondLight = makeMat('mat_palm_frond_light', 'cloth_accent', { color: pal.frondLight, roughness: 0.50, metalness: 0.02 });
    const matCoconut = makeMat('mat_palm_coconut', 'organic_skin', { color: '#5A3820', roughness: 0.68, metalness: 0.02, microKind: 'cork' });
    const matBrass = makeMat('mat_palm_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matStarfish = makeMat('mat_palm_starfish', 'secondary_trim', { color: pal.star, roughness: 0.42, metalness: 0.04 });
    const matGlass = makeMat('mat_palm_lantern_glass', 'glass_clear', { color: '#FFF0CC', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false });
    const matGlow = makeMat('mat_palm_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 42, baseColor: '#2E6F40', tipColor: pal.frondLight });
    const matFern = makeMat('mat_palm_fern', 'primary_surface', {
        map: fernTex, alphaTest: 0.35, roughness: 0.62, metalness: 0.02, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.island_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_palm_frond) matByName.mat_palm_frond.color.set(p.frond);
        if (matByName.mat_palm_frond_light) matByName.mat_palm_frond_light.color.set(p.frondLight);
        if (matByName.mat_palm_bark) matByName.mat_palm_bark.color.set(p.bark);
        if (matByName.mat_palm_bark_ring) matByName.mat_palm_bark_ring.color.set(p.barkDark);
        if (matByName.mat_palm_sand) matByName.mat_palm_sand.color.set(p.sand);
        if (matByName.mat_palm_starfish) matByName.mat_palm_starfish.color.set(p.star);
        if (matByName.mat_palm_lantern_glow) {
            matByName.mat_palm_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_palm_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_palm_lantern_glow, g, 1.55);
        }
    });

    // 1. Miniature Diorama Sand Island Plinth
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.24],
        [L.rPlinth * 0.96, L.plinthH * 0.68],
        [L.rPlinth * 0.80, L.plinthH * 0.94],
        [L.rPlinth * 0.42, L.plinthH * 1.06],
        [0, L.plinthH * 1.08]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('palm_sand_plinth', plinthGeo, matSand));
    animGroup.add(plinthMesh);

    const rimGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 1.02, 0],
        [L.rPlinth * 1.04, L.plinthH * 0.16],
        [L.rPlinth * 0.98, L.plinthH * 0.34],
        [0, L.plinthH * 0.34]
    ], 24);
    const rimMesh = makeMesh('palm_plinth_rim', rimGeo, matRock);
    animGroup.add(rimMesh);

    // Coastal boulders & driftwood clamped inside plinth footprint
    const rockSpecs = [
        { id: '1', x: -0.78 * S, z: -0.52 * S, r: 0.30 * S, sx: 1.25, sy: 0.72, sz: 1.05, ry: 0.4 },
        { id: '2', x: 0.84 * S, z: -0.44 * S, r: 0.24 * S, sx: 1.15, sy: 0.68, sz: 0.95, ry: 1.6 },
        { id: '3', x: 0.62 * S, z: 0.72 * S, r: 0.19 * S, sx: 1.20, sy: 0.62, sz: 0.90, ry: -0.8 }
    ];
    for (const rk of rockSpecs) {
        const rGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rk.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.x * 10 + 7 }));
        const rMesh = makeMesh(`palm_coastal_rock_${rk.id}`, rGeo, matRock);
        rMesh.position.set(rk.x, L.plinthH * 0.82 + rk.r * rk.sy * 0.48, rk.z);
        rMesh.rotation.y = rk.ry;
        animGroup.add(rMesh);
    }

    const driftGeo = makeTaperedTube([
        [-0.86 * S, L.plinthH * 0.96, 0.32 * S],
        [-0.56 * S, L.plinthH * 1.02, 0.56 * S],
        [-0.24 * S, L.plinthH * 0.95, 0.74 * S]
    ], [0.095 * S, 0.082 * S, 0.062 * S], 10, 8);
    const driftMesh = markNamedPart(makeMesh('palm_driftwood_log', driftGeo, matBarkRing));
    animGroup.add(driftMesh);

    // Grounded understory fern clumps
    for (const [fi, fx, fz, fry] of [
        [1, -0.52 * S, -0.68 * S, 0.3],
        [2, 0.66 * S, -0.64 * S, 1.9],
        [3, -0.82 * S, 0.06 * S, -1.1]
    ]) {
        const fern = makeGroundFoliageClump(`palm_understory_fern_${fi}`, matFern, { blades: 6, width: 0.44 * S, height: 0.42 * S, tiltDeg: 38 });
        fern.position.set(fx, L.plinthH * 0.92, fz);
        fern.rotation.y = fry;
        animGroup.add(fern);
    }

    // 2. Curved Segmented Palm Trunk + 1.6x Flared Root Buttresses
    const evalTrunk = (t) => {
        const y = L.plinthH - 0.08 * S + t * L.trunkH;
        const x = Math.sin(t * Math.PI * 0.85) * L.leanX + t * t * (L.leanX * 0.35);
        const z = Math.sin(t * Math.PI * 0.72) * L.leanZ;
        return [x, y, z];
    };
    const evalTrunkRadius = (t) => {
        if (t < 0.16) return L.rTrunkBase - (L.rTrunkBase - L.rTrunkMid) * (t / 0.16);
        return L.rTrunkMid - (L.rTrunkMid - L.rTrunkTop) * ((t - 0.16) / 0.84);
    };

    const trunkPts = [];
    const trunkRads = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        trunkPts.push(evalTrunk(t));
        trunkRads.push(evalTrunkRadius(t));
    }
    const trunkGroup = makeGroup('palm_trunk_group');
    animGroup.add(trunkGroup);

    const trunkMesh = markNamedPart(makeMesh('palm_trunk_core', makeTaperedTube(trunkPts, trunkRads, 18, 12), matBark));
    trunkGroup.add(trunkMesh);

    // 4 Flared root buttresses anchored into sand plinth
    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2 + 0.35;
        const rootPts = [
            [Math.cos(ang) * L.rTrunkMid * 0.65, L.plinthH + 0.48 * S, Math.sin(ang) * L.rTrunkMid * 0.65],
            [Math.cos(ang) * L.rTrunkBase * 1.18, L.plinthH + 0.14 * S, Math.sin(ang) * L.rTrunkBase * 1.18],
            [Math.cos(ang) * L.rTrunkBase * 1.62, L.plinthH - 0.08 * S, Math.sin(ang) * L.rTrunkBase * 1.62]
        ];
        const rootMesh = makeMesh(`palm_root_buttress_${ri + 1}`, makeTaperedTube(rootPts, [0.095 * S, 0.115 * S, 0.068 * S], 8, 8), matBarkRing);
        trunkGroup.add(rootMesh);
    }

    // Chunky vinyl bark-ring collars hugging the curved trunk spine
    const upVec = new THREE.Vector3(0, 1, 0);
    for (let i = 1; i <= L.ringCount; i++) {
        const t = 0.09 + (i / (L.ringCount + 1)) * 0.82;
        const p = evalTrunk(t);
        const pPrev = evalTrunk(Math.max(0, t - 0.02));
        const pNext = evalTrunk(Math.min(1, t + 0.02));
        const dir = new THREE.Vector3(pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]).normalize();
        const rBase = evalTrunkRadius(t) + 0.016 * S;
        const ringH = 0.18 * S;
        const ringGeo = makeLatheProfile([
            [0, -ringH * 0.5],
            [rBase * 0.94, -ringH * 0.5],
            [rBase * 1.14, -ringH * 0.18],
            [rBase * 1.08, ringH * 0.36],
            [rBase * 0.90, ringH * 0.5],
            [0, ringH * 0.5]
        ], 12);
        const ringMesh = makeMesh(`palm_trunk_ring_${i}`, ringGeo, i % 2 === 0 ? matBarkRing : matBark);
        ringMesh.position.set(p[0], p[1], p[2]);
        ringMesh.quaternion.setFromUnitVectors(upVec, dir);
        ringMesh.rotateZ((rand() - 0.5) * 0.07);
        trunkGroup.add(ringMesh);
    }

    // Crownshaft collar at trunk apex
    const crownPos = evalTrunk(1.0);
    const crownshaftH = 0.38 * S;
    const crownshaftGeo = makeLatheProfile([
        [0, -crownshaftH * 0.35],
        [L.rTrunkTop * 1.08, -crownshaftH * 0.35],
        [L.rTrunkTop * 1.48, crownshaftH * 0.12],
        [L.rTrunkTop * 1.32, crownshaftH * 0.55],
        [0, crownshaftH * 0.65]
    ], 14);
    const crownshaftMesh = markNamedPart(makeMesh('palm_crownshaft', crownshaftGeo, matBarkRing));
    crownshaftMesh.position.set(crownPos[0], crownPos[1], crownPos[2]);
    trunkGroup.add(crownshaftMesh);

    // 3. Sculpted Vinyl-Chibi Arching Palm Fronds (2 Layered Tiers + Apical Bud)
    const canopyGroup = makeGroup('palm_canopy_group');
    canopyGroup.position.set(crownPos[0], crownPos[1] + 0.12 * S, crownPos[2]);
    animGroup.add(canopyGroup);

    const frondProfile = [
        [-0.50, -0.08],
        [-0.18, 0.14],
        [0.0, 0.22],
        [0.18, 0.14],
        [0.50, -0.08],
        [0.0, -0.14]
    ];

    const makeFrondGeo = (len, width, archLift, tipDrop) => {
        const path = [
            [0, -0.02 * S, -0.06 * S],
            [0, archLift * 0.65, len * 0.22],
            [0, archLift, len * 0.48],
            [0, archLift * 0.62 - tipDrop * 0.25, len * 0.74],
            [0, -tipDrop, len]
        ];
        const stations = [
            { t: 0.0, profile: frondProfile, scaleX: width * 0.22, scaleY: 0.14 * S },
            { t: 0.18, profile: frondProfile, scaleX: width * 0.72, scaleY: 0.16 * S },
            { t: 0.48, profile: frondProfile, scaleX: width * 1.0, scaleY: 0.14 * S },
            { t: 0.78, profile: frondProfile, scaleX: width * 0.64, scaleY: 0.10 * S },
            { t: 1.0, profile: frondProfile, scaleX: width * 0.06, scaleY: 0.03 * S }
        ];
        return bakeConvexEdgeHighlight(makeLoftSurface(path, stations, {
            tubularSeg: 10, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        }));
    };

    const outerFrondGeo = makeFrondGeo(L.frondLenOuter, L.frondW, 0.42 * S, 0.56 * S);
    for (let i = 0; i < 6; i++) {
        const az = (i / 6) * Math.PI * 2 + 0.22 + (rand() - 0.5) * 0.10;
        const frond = makeMesh(`palm_frond_outer_${i + 1}`, outerFrondGeo, matFrond);
        frond.rotation.set(0.06 + (rand() - 0.5) * 0.08, az, (rand() - 0.5) * 0.08);
        canopyGroup.add(frond);
    }
    outerFrondGeo.dispose();

    const innerFrondGeo = makeFrondGeo(L.frondLenInner, L.frondW * 0.82, 0.58 * S, 0.12 * S);
    for (let i = 0; i < 5; i++) {
        const az = ((i + 0.5) / 5) * Math.PI * 2 + 0.15 + (rand() - 0.5) * 0.10;
        const frond = makeMesh(`palm_frond_inner_${i + 1}`, innerFrondGeo, matFrondLight);
        frond.position.y = 0.08 * S;
        frond.rotation.set(-0.18 + (rand() - 0.5) * 0.08, az, (rand() - 0.5) * 0.08);
        canopyGroup.add(frond);
    }
    innerFrondGeo.dispose();

    // Central crown apical shoot (seals top-down view cleanly)
    const crownBud = markNamedPart(makeMesh('palm_crown_bud', makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 }), matFrondLight));
    crownBud.position.set(0, 0.16 * S, 0);
    canopyGroup.add(crownBud);

    // 4. Island Signpost + 512px Maritime Compass Medallion (Clamped Inside Plinth)
    const signX = -L.rPlinth * 0.44;
    const signZ = L.rPlinth * 0.38;
    const signPostH = 0.82 * S;
    const signPost = markNamedPart(makeMesh('palm_compass_post', makeTaperedTube([
        [signX, L.plinthH - 0.06 * S, signZ],
        [signX - 0.02 * S, L.plinthH + signPostH * 0.5, signZ + 0.01 * S],
        [signX - 0.03 * S, L.plinthH + signPostH, signZ + 0.02 * S]
    ], [0.062 * S, 0.054 * S, 0.048 * S], 8, 8), matBarkRing));
    animGroup.add(signPost);

    const medallionGeo = makeLatheProfile([
        [0, -0.035 * S],
        [L.rMedallion * 0.92, -0.035 * S],
        [L.rMedallion, -0.015 * S],
        [L.rMedallion, 0.015 * S],
        [L.rMedallion * 0.92, 0.035 * S],
        [0, 0.035 * S]
    ], 16);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallionMesh = markNamedPart(makeMesh('palm_compass_medallion', medallionGeo, matBark));
    medallionMesh.position.set(signX - 0.03 * S, L.plinthH + signPostH - 0.10 * S, signZ + 0.06 * S);
    animGroup.add(medallionMesh);

    const compassMat = makeCanvasDecal('mat_palm_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#4A311C', primaryColor: '#E6B84C', accentColor: pal.frond });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.38, metalness: 0.16 });
    mountSurfaceDecal('palm_compass_face', medallionMesh, compassMat, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Structural Toggle: Coconut Cluster, Asymmetric Hanging Harbor Lantern & Starfish
    if (hasCoconutsAndLantern) {
        const cocoGeo = makeSmoothBlob(L.rCoconut, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.95, scaleY: 1.12, scaleZ: 0.95 });
        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci / 4) * Math.PI * 2 + 0.55;
            const cx = crownPos[0] + Math.cos(ang) * (L.rTrunkTop + L.rCoconut * 0.85);
            const cy = crownPos[1] - 0.10 * S - (ci % 2) * 0.06 * S;
            const cz = crownPos[2] + Math.sin(ang) * (L.rTrunkTop + L.rCoconut * 0.85);
            const coco = makeMesh(`palm_coconut_${ci + 1}`, cocoGeo, matCoconut);
            coco.position.set(cx, cy, cz);
            coco.rotation.set(0.2 * Math.sin(ang), ang, 0.2 * Math.cos(ang));
            animGroup.add(coco);
            makeStrutBetween(`palm_coconut_stem_${ci + 1}`, [crownPos[0], crownPos[1] + 0.02 * S, crownPos[2]], [cx, cy + L.rCoconut * 0.7, cz], 0.018 * S, matBarkRing, { parent: animGroup, embed: 0.02 * S });
        }
        cocoGeo.dispose();

        // Asymmetric hanging harbor tiki lantern mounted on upper-mid trunk
        const pegBase = evalTrunk(0.66);
        const pegTip = [pegBase[0] + 0.54 * S, pegBase[1] + 0.08 * S, pegBase[2] + 0.14 * S];
        makeStrutBetween('palm_lantern_peg', pegBase, pegTip, [0.052 * S, 0.036 * S], matBarkRing, { parent: animGroup, embed: 0.06 * S });

        const lanternTopY = pegTip[1] - 0.30 * S;
        const lanternCenterY = lanternTopY - L.lanternH * 0.5;
        makeStrutBetween('palm_lantern_chain', pegTip, [pegTip[0], lanternTopY + 0.03 * S, pegTip[2]], 0.015 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const lanternCapGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 1.18, 0],
            [L.rLantern * 0.92, 0.08 * S],
            [L.rLantern * 0.34, 0.14 * S],
            [0, 0.16 * S]
        ], 8);
        const lanternCap = markNamedPart(makeMesh('palm_lantern_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(pegTip[0], lanternTopY - 0.02 * S, pegTip[2]);
        animGroup.add(lanternCap);

        const lanternBaseGeo = makeLatheProfile([
            [0, -0.06 * S],
            [L.rLantern * 0.72, -0.06 * S],
            [L.rLantern * 1.05, 0],
            [L.rLantern * 0.98, 0.04 * S],
            [0, 0.04 * S]
        ], 8);
        const lanternBase = makeMesh('palm_lantern_base', lanternBaseGeo, matBrass);
        lanternBase.position.set(pegTip[0], lanternCenterY - L.lanternH * 0.5, pegTip[2]);
        animGroup.add(lanternBase);

        const lanternGlassGeo = makeLatheProfile([
            [0, -L.lanternH * 0.48],
            [L.rLantern * 0.86, -L.lanternH * 0.48],
            [L.rLantern * 0.94, 0],
            [L.rLantern * 0.84, L.lanternH * 0.48],
            [0, L.lanternH * 0.48]
        ], 8);
        const lanternGlass = makeMesh('palm_lantern_glass', lanternGlassGeo, matGlass, false);
        lanternGlass.position.set(pegTip[0], lanternCenterY, pegTip[2]);
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh('palm_lantern_core', makeSmoothBlob(L.rLantern * 0.46, { wSeg: 8, hSeg: 8, amp: 0.04, scaleX: 0.9, scaleY: 1.3, scaleZ: 0.9 }), matGlow, false));
        lanternCore.position.set(pegTip[0], lanternCenterY, pegTip[2]);
        animGroup.add(lanternCore);

        for (let si = 0; si < 4; si++) {
            const sa = (si / 4) * Math.PI * 2 + Math.PI * 0.25;
            const sx = pegTip[0] + Math.cos(sa) * (L.rLantern * 0.96);
            const sz = pegTip[2] + Math.sin(sa) * (L.rLantern * 0.96);
            makeStrutBetween(`palm_lantern_bar_${si + 1}`, [sx, lanternCenterY - L.lanternH * 0.5, sz], [sx, lanternTopY, sz], 0.012 * S, matBrass, { parent: animGroup, embed: 0.018 * S });
        }

        // Beachfront vinyl starfish on front-right sand plinth
        const starPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            const rr = k % 2 === 0 ? 0.16 * S : 0.068 * S;
            starPts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.045 * S, 0.014 * S, { axis: 'y', cornerRadius: 0.012 * S });
        const starfish = markNamedPart(makeMesh('palm_beach_starfish', starGeo, matStarfish));
        starfish.position.set(0.54 * S, L.plinthH * 0.98, 0.58 * S);
        starfish.rotation.set(0.08, 0.45, -0.06);
        animGroup.add(starfish);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [crownPos[0], crownPos[1] + 0.36 * S, crownPos[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_palm_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkGroup, { name: 'col_palm_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_palm_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}