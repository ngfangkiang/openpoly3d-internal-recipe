// Asset: sunken_wooden_mast | Pack: underwater | OpenPoly3D V1.0 Recipe
// Underwater shipwreck wooden mast diorama with tilted spar, crow's nest, porous coral, and brass lantern.
export const meta = {
    id: 'sunken_wooden_mast',
    name: 'Sunken Wooden Mast',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environment_landmark', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['underwater', 'shipwreck', 'mast', 'wooden', 'coral', 'nautical', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunken_oak', options: ['sunken_oak', 'abyssal_teal', 'coral_wreck'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.2, step: 0.3 },
        hasCrowsNest: { type: 'boolean', group: 'structure', default: true },
        hasCoralAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunken Oak Mast', values: { colorway: 'sunken_oak', accentColor: '', mastHeight: 4.2, hasCrowsNest: true, hasCoralAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snapped Bare Spar', values: { colorway: 'sunken_oak', accentColor: '', mastHeight: 3.4, hasCrowsNest: false, hasCoralAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Reef Galleon', values: { colorway: 'coral_wreck', accentColor: '', mastHeight: 5.2, hasCrowsNest: true, hasCoralAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Biolume Wreck', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', mastHeight: 4.5, hasCrowsNest: true, hasCoralAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Yardarm Ruins', values: { colorway: 'coral_wreck', accentColor: '#FF9E2C', mastHeight: 4.8, hasCrowsNest: false, hasCoralAndLantern: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sunken_treasure_chest', 'deep_sea_anchor_ruin', 'giant_clam_pearl_reef', 'coral_archway_rock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeBonePivot, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeImplicitBlob, makeSubdividedSheet, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunken_oak', 'abyssal_teal', 'coral_wreck'], 'sunken_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 3.4, 5.2, 4.2);
    const hasCrowsNest = options.hasCrowsNest !== undefined ? Boolean(options.hasCrowsNest) : true;
    const hasCoralAndLantern = options.hasCoralAndLantern !== undefined ? Boolean(options.hasCoralAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, hasCrowsNest, hasCoralAndLantern, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunken_oak: {
            wood: '#6E523A', woodDark: '#4A3626', sand: '#D2B886', rock: '#5C6C73',
            sail: '#DDD2BC', rope: '#A68D64', coral: '#E86A58', kelp: '#2E7A5A',
            iron: '#3A434D', brass: '#C79B46', glow: '#FF9E2C'
        },
        abyssal_teal: {
            wood: '#4B5B5E', woodDark: '#303D42', sand: '#8EA3A0', rock: '#41535E',
            sail: '#BFD0CE', rope: '#7E8E84', coral: '#B85AE6', kelp: '#1E6E6A',
            iron: '#313B44', brass: '#B29656', glow: '#00E5FF'
        },
        coral_wreck: {
            wood: '#825B3C', woodDark: '#573B25', sand: '#E0C592', rock: '#6B747C',
            sail: '#E8DCC6', rope: '#B89B6C', coral: '#FF6B7A', kelp: '#3B8C5A',
            iron: '#3E454E', brass: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunken_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        moundR: 1.58 * S,
        moundH: 0.42 * S,
        mastH: mastHeight * S,
        rMastBase: 0.27 * S,
        rMastTop: 0.16 * S,
        yardSpan: 2.65 * S,
        rYardMid: 0.115 * S,
        rYardTip: 0.068 * S,
        yardY: mastHeight * 0.62 * S,
        nestY: mastHeight * 0.78 * S,
        rNest: 0.56 * S,
        nestH: 0.44 * S,
        tiltX: -0.075,
        tiltZ: -0.155
    });

    const matSand = makeMat('mat_mast_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matRock = makeMat('mat_mast_rock', 'stone_mineral', { color: pal.rock, roughness: 0.88, metalness: 0.03, microKind: 'stone' });
    const matWood = makeMat('mat_mast_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_mast_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.80, metalness: 0.02, microKind: 'bark', weathering: 'subtle' });
    const matSail = makeMat('mat_mast_sail', 'cloth_accent', { color: pal.sail, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matRope = makeMat('mat_mast_rope', 'secondary_trim', { color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matCoral = makeMat('mat_mast_coral', 'organic_skin', { color: pal.coral, roughness: 0.48, metalness: 0.04, microKind: 'scales' });
    const matKelp = makeMat('mat_mast_kelp', 'primary_surface', { color: pal.kelp, roughness: 0.44, metalness: 0.04 });
    const matIron = makeMat('mat_mast_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal' });
    const matBrass = makeMat('mat_mast_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_mast_glass', 'glass_clear', { color: '#9CE4F5', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_mast_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunken_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mast_sand) matByName.mat_mast_sand.color.set(p.sand);
        if (matByName.mat_mast_rock) matByName.mat_mast_rock.color.set(p.rock);
        if (matByName.mat_mast_wood) matByName.mat_mast_wood.color.set(p.wood);
        if (matByName.mat_mast_wood_dark) matByName.mat_mast_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mast_sail) matByName.mat_mast_sail.color.set(p.sail);
        if (matByName.mat_mast_rope) matByName.mat_mast_rope.color.set(p.rope);
        if (matByName.mat_mast_coral) matByName.mat_mast_coral.color.set(p.coral);
        if (matByName.mat_mast_kelp) matByName.mat_mast_kelp.color.set(p.kelp);
        if (matByName.mat_mast_iron) matByName.mat_mast_iron.color.set(p.iron);
        if (matByName.mat_mast_brass) matByName.mat_mast_brass.color.set(p.brass);
        if (matByName.mat_mast_glow) {
            matByName.mat_mast_glow.color.set(g);
            setDayEmissive(matByName.mat_mast_glow, g, 0.25);
            setNightEmissive(matByName.mat_mast_glow, g, 1.55);
        }
    });

    // 1. Seafloor Sandy Plinth Mound & Embedded Reef Rocks
    const moundProfile = [
        [0, 0],
        [L.moundR * 0.96, 0],
        [L.moundR, L.moundH * 0.22],
        [L.moundR * 0.88, L.moundH * 0.62],
        [L.moundR * 0.56, L.moundH * 0.92],
        [0, L.moundH]
    ];
    const moundMesh = markNamedPart(makeMesh('seabed_sand_mound', makeLatheProfile(moundProfile, lodSeg(20, 12), [1.08, 1.0, 0.94]), matSand));
    animGroup.add(moundMesh);

    const reefRocks = [
        { name: 'reef_boulder_fl', pos: [0.82 * S, L.moundH * 0.52, 0.58 * S], r: 0.36 * S, sx: 1.28, sy: 0.72, sz: 1.05, seed: 11 },
        { name: 'reef_boulder_br', pos: [-0.88 * S, L.moundH * 0.56, -0.52 * S], r: 0.42 * S, sx: 1.18, sy: 0.86, sz: 1.12, seed: 23 },
        { name: 'reef_boulder_bl', pos: [0.76 * S, L.moundH * 0.44, -0.74 * S], r: 0.30 * S, sx: 1.12, sy: 0.68, sz: 1.20, seed: 37 },
        { name: 'reef_boulder_fr', pos: [-0.68 * S, L.moundH * 0.42, 0.72 * S], r: 0.26 * S, sx: 1.24, sy: 0.64, sz: 0.96, seed: 49 }
    ];
    for (const rk of reefRocks) {
        const rockMesh = makeMesh(rk.name, makeSmoothBlob(rk.r, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), amp: 0.14, freq: 2.2, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.seed }), matRock);
        rockMesh.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
        rockMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(rockMesh);
    }

    // Broken sunken deck planks half-buried at the base (360-degree storytelling)
    const plankSpecs = [
        { name: 'deck_plank_front', w: 0.96 * S, h: 0.08 * S, d: 0.26 * S, pos: [-0.42 * S, L.moundH * 0.76, 0.52 * S], rot: [0.16, 0.34, -0.08] },
        { name: 'deck_plank_back', w: 1.08 * S, h: 0.08 * S, d: 0.28 * S, pos: [0.28 * S, L.moundH * 0.72, -0.62 * S], rot: [-0.14, -0.48, 0.10] },
        { name: 'deck_plank_side', w: 0.78 * S, h: 0.075 * S, d: 0.22 * S, pos: [-0.74 * S, L.moundH * 0.68, -0.06 * S], rot: [0.06, 1.22, 0.18] }
    ];
    for (const pl of plankSpecs) {
        const pMesh = makeMesh(pl.name, bakeConvexEdgeHighlight(makeRoundedBox(pl.w, pl.h, pl.d, 0.02 * S, 2, 2.4)), matWoodDark);
        pMesh.position.set(pl.pos[0], pl.pos[1], pl.pos[2]);
        pMesh.rotation.set(pl.rot[0], pl.rot[1], pl.rot[2]);
        animGroup.add(pMesh);
    }

    // 2. Tilted Main Wooden Mast Assembly
    const mastBaseWorld = new THREE.Vector3(0, L.moundH * 0.55, 0);
    const mastEuler = new THREE.Euler(L.tiltX, 0, L.tiltZ, 'XYZ');
    const mastTiltGroup = makeGroup('mast_tilt_group');
    mastTiltGroup.position.copy(mastBaseWorld);
    mastTiltGroup.rotation.copy(mastEuler);
    animGroup.add(mastTiltGroup);

    const evalMastRadius = (y) => {
        const t = Math.max(0, Math.min(1, y / L.mastH));
        return L.rMastBase * (1 - t) + L.rMastTop * t;
    };

    const mastProfile = [
        [0, 0],
        [L.rMastBase * 1.18, 0],
        [L.rMastBase * 1.10, L.mastH * 0.08],
        [L.rMastBase * 0.96, L.mastH * 0.26],
        [L.rMastBase * 0.84, L.mastH * 0.52],
        [L.rMastBase * 0.72, L.mastH * 0.78],
        [L.rMastTop, L.mastH * 0.96],
        [L.rMastTop * 0.82, L.mastH],
        [0, L.mastH]
    ];
    const mastShaft = markNamedPart(makeMesh('mast_trunk_main', makeLatheProfile(mastProfile, lodSeg(16, 10)), matWood));
    mastTiltGroup.add(mastShaft);

    // Jagged snapped-wood splinters crowning the broken mast top
    const splinterSpecs = [
        { ang: 0.2, h: 0.44 * S, w: 0.11 * S, d: 0.09 * S, lean: 0.12 },
        { ang: 1.55, h: 0.32 * S, w: 0.10 * S, d: 0.08 * S, lean: -0.09 },
        { ang: 2.95, h: 0.52 * S, w: 0.12 * S, d: 0.09 * S, lean: 0.15 },
        { ang: 4.45, h: 0.26 * S, w: 0.09 * S, d: 0.08 * S, lean: -0.08 }
    ];
    for (let i = 0; i < splinterSpecs.length; i++) {
        const sp = splinterSpecs[i];
        const rOff = L.rMastTop * 0.48;
        const spMesh = makeMesh(`mast_splinter_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(sp.w, sp.h, sp.d, 0.018 * S, 1, 2.5, 0.32)), i % 2 === 0 ? matWood : matWoodDark);
        spMesh.position.set(Math.cos(sp.ang) * rOff, L.mastH + sp.h * 0.36, Math.sin(sp.ang) * rOff);
        spMesh.rotation.set(sp.lean, -sp.ang, sp.lean * 0.6);
        mastTiltGroup.add(spMesh);
    }

    // Chunky Iron Reinforcement Hoops + Oversized Rivets along the Mast
    const hoopHeights = [L.mastH * 0.20, L.mastH * 0.44, L.mastH * 0.68];
    const rivetGeo = makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 6, amp: 0.02 });
    for (let hi = 0; hi < hoopHeights.length; hi++) {
        const hy = hoopHeights[hi];
        const rHoop = evalMastRadius(hy) + 0.022 * S;
        const hBand = 0.11 * S;
        const bandProf = [
            [0, -hBand * 0.5],
            [rHoop * 0.94, -hBand * 0.5],
            [rHoop, -hBand * 0.34],
            [rHoop, hBand * 0.34],
            [rHoop * 0.94, hBand * 0.5],
            [0, hBand * 0.5]
        ];
        const bandMesh = makeMesh(`mast_iron_hoop_${hi + 1}`, makeLatheProfile(bandProf, lodSeg(16, 10)), matIron);
        bandMesh.position.set(0, hy, 0);
        mastTiltGroup.add(bandMesh);
        for (let ri = 0; ri < 6; ri++) {
            const ang = (ri / 6) * Math.PI * 2 + hi * 0.5;
            const riv = makeMesh(`hoop_rivet_${hi + 1}_${ri + 1}`, rivetGeo, matBrass, false);
            riv.position.set(Math.cos(ang) * (rHoop + 0.004 * S), hy, Math.sin(ang) * (rHoop + 0.004 * S));
            mastTiltGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 3. Tilted Cross Yardarm Spar & Rope Lashings
    const yardPivotPos = new THREE.Vector3(0, L.yardY, evalMastRadius(L.yardY) + L.rYardMid * 0.72);
    const yardGroup = makeGroup('mast_yardarm_group');
    yardGroup.position.copy(yardPivotPos);
    yardGroup.rotation.set(0, 0.08, 0.14);
    mastTiltGroup.add(yardGroup);

    const halfYard = L.yardSpan * 0.5;
    const yardProf = [
        [0, -halfYard],
        [L.rYardTip * 0.88, -halfYard],
        [L.rYardTip, -halfYard * 0.88],
        [L.rYardMid * 0.94, -halfYard * 0.35],
        [L.rYardMid, 0],
        [L.rYardMid * 0.94, halfYard * 0.35],
        [L.rYardTip, halfYard * 0.88],
        [L.rYardTip * 0.82, halfYard],
        [0, halfYard]
    ];
    const yardGeo = makeLatheProfile(yardProf, lodSeg(14, 10));
    yardGeo.rotateZ(-Math.PI * 0.5);
    const yardMesh = markNamedPart(makeMesh('mast_yardarm_spar', yardGeo, matWood));
    yardGroup.add(yardMesh);

    // Brass End Caps on Yardarm
    const capProf = [[0, 0], [L.rYardTip * 1.18, 0], [L.rYardTip * 1.12, 0.12 * S], [0, 0.13 * S]];
    const capGeo = makeLatheProfile(capProf, lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`yardarm_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.position.set(sgn * (halfYard - 0.06 * S), 0, 0);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        yardGroup.add(cap);
    }
    capGeo.dispose();

    // Crossed Rope Lashing Coils binding Yardarm to Mast
    const rMastYard = evalMastRadius(L.yardY);
    for (const sgn of [-1, 1]) {
        const lashPts = [
            [sgn * 0.16 * S, 0.14 * S, -rMastYard * 1.06],
            [sgn * 0.24 * S, 0.06 * S, 0.04 * S],
            [sgn * 0.14 * S, -0.10 * S, rMastYard + L.rYardMid * 1.55],
            [-sgn * 0.14 * S, 0.10 * S, rMastYard + L.rYardMid * 1.55],
            [-sgn * 0.24 * S, -0.06 * S, 0.04 * S],
            [-sgn * 0.16 * S, -0.14 * S, -rMastYard * 1.06]
        ];
        const lashMesh = makeMesh(`yard_rope_lashing_${sgn > 0 ? 'a' : 'b'}`, makeTaperedTube(lashPts, 0.032 * S, 18, 8, { closed: true }), matRope);
        lashMesh.position.set(0, L.yardY, 0);
        mastTiltGroup.add(lashMesh);
    }

    // 4. Skinned Tattered Underwater Sail hanging from the Yardarm
    const yardLocalSailAnchor = new THREE.Vector3(-0.22 * S, -L.rYardMid * 0.55, 0);
    const sailAttachInMast = yardLocalSailAnchor.clone().applyEuler(yardGroup.rotation).add(yardPivotPos);
    const sailAttachWorld = sailAttachInMast.clone().applyEuler(mastEuler).add(mastBaseWorld);

    const sailW = L.yardSpan * 0.52;
    const sailH = L.mastH * 0.34;
    const flagPivot = makeBonePivot('flag_pivot', animGroup, [sailAttachWorld.x, sailAttachWorld.y, sailAttachWorld.z], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 28], y: [-18, 18], z: [-18, 18] }
    });
    const sailGeo = makeSubdividedSheet(sailW, sailH, 0.018 * S, {
        segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.70,
        curveZ: 0.16 * S, pleatAmp: 0.038 * S, pleatCount: 3, centered: false
    });
    const sailRig = bindAutoSkinByAxis('tattered_sail_sheet', sailGeo, matSail, {
        boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot, shadow: true
    });
    if (sailRig && sailRig.mesh) {
        sailRig.mesh.receiveShadow = false;
        markNamedPart(sailRig.mesh);
    }

    // 5. Optional Crow's Nest Platform, Support Knees & 512px Compass Plaque
    if (hasCrowsNest) {
        const rMastNest = evalMastRadius(L.nestY);
        const deckProf = [
            [0, 0],
            [L.rNest * 0.94, 0],
            [L.rNest * 1.04, 0.05 * S],
            [L.rNest * 1.02, 0.11 * S],
            [0, 0.11 * S]
        ];
        const nestDeck = markNamedPart(makeMesh('crows_nest_deck', makeLatheProfile(deckProf, lodSeg(16, 10)), matWoodDark));
        nestDeck.position.set(0, L.nestY, 0);
        mastTiltGroup.add(nestDeck);

        // Thick slatted wooden tub rim (open-top ring via beveled extrude with inner hole)
        const outerPts = [];
        const innerPts = [];
        const rimSegs = lodSeg(14, 10);
        for (let k = 0; k < rimSegs; k++) {
            const a = (k / rimSegs) * Math.PI * 2;
            outerPts.push([Math.cos(a) * L.rNest, Math.sin(a) * L.rNest]);
            innerPts.push([Math.cos(a) * (L.rNest - 0.085 * S), Math.sin(a) * (L.rNest - 0.085 * S)]);
        }
        const tubGeo = makeBeveledExtrude(outerPts, L.nestH, 0.018 * S, { axis: 'y', holes: [innerPts], cornerRadius: 0.015 * S });
        const nestTub = markNamedPart(makeMesh('crows_nest_tub', tubGeo, matWood));
        nestTub.position.set(0, L.nestY + 0.09 * S + L.nestH * 0.5, 0);
        mastTiltGroup.add(nestTub);

        // Iron rim hoop wrapping the crow's nest
        const rimRingPts = [];
        const rimHolePts = [];
        for (let k = 0; k < rimSegs; k++) {
            const a = (k / rimSegs) * Math.PI * 2;
            rimRingPts.push([Math.cos(a) * (L.rNest + 0.022 * S), Math.sin(a) * (L.rNest + 0.022 * S)]);
            rimHolePts.push([Math.cos(a) * (L.rNest - 0.015 * S), Math.sin(a) * (L.rNest - 0.015 * S)]);
        }
        const nestRim = makeMesh('crows_nest_iron_rim', makeBeveledExtrude(rimRingPts, 0.075 * S, 0.012 * S, { axis: 'y', holes: [rimHolePts] }), matIron);
        nestRim.position.set(0, L.nestY + L.nestH * 0.72, 0);
        mastTiltGroup.add(nestRim);

        // 4 Timber Support Knees bracing Crow's Nest to Mast
        for (let ki = 0; ki < 4; ki++) {
            const ang = (ki / 4) * Math.PI * 2 + Math.PI * 0.25;
            makeStrutBetween(
                `crows_nest_knee_${ki + 1}`,
                [Math.cos(ang) * (rMastNest * 0.85), L.nestY - 0.34 * S, Math.sin(ang) * (rMastNest * 0.85)],
                [Math.cos(ang) * (L.rNest * 0.82), L.nestY + 0.04 * S, Math.sin(ang) * (L.rNest * 0.82)],
                0.045 * S, matWoodDark, { parent: mastTiltGroup, embed: 0.03 * S }
            );
        }

        // Front Medallion Plaque + 512px Maritime Compass Decal
        const plaqueBoard = makeMesh('crows_nest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.38 * S, 0.06 * S, 0.02 * S, 2, 2.5)), matBrass);
        plaqueBoard.position.set(0, L.nestY + L.nestH * 0.54, L.rNest + 0.015 * S);
        mastTiltGroup.add(plaqueBoard);

        const compassMat = makeCanvasDecal('mat_mast_compass_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: glowHex });
        }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
        mountSurfaceDecal('mast_compass_crest', plaqueBoard, compassMat, [0.32 * S, 0.32 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: mastTiltGroup
        });
    }

    // 6. Optional Porous Coral Reefs, Kelp Fronds & Hanging Brass Ship Lantern
    let lanternWorldPos = new THREE.Vector3(0.65 * S, L.yardY, 0.25 * S);
    if (hasCoralAndLantern) {
        // Porous organic coral cluster via makeImplicitBlob (add capsules + sub pores)
        const coralGeoA = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.06 * S, 0.42 * S, 0.04 * S], r: [0.16 * S, 0.09 * S] },
            { op: 'add', a: [0.02 * S, 0.18 * S, 0.02 * S], b: [0.28 * S, 0.46 * S, 0.14 * S], r: [0.11 * S, 0.07 * S] },
            { op: 'add', a: [-0.02 * S, 0.14 * S, 0], b: [-0.24 * S, 0.38 * S, -0.10 * S], r: [0.11 * S, 0.07 * S] },
            { op: 'sub', pos: [0.08 * S, 0.22 * S, 0.11 * S], r: 0.06 * S }
        ], { resolution: 18, blend: 0.08 * S, noiseAmp: 0.018 * S, seed: 71 });
        const coralA = markNamedPart(makeMesh('coral_cluster_front', coralGeoA, matCoral));
        coralA.position.set(0.46 * S, L.moundH * 0.72, 0.36 * S);
        coralA.rotation.y = 0.45;
        animGroup.add(coralA);

        const coralGeoB = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [-0.08 * S, 0.36 * S, -0.04 * S], r: [0.15 * S, 0.08 * S] },
            { op: 'add', a: [-0.04 * S, 0.14 * S, 0], b: [0.18 * S, 0.34 * S, -0.16 * S], r: [0.10 * S, 0.065 * S] },
            { op: 'sub', pos: [-0.05 * S, 0.18 * S, -0.10 * S], r: 0.055 * S }
        ], { resolution: 16, blend: 0.07 * S, noiseAmp: 0.015 * S, seed: 83 });
        const coralB = makeMesh('coral_cluster_back', coralGeoB, matCoral);
        coralB.position.set(-0.52 * S, L.moundH * 0.68, -0.34 * S);
        coralB.rotation.y = -1.1;
        animGroup.add(coralB);

        // Bioluminescent coral polyps (small localized emissive accents <= 10%)
        const polypGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });
        for (const [pi, px, py, pz] of [
            [1, 0.52 * S, L.moundH * 0.72 + 0.42 * S, 0.40 * S],
            [2, 0.72 * S, L.moundH * 0.72 + 0.46 * S, 0.48 * S],
            [3, -0.58 * S, L.moundH * 0.68 + 0.36 * S, -0.38 * S]
        ]) {
            const poly = makeMesh(`biolume_polyp_${pi}`, polypGeo, matGlow, false);
            poly.position.set(px, py, pz);
            animGroup.add(poly);
        }
        polypGeo.dispose();

        // Swaying Kelp Ribbon Fronds rooted in Seabed
        const kelpSpecs = [
            { name: 'kelp_frond_1', x: -0.44 * S, z: 0.24 * S, h: 1.38 * S, swayX: 0.18 * S, swayZ: 0.12 * S },
            { name: 'kelp_frond_2', x: -0.56 * S, z: 0.10 * S, h: 1.02 * S, swayX: -0.14 * S, swayZ: 0.16 * S },
            { name: 'kelp_frond_3', x: 0.56 * S, z: -0.26 * S, h: 1.24 * S, swayX: 0.16 * S, swayZ: -0.14 * S }
        ];
        for (const kp of kelpSpecs) {
            const pts = [
                [kp.x, L.moundH * 0.60, kp.z],
                [kp.x + kp.swayX * 0.4, L.moundH * 0.60 + kp.h * 0.35, kp.z + kp.swayZ * 0.5],
                [kp.x - kp.swayX * 0.3, L.moundH * 0.60 + kp.h * 0.70, kp.z + kp.swayZ * 0.8],
                [kp.x + kp.swayX * 0.6, L.moundH * 0.60 + kp.h, kp.z + kp.swayZ]
            ];
            const kMesh = makeMesh(kp.name, makeTaperedTube(pts, [0.055 * S, 0.068 * S, 0.048 * S, 0.012 * S], 14, 6, { profile: 'ribbon', aspect: 0.24 }), matKelp);
            animGroup.add(kMesh);
        }

        // Hanging Brass Ship Lantern suspended straight down from the +X Yardarm Tip
        const tipInYard = new THREE.Vector3(halfYard * 0.84, -L.rYardTip * 0.65, 0);
        const tipInMast = tipInYard.clone().applyEuler(yardGroup.rotation).add(yardPivotPos);
        const hookWorld = tipInMast.clone().applyEuler(mastEuler).add(mastBaseWorld);

        const chainLen = 0.46 * S;
        const lanternTopY = hookWorld.y - chainLen;
        lanternWorldPos = new THREE.Vector3(hookWorld.x, lanternTopY - 0.18 * S, hookWorld.z);

        makeStrutBetween('lantern_chain_link', [hookWorld.x, hookWorld.y + 0.02 * S, hookWorld.z], [hookWorld.x, lanternTopY + 0.02 * S, hookWorld.z], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const capLathe = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.15 * S, 0.03 * S], [0.08 * S, 0.10 * S], [0.035 * S, 0.13 * S], [0, 0.14 * S]
        ], lodSeg(12, 8));
        const lanternCap = markNamedPart(makeMesh('ship_lantern_cap', capLathe, matBrass));
        lanternCap.position.set(hookWorld.x, lanternTopY - 0.10 * S, hookWorld.z);
        animGroup.add(lanternCap);

        const lanternBase = makeMesh('ship_lantern_base', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.14 * S, 0.05 * S], [0.12 * S, 0.07 * S], [0, 0.07 * S]
        ], lodSeg(12, 8)), matBrass);
        lanternBase.position.set(hookWorld.x, lanternTopY - 0.34 * S, hookWorld.z);
        animGroup.add(lanternBase);

        const lanternGlass = makeMesh('ship_lantern_glass', makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.115 * S, 0.10 * S], [0.105 * S, 0.20 * S], [0, 0.20 * S]
        ], lodSeg(12, 8)), matGlass, false);
        lanternGlass.position.set(hookWorld.x, lanternTopY - 0.28 * S, hookWorld.z);
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh('ship_lantern_core', makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.35 }), matGlow, false));
        lanternCore.position.set(hookWorld.x, lanternTopY - 0.18 * S, hookWorld.z);
        animGroup.add(lanternCore);

        for (let ci = 0; ci < 4; ci++) {
            const ca = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = hookWorld.x + Math.cos(ca) * 0.125 * S;
            const cz = hookWorld.z + Math.sin(ca) * 0.125 * S;
            makeStrutBetween(`lantern_cage_bar_${ci + 1}`, [cx, lanternTopY - 0.09 * S, cz], [cx, lanternTopY - 0.30 * S, cz], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
    }

    // 7. Coiled Hemp Rope & Barnacle Clusters around Lower Mast Base (Always Present for Richness)
    const coilPts = [];
    for (let k = 0; k <= 24; k++) {
        const a = (k / 24) * Math.PI * 4.4;
        const rC = 0.28 * S + (k / 24) * 0.14 * S;
        const yC = L.moundH * 0.84 + (k / 24) * 0.07 * S;
        coilPts.push([0.44 * S + Math.cos(a) * rC * 0.65, yC, -0.32 * S + Math.sin(a) * rC * 0.65]);
    }
    const ropeCoil = makeMesh('seabed_rope_coil', makeTaperedTube(coilPts, 0.028 * S, 24, 6), matRope);
    animGroup.add(ropeCoil);

    const barnacleGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.036 * S, 0.052 * S], [0.020 * S, 0.058 * S], [0, 0.035 * S]], 8);
    const barnacleLocs = [
        { y: L.mastH * 0.10, ang: 0.4 }, { y: L.mastH * 0.13, ang: 0.72 },
        { y: L.mastH * 0.11, ang: 2.8 }, { y: L.mastH * 0.16, ang: 3.15 },
        { y: L.mastH * 0.26, ang: 4.9 }, { y: L.mastH * 0.29, ang: 5.2 }
    ];
    for (let bi = 0; bi < barnacleLocs.length; bi++) {
        const bl = barnacleLocs[bi];
        const rB = evalMastRadius(bl.y) - 0.012 * S;
        const bMesh = makeMesh(`mast_barnacle_${bi + 1}`, barnacleGeo, matRock, false);
        bMesh.position.set(Math.cos(bl.ang) * rB, bl.y, Math.sin(bl.ang) * rB);
        bMesh.rotation.set(0, -bl.ang, -Math.PI * 0.5);
        mastTiltGroup.add(bMesh);
    }
    barnacleGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    const topWorld = new THREE.Vector3(0, L.mastH + 0.10 * S, 0).applyEuler(mastEuler).add(mastBaseWorld);
    addSocket('front_entry', animGroup, [0, L.moundH * 0.52, L.moundR * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [topWorld.x, topWorld.y, topWorld.z], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasCoralAndLantern) {
        addSocket('lantern_fx', animGroup, [lanternWorldPos.x, lanternWorldPos.y, lanternWorldPos.z], [0, 0, 0], { accepts: ['vfx_status'] });
    }

    addAutoCollider(moundMesh, { name: 'col_mast_seabed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mastShaft, { name: 'col_mast_trunk', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(yardMesh, { name: 'col_mast_yardarm', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}