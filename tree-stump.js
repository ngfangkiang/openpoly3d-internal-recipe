// Asset: tree_stump | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (static_diorama) | Style: vinyl_chibi forest diorama
// Primary: flared lathe trunk + buttress roots + 512px growth rings + moss/sprout/mushrooms

export const meta = {
    id: 'tree_stump',
    name: 'Mossy Forest Tree Stump',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_scatter', 'seat_or_pedestal', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['tree', 'stump', 'wood', 'forest', 'nature', 'moss', 'mushroom', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'temperate_oak', options: ['temperate_oak', 'autumn_birch', 'enchanted_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stumpHeight: { type: 'number', group: 'proportion', default: 0.68, min: 0.48, max: 0.92, step: 0.08 },
        rootSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.15 },
        hasMushroomsAndSprout: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Temperate Oak Stump',
            values: { season: 'temperate_oak', accentColor: '', stumpHeight: 0.68, rootSpread: 1.0, hasMushroomsAndSprout: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Cut Stump',
            values: { season: 'temperate_oak', accentColor: '', stumpHeight: 0.48, rootSpread: 0.8, hasMushroomsAndSprout: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Birch Stump',
            values: { season: 'autumn_birch', accentColor: '', stumpHeight: 0.92, rootSpread: 1.25, hasMushroomsAndSprout: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Enchanted Night Stump',
            values: { season: 'enchanted_moss', accentColor: '#00E5FF', stumpHeight: 0.76, rootSpread: 1.05, hasMushroomsAndSprout: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Weathered Stump',
            values: { season: 'autumn_birch', accentColor: '#FF9E2C', stumpHeight: 0.6, rootSpread: 1.15, hasMushroomsAndSprout: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['oak_forest_tree', 'mossy_forest_boulder', 'woodcutter_axe_prop', 'forest_mushroom_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['temperate_oak', 'autumn_birch', 'enchanted_moss'], 'temperate_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stumpHeight = clamp(options.stumpHeight, 0.48, 0.92, 0.68);
    const rootSpread = clamp(options.rootSpread, 0.8, 1.25, 1.0);
    const hasMushroomsAndSprout = options.hasMushroomsAndSprout !== undefined ? Boolean(options.hasMushroomsAndSprout) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, stumpHeight, rootSpread, hasMushroomsAndSprout, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        temperate_oak: {
            bark: '#6E4726', barkDark: '#52331B', heartwood: '#D9B17C',
            soil: '#5E4938', moss: '#56A846', leaf: '#479A43',
            pebble: '#7A828E', cap: '#C9473A', stem: '#F2E5CF',
            shelf: '#B87B44', glow: '#FF9E2C'
        },
        autumn_birch: {
            bark: '#B8ABA0', barkDark: '#6A5B50', heartwood: '#E3C699',
            soil: '#6A4F3A', moss: '#7B943D', leaf: '#D87A2B',
            pebble: '#848890', cap: '#D97B29', stem: '#F5EBD8',
            shelf: '#9B6538', glow: '#FF9E2C'
        },
        enchanted_moss: {
            bark: '#4D3D4A', barkDark: '#352A36', heartwood: '#C5A78A',
            soil: '#463F4D', moss: '#3B9E78', leaf: '#45B890',
            pebble: '#687382', cap: '#4B6BD6', stem: '#E5ECF5',
            shelf: '#688E7C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.temperate_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        moundH: 0.14 * S,
        rMound: 0.66 * rootSpread * S,
        trunkH: stumpHeight * S,
        rTrunkBase: 0.42 * S,
        rTrunkWaist: 0.28 * S,
        rTrunkTop: 0.30 * S,
        capH: 0.036 * S,
        rCap: 0.275 * S,
        rootLen: 0.56 * rootSpread * S,
        cutTopY: (0.08 + stumpHeight + 0.036) * S,
        hasMushroomsAndSprout
    });

    const matBark = makeMat('mat_stump_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset || 'subtle',
        aoBottom: 0.52, aoTop: 1.0
    });
    const matBarkDark = makeMat('mat_stump_bark_dark', 'wood_natural', {
        color: pal.barkDark, roughness: 0.90, metalness: 0.02,
        microKind: 'bark', aoBottom: 0.48, aoTop: 0.96
    });
    const matHeartwood = makeMat('mat_stump_heartwood', 'wood_natural', {
        color: pal.heartwood, roughness: 0.70, metalness: 0.02,
        microKind: 'wood', aoBottom: 0.82, aoTop: 1.0
    });
    const matSoil = makeMat('mat_stump_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.01,
        microKind: 'stone', aoBottom: 0.50, aoTop: 0.98
    });
    const matMoss = makeMat('mat_stump_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02,
        aoBottom: 0.62, aoTop: 1.0
    });
    const matLeaf = makeMat('mat_stump_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.48, metalness: 0.03,
        aoBottom: 0.72, aoTop: 1.0
    });
    const matPebble = makeMat('mat_stump_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.86, metalness: 0.02,
        microKind: 'stone'
    });
    const matMushCap = makeMat('mat_stump_mushroom_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.34, metalness: 0.04,
        aoBottom: 0.70, aoTop: 1.0
    });
    const matMushStem = makeMat('mat_stump_mushroom_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.56, metalness: 0.02,
        aoBottom: 0.65, aoTop: 1.0
    });
    const matShelf = makeMat('mat_stump_shelf_fungi', 'secondary_trim', {
        color: pal.shelf, roughness: 0.62, metalness: 0.03
    });
    const matGlow = makeMat('mat_stump_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 42, baseColor: '#2E6F40', tipColor: pal.moss
    });
    const matGrassTuft = makeMat('mat_stump_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.78, metalness: 0.01,
        aoBottom: 0.48, aoTop: 1.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.temperate_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stump_bark) matByName.mat_stump_bark.color.set(p.bark);
        if (matByName.mat_stump_bark_dark) matByName.mat_stump_bark_dark.color.set(p.barkDark);
        if (matByName.mat_stump_heartwood) matByName.mat_stump_heartwood.color.set(p.heartwood);
        if (matByName.mat_stump_soil) matByName.mat_stump_soil.color.set(p.soil);
        if (matByName.mat_stump_moss) matByName.mat_stump_moss.color.set(p.moss);
        if (matByName.mat_stump_leaf) matByName.mat_stump_leaf.color.set(p.leaf);
        if (matByName.mat_stump_pebble) matByName.mat_stump_pebble.color.set(p.pebble);
        if (matByName.mat_stump_mushroom_cap) matByName.mat_stump_mushroom_cap.color.set(p.cap);
        if (matByName.mat_stump_mushroom_stem) matByName.mat_stump_mushroom_stem.color.set(p.stem);
        if (matByName.mat_stump_shelf_fungi) matByName.mat_stump_shelf_fungi.color.set(p.shelf);
        if (matByName.mat_stump_glow) {
            matByName.mat_stump_glow.color.set(g);
            setDayEmissive(matByName.mat_stump_glow, g, 0.18);
            setNightEmissive(matByName.mat_stump_glow, g, 1.55);
        }
    });

    const moundProfile = [
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound, L.moundH * 0.28],
        [L.rMound * 0.88, L.moundH * 0.65],
        [L.rMound * 0.60, L.moundH * 0.92],
        [0, L.moundH]
    ];
    const moundGeo = makeLatheProfile(moundProfile, lodSeg(22, 14), [1.06, 1.0, 0.94]);
    const moundMesh = markNamedPart(makeMesh('stump_soil_mound', moundGeo, matSoil));
    animGroup.add(moundMesh);

    const trunkBaseY = 0.08 * S;
    const trunkProfile = [
        [0, 0],
        [L.rTrunkBase, 0],
        [L.rTrunkBase * 0.94, L.trunkH * 0.14],
        [L.rTrunkWaist * 1.18, L.trunkH * 0.34],
        [L.rTrunkWaist * 1.02, L.trunkH * 0.56],
        [L.rTrunkWaist * 1.03, L.trunkH * 0.78],
        [L.rTrunkTop * 1.04, L.trunkH * 0.94],
        [L.rTrunkTop * 0.96, L.trunkH],
        [0, L.trunkH]
    ];
    const trunkGeo = bakeConvexEdgeHighlight(makeLatheProfile(trunkProfile, lodSeg(24, 16), [1.04, 1.0, 0.96]));
    const trunkMesh = markNamedPart(makeMesh('stump_trunk_core', trunkGeo, matBark));
    trunkMesh.position.set(0, trunkBaseY, 0);
    animGroup.add(trunkMesh);

    const cutCapProfile = [
        [0, 0],
        [L.rCap * 0.99, 0],
        [L.rCap, L.capH * 0.55],
        [L.rCap * 0.94, L.capH],
        [0, L.capH]
    ];
    const cutCapGeo = makeLatheProfile(cutCapProfile, lodSeg(22, 14), [1.03, 1.0, 0.95]);
    const cutTopMesh = markNamedPart(makeMesh('stump_cut_top', cutCapGeo, matHeartwood));
    cutTopMesh.position.set(0, trunkBaseY + L.trunkH - 0.008 * S, 0);
    animGroup.add(cutTopMesh);

    const ringsDecalMat = makeCanvasDecal('mat_stump_rings', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, maxR = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, maxR * 0.05, cx, cy, maxR);
        grad.addColorStop(0, '#B5844E');
        grad.addColorStop(0.55, '#DFBA86');
        grad.addColorStop(0.86, '#C89B62');
        grad.addColorStop(1, '#754C28');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx2d.fill();

        const ringRadii = [0.10, 0.19, 0.28, 0.37, 0.47, 0.56, 0.65, 0.74, 0.83, 0.91];
        for (let i = 0; i < ringRadii.length; i++) {
            const rr = maxR * ringRadii[i];
            ctx2d.strokeStyle = i % 2 === 0 ? 'rgba(92, 54, 24, 0.55)' : 'rgba(122, 76, 36, 0.38)';
            ctx2d.lineWidth = i > 7 ? 5 : 3;
            ctx2d.beginPath();
            for (let a = 0; a <= 48; a++) {
                const th = (a / 48) * Math.PI * 2;
                const wobble = 1 + 0.035 * Math.sin(th * 3 + i) + 0.02 * Math.cos(th * 5 - i * 0.7);
                const px = cx + Math.cos(th) * rr * wobble;
                const py = cy + Math.sin(th) * rr * wobble;
                if (a === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.stroke();
        }

        ctx2d.strokeStyle = 'rgba(72, 42, 18, 0.72)';
        ctx2d.lineWidth = 4;
        for (const [ang, len] of [[0.45, 0.72], [2.65, 0.60], [4.55, 0.52]]) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * maxR * 0.08, cy + Math.sin(ang) * maxR * 0.08);
            ctx2d.lineTo(cx + Math.cos(ang + 0.06) * maxR * len, cy + Math.sin(ang + 0.06) * maxR * len);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#6B401E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, maxR * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.66, metalness: 0.02, clipCircle: true });

    const ringDiam = L.rCap * 1.76;
    mountSurfaceDecal('stump_growth_rings', cutTopMesh, ringsDecalMat, [ringDiam, ringDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const barkAngles = [0.22, 1.25, 2.38, 3.35, 4.48, 5.42];
    for (let i = 0; i < barkAngles.length; i++) {
        const ang = barkAngles[i] + (rand() - 0.5) * 0.14;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const hFrac = 0.84 + (i % 3) * 0.05;
        const pts = [
            [ca * L.rTrunkBase * 0.98, trunkBaseY + 0.01 * S, sa * L.rTrunkBase * 0.94],
            [ca * L.rTrunkWaist * 1.05, trunkBaseY + L.trunkH * 0.35, sa * L.rTrunkWaist * 1.01],
            [ca * L.rTrunkWaist * 0.99, trunkBaseY + L.trunkH * 0.66, sa * L.rTrunkWaist * 0.95],
            [ca * L.rTrunkTop * 0.98, trunkBaseY + L.trunkH * hFrac, sa * L.rTrunkTop * 0.94]
        ];
        const ridgeGeo = makeTaperedTube(pts, [0.068 * S, 0.050 * S, 0.044 * S, 0.028 * S], lodSeg(10, 7), lodSeg(7, 6), {
            profile: 'round', capEnds: true
        });
        const ridgeMesh = makeMesh(`stump_bark_ridge_${i + 1}`, ridgeGeo, i % 2 === 0 ? matBark : matBarkDark);
        animGroup.add(ridgeMesh);
    }

    const rootConfigs = [
        { ang: 0.35, lenMul: 1.08, rBase: 0.115, bend: 0.18 },
        { ang: 1.62, lenMul: 0.96, rBase: 0.105, bend: -0.15 },
        { ang: 2.78, lenMul: 1.12, rBase: 0.120, bend: 0.22 },
        { ang: 4.02, lenMul: 0.92, rBase: 0.100, bend: -0.18 },
        { ang: 5.25, lenMul: 1.04, rBase: 0.110, bend: 0.14 }
    ];
    for (let i = 0; i < rootConfigs.length; i++) {
        const rc = rootConfigs[i];
        const a0 = rc.ang;
        const a1 = a0 + rc.bend * 0.5;
        const a2 = a0 + rc.bend;
        const len = L.rootLen * rc.lenMul;
        const pts = [
            [Math.cos(a0) * L.rTrunkWaist * 0.65, trunkBaseY + L.trunkH * 0.28, Math.sin(a0) * L.rTrunkWaist * 0.62],
            [Math.cos(a0) * (L.rTrunkBase * 0.88), trunkBaseY + L.trunkH * 0.14, Math.sin(a0) * (L.rTrunkBase * 0.84)],
            [Math.cos(a1) * (L.rTrunkBase * 0.62 + len * 0.56), L.moundH * 0.92, Math.sin(a1) * (L.rTrunkBase * 0.58 + len * 0.54)],
            [Math.cos(a2) * Math.min(L.rMound * 0.90, L.rTrunkBase * 0.45 + len * 0.94), 0.035 * S, Math.sin(a2) * Math.min(L.rMound * 0.86, L.rTrunkBase * 0.42 + len * 0.90)]
        ];
        const rootGeo = makeTaperedTube(pts, [rc.rBase * S, rc.rBase * 0.88 * S, rc.rBase * 0.62 * S, 0.032 * S], lodSeg(12, 8), lodSeg(8, 6), {
            profile: 'round', capEnds: true
        });
        const rootMesh = markNamedPart(makeMesh(`stump_buttress_root_${i + 1}`, rootGeo, matBark));
        animGroup.add(rootMesh);
    }

    const splinterGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.95, scaleZ: 0.65, seed: 11 });
    const splinterMesh = makeMesh('stump_bark_lip', splinterGeo, matBarkDark);
    splinterMesh.position.set(-L.rTrunkTop * 0.84, trunkBaseY + L.trunkH + 0.018 * S, -L.rTrunkTop * 0.42);
    splinterMesh.rotation.set(0.12, 0.45, 0.22);
    animGroup.add(splinterMesh);

    const knotRimGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.078 * S, 0.025 * S], [0.062 * S, 0.048 * S], [0, 0.052 * S]
    ], lodSeg(12, 8));
    const knotMesh = makeMesh('stump_bark_knot', knotRimGeo, matBarkDark);
    knotMesh.position.set(L.rTrunkWaist * 0.86, trunkBaseY + L.trunkH * 0.48, L.rTrunkWaist * 0.46);
    knotMesh.rotation.set(Math.PI * 0.5, 0, -1.08);
    animGroup.add(knotMesh);

    const mossPositions = [
        [0.34 * S, L.moundH * 0.86, 0.26 * S, 0.14 * S, 1.35, 0.58, 1.15, 19],
        [-0.36 * S, L.moundH * 0.82, 0.22 * S, 0.13 * S, 1.25, 0.55, 1.2, 23],
        [0.06 * S, L.moundH * 0.88, -0.40 * S, 0.15 * S, 1.4, 0.56, 1.1, 29],
        [-0.22 * S, trunkBaseY + L.trunkH * 0.86, -0.18 * S, 0.10 * S, 1.2, 0.48, 1.0, 31]
    ];
    for (let i = 0; i < mossPositions.length; i++) {
        const [mx, my, mz, mr, sx, sy, sz, sd] = mossPositions[i];
        const mGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd });
        const mMesh = makeMesh(`stump_moss_cushion_${i + 1}`, mGeo, matMoss);
        mMesh.position.set(mx, my, mz);
        animGroup.add(mMesh);
    }

    const pebbleCoords = [
        [0.44 * rootSpread * S, 0.055 * S, 0.30 * rootSpread * S, 0.072 * S, 1.3, 0.68, 1.0, 5],
        [-0.48 * rootSpread * S, 0.048 * S, -0.18 * rootSpread * S, 0.062 * S, 1.15, 0.72, 1.25, 9],
        [0.26 * rootSpread * S, 0.044 * S, -0.44 * rootSpread * S, 0.056 * S, 1.2, 0.65, 0.95, 14],
        [-0.18 * rootSpread * S, 0.042 * S, 0.48 * rootSpread * S, 0.052 * S, 1.35, 0.62, 1.05, 18]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, py, pz, pr, sx, sy, sz, sd] = pebbleCoords[i];
        const pGeo = makeFaceted(makeSmoothBlob(pr, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd }));
        const pMesh = makeMesh(`stump_pebble_${i + 1}`, pGeo, matPebble);
        pMesh.position.set(px, py, pz);
        pMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pMesh);
    }

    const grassCoords = [
        [0.36 * rootSpread * S, L.moundH * 0.58, -0.32 * rootSpread * S, 0.22 * S, 0.22 * S],
        [-0.42 * rootSpread * S, L.moundH * 0.54, 0.28 * rootSpread * S, 0.20 * S, 0.19 * S],
        [0.08 * rootSpread * S, L.moundH * 0.62, 0.44 * rootSpread * S, 0.19 * S, 0.18 * S]
    ];
    for (let i = 0; i < grassCoords.length; i++) {
        const [gx, gy, gz, gw, gh] = grassCoords[i];
        const clump = makeGroundFoliageClump(`stump_grass_tuft_${i + 1}`, matGrassTuft, {
            blades: 5, width: gw, height: gh, tiltDeg: 18, shadow: false
        });
        clump.position.set(gx, gy, gz);
        clump.rotation.y = i * 1.15;
        animGroup.add(clump);
    }

    if (L.hasMushroomsAndSprout) {
        const sproutPts = [
            [L.rTrunkWaist * 0.72, trunkBaseY + L.trunkH * 0.58, -0.05 * S],
            [L.rTrunkWaist * 1.24, trunkBaseY + L.trunkH * 0.78, -0.10 * S],
            [L.rTrunkWaist * 1.56, trunkBaseY + L.trunkH * 1.06, -0.14 * S],
            [L.rTrunkWaist * 1.72, trunkBaseY + L.trunkH * 1.24, -0.12 * S]
        ];
        const sproutGeo = makeTaperedTube(sproutPts, [0.044 * S, 0.032 * S, 0.022 * S, 0.014 * S], lodSeg(10, 7), lodSeg(7, 6), {
            profile: 'round', capEnds: true
        });
        const sproutMesh = markNamedPart(makeMesh('stump_living_sprout', sproutGeo, matBark));
        animGroup.add(sproutMesh);

        const puffSpecs = [
            [L.rTrunkWaist * 1.72, trunkBaseY + L.trunkH * 1.26, -0.12 * S, 0.125 * S, 1.25, 0.85, 1.12, 41],
            [L.rTrunkWaist * 1.46, trunkBaseY + L.trunkH * 1.14, -0.22 * S, 0.095 * S, 1.18, 0.82, 1.08, 43],
            [L.rTrunkWaist * 1.88, trunkBaseY + L.trunkH * 1.16, -0.02 * S, 0.086 * S, 1.12, 0.80, 1.15, 47]
        ];
        for (let i = 0; i < puffSpecs.length; i++) {
            const [lx, ly, lz, lr, sx, sy, sz, sd] = puffSpecs[i];
            const leafGeo = makeSmoothBlob(lr, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd });
            const leafMesh = makeMesh(`stump_sprout_canopy_${i + 1}`, leafGeo, matLeaf);
            leafMesh.position.set(lx, ly, lz);
            animGroup.add(leafMesh);
        }

        const shelfSpecs = [
            [-L.rTrunkWaist * 0.94, trunkBaseY + L.trunkH * 0.64, -0.10 * S, 0.088 * S, 0.22],
            [-L.rTrunkWaist * 0.98, trunkBaseY + L.trunkH * 0.50, -0.18 * S, 0.074 * S, -0.12],
            [-L.rTrunkWaist * 0.88, trunkBaseY + L.trunkH * 0.38, -0.24 * S, 0.062 * S, 0.18]
        ];
        for (let i = 0; i < shelfSpecs.length; i++) {
            const [fx, fy, fz, fr, ry] = shelfSpecs[i];
            const shelfGeo = makeSmoothBlob(fr, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.35, scaleY: 0.34, scaleZ: 1.15, seed: 51 + i });
            const shelfMesh = makeMesh(`stump_shelf_fungus_${i + 1}`, shelfGeo, matShelf);
            shelfMesh.position.set(fx, fy, fz);
            shelfMesh.rotation.y = ry;
            animGroup.add(shelfMesh);
        }

        const mushSpecs = [
            { bx: -0.24 * S, bz: 0.33 * S, h: 0.22 * S, rCap: 0.105 * S, leanX: -0.04 * S, leanZ: 0.03 * S },
            { bx: -0.35 * S, bz: 0.24 * S, h: 0.15 * S, rCap: 0.076 * S, leanX: -0.03 * S, leanZ: -0.02 * S },
            { bx: -0.16 * S, bz: 0.40 * S, h: 0.11 * S, rCap: 0.056 * S, leanX: 0.02 * S, leanZ: 0.02 * S }
        ];
        for (let i = 0; i < mushSpecs.length; i++) {
            const ms = mushSpecs[i];
            const baseY = L.moundH * 0.68;
            const topX = ms.bx + ms.leanX;
            const topY = baseY + ms.h;
            const topZ = ms.bz + ms.leanZ;

            const stemGeo = makeTaperedTube([
                [ms.bx, baseY - 0.02 * S, ms.bz],
                [ms.bx + ms.leanX * 0.45, baseY + ms.h * 0.5, ms.bz + ms.leanZ * 0.45],
                [topX, topY, topZ]
            ], [ms.rCap * 0.34, ms.rCap * 0.25, ms.rCap * 0.28], lodSeg(8, 6), lodSeg(8, 6), { profile: 'round', capEnds: true });
            const stemMesh = makeMesh(`stump_mushroom_stem_${i + 1}`, stemGeo, matMushStem);
            animGroup.add(stemMesh);

            const capProfile = [
                [0, 0],
                [ms.rCap * 0.94, 0],
                [ms.rCap, ms.rCap * 0.24],
                [ms.rCap * 0.82, ms.rCap * 0.56],
                [ms.rCap * 0.44, ms.rCap * 0.78],
                [0, ms.rCap * 0.84]
            ];
            const capGeo = makeLatheProfile(capProfile, lodSeg(14, 10));
            const capMesh = markNamedPart(makeMesh(`stump_mushroom_cap_${i + 1}`, capGeo, matMushCap));
            capMesh.position.set(topX, topY - 0.012 * S, topZ);
            capMesh.rotation.set(ms.leanZ * 1.4, 0, -ms.leanX * 1.4);
            animGroup.add(capMesh);

            const gillGeo = makeLatheProfile([
                [0, 0],
                [ms.rCap * 0.84, 0],
                [ms.rCap * 0.82, 0.012 * S],
                [0, 0.014 * S]
            ], lodSeg(12, 8));
            const gillMesh = makeMesh(`stump_mushroom_gill_${i + 1}`, gillGeo, matGlow, false);
            gillMesh.position.set(topX, topY - 0.018 * S, topZ);
            gillMesh.rotation.copy(capMesh.rotation);
            animGroup.add(gillMesh);

            const spotGeo = makeSmoothBlob(ms.rCap * 0.16, { wSeg: 7, hSeg: 6, amp: 0.05, scaleY: 0.55, seed: 70 + i });
            const spotMesh = makeMesh(`stump_mushroom_spot_${i + 1}`, spotGeo, matGlow, false);
            spotMesh.position.set(topX + ms.rCap * 0.26, topY + ms.rCap * 0.56, topZ + ms.rCap * 0.22);
            animGroup.add(spotMesh);
        }
    }

    addSocket('top_stack', animGroup, [0, L.cutTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('front_entry', animGroup, [0, 0.02 * S, L.rMound + 0.10 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(trunkMesh, { name: 'col_stump_trunk', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(moundMesh, { name: 'col_stump_roots', type: 'box', parentNode: animGroup, layer: 'terrain' });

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