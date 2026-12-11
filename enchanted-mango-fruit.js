// Asset: enchanted_mango_fruit | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Enchanted tropical mango pickup with sculpted G2 drupe body, brass filigree waist, twin leaves, calyx gem core, offering platter & orbiting halo.

export const meta = {
    id: 'enchanted_mango_fruit',
    name: 'Enchanted Mango Fruit',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'magical_buff'],
    sceneTags: ['mango', 'fruit', 'enchanted', 'tropical', 'food', 'pickup', 'magic', 'vinyl_chibi'],
    region: ['southeast_asia', 'tropical'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasAuraRing: { type: 'boolean', group: 'structure', default: true },
        hasLeafPlatter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Sun-Mango', values: { rarity: 'epic', accentColor: '', plumpness: 1.0, hasAuraRing: true, hasLeafPlatter: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Spirit Mango', values: { rarity: 'rare', accentColor: '', plumpness: 0.85, hasAuraRing: false, hasLeafPlatter: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Celestial Sovereign Mango', values: { rarity: 'legendary', accentColor: '', plumpness: 1.18, hasAuraRing: true, hasLeafPlatter: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Moonlit Nectar Glow', values: { rarity: 'epic', accentColor: '#00E5FF', plumpness: 1.05, hasAuraRing: true, hasLeafPlatter: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Platter Offering', values: { rarity: 'legendary', accentColor: '#FF3B6B', plumpness: 1.12, hasAuraRing: false, hasLeafPlatter: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_elixir_flask', 'tropical_nectar_chalice', 'enchanted_durian_relic', 'jade_lotus_platter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.20, 1.0);
    const hasAuraRing = options.hasAuraRing !== undefined ? Boolean(options.hasAuraRing) : true;
    const hasLeafPlatter = options.hasLeafPlatter !== undefined ? Boolean(options.hasLeafPlatter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, plumpness, hasAuraRing, hasLeafPlatter, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { skin: '#FFA93A', leaf: '#3B8C5A', metal: '#B8C4D0', wood: '#8B5A32', cushion: '#2F6FD6', glow: '#00E5FF' },
        epic: { skin: '#FF8C32', leaf: '#2E7D4F', metal: '#D4A24C', wood: '#6E4726', cushion: '#7A2848', glow: '#FF3B6B' },
        legendary: { skin: '#FFC940', leaf: '#368F5E', metal: '#E6B84C', wood: '#5A3A22', cushion: '#28527A', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const platterH = hasLeafPlatter ? 0.056 * S : 0;
    const bodyH = 0.275 * S;
    const rBellyX = 0.118 * S * plumpness;
    const rBellyZ = 0.104 * S * plumpness;
    const maxBodyOuterR = Math.max(rBellyX, rBellyZ) + 0.016 * S;
    const mangoBaseY = hasLeafPlatter ? (platterH - 0.014 * S) : 0;
    const mangoCenterY = mangoBaseY + bodyH * 0.50;
    const mangoTopY = mangoBaseY + bodyH;
    const rPlatter = maxBodyOuterR + 0.052 * S;
    const rHalo = (maxBodyOuterR + 0.050 * S) / Math.cos(0.36);

    const L = strictLayout({
        S, plumpness, platterH, bodyH, rBellyX, rBellyZ, maxBodyOuterR,
        mangoBaseY, mangoCenterY, mangoTopY, rPlatter, rHalo,
        rStem: 0.014 * S, stemH: 0.058 * S, rCore: 0.024 * S
    });

    const matSkin = makeMat('mat_mango_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.30, metalness: 0.04,
        clearcoat: 0.32, clearcoatRoughness: 0.24,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.06
    });
    const matLeaf = makeMat('mat_mango_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.48, metalness: 0.04,
        microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.76, aoTop: 1.04
    });
    const matStem = makeMat('mat_mango_stem', 'wood_natural', {
        color: '#6E4726', roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });
    const matPlatter = makeMat('mat_platter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCushion = makeMat('mat_platter_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_filigree_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHaloMetal = makeMat('mat_halo_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_arcane_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const drawRuneCrest = (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, 'rgba(255, 246, 229, 0.92)');
        grad.addColorStop(0.45, 'rgba(255, 196, 92, 0.55)');
        grad.addColorStop(1, 'rgba(255, 120, 48, 0.0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#FFF3C4';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.016;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.26, cy + Math.sin(a) * rad * 0.26);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.fill();
    };

    const matDecalRune = makeCanvasDecal('mat_mango_rune_decal', drawRuneCrest, {
        size: 256, clipCircle: true, transparent: true, roughness: 0.22, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mango_skin) matByName.mat_mango_skin.color.set(p.skin);
        if (matByName.mat_mango_leaf) matByName.mat_mango_leaf.color.set(p.leaf);
        if (matByName.mat_filigree_brass) matByName.mat_filigree_brass.color.set(p.metal);
        if (matByName.mat_halo_brass) matByName.mat_halo_brass.color.set(p.metal);
        if (matByName.mat_platter_wood) matByName.mat_platter_wood.color.set(p.wood);
        if (matByName.mat_platter_cushion) matByName.mat_platter_cushion.color.set(p.cushion);
        if (matByName.mat_arcane_core) {
            matByName.mat_arcane_core.color.set(g);
            setDayEmissive(matByName.mat_arcane_core, g, 0.40);
            setNightEmissive(matByName.mat_arcane_core, g, 1.45);
        }
        if (matByName.mat_mango_rune_decal) {
            setDayEmissive(matByName.mat_mango_rune_decal, g, 0.20);
            setNightEmissive(matByName.mat_mango_rune_decal, g, 0.95);
        }
    });

    // 1. Primary Sculpted Mango Drupe (Asymmetric G2 Loft with Curved Beak & Plump Shoulder)
    const spinePts = [
        [0.024 * S, L.mangoBaseY, 0.012 * S],
        [0.018 * S, L.mangoBaseY + L.bodyH * 0.16, 0.008 * S],
        [0.004 * S, L.mangoBaseY + L.bodyH * 0.40, 0.002 * S],
        [-0.008 * S, L.mangoBaseY + L.bodyH * 0.68, -0.003 * S],
        [-0.005 * S, L.mangoBaseY + L.bodyH * 0.88, -0.002 * S],
        [0.0, L.mangoTopY, 0.0]
    ];
    const mangoStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.008 * S, scaleY: 0.008 * S },
        { t: 0.12, profile: 'circle', scaleX: L.rBellyX * 0.56, scaleY: L.rBellyZ * 0.54 },
        { t: 0.30, profile: 'circle', scaleX: L.rBellyX * 0.88, scaleY: L.rBellyZ * 0.86 },
        { t: 0.52, profile: 'circle', scaleX: L.rBellyX * 1.00, scaleY: L.rBellyZ * 0.98 },
        { t: 0.74, profile: 'circle', scaleX: L.rBellyX * 0.92, scaleY: L.rBellyZ * 0.90 },
        { t: 0.90, profile: 'circle', scaleX: L.rBellyX * 0.58, scaleY: L.rBellyZ * 0.58 },
        { t: 1.0, profile: 'circle', scaleX: 0.008 * S, scaleY: 0.008 * S }
    ];
    const mangoGeo = makeLoftSurface(spinePts, mangoStations, {
        tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(18, 12),
        normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const mangoMesh = markNamedPart(makeMesh('mango_fruit_body', mangoGeo, matSkin));
    animGroup.add(mangoMesh);
    mangoGeo.dispose();

    // Front & back cheek enchanted rune decals
    mountSurfaceDecal('mango_rune_front', mangoMesh, matDecalRune, [L.rBellyX * 0.95, L.rBellyX * 0.95], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto',
        offsetUV: [0.0, 0.014 * S], parent: animGroup
    });
    mountSurfaceDecal('mango_rune_back', mangoMesh, matDecalRune, [L.rBellyX * 0.78, L.rBellyX * 0.78], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto',
        offsetUV: [0.0, 0.012 * S], parent: animGroup
    });

    // 2. Sculpted Brass Filigree Waist Band & 4 Arcane Gem Studs
    const bandY = L.mangoBaseY + L.bodyH * 0.48;
    const bandPts = [];
    const bandSegs = 24;
    for (let i = 0; i < bandSegs; i++) {
        const a = (i / bandSegs) * Math.PI * 2;
        const rx = L.rBellyX * 1.015;
        const rz = L.rBellyZ * 0.995;
        const waveY = bandY + Math.sin(a * 2) * 0.012 * S;
        bandPts.push([Math.cos(a) * rx, waveY, Math.sin(a) * rz]);
    }
    const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, 0.0085 * S, lodSeg(28, 16), 8, {
        profile: 'strap', aspect: 1.6, closed: true, normalHint: [0, 1, 0]
    }));
    animGroup.add(markNamedPart(makeMesh('mango_filigree_band', bandGeo, matMetal)));
    bandGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S], [0.016 * S, -0.004 * S], [0.018 * S, 0.006 * S], [0.012 * S, 0.010 * S], [0, 0.008 * S]
    ], 8));
    const gemStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const gx = Math.cos(a) * (L.rBellyX * 1.012);
        const gz = Math.sin(a) * (L.rBellyZ * 0.992);
        const gy = bandY + Math.sin(a * 2) * 0.012 * S;

        const bezel = makeMesh(`mango_band_bezel_${i + 1}`, bezelGeo, matMetal);
        bezel.position.set(gx, gy, gz);
        bezel.lookAt(gx * 2, gy, gz * 2);
        bezel.rotateX(Math.PI * 0.5);
        animGroup.add(bezel);

        const gem = makeMesh(`mango_band_gem_${i + 1}`, gemStudGeo, matCore, false);
        gem.position.set(gx * 1.035, gy, gz * 1.035);
        gem.rotation.set(0.3, a, 0.2);
        animGroup.add(gem);
    }
    bezelGeo.dispose();
    gemStudGeo.dispose();

    // 3. Stem Crown, Gilded 5-Petal Calyx, Twin Asymmetric Leaves & Energy Core Pivot
    const stemPts = [
        [0, L.mangoTopY - 0.016 * S, 0],
        [-0.004 * S, L.mangoTopY + L.stemH * 0.42, -0.003 * S],
        [-0.012 * S, L.mangoTopY + L.stemH * 0.82, -0.008 * S],
        [-0.018 * S, L.mangoTopY + L.stemH, -0.010 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStem * 1.15, L.rStem * 0.85, L.rStem * 0.72, L.rStem * 0.95], 10, 8);
    animGroup.add(markNamedPart(makeMesh('mango_wood_stem', stemGeo, matStem)));
    stemGeo.dispose();

    const calyxCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.mangoTopY - 0.012 * S], [0.036 * S, L.mangoTopY - 0.010 * S],
        [0.042 * S, L.mangoTopY + 0.005 * S], [0.022 * S, L.mangoTopY + 0.014 * S], [0, L.mangoTopY + 0.012 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('mango_calyx_collar', calyxCollarGeo, matMetal)));
    calyxCollarGeo.dispose();

    const petalGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 0, 0], [0, 0.006 * S, 0.024 * S], [0, -0.006 * S, 0.046 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.005 * S, scaleY: 0.014 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.006 * S, scaleY: 0.018 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.002 * S, scaleY: 0.003 * S }
        ],
        { tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    ));
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.25;
        const petal = makeMesh(`mango_calyx_petal_${i + 1}`, petalGeo, matMetal);
        petal.position.set(Math.cos(a) * 0.022 * S, L.mangoTopY + 0.002 * S, Math.sin(a) * 0.022 * S);
        petal.rotation.y = Math.atan2(Math.cos(a), Math.sin(a));
        animGroup.add(petal);
    }
    petalGeo.dispose();

    // Twin Asymmetric Sculpted Tropical Mango Leaves + Midribs + Glowing Dewdrops
    const leafSpecs = [
        { tag: 'major', yaw: 0.62, pitch: 0.28, roll: -0.18, len: 0.145 * S, halfW: 0.036 * S },
        { tag: 'minor', yaw: -2.25, pitch: 0.42, roll: 0.22, len: 0.105 * S, halfW: 0.028 * S }
    ];
    const dewGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
    for (const lf of leafSpecs) {
        const leafPath = [
            [0, 0, 0],
            [0, lf.len * 0.14, lf.len * 0.34],
            [0, lf.len * 0.10, lf.len * 0.70],
            [0, -lf.len * 0.06, lf.len]
        ];
        const leafGeo = makeLoftSurface(leafPath, [
            { t: 0.0, profile: 'd_trim', scaleX: 0.004 * S, scaleY: 0.006 * S },
            { t: 0.28, profile: 'd_trim', scaleX: 0.006 * S, scaleY: lf.halfW },
            { t: 0.65, profile: 'd_trim', scaleX: 0.005 * S, scaleY: lf.halfW * 0.86 },
            { t: 1.0, profile: 'd_trim', scaleX: 0.002 * S, scaleY: 0.003 * S }
        ], { tubularSeg: 10, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });

        const leafGroup = new THREE.Group();
        leafGroup.name = `mango_leaf_${lf.tag}_group`;
        leafGroup.position.set(0, L.mangoTopY + 0.008 * S, 0);
        leafGroup.rotation.set(lf.pitch + (rand() - 0.5) * 0.06, lf.yaw, lf.roll);
        animGroup.add(leafGroup);

        leafGroup.add(markNamedPart(makeMesh(`mango_leaf_${lf.tag}`, leafGeo, matLeaf)));
        leafGeo.dispose();

        const ribGeo = makeTaperedTube(leafPath, [0.0045 * S, 0.0038 * S, 0.0028 * S, 0.0014 * S], 8, 6);
        const ribMesh = makeMesh(`mango_leaf_rib_${lf.tag}`, ribGeo, matMetal);
        ribMesh.position.set(0, 0.003 * S, 0);
        leafGroup.add(ribMesh);
        ribGeo.dispose();

        const dew = makeMesh(`mango_leaf_dew_${lf.tag}`, dewGeo, matCore, false);
        dew.position.set(lf.halfW * 0.35, lf.len * 0.14 + 0.007 * S, lf.len * 0.44);
        leafGroup.add(dew);
    }
    dewGeo.dispose();

    // Energy Core Pivot crowning the stem finial (Standard `core_pivot` Hardware Contract)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [-0.018 * S, L.mangoTopY + L.stemH + 0.020 * S, -0.010 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
    });
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const coreGem = markNamedPart(makeMesh('mango_crown_core_gem', coreGemGeo, matCore, false));
    coreGem.scale.set(0.85, 1.35, 0.85);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const c = Math.cos(a), s = Math.sin(a);
        const prongPts = [
            [c * 0.010 * S, -0.024 * S, s * 0.010 * S],
            [c * (L.rCore * 1.12), -0.002 * S, s * (L.rCore * 1.12)],
            [c * (L.rCore * 0.72), L.rCore * 0.95, s * (L.rCore * 0.72)]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.0045 * S, 0.0040 * S, 0.0024 * S], 8, 6);
        corePivot.add(makeMesh(`mango_crown_prong_${i + 1}`, prongGeo, matMetal));
        prongGeo.dispose();
    }

    // 4. Optional Carved Tropical Offering Platter & Silk Cushion (`hasLeafPlatter`)
    if (hasLeafPlatter) {
        const platterGeo = makeLatheProfile([
            [0, 0.008 * S], [L.rPlatter * 0.74, 0.008 * S], [L.rPlatter * 0.96, 0.028 * S],
            [L.rPlatter, L.platterH], [L.rPlatter * 0.86, L.platterH],
            [L.rPlatter * 0.72, L.platterH - 0.020 * S], [0, L.platterH - 0.022 * S]
        ], lodSeg(18, 12));
        animGroup.add(markNamedPart(makeMesh('mango_offering_platter', platterGeo, matPlatter)));
        platterGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlatter * 0.88, L.platterH - 0.005 * S], [L.rPlatter * 1.03, L.platterH - 0.004 * S],
            [L.rPlatter * 1.03, L.platterH + 0.007 * S], [L.rPlatter * 0.88, L.platterH + 0.006 * S]
        ], lodSeg(18, 12)));
        animGroup.add(makeMesh('mango_platter_rim', rimGeo, matMetal));
        rimGeo.dispose();

        const cushionGeo = makeLatheProfile([
            [0, L.platterH - 0.024 * S], [L.rPlatter * 0.68, L.platterH - 0.024 * S],
            [L.rPlatter * 0.74, L.platterH - 0.006 * S], [L.rPlatter * 0.56, L.platterH + 0.006 * S],
            [0, L.platterH + 0.008 * S]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('mango_platter_cushion', cushionGeo, matCushion)));
        cushionGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.024 * S, 0.014 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]
        ], 8));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const foot = makeMesh(`mango_platter_foot_${i + 1}`, footGeo, matMetal);
            foot.position.set(Math.cos(a) * L.rPlatter * 0.66, 0, Math.sin(a) * L.rPlatter * 0.66);
            animGroup.add(foot);
        }
        footGeo.dispose();
    }

    // 5. Optional Orbiting Enchanted Filigree Halo & Starlight Motes (`hasAuraRing`)
    if (hasAuraRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.mangoCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: {
                spinRpm: roleProfile.idleMotion?.spinRpm || 16,
                spinAxis: 'y',
                bobAmpMeters: 0.012 * S,
                bobHz: 0.8
            }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.30, 0, -0.18] });

        const haloPts = [];
        const haloSegs = 28;
        for (let i = 0; i < haloSegs; i++) {
            const a = (i / haloSegs) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(haloPts, 0.0065 * S, lodSeg(32, 18), 8, {
            profile: 'd_trim', aspect: 1.5, closed: true, normalHint: [0, 1, 0]
        }));
        const haloMesh = markNamedPart(makeMesh('mango_enchanted_halo', haloGeo, matHaloMetal, false));
        haloMesh.userData.allowFloat = true;
        ring1Offset.add(haloMesh);
        haloGeo.dispose();

        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const mote = makeMesh(`mango_halo_mote_${i + 1}`, moteGeo, matCore, false);
            mote.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
            mote.scale.set(0.8, 1.35, 0.8);
            mote.userData.allowFloat = true;
            ring1Offset.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.mangoCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mango_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}