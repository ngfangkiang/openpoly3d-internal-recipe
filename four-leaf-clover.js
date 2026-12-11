// Asset: four_leaf_clover | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'four_leaf_clover',
    name: 'Four-Leaf Clover',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'lucky_flora', 'bioluminescent_night'],
    sceneTags: ['nature', 'clover', 'four_leaf_clover', 'plant', 'foliage', 'lucky', 'flora', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_meadow', options: ['emerald_meadow', 'golden_lucky', 'autumn_clover', 'frost_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.56, min: 0.40, max: 0.72, step: 0.04 },
        leafSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasDewdropsAndBlossom: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Lucky Clover', values: { colorway: 'emerald_meadow', accentColor: '', stemHeight: 0.56, leafSpread: 1.0, hasDewdropsAndBlossom: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'emerald_meadow', accentColor: '', stemHeight: 0.40, leafSpread: 0.80, hasDewdropsAndBlossom: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Golden Fortune Bloom', values: { colorway: 'golden_lucky', accentColor: '#FFE066', stemHeight: 0.72, leafSpread: 1.25, hasDewdropsAndBlossom: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Dew Clover', values: { colorway: 'frost_mint', accentColor: '#00E5FF', stemHeight: 0.60, leafSpread: 1.05, hasDewdropsAndBlossom: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Wide Clover', values: { colorway: 'autumn_clover', accentColor: '#FF9E2C', stemHeight: 0.48, leafSpread: 1.15, hasDewdropsAndBlossom: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['meadow_mushroom_cluster', 'glowing_fairy_lantern', 'mossy_stepping_stones', 'wooden_garden_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeSmoothBlob,
        makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_meadow', 'golden_lucky', 'autumn_clover', 'frost_mint'], 'emerald_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.40, 0.72, 0.56);
    const leafSpread = clamp(options.leafSpread, 0.80, 1.25, 1.0);
    const hasDewdropsAndBlossom = options.hasDewdropsAndBlossom !== undefined ? Boolean(options.hasDewdropsAndBlossom) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, leafSpread, hasDewdropsAndBlossom, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_meadow: { leaf: '#3FA34D', stem: '#2F7D3B', moss: '#56A846', soil: '#6B482C', pebble: '#8A919C', blossom: '#FFF2F6', chevron: '#C6F2A2', glow: '#FFE066' },
        golden_lucky: { leaf: '#6BBF3B', stem: '#4B8E2C', moss: '#7EC850', soil: '#734E30', pebble: '#9C9686', blossom: '#FFF7D6', chevron: '#FFF3A8', glow: '#FFD24C' },
        autumn_clover: { leaf: '#C96D34', stem: '#7A4C2A', moss: '#8A8C3A', soil: '#5E3E26', pebble: '#837A74', blossom: '#FFE4C9', chevron: '#FFD18A', glow: '#FF9E2C' },
        frost_mint: { leaf: '#4AB89C', stem: '#2E7E6E', moss: '#5CA89A', soil: '#525E6B', pebble: '#95A5B5', blossom: '#EBF9FF', chevron: '#C7FFF2', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stemH: stemHeight * S,
        spread: leafSpread,
        hasExtras: hasDewdropsAndBlossom ? 1 : 0,
        rMound: 0.25 * S,
        moundH: 0.085 * S,
        mossH: 0.055 * S,
        rStemBase: 0.028 * S,
        rStemTop: 0.017 * S,
        rCrown: 0.032 * S,
        crownX: 0.022 * S,
        crownZ: 0.018 * S,
        crownY: (0.085 + stemHeight) * S,
        leafLen: 0.23 * leafSpread * S,
        leafW: 0.215 * leafSpread * S,
        leafThick: 0.026 * S,
        leafBevel: 0.011 * S,
        rDew: 0.022 * S,
        rBlossomCore: 0.028 * S
    });

    const matSoil = makeMat('mat_clover_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPebble = makeMat('mat_clover_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.86, metalness: 0.03, microKind: 'stone'
    });
    const matMoss = makeMat('mat_clover_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStem = makeMat('mat_clover_stem', 'primary_surface', {
        color: pal.stem, roughness: 0.50, metalness: 0.04
    });
    const matLeaf = makeMat('mat_clover_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.40, metalness: 0.05
    });
    const matBlossom = makeMat('mat_clover_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.44, metalness: 0.04
    });
    const matDew = makeMat('mat_clover_dew', 'glass_clear', {
        color: '#E8FAFF', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_clover_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matChevron = makeCanvasDecal('mat_clover_chevron', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.chevron;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.lineWidth = w * 0.095;
        ctx2d.globalAlpha = 0.88;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.56);
        ctx2d.quadraticCurveTo(w * 0.50, h * 0.34, w * 0.82, h * 0.56);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.026;
        ctx2d.globalAlpha = 0.52;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.86);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.moveTo(w * 0.50, h * 0.62);
        ctx2d.lineTo(w * 0.26, h * 0.42);
        ctx2d.moveTo(w * 0.50, h * 0.62);
        ctx2d.lineTo(w * 0.74, h * 0.42);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.36, metalness: 0.04, transparent: true, alphaTest: 0.20,
        dayEmissive: pal.chevron, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clover_leaf) matByName.mat_clover_leaf.color.set(p.leaf);
        if (matByName.mat_clover_stem) matByName.mat_clover_stem.color.set(p.stem);
        if (matByName.mat_clover_moss) matByName.mat_clover_moss.color.set(p.moss);
        if (matByName.mat_clover_soil) matByName.mat_clover_soil.color.set(p.soil);
        if (matByName.mat_clover_pebble) matByName.mat_clover_pebble.color.set(p.pebble);
        if (matByName.mat_clover_blossom) matByName.mat_clover_blossom.color.set(p.blossom);
        if (matByName.mat_clover_glow) {
            matByName.mat_clover_glow.color.set(g);
            setDayEmissive(matByName.mat_clover_glow, g, 0.24);
            setNightEmissive(matByName.mat_clover_glow, g, 1.55);
        }
        if (matByName.mat_clover_chevron) {
            setDayEmissive(matByName.mat_clover_chevron, p.chevron, 0.0);
            setNightEmissive(matByName.mat_clover_chevron, g, 0.38);
        }
    });

    const baseGroup = makeGroup('clover_base_group');
    animGroup.add(baseGroup);

    const soilProfile = [
        [0, 0],
        [L.rMound * 0.94, 0],
        [L.rMound * 1.02, L.moundH * 0.32],
        [L.rMound * 0.96, L.moundH * 0.74],
        [L.rMound * 0.78, L.moundH],
        [0, L.moundH]
    ];
    const soilMesh = markNamedPart(makeMesh('clover_soil_base', makeLatheProfile(soilProfile, 22, null, 38), matSoil));
    baseGroup.add(soilMesh);

    const mossGeo = makeSmoothBlob(L.rMound * 0.86, {
        wSeg: 16, hSeg: 10, amp: 0.09, freq: 2.6, scaleX: 1.0, scaleY: 0.32, scaleZ: 0.96, seed: 11
    });
    const mossMesh = markNamedPart(makeMesh('clover_moss_mound', mossGeo, matMoss));
    mossMesh.position.set(0, L.moundH + L.mossH * 0.22, 0);
    baseGroup.add(mossMesh);

    const pebbleDefs = [
        { ang: 0.55, dist: 0.82, rPebble: 0.044 * S, sy: 0.62 },
        { ang: 1.95, dist: 0.86, rPebble: 0.036 * S, sy: 0.68 },
        { ang: 3.45, dist: 0.80, rPebble: 0.048 * S, sy: 0.58 },
        { ang: 5.10, dist: 0.84, rPebble: 0.034 * S, sy: 0.72 }
    ];
    for (const [pi, pd] of pebbleDefs.entries()) {
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(pd.rPebble, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.18, scaleY: pd.sy, scaleZ: 0.94, seed: 21 + pi
        })));
        const pebble = makeMesh(`clover_pebble_${pi + 1}`, pGeo, matPebble);
        pebble.position.set(
            Math.cos(pd.ang) * L.rMound * pd.dist,
            L.moundH * 0.74,
            Math.sin(pd.ang) * L.rMound * pd.dist
        );
        pebble.rotation.set((rand() - 0.5) * 0.12, pd.ang + 0.4, (rand() - 0.5) * 0.12);
        baseGroup.add(pebble);
    }

    const grassAngles = [0.22, 1.35, 2.68, 4.12, 5.55];
    for (const [gi, ga] of grassAngles.entries()) {
        const dist = L.rMound * (0.42 + (gi % 2) * 0.18);
        const gx = Math.cos(ga) * dist;
        const gz = Math.sin(ga) * dist;
        const gH = (0.10 + (gi % 3) * 0.025) * S;
        const dx = Math.cos(ga) * 0.055 * S;
        const dz = Math.sin(ga) * 0.055 * S;
        const bladeGeo = makeTaperedTube([
            [gx, L.moundH * 0.78, gz],
            [gx + dx * 0.45, L.moundH + gH * 0.55, gz + dz * 0.45],
            [gx + dx, L.moundH + gH, gz + dz]
        ], [0.012 * S, 0.008 * S, 0.002 * S], 8, 6, { profile: 'ribbon', aspect: 0.42 });
        const blade = makeMesh(`clover_grass_blade_${gi + 1}`, bladeGeo, matMoss);
        baseGroup.add(blade);
    }

    const collarProfile = [
        [0, L.moundH * 0.72],
        [L.rStemBase * 1.65, L.moundH * 0.72],
        [L.rStemBase * 1.48, L.moundH + 0.028 * S],
        [L.rStemBase * 1.05, L.moundH + 0.068 * S],
        [0, L.moundH + 0.068 * S]
    ];
    const rootCollar = markNamedPart(makeMesh('clover_root_collar', makeLatheProfile(collarProfile, 14, null, 34), matStem));
    animGroup.add(rootCollar);

    const stemPts = [
        [0, L.moundH * 0.74, 0],
        [-0.016 * S, L.moundH + L.stemH * 0.30, 0.014 * S],
        [0.014 * S, L.moundH + L.stemH * 0.66, 0.024 * S],
        [L.crownX, L.crownY, L.crownZ]
    ];
    const stemGeo = makeTaperedTube(
        stemPts,
        [L.rStemBase * 1.15, L.rStemBase * 0.92, L.rStemTop * 1.08, L.rStemTop],
        16, 10, { profile: 'round' }
    );
    const mainStem = markNamedPart(makeMesh('clover_main_stem', stemGeo, matStem));
    animGroup.add(mainStem);

    const canopyGroup = makeGroup('clover_canopy_group');
    animGroup.add(canopyGroup);

    const crownNode = markNamedPart(makeMesh('clover_crown_node', makeSmoothBlob(L.rCrown, {
        wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.12, scaleY: 0.85, scaleZ: 1.12, seed: 33
    }), matStem));
    crownNode.position.set(L.crownX, L.crownY, L.crownZ);
    canopyGroup.add(crownNode);

    const wL = L.leafW;
    const hL = L.leafLen;
    const heartPts = [
        [0, 0],
        [0.16 * wL, 0.14 * hL],
        [0.34 * wL, 0.34 * hL],
        [0.48 * wL, 0.56 * hL],
        [0.50 * wL, 0.74 * hL],
        [0.43 * wL, 0.90 * hL],
        [0.28 * wL, 1.00 * hL],
        [0.12 * wL, 0.96 * hL],
        [0, 0.82 * hL],
        [-0.12 * wL, 0.96 * hL],
        [-0.28 * wL, 1.00 * hL],
        [-0.43 * wL, 0.90 * hL],
        [-0.50 * wL, 0.74 * hL],
        [-0.48 * wL, 0.56 * hL],
        [-0.34 * wL, 0.34 * hL],
        [-0.16 * wL, 0.14 * hL]
    ];
    const leafGeo = makeBeveledExtrude(heartPts, L.leafThick, L.leafBevel, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
    });

    const leafSpecs = [
        { yaw: Math.PI * 0.25 + 0.05, pitch: 0.18, roll: 0.05, yOff: 0.010 * S, scaleMult: 1.04, hasDew: true, dewU: 0.036 * S, dewV: 0.64 },
        { yaw: Math.PI * 0.75 - 0.04, pitch: 0.22, roll: -0.05, yOff: 0.002 * S, scaleMult: 0.98, hasDew: true, dewU: -0.040 * S, dewV: 0.58 },
        { yaw: Math.PI * 1.25 + 0.06, pitch: 0.16, roll: 0.04, yOff: -0.006 * S, scaleMult: 1.02, hasDew: false, dewU: 0, dewV: 0.60 },
        { yaw: Math.PI * 1.75 - 0.05, pitch: 0.24, roll: -0.04, yOff: 0.006 * S, scaleMult: 0.95, hasDew: true, dewU: 0.028 * S, dewV: 0.68 }
    ];

    let dewIdx = 0;
    for (const [li, ls] of leafSpecs.entries()) {
        const holder = makeGroup(`clover_leaflet_holder_${li + 1}`);
        holder.position.set(L.crownX, L.crownY + ls.yOff, L.crownZ);
        holder.rotation.set(0, ls.yaw, 0);
        canopyGroup.add(holder);

        const petioluleGeo = makeTaperedTube([
            [0, -0.008 * S, 0],
            [0, 0.004 * S, 0.022 * S],
            [0, 0.010 * S, 0.044 * S]
        ], [0.013 * S, 0.010 * S, 0.008 * S], 6, 8, { profile: 'round' });
        const petiolule = makeMesh(`clover_petiolule_${li + 1}`, petioluleGeo, matStem);
        holder.add(petiolule);

        const leafMesh = markNamedPart(makeMesh(`clover_leaflet_${li + 1}`, leafGeo, matLeaf));
        leafMesh.position.set(0, 0.006 * S, 0.024 * S);
        leafMesh.rotation.set(Math.PI * 0.5 - ls.pitch, 0, ls.roll);
        leafMesh.scale.set(ls.scaleMult, ls.scaleMult, 1.0);
        holder.add(leafMesh);

        const midribLen = L.leafLen * 0.72 * ls.scaleMult;
        const midribGeo = makeTaperedTube([
            [0, 0.004 * S, 0.022 * S],
            [0, 0.004 * S + Math.sin(ls.pitch) * midribLen * 0.5, 0.022 * S + Math.cos(ls.pitch) * midribLen * 0.5],
            [0, 0.004 * S + Math.sin(ls.pitch) * midribLen, 0.022 * S + Math.cos(ls.pitch) * midribLen]
        ], [0.008 * S, 0.006 * S, 0.003 * S], 6, 6, { profile: 'round' });
        const midrib = makeMesh(`clover_midrib_${li + 1}`, midribGeo, matStem);
        holder.add(midrib);

        mountSurfaceDecal(`clover_chevron_${li + 1}`, leafMesh, matChevron, [L.leafW * 0.72 * ls.scaleMult, L.leafLen * 0.62 * ls.scaleMult], {
            face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.02 * S], conformToSurface: 'auto', parent: holder
        });

        if (hasDewdropsAndBlossom && ls.hasDew) {
            dewIdx += 1;
            const dDist = L.leafLen * ls.dewV * ls.scaleMult;
            const dewGeo = makeSmoothBlob(L.rDew * (0.88 + (dewIdx % 2) * 0.24), {
                wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.08, scaleY: 0.76, scaleZ: 1.12, seed: 50 + dewIdx
            });
            const dewMesh = markNamedPart(makeMesh(`clover_dewdrop_${dewIdx}`, dewGeo, matDew, false));
            dewMesh.position.set(
                ls.dewU,
                0.006 * S + Math.sin(ls.pitch) * dDist + L.leafThick * 0.58 + L.rDew * 0.36,
                0.024 * S + Math.cos(ls.pitch) * dDist
            );
            holder.add(dewMesh);
        }
    }
    leafGeo.dispose();

    const sproutTop = [-0.115 * S, L.moundH + L.stemH * 0.38, 0.088 * S];
    const sproutStemGeo = makeTaperedTube([
        [-0.042 * S, L.moundH * 0.76, 0.032 * S],
        [-0.088 * S, L.moundH + L.stemH * 0.20, 0.068 * S],
        sproutTop
    ], [0.015 * S, 0.011 * S, 0.009 * S], 10, 8, { profile: 'round' });
    const sproutStem = markNamedPart(makeMesh('clover_sprout_stem', sproutStemGeo, matStem));
    animGroup.add(sproutStem);

    const miniW = 0.095 * S;
    const miniL = 0.105 * S;
    const miniHeartPts = [
        [0, 0],
        [0.24 * miniW, 0.22 * miniL],
        [0.48 * miniW, 0.60 * miniL],
        [0.42 * miniW, 0.90 * miniL],
        [0.24 * miniW, 1.00 * miniL],
        [0, 0.80 * miniL],
        [-0.24 * miniW, 1.00 * miniL],
        [-0.42 * miniW, 0.90 * miniL],
        [-0.48 * miniW, 0.60 * miniL],
        [-0.24 * miniW, 0.22 * miniL]
    ];
    const miniLeafGeo = makeBeveledExtrude(miniHeartPts, 0.015 * S, 0.006 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, smoothBevel: true
    });
    for (let si = 0; si < 3; si++) {
        const sYaw = -0.3 + si * (Math.PI * 2 / 3);
        const sHolder = makeGroup(`clover_sprout_holder_${si + 1}`);
        sHolder.position.set(sproutTop[0], sproutTop[1], sproutTop[2]);
        sHolder.rotation.y = sYaw;
        const sLeaf = makeMesh(`clover_sprout_leaf_${si + 1}`, miniLeafGeo, matLeaf);
        sLeaf.rotation.x = Math.PI * 0.5 - 0.28;
        sLeaf.position.set(0, 0, 0.008 * S);
        sHolder.add(sLeaf);
        animGroup.add(sHolder);
    }
    miniLeafGeo.dispose();

    if (hasDewdropsAndBlossom) {
        const blossomPos = [0.135 * S, L.moundH + L.stemH * 0.68, -0.082 * S];
        const blossomStemGeo = makeTaperedTube([
            [0.036 * S, L.moundH * 0.76, -0.026 * S],
            [0.098 * S, L.moundH + L.stemH * 0.34, -0.062 * S],
            blossomPos
        ], [0.016 * S, 0.012 * S, 0.010 * S], 12, 8, { profile: 'round' });
        const blossomStem = markNamedPart(makeMesh('clover_blossom_stem', blossomStemGeo, matStem));
        animGroup.add(blossomStem);

        const blossomGroup = makeGroup('clover_blossom_group');
        blossomGroup.position.set(blossomPos[0], blossomPos[1], blossomPos[2]);
        blossomGroup.rotation.set(0.16, -0.35, -0.22);
        animGroup.add(blossomGroup);

        const calyxProfile = [
            [0, -0.016 * S],
            [0.016 * S, -0.012 * S],
            [0.036 * S, 0.010 * S],
            [0.028 * S, 0.020 * S],
            [0, 0.020 * S]
        ];
        const calyx = markNamedPart(makeMesh('clover_blossom_calyx', makeLatheProfile(calyxProfile, 12, null, 34), matStem));
        blossomGroup.add(calyx);

        const petalGeo = makeSmoothBlob(0.030 * S, {
            wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.72, scaleY: 0.52, scaleZ: 1.32, seed: 71
        });
        for (let pi = 0; pi < 6; pi++) {
            const pAng = (pi / 6) * Math.PI * 2;
            const pMesh = makeMesh(`clover_blossom_petal_${pi + 1}`, petalGeo, matBlossom);
            pMesh.position.set(Math.sin(pAng) * 0.034 * S, 0.022 * S, Math.cos(pAng) * 0.034 * S);
            pMesh.rotation.set(-0.34, pAng, 0);
            blossomGroup.add(pMesh);
        }
        petalGeo.dispose();

        const blossomCore = markNamedPart(makeMesh('clover_blossom_core', makeSmoothBlob(L.rBlossomCore, {
            wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 79
        }), matGlow));
        blossomCore.position.set(0, 0.030 * S, 0);
        blossomGroup.add(blossomCore);

        const sporeDefs = [
            { base: [0.11 * S, L.moundH * 0.82, 0.11 * S], tip: [0.165 * S, L.moundH + 0.175 * S, 0.145 * S], rOrb: 0.017 * S },
            { base: [-0.12 * S, L.moundH * 0.82, -0.09 * S], tip: [-0.168 * S, L.moundH + 0.150 * S, -0.132 * S], rOrb: 0.015 * S }
        ];
        for (const [fi, fd] of sporeDefs.entries()) {
            const mid = [
                (fd.base[0] + fd.tip[0]) * 0.5 + (fi === 0 ? 0.014 : -0.014) * S,
                (fd.base[1] + fd.tip[1]) * 0.5 + 0.025 * S,
                (fd.base[2] + fd.tip[2]) * 0.5
            ];
            const stalkGeo = makeTaperedTube([fd.base, mid, fd.tip], [0.006 * S, 0.004 * S, 0.003 * S], 8, 6, { profile: 'round' });
            const stalk = makeMesh(`clover_spore_stalk_${fi + 1}`, stalkGeo, matStem);
            const orb = markNamedPart(makeMesh(`clover_spore_orb_${fi + 1}`, makeSmoothBlob(fd.rOrb, {
                wSeg: 10, hSeg: 8, amp: 0.05, seed: 91 + fi
            }), matGlow, false));
            orb.position.set(fd.tip[0], fd.tip[1], fd.tip[2]);
            animGroup.add(stalk, orb);
        }
    }

    addSocket('tile_center', animGroup, [0, L.moundH + L.mossH * 0.5, 0], [0, 0, 0], { accepts: ['vfx_status'], provides: 'prop_small' });
    addSocket('top_stack', animGroup, [L.crownX, L.crownY + 0.06 * S, L.crownZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_clover_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyGroup, { name: 'col_clover_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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