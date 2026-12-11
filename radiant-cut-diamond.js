// Asset: radiant_cut_diamond | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Faceted brilliant-cut diamond relic on a beveled collector plinth with optional gilded 4-prong crown setting & orbiting starlight halo.

export const meta = {
    id: 'radiant_cut_diamond',
    name: 'Radiant Cut Diamond',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_gem'],
    sceneTags: ['diamond', 'gem', 'crystal', 'loot', 'pickup', 'treasure', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        facetSides: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasCrownSetting: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brilliant Diamond', values: { rarity: 'legendary', accentColor: '', facetSides: 8, hasCrownSetting: true, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Uncut Pocket Gem', values: { rarity: 'rare', accentColor: '', facetSides: 6, hasCrownSetting: false, hasOrbitRings: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Star Solitaire', values: { rarity: 'legendary', accentColor: '#00E5FF', facetSides: 12, hasCrownSetting: true, hasOrbitRings: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Astral Prism', values: { rarity: 'epic', accentColor: '#A371F7', facetSides: 8, hasCrownSetting: true, hasOrbitRings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crowned Crimson Solitaire', values: { rarity: 'epic', accentColor: '#FF3B6B', facetSides: 10, hasCrownSetting: true, hasOrbitRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'royal_signet_ring', 'arcane_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const facetSides = clampInt(options.facetSides, 6, 12, 8);
    const hasCrownSetting = options.hasCrownSetting !== undefined ? Boolean(options.hasCrownSetting) : true;
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, facetSides, hasCrownSetting, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gem: '#8FD3F4', core: '#00C8FF', metal: '#B8C4D0', velvet: '#2F4F88', stone: '#525964', bezel: '#2F81F7' },
        epic: { gem: '#D2B8FF', core: '#A371F7', metal: '#D4A24C', velvet: '#4E2A68', stone: '#4A4E5A', bezel: '#FF3B6B' },
        legendary: { gem: '#D8F6FF', core: '#00E5FF', metal: '#E6B84C', velvet: '#7D2234', stone: '#3E434D', bezel: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        facetSides,
        plinthW: 0.25 * S,
        plinthH: 0.044 * S,
        rimW: 0.215 * S,
        rimH: 0.018 * S,
        rCushion: 0.088 * S,
        cushionH: 0.026 * S,
        cushionTopY: 0.082 * S,
        rCulet: 0.014 * S,
        rGirdle: 0.142 * S,
        rTable: 0.084 * S,
        pavilionH: 0.175 * S,
        crownH: 0.088 * S,
        culetY: 0.070 * S,
        girdleY: 0.245 * S,
        crownY: 0.333 * S,
        coreY: 0.215 * S,
        rCore: 0.072 * S,
        rOrbit: 0.198 * S
    });

    const matPlinth = makeMat('mat_diamond_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_diamond_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_diamond_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matOrbitMetal = makeMat('mat_diamond_orbit', 'secondary_trim', {
        color: pal.metal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBezelGem = makeMat('mat_diamond_bezel_gem', 'primary_surface', {
        color: pal.bezel, roughness: 0.14, metalness: 0.18
    });
    const matDiamondOuter = makeMat('mat_diamond_outer', 'glass_clear', {
        color: gemHex, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matCoreGlow = makeMat('mat_diamond_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalHallmark = makeCanvasDecal('mat_diamond_hallmark_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B303A';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 10;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.60, h * 0.48);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.40, h * 0.48);
        ctx.closePath();
        ctx.fillStyle = '#00E5FF';
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('24K', w * 0.23, h * 0.52, w * 0.24);
        ctx.fillText('VVS', w * 0.77, h * 0.52, w * 0.24);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.35, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const cHex = rHex(applied.accentColor, p.core);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_diamond_plinth) matByName.mat_diamond_plinth.color.set(p.stone);
        if (matByName.mat_diamond_velvet) matByName.mat_diamond_velvet.color.set(p.velvet);
        if (matByName.mat_diamond_gold) matByName.mat_diamond_gold.color.set(p.metal);
        if (matByName.mat_diamond_orbit) matByName.mat_diamond_orbit.color.set(p.metal);
        if (matByName.mat_diamond_bezel_gem) matByName.mat_diamond_bezel_gem.color.set(p.bezel);
        if (matByName.mat_diamond_outer) matByName.mat_diamond_outer.color.set(gHex);
        if (matByName.mat_diamond_core) {
            matByName.mat_diamond_core.color.set(cHex);
            setDayEmissive(matByName.mat_diamond_core, cHex, 0.35);
            setNightEmissive(matByName.mat_diamond_core, cHex, 1.35);
        }
    });

    const evalDiamondR = (y) => {
        if (y <= L.girdleY) {
            const t = Math.max(0, Math.min(1, (y - L.culetY) / L.pavilionH));
            return L.rCulet + (L.rGirdle - L.rCulet) * Math.pow(t, 0.88);
        }
        const t = Math.max(0, Math.min(1, (y - L.girdleY) / L.crownH));
        return L.rGirdle + (L.rTable - L.rGirdle) * t;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.010 * S, 3, 2.35, 0.94));
    const plinthMesh = markNamedPart(makeMesh('diamond_base_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    mountSurfaceDecal('diamond_plinth_hallmark', plinthMesh, decalHallmark, [L.plinthW * 0.58, L.plinthH * 0.56], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimW, L.rimH, L.rimW, 0.006 * S, 3, 2.4, 0.96));
    const rimMesh = makeMesh('diamond_plinth_rim', rimGeo, matGold);
    rimMesh.position.set(0, L.plinthH + L.rimH * 0.5 - 0.004 * S, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, L.plinthH + L.rimH - 0.006 * S],
        [L.rCushion * 0.92, L.plinthH + L.rimH - 0.006 * S],
        [L.rCushion, L.plinthH + L.rimH + L.cushionH * 0.45],
        [L.rCushion * 0.82, L.cushionTopY],
        [0, L.cushionTopY]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('diamond_velvet_cushion', cushionGeo, matVelvet)));
    cushionGeo.dispose();

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cushionTopY - 0.010 * S],
        [L.rCushion * 0.54, L.cushionTopY - 0.010 * S],
        [L.rCushion * 0.62, L.cushionTopY + 0.012 * S],
        [L.rCushion * 0.52, L.cushionTopY + 0.024 * S],
        [L.rCulet * 1.4, L.cushionTopY + 0.014 * S],
        [0, L.cushionTopY + 0.008 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('diamond_culet_cup', cupGeo, matGold)));
    cupGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
    const rivetOff = L.plinthW * 0.37;
    for (let i = 0; i < 4; i++) {
        const sx = i % 2 === 0 ? -1 : 1;
        const sz = i < 2 ? -1 : 1;
        const rivet = makeMesh(`diamond_plinth_rivet_${i + 1}`, rivetGeo, matGold);
        rivet.position.set(sx * rivetOff, L.plinthH + 0.002 * S, sz * rivetOff);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const outerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.culetY],
        [L.rCulet, L.culetY + 0.004 * S],
        [L.rGirdle * 0.62, L.culetY + L.pavilionH * 0.54],
        [L.rGirdle, L.girdleY - 0.006 * S],
        [L.rGirdle, L.girdleY + 0.006 * S],
        [L.rGirdle * 0.80, L.girdleY + L.crownH * 0.52],
        [L.rTable, L.crownY],
        [0, L.crownY]
    ], L.facetSides)));
    animGroup.add(markNamedPart(makeMesh('diamond_outer_shell', outerGeo, matDiamondOuter, false)));
    outerGeo.dispose();

    const girdleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rGirdle * 0.96, L.girdleY - 0.007 * S],
        [L.rGirdle * 1.02, L.girdleY],
        [L.rGirdle * 0.96, L.girdleY + 0.007 * S]
    ], L.facetSides)));
    animGroup.add(makeMesh('diamond_girdle_chamfer', girdleGeo, matDiamondOuter, false));
    girdleGeo.dispose();

    const tableCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.crownY - 0.003 * S],
        [L.rTable * 0.96, L.crownY - 0.003 * S],
        [L.rTable * 0.72, L.crownY + 0.008 * S],
        [0, L.crownY + 0.008 * S]
    ], L.facetSides)));
    animGroup.add(makeMesh('diamond_table_facet_cap', tableCapGeo, matDiamondOuter, false));
    tableCapGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.095 * S],
        [L.rCore * 0.70, -0.020 * S],
        [L.rCore, 0.025 * S],
        [L.rCore * 0.56, 0.082 * S],
        [0, 0.088 * S]
    ], L.facetSides)));
    corePivot.add(markNamedPart(makeMesh('diamond_inner_core', coreGeo, matCoreGlow, false)));
    coreGeo.dispose();

    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.042 * S],
        [0.018 * S, 0],
        [0, 0.048 * S]
    ], 6)));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const prism = makeMesh(`diamond_inner_prism_${i + 1}`, prismGeo, matCoreGlow, false);
        prism.position.set(Math.cos(a) * L.rCore * 0.68, 0.016 * S, Math.sin(a) * L.rCore * 0.68);
        prism.rotation.set(Math.sin(a) * 0.42, a, -Math.cos(a) * 0.42);
        corePivot.add(prism);
    }
    prismGeo.dispose();

    if (hasCrownSetting) {
        const galleryY = L.girdleY - 0.044 * S;
        const rGallery = evalDiamondR(galleryY) + 0.012 * S;
        const galleryPts = [];
        for (let i = 0; i <= 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            galleryPts.push([Math.cos(a) * rGallery, galleryY, Math.sin(a) * rGallery]);
        }
        const galleryGeo = bakeConvexEdgeHighlight(makeTaperedTube(galleryPts, 0.009 * S, 24, 8, { closed: true, profile: 'strap' }));
        animGroup.add(markNamedPart(makeMesh('diamond_gallery_ring', galleryGeo, matGold)));
        galleryGeo.dispose();

        const tipGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const prongPts = [];
            for (let k = 0; k <= 6; k++) {
                const u = k / 6;
                const y = (L.cushionTopY - 0.004 * S) + u * (L.girdleY + L.crownH * 0.42 - (L.cushionTopY - 0.004 * S));
                const clear = u < 0.88 ? 0.012 * S : 0.007 * S;
                const r = evalDiamondR(y) + clear;
                prongPts.push([c * r, y, s * r]);
            }
            const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.012 * S, 0.009 * S], 12, 8, { profile: 'd_trim' }));
            animGroup.add(markNamedPart(makeMesh(`diamond_setting_prong_${i + 1}`, prongGeo, matGold)));
            prongGeo.dispose();

            const tipPt = prongPts[prongPts.length - 1];
            const tipMesh = makeMesh(`diamond_prong_tip_${i + 1}`, tipGeo, matGold);
            tipMesh.position.set(tipPt[0], tipPt[1] + 0.004 * S, tipPt[2]);
            animGroup.add(tipMesh);
        }
        tipGeo.dispose();

        const bezelGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.014 * S], [0.013 * S, 0], [0, 0.014 * S]
        ], 6)));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const gem = makeMesh(`diamond_bezel_gem_${i + 1}`, bezelGemGeo, matBezelGem);
            gem.position.set(Math.cos(a) * (rGallery + 0.007 * S), galleryY, Math.sin(a) * (rGallery + 0.007 * S));
            gem.rotation.set(0, -a, Math.PI * 0.5);
            animGroup.add(gem);
        }
        bezelGemGeo.dispose();
    }

    if (hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.girdleY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.28, 0, -0.18] });

        const orbitPts = [];
        for (let i = 0; i <= 32; i++) {
            const a = (i / 32) * Math.PI * 2;
            orbitPts.push([Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit]);
        }
        const orbitGeo = bakeConvexEdgeHighlight(makeTaperedTube(orbitPts, 0.0055 * S, 32, 8, { closed: true, profile: 'strap' }));
        const orbitMesh = markNamedPart(makeMesh('diamond_orbit_halo', orbitGeo, matOrbitMetal, false));
        orbitMesh.userData.allowFloat = true;
        ring1Offset.add(orbitMesh);
        orbitGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.018 * S], [0.012 * S, 0], [0, 0.018 * S]
        ], 6)));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const spark = makeMesh(`diamond_orbit_spark_${i + 1}`, sparkGeo, matCoreGlow, false);
            spark.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            spark.userData.allowFloat = true;
            ring1Offset.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.girdleY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_diamond_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}