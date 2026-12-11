// Asset: cut_tree_stump | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi cut tree stump diorama with flared buttress roots, growth-ring cap, optional woodcutter hatchet, sprouting sapling & glowing forest mushrooms.

export const meta = {
    id: 'cut_tree_stump',
    name: 'Cut Tree Stump',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['scatter_prop', 'equippable_sockets', 'night_glow_accents'],
    sceneTags: ['stump', 'tree', 'wood', 'forest', 'nature', 'chopping_block', 'mushroom', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer_oak', options: ['summer_oak', 'autumn_maple', 'mossy_ancient', 'winter_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stumpHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.48, max: 1.15, step: 0.05 },
        stumpRadius: { type: 'number', group: 'proportion', default: 0.46, min: 0.34, max: 0.62, step: 0.02 },
        hasAxeAndChips: { type: 'boolean', group: 'structure', default: true },
        hasSproutAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Woodcutter Oak Stump', values: { season: 'summer_oak', accentColor: '', stumpHeight: 0.78, stumpRadius: 0.46, hasAxeAndChips: true, hasSproutAndMushrooms: true, nightMode: false } },
        compact_min: { label: 'Low Bare Stump', values: { season: 'summer_oak', accentColor: '', stumpHeight: 0.50, stumpRadius: 0.36, hasAxeAndChips: false, hasSproutAndMushrooms: false, nightMode: false } },
        grand_max: { label: 'Ancient Giant Stump', values: { season: 'mossy_ancient', accentColor: '', stumpHeight: 1.10, stumpRadius: 0.60, hasAxeAndChips: true, hasSproutAndMushrooms: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Forest Stump', values: { season: 'mossy_ancient', accentColor: '#00E5FF', stumpHeight: 0.85, stumpRadius: 0.50, hasAxeAndChips: false, hasSproutAndMushrooms: true, nightMode: true } },
        alt_silhouette: { label: 'Autumn Chopping Block', values: { season: 'autumn_maple', accentColor: '#FF9E2C', stumpHeight: 0.65, stumpRadius: 0.54, hasAxeAndChips: true, hasSproutAndMushrooms: false, nightMode: false } }
    },
    relatedAssets: ['forest_pine_tree', 'mossy_boulder_cluster', 'stacked_firewood_pile', 'woodland_mushroom_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeSmoothBlob, makeGroundFoliageClump,
        makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer_oak', 'autumn_maple', 'mossy_ancient', 'winter_birch'], 'summer_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stumpHeight = clamp(options.stumpHeight, 0.48, 1.15, 0.78);
    const stumpRadius = clamp(options.stumpRadius, 0.34, 0.62, 0.46);
    const hasAxeAndChips = options.hasAxeAndChips !== undefined ? Boolean(options.hasAxeAndChips) : true;
    const hasSproutAndMushrooms = options.hasSproutAndMushrooms !== undefined ? Boolean(options.hasSproutAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, stumpHeight, stumpRadius, hasAxeAndChips, hasSproutAndMushrooms, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        summer_oak: {
            bark: '#6E4726', heartwood: '#D8AE76', soil: '#5E4B3B',
            moss: '#56A846', foliage: '#499E44', mushCap: '#C93B4B',
            mushStem: '#F5EAD6', glow: '#FF9E2C', pebble: '#7A828E', handle: '#9C6B3F'
        },
        autumn_maple: {
            bark: '#5E3A24', heartwood: '#CFA06A', soil: '#5A4434',
            moss: '#7B8F3B', foliage: '#D96B27', mushCap: '#E08A2E',
            mushStem: '#F5E8D0', glow: '#FF9E2C', pebble: '#7D7772', handle: '#8F5D34'
        },
        mossy_ancient: {
            bark: '#524030', heartwood: '#BFA074', soil: '#464236',
            moss: '#3B8C5A', foliage: '#378254', mushCap: '#6D4BB8',
            mushStem: '#E8E4D8', glow: '#00E5FF', pebble: '#68737A', handle: '#8A5F3B'
        },
        winter_birch: {
            bark: '#D8D4CC', heartwood: '#DFC29A', soil: '#8C959E',
            moss: '#DCE8F0', foliage: '#4B8268', mushCap: '#B84B52',
            mushStem: '#F4F0E8', glow: '#7CE8FF', pebble: '#8A94A0', handle: '#9C6B3F'
        }
    };
    const pal = PALETTES[season] || PALETTES.summer_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = stumpRadius / 0.46;
    const L = strictLayout({
        S,
        hStump: stumpHeight,
        rTop: stumpRadius,
        rWaist: stumpRadius * 0.94,
        rBase: stumpRadius * 1.44,
        rMound: stumpRadius * 2.02,
        moundH: 0.13 * S,
        capH: 0.042 * S,
        rInnerCap: stumpRadius * 0.87,
        topCapY: 0.08 * S + stumpHeight + 0.022 * S
    });

    const matSoil = makeMat('mat_stump_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBark = makeMat('mat_stump_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02,
        microKind: 'bark', weathering: 'subtle'
    });
    const matHeartwood = makeMat('mat_stump_heartwood', 'wood_natural', {
        color: pal.heartwood, roughness: 0.72, metalness: 0.02,
        microKind: 'wood'
    });
    const matMoss = makeMat('mat_stump_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.68, metalness: 0.02
    });
    const matFoliage = makeMat('mat_stump_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.60, metalness: 0.03
    });
    const matPebble = makeMat('mat_stump_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.84, metalness: 0.03,
        microKind: 'stone'
    });
    const matHandle = makeMat('mat_axe_handle', 'wood_natural', {
        color: pal.handle, roughness: 0.68, metalness: 0.02,
        microKind: 'wood'
    });
    const matSteel = makeMat('mat_axe_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matMushCap = makeMat('mat_mushroom_cap', 'secondary_trim', {
        color: pal.mushCap, roughness: 0.34, metalness: 0.06
    });
    const matMushStem = makeMat('mat_mushroom_stem', 'organic_skin', {
        color: pal.mushStem, roughness: 0.54, metalness: 0.02
    });
    const matGlow = makeMat('mat_stump_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matGrassCard = makeMat('mat_stump_grass', 'primary_surface', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('grass_tuft', { size: 256, baseColor: pal.moss, tipColor: pal.foliage }),
        alphaTest: 0.35, roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.summer_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stump_bark) matByName.mat_stump_bark.color.set(p.bark);
        if (matByName.mat_stump_heartwood) matByName.mat_stump_heartwood.color.set(p.heartwood);
        if (matByName.mat_stump_soil) matByName.mat_stump_soil.color.set(p.soil);
        if (matByName.mat_stump_moss) matByName.mat_stump_moss.color.set(p.moss);
        if (matByName.mat_stump_foliage) matByName.mat_stump_foliage.color.set(p.foliage);
        if (matByName.mat_stump_pebble) matByName.mat_stump_pebble.color.set(p.pebble);
        if (matByName.mat_axe_handle) matByName.mat_axe_handle.color.set(p.handle);
        if (matByName.mat_mushroom_cap) matByName.mat_mushroom_cap.color.set(p.mushCap);
        if (matByName.mat_mushroom_stem) matByName.mat_mushroom_stem.color.set(p.mushStem);
        if (matByName.mat_stump_glow) {
            matByName.mat_stump_glow.color.set(g);
            setDayEmissive(matByName.mat_stump_glow, g, 0.14);
            setNightEmissive(matByName.mat_stump_glow, g, 1.45);
        }
    });

    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rMound * 0.94, 0],
        [L.rMound, L.moundH * 0.28],
        [L.rMound * 0.96, L.moundH * 0.68],
        [L.rMound * 0.78, L.moundH * 0.96],
        [L.rBase * 0.85, L.moundH],
        [0, L.moundH]
    ], 24, [1.04, 1.0, 0.96]);
    const earthMound = markNamedPart(makeMesh('stump_earth_mound', moundGeo, matSoil));
    animGroup.add(earthMound);

    const trunkBaseY = L.moundH * 0.62;
    const trunkTopY = trunkBaseY + L.hStump;
    const trunkGeo = makeLatheProfile([
        [0, trunkBaseY - 0.03 * S],
        [L.rBase * 1.02, trunkBaseY - 0.02 * S],
        [L.rBase * 0.96, trunkBaseY + L.hStump * 0.12],
        [L.rBase * 0.80, trunkBaseY + L.hStump * 0.30],
        [L.rWaist, trunkBaseY + L.hStump * 0.56],
        [L.rTop * 0.98, trunkBaseY + L.hStump * 0.84],
        [L.rTop * 1.02, trunkTopY - 0.025 * S],
        [L.rTop * 0.97, trunkTopY],
        [0, trunkTopY]
    ], 22, [1.03, 1.0, 0.97]);
    const trunkCore = markNamedPart(makeMesh('stump_trunk_core', trunkGeo, matBark));
    animGroup.add(trunkCore);

    const capBaseY = trunkTopY - 0.014 * S;
    const capGeo = makeLatheProfile([
        [0, capBaseY],
        [L.rInnerCap, capBaseY],
        [L.rInnerCap * 1.01, capBaseY + L.capH * 0.75],
        [L.rInnerCap * 0.97, capBaseY + L.capH],
        [0, capBaseY + L.capH]
    ], 22, [1.03, 1.0, 0.97]);
    const heartwoodCap = markNamedPart(makeMesh('stump_heartwood_cap', capGeo, matHeartwood));
    animGroup.add(heartwoodCap);

    const ringDecalMat = makeCanvasDecal('mat_stump_rings_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
        const grad = ctx.createRadialGradient(cx, cy, rMax * 0.05, cx, cy, rMax);
        grad.addColorStop(0.0, '#A57242');
        grad.addColorStop(0.45, '#CFA068');
        grad.addColorStop(0.84, '#E4BE8A');
        grad.addColorStop(1.0, '#C28D56');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        const ringCount = 9;
        for (let i = 1; i <= ringCount; i++) {
            const frac = i / (ringCount + 0.5);
            const rBaseRing = rMax * frac;
            ctx.beginPath();
            for (let s = 0; s <= 48; s++) {
                const a = (s / 48) * Math.PI * 2;
                const wobble = 1 + 0.032 * Math.sin(a * 3 + i * 1.1) + 0.018 * Math.cos(a * 5 - i * 0.7);
                const px = cx + Math.cos(a) * rBaseRing * wobble;
                const py = cy + Math.sin(a) * rBaseRing * wobble;
                if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.strokeStyle = i % 2 === 0 ? 'rgba(98, 58, 28, 0.52)' : 'rgba(116, 72, 36, 0.36)';
            ctx.lineWidth = i === ringCount ? 5.5 : 3.2;
            ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(72, 42, 18, 0.65)';
        ctx.lineWidth = 4.0;
        for (const crackAng of [0.55, 2.35, 4.45]) {
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(crackAng) * rMax * 0.14, cy + Math.sin(crackAng) * rMax * 0.14);
            ctx.lineTo(cx + Math.cos(crackAng + 0.04) * rMax * 0.88, cy + Math.sin(crackAng + 0.04) * rMax * 0.88);
            ctx.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.70, metalness: 0.02, clipCircle: true });

    mountSurfaceDecal('stump_growth_rings', heartwoodCap, ringDecalMat, [L.rInnerCap * 1.78, L.rInnerCap * 1.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const buttressSpecs = [
        { ang: 0.18, len: 0.56, r0: 0.155, r1: 0.068, startH: 0.54 },
        { ang: 1.24, len: 0.48, r0: 0.140, r1: 0.060, startH: 0.48 },
        { ang: 2.28, len: 0.54, r0: 0.150, r1: 0.064, startH: 0.52 },
        { ang: 3.36, len: 0.50, r0: 0.145, r1: 0.062, startH: 0.50 },
        { ang: 4.38, len: 0.58, r0: 0.160, r1: 0.070, startH: 0.56 },
        { ang: 5.38, len: 0.46, r0: 0.135, r1: 0.058, startH: 0.46 }
    ];
    for (let i = 0; i < buttressSpecs.length; i++) {
        const b = buttressSpecs[i];
        const ca = Math.cos(b.ang), sa = Math.sin(b.ang);
        const reach = Math.min(L.rBase * 0.78 + b.len * S, L.rMound * 0.86);
        const pts = [
            [ca * L.rWaist * 0.74, trunkBaseY + L.hStump * b.startH, sa * L.rWaist * 0.74],
            [ca * L.rBase * 0.84, trunkBaseY + L.hStump * (b.startH * 0.44), sa * L.rBase * 0.84],
            [ca * (reach * 0.84), L.moundH * 1.04, sa * (reach * 0.84)],
            [ca * reach, L.moundH * 0.44, sa * reach]
        ];
        const rootGeo = makeTaperedTube(pts, [b.r0 * S, b.r0 * 0.92 * S, b.r1 * 1.25 * S, b.r1 * S], 10, 9, {
            profile: 'round', capEnds: true
        });
        const rootMesh = markNamedPart(makeMesh(`stump_bark_buttress_${i + 1}`, rootGeo, matBark));
        animGroup.add(rootMesh);
    }

    for (let i = 0; i < 4; i++) {
        const ang = 0.72 + i * (Math.PI * 0.5) + (rand() - 0.5) * 0.16;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const ridgePts = [
            [ca * L.rTop * 0.93, trunkTopY - 0.04 * S, sa * L.rTop * 0.93],
            [ca * L.rWaist * 0.98, trunkBaseY + L.hStump * 0.52, sa * L.rWaist * 0.98],
            [ca * L.rBase * 0.95, trunkBaseY + L.hStump * 0.12, sa * L.rBase * 0.95]
        ];
        const ridgeGeo = makeTaperedTube(ridgePts, [0.042 * S, 0.056 * S, 0.072 * S], 8, 7, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`stump_bark_ridge_${i + 1}`, ridgeGeo, matBark));
    }

    const mossSpecs = [
        { ang: 2.78, dist: L.rBase * 0.92, y: L.moundH + 0.02 * S, r: 0.16 * S, sx: 1.35, sy: 0.56, sz: 1.12 },
        { ang: 3.86, dist: L.rBase * 0.88, y: L.moundH + 0.02 * S, r: 0.14 * S, sx: 1.25, sy: 0.52, sz: 1.05 },
        { ang: 1.75, dist: L.rTop * 0.88, y: trunkTopY - 0.02 * S, r: 0.095 * S, sx: 1.22, sy: 0.44, sz: 0.95 }
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const m = mossSpecs[i];
        const mGeo = makeSmoothBlob(m.r, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: m.sx, scaleY: m.sy, scaleZ: m.sz, seed: 11 + i * 7 });
        const mMesh = makeMesh(`stump_moss_pad_${i + 1}`, mGeo, matMoss);
        mMesh.position.set(Math.cos(m.ang) * m.dist, m.y, Math.sin(m.ang) * m.dist);
        mMesh.rotation.y = m.ang;
        animGroup.add(mMesh);
    }

    const pebbleSpecs = [
        { ang: 0.72, dist: L.rMound * 0.72, r: 0.078 * S, sy: 0.62 },
        { ang: 2.86, dist: L.rMound * 0.76, r: 0.068 * S, sy: 0.58 },
        { ang: 4.92, dist: L.rMound * 0.74, r: 0.085 * S, sy: 0.64 }
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const p = pebbleSpecs[i];
        const pGeo = makeSmoothBlob(p.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: p.sy, scaleZ: 0.92, seed: 31 + i * 5 });
        const pMesh = makeMesh(`stump_pebble_${i + 1}`, pGeo, matPebble);
        pMesh.position.set(Math.cos(p.ang) * p.dist, L.moundH * 0.82, Math.sin(p.ang) * p.dist);
        pMesh.rotation.set(0.06, p.ang, -0.05);
        animGroup.add(pMesh);
    }

    for (const [gi, gAng, gDist] of [[1, 0.76, L.rBase * 1.06], [2, 3.92, L.rBase * 1.02]]) {
        const clump = makeGroundFoliageClump(`stump_grass_tuft_${gi}`, matGrassCard, {
            blades: 6, width: 0.16 * S, height: 0.20 * S, tiltDeg: 22
        });
        clump.position.set(Math.cos(gAng) * gDist, L.moundH * 0.78, Math.sin(gAng) * gDist);
        clump.rotation.y = gAng;
        animGroup.add(clump);
    }

    if (hasAxeAndChips) {
        const axeGroup = new THREE.Group();
        axeGroup.name = 'stump_hatchet_assembly';
        axeGroup.position.set(0.09 * S, capBaseY + L.capH - 0.012 * S, 0.05 * S);
        axeGroup.rotation.set(-0.22, -0.48, -0.34);
        animGroup.add(axeGroup);

        const bladePts = [
            [-0.14 * S, -0.085 * S],
            [0.08 * S, -0.048 * S],
            [0.08 * S, 0.056 * S],
            [-0.13 * S, 0.092 * S],
            [-0.165 * S, 0.0]
        ];
        const axeHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.046 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S }));
        const axeHead = markNamedPart(makeMesh('axe_head_body', axeHeadGeo, matIron));
        axeHead.position.set(0, 0.055 * S, 0);
        axeGroup.add(axeHead);

        const edgePts = [
            [-0.155 * S, -0.082 * S],
            [-0.085 * S, -0.068 * S],
            [-0.085 * S, 0.072 * S],
            [-0.148 * S, 0.088 * S],
            [-0.182 * S, 0.0]
        ];
        const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S }));
        const axeEdge = makeMesh('axe_blade_edge', edgeGeo, matSteel);
        axeEdge.position.set(0, 0.055 * S, 0);
        axeGroup.add(axeEdge);

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.118 * S, 0.068 * S, 0.012 * S, 2, 2.4));
        const axeCollar = makeMesh('axe_head_collar', collarGeo, matIron);
        axeCollar.position.set(0.055 * S, 0.055 * S, 0);
        axeGroup.add(axeCollar);

        const handlePts = [
            [0.055 * S, 0.015 * S, 0],
            [0.062 * S, 0.22 * S, 0],
            [0.095 * S, 0.44 * S, 0],
            [0.145 * S, 0.62 * S, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.026 * S, 0.022 * S, 0.025 * S, 0.032 * S], 10, 10, {
            profile: 'round', aspect: 0.78, normalHint: [0, 0, 1], capEnds: true
        });
        const axeHandle = markNamedPart(makeMesh('axe_hickory_handle', handleGeo, matHandle));
        axeGroup.add(axeHandle);

        const chipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.058 * S, 0.006 * S, 1, 2.4));
        const chipSpecs = [
            { x: -0.22 * S, y: capBaseY + L.capH + 0.004 * S, z: 0.16 * S, ry: 0.45, rz: 0.06 },
            { x: 0.26 * S, y: L.moundH * 0.94, z: L.rBase * 1.06, ry: -0.62, rz: -0.10 },
            { x: -0.14 * S, y: L.moundH * 0.94, z: L.rBase * 1.12, ry: 1.12, rz: 0.08 }
        ];
        for (let i = 0; i < chipSpecs.length; i++) {
            const c = chipSpecs[i];
            const chip = makeMesh(`stump_wood_chip_${i + 1}`, chipGeo, matHeartwood);
            chip.position.set(c.x, c.y, c.z);
            chip.rotation.set(0, c.ry, c.rz);
            animGroup.add(chip);
        }
        chipGeo.dispose();
    }

    if (hasSproutAndMushrooms) {
        const sproutAng = -2.35;
        const sca = Math.cos(sproutAng), ssa = Math.sin(sproutAng);
        const sproutStartY = trunkBaseY + L.hStump * 0.68;
        const sproutPts = [
            [sca * L.rWaist * 0.84, sproutStartY, ssa * L.rWaist * 0.84],
            [sca * (L.rTop + 0.14 * S), sproutStartY + 0.14 * S, ssa * (L.rTop + 0.14 * S)],
            [sca * (L.rTop + 0.22 * S), sproutStartY + 0.34 * S, ssa * (L.rTop + 0.22 * S)],
            [sca * (L.rTop + 0.18 * S), sproutStartY + 0.52 * S, ssa * (L.rTop + 0.18 * S)]
        ];
        const sproutStemGeo = makeTaperedTube(sproutPts, [0.042 * S, 0.032 * S, 0.022 * S, 0.015 * S], 10, 8, {
            profile: 'round', capEnds: true
        });
        const sproutStem = markNamedPart(makeMesh('stump_sapling_shoot', sproutStemGeo, matBark));
        animGroup.add(sproutStem);

        const tipPos = sproutPts[3];
        const leafPuffs = [
            { dx: 0, dy: 0.04 * S, dz: 0, r: 0.13 * S, sx: 1.15, sy: 0.82, sz: 1.10 },
            { dx: sca * 0.09 * S, dy: -0.03 * S, dz: ssa * 0.09 * S, r: 0.105 * S, sx: 1.10, sy: 0.78, sz: 1.05 },
            { dx: -ssa * 0.08 * S, dy: -0.02 * S, dz: sca * 0.08 * S, r: 0.095 * S, sx: 1.08, sy: 0.76, sz: 1.02 }
        ];
        for (let i = 0; i < leafPuffs.length; i++) {
            const lf = leafPuffs[i];
            const lfGeo = makeSmoothBlob(lf.r, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: lf.sx, scaleY: lf.sy, scaleZ: lf.sz, seed: 53 + i * 9 });
            const lfMesh = makeMesh(`stump_sapling_leaf_${i + 1}`, lfGeo, matFoliage);
            lfMesh.position.set(tipPos[0] + lf.dx, tipPos[1] + lf.dy, tipPos[2] + lf.dz);
            animGroup.add(lfMesh);
        }

        const mushSpecs = [
            { ang: 1.72, dist: L.rBase * 1.04, h: 0.17 * S, rCap: 0.105 * S, tilt: 0.12 },
            { ang: 1.96, dist: L.rBase * 1.16, h: 0.12 * S, rCap: 0.076 * S, tilt: -0.14 },
            { ang: 4.86, dist: L.rBase * 1.05, h: 0.15 * S, rCap: 0.092 * S, tilt: 0.10 }
        ];
        for (let i = 0; i < mushSpecs.length; i++) {
            const ms = mushSpecs[i];
            const mx = Math.cos(ms.ang) * ms.dist;
            const mz = Math.sin(ms.ang) * ms.dist;
            const mRootY = L.moundH * 0.76;

            const stemGeo = makeLatheProfile([
                [0, 0],
                [ms.rCap * 0.34, 0],
                [ms.rCap * 0.28, ms.h * 0.45],
                [ms.rCap * 0.24, ms.h * 0.92],
                [0, ms.h * 0.96]
            ], 12);
            const stemMesh = makeMesh(`mushroom_stem_${i + 1}`, stemGeo, matMushStem);
            stemMesh.position.set(mx, mRootY, mz);
            stemMesh.rotation.set(ms.tilt * Math.sin(ms.ang), ms.ang, -ms.tilt * Math.cos(ms.ang));
            animGroup.add(stemMesh);

            const capMGeo = makeLatheProfile([
                [0, ms.h * 0.84],
                [ms.rCap * 0.92, ms.h * 0.82],
                [ms.rCap, ms.h * 0.94],
                [ms.rCap * 0.82, ms.h * 1.24],
                [ms.rCap * 0.42, ms.h * 1.44],
                [0, ms.h * 1.50]
            ], 14);
            const capMesh = markNamedPart(makeMesh(`mushroom_cap_${i + 1}`, capMGeo, matMushCap));
            capMesh.position.copy(stemMesh.position);
            capMesh.rotation.copy(stemMesh.rotation);
            animGroup.add(capMesh);

            const gillGeo = makeLatheProfile([
                [0, ms.h * 0.80],
                [ms.rCap * 0.78, ms.h * 0.80],
                [ms.rCap * 0.82, ms.h * 0.86],
                [0, ms.h * 0.86]
            ], 12);
            const gillMesh = makeMesh(`mushroom_gill_glow_${i + 1}`, gillGeo, matGlow, false);
            gillMesh.position.copy(stemMesh.position);
            gillMesh.rotation.copy(stemMesh.rotation);
            animGroup.add(gillMesh);
        }
    }

    addSocket('top_stack', animGroup, [0, capBaseY + L.capH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.moundH * 0.65, L.rMound + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider([earthMound, trunkCore, heartwoodCap], { name: 'col_stump_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}