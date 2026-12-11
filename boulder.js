// Asset: boulder | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (biome_rock_scatter) | Rig: static_diorama
// Stylized vinyl_chibi chiseled boulder cluster with moss cushions, quartz crystals, cairn & carved rune tablet.

export const meta = {
    id: 'boulder',
    name: 'Stylized Forest Boulder',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'cover_prop', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['boulder', 'rock', 'nature', 'forest', 'stone', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'sandstone_canyon', 'basalt_crystal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderWidth: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.65, step: 0.1 },
        boulderHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.45, step: 0.1 },
        hasMossAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Granite Boulder', values: { colorway: 'mossy_granite', accentColor: '', boulderWidth: 1.25, boulderHeight: 1.05, hasMossAndCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Trail Rock', values: { colorway: 'mossy_granite', accentColor: '', boulderWidth: 0.95, boulderHeight: 0.75, hasMossAndCrystals: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Canyon Monolith', values: { colorway: 'sandstone_canyon', accentColor: '', boulderWidth: 1.65, boulderHeight: 1.45, hasMossAndCrystals: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glowing Basalt Cluster', values: { colorway: 'basalt_crystal', accentColor: '#00E5FF', boulderWidth: 1.35, boulderHeight: 1.15, hasMossAndCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Flat Sandstone', values: { colorway: 'sandstone_canyon', accentColor: '#FF9E2C', boulderWidth: 1.55, boulderHeight: 0.85, hasMossAndCrystals: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pine_tree', 'wooden_camp_signpost', 'forest_mushroom_cluster', 'stone_trail_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_granite', 'sandstone_canyon', 'basalt_crystal'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderWidth = clamp(options.boulderWidth, 0.95, 1.65, 1.25);
    const boulderHeight = clamp(options.boulderHeight, 0.75, 1.45, 1.05);
    const hasMossAndCrystals = options.hasMossAndCrystals !== undefined ? Boolean(options.hasMossAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, boulderWidth, boulderHeight, hasMossAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mossy_granite: {
            stone: '#7A828E',
            strata: '#5B6370',
            soil: '#6E5540',
            moss: '#56A846',
            mossDark: '#2E6F40',
            cap: '#C93B4B',
            stem: '#F5E9D6',
            crystal: '#4DE8FF',
            rune: '#72F2FF'
        },
        sandstone_canyon: {
            stone: '#C68B59',
            strata: '#9E6238',
            soil: '#8A5A36',
            moss: '#7A9A42',
            mossDark: '#4D6B2A',
            cap: '#D97B2B',
            stem: '#F4E4C8',
            crystal: '#FFAE38',
            rune: '#FFC55C'
        },
        basalt_crystal: {
            stone: '#48505C',
            strata: '#323842',
            soil: '#3D3A3E',
            moss: '#3A8B7A',
            mossDark: '#235952',
            cap: '#7B4AE2',
            stem: '#DCE4EC',
            crystal: '#00E5FF',
            rune: '#40F0FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_granite;
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        bw: boulderWidth * S,
        bh: boulderHeight * S,
        bd: boulderWidth * 0.88 * S,
        rMound: boulderWidth * 0.72 * S,
        moundH: 0.14 * S,
        capLedgeY: boulderHeight * 0.76 * S,
        tabletW: 0.34 * S,
        tabletH: 0.42 * S,
        tabletD: 0.09 * S,
        hasMossAndCrystals: hasMossAndCrystals ? 1 : 0
    });

    const matStone = makeMat('mat_boulder_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoBottom: 0.56,
        aoTop: 1.04
    });
    const matStrata = makeMat('mat_boulder_strata', 'secondary_trim', {
        color: pal.strata,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle',
        aoBottom: 0.54,
        aoTop: 1.02
    });
    const matSoil = makeMat('mat_boulder_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.92,
        metalness: 0.01,
        microKind: 'stone',
        aoBottom: 0.52,
        aoTop: 1.0
    });
    const matMoss = makeMat('mat_boulder_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoBottom: 0.62,
        aoTop: 1.06
    });
    const matCrystal = makeMat('mat_boulder_crystal', 'emissive_core', {
        color: crystalHex,
        roughness: 0.12,
        metalness: 0.18,
        hdrMetalness: 0.36,
        emissive: crystalHex,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: crystalHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: crystalHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matMushCap = makeMat('mat_boulder_mushroom_cap', 'cloth_accent', {
        color: pal.cap,
        roughness: 0.34,
        metalness: 0.04,
        surfaceFinish: 'glossy'
    });
    const matMushStem = makeMat('mat_boulder_mushroom_stem', 'organic_skin', {
        color: pal.stem,
        roughness: 0.62,
        metalness: 0.02
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256,
        seed: seed + 17,
        baseColor: pal.mossDark,
        tipColor: pal.moss
    });
    const matFern = makeMat('mat_boulder_fern', 'primary_surface', {
        color: '#FFFFFF',
        map: fernTex,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.68,
        metalness: 0.02,
        aoBottom: 0.48,
        aoTop: 1.04
    });

    const matRuneDecal = makeCanvasDecal('mat_boulder_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = runeHex;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.strokeRect(w * 0.14, h * 0.12, w * 0.72, h * 0.76);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - h * 0.08, w * 0.18, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy + h * 0.10);
        ctx2d.lineTo(cx, h * 0.78);
        ctx2d.moveTo(cx - w * 0.16, cy + h * 0.20);
        ctx2d.lineTo(cx, cy + h * 0.10);
        ctx2d.lineTo(cx + w * 0.16, cy + h * 0.20);
        ctx2d.stroke();
        ctx2d.fillStyle = runeHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - h * 0.08, w * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        roughness: 0.28,
        metalness: 0.12,
        transparent: true,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
        const cHex = rHex(applied.accentColor, p.crystal);
        const rColor = rHex(applied.accentColor, p.rune);
        if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.stone);
        if (matByName.mat_boulder_strata) matByName.mat_boulder_strata.color.set(p.strata);
        if (matByName.mat_boulder_soil) matByName.mat_boulder_soil.color.set(p.soil);
        if (matByName.mat_boulder_moss) matByName.mat_boulder_moss.color.set(p.moss);
        if (matByName.mat_boulder_mushroom_cap) matByName.mat_boulder_mushroom_cap.color.set(p.cap);
        if (matByName.mat_boulder_mushroom_stem) matByName.mat_boulder_mushroom_stem.color.set(p.stem);
        if (matByName.mat_boulder_crystal) {
            matByName.mat_boulder_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_boulder_crystal, cHex, 0.18);
            setNightEmissive(matByName.mat_boulder_crystal, cHex, 1.35);
        }
        if (matByName.mat_boulder_rune_decal) {
            setDayEmissive(matByName.mat_boulder_rune_decal, rColor, 0.12);
            setNightEmissive(matByName.mat_boulder_rune_decal, rColor, 1.15);
        }
    });

    // 1. Grounded earth/gravel base mound (flat bottom strictly at y = 0)
    const moundProfile = [
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound, L.moundH * 0.28],
        [L.rMound * 0.90, L.moundH * 0.80],
        [L.rMound * 0.62, L.moundH],
        [0, L.moundH]
    ];
    const soilGeo = makeFaceted(makeLatheProfile(moundProfile, 14, [1.06, 1.0, 0.94]));
    const soilMound = markNamedPart(makeMesh('boulder_soil_mound', soilGeo, matSoil));
    soilMound.position.set(0, 0, 0);
    animGroup.add(soilMound);

    // 2. Primary hero monolith sculpted via makeImplicitBlob + chiseled facets
    const rawHeroGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.bh * 0.44, 0], rx: L.bw * 0.46, ry: L.bh * 0.44, rz: L.bd * 0.44 },
        { op: 'add', pos: [L.bw * 0.16, L.bh * 0.62, -L.bd * 0.08], rx: L.bw * 0.34, ry: L.bh * 0.34, rz: L.bd * 0.34 },
        { op: 'add', pos: [-L.bw * 0.18, L.bh * 0.36, L.bd * 0.12], rx: L.bw * 0.32, ry: L.bh * 0.30, rz: L.bd * 0.30 },
        { op: 'add', pos: [0.02 * S, L.bh * 0.24, -L.bd * 0.18], rx: L.bw * 0.38, ry: L.bh * 0.28, rz: L.bd * 0.32 },
        { op: 'sub', pos: [-L.bw * 0.28, L.bh * 0.74, L.bd * 0.26], r: L.bw * 0.22 },
        { op: 'sub', pos: [L.bw * 0.32, L.bh * 0.22, L.bd * 0.28], r: L.bw * 0.18 }
    ], { resolution: 22, blend: 0.22, noiseAmp: 0.032 * S, noiseFreq: 2.4, creaseAO: 0.24, seed: seed + 3 });
    const heroGeo = bakeConvexEdgeHighlight(makeFaceted(rawHeroGeo), 0.14);
    const heroRock = markNamedPart(makeMesh('boulder_hero_monolith', heroGeo, matStone));
    heroRock.position.set(0, L.moundH * 0.35, 0);
    animGroup.add(heroRock);

    // 3. Secondary flanking rocks & rear buttress (360-degree massing)
    const flankLGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.bw * 0.26, {
        wSeg: 8, hSeg: 7, amp: 0.16, scaleX: 1.18, scaleY: 0.84, scaleZ: 1.05, seed: seed + 11
    })), 0.13);
    const flankL = markNamedPart(makeMesh('boulder_flank_rock_l', flankLGeo, matStrata));
    flankL.position.set(L.bw * 0.36, L.bh * 0.26 + L.moundH * 0.4, L.bd * 0.18);
    flankL.rotation.set(0.06, 0.38, -0.14);
    animGroup.add(flankL);

    const flankRGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.bw * 0.24, {
        wSeg: 8, hSeg: 7, amp: 0.15, scaleX: 1.12, scaleY: 0.92, scaleZ: 1.15, seed: seed + 19
    })), 0.13);
    const flankR = markNamedPart(makeMesh('boulder_flank_rock_r', flankRGeo, matStone));
    flankR.position.set(-L.bw * 0.34, L.bh * 0.28 + L.moundH * 0.4, -L.bd * 0.14);
    flankR.rotation.set(-0.08, -0.45, 0.12);
    animGroup.add(flankR);

    const backGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.bw * 0.28, {
        wSeg: 8, hSeg: 7, amp: 0.14, scaleX: 1.24, scaleY: 0.88, scaleZ: 0.96, seed: seed + 29
    })), 0.12);
    const backButtress = markNamedPart(makeMesh('boulder_back_buttress', backGeo, matStrata));
    backButtress.position.set(L.bw * 0.08, L.bh * 0.30 + L.moundH * 0.35, -L.bd * 0.34);
    backButtress.rotation.set(-0.12, 0.18, 0.05);
    animGroup.add(backButtress);

    // 4. Stepped capstone ledge & geological strata ribs
    const capSlabGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.bw * 0.50, 0.18 * S, L.bd * 0.42, 0.045 * S, 2, 2.35, 0.90)), 0.14);
    const capSlab = markNamedPart(makeMesh('boulder_cap_slab', capSlabGeo, matStrata));
    capSlab.position.set(L.bw * 0.12, L.capLedgeY, -L.bd * 0.06);
    capSlab.rotation.set(0.03, 0.22, -0.04);
    animGroup.add(capSlab);

    const strata1Geo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.bw * 0.56, 0.15 * S, L.bd * 0.26, 0.035 * S, 2, 2.4, 0.92)), 0.12);
    const strata1 = makeMesh('boulder_strata_band_1', strata1Geo, matStrata);
    strata1.position.set(-L.bw * 0.06, L.bh * 0.32 + L.moundH * 0.4, L.bd * 0.28);
    strata1.rotation.set(0.08, -0.18, -0.07);
    animGroup.add(strata1);

    const strata2Geo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.bw * 0.44, 0.13 * S, L.bd * 0.24, 0.03 * S, 2, 2.4, 0.94)), 0.12);
    const strata2 = makeMesh('boulder_strata_band_2', strata2Geo, matStrata);
    strata2.position.set(L.bw * 0.24, L.bh * 0.50 + L.moundH * 0.3, -L.bd * 0.18);
    strata2.rotation.set(-0.06, 0.62, 0.09);
    animGroup.add(strata2);

    // 5. Hero asymmetric trail-cairn stones stacked on capstone ledge
    const cairn1Geo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.12 * S, { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: 1.32, scaleY: 0.56, scaleZ: 1.18, seed: seed + 41 })), 0.12);
    const cairn1 = markNamedPart(makeMesh('boulder_cairn_stone_1', cairn1Geo, matStone));
    cairn1.position.set(L.bw * 0.18, L.capLedgeY + 0.12 * S, -L.bd * 0.04);
    cairn1.rotation.set(0.02, 0.4, -0.03);
    animGroup.add(cairn1);

    const cairn2Geo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.24, scaleY: 0.54, scaleZ: 1.12, seed: seed + 43 })), 0.12);
    const cairn2 = makeMesh('boulder_cairn_stone_2', cairn2Geo, matStrata);
    cairn2.position.set(L.bw * 0.17, L.capLedgeY + 0.21 * S, -L.bd * 0.03);
    cairn2.rotation.set(-0.03, -0.5, 0.04);
    animGroup.add(cairn2);

    // 6. Carved waypoint rune tablet mounted proudly on front-right slope
    const tabletGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.tabletW, L.tabletH, L.tabletD, 0.024 * S, 2, 2.45, 0.92)), 0.14);
    const runeTablet = markNamedPart(makeMesh('boulder_rune_tablet', tabletGeo, matStrata));
    runeTablet.position.set(-L.bw * 0.12, L.bh * 0.42 + L.moundH * 0.45, L.bd * 0.40);
    runeTablet.rotation.set(-0.16, -0.22, 0.03);
    animGroup.add(runeTablet);

    mountSurfaceDecal('boulder_rune_decal', runeTablet, matRuneDecal, [L.tabletW * 0.80, L.tabletH * 0.80], {
        face: '+z',
        surfaceOffset: 0.006 * S,
        parent: animGroup
    });

    // 7. Ring of 6 grounded talus pebbles in non-overlapping perimeter footprints
    const pebbleSpecs = [
        [0.48, 0.36, 0.11, 1.25, 0.72, 1.05],
        [-0.46, 0.32, 0.10, 1.18, 0.68, 1.12],
        [0.54, -0.18, 0.12, 1.30, 0.76, 0.98],
        [-0.50, -0.26, 0.11, 1.15, 0.70, 1.20],
        [0.18, 0.50, 0.09, 1.28, 0.64, 1.08],
        [-0.14, -0.50, 0.10, 1.22, 0.74, 1.04]
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const [px, pz, rPeb, sx, sy, sz] = pebbleSpecs[i];
        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPeb * S, {
            wSeg: 7, hSeg: 6, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seed + 60 + i * 7
        })), 0.10);
        const peb = makeMesh(`boulder_pebble_${i + 1}`, pebGeo, i % 2 === 0 ? matStone : matStrata);
        const jitterA = (rand() - 0.5) * 0.12;
        peb.position.set(px * L.bw, L.moundH * 0.55 + rPeb * sy * 0.35 * S, pz * L.bd);
        peb.rotation.set(jitterA, i * 1.1, -jitterA * 0.8);
        animGroup.add(peb);
    }

    // 8. Optional biome detail: vinyl moss cushions, mineral crystals, ferns & mushrooms
    if (hasMossAndCrystals) {
        const mossSpecs = [
            [L.bw * 0.02, L.bh * 0.86 + L.moundH * 0.28, -L.bd * 0.14, 0.24, 1.35, 0.52, 1.15, 0.06, 0.3, -0.10],
            [L.bw * 0.30, L.bh * 0.44 + L.moundH * 0.32, L.bd * 0.14, 0.19, 1.28, 0.48, 1.12, 0.14, 0.5, -0.26],
            [-L.bw * 0.28, L.bh * 0.48 + L.moundH * 0.30, -L.bd * 0.14, 0.18, 1.22, 0.50, 1.18, -0.10, -0.4, 0.22]
        ];
        for (let m = 0; m < mossSpecs.length; m++) {
            const [mx, my, mz, rMoss, sx, sy, sz, rx, ry, rz] = mossSpecs[m];
            const mossGeo = makeSmoothBlob(rMoss * S, {
                wSeg: 10, hSeg: 8, amp: 0.13, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seed + 101 + m * 13
            });
            const mossMesh = makeMesh(`boulder_moss_cap_${m + 1}`, mossGeo, matMoss);
            mossMesh.position.set(mx, my, mz);
            mossMesh.rotation.set(rx, ry, rz);
            animGroup.add(mossMesh);
        }

        const crystalSpecs = [
            [-L.bw * 0.32, L.bh * 0.32 + L.moundH * 0.45, L.bd * 0.16, 0.075, 0.38, 0.22, 0.18, 0.34],
            [-L.bw * 0.38, L.bh * 0.24 + L.moundH * 0.45, L.bd * 0.22, 0.058, 0.28, 0.36, -0.24, 0.52],
            [-L.bw * 0.26, L.bh * 0.26 + L.moundH * 0.45, L.bd * 0.25, 0.050, 0.23, 0.44, 0.42, 0.18],
            [L.bw * 0.32, L.bh * 0.36 + L.moundH * 0.40, -L.bd * 0.24, 0.056, 0.27, -0.28, 0.35, -0.42]
        ];
        for (let c = 0; c < crystalSpecs.length; c++) {
            const [cx, cy, cz, rCrys, crysH, rx, ry, rz] = crystalSpecs[c];
            const cProf = [
                [0, 0],
                [rCrys * 0.86 * S, 0.015 * S],
                [rCrys * S, crysH * 0.22 * S],
                [rCrys * 0.80 * S, crysH * 0.74 * S],
                [0, crysH * S]
            ];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cProf, 6)), 0.18);
            const crys = makeMesh(`boulder_crystal_${c + 1}`, cGeo, matCrystal);
            crys.position.set(cx, cy, cz);
            crys.rotation.set(rx, ry, rz);
            if (c === 0) markNamedPart(crys);
            animGroup.add(crys);
        }

        const fernSpecs = [
            [L.bw * 0.44, L.moundH * 0.62, L.bd * 0.04, 0.28, 0.36, 0.2],
            [-L.bw * 0.22, L.moundH * 0.58, -L.bd * 0.46, 0.26, 0.32, 2.4]
        ];
        for (let f = 0; f < fernSpecs.length; f++) {
            const [fx, fy, fz, fw, fh, ry] = fernSpecs[f];
            const fern = makeGroundFoliageClump(`boulder_fern_clump_${f + 1}`, matFern, {
                blades: 7,
                width: fw * S,
                height: fh * S,
                tiltDeg: 36
            });
            fern.position.set(fx, fy, fz);
            fern.rotation.y = ry;
            animGroup.add(fern);
        }

        const mushSpecs = [
            [L.bw * 0.34, L.moundH * 0.74, L.bd * 0.36, 0.032, 0.12, 0.085, 0.08, -0.06],
            [L.bw * 0.42, L.moundH * 0.68, L.bd * 0.30, 0.024, 0.09, 0.062, -0.05, 0.12]
        ];
        for (let k = 0; k < mushSpecs.length; k++) {
            const [mx, my, mz, rStem, hStem, rCap, tiltX, tiltZ] = mushSpecs[k];
            const stemProf = [
                [0, 0],
                [rStem * 1.15 * S, 0],
                [rStem * 0.90 * S, hStem * 0.55 * S],
                [rStem * 0.72 * S, hStem * S],
                [0, hStem * S]
            ];
            const stemMesh = makeMesh(`boulder_mushroom_stem_${k + 1}`, makeLatheProfile(stemProf, 10), matMushStem);
            stemMesh.position.set(mx, my, mz);
            stemMesh.rotation.set(tiltX, 0, tiltZ);

            const capProf = [
                [0, 0],
                [rCap * 0.92 * S, 0],
                [rCap * S, rCap * 0.24 * S],
                [rCap * 0.74 * S, rCap * 0.66 * S],
                [0, rCap * 0.82 * S]
            ];
            const capMesh = makeMesh(`boulder_mushroom_cap_${k + 1}`, makeLatheProfile(capProf, 12), matMushCap);
            capMesh.position.set(
                mx + Math.sin(tiltZ) * hStem * 0.85 * S,
                my + hStem * 0.82 * S,
                mz + Math.sin(tiltX) * hStem * 0.85 * S
            );
            capMesh.rotation.set(tiltX, 0, tiltZ);
            animGroup.add(stemMesh, capMesh);
        }
    }

    // 9. Standard sockets & analytical colliders
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('front_entry', animGroup, [-L.bw * 0.12, L.moundH, L.bd * 0.58], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [L.bw * 0.12, L.capLedgeY + 0.09 * S, -L.bd * 0.06], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider([heroRock, flankL, flankR, backButtress, capSlab], {
        name: 'col_boulder_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });
    addAutoCollider(soilMound, {
        name: 'col_boulder_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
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