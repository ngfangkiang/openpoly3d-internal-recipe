// Asset: ivy_vine | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi climbing ivy vine diorama with braided woody stems, 3-lobed leaves, mossy stone mound & optional trellis.

export const meta = {
    id: 'ivy_vine',
    name: 'Climbing Ivy Vine',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_prop', 'night_glow_buds', 'equippable_sockets'],
    sceneTags: ['ivy', 'vine', 'foliage', 'plant', 'climbing', 'garden', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'lush_emerald', options: ['lush_emerald', 'autumn_crimson', 'frost_sage', 'moonlit_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vineHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.2, max: 2.4, step: 0.2 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        hasTrellisAndBlooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lush Garden Ivy', values: { season: 'lush_emerald', accentColor: '', vineHeight: 1.8, foliageSpread: 1.0, hasTrellisAndBlooms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Wild Sprout', values: { season: 'lush_emerald', accentColor: '', vineHeight: 1.2, foliageSpread: 0.8, hasTrellisAndBlooms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Autumn Trellis Spire', values: { season: 'autumn_crimson', accentColor: '', vineHeight: 2.4, foliageSpread: 1.25, hasTrellisAndBlooms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Firefly Moonlit Ivy', values: { season: 'moonlit_jade', accentColor: '#7CFFB2', vineHeight: 1.8, foliageSpread: 1.05, hasTrellisAndBlooms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Wild Coil', values: { season: 'frost_sage', accentColor: '#8FD3F4', vineHeight: 2.0, foliageSpread: 0.9, hasTrellisAndBlooms: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_garden_lantern', 'wooden_garden_arch', 'stone_fountain_basin', 'potted_fern_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['lush_emerald', 'autumn_crimson', 'frost_sage', 'moonlit_jade'], 'lush_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vineHeight = clamp(options.vineHeight, 1.2, 2.4, 1.8);
    const foliageSpread = clamp(options.foliageSpread, 0.75, 1.3, 1.0);
    const hasTrellisAndBlooms = options.hasTrellisAndBlooms !== undefined ? Boolean(options.hasTrellisAndBlooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, vineHeight, foliageSpread, hasTrellisAndBlooms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        lush_emerald: { leafDark: '#2E6F40', leafBright: '#56A846', moss: '#4A8B3B', bloom: '#FFF6E5', glow: '#FFDE6A', stem: '#6E4726', stone: '#7A828E' },
        autumn_crimson: { leafDark: '#8E323C', leafBright: '#D96B27', moss: '#6B7A3A', bloom: '#F5C45E', glow: '#FF9E2C', stem: '#5C3A21', stone: '#7C7872' },
        frost_sage: { leafDark: '#3E6B68', leafBright: '#7FA89E', moss: '#658882', bloom: '#EEF5FB', glow: '#8FD3F4', stem: '#5E534A', stone: '#8B95A2' },
        moonlit_jade: { leafDark: '#1F544C', leafBright: '#36967E', moss: '#2B6E5C', bloom: '#D8F5EC', glow: '#7CFFB2', stem: '#4B3A32', stone: '#646E7D' }
    };
    const pal = PALETTES[season] || PALETTES.lush_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        vineH: vineHeight * S,
        spread: foliageSpread * S,
        moundR: 0.34 * S,
        moundH: 0.16 * S,
        postW: 0.085 * S,
        postH: vineHeight * 0.92 * S,
        helixR: 0.145 * S * foliageSpread,
        rStemBase: 0.044 * S,
        rStemTip: 0.011 * S,
        leafScale: 0.155 * S * (0.85 + 0.15 * foliageSpread),
        hasTrellis: hasTrellisAndBlooms ? 1 : 0
    });

    const matSoil = makeMat('mat_ivy_soil', 'stone_mineral', { color: '#5A4332', roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset });
    const matStone = makeMat('mat_ivy_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matMoss = makeMat('mat_ivy_moss', 'primary_surface', { color: pal.moss, roughness: 0.88, metalness: 0.02 });
    const matStem = makeMat('mat_ivy_stem', 'wood_natural', { color: pal.stem, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matTrellis = makeMat('mat_ivy_trellis', 'wood_natural', { color: '#8A5E38', roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matRope = makeMat('mat_ivy_rope', 'cloth_accent', { color: '#C6A678', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matLeafDark = makeMat('mat_ivy_leaf_dark', 'primary_surface', { color: pal.leafDark, roughness: 0.44, metalness: 0.04 });
    const matLeafBright = makeMat('mat_ivy_leaf_bright', 'secondary_trim', { color: pal.leafBright, roughness: 0.38, metalness: 0.05 });
    const matBloom = makeMat('mat_ivy_bloom', 'cloth_accent', { color: pal.bloom, roughness: 0.42, metalness: 0.04 });
    const matBrass = makeMat('mat_ivy_hardware', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matDewGlow = makeMat('mat_ivy_dew_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.lush_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ivy_leaf_dark) matByName.mat_ivy_leaf_dark.color.set(p.leafDark);
        if (matByName.mat_ivy_leaf_bright) matByName.mat_ivy_leaf_bright.color.set(p.leafBright);
        if (matByName.mat_ivy_moss) matByName.mat_ivy_moss.color.set(p.moss);
        if (matByName.mat_ivy_bloom) matByName.mat_ivy_bloom.color.set(p.bloom);
        if (matByName.mat_ivy_stem) matByName.mat_ivy_stem.color.set(p.stem);
        if (matByName.mat_ivy_stone) matByName.mat_ivy_stone.color.set(p.stone);
        if (matByName.mat_ivy_dew_glow) {
            matByName.mat_ivy_dew_glow.color.set(g);
            setDayEmissive(matByName.mat_ivy_dew_glow, g, 0.14);
            setNightEmissive(matByName.mat_ivy_dew_glow, g, 1.55);
        }
    });

    // 1. Grounded Mossy Earth Mound & Chiseled Garden Stones
    const moundGeo = makeSmoothBlob(L.moundR, { wSeg: 14, hSeg: 10, amp: 0.08, scaleX: 1.12, scaleY: 0.44, scaleZ: 1.06, seed: 11 });
    const moundMesh = markNamedPart(makeMesh('ivy_earth_mound', moundGeo, matSoil));
    moundMesh.position.set(0, L.moundH * 0.65, 0);
    animGroup.add(moundMesh);

    const stoneConfigs = [
        { name: 'ivy_garden_stone_fl', pos: [0.22 * S, 0.085 * S, 0.18 * S], r: 0.125 * S, sc: [1.15, 0.72, 0.95], rot: [0.06, 0.42, -0.05], seed: 21 },
        { name: 'ivy_garden_stone_br', pos: [-0.21 * S, 0.095 * S, -0.16 * S], r: 0.135 * S, sc: [1.05, 0.80, 1.12], rot: [-0.05, -0.65, 0.04], seed: 31 },
        { name: 'ivy_garden_stone_r', pos: [-0.24 * S, 0.070 * S, 0.13 * S], r: 0.095 * S, sc: [1.20, 0.65, 0.88], rot: [0.04, 0.95, 0.06], seed: 41 }
    ];
    for (const sc of stoneConfigs) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sc.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sc.sc[0], scaleY: sc.sc[1], scaleZ: sc.sc[2], seed: sc.seed })));
        const sMesh = makeMesh(sc.name, sGeo, matStone);
        sMesh.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
        sMesh.rotation.set(sc.rot[0], sc.rot[1], sc.rot[2]);
        animGroup.add(sMesh);
    }

    for (const [mi, mx, my, mz, mr, sx, sy, sz] of [
        [1, 0.11 * S, 0.145 * S, 0.10 * S, 0.13 * S, 1.35, 0.52, 1.15],
        [2, -0.12 * S, 0.138 * S, -0.10 * S, 0.12 * S, 1.25, 0.48, 1.20],
        [3, 0.04 * S, 0.132 * S, -0.17 * S, 0.10 * S, 1.18, 0.50, 1.05]
    ]) {
        const mossM = makeMesh(`ivy_moss_cushion_${mi}`, makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 50 + mi }), matMoss);
        mossM.position.set(mx, my, mz);
        animGroup.add(mossM);
    }

    // 2. Optional Rustic Garden Trellis, Crossbars, Rope Lashings & Botanical Plaque
    if (hasTrellisAndBlooms) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.018 * S, 2, 2.4, 0.86));
        const postMesh = markNamedPart(makeMesh('ivy_trellis_post', postGeo, matTrellis));
        postMesh.position.set(0, 0.06 * S + L.postH * 0.5, 0);
        postMesh.rotation.set(0.025, 0.08, -0.02);
        animGroup.add(postMesh);

        const finialProfile = [
            [0, 0], [0.052 * S, 0], [0.056 * S, 0.022 * S], [0.042 * S, 0.042 * S],
            [0.048 * S, 0.072 * S], [0.028 * S, 0.112 * S], [0.008 * S, 0.135 * S], [0, 0.142 * S]
        ];
        const finialMesh = markNamedPart(makeMesh('ivy_trellis_finial', makeLatheProfile(finialProfile, 12), matBrass));
        finialMesh.position.set(-0.018 * S, 0.05 * S + L.postH, 0.022 * S);
        animGroup.add(finialMesh);

        // Asymmetric garden stake & diagonal brace
        const stakeH = L.postH * 0.44;
        const stakeMesh = makeMesh('ivy_side_stake', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, stakeH, 0.055 * S, 0.012 * S, 2, 2.4, 0.88)), matTrellis);
        stakeMesh.position.set(-0.22 * S, 0.05 * S + stakeH * 0.5, -0.04 * S);
        stakeMesh.rotation.z = 0.06;
        animGroup.add(stakeMesh);
        makeStrutBetween('ivy_trellis_brace', [-0.21 * S, 0.05 * S + stakeH * 0.78, -0.03 * S], [0.0, 0.05 * S + stakeH * 0.45, 0.0], 0.020 * S, matTrellis, { parent: animGroup, embed: 0.022 * S });

        const barLevels = [
            { idx: 1, y: L.postH * 0.44, w: 0.52 * S, zOff: L.postW * 0.5 + 0.018 * S, rz: 0.035 },
            { idx: 2, y: L.postH * 0.76, w: 0.44 * S, zOff: -(L.postW * 0.5 + 0.018 * S), rz: -0.04 }
        ];
        for (const bl of barLevels) {
            const barMesh = makeMesh(`ivy_trellis_bar_${bl.idx}`, bakeConvexEdgeHighlight(makeRoundedBox(bl.w, 0.048 * S, 0.038 * S, 0.010 * S, 2, 2.4)), matTrellis);
            barMesh.position.set(0.02 * S * (bl.idx === 1 ? -1 : 1), bl.y, bl.zOff);
            barMesh.rotation.z = bl.rz;
            animGroup.add(barMesh);

            const wrapPts = [];
            for (let k = 0; k <= 12; k++) {
                const a = (k / 12) * Math.PI * 2;
                wrapPts.push([Math.cos(a) * (L.postW * 0.62), bl.y + Math.sin(a * 2) * 0.014 * S, Math.sin(a) * (L.postW * 0.66) + bl.zOff * 0.35]);
            }
            const ropeMesh = makeMesh(`ivy_rope_lashing_${bl.idx}`, makeTaperedTube(wrapPts, 0.012 * S, 16, 6, { closed: true }), matRope);
            animGroup.add(ropeMesh);
        }

        // Botanical garden plaque on lower front of trellis
        const plaqueMesh = markNamedPart(makeMesh('ivy_garden_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matBrass));
        plaqueMesh.position.set(0.0, 0.36 * S, L.postW * 0.5 + 0.026 * S);
        plaqueMesh.rotation.x = -0.08;
        animGroup.add(plaqueMesh);

        const plaqueDecalMat = makeCanvasDecal('mat_ivy_plaque_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: '#4E3722', primaryColor: '#E6C26E', accentColor: pal.leafBright });
        }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
        mountSurfaceDecal('ivy_plaque_crest', plaqueMesh, plaqueDecalMat, [0.14 * S, 0.105 * S], { face: '+z', surfaceOffset: 0.004 * S, parent: animGroup });
    }

    // 3. Sculpted Braided Climbing Ivy Stems (Primary Hero Silhouette)
    const evalSpiralStem = (t, phaseRad, turns, rFactor, topFlareX, topFlareZ) => {
        const y = 0.06 * S + t * (L.vineH - 0.10 * S);
        const taperR = L.helixR * rFactor * (1.12 - 0.42 * t) + (t > 0.78 ? (t - 0.78) * 0.28 * S : 0);
        const ang = phaseRad + t * Math.PI * 2 * turns;
        const x = Math.cos(ang) * taperR + Math.pow(t, 2.2) * topFlareX;
        const z = Math.sin(ang) * taperR + Math.pow(t, 2.2) * topFlareZ;
        return [x, y, z];
    };

    const mainStemPts = [];
    const mainStemRadii = [];
    const backStemPts = [];
    const backStemRadii = [];
    const sampleCount = 16;

    for (let i = 0; i <= sampleCount; i++) {
        const t = i / sampleCount;
        mainStemPts.push(evalSpiralStem(t, 0.35, 1.55, 1.0, 0.12 * L.spread, 0.14 * L.spread));
        mainStemRadii.push(L.rStemBase * (1 - 0.74 * Math.pow(t, 0.85)));

        backStemPts.push(evalSpiralStem(t, Math.PI + 0.55, -1.35, 0.92, -0.14 * L.spread, -0.06 * L.spread));
        backStemRadii.push(L.rStemBase * 0.86 * (1 - 0.72 * Math.pow(t, 0.88)));
    }

    const mainStemMesh = markNamedPart(makeMesh('ivy_main_stem', makeTaperedTube(mainStemPts, mainStemRadii, 28, 8), matStem));
    const backStemMesh = markNamedPart(makeMesh('ivy_secondary_stem', makeTaperedTube(backStemPts, backStemRadii, 26, 8), matStem));
    animGroup.add(mainStemMesh, backStemMesh);

    // Asymmetric cascading side runner branching from mid-height of main stem
    const runnerAnchor = mainStemPts[8];
    const runnerPts = [
        [runnerAnchor[0] * 0.85, runnerAnchor[1] - 0.02 * S, runnerAnchor[2] * 0.85],
        [runnerAnchor[0] - 0.12 * L.spread, runnerAnchor[1] + 0.08 * S, runnerAnchor[2] + 0.12 * L.spread],
        [runnerAnchor[0] - 0.25 * L.spread, runnerAnchor[1] + 0.02 * S, runnerAnchor[2] + 0.22 * L.spread],
        [runnerAnchor[0] - 0.32 * L.spread, runnerAnchor[1] - 0.14 * S, runnerAnchor[2] + 0.28 * L.spread],
        [runnerAnchor[0] - 0.30 * L.spread, runnerAnchor[1] - 0.32 * S, runnerAnchor[2] + 0.24 * L.spread]
    ];
    const runnerRadii = [0.026 * S, 0.022 * S, 0.018 * S, 0.013 * S, 0.009 * S];
    const runnerMesh = markNamedPart(makeMesh('ivy_trailing_runner', makeTaperedTube(runnerPts, runnerRadii, 16, 7), matStem));
    animGroup.add(runnerMesh);

    // Delicate curling tendrils anchored directly on stem nodes
    const tendrilSeeds = [
        { host: mainStemPts[5], dir: [1, 0.4, 0.8] },
        { host: mainStemPts[12], dir: [0.7, 0.6, -0.7] },
        { host: backStemPts[7], dir: [-1, 0.35, -0.6] },
        { host: runnerPts[2], dir: [-0.8, 0.5, 0.9] }
    ];
    tendrilSeeds.forEach((td, idx) => {
        const len = 0.16 * S * foliageSpread;
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const curl = u * Math.PI * 1.45;
            pts.push([
                td.host[0] + td.dir[0] * u * len + Math.cos(curl) * 0.028 * S * u,
                td.host[1] + td.dir[1] * u * len + Math.sin(curl) * 0.026 * S * u,
                td.host[2] + td.dir[2] * u * len
            ]);
        }
        const tMesh = makeMesh(`ivy_tendril_${idx + 1}`, makeTaperedTube(pts, [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S, 0.005 * S, 0.003 * S], 12, 5), matLeafBright);
        animGroup.add(tMesh);
    });

    // 4. Sculpted 3-Lobed Vinyl Ivy Leaves & Cozy Volume Puffs
    const ls = L.leafScale;
    const ivyLeafPts2D = [
        [0, 0],
        [-0.36 * ls, 0.16 * ls],
        [-0.56 * ls, 0.48 * ls],
        [-0.32 * ls, 0.56 * ls],
        [-0.22 * ls, 0.78 * ls],
        [0, 1.06 * ls],
        [0.22 * ls, 0.78 * ls],
        [0.32 * ls, 0.56 * ls],
        [0.56 * ls, 0.48 * ls],
        [0.36 * ls, 0.16 * ls]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ivyLeafPts2D, 0.020 * S, 0.007 * S, {
        axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2
    }));

    const placeLeafCluster = (prefix, stemPts, startIdx, endIdx, step, sideBias) => {
        let count = 0;
        for (let i = startIdx; i <= endIdx; i += step) {
            const p = stemPts[i];
            const t = i / (stemPts.length - 1);
            const outAng = Math.atan2(p[0], p[2]) + sideBias * 0.55 + (rand() - 0.5) * 0.45;
            const sc = (1.08 - 0.34 * t) * (0.90 + rand() * 0.24);
            const mat = (count % 3 === 0 || t > 0.72) ? matLeafBright : matLeafDark;
            const leaf = makeMesh(`${prefix}_leaf_${count + 1}`, leafGeo, mat);
            leaf.position.set(p[0], p[1], p[2]);
            leaf.rotation.set(0.68 + (rand() - 0.5) * 0.35, outAng, (rand() - 0.5) * 0.42);
            leaf.scale.set(sc, sc, 1.0);
            animGroup.add(leaf);
            count++;
        }
    };

    placeLeafCluster('ivy_main', mainStemPts, 2, 15, 1, 1);
    placeLeafCluster('ivy_back', backStemPts, 2, 15, 2, -1);
    placeLeafCluster('ivy_runner', runnerPts, 1, 4, 1, 0.4);
    leafGeo.dispose();

    // Soft vinyl foliage puffs tucked at base, mid-fork & crown for silhouette cohesion
    for (const [pi, pos, r, mat] of [
        [1, [0.06 * S, 0.28 * S, 0.08 * S], 0.11 * S * foliageSpread, matLeafDark],
        [2, [mainStemPts[8][0] * 0.72, mainStemPts[8][1], mainStemPts[8][2] * 0.72], 0.12 * S * foliageSpread, matLeafDark],
        [3, [mainStemPts[14][0] * 0.80, mainStemPts[14][1] - 0.04 * S, mainStemPts[14][2] * 0.80], 0.115 * S * foliageSpread, matLeafBright]
    ]) {
        const puff = makeMesh(`ivy_foliage_puff_${pi}`, makeSmoothBlob(r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.18, scaleY: 0.82, scaleZ: 1.12, seed: 80 + pi }), mat);
        puff.position.set(pos[0], pos[1], pos[2]);
        animGroup.add(puff);
    }

    // 5. Blossoms (when hasTrellisAndBlooms) & Localized Bioluminescent Dewdrop Buds
    const budGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.88, scaleY: 1.25, scaleZ: 0.88, seed: 95 });
    const budHosts = [
        mainStemPts[4],
        mainStemPts[10],
        mainStemPts[14],
        backStemPts[9],
        runnerPts[3]
    ];
    budHosts.forEach((bh, idx) => {
        const outAng = Math.atan2(bh[0], bh[2]);
        const bx = bh[0] + Math.sin(outAng) * 0.038 * S;
        const by = bh[1] + 0.025 * S;
        const bz = bh[2] + Math.cos(outAng) * 0.038 * S;

        const bud = makeMesh(`ivy_dew_bud_${idx + 1}`, budGeo, matDewGlow);
        bud.position.set(bx, by, bz);
        animGroup.add(bud);

        if (hasTrellisAndBlooms && idx < 4) {
            const bloomGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.22, scaleY: 0.56, scaleZ: 1.22, seed: 110 + idx });
            const bloom = makeMesh(`ivy_blossom_${idx + 1}`, bloomGeo, matBloom);
            bloom.position.set(bh[0] + Math.sin(outAng) * 0.026 * S, bh[1] + 0.008 * S, bh[2] + Math.cos(outAng) * 0.026 * S);
            bloom.rotation.set(0.35, outAng, 0.15);
            animGroup.add(bloom);
        }
    });
    budGeo.dispose();

    // 6. Standard Hardware Sockets & Colliders
    addSocket('front_entry', animGroup, [0, 0.04 * S, L.moundR + 0.08 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.vineH + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_ivy_vine_main', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(moundMesh, { name: 'col_ivy_mound_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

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