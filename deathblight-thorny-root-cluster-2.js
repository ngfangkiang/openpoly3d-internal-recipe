// Asset: deathblight_thorny_root_cluster | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Sculpted stylized diorama cluster of gnarled deathblight roots, hooked thorns, spore pods, and bog rune stone.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'deathblight_thorny_root_cluster',
    name: 'Deathblight Thorny Root Cluster',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_obstacle', 'blight_hazard', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['deathblight', 'thorns', 'roots', 'corrupted', 'swamp', 'dark_fantasy', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ashen_gold', options: ['ashen_gold', 'abyssal_violet', 'rotted_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterHeight: { type: 'number', group: 'proportion', default: 1.7, min: 1.2, max: 2.2, step: 0.25 },
        thornDensity: { type: 'select', group: 'structure', default: 'dense', options: ['sparse', 'standard', 'dense'] },
        hasBlightSporePods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ashen Deathroot Cluster', values: { colorway: 'ashen_gold', accentColor: '', clusterHeight: 1.7, thornDensity: 'dense', hasBlightSporePods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Blight Sprout', values: { colorway: 'rotted_ochre', accentColor: '', clusterHeight: 1.2, thornDensity: 'sparse', hasBlightSporePods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Deathblight Spire', values: { colorway: 'ashen_gold', accentColor: '#F5C842', clusterHeight: 2.2, thornDensity: 'dense', hasBlightSporePods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturnal Blight Bloom', values: { colorway: 'abyssal_violet', accentColor: '#E5B83B', clusterHeight: 1.7, thornDensity: 'standard', hasBlightSporePods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Barbed Husk Thicket', values: { colorway: 'rotted_ochre', accentColor: '#D98A2B', clusterHeight: 1.45, thornDensity: 'dense', hasBlightSporePods: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cursed_bog_lantern_post', 'blighted_swamp_shrine', 'hollow_deathroot_arch', 'mire_spore_cauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ashen_gold', 'abyssal_violet', 'rotted_ochre'], 'ashen_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterHeight = clamp(options.clusterHeight, 1.2, 2.2, 1.7);
    const thornDensity = pick(options.thornDensity, ['sparse', 'standard', 'dense'], 'dense');
    const hasBlightSporePods = options.hasBlightSporePods !== undefined ? Boolean(options.hasBlightSporePods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, clusterHeight, thornDensity, hasBlightSporePods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ashen_gold: {
            bark: '#2B282B', soil: '#3C3734', stone: '#58565E', thorn: '#1E1A22',
            bone: '#D8CEB8', mire: '#1F2622', fernBase: '#3A422B', fernTip: '#6D703A',
            glow: '#E8B838', runeInk: '#F0C74E'
        },
        abyssal_violet: {
            bark: '#252130', soil: '#322E3D', stone: '#4E4A60', thorn: '#191424',
            bone: '#CFC9DA', mire: '#1E1A2E', fernBase: '#342D47', fernTip: '#645480',
            glow: '#C46BFF', runeInk: '#D98CFF'
        },
        rotted_ochre: {
            bark: '#352A22', soil: '#463A2E', stone: '#645A4E', thorn: '#241B14',
            bone: '#DFD2B4', mire: '#2A281C', fernBase: '#4B4426', fernTip: '#847438',
            glow: '#E68A2E', runeInk: '#F2A344'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ashen_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = clusterHeight / 1.7;
    const L = strictLayout({
        S,
        hScale,
        moundR: 1.05 * S,
        moundH: 0.30 * S,
        spireH: clusterHeight * S,
        rCoreBase: 0.20 * S,
        rCoreMid: 0.12 * S,
        rCoreTip: 0.022 * S,
        rArchBase: 0.13 * S,
        rThornBase: 0.032 * S,
        rPod: 0.115 * S,
        thornTier: thornDensity === 'dense' ? 3 : (thornDensity === 'standard' ? 2 : 1),
        hasBlightSporePods
    });

    const matBark = makeMat('mat_root_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.04,
        microKind: 'bark', weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'cool', aoBottom: 0.45, aoTop: 1.04
    });
    const matSoil = makeMat('mat_root_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle',
        aoMode: 'cool', aoBottom: 0.42, aoTop: 1.02
    });
    const matStone = makeMat('mat_bog_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle'
    });
    const matThorn = makeMat('mat_thorn_chitin', 'secondary_trim', {
        color: pal.thorn, roughness: 0.44, metalness: 0.10,
        microKind: 'horn_bone', aoMode: 'cool', aoBottom: 0.55, aoTop: 1.08
    });
    const matBone = makeMat('mat_deathroot_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.54, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.62, aoTop: 1.05
    });
    const matMire = makeMat('mat_blight_mire', 'glass_clear', {
        color: pal.mire, roughness: 0.12, metalness: 0.26, hdrMetalness: 0.48,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.32 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });
    const matSpore = makeMat('mat_blight_spore', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matSpore, { pulseHz: 0.62, pulseAmpRange: [0.72, 1.32] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: seed + 17, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_bog_fern', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.78, metalness: 0.02,
        aoBottom: 0.48, aoTop: 1.02
    });

    const runeMat = makeCanvasDecal('mat_blight_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.fillStyle = glowHex;
        ctx2d.lineWidth = Math.round(w * 0.032);
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.36;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0.22 * Math.PI, 1.85 * Math.PI);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rOuter * 0.88);
        ctx2d.lineTo(cx, cy + rOuter * 0.88);
        ctx2d.moveTo(cx - rOuter * 0.52, cy - rOuter * 0.24);
        ctx2d.lineTo(cx, cy + rOuter * 0.28);
        ctx2d.lineTo(cx + rOuter * 0.52, cy - rOuter * 0.24);
        ctx2d.moveTo(cx - rOuter * 0.34, cy - rOuter * 0.56);
        ctx2d.lineTo(cx + rOuter * 0.34, cy - rOuter * 0.56);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - rOuter * 0.06, w * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ashen_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_root_bark) matByName.mat_root_bark.color.set(p.bark);
        if (matByName.mat_root_soil) matByName.mat_root_soil.color.set(p.soil);
        if (matByName.mat_bog_stone) matByName.mat_bog_stone.color.set(p.stone);
        if (matByName.mat_thorn_chitin) matByName.mat_thorn_chitin.color.set(p.thorn);
        if (matByName.mat_deathroot_bone) matByName.mat_deathroot_bone.color.set(p.bone);
        if (matByName.mat_blight_mire) {
            matByName.mat_blight_mire.color.set(p.mire);
            setDayEmissive(matByName.mat_blight_mire, g, 0.06);
            setNightEmissive(matByName.mat_blight_mire, g, 0.32);
        }
        if (matByName.mat_blight_spore) {
            matByName.mat_blight_spore.color.set(g);
            setDayEmissive(matByName.mat_blight_spore, g, 0.42);
            setNightEmissive(matByName.mat_blight_spore, g, 1.65);
        }
        if (matByName.mat_blight_rune_decal) {
            setDayEmissive(matByName.mat_blight_rune_decal, g, 0.28);
            setNightEmissive(matByName.mat_blight_rune_decal, g, 1.35);
        }
    });

    // 1. Organic Earth Mound Base (makeImplicitBlob, grounded cleanly at y >= 0)
    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], rx: L.moundR * 0.86, ry: 0.22 * S, rz: L.moundR * 0.82 },
        { op: 'add', pos: [0.36 * S, 0.14 * S, 0.28 * S], rx: 0.56 * S, ry: 0.16 * S, rz: 0.50 * S },
        { op: 'add', pos: [-0.42 * S, 0.15 * S, 0.18 * S], rx: 0.52 * S, ry: 0.17 * S, rz: 0.48 * S },
        { op: 'add', pos: [-0.14 * S, 0.15 * S, -0.44 * S], rx: 0.58 * S, ry: 0.18 * S, rz: 0.50 * S },
        { op: 'add', pos: [0.32 * S, 0.14 * S, -0.34 * S], rx: 0.48 * S, ry: 0.16 * S, rz: 0.46 * S },
        { op: 'sub', pos: [0.34 * S, 0.30 * S, 0.34 * S], r: 0.24 * S, k: 0.08 }
    ], { resolution: 22, blend: 0.16, noiseAmp: 0.025, noiseFreq: 3.4, creaseAO: 0.35, seed: seed + 3 });
    const moundMesh = markNamedPart(makeMesh('blight_earth_mound', moundGeo, matSoil));
    animGroup.add(moundMesh);

    // Glossy sunken mire puddle in the front-right hollow
    const mireGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.31 * S, 0.014 * S], [0.28 * S, 0.028 * S], [0, 0.028 * S]
    ], 16, [1.15, 1.0, 0.92]);
    const mireMesh = markNamedPart(makeMesh('blight_mire_pool', mireGeo, matMire, false));
    mireMesh.position.set(0.34 * S, 0.19 * S, 0.34 * S);
    animGroup.add(mireMesh);

    // 3 Chiseled Bog Stones in non-overlapping perimeter slots
    const stoneSpecs = [
        { name: 'bog_stone_fl', pos: [-0.66 * S, 0.15 * S, 0.42 * S], r: 0.20 * S, sx: 1.25, sy: 0.78, sz: 0.96, ry: 0.45 },
        { name: 'bog_stone_br', pos: [0.64 * S, 0.14 * S, -0.44 * S], r: 0.19 * S, sx: 1.12, sy: 0.84, sz: 1.18, ry: -0.72 },
        { name: 'bog_stone_bk', pos: [-0.24 * S, 0.17 * S, -0.68 * S], r: 0.22 * S, sx: 1.32, sy: 0.88, sz: 0.88, ry: 0.28 }
    ];
    for (const [si, st] of stoneSpecs.entries()) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(st.r, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6,
            scaleX: st.sx, scaleY: st.sy, scaleZ: st.sz, seed: seed + 31 + si * 7
        })), 0.16, 0.42);
        const sMesh = makeMesh(st.name, sGeo, matStone);
        sMesh.position.set(st.pos[0], st.pos[1], st.pos[2]);
        sMesh.rotation.set((rand() - 0.5) * 0.10, st.ry, (rand() - 0.5) * 0.10);
        animGroup.add(sMesh);
    }

    // Hero Asymmetric Sunken Deathblight Rune Slab (front-left)
    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.48 * S, 0.11 * S, 0.025 * S, 2, 2.35, 0.86));
    const runeSlab = markNamedPart(makeMesh('blight_rune_slab', slabGeo, matStone));
    runeSlab.position.set(-0.56 * S, 0.34 * S, 0.54 * S);
    runeSlab.rotation.set(-0.14, 0.48, 0.10);
    animGroup.add(runeSlab);
    mountSurfaceDecal('blight_rune_sigil', runeSlab, runeMat, [0.22 * S, 0.26 * S], {
        face: '+z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 2. Primary Hero Spire Root & Secondary Arching Buttress Roots
    const rootDefs = [
        {
            name: 'root_spire_hero',
            named: true,
            pts: [
                [0.02 * S, 0.08 * S, -0.02 * S],
                [-0.08 * S, 0.42 * S * L.hScale, 0.05 * S],
                [-0.16 * S, 0.86 * S * L.hScale, -0.06 * S],
                [0.04 * S, 1.30 * S * L.hScale, 0.08 * S],
                [0.24 * S, 1.58 * S * L.hScale, 0.16 * S],
                [0.34 * S, 1.66 * S * L.hScale, 0.24 * S]
            ],
            radii: [L.rCoreBase, 0.155 * S, 0.118 * S, 0.082 * S, 0.046 * S, L.rCoreTip],
            tSeg: 22, rSeg: 10
        },
        {
            name: 'root_spire_twin',
            named: true,
            pts: [
                [-0.14 * S, 0.08 * S, 0.08 * S],
                [-0.28 * S, 0.44 * S * L.hScale, 0.16 * S],
                [-0.34 * S, 0.84 * S * L.hScale, 0.04 * S],
                [-0.22 * S, 1.18 * S * L.hScale, -0.10 * S],
                [-0.08 * S, 1.38 * S * L.hScale, -0.18 * S]
            ],
            radii: [0.15 * S, 0.115 * S, 0.085 * S, 0.052 * S, 0.020 * S],
            tSeg: 18, rSeg: 9
        },
        {
            name: 'root_arch_front_right',
            named: true,
            pts: [
                [0.06 * S, 0.28 * S, 0.04 * S],
                [0.34 * S, 0.62 * S * L.hScale, 0.18 * S],
                [0.58 * S, 0.56 * S * L.hScale, 0.36 * S],
                [0.72 * S, 0.28 * S, 0.46 * S],
                [0.78 * S, 0.06 * S, 0.52 * S]
            ],
            radii: [L.rArchBase, 0.105 * S, 0.084 * S, 0.068 * S, 0.052 * S],
            tSeg: 16, rSeg: 8
        },
        {
            name: 'root_arch_back_left',
            named: true,
            pts: [
                [-0.06 * S, 0.30 * S, -0.04 * S],
                [-0.36 * S, 0.68 * S * L.hScale, -0.22 * S],
                [-0.60 * S, 0.54 * S * L.hScale, -0.40 * S],
                [-0.72 * S, 0.26 * S, -0.48 * S],
                [-0.76 * S, 0.06 * S, -0.52 * S]
            ],
            radii: [L.rArchBase, 0.102 * S, 0.080 * S, 0.064 * S, 0.048 * S],
            tSeg: 16, rSeg: 8
        },
        {
            name: 'root_arch_back_right',
            named: true,
            pts: [
                [0.08 * S, 0.24 * S, -0.06 * S],
                [0.36 * S, 0.54 * S * L.hScale, -0.28 * S],
                [0.54 * S, 0.36 * S * L.hScale, -0.50 * S],
                [0.64 * S, 0.07 * S, -0.60 * S]
            ],
            radii: [0.118 * S, 0.092 * S, 0.070 * S, 0.048 * S],
            tSeg: 14, rSeg: 8
        },
        {
            name: 'root_arch_front_left',
            named: false,
            pts: [
                [-0.08 * S, 0.24 * S, 0.08 * S],
                [-0.24 * S, 0.46 * S * L.hScale, 0.38 * S],
                [-0.30 * S, 0.34 * S, 0.64 * S],
                [-0.34 * S, 0.07 * S, 0.78 * S]
            ],
            radii: [0.115 * S, 0.086 * S, 0.066 * S, 0.046 * S],
            tSeg: 14, rSeg: 8
        },
        {
            name: 'root_crown_hook',
            named: true,
            pts: [
                [0.04 * S, 0.18 * S, 0.02 * S],
                [0.24 * S, 0.66 * S * L.hScale, -0.04 * S],
                [0.32 * S, 1.08 * S * L.hScale, -0.14 * S],
                [0.16 * S, 1.32 * S * L.hScale, -0.24 * S],
                [0.02 * S, 1.38 * S * L.hScale, -0.18 * S]
            ],
            radii: [0.125 * S, 0.096 * S, 0.068 * S, 0.040 * S, 0.018 * S],
            tSeg: 16, rSeg: 8
        }
    ];

    for (const rd of rootDefs) {
        const rGeo = makeTaperedTube(rd.pts, rd.radii, rd.tSeg, rd.rSeg, {
            profile: 'round', capEnds: true
        });
        const rMesh = makeMesh(rd.name, rGeo, matBark);
        if (rd.named) markNamedPart(rMesh);
        animGroup.add(rMesh);
    }

    // Coiling parasitic tendrils (controlled by thornDensity)
    if (L.thornTier >= 2) {
        const tendrilA = makeTaperedTube([
            [-0.18 * S, 0.14 * S, -0.12 * S],
            [-0.26 * S, 0.46 * S * L.hScale, 0.14 * S],
            [0.06 * S, 0.76 * S * L.hScale, 0.22 * S],
            [0.18 * S, 1.06 * S * L.hScale, 0.02 * S],
            [0.04 * S, 1.34 * S * L.hScale, -0.04 * S]
        ], [0.048 * S, 0.040 * S, 0.034 * S, 0.026 * S, 0.012 * S], 18, 7, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('blight_vine_coil_a', tendrilA, matBark)));
    }
    if (L.thornTier >= 3) {
        const tendrilB = makeTaperedTube([
            [0.44 * S, 0.14 * S, 0.12 * S],
            [0.28 * S, 0.42 * S * L.hScale, -0.14 * S],
            [-0.08 * S, 0.66 * S * L.hScale, -0.22 * S],
            [-0.36 * S, 0.86 * S * L.hScale, -0.08 * S],
            [-0.46 * S, 1.04 * S * L.hScale, 0.06 * S]
        ], [0.044 * S, 0.036 * S, 0.030 * S, 0.022 * S, 0.011 * S], 16, 7, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('blight_vine_coil_b', tendrilB, matBark)));
    }

    // 3. Sculpted Hooked Thorns (embedded directly along root curves, count scales with thornDensity)
    const thornAnchors = [
        // Tier 1 (always present — 8 primary hero barbs)
        { tier: 1, base: [-0.14 * S, 0.68 * S * L.hScale, -0.02 * S], dir: [-0.85, 0.45, 0.25], len: 0.24 * S, r: L.rThornBase },
        { tier: 1, base: [-0.06 * S, 1.06 * S * L.hScale, 0.02 * S], dir: [-0.40, 0.58, 0.72], len: 0.22 * S, r: 0.028 * S },
        { tier: 1, base: [0.14 * S, 1.42 * S * L.hScale, 0.12 * S], dir: [0.32, 0.82, -0.45], len: 0.20 * S, r: 0.025 * S },
        { tier: 1, base: [-0.30 * S, 0.72 * S * L.hScale, 0.08 * S], dir: [-0.82, 0.42, 0.36], len: 0.22 * S, r: 0.028 * S },
        { tier: 1, base: [0.46 * S, 0.58 * S * L.hScale, 0.28 * S], dir: [0.65, 0.68, 0.32], len: 0.21 * S, r: 0.028 * S },
        { tier: 1, base: [-0.48 * S, 0.60 * S * L.hScale, -0.32 * S], dir: [-0.68, 0.64, -0.35], len: 0.21 * S, r: 0.028 * S },
        { tier: 1, base: [0.28 * S, 0.92 * S * L.hScale, -0.10 * S], dir: [0.78, 0.52, -0.32], len: 0.20 * S, r: 0.026 * S },
        { tier: 1, base: [-0.26 * S, 0.40 * S * L.hScale, 0.48 * S], dir: [-0.35, 0.74, 0.56], len: 0.19 * S, r: 0.026 * S },
        // Tier 2 (standard + dense — 6 more barbs)
        { tier: 2, base: [-0.10 * S, 0.50 * S * L.hScale, 0.04 * S], dir: [0.25, 0.48, 0.84], len: 0.19 * S, r: 0.025 * S },
        { tier: 2, base: [0.02 * S, 1.24 * S * L.hScale, 0.06 * S], dir: [0.72, 0.58, 0.38], len: 0.18 * S, r: 0.024 * S },
        { tier: 2, base: [-0.26 * S, 1.02 * S * L.hScale, -0.04 * S], dir: [-0.55, 0.68, -0.48], len: 0.18 * S, r: 0.024 * S },
        { tier: 2, base: [0.42 * S, 0.46 * S * L.hScale, -0.38 * S], dir: [0.58, 0.62, -0.52], len: 0.19 * S, r: 0.025 * S },
        { tier: 2, base: [0.64 * S, 0.40 * S * L.hScale, 0.42 * S], dir: [0.82, 0.38, 0.42], len: 0.17 * S, r: 0.023 * S },
        { tier: 2, base: [-0.64 * S, 0.38 * S * L.hScale, -0.44 * S], dir: [-0.78, 0.42, -0.46], len: 0.17 * S, r: 0.023 * S },
        // Tier 3 (dense only — 6 extra razor barbs)
        { tier: 3, base: [0.22 * S, 1.54 * S * L.hScale, 0.15 * S], dir: [-0.30, 0.85, 0.42], len: 0.16 * S, r: 0.021 * S },
        { tier: 3, base: [-0.16 * S, 1.24 * S * L.hScale, -0.14 * S], dir: [-0.42, 0.82, -0.38], len: 0.16 * S, r: 0.021 * S },
        { tier: 3, base: [0.22 * S, 1.18 * S * L.hScale, -0.20 * S], dir: [0.48, 0.72, -0.50], len: 0.16 * S, r: 0.021 * S },
        { tier: 3, base: [0.24 * S, 0.56 * S * L.hScale, 0.14 * S], dir: [0.22, 0.65, 0.72], len: 0.17 * S, r: 0.022 * S },
        { tier: 3, base: [-0.22 * S, 0.54 * S * L.hScale, -0.14 * S], dir: [-0.35, 0.62, -0.70], len: 0.17 * S, r: 0.022 * S },
        { tier: 3, base: [0.16 * S, 0.42 * S * L.hScale, -0.16 * S], dir: [0.84, 0.36, -0.40], len: 0.16 * S, r: 0.022 * S }
    ];

    for (const [ti, th] of thornAnchors.entries()) {
        if (th.tier > L.thornTier) continue;
        const dLen = Math.hypot(th.dir[0], th.dir[1], th.dir[2]) || 1;
        const dx = th.dir[0] / dLen, dy = th.dir[1] / dLen, dz = th.dir[2] / dLen;
        const p0 = [th.base[0] - dx * 0.03 * S, th.base[1] - dy * 0.03 * S, th.base[2] - dz * 0.03 * S];
        const p1 = [th.base[0] + dx * th.len * 0.52, th.base[1] + dy * th.len * 0.56 + 0.02 * S, th.base[2] + dz * th.len * 0.52];
        const p2 = [th.base[0] + dx * th.len, th.base[1] + dy * th.len + 0.05 * S, th.base[2] + dz * th.len];
        const thGeo = makeTaperedTube([p0, p1, p2], [th.r, th.r * 0.52, 0.004 * S], 6, 6, { capEnds: true });
        animGroup.add(makeMesh(`blight_thorn_${ti + 1}`, thGeo, matThorn));
    }

    // 4. Deathblight Spore Pods, Ruptured Calyx Cups & Bone Splinters (controlled by hasBlightSporePods)
    if (L.hasBlightSporePods) {
        const calyxGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0.008 * S], [0.118 * S, 0.055 * S], [0.128 * S, 0.105 * S],
            [0.095 * S, 0.110 * S], [0.070 * S, 0.050 * S], [0, 0.035 * S]
        ], 10);
        const podDefs = [
            { name: 'blight_spore_pod_1', pos: [0.14 * S, 0.34 * S, 0.22 * S], rot: [0.35, 0.4, -0.25], sc: 1.05 },
            { name: 'blight_spore_pod_2', pos: [-0.20 * S, 0.42 * S * L.hScale, -0.14 * S], rot: [-0.32, -0.6, 0.28], sc: 0.92 },
            { name: 'blight_spore_pod_3', pos: [0.08 * S, 0.88 * S * L.hScale, 0.04 * S], rot: [0.22, 0.8, -0.35], sc: 0.82 },
            { name: 'blight_spore_pod_4', pos: [0.40 * S, 0.30 * S, -0.18 * S], rot: [-0.28, 1.1, -0.40], sc: 0.88 }
        ];
        for (const [pi, pd] of podDefs.entries()) {
            const cup = makeMesh(`blight_calyx_${pi + 1}`, calyxGeo, matThorn);
            cup.position.set(pd.pos[0], pd.pos[1], pd.pos[2]);
            cup.rotation.set(pd.rot[0], pd.rot[1], pd.rot[2]);
            cup.scale.setScalar(pd.sc);
            animGroup.add(cup);

            const podGeo = makeSmoothBlob(L.rPod * pd.sc, {
                wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 0.94, scaleY: 1.12, scaleZ: 0.94, seed: seed + 61 + pi * 5
            });
            const pod = makeMesh(pd.name, podGeo, matSpore, false);
            const upV = new THREE.Vector3(0, 0.085 * S * pd.sc, 0).applyEuler(new THREE.Euler(pd.rot[0], pd.rot[1], pd.rot[2]));
            pod.position.set(pd.pos[0] + upV.x, pd.pos[1] + upV.y, pd.pos[2] + upV.z);
            pod.rotation.set(pd.rot[0], pd.rot[1], pd.rot[2]);
            if (pi === 0) markNamedPart(pod);
            animGroup.add(pod);
        }
        calyxGeo.dispose();

        // Pale deathroot bone splinters jutting asymmetrically from the central root hollow
        const shardPts = [[-0.042 * S, 0], [0.042 * S, 0], [0.026 * S, 0.24 * S], [0, 0.38 * S], [-0.022 * S, 0.20 * S]];
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(shardPts, 0.048 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.008 * S })), 0.14, 0.45);
        const shardSpecs = [
            { name: 'deathroot_bone_shard_1', pos: [0.16 * S, 0.22 * S, -0.02 * S], rot: [0.12, 0.45, -0.34], sc: 1.12 },
            { name: 'deathroot_bone_shard_2', pos: [-0.14 * S, 0.26 * S, 0.24 * S], rot: [0.36, -0.52, 0.24], sc: 0.90 },
            { name: 'deathroot_bone_shard_3', pos: [-0.04 * S, 0.24 * S, -0.26 * S], rot: [-0.32, 2.40, -0.18], sc: 0.96 }
        ];
        for (const [bi, sh] of shardSpecs.entries()) {
            const bm = makeMesh(sh.name, shardGeo, matBone);
            bm.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
            bm.rotation.set(sh.rot[0], sh.rot[1], sh.rot[2]);
            bm.scale.setScalar(sh.sc);
            if (bi === 0) markNamedPart(bm);
            animGroup.add(bm);
        }
        shardGeo.dispose();
    }

    // 5. Grounded Withered Bog Fern Clumps (non-overlapping understory framing)
    const fernSpecs = [
        { name: 'bog_fern_fl', pos: [-0.52 * S, 0.20 * S, 0.12 * S], w: 0.26 * S, h: 0.30 * S, ry: 0.4 },
        { name: 'bog_fern_fr', pos: [0.56 * S, 0.18 * S, 0.06 * S], w: 0.24 * S, h: 0.28 * S, ry: 2.1 },
        { name: 'bog_fern_bk', pos: [0.14 * S, 0.20 * S, -0.58 * S], w: 0.28 * S, h: 0.32 * S, ry: 4.0 }
    ];
    for (const fn of fernSpecs) {
        const fm = makeGroundFoliageClump(fn.name, matFern, {
            blades: 5, width: fn.w, height: fn.h, tiltDeg: 34, shadow: false
        });
        fm.position.set(fn.pos[0], fn.pos[1], fn.pos[2]);
        fm.rotation.y = fn.ry;
        animGroup.add(fm);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.22 * S, L.moundR + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.34 * S, 1.68 * S * L.hScale, 0.24 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('vfx_emitter', animGroup, [0.02 * S, 0.56 * S * L.hScale, 0.06 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(moundMesh, { name: 'col_root_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_root_cluster_main', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });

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