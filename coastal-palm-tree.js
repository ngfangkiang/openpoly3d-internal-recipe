// Asset: coastal_palm_tree | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Blueprint: Curved ringed vinyl-chibi palm trunk with flared roots, multi-tier sculpted 3D fronds, sandy plinth, coconuts & driftwood harbor lantern.
export const meta = {
    id: 'coastal_palm_tree',
    name: 'Coastal Palm Tree',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_hero', 'biome_landmark', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['palm', 'tree', 'coastal', 'tropical', 'beach', 'island', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunlit_lagoon', options: ['sunlit_lagoon', 'golden_atoll', 'coral_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.2, step: 0.4 },
        canopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCoconutsAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunlit Lagoon Palm', values: { colorway: 'sunlit_lagoon', accentColor: '', trunkHeight: 4.8, canopyTiers: 2, hasCoconutsAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Cove Sapling', values: { colorway: 'sunlit_lagoon', accentColor: '', trunkHeight: 3.6, canopyTiers: 1, hasCoconutsAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Atoll Sentinel', values: { colorway: 'golden_atoll', accentColor: '', trunkHeight: 6.2, canopyTiers: 3, hasCoconutsAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Harbor Palm', values: { colorway: 'coral_twilight', accentColor: '#FF9E2C', trunkHeight: 5.2, canopyTiers: 2, hasCoconutsAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lush Crown Palm', values: { colorway: 'golden_atoll', accentColor: '#00E5FF', trunkHeight: 4.4, canopyTiers: 3, hasCoconutsAndLantern: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['beach_tiki_hut', 'tropical_wooden_pier', 'coastal_lighthouse_beacon', 'driftwood_treasure_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunlit_lagoon', 'golden_atoll', 'coral_twilight'], 'sunlit_lagoon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.6, 6.2, 4.8);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasCoconutsAndLantern = options.hasCoconutsAndLantern !== undefined ? Boolean(options.hasCoconutsAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopyTiers, hasCoconutsAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunlit_lagoon: {
            sand: '#E6CA8E', sandRim: '#CFAF72', bark: '#8B623D', barkRing: '#6C492B',
            leafDark: '#3A8B45', leafMid: '#52AE4C', leafTip: '#76C957',
            stone: '#7E8791', coconut: '#6B4223', starfish: '#E86A58', glow: '#FF9E2C'
        },
        golden_atoll: {
            sand: '#ECD59C', sandRim: '#D4B678', bark: '#986B41', barkRing: '#754F2E',
            leafDark: '#488D3B', leafMid: '#66B446', leafTip: '#94D158',
            stone: '#8C887E', coconut: '#7A4C26', starfish: '#F08844', glow: '#FFBE42'
        },
        coral_twilight: {
            sand: '#D8B788', sandRim: '#B9946A', bark: '#765239', barkRing: '#583A27',
            leafDark: '#2A724B', leafMid: '#3C935B', leafTip: '#5AB672',
            stone: '#6B7482', coconut: '#5C371E', starfish: '#E55B6E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunlit_lagoon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        plinthH: 0.24 * S,
        rimH: 0.14 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.26 * S,
        rTrunkTop: 0.145 * S,
        leanX: 0.36 * S,
        leanZ: 0.62 * S,
        frondLen: 2.15 * S,
        frondW: 0.44 * S,
        rCoconut: 0.125 * S,
        rLantern: 0.14 * S,
        canopyTiers,
        hasCoconutsAndLantern
    });

    const matSand = makeMat('mat_palm_sand', 'stone_mineral', { color: pal.sand, roughness: 0.89, metalness: 0.02, aoMode: 'warm' });
    const matSandRim = makeMat('mat_palm_sand_rim', 'stone_mineral', { color: pal.sandRim, roughness: 0.90, metalness: 0.02, aoMode: 'warm' });
    const matBark = makeMat('mat_palm_bark', 'wood_natural', { color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset });
    const matBarkRing = makeMat('mat_palm_bark_ring', 'wood_natural', { color: pal.barkRing, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matLeafDark = makeMat('mat_palm_leaf_dark', 'primary_surface', { color: pal.leafDark, roughness: 0.48, metalness: 0.02, aoMode: 'warm' });
    const matLeafMid = makeMat('mat_palm_leaf_mid', 'primary_surface', { color: pal.leafMid, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matLeafTip = makeMat('mat_palm_leaf_tip', 'primary_surface', { color: pal.leafTip, roughness: 0.42, metalness: 0.02, aoMode: 'warm' });
    const matStone = makeMat('mat_palm_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matCoconut = makeMat('mat_palm_coconut', 'wood_natural', { color: pal.coconut, roughness: 0.72, metalness: 0.03, microKind: 'cork' });
    const matDriftwood = makeMat('mat_palm_driftwood', 'wood_natural', { color: '#9D8366', roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matRope = makeMat('mat_palm_rope', 'cloth_accent', { color: '#C9B082', roughness: 0.82, metalness: 0.01, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_palm_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matStarfish = makeMat('mat_palm_starfish', 'secondary_trim', { color: pal.starfish, roughness: 0.48, metalness: 0.04 });
    const matGlass = makeMat('mat_palm_lantern_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_palm_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunlit_lagoon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_palm_sand) matByName.mat_palm_sand.color.set(p.sand);
        if (matByName.mat_palm_sand_rim) matByName.mat_palm_sand_rim.color.set(p.sandRim);
        if (matByName.mat_palm_bark) matByName.mat_palm_bark.color.set(p.bark);
        if (matByName.mat_palm_bark_ring) matByName.mat_palm_bark_ring.color.set(p.barkRing);
        if (matByName.mat_palm_leaf_dark) matByName.mat_palm_leaf_dark.color.set(p.leafDark);
        if (matByName.mat_palm_leaf_mid) matByName.mat_palm_leaf_mid.color.set(p.leafMid);
        if (matByName.mat_palm_leaf_tip) matByName.mat_palm_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_palm_stone) matByName.mat_palm_stone.color.set(p.stone);
        if (matByName.mat_palm_coconut) matByName.mat_palm_coconut.color.set(p.coconut);
        if (matByName.mat_palm_starfish) matByName.mat_palm_starfish.color.set(p.starfish);
        if (matByName.mat_palm_lantern_glow) {
            matByName.mat_palm_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_palm_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_palm_lantern_glow, g, 1.65);
        }
    });

    // 1. Miniature Coastal Sand Plinth (Stepped Wet-Sand Rim + Soft Dune Mound)
    const rimPts = [
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 1.02, L.rimH * 0.45],
        [L.rPlinth * 0.96, L.rimH], [0, L.rimH]
    ];
    const plinthRim = markNamedPart(makeMesh('palm_plinth_rim', makeLatheProfile(rimPts, 24), matSandRim));
    animGroup.add(plinthRim);

    const dunePts = [
        [0, L.rimH - 0.015 * S], [L.rPlinth * 0.89, L.rimH - 0.015 * S],
        [L.rPlinth * 0.82, L.plinthH * 0.82], [L.rPlinth * 0.56, L.plinthH * 1.18],
        [L.rPlinth * 0.24, L.plinthH * 1.32], [0, L.plinthH * 1.35]
    ];
    const sandDune = markNamedPart(makeMesh('palm_sand_dune', makeLatheProfile(dunePts, 24), matSand));
    animGroup.add(sandDune);

    const trunkBaseY = L.plinthH * 1.18;

    const evalTrunkPoint = (t) => {
        const s = Math.sin(t * Math.PI * 0.85);
        const x = s * L.leanX - 0.14 * S * (1 - t);
        const z = (1 - Math.cos(t * Math.PI * 0.56)) * L.leanZ - 0.18 * S * (1 - t);
        const y = trunkBaseY + t * L.trunkH;
        return [x, y, z];
    };

    const evalTrunkTangent = (t) => {
        const dt = 0.02;
        const p0 = evalTrunkPoint(Math.max(0, t - dt));
        const p1 = evalTrunkPoint(Math.min(1, t + dt));
        const v = new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
        return v;
    };

    const evalTrunkRadius = (t) => {
        const flare = Math.pow(Math.max(0, 1 - t * 3.6), 2.2) * 0.60;
        const taper = L.rTrunkBase + (L.rTrunkTop - L.rTrunkBase) * Math.pow(t, 0.82);
        return taper * (1 + flare);
    };

    // 2. Curved Palm Trunk & Tactile Ring Collars
    const trunkSteps = 18;
    const trunkPts = [];
    const trunkRadii = [];
    for (let i = 0; i <= trunkSteps; i++) {
        const t = i / trunkSteps;
        trunkPts.push(evalTrunkPoint(t));
        trunkRadii.push(evalTrunkRadius(t));
    }
    const trunkMesh = markNamedPart(makeMesh(
        'palm_trunk_main',
        makeTaperedTube(trunkPts, trunkRadii, 22, 12, { capEnds: true }),
        matBark
    ));
    animGroup.add(trunkMesh);

    const ringCount = Math.max(7, Math.round(trunkHeight * 1.8));
    const upVec = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < ringCount; i++) {
        const t = 0.13 + (i / (ringCount - 1)) * 0.77;
        const pos = evalTrunkPoint(t);
        const tan = evalTrunkTangent(t);
        const rMid = evalTrunkRadius(t);
        const ringH = 0.11 * S;
        const ringProfile = [
            [0, -ringH * 0.5],
            [rMid * 1.02, -ringH * 0.5],
            [rMid * 1.15, -ringH * 0.12],
            [rMid * 1.12, ringH * 0.25],
            [rMid * 0.98, ringH * 0.5],
            [0, ringH * 0.5]
        ];
        const ringGeo = makeLatheProfile(ringProfile, 12);
        const ringMesh = makeMesh(`palm_bark_ring_${i + 1}`, ringGeo, i % 2 === 0 ? matBarkRing : matBark);
        ringMesh.position.set(pos[0], pos[1], pos[2]);
        ringMesh.quaternion.setFromUnitVectors(upVec, tan);
        ringMesh.rotateY((rand() - 0.5) * 0.25);
        animGroup.add(ringMesh);
    }

    // Flared Surface Buttress Roots (1.6x Root Flare)
    const rootOrigin = evalTrunkPoint(0.06);
    for (let r = 0; r < 5; r++) {
        const ang = (r / 5) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.22;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const reach = (0.58 + rand() * 0.16) * S;
        const rPts = [
            [rootOrigin[0] + ca * L.rTrunkBase * 0.45, trunkBaseY + 0.34 * S, rootOrigin[2] + sa * L.rTrunkBase * 0.45],
            [rootOrigin[0] + ca * reach * 0.55, trunkBaseY + 0.12 * S, rootOrigin[2] + sa * reach * 0.55],
            [rootOrigin[0] + ca * reach, L.rimH * 0.72, rootOrigin[2] + sa * reach]
        ];
        const rootMesh = makeMesh(`palm_root_${r + 1}`, makeTaperedTube(rPts, [0.11 * S, 0.085 * S, 0.045 * S], 10, 8, { capEnds: true }), matBarkRing);
        animGroup.add(rootMesh);
    }

    // Crownshaft Bulb
    const crownPos = evalTrunkPoint(1.0);
    const crownTan = evalTrunkTangent(1.0);
    const crownGroup = makeGroup('palm_crown_group');
    crownGroup.position.set(crownPos[0], crownPos[1], crownPos[2]);
    crownGroup.quaternion.setFromUnitVectors(upVec, crownTan);
    animGroup.add(crownGroup);

    const shaftH = 0.42 * S;
    const shaftPts = [
        [0, -0.06 * S], [L.rTrunkTop * 1.05, -0.06 * S],
        [L.rTrunkTop * 1.48, shaftH * 0.38], [L.rTrunkTop * 1.32, shaftH * 0.78],
        [L.rTrunkTop * 0.75, shaftH], [0, shaftH * 1.04]
    ];
    const crownShaft = markNamedPart(makeMesh('palm_crownshaft', makeLatheProfile(shaftPts, 14), matBarkRing));
    crownGroup.add(crownShaft);

    // 3. Sculpted 3D Arching Palm Fronds (1-3 Tiers)
    const frondCrossSection = [
        [-1.0, -0.18], [-0.45, 0.16], [0.0, 0.34], [0.45, 0.16], [1.0, -0.18], [0.0, -0.04]
    ];

    const buildFrond = (name, len, width, liftH, droopY, leafMat) => {
        const frondPivot = makeGroup(`${name}_grp`);
        const segPts = [
            [0, 0, -0.04 * S],
            [0, liftH * 0.78, len * 0.28],
            [0, liftH, len * 0.56],
            [0, liftH * 0.45 - droopY * 0.35, len * 0.82],
            [0, -droopY, len]
        ];
        const stations = [
            { t: 0.0, profile: frondCrossSection, scaleX: width * 0.18, scaleY: 0.075 * S },
            { t: 0.18, profile: frondCrossSection, scaleX: width * 0.82, scaleY: 0.11 * S },
            { t: 0.48, profile: frondCrossSection, scaleX: width * 1.0, scaleY: 0.105 * S },
            { t: 0.78, profile: frondCrossSection, scaleX: width * 0.68, scaleY: 0.08 * S },
            { t: 1.0, profile: frondCrossSection, scaleX: width * 0.10, scaleY: 0.03 * S }
        ];
        const bladeGeo = makeLoftSurface(segPts, stations, {
            tubularSeg: 10, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
        });
        const bladeMesh = makeMesh(`${name}_blade`, bladeGeo, leafMat);
        frondPivot.add(bladeMesh);

        const ribMesh = makeMesh(
            `${name}_midrib`,
            makeTaperedTube(segPts, [0.048 * S, 0.036 * S, 0.026 * S, 0.018 * S, 0.010 * S], 10, 6, { capEnds: true }),
            matLeafDark
        );
        frondPivot.add(ribMesh);
        return frondPivot;
    };

    const tierConfigs = [
        { count: 6, yOff: shaftH * 0.52, lenMul: 1.0, wMul: 1.0, lift: 0.52 * S, droop: 0.78 * S, azOff: 0.12, mat: matLeafDark },
        { count: 5, yOff: shaftH * 0.72, lenMul: 0.86, wMul: 0.90, lift: 0.68 * S, droop: 0.42 * S, azOff: 0.65, mat: matLeafMid },
        { count: 4, yOff: shaftH * 0.86, lenMul: 0.66, wMul: 0.78, lift: 0.78 * S, droop: 0.08 * S, azOff: 0.30, mat: matLeafTip }
    ];

    for (let ti = 0; ti < L.canopyTiers; ti++) {
        const cfg = tierConfigs[ti];
        for (let fi = 0; fi < cfg.count; fi++) {
            const yaw = cfg.azOff + (fi / cfg.count) * Math.PI * 2 + (rand() - 0.5) * 0.18;
            const len = L.frondLen * cfg.lenMul * (0.94 + rand() * 0.12);
            const wid = L.frondW * cfg.wMul;
            const fGrp = buildFrond(`palm_frond_t${ti + 1}_${fi + 1}`, len, wid, cfg.lift, cfg.droop, cfg.mat);
            fGrp.position.set(0, cfg.yOff, 0);
            fGrp.rotation.set((rand() - 0.5) * 0.08, yaw, (rand() - 0.5) * 0.09);
            crownGroup.add(fGrp);
        }
    }

    // 4. Coastal Boulders, Starfish & Sculpted Sea-Grass Tufts (Always-On Base Story)
    const boulderSpecs = [
        { x: -0.68 * S, z: 0.44 * S, r: 0.25 * S, sx: 1.28, sy: 0.78, sz: 1.08, ry: 0.4 },
        { x: -0.44 * S, z: 0.68 * S, r: 0.16 * S, sx: 1.15, sy: 0.85, sz: 0.95, ry: 1.2 },
        { x: 0.58 * S, z: -0.52 * S, r: 0.22 * S, sx: 1.22, sy: 0.74, sz: 1.12, ry: 2.1 }
    ];
    for (const [bi, b] of boulderSpecs.entries()) {
        const bGeo = bakeConvexEdgeHighlight(makeSmoothBlob(b.r, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 31 + bi * 17 }));
        const boulder = makeMesh(`coastal_boulder_${bi + 1}`, bGeo, matStone);
        boulder.position.set(b.x, L.plinthH * 0.96, b.z);
        boulder.rotation.y = b.ry;
        animGroup.add(boulder);
    }

    const starPts = [];
    for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        const rad = k % 2 === 0 ? 0.145 * S : 0.062 * S;
        starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const starMesh = makeMesh('beach_starfish', makeBeveledExtrude(starPts, 0.042 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.016 * S }), matStarfish);
    starMesh.position.set(0.34 * S, L.plinthH * 1.12, 0.72 * S);
    starMesh.rotation.set(0.14, 0.42, -0.08);
    animGroup.add(starMesh);

    const grassClumps = [
        [-0.56 * S, -0.34 * S],
        [0.42 * S, -0.28 * S],
        [-0.24 * S, 0.54 * S]
    ];
    for (const [ci, [gx, gz]] of grassClumps.entries()) {
        for (let b = 0; b < 3; b++) {
            const ang = (b / 3) * Math.PI * 2 + ci * 0.9;
            const h = (0.34 + rand() * 0.14) * S;
            const spread = (0.18 + rand() * 0.08) * S;
            const gPts = [
                [gx, L.plinthH * 0.96, gz],
                [gx + Math.cos(ang) * spread * 0.5, L.plinthH + h * 0.65, gz + Math.sin(ang) * spread * 0.5],
                [gx + Math.cos(ang) * spread, L.plinthH + h * 0.92, gz + Math.sin(ang) * spread]
            ];
            const blade = makeMesh(`beach_grass_${ci + 1}_${b + 1}`, makeTaperedTube(gPts, [0.032 * S, 0.022 * S, 0.008 * S], 7, 5, { capEnds: true }), b === 0 ? matLeafMid : matLeafDark);
            animGroup.add(blade);
        }
    }

    // 5. Hero Asymmetry: Coconuts + Driftwood Harbor Lantern & Compass Sign
    if (L.hasCoconutsAndLantern) {
        const cocoGeo = makeSmoothBlob(L.rCoconut, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.94, scaleY: 1.16, scaleZ: 0.94, seed: 88 });
        for (let ci = 0; ci < 4; ci++) {
            const ca = (ci / 4) * Math.PI * 2 + 0.4;
            const coco = makeMesh(`palm_coconut_${ci + 1}`, cocoGeo, matCoconut);
            coco.position.set(Math.cos(ca) * (L.rTrunkTop * 1.42), shaftH * 0.22 - (ci % 2) * 0.05 * S, Math.sin(ca) * (L.rTrunkTop * 1.42));
            coco.rotation.set(0.18 * Math.sin(ca), ca, -0.18 * Math.cos(ca));
            crownGroup.add(coco);
        }

        const fallen1 = makeMesh('fallen_coconut_1', cocoGeo, matCoconut);
        fallen1.position.set(0.16 * S, L.plinthH * 1.18 + L.rCoconut * 0.72, 0.42 * S);
        fallen1.rotation.set(1.15, 0.5, 0.25);
        animGroup.add(fallen1);

        const fallen2 = makeMesh('fallen_coconut_2', cocoGeo, matCoconut);
        fallen2.position.set(0.36 * S, L.plinthH * 1.12 + L.rCoconut * 0.68, 0.30 * S);
        fallen2.rotation.set(0.95, 1.8, -0.3);
        animGroup.add(fallen2);
        cocoGeo.dispose();

        // Driftwood Lantern Post (Clamped Strictly Inside Plinth Footprint)
        const postX = 0.74 * S;
        const postZ = 0.46 * S;
        const postH = 1.62 * S;
        const postPts = [
            [postX, L.rimH * 0.65, postZ],
            [postX + 0.05 * S, L.plinthH + postH * 0.55, postZ + 0.04 * S],
            [postX - 0.02 * S, L.plinthH + postH, postZ + 0.08 * S]
        ];
        const lanternPost = markNamedPart(makeMesh('driftwood_lantern_post', makeTaperedTube(postPts, [0.082 * S, 0.068 * S, 0.056 * S], 10, 8, { capEnds: true }), matDriftwood));
        animGroup.add(lanternPost);

        const armY = L.plinthH + postH - 0.14 * S;
        const armEndX = postX - 0.42 * S;
        const armEndZ = postZ + 0.22 * S;
        makeStrutBetween('lantern_cross_arm', [postX + 0.04 * S, armY, postZ + 0.05 * S], [armEndX, armY + 0.06 * S, armEndZ], 0.036 * S, matDriftwood, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_brace', [postX + 0.02 * S, armY - 0.32 * S, postZ + 0.05 * S], [postX - 0.22 * S, armY + 0.02 * S, postZ + 0.14 * S], 0.024 * S, matDriftwood, { parent: animGroup, embed: 0.025 * S });

        const lashPts = [
            [0, -0.05 * S], [0.085 * S, -0.05 * S], [0.095 * S, 0], [0.085 * S, 0.05 * S], [0, 0.05 * S]
        ];
        const ropeLash = makeMesh('lantern_rope_lash', makeLatheProfile(lashPts, 10), matRope);
        ropeLash.position.set(postX - 0.01 * S, armY, postZ + 0.07 * S);
        animGroup.add(ropeLash);

        // Hanging Harbor Lantern (Chained Solidly to Cross-Arm)
        const lanTopY = armY - 0.12 * S;
        makeStrutBetween('lantern_hang_chain', [armEndX, armY + 0.05 * S, armEndZ], [armEndX, lanTopY, armEndZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.018 * S });

        const lanGrp = makeGroup('coastal_lantern_group');
        lanGrp.position.set(armEndX, lanTopY, armEndZ);
        animGroup.add(lanGrp);

        const capPts = [
            [0, 0.02 * S], [0.035 * S, 0.02 * S], [0.055 * S, -0.02 * S],
            [L.rLantern * 1.18, -0.08 * S], [L.rLantern * 1.05, -0.11 * S], [0, -0.11 * S]
        ];
        lanGrp.add(markNamedPart(makeMesh('lantern_brass_cap', makeLatheProfile(capPts, 12), matBrass)));

        const glassPts = [
            [0, -0.10 * S], [L.rLantern * 0.78, -0.10 * S],
            [L.rLantern * 0.86, -0.21 * S], [L.rLantern * 0.74, -0.32 * S], [0, -0.32 * S]
        ];
        lanGrp.add(makeMesh('lantern_glass_body', makeLatheProfile(glassPts, 12), matGlass, false));

        const flamePts = [
            [0, -0.28 * S], [0.042 * S, -0.25 * S], [0.052 * S, -0.20 * S], [0.022 * S, -0.15 * S], [0, -0.13 * S]
        ];
        lanGrp.add(makeMesh('lantern_flame_core', makeLatheProfile(flamePts, 10), matGlow, false));

        const basePts = [
            [0, -0.31 * S], [L.rLantern * 0.96, -0.31 * S],
            [L.rLantern * 0.88, -0.37 * S], [0.04 * S, -0.40 * S], [0, -0.40 * S]
        ];
        lanGrp.add(makeMesh('lantern_brass_base', makeLatheProfile(basePts, 12), matBrass));

        for (let g = 0; g < 4; g++) {
            const ga = (g / 4) * Math.PI * 2 + Math.PI * 0.25;
            const gx = Math.cos(ga) * L.rLantern * 0.86;
            const gz = Math.sin(ga) * L.rLantern * 0.86;
            makeStrutBetween(`lantern_guard_${g + 1}`, [gx, -0.10 * S, gz], [gx, -0.32 * S, gz], 0.009 * S, matBrass, { parent: lanGrp, embed: 0.012 * S });
        }

        // Maritime Compass Plaque Mounted on Driftwood Post
        const plaqueMesh = markNamedPart(makeMesh('coastal_compass_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.30 * S, 0.055 * S, 0.014 * S, 2, 2.5)), matDriftwood));
        plaqueMesh.position.set(postX + 0.03 * S, L.plinthH + postH * 0.48, postZ + 0.08 * S);
        plaqueMesh.rotation.y = 0.24;
        animGroup.add(plaqueMesh);

        const compassMat = makeCanvasDecal('mat_coastal_compass_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#4E3824', primaryColor: '#E8C574', accentColor: '#42B3C8' });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
        mountSurfaceDecal('coastal_compass_face', plaqueMesh, compassMat, [0.24 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup });
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 1.15, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [crownPos[0], crownPos[1] + shaftH + 0.16 * S, crownPos[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthRim, sandDune, trunkMesh], { name: 'col_palm_trunk_base', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addCollider({
        name: 'col_palm_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [crownPos[0], crownPos[1] + 0.25 * S, crownPos[2]],
        radius: L.frondLen * 0.78,
        layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}