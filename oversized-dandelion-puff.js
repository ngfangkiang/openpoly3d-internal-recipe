// Asset: oversized_dandelion_puff | Pack: nature | OpenPoly3D V1.0 Recipe
// Oversized vinyl_chibi dandelion puff diorama with basal rosette, reflexed calyx, Fibonacci pappus florets & drifting seeds.
export const meta = {
    id: 'oversized_dandelion_puff',
    name: 'Oversized Dandelion Puff',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flora_landmark', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['nature', 'dandelion', 'flower', 'giant_flora', 'meadow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_cream', options: ['meadow_cream', 'sunset_gold', 'moonlit_dew'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.1, max: 3.5, step: 0.35 },
        puffRadius: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.12, step: 0.1 },
        hasFloatingSeedsAndBuds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Cream Puff', values: { colorway: 'meadow_cream', accentColor: '', stemHeight: 2.8, puffRadius: 0.92, hasFloatingSeedsAndBuds: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sprout Puff', values: { colorway: 'meadow_cream', accentColor: '', stemHeight: 2.1, puffRadius: 0.72, hasFloatingSeedsAndBuds: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Golden Dandelion', values: { colorway: 'sunset_gold', accentColor: '', stemHeight: 3.5, puffRadius: 1.12, hasFloatingSeedsAndBuds: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Dew Lantern', values: { colorway: 'moonlit_dew', accentColor: '#72F4FF', stemHeight: 3.15, puffRadius: 0.92, hasFloatingSeedsAndBuds: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Solitary Puff', values: { colorway: 'sunset_gold', accentColor: '#FFB84D', stemHeight: 2.45, puffRadius: 1.02, hasFloatingSeedsAndBuds: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_meadow_mushroom', 'mossy_garden_stepping_stone', 'stylized_clover_patch', 'fairy_lantern_sprout'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_cream', 'sunset_gold', 'moonlit_dew'], 'meadow_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 2.1, 3.5, 2.8);
    const puffRadius = clamp(options.puffRadius, 0.72, 1.12, 0.92);
    const hasFloatingSeedsAndBuds = options.hasFloatingSeedsAndBuds !== undefined ? Boolean(options.hasFloatingSeedsAndBuds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, puffRadius, hasFloatingSeedsAndBuds, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_cream: {
            puff: '#FAF6EC', silk: '#FFFDF7', stem: '#6BAE4E', leaf: '#3F8B42',
            moss: '#56A846', soil: '#7A5B43', stone: '#8A929B', achene: '#C58E49',
            bud: '#F4C430', cap: '#D9534F', glow: '#FFE38A'
        },
        sunset_gold: {
            puff: '#FFF1D6', silk: '#FFF8EB', stem: '#749E42', leaf: '#4B7D38',
            moss: '#6CA344', soil: '#855A3E', stone: '#948C84', achene: '#B87435',
            bud: '#FF9E2C', cap: '#E06D3B', glow: '#FFB84D'
        },
        moonlit_dew: {
            puff: '#EAF4FA', silk: '#F5FBFF', stem: '#498A6E', leaf: '#2E6856',
            moss: '#3E8264', soil: '#56505C', stone: '#768291', achene: '#9E8562',
            bud: '#9CE8FF', cap: '#6D68B8', glow: '#72F4FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const stemBaseY = plinthH - 0.02 * S;
    const stemSpanY = stemHeight * S;
    const stemTopX = 0.14 * S;
    const stemTopZ = 0.07 * S;
    const stemTopY = stemBaseY + stemSpanY;
    const rPuff = puffRadius * S;
    const puffCenterY = stemTopY + rPuff * 0.74;

    const L = strictLayout({
        S,
        rPlinth: 1.08 * S,
        plinthH,
        stemBaseY,
        stemSpanY,
        stemTopX,
        stemTopY,
        stemTopZ,
        rStemBase: 0.135 * S,
        rStemMid: 0.088 * S,
        rStemTop: 0.105 * S,
        rPuff,
        puffCenterY,
        rReceptacle: Math.min(0.24 * S, rPuff * 0.27),
        rCore: rPuff * 0.43,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matSoil = makeMat('mat_dand_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matMoss = makeMat('mat_dand_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matStone = makeMat('mat_dand_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03, microKind: 'stone'
    });
    const matStem = makeMat('mat_dand_stem', 'primary_surface', {
        color: pal.stem, roughness: 0.54, metalness: 0.03, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_dand_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.60, metalness: 0.02, aoMode: 'warm'
    });
    const matPuff = makeMat('mat_dand_puff', 'cloth_accent', {
        color: pal.puff, roughness: 0.84, metalness: 0.01, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.0
    });
    const matSilk = makeMat('mat_dand_silk', 'secondary_trim', {
        color: pal.silk, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matAchene = makeMat('mat_dand_achene', 'wood_natural', {
        color: pal.achene, roughness: 0.68, metalness: 0.04, microKind: 'wood'
    });
    const matBud = makeMat('mat_dand_bud', 'secondary_trim', {
        color: pal.bud, roughness: 0.42, metalness: 0.04
    });
    const matCap = makeMat('mat_dand_shroom_cap', 'cloth_accent', {
        color: pal.cap, roughness: 0.36, metalness: 0.04
    });
    const matDew = makeMat('mat_dand_dew', 'glass_clear', {
        color: '#D8F5FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_dand_pollen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dand_soil) matByName.mat_dand_soil.color.set(p.soil);
        if (matByName.mat_dand_moss) matByName.mat_dand_moss.color.set(p.moss);
        if (matByName.mat_dand_stone) matByName.mat_dand_stone.color.set(p.stone);
        if (matByName.mat_dand_stem) matByName.mat_dand_stem.color.set(p.stem);
        if (matByName.mat_dand_leaf) matByName.mat_dand_leaf.color.set(p.leaf);
        if (matByName.mat_dand_puff) matByName.mat_dand_puff.color.set(p.puff);
        if (matByName.mat_dand_silk) matByName.mat_dand_silk.color.set(p.silk);
        if (matByName.mat_dand_achene) matByName.mat_dand_achene.color.set(p.achene);
        if (matByName.mat_dand_bud) matByName.mat_dand_bud.color.set(p.bud);
        if (matByName.mat_dand_shroom_cap) matByName.mat_dand_shroom_cap.color.set(p.cap);
        if (matByName.mat_dand_pollen_glow) {
            matByName.mat_dand_pollen_glow.color.set(g);
            setDayEmissive(matByName.mat_dand_pollen_glow, g, 0.18);
            setNightEmissive(matByName.mat_dand_pollen_glow, g, 1.55);
        }
    });

    // 1. Grounded Miniature Diorama Plinth & Moss Mound
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.97, L.plinthH * 0.72],
        [L.rPlinth * 0.88, L.plinthH * 0.86],
        [0, L.plinthH * 0.86]
    ], lodSeg(24, 14));
    const plinthMesh = markNamedPart(makeMesh('dandelion_plinth_soil', plinthGeo, matSoil));
    animGroup.add(plinthMesh);

    const mossGeo = makeLatheProfile([
        [0, L.plinthH * 0.78],
        [L.rPlinth * 0.92, L.plinthH * 0.78],
        [L.rPlinth * 0.95, L.plinthH * 0.90],
        [L.rPlinth * 0.84, L.plinthH * 1.02],
        [L.rPlinth * 0.45, L.plinthH * 1.12],
        [0, L.plinthH * 1.16]
    ], lodSeg(24, 14));
    const mossMesh = markNamedPart(makeMesh('dandelion_moss_mound', mossGeo, matMoss));
    animGroup.add(mossMesh);

    // Stem Root Collar Crown
    const collarGeo = makeLatheProfile([
        [0, L.stemBaseY - 0.02 * S],
        [L.rStemBase * 2.1, L.stemBaseY - 0.02 * S],
        [L.rStemBase * 1.95, L.stemBaseY + 0.09 * S],
        [L.rStemBase * 1.25, L.stemBaseY + 0.22 * S],
        [0, L.stemBaseY + 0.24 * S]
    ], lodSeg(16, 10));
    const collarMesh = markNamedPart(makeMesh('dandelion_root_collar', collarGeo, matLeaf));
    animGroup.add(collarMesh);

    // 2. Basal Rosette of Sculpted Toothed Dandelion Leaves (7 radial leaves with micro-tilts)
    const leafShapePts = [
        [0, 0],
        [0.09 * S, 0.14 * S],
        [0.18 * S, 0.22 * S],
        [0.12 * S, 0.32 * S],
        [0.24 * S, 0.44 * S],
        [0.15 * S, 0.56 * S],
        [0.22 * S, 0.70 * S],
        [0.11 * S, 0.86 * S],
        [0, 0.98 * S],
        [-0.11 * S, 0.86 * S],
        [-0.22 * S, 0.70 * S],
        [-0.15 * S, 0.56 * S],
        [-0.24 * S, 0.44 * S],
        [-0.12 * S, 0.32 * S],
        [-0.18 * S, 0.22 * S],
        [-0.09 * S, 0.14 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafShapePts, 0.045 * S, 0.015 * S, {
        axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2
    }));
    const leafCount = 7;
    for (let i = 0; i < leafCount; i++) {
        const ang = (i / leafCount) * Math.PI * 2 + 0.22 + (rand() - 0.5) * 0.14;
        const leafScale = 0.86 + (i % 3) * 0.11;
        const leafPivot = makeGroup(`basal_leaf_grp_${i + 1}`);
        leafPivot.position.set(Math.sin(ang) * 0.06 * S, L.stemBaseY + 0.09 * S, Math.cos(ang) * 0.06 * S);
        leafPivot.rotation.set(0.24 + (i % 2) * 0.10 + (rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.08);
        const leafMesh = makeMesh(`dandelion_leaf_${i + 1}`, leafGeo, matLeaf);
        leafMesh.scale.set(leafScale, 1.0, leafScale);
        leafPivot.add(leafMesh);
        animGroup.add(leafPivot);
    }
    leafGeo.dispose();

    // 3. Plinth Storytelling Details: Stepping Pebbles, Botanical Crest Marker & Asymmetric Toadstools
    const pebbleGeo = makeSmoothBlob(0.14 * S, { wSeg: lodSeg(9, 6), hSeg: lodSeg(7, 5), amp: 0.10, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.08 });
    const pebbleSpecs = [
        [0.54 * S, 0.44 * S, 1.15, 0.4],
        [-0.62 * S, 0.32 * S, 0.92, 1.6],
        [0.42 * S, -0.58 * S, 1.05, 2.3],
        [-0.50 * S, -0.52 * S, 0.85, 0.9]
    ];
    for (const [idx, [px, pz, psc, pry]] of pebbleSpecs.entries()) {
        const peb = makeMesh(`plinth_pebble_${idx + 1}`, pebbleGeo, matStone);
        peb.position.set(px, L.plinthH + 0.02 * S, pz);
        peb.scale.setScalar(psc);
        peb.rotation.set((rand() - 0.5) * 0.08, pry, (rand() - 0.5) * 0.08);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // Front-Left Meadow Marker Stone with Circular Botanical Crest Decal
    const markerRadius = 0.17 * S;
    const markerStone = markNamedPart(makeMesh(
        'meadow_crest_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(markerRadius * 2.0, 0.24 * S, 0.12 * S, 0.04 * S, 2, L.smoothness, 0.92)),
        matStone
    ));
    markerStone.position.set(-0.46 * S, L.plinthH + 0.10 * S, 0.62 * S);
    markerStone.rotation.set(-0.14, -0.38, 0.05);
    animGroup.add(markerStone);

    const crestDecalMat = makeCanvasDecal('mat_meadow_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#5A636E', primaryColor: '#F5E7C4', accentColor: pal.moss
        });
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12, clipCircle: true });
    mountSurfaceDecal('meadow_crest_emblem', markerStone, crestDecalMat, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric Pair of Tiny Meadow Toadstools on Front-Right Plinth (+X, +Z)
    const shroomSpecs = [
        { x: 0.58 * S, z: 0.22 * S, h: 0.24 * S, rCap: 0.13 * S, tiltZ: -0.14 },
        { x: 0.70 * S, z: 0.08 * S, h: 0.16 * S, rCap: 0.09 * S, tiltZ: -0.22 }
    ];
    for (const [si, sh] of shroomSpecs.entries()) {
        const sGrp = makeGroup(`meadow_shroom_${si + 1}`);
        sGrp.position.set(sh.x, L.plinthH - 0.01 * S, sh.z);
        sGrp.rotation.set(0.08, si * 1.1, sh.tiltZ);
        const sStemGeo = makeLatheProfile([
            [0, 0], [sh.rCap * 0.42, 0], [sh.rCap * 0.30, sh.h * 0.55], [sh.rCap * 0.34, sh.h], [0, sh.h]
        ], lodSeg(10, 8));
        const sCapGeo = makeLatheProfile([
            [0, sh.h * 0.78], [sh.rCap * 0.96, sh.h * 0.78], [sh.rCap, sh.h * 0.92],
            [sh.rCap * 0.78, sh.h * 1.24], [sh.rCap * 0.35, sh.h * 1.42], [0, sh.h * 1.46]
        ], lodSeg(12, 8));
        sGrp.add(
            makeMesh(`meadow_shroom_stem_${si + 1}`, sStemGeo, matPuff),
            makeMesh(`meadow_shroom_cap_${si + 1}`, sCapGeo, matCap)
        );
        animGroup.add(sGrp);
    }

    // 4. Sweeping Hero Dandelion Stalk
    const stemPts = [
        [0, L.stemBaseY - 0.04 * S, 0],
        [-0.03 * S, L.stemBaseY + L.stemSpanY * 0.26, -0.02 * S],
        [0.04 * S, L.stemBaseY + L.stemSpanY * 0.58, 0.03 * S],
        [L.stemTopX * 0.78, L.stemBaseY + L.stemSpanY * 0.84, L.stemTopZ * 0.76],
        [L.stemTopX, L.stemTopY + 0.06 * S, L.stemTopZ]
    ];
    const stemRadii = [L.rStemBase * 1.38, L.rStemBase, L.rStemMid, L.rStemMid * 0.94, L.rStemTop];
    const mainStemGeo = makeTaperedTube(stemPts, stemRadii, lodSeg(20, 12), lodSeg(12, 8));
    const mainStemMesh = markNamedPart(makeMesh('dandelion_main_stem', mainStemGeo, matStem));
    animGroup.add(mainStemMesh);

    // 5. Domed Receptacle & Reflexed Calyx Bracts at Crown Base
    const crownGroup = makeGroup('dandelion_crown_group');
    crownGroup.position.set(L.stemTopX, L.stemTopY, L.stemTopZ);
    crownGroup.rotation.set(0.05, 0, -0.06);
    animGroup.add(crownGroup);

    const recepGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rStemTop * 1.05, -0.04 * S],
        [L.rReceptacle * 0.96, 0.06 * S],
        [L.rReceptacle, 0.14 * S],
        [L.rReceptacle * 0.76, 0.22 * S],
        [0, 0.25 * S]
    ], lodSeg(16, 10));
    const recepMesh = markNamedPart(makeMesh('dandelion_receptacle', recepGeo, matAchene));
    crownGroup.add(recepMesh);

    const bractCount = 8;
    const bractPts = [
        [0, 0.04 * S, 0],
        [0, -0.02 * S, L.rReceptacle * 0.92],
        [0, -0.18 * S, L.rReceptacle * 1.48],
        [0, -0.34 * S, L.rReceptacle * 1.62]
    ];
    const bractGeo = makeTaperedTube(bractPts, [0.048 * S, 0.042 * S, 0.028 * S, 0.008 * S], lodSeg(8, 5), lodSeg(6, 5), {
        profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0]
    });
    for (let bi = 0; bi < bractCount; bi++) {
        const bAng = (bi / bractCount) * Math.PI * 2 + 0.18;
        const bract = makeMesh(`calyx_bract_${bi + 1}`, bractGeo, matLeaf);
        bract.rotation.set(0, bAng, 0);
        crownGroup.add(bract);
    }
    bractGeo.dispose();

    // 6. Volumetric Vinyl Cloud-Puff Head (Inner Core + 12 Fibonacci Fluff Lobes + 18 Radial Seed Florets)
    const puffLocalY = L.rPuff * 0.74;
    const puffHost = makeGroup('dandelion_puff_head');
    puffHost.position.set(0, puffLocalY, 0);
    crownGroup.add(puffHost);

    // Inner glowing dew-heart (localized emissive <= 10% surface area, softly shining between fluff lobes at night)
    const innerHeart = markNamedPart(makeMesh(
        'puff_dew_heart',
        makeSmoothBlob(L.rCore * 0.74, { wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.06 }),
        matGlow,
        false
    ));
    puffHost.add(innerHeart);

    // 12 Fibonacci-distributed plump fluff lobes forming scalloped dandelion silhouette
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const lobeGeo = makeSmoothBlob(L.rPuff * 0.37, {
        wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.09, scaleX: 1.08, scaleY: 0.96, scaleZ: 1.05
    });
    const lobeCount = 12;
    for (let li = 0; li < lobeCount; li++) {
        const t = (li + 0.5) / lobeCount;
        const py = 1 - 2 * t;
        const rRing = Math.sqrt(Math.max(0, 1 - py * py));
        const theta = goldenAngle * li;
        const dx = Math.cos(theta) * rRing;
        const dz = Math.sin(theta) * rRing;
        // Create an intentional gentle breeze-blown hollow on upper-front-right (+X, +Y, +Z) when floating seeds are active
        const isWindGap = hasFloatingSeedsAndBuds && dx > 0.42 && py > 0.32 && dz > 0.12;
        const radialDist = L.rPuff * (isWindGap ? 0.34 : 0.50);
        const lobe = makeMesh(`puff_fluff_lobe_${li + 1}`, lobeGeo, matPuff);
        lobe.position.set(dx * radialDist, py * radialDist, dz * radialDist);
        lobe.scale.setScalar(isWindGap ? 0.72 : (0.94 + (li % 3) * 0.08));
        lobe.rotation.set(rand() * 1.4, rand() * 1.4, rand() * 1.4);
        puffHost.add(lobe);
    }
    lobeGeo.dispose();

    // 18 Hero Radial Seed Florets (Achene + Stalk + Scalloped Pappus Umbrella)
    const stalkLen = L.rPuff * 0.66;
    const floretStalkGeo = makeTaperedTube(
        [[0, 0, 0], [0, stalkLen * 0.5, 0], [0, stalkLen, 0]],
        [0.018 * S, 0.010 * S, 0.014 * S],
        lodSeg(5, 4),
        lodSeg(6, 5)
    );
    const rUmbrella = L.rPuff * 0.25;
    const umbrellaGeo = makeLatheProfile([
        [0, stalkLen - 0.02 * S],
        [rUmbrella * 0.32, stalkLen + 0.02 * S],
        [rUmbrella * 0.92, stalkLen + 0.09 * S],
        [rUmbrella, stalkLen + 0.13 * S],
        [rUmbrella * 0.78, stalkLen + 0.16 * S],
        [rUmbrella * 0.22, stalkLen + 0.11 * S],
        [0, stalkLen + 0.08 * S]
    ], lodSeg(10, 7));

    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const floretCount = 18;
    for (let fi = 0; fi < floretCount; fi++) {
        const t = (fi + 0.5) / floretCount;
        const py = 1 - 1.72 * t; // Skip very bottom where receptacle sits
        const rRing = Math.sqrt(Math.max(0, 1 - py * py));
        const theta = goldenAngle * (fi + 3);
        const dx = Math.cos(theta) * rRing;
        const dz = Math.sin(theta) * rRing;
        if (hasFloatingSeedsAndBuds && dx > 0.48 && py > 0.36 && dz > 0.16) continue;

        dirVec.set(dx, py, dz).normalize();
        quat.setFromUnitVectors(upVec, dirVec);
        const floretGrp = makeGroup(`seed_floret_${fi + 1}`);
        floretGrp.position.copy(dirVec).multiplyScalar(L.rCore * 0.56);
        floretGrp.quaternion.copy(quat);
        floretGrp.add(
            makeMesh(`floret_stalk_${fi + 1}`, floretStalkGeo, matAchene),
            makeMesh(`floret_pappus_${fi + 1}`, umbrellaGeo, matSilk)
        );
        puffHost.add(floretGrp);
    }

    // 5 Glossy Morning Dewdrop Pearls nestled on the puff crown & basal leaves
    const dewGeo = makeSmoothBlob(0.052 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.04, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    const dewDirs = [
        [0.18, 0.88, 0.42],
        [-0.56, 0.62, 0.54],
        [0.44, 0.25, -0.84],
        [-0.72, 0.18, -0.66],
        [0.08, -0.12, 0.96]
    ];
    for (const [di, [ddx, ddy, ddz]] of dewDirs.entries()) {
        dirVec.set(ddx, ddy, ddz).normalize();
        const dew = makeMesh(`puff_dewdrop_${di + 1}`, dewGeo, matDew, false);
        dew.position.copy(dirVec).multiplyScalar(L.rPuff * 0.90);
        dew.scale.setScalar(0.82 + (di % 3) * 0.22);
        puffHost.add(dew);
    }
    dewGeo.dispose();

    // 7. Structure Knob: Drifting Wind-Blown Seeds & Companion Unopened Dandelion Bud
    if (hasFloatingSeedsAndBuds) {
        const budH = L.stemSpanY * 0.46;
        const budTipX = -0.54 * S;
        const budTipZ = -0.30 * S;
        const budStemPts = [
            [-0.04 * S, L.stemBaseY - 0.02 * S, -0.03 * S],
            [-0.22 * S, L.stemBaseY + budH * 0.42, -0.14 * S],
            [-0.44 * S, L.stemBaseY + budH * 0.78, -0.25 * S],
            [budTipX, L.stemBaseY + budH, budTipZ]
        ];
        const budStemMesh = markNamedPart(makeMesh(
            'companion_bud_stem',
            makeTaperedTube(budStemPts, [0.068 * S, 0.052 * S, 0.044 * S, 0.056 * S], lodSeg(12, 8), lodSeg(8, 6)),
            matStem
        ));
        animGroup.add(budStemMesh);

        const budHead = makeGroup('companion_bud_head');
        budHead.position.set(budTipX, L.stemBaseY + budH, budTipZ);
        budHead.rotation.set(-0.22, 0.42, 0.34);
        const budCalyxGeo = makeLatheProfile([
            [0, -0.02 * S], [0.06 * S, -0.02 * S], [0.15 * S, 0.10 * S], [0.13 * S, 0.20 * S], [0, 0.18 * S]
        ], lodSeg(12, 8));
        const budPetalGeo = makeLatheProfile([
            [0, 0.12 * S], [0.13 * S, 0.14 * S], [0.16 * S, 0.26 * S], [0.10 * S, 0.36 * S], [0, 0.39 * S]
        ], lodSeg(12, 8));
        budHead.add(
            makeMesh('companion_bud_calyx', budCalyxGeo, matLeaf),
            makeMesh('companion_bud_petals', budPetalGeo, matBud)
        );
        animGroup.add(budHead);

        // 3 Drifting Parachute Seeds carried on the breeze (+X, +Y, +Z arc)
        const driftConfigs = [
            { pos: [L.rPuff * 1.12, L.rPuff * 0.62, L.rPuff * 0.42], rot: [0.32, 0.25, -0.46], sc: 0.78 },
            { pos: [L.rPuff * 1.48, L.rPuff * 0.94, L.rPuff * 0.68], rot: [0.46, -0.35, -0.62], sc: 0.68 },
            { pos: [L.rPuff * 1.02, L.rPuff * 1.18, -L.rPuff * 0.18], rot: [-0.24, 0.60, -0.34], sc: 0.62 }
        ];
        const seedTipGeo = makeSmoothBlob(0.036 * S, { wSeg: 7, hSeg: 5, amp: 0.05 });
        for (const [si, dc] of driftConfigs.entries()) {
            const driftGrp = makeGroup(`floating_seed_${si + 1}`);
            driftGrp.position.set(dc.pos[0], dc.pos[1], dc.pos[2]);
            driftGrp.rotation.set(dc.rot[0], dc.rot[1], dc.rot[2]);
            driftGrp.scale.setScalar(dc.sc);

            const dStalk = makeMesh(`floating_seed_stalk_${si + 1}`, floretStalkGeo, matAchene);
            const dPappus = makeMesh(`floating_seed_pappus_${si + 1}`, umbrellaGeo, matSilk);
            const dTip = makeMesh(`floating_seed_glow_${si + 1}`, seedTipGeo, matGlow, false);
            dTip.position.set(0, -0.02 * S, 0);
            dStalk.userData.allowFloat = true;
            dPappus.userData.allowFloat = true;
            dTip.userData.allowFloat = true;

            driftGrp.add(dStalk, dPappus, dTip);
            puffHost.add(driftGrp);
        }
        seedTipGeo.dispose();
    }

    floretStalkGeo.dispose();
    umbrellaGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.stemTopX, L.puffCenterY + L.rPuff * 0.96, L.stemTopZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [L.stemTopX - L.rPuff * 0.42, L.puffCenterY + L.rPuff * 0.76, L.stemTopZ + L.rPuff * 0.32], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });

    addCollider({
        name: 'col_dandelion_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.55, 0],
        halfExtents: [L.rPlinth * 0.96, L.plinthH * 0.58, L.rPlinth * 0.96],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_dandelion_stem',
        type: 'capsule',
        parentNode: animGroup,
        center: [L.stemTopX * 0.45, L.stemBaseY + L.stemSpanY * 0.5, L.stemTopZ * 0.45],
        radius: L.rStemBase * 1.15,
        height: L.stemSpanY,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_dandelion_puff',
        type: 'sphere',
        parentNode: animGroup,
        center: [L.stemTopX, L.puffCenterY, L.stemTopZ],
        radius: L.rPuff * 0.96,
        layer: 'foliage'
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