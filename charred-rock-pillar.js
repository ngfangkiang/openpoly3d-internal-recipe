// Asset: charred_rock_pillar | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama | Pivot: bottom-center
// Sculpted porous basalt spire, clustered hex columns, glowing magma fissures, and obsidian shards.

export const meta = {
    id: 'charred_rock_pillar',
    name: 'Charred Rock Pillar',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cover_obstacle', 'volcanic_landmark', 'night_embers'],
    sceneTags: ['rock', 'pillar', 'volcanic', 'charred', 'basalt', 'obsidian', 'lava', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'ashen_sulfur', 'magma_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.2, max: 4.2, step: 0.2 },
        columnClusters: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasObsidianSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Ember Pillar',
            values: { colorway: 'obsidian_ember', accentColor: '', pillarHeight: 3.2, columnClusters: 5, hasObsidianSpikes: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Scorched Stump',
            values: { colorway: 'ashen_sulfur', accentColor: '', pillarHeight: 2.2, columnClusters: 3, hasObsidianSpikes: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Towering Basalt Spire',
            values: { colorway: 'obsidian_ember', accentColor: '', pillarHeight: 4.2, columnClusters: 7, hasObsidianSpikes: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Molten Night Monolith',
            values: { colorway: 'magma_violet', accentColor: '#FF5A1F', pillarHeight: 3.4, columnClusters: 5, hasObsidianSpikes: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Weathered Column',
            values: { colorway: 'ashen_sulfur', accentColor: '#FF9E2C', pillarHeight: 3.6, columnClusters: 7, hasObsidianSpikes: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['molten_lava_pool', 'obsidian_crystal_cluster', 'volcanic_ash_arch', 'magma_vent_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeImplicitBlob,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'ashen_sulfur', 'magma_violet'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.2, 4.2, 3.2);
    const rawClusters = clampInt(options.columnClusters, 3, 7, 5);
    const columnClusters = rawClusters % 2 === 0 ? Math.min(7, rawClusters + 1) : rawClusters;
    const hasObsidianSpikes = options.hasObsidianSpikes !== undefined ? Boolean(options.hasObsidianSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, columnClusters, hasObsidianSpikes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_ember: {
            basalt: '#2E3138',
            ash: '#4F545E',
            obsidian: '#1B1D26',
            sulfur: '#C79E46',
            ember: '#FF5A1F'
        },
        ashen_sulfur: {
            basalt: '#3A3A3D',
            ash: '#63666D',
            obsidian: '#24272E',
            sulfur: '#D8B44E',
            ember: '#FF9E2C'
        },
        magma_violet: {
            basalt: '#2C2836',
            ash: '#4C4659',
            obsidian: '#1A1626',
            sulfur: '#A8825A',
            ember: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        pillarH: pillarHeight * S,
        rPlinth: 1.18 * S,
        plinthH: 0.34 * S,
        rBase: 0.62 * S,
        rMid: 0.46 * S,
        rTop: 0.36 * S,
        ventDepth: 0.14 * S,
        crownTopY: pillarHeight * S + 0.08 * S,
        columnCount: columnClusters,
        hasSpikes: hasObsidianSpikes ? 1 : 0
    });

    const matBasalt = makeMat('mat_charred_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm',
        aoBottom: 0.56
    });
    const matAsh = makeMat('mat_volcanic_ash', 'stone_mineral', {
        color: pal.ash,
        roughness: 0.91,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle',
        aoMode: 'warm',
        aoBottom: 0.52
    });
    const matObsidian = makeMat('mat_obsidian_shard', 'secondary_trim', {
        color: pal.obsidian,
        roughness: 0.16,
        metalness: 0.22,
        hdrMetalness: 0.48,
        clearcoat: 0.38,
        clearcoatRoughness: 0.14,
        surfaceFinish: 'glossy',
        aoMode: 'cool'
    });
    const matSulfur = makeMat('mat_sulfur_crust', 'secondary_trim', {
        color: pal.sulfur,
        roughness: 0.78,
        metalness: 0.04,
        microKind: 'stone',
        aoMode: 'warm'
    });
    const matEmber = makeMat('mat_magma_ember', 'emissive_core', {
        color: emberHex,
        roughness: 0.18,
        metalness: 0.05,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.48,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matEmber, { pulseHz: 0.55, pulseAmpRange: [0.86, 1.16] });

    const matCrackDecal = makeCanvasDecal('mat_charred_strata_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const grad = ctx2d.createRadialGradient(cx, cy, w * 0.05, cx, cy, w * 0.46);
        grad.addColorStop(0, 'rgba(30, 26, 28, 0.88)');
        grad.addColorStop(0.65, 'rgba(46, 49, 56, 0.52)');
        grad.addColorStop(1, 'rgba(46, 49, 56, 0.0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#181A1F';
        ctx2d.lineWidth = w * 0.036;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.24, cy - h * 0.26);
        ctx2d.lineTo(cx - w * 0.04, cy - h * 0.05);
        ctx2d.lineTo(cx + w * 0.20, cy + h * 0.24);
        ctx2d.moveTo(cx - w * 0.04, cy - h * 0.05);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.14);
        ctx2d.moveTo(cx + w * 0.06, cy + h * 0.08);
        ctx2d.lineTo(cx - w * 0.22, cy + h * 0.18);
        ctx2d.stroke();

        ctx2d.strokeStyle = emberHex;
        ctx2d.lineWidth = w * 0.015;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.20, cy - h * 0.22);
        ctx2d.lineTo(cx - w * 0.04, cy - h * 0.05);
        ctx2d.lineTo(cx + w * 0.16, cy + h * 0.20);
        ctx2d.moveTo(cx - w * 0.04, cy - h * 0.05);
        ctx2d.lineTo(cx + w * 0.18, cy - h * 0.11);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.sulfur;
        for (const [dx, dy, rDot] of [[-0.22, 0.02, 0.024], [0.16, 0.02, 0.018], [0.02, -0.22, 0.020], [-0.10, 0.22, 0.016]]) {
            ctx2d.beginPath();
            ctx2d.arc(cx + dx * w, cy + dy * h, rDot * w, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.72,
        metalness: 0.04,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_charred_basalt) matByName.mat_charred_basalt.color.set(p.basalt);
        if (matByName.mat_volcanic_ash) matByName.mat_volcanic_ash.color.set(p.ash);
        if (matByName.mat_obsidian_shard) matByName.mat_obsidian_shard.color.set(p.obsidian);
        if (matByName.mat_sulfur_crust) matByName.mat_sulfur_crust.color.set(p.sulfur);
        if (matByName.mat_magma_ember) {
            matByName.mat_magma_ember.color.set(g);
            setDayEmissive(matByName.mat_magma_ember, g, 0.48);
            setNightEmissive(matByName.mat_magma_ember, g, 1.55);
        }
        if (matByName.mat_charred_strata_decal) {
            setDayEmissive(matByName.mat_charred_strata_decal, g, 0.14);
            setNightEmissive(matByName.mat_charred_strata_decal, g, 0.65);
        }
    });

    const moundProfile = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.38],
        [L.rPlinth * 0.80, L.plinthH * 0.78],
        [L.rPlinth * 0.64, L.plinthH],
        [0, L.plinthH]
    ];
    const moundGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(moundProfile, 11, [1.06, 1.0, 0.94], 32)), 0.12);
    const baseMound = markNamedPart(makeMesh('pillar_ash_mound', moundGeo, matAsh));
    animGroup.add(baseMound);

    const skirtGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.015 * S],
        [L.rBase * 1.24, 0.015 * S],
        [L.rBase * 1.12, L.plinthH * 1.18],
        [L.rBase * 0.92, L.plinthH * 1.48],
        [0, L.plinthH * 1.48]
    ], 8, [1.04, 1.0, 0.96], 30)), 0.14);
    const baseSkirt = markNamedPart(makeMesh('pillar_basalt_skirt', skirtGeo, matBasalt));
    animGroup.add(baseSkirt);

    const shaftRawGeo = makeImplicitBlob([
        { op: 'add', a: [0, L.plinthH * 0.45, 0], b: [0.05 * S, L.pillarH * 0.46, -0.03 * S], r: [L.rBase * 0.98, L.rMid * 1.04] },
        { op: 'add', a: [0.05 * S, L.pillarH * 0.44, -0.03 * S], b: [-0.04 * S, L.pillarH * 0.88, 0.04 * S], r: [L.rMid * 1.02, L.rTop * 1.06] },
        { op: 'add', a: [-0.04 * S, L.pillarH * 0.82, 0.04 * S], b: [-0.02 * S, L.pillarH * 0.96, 0.01 * S], r: [L.rTop * 1.02, L.rTop * 0.82] },
        { op: 'add', a: [-0.22 * S, L.pillarH * 0.34, -0.14 * S], b: [-0.26 * S, L.pillarH * 0.66, -0.18 * S], r: [L.rMid * 0.56, L.rTop * 0.52] },
        { op: 'sub', pos: [L.rMid * 0.84, L.pillarH * 0.58, L.rMid * 0.52], r: 0.24 * S },
        { op: 'sub', pos: [-L.rMid * 0.72, L.pillarH * 0.74, -L.rMid * 0.58], r: 0.22 * S }
    ], {
        resolution: 22,
        blend: 0.15 * S,
        noiseAmp: 0.026 * S,
        noiseFreq: 2.4 / S,
        creaseAO: 0.34,
        seed: 107
    });
    const coreShaft = markNamedPart(makeMesh('pillar_core_shaft', bakeConvexEdgeHighlight(makeFaceted(shaftRawGeo), 0.16), matBasalt));
    animGroup.add(coreShaft);

    const colAnglesAll = [
        { deg: -44, hFrac: 0.78, rScale: 0.42, tiltX: 0.04, tiltZ: 0.06, radial: 0.82 },
        { deg: 62, hFrac: 0.66, rScale: 0.38, tiltX: -0.03, tiltZ: -0.05, radial: 0.84 },
        { deg: 148, hFrac: 0.86, rScale: 0.44, tiltX: -0.05, tiltZ: 0.04, radial: 0.78 },
        { deg: -128, hFrac: 0.54, rScale: 0.36, tiltX: 0.03, tiltZ: 0.05, radial: 0.88 },
        { deg: 112, hFrac: 0.44, rScale: 0.34, tiltX: -0.04, tiltZ: -0.03, radial: 0.90 },
        { deg: -84, hFrac: 0.62, rScale: 0.35, tiltX: 0.02, tiltZ: 0.04, radial: 0.86 },
        { deg: 26, hFrac: 0.38, rScale: 0.32, tiltX: 0.04, tiltZ: -0.04, radial: 0.92 }
    ];
    for (let i = 0; i < L.columnCount; i++) {
        const cfg = colAnglesAll[i];
        const ang = (cfg.deg * Math.PI) / 180;
        const colH = L.pillarH * cfg.hFrac;
        const rCol = L.rBase * cfg.rScale;
        const colGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0.03 * S],
            [rCol * 1.12, 0.03 * S],
            [rCol * 1.04, colH * 0.42],
            [rCol * 0.92, colH * 0.88],
            [rCol * 0.68, colH],
            [0, colH]
        ], 6, [1.0, 1.0, 0.94], 25)), 0.18);
        const colMesh = markNamedPart(makeMesh(`basalt_column_${i + 1}`, colGeo, i % 3 === 0 ? matAsh : matBasalt));
        const dist = L.rBase * cfg.radial;
        colMesh.position.set(Math.sin(ang) * dist, 0, Math.cos(ang) * dist);
        colMesh.rotation.set(cfg.tiltX + (rand() - 0.5) * 0.03, ang + 0.35, cfg.tiltZ + (rand() - 0.5) * 0.03);
        animGroup.add(colMesh);
    }

    const ventRimY = L.pillarH * 0.90;
    const ventRimGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.04 * S],
        [L.rTop * 1.16, -0.04 * S],
        [L.rTop * 1.24, 0.10 * S],
        [L.rTop * 1.02, 0.22 * S],
        [L.rTop * 0.66, 0.16 * S],
        [0, 0.08 * S]
    ], 9, [1.05, 1.0, 0.95], 28)), 0.16);
    const ventRim = markNamedPart(makeMesh('pillar_caldera_rim', ventRimGeo, matBasalt));
    ventRim.position.set(-0.02 * S, ventRimY, 0.01 * S);
    animGroup.add(ventRim);

    const sulfurCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rTop * 1.04, 0],
        [L.rTop * 1.08, 0.06 * S],
        [L.rTop * 0.88, 0.10 * S],
        [0, 0.10 * S]
    ], 9, [1.04, 1.0, 0.96], 28)), 0.10);
    const sulfurCollar = makeMesh('pillar_sulfur_collar', sulfurCollarGeo, matSulfur);
    sulfurCollar.position.set(-0.02 * S, ventRimY - 0.09 * S, 0.01 * S);
    animGroup.add(sulfurCollar);

    const lavaEyeGeo = makeLatheProfile([
        [0, 0],
        [L.rTop * 0.62, 0],
        [L.rTop * 0.56, 0.06 * S],
        [0, 0.08 * S]
    ], 10);
    const lavaEye = markNamedPart(makeMesh('pillar_vent_magma_pool', lavaEyeGeo, matEmber, false));
    lavaEye.position.set(-0.02 * S, ventRimY + 0.12 * S, 0.01 * S);
    animGroup.add(lavaEye);

    const fissureDefs = [
        {
            name: 'magma_fissure_front',
            pts: [
                [-0.14 * S, L.plinthH * 1.05, L.rBase * 0.84],
                [-0.08 * S, L.pillarH * 0.36, L.rMid * 0.96],
                [0.06 * S, L.pillarH * 0.62, L.rMid * 0.86],
                [-0.02 * S, L.pillarH * 0.88, L.rTop * 0.78]
            ],
            radii: [0.055 * S, 0.044 * S, 0.036 * S, 0.028 * S]
        },
        {
            name: 'magma_fissure_back',
            pts: [
                [0.18 * S, L.plinthH * 1.10, -L.rBase * 0.80],
                [0.10 * S, L.pillarH * 0.42, -L.rMid * 0.94],
                [-0.08 * S, L.pillarH * 0.70, -L.rMid * 0.84],
                [-0.04 * S, L.pillarH * 0.89, -L.rTop * 0.72]
            ],
            radii: [0.048 * S, 0.038 * S, 0.034 * S, 0.026 * S]
        },
        {
            name: 'magma_fissure_flank',
            pts: [
                [-L.rBase * 0.78, L.plinthH * 1.18, 0.16 * S],
                [-L.rMid * 0.92, L.pillarH * 0.38, 0.04 * S],
                [-L.rMid * 0.82, L.pillarH * 0.64, -0.14 * S]
            ],
            radii: [0.044 * S, 0.034 * S, 0.024 * S]
        }
    ];
    for (const f of fissureDefs) {
        const fGeo = makeTaperedTube(f.pts, f.radii, 12, 6, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(f.name, fGeo, matEmber, false));
    }

    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.46 * S, 0.16 * S, 0.03 * S, 2, 2.25, 0.92), 0.14);
    const ashSlab = markNamedPart(makeMesh('pillar_front_strata_slab', slabGeo, matAsh));
    ashSlab.position.set(0.14 * S, L.plinthH + 0.56 * S, L.rBase * 0.88);
    ashSlab.rotation.set(-0.08, 0.16, 0.03);
    animGroup.add(ashSlab);

    mountSurfaceDecal('pillar_front_fissure_decal', ashSlab, matCrackDecal, [0.34 * S, 0.34 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.006 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const backOverhangGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.28 * S, {
        wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 31
    })), 0.14);
    const backOverhang = makeMesh('pillar_back_slag_ledge', backOverhangGeo, matAsh);
    backOverhang.position.set(-0.14 * S, L.pillarH * 0.52, -L.rMid * 0.88);
    backOverhang.rotation.set(0.12, 0.3, -0.08);
    animGroup.add(backOverhang);

    const boulderConfigs = [
        { pos: [0.68 * S, 0.16 * S, 0.56 * S], r: 0.22 * S, sx: 1.2, sy: 0.72, sz: 1.0, seed: 11 },
        { pos: [-0.74 * S, 0.15 * S, 0.44 * S], r: 0.20 * S, sx: 1.1, sy: 0.78, sz: 1.15, seed: 17 },
        { pos: [0.62 * S, 0.15 * S, -0.60 * S], r: 0.21 * S, sx: 1.15, sy: 0.74, sz: 0.95, seed: 23 },
        { pos: [-0.58 * S, 0.14 * S, -0.66 * S], r: 0.19 * S, sx: 1.05, sy: 0.76, sz: 1.12, seed: 29 }
    ];
    for (let bi = 0; bi < boulderConfigs.length; bi++) {
        const bc = boulderConfigs[bi];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bc.r, {
            wSeg: 7, hSeg: 6, amp: 0.14, scaleX: bc.sx, scaleY: bc.sy, scaleZ: bc.sz, seed: bc.seed
        })), 0.14);
        const boulder = makeMesh(`talus_boulder_${bi + 1}`, bGeo, bi % 2 === 0 ? matBasalt : matAsh);
        boulder.position.set(bc.pos[0], bc.pos[1], bc.pos[2]);
        boulder.rotation.set((rand() - 0.5) * 0.14, bi * 1.15, (rand() - 0.5) * 0.14);
        animGroup.add(boulder);
    }

    if (hasObsidianSpikes) {
        const shardConfigs = [
            { pos: [0.24 * S, L.pillarH * 0.72, 0.16 * S], h: 0.76 * S, rShard: 0.13 * S, rot: [0.28, 0.35, -0.44] },
            { pos: [-0.26 * S, L.pillarH * 0.58, 0.18 * S], h: 0.64 * S, rShard: 0.11 * S, rot: [0.24, -0.42, 0.52] },
            { pos: [-0.18 * S, L.pillarH * 0.78, -0.22 * S], h: 0.82 * S, rShard: 0.14 * S, rot: [-0.34, 0.28, 0.38] },
            { pos: [0.46 * S, L.plinthH * 0.85, 0.36 * S], h: 0.56 * S, rShard: 0.11 * S, rot: [0.32, 0.62, -0.36] },
            { pos: [-0.48 * S, L.plinthH * 0.90, -0.38 * S], h: 0.60 * S, rShard: 0.12 * S, rot: [-0.36, -0.48, 0.42] }
        ];
        for (let si = 0; si < shardConfigs.length; si++) {
            const sc = shardConfigs[si];
            const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.10 * S],
                [sc.rShard * 0.92, -0.10 * S],
                [sc.rShard, sc.h * 0.28],
                [sc.rShard * 0.58, sc.h * 0.74],
                [0, sc.h]
            ], 5, [1.0, 1.0, 0.82], 20)), 0.22);
            const shard = markNamedPart(makeMesh(`obsidian_shard_${si + 1}`, sGeo, matObsidian));
            shard.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
            shard.rotation.set(sc.rot[0], sc.rot[1], sc.rot[2]);
            animGroup.add(shard);
        }
    }

    addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-0.02 * S, L.crownTopY, 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseMound, { name: 'col_pillar_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(coreShaft, { name: 'col_pillar_shaft', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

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