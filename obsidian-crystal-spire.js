// Asset: obsidian_crystal_spire | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Faceted volcanic obsidian crystal spire on stepped basalt plinth with magma veins & containment collar
// Rig: static_diorama + optional core_pivot | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'obsidian_crystal_spire',
    name: 'Obsidian Crystal Spire',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_formation', 'emissive_veins', 'equippable_sockets'],
    sceneTags: ['obsidian', 'crystal', 'spire', 'volcanic', 'lava', 'monolith', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magma_obsidian', options: ['magma_obsidian', 'void_amethyst', 'aether_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.0, step: 0.4 },
        clusterDensity: { type: 'select', group: 'structure', default: 'dense', options: ['minimal', 'dense'] },
        hasRuneRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Magma Obsidian Spire',
            values: { colorway: 'magma_obsidian', accentColor: '', spireHeight: 4.8, clusterDensity: 'dense', hasRuneRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Basalt Shard',
            values: { colorway: 'magma_obsidian', accentColor: '', spireHeight: 3.6, clusterDensity: 'minimal', hasRuneRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Void Monolith',
            values: { colorway: 'void_amethyst', accentColor: '', spireHeight: 6.0, clusterDensity: 'dense', hasRuneRing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aether Night Beacon',
            values: { colorway: 'aether_cyan', accentColor: '#00E5FF', spireHeight: 4.8, clusterDensity: 'dense', hasRuneRing: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Bound Obelisk',
            values: { colorway: 'void_amethyst', accentColor: '#FF3B6B', spireHeight: 5.2, clusterDensity: 'minimal', hasRuneRing: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['volcanic_basalt_arch', 'magma_fissure_boulder', 'obsidian_rune_obelisk', 'molten_slag_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, wrapRibbonOnSurface, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_obsidian', 'void_amethyst', 'aether_cyan'], 'magma_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 3.6, 6.0, 4.8);
    const clusterDensity = pick(options.clusterDensity, ['minimal', 'dense'], 'dense');
    const hasRuneRing = options.hasRuneRing !== undefined ? Boolean(options.hasRuneRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterDensity, hasRuneRing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        magma_obsidian: { obsidian: '#1E222E', obsidianAlt: '#2D3242', basalt: '#3B404A', basaltTrim: '#525966', iron: '#3A414A', brass: '#D4A24C', glow: '#FF6A1A' },
        void_amethyst: { obsidian: '#211B33', obsidianAlt: '#352A52', basalt: '#393645', basaltTrim: '#524D63', iron: '#383648', brass: '#CFA05A', glow: '#D938FF' },
        aether_cyan: { obsidian: '#192634', obsidianAlt: '#283C50', basalt: '#38424D', basaltTrim: '#4E5C6B', iron: '#374452', brass: '#C7B06B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.magma_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireH: spireHeight * S,
        rPlinth: 1.72 * S,
        plinthH: 0.36 * S,
        rCollar: 1.24 * S,
        collarH: 0.24 * S,
        spireBaseY: 0.42 * S,
        rSpireBot: 0.62 * S,
        rSpireMid: 0.44 * S,
        rSpireShoulder: 0.26 * S,
        ringBandY: (0.42 + spireHeight * 0.27) * S,
        corePivotY: (0.42 + spireHeight * 0.68) * S,
        isDense: clusterDensity === 'dense',
        hasRuneRing
    });

    const matObsidian = makeMat('mat_spire_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.34, hdrMetalness: 0.56,
        clearcoat: 0.85, clearcoatRoughness: 0.12, surfaceFinish: 'glossy', weathering: 'none'
    });
    const matObsidianAlt = makeMat('mat_spire_obsidian_alt', 'primary_surface', {
        color: pal.obsidianAlt, roughness: 0.18, metalness: 0.28, hdrMetalness: 0.50,
        clearcoat: 0.72, clearcoatRoughness: 0.16, surfaceFinish: 'glossy', weathering: 'none'
    });
    const matBasalt = makeMat('mat_spire_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBasaltTrim = makeMat('mat_spire_basalt_trim', 'secondary_trim', {
        color: pal.basaltTrim, roughness: 0.84, metalness: 0.04, microKind: 'stone'
    });
    const matIron = makeMat('mat_spire_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_spire_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMagma = makeMat('mat_spire_magma', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.55, pulseAmpRange: [0.84, 1.18] });

    const matRuneDecal = makeCanvasDecal('mat_spire_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.basalt, primaryColor: pal.brass, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(4, w * 0.018);
        ctx2d.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_obsidian) matByName.mat_spire_obsidian.color.set(p.obsidian);
        if (matByName.mat_spire_obsidian_alt) matByName.mat_spire_obsidian_alt.color.set(p.obsidianAlt);
        if (matByName.mat_spire_basalt) matByName.mat_spire_basalt.color.set(p.basalt);
        if (matByName.mat_spire_basalt_trim) matByName.mat_spire_basalt_trim.color.set(p.basaltTrim);
        if (matByName.mat_spire_iron) matByName.mat_spire_iron.color.set(p.iron);
        if (matByName.mat_spire_brass) matByName.mat_spire_brass.color.set(p.brass);
        if (matByName.mat_spire_magma) {
            matByName.mat_spire_magma.color.set(g);
            setDayEmissive(matByName.mat_spire_magma, g, 0.38);
            setNightEmissive(matByName.mat_spire_magma, g, 1.55);
        }
        if (matByName.mat_spire_rune_decal) {
            setDayEmissive(matByName.mat_spire_rune_decal, g, 0.14);
            setNightEmissive(matByName.mat_spire_rune_decal, g, 0.95);
        }
    });

    function makePolygonPts(sides, rBase, jitter) {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
            const r = rBase * (1 + (rand() - 0.5) * jitter);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    }

    function makeCrystalGeo(height, rBot, rMid, rShoulder, sides, scaleXZ) {
        const profile = [
            [0, 0],
            [rBot * 0.92, 0],
            [rBot, height * 0.12],
            [rMid, height * 0.58],
            [rShoulder, height * 0.80],
            [0, height]
        ];
        const raw = makeLatheProfile(profile, sides, scaleXZ || [1, 1, 1], 18);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.15, 0.38);
    }

    function evalMainSpireRadius(y) {
        const t = Math.max(0, Math.min(1, (y - L.spireBaseY) / L.spireH));
        if (t <= 0.12) return L.rSpireBot * (0.92 + 0.08 * (t / 0.12));
        if (t <= 0.58) {
            const u = (t - 0.12) / 0.46;
            return L.rSpireBot + (L.rSpireMid - L.rSpireBot) * u;
        }
        if (t <= 0.80) {
            const u = (t - 0.58) / 0.22;
            return L.rSpireMid + (L.rSpireShoulder - L.rSpireMid) * u;
        }
        const u = (t - 0.80) / 0.20;
        return L.rSpireShoulder * (1 - u);
    }

    // ---- 1. Stepped Basalt Plinth & Volcanic Mound ----
    const plinthPts = makePolygonPts(8, L.rPlinth, 0.09);
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.05 * S, {
        axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2
    }), 0.09);
    const plinthMesh = markNamedPart(makeMesh('basalt_plinth_base', plinthGeo, matBasalt));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const collarPts = makePolygonPts(8, L.rCollar, 0.08);
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, L.collarH, 0.04 * S, {
        axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2
    }), 0.09);
    const collarMesh = markNamedPart(makeMesh('basalt_plinth_collar', collarGeo, matBasaltTrim));
    collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.02 * S, 0);
    animGroup.add(collarMesh);

    const fissureGeo = makeLatheProfile([
        [0, 0],
        [L.rSpireBot * 1.44, 0],
        [L.rSpireBot * 1.38, 0.06 * S],
        [0, 0.06 * S]
    ], 12);
    const fissurePool = markNamedPart(makeMesh('magma_fissure_pool', fissureGeo, matMagma, false));
    fissurePool.position.set(0, L.plinthH + L.collarH - 0.045 * S, 0);
    animGroup.add(fissurePool);

    const boulderConfigs = [
        { name: 'basalt_boulder_fl', a: 0.62, dist: 1.18, r: 0.34, sx: 1.25, sy: 0.78, sz: 1.05 },
        { name: 'basalt_boulder_fr', a: 2.48, dist: 1.16, r: 0.32, sx: 1.18, sy: 0.84, sz: 1.10 },
        { name: 'basalt_boulder_bl', a: -0.95, dist: 1.15, r: 0.38, sx: 1.28, sy: 0.92, sz: 1.15 },
        { name: 'basalt_boulder_br', a: -2.25, dist: 1.12, r: 0.35, sx: 1.15, sy: 0.86, sz: 1.22 },
        { name: 'basalt_boulder_rear', a: -1.58, dist: 1.06, r: 0.42, sx: 1.32, sy: 1.04, sz: 0.96 }
    ];
    for (const bc of boulderConfigs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bc.r * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: bc.sx, scaleY: bc.sy, scaleZ: bc.sz, seed: Math.floor(rand() * 9999)
        })), 0.08);
        const bMesh = makeMesh(bc.name, bGeo, matBasalt);
        const bx = Math.cos(bc.a) * bc.dist * S;
        const bz = Math.sin(bc.a) * bc.dist * S;
        bMesh.position.set(bx, L.plinthH + bc.r * bc.sy * 0.42 * S, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.12, bc.a, (rand() - 0.5) * 0.12);
        animGroup.add(bMesh);
    }

    // ---- 2. Hero Central Obsidian Spire + Asymmetric Twin & Shoulder Spires ----
    const mainSpireGeo = makeCrystalGeo(L.spireH, L.rSpireBot, L.rSpireMid, L.rSpireShoulder, 7, [1.0, 1.0, 0.92]);
    const mainSpire = markNamedPart(makeMesh('obsidian_hero_spire', mainSpireGeo, matObsidian));
    mainSpire.position.set(0, L.spireBaseY, 0);
    mainSpire.rotation.set(0.025, 0.22, -0.035);
    animGroup.add(mainSpire);

    const twinSpireH = L.spireH * 0.68;
    const twinSpireGeo = makeCrystalGeo(twinSpireH, L.rSpireBot * 0.58, L.rSpireMid * 0.54, L.rSpireShoulder * 0.52, 6, [1.0, 1.0, 0.94]);
    const twinSpire = markNamedPart(makeMesh('obsidian_twin_spire', twinSpireGeo, matObsidianAlt));
    twinSpire.position.set(0.46 * S, L.spireBaseY - 0.04 * S, -0.26 * S);
    twinSpire.rotation.set(-0.14, 0.68, -0.28);
    animGroup.add(twinSpire);

    const shoulderSpireH = L.spireH * 0.46;
    const shoulderSpireGeo = makeCrystalGeo(shoulderSpireH, L.rSpireBot * 0.48, L.rSpireMid * 0.44, L.rSpireShoulder * 0.42, 6, [1.0, 1.0, 0.95]);
    const shoulderSpire = markNamedPart(makeMesh('obsidian_shoulder_spire', shoulderSpireGeo, matObsidianAlt));
    shoulderSpire.position.set(-0.48 * S, L.spireBaseY - 0.05 * S, 0.22 * S);
    shoulderSpire.rotation.set(0.18, -0.52, 0.30);
    animGroup.add(shoulderSpire);

    const rearSpireH = L.spireH * 0.52;
    const rearSpireGeo = makeCrystalGeo(rearSpireH, L.rSpireBot * 0.46, L.rSpireMid * 0.40, L.rSpireShoulder * 0.36, 6, [1.0, 1.0, 0.92]);
    const rearSpire = markNamedPart(makeMesh('obsidian_rear_spire', rearSpireGeo, matObsidian));
    rearSpire.position.set(-0.24 * S, L.spireBaseY - 0.04 * S, -0.46 * S);
    rearSpire.rotation.set(-0.26, 2.4, 0.12);
    animGroup.add(rearSpire);

    const veinConfigs = [
        { name: 'magma_vein_front', pos: [0.18 * S, L.spireBaseY + L.spireH * 0.14, 0.42 * S], rot: [0.10, 0.42, -0.08], h: L.spireH * 0.32, r: 0.075 * S },
        { name: 'magma_vein_side', pos: [-0.42 * S, L.spireBaseY + L.spireH * 0.22, -0.10 * S], rot: [-0.08, -1.2, 0.14], h: L.spireH * 0.26, r: 0.065 * S },
        { name: 'magma_vein_rear', pos: [0.24 * S, L.spireBaseY + L.spireH * 0.34, -0.34 * S], rot: [-0.14, 2.2, -0.12], h: L.spireH * 0.22, r: 0.058 * S }
    ];
    for (const vc of veinConfigs) {
        const vGeo = makeCrystalGeo(vc.h, vc.r, vc.r * 0.72, vc.r * 0.36, 5);
        const vMesh = makeMesh(vc.name, vGeo, matMagma, false);
        vMesh.position.set(vc.pos[0], vc.pos[1], vc.pos[2]);
        vMesh.rotation.set(vc.rot[0], vc.rot[1], vc.rot[2]);
        animGroup.add(vMesh);
    }

    // ---- 3. Secondary Dense Crystal Cluster & Volcanic Vents ----
    if (L.isDense) {
        const shardSpecs = [
            { name: 'obsidian_shard_1', a: 0.24, dist: 0.86, h: 1.52, r: 0.22, tilt: 0.34 },
            { name: 'obsidian_shard_2', a: 1.18, dist: 0.88, h: 1.24, r: 0.19, tilt: 0.40 },
            { name: 'obsidian_shard_3', a: 2.08, dist: 0.84, h: 1.38, r: 0.20, tilt: 0.36 },
            { name: 'obsidian_shard_4', a: 2.94, dist: 0.86, h: 1.12, r: 0.18, tilt: 0.44 },
            { name: 'obsidian_shard_5', a: -0.62, dist: 0.90, h: 1.62, r: 0.23, tilt: 0.32 },
            { name: 'obsidian_shard_6', a: -2.58, dist: 0.88, h: 1.28, r: 0.19, tilt: 0.38 }
        ];
        for (let i = 0; i < shardSpecs.length; i++) {
            const sp = shardSpecs[i];
            const shGeo = makeCrystalGeo(sp.h * S, sp.r * S, sp.r * 0.74 * S, sp.r * 0.42 * S, 6);
            const shMat = i % 2 === 0 ? matObsidian : matObsidianAlt;
            const shMesh = makeMesh(sp.name, shGeo, shMat);
            const sx = Math.cos(sp.a) * sp.dist * S;
            const sz = Math.sin(sp.a) * sp.dist * S;
            shMesh.position.set(sx, L.plinthH + 0.08 * S, sz);
            shMesh.rotation.set(Math.sin(sp.a) * sp.tilt, -sp.a, -Math.cos(sp.a) * sp.tilt);
            animGroup.add(shMesh);
        }

        const ventPositions = [
            { name: 'magma_vent_l', x: 0.96 * S, z: 0.68 * S, h: 0.42 * S },
            { name: 'magma_vent_r', x: -0.94 * S, z: -0.64 * S, h: 0.38 * S }
        ];
        for (const vp of ventPositions) {
            const vBodyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [0.24 * S, 0], [0.19 * S, vp.h * 0.65], [0.14 * S, vp.h], [0, vp.h]
            ], 7)), 0.08);
            const vBody = makeMesh(vp.name, vBodyGeo, matBasaltTrim);
            vBody.position.set(vp.x, L.plinthH - 0.02 * S, vp.z);
            const vCoreGeo = makeLatheProfile([
                [0, 0], [0.10 * S, 0], [0.09 * S, 0.05 * S], [0, 0.05 * S]
            ], 8);
            const vCore = makeMesh(`${vp.name}_glow`, vCoreGeo, matMagma, false);
            vCore.position.set(vp.x, L.plinthH + vp.h - 0.02 * S, vp.z);
            animGroup.add(vBody, vCore);
        }
    }

    // ---- 4. Forged Containment Collar, Helical Ribbon, Rune Tablet & Orbiting Shards ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.corePivotY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 0.65 }
    });

    if (L.hasRuneRing) {
        const rBandOuter = evalMainSpireRadius(L.ringBandY) + 0.14 * S;
        const bandH = 0.24 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rBandOuter * 0.96, 0],
            [rBandOuter, bandH * 0.24],
            [rBandOuter, bandH * 0.76],
            [rBandOuter * 0.96, bandH],
            [0, bandH]
        ], 8)), 0.12);
        const bandMesh = markNamedPart(makeMesh('forged_containment_collar', bandGeo, matIron));
        bandMesh.position.set(0, L.ringBandY - bandH * 0.5, 0);
        animGroup.add(bandMesh);

        const rivetGeo = makeRoundedBox(0.085 * S, 0.085 * S, 0.06 * S, 0.018 * S, 1, 2.4);
        for (let ri = 0; ri < 8; ri++) {
            const a = (ri / 8) * Math.PI * 2;
            const rv = makeMesh(`collar_brass_rivet_${ri + 1}`, rivetGeo, matBrass);
            rv.position.set(Math.sin(a) * (rBandOuter + 0.015 * S), L.ringBandY, Math.cos(a) * (rBandOuter + 0.015 * S));
            rv.rotation.y = a;
            animGroup.add(rv);
        }
        rivetGeo.dispose();

        const buttressAngles = [0.55, 2.55, -1.55];
        for (let bi = 0; bi < buttressAngles.length; bi++) {
            const a = buttressAngles[bi];
            const pTop = [Math.cos(a) * (rBandOuter - 0.04 * S), L.ringBandY, Math.sin(a) * (rBandOuter - 0.04 * S)];
            const pBot = [Math.cos(a) * (L.rCollar * 0.92), L.plinthH + L.collarH * 0.65, Math.sin(a) * (L.rCollar * 0.92)];
            makeStrutBetween(`collar_buttress_strut_${bi + 1}`, pBot, pTop, [0.062 * S, 0.048 * S], matIron, {
                parent: animGroup, embed: 0.04 * S, radialSeg: 6
            });
            const anchorFoot = makeMesh(`buttress_anchor_${bi + 1}`, makeRoundedBox(0.18 * S, 0.12 * S, 0.18 * S, 0.025 * S, 1, 2.4), matBrass);
            anchorFoot.position.set(pBot[0], pBot[1], pBot[2]);
            anchorFoot.rotation.y = -a;
            animGroup.add(anchorFoot);
        }

        const ribbonGeo = wrapRibbonOnSurface(evalMainSpireRadius, L.ringBandY + 0.10 * S, L.spireBaseY + L.spireH * 0.78, {
            turns: 1.35, samples: 40, thickness: 0.045 * S, width: 0.11 * S, embed: 0.012 * S, startDeg: 25, profile: 'strap'
        });
        const ribbonMesh = markNamedPart(makeMesh('helical_energy_ribbon', ribbonGeo, matBrass));
        animGroup.add(ribbonMesh);

        const tabletW = 0.64 * S, tabletH = 0.78 * S, tabletD = 0.22 * S;
        const runeTablet = markNamedPart(makeMesh('volcanic_rune_tablet', makeRecessedPanel(tabletW, tabletH, tabletD, 0.075 * S, 0.08 * S, 0.02 * S), matBasaltTrim));
        runeTablet.position.set(0, L.plinthH + tabletH * 0.48, L.rCollar * 0.88);
        runeTablet.rotation.x = -0.14;
        animGroup.add(runeTablet);

        mountSurfaceDecal('spire_rune_plaque', runeTablet, matRuneDecal, [tabletW * 0.74, tabletH * 0.76], {
            face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
        });

        const orbShardGeo = makeCrystalGeo(0.54 * S, 0.095 * S, 0.115 * S, 0.075 * S, 6);
        const orbCoreGeo = makeCrystalGeo(0.26 * S, 0.048 * S, 0.056 * S, 0.032 * S, 5);
        for (let oi = 0; oi < 3; oi++) {
            const a = (oi / 3) * Math.PI * 2 + 0.35;
            const rOrb = (0.78 + (oi % 2) * 0.14) * S;
            const yOrb = (oi - 1) * 0.26 * S;
            const oShard = makeMesh(`orbit_crystal_shard_${oi + 1}`, orbShardGeo, matObsidianAlt);
            oShard.position.set(Math.cos(a) * rOrb, yOrb, Math.sin(a) * rOrb);
            oShard.rotation.set(0.18, -a, -0.22);
            oShard.userData.allowFloat = true;
            const oCore = makeMesh(`orbit_crystal_glow_${oi + 1}`, orbCoreGeo, matMagma, false);
            oCore.position.set(Math.cos(a) * (rOrb - 0.06 * S), yOrb + 0.10 * S, Math.sin(a) * (rOrb - 0.06 * S));
            oCore.rotation.set(0.18, -a, -0.22);
            oCore.userData.allowFloat = true;
            corePivot.add(oShard, oCore);
        }
        orbShardGeo.dispose();
        orbCoreGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.86], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.spireBaseY + L.spireH + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider([plinthMesh, collarMesh], { name: 'col_spire_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([mainSpire, twinSpire, shoulderSpire, rearSpire], { name: 'col_spire_monolith', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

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