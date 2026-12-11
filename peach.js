// Asset: peach | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted bilobed orchard peach with suture crease, woody stem, twin leaves, blossom, dewdrops & carved cedar saucer.
export const meta = {
    id: 'peach',
    name: 'Ripe Orchard Peach',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['peach', 'fruit', 'food', 'orchard', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'honey_blush', options: ['honey_blush', 'white_jade', 'golden_sun'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasWoodenDish: { type: 'boolean', group: 'structure', default: true },
        hasLeafSprig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Honey Blush Peach', values: { variety: 'honey_blush', accentColor: '', plumpness: 1.0, hasWoodenDish: true, hasLeafSprig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Orchard Peach', values: { variety: 'white_jade', accentColor: '', plumpness: 0.88, hasWoodenDish: false, hasLeafSprig: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Golden Harvest', values: { variety: 'golden_sun', accentColor: '', plumpness: 1.15, hasWoodenDish: true, hasLeafSprig: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Dewlit Spirit Peach', values: { variety: 'honey_blush', accentColor: '#FF9E2C', plumpness: 1.05, hasWoodenDish: true, hasLeafSprig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'White Jade Sprig', values: { variety: 'white_jade', accentColor: '#FF3B6B', plumpness: 1.0, hasWoodenDish: false, hasLeafSprig: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orchard_apple_basket', 'honey_pear_pickup', 'peach_blossom_tea_cup', 'wooden_fruit_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeImplicitBlob,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['honey_blush', 'white_jade', 'golden_sun'], 'honey_blush');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
    const hasWoodenDish = options.hasWoodenDish !== undefined ? Boolean(options.hasWoodenDish) : true;
    const hasLeafSprig = options.hasLeafSprig !== undefined ? Boolean(options.hasLeafSprig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, plumpness, hasWoodenDish, hasLeafSprig, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        honey_blush: { skin: '#FF8E6E', leaf: '#4E9A47', leafVein: '#89C965', blossom: '#FFB8C6', wood: '#9C6B3F', linen: '#FFF2DC', brass: '#D4A24C', glow: '#FFB84D' },
        white_jade: { skin: '#FFC6BC', leaf: '#3B8C5A', leafVein: '#7EC48E', blossom: '#FFE2EA', wood: '#7C5432', linen: '#F6EFE4', brass: '#C7A972', glow: '#FF6B9D' },
        golden_sun: { skin: '#FFA947', leaf: '#56A846', leafVein: '#9ED86E', blossom: '#FFD59E', wood: '#8B5A32', linen: '#FFF6E5', brass: '#E2B44F', glow: '#FFD166' }
    };
    const pal = PALETTES[variety] || PALETTES.honey_blush;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBodyVal = 0.148 * S * plumpness;
    const bodyHVal = 0.272 * S;
    const dishHVal = 0.044 * S;
    const peachBaseYVal = hasWoodenDish ? 0.026 * S : 0;
    const peachCyVal = peachBaseYVal + bodyHVal * 0.49;

    const L = strictLayout({
        S,
        rBody: rBodyVal,
        bodyH: bodyHVal,
        dishH: dishHVal,
        rDish: rBodyVal * 1.28,
        peachBaseY: peachBaseYVal,
        peachCy: peachCyVal,
        stemBaseY: peachCyVal + rBodyVal * 0.72,
        stemTopY: peachCyVal + rBodyVal * 1.18,
        rStem: 0.015 * S
    });

    const matSkin = makeMat('mat_peach_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.46, metalness: 0.02, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.06
    });
    const matLeaf = makeMat('mat_peach_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.36, metalness: 0.04, aoMode: 'warm'
    });
    const matLeafVein = makeMat('mat_peach_leaf_vein', 'secondary_trim', {
        color: pal.leafVein, roughness: 0.42, metalness: 0.02
    });
    const matStem = makeMat('mat_peach_stem', 'wood_natural', {
        color: '#6E4726', roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matStemPith = makeMat('mat_peach_stem_pith', 'wood_natural', {
        color: '#C79B6B', roughness: 0.78, metalness: 0.02
    });
    const matDish = makeMat('mat_peach_wood_dish', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matLinen = makeMat('mat_peach_linen', 'cloth_accent', {
        color: pal.linen, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_peach_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBlossom = makeMat('mat_peach_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matDew = makeMat('mat_peach_dewdrop', 'emissive_core', {
        color: '#EAF9FF', roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matCoreGlow = makeMat('mat_peach_blossom_core', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matStickerDecal = makeCanvasDecal('mat_peach_sticker_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#E05A47';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.04, r * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4E9A47';
        ctx.beginPath();
        ctx.ellipse(cx + r * 0.18, cy - r * 0.44, r * 0.24, r * 0.11, -0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ORCHARD', cx, cy + r * 0.58, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.05 });

    const matTagDecal = makeCanvasDecal('mat_peach_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9C6B3F';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#FF8E6E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.40, w * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4E9A47';
        ctx.beginPath();
        ctx.ellipse(w * 0.60, h * 0.22, w * 0.12, h * 0.05, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('SWEET', w * 0.5, h * 0.76, w * 0.74);
    }, { size: 256, roughness: 0.72, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.honey_blush;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_peach_skin) matByName.mat_peach_skin.color.set(p.skin);
        if (matByName.mat_peach_leaf) matByName.mat_peach_leaf.color.set(p.leaf);
        if (matByName.mat_peach_leaf_vein) matByName.mat_peach_leaf_vein.color.set(p.leafVein);
        if (matByName.mat_peach_blossom) matByName.mat_peach_blossom.color.set(p.blossom);
        if (matByName.mat_peach_wood_dish) matByName.mat_peach_wood_dish.color.set(p.wood);
        if (matByName.mat_peach_linen) matByName.mat_peach_linen.color.set(p.linen);
        if (matByName.mat_peach_brass) matByName.mat_peach_brass.color.set(p.brass);
        if (matByName.mat_peach_dewdrop) {
            setDayEmissive(matByName.mat_peach_dewdrop, '#FFFFFF', 0.12);
            setNightEmissive(matByName.mat_peach_dewdrop, g, 1.25);
        }
        if (matByName.mat_peach_blossom_core) {
            matByName.mat_peach_blossom_core.color.set(g);
            setDayEmissive(matByName.mat_peach_blossom_core, g, 0.25);
            setNightEmissive(matByName.mat_peach_blossom_core, g, 1.45);
        }
    });

    // Primary sculpted bilobed peach with iconic front suture groove & stem dimple
    const r = L.rBody;
    const peachGeo = makeImplicitBlob([
        { op: 'add', pos: [-r * 0.24, -r * 0.02, 0], rx: r * 0.78, ry: r * 0.92, rz: r * 0.85 },
        { op: 'add', pos: [r * 0.24, -r * 0.02, 0], rx: r * 0.78, ry: r * 0.92, rz: r * 0.85 },
        { op: 'add', pos: [0, -r * 0.14, -r * 0.05], rx: r * 0.88, ry: r * 0.76, rz: r * 0.84 },
        { op: 'add', pos: [0, r * 0.36, r * 0.08], rx: r * 0.58, ry: r * 0.58, rz: r * 0.56 },
        { op: 'sub', a: [0, -r * 0.74, r * 0.98], b: [0, r * 0.68, r * 0.90], r: r * 0.26 },
        { op: 'sub', pos: [0, r * 0.94, -r * 0.04], r: r * 0.34 }
    ], { resolution: 26, blend: r * 0.28, noiseAmp: 0.0025 * S, noiseFreq: 6.5, creaseAO: 0.28, seed: 73 });
    const peachBody = markNamedPart(makeMesh('peach_body_main', peachGeo, matSkin));
    peachBody.position.set(0, L.peachCy, 0);
    animGroup.add(peachBody);
    peachGeo.dispose();

    // Circular orchard quality sticker on upper-right peach cheek
    mountSurfaceDecal('peach_orchard_sticker', peachBody, matStickerDecal, [0.054 * S, 0.054 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0.046 * S, 0.026 * S], conformToSurface: 'auto'
    });

    // Woody curved stem, cut pith cap, side twig bud & stem collar
    const stemPts = [
        [0, L.stemBaseY - 0.022 * S, -0.006 * S],
        [0.006 * S, L.stemBaseY + 0.018 * S, -0.010 * S],
        [0.018 * S, L.stemBaseY + 0.048 * S, -0.014 * S],
        [0.032 * S, L.stemTopY, -0.022 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStem * 1.15, L.rStem * 0.92, L.rStem * 0.82, L.rStem * 0.72], 12, 8);
    animGroup.add(markNamedPart(makeMesh('peach_stem_branch', stemGeo, matStem)));
    stemGeo.dispose();

    const pithGeo = makeLatheProfile([
        [0, 0], [L.rStem * 0.66, 0], [L.rStem * 0.62, 0.005 * S], [0, 0.006 * S]
    ], 10);
    const pithCap = makeMesh('peach_stem_cut_cap', pithGeo, matStemPith);
    pithCap.position.set(0.032 * S, L.stemTopY - 0.001 * S, -0.022 * S);
    pithCap.rotation.set(-0.22, 0, -0.34);
    animGroup.add(pithCap);
    pithGeo.dispose();

    const budGeo = makeTaperedTube([
        [0.014 * S, L.stemBaseY + 0.034 * S, -0.012 * S],
        [0.036 * S, L.stemBaseY + 0.046 * S, 0.006 * S]
    ], [0.007 * S, 0.004 * S], 6, 6);
    animGroup.add(makeMesh('peach_stem_twig_bud', budGeo, matStem));
    budGeo.dispose();

    const calyxGeo = makeLatheProfile([
        [0, 0], [L.rStem * 1.75, 0.002 * S], [L.rStem * 1.55, 0.014 * S], [L.rStem * 1.05, 0.016 * S], [0, 0.010 * S]
    ], 12);
    const calyxRing = makeMesh('peach_calyx_collar', calyxGeo, matLeaf);
    calyxRing.position.set(0, L.stemBaseY - 0.006 * S, -0.006 * S);
    animGroup.add(calyxRing);
    calyxGeo.dispose();

    const sepalGeo = makeRoundedBox(0.014 * S, 0.007 * S, 0.024 * S, 0.003 * S, 1, 2.3);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const sepal = makeMesh(`peach_calyx_sepal_${i + 1}`, sepalGeo, matLeaf);
        sepal.position.set(Math.cos(ang) * L.rStem * 1.55, L.stemBaseY + 0.002 * S, -0.006 * S + Math.sin(ang) * L.rStem * 1.55);
        sepal.rotation.set(0.28 * Math.sin(ang), -ang + Math.PI * 0.5, -0.28 * Math.cos(ang));
        animGroup.add(sepal);
    }
    sepalGeo.dispose();

    const twineGeo = makeLatheProfile([
        [L.rStem * 0.85, 0], [L.rStem * 1.26, 0.003 * S], [L.rStem * 1.26, 0.011 * S], [L.rStem * 0.85, 0.014 * S]
    ], 12);
    const twineBand = makeMesh('peach_stem_brass_band', twineGeo, matBrass);
    twineBand.position.set(0.010 * S, L.stemBaseY + 0.024 * S, -0.011 * S);
    twineBand.rotation.set(-0.14, 0, -0.22);
    animGroup.add(twineBand);
    twineGeo.dispose();

    // Glistening morning dewdrops snapped directly onto peach skin
    const dewSpecs = [
        { id: 1, az: -28, el: 34, rad: 0.011 * S },
        { id: 2, az: -44, el: 18, rad: 0.0085 * S },
        { id: 3, az: 20, el: 44, rad: 0.0095 * S },
        { id: 4, az: 64, el: 22, rad: 0.008 * S },
        { id: 5, az: -125, el: 30, rad: 0.010 * S },
        { id: 6, az: 142, el: 26, rad: 0.0085 * S }
    ];
    for (const d of dewSpecs) {
        const dewGeo = new THREE.SphereGeometry(d.rad, 8, 6);
        dewGeo.scale(1.0, 0.72, 1.0);
        const dew = makeMesh(`peach_dewdrop_${d.id}`, dewGeo, matDew);
        snapToSurface(dew, peachBody, { parent: animGroup, azimuthDeg: d.az, elevationDeg: d.el, normalOffset: -d.rad * 0.22 });
        dewGeo.dispose();
    }

    // Optional carved cedar serving saucer with linen coaster & brass rim accents
    if (hasWoodenDish) {
        const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.008 * S], [L.rDish * 0.72, 0.008 * S], [L.rDish * 0.94, 0.022 * S],
            [L.rDish, L.dishH], [L.rDish * 0.92, L.dishH + 0.006 * S],
            [L.rDish * 0.78, 0.026 * S], [0, 0.024 * S]
        ], 22));
        animGroup.add(markNamedPart(makeMesh('peach_wood_saucer', dishGeo, matDish)));
        dishGeo.dispose();

        const coasterGeo = makeLatheProfile([
            [0, 0.024 * S], [L.rDish * 0.70, 0.024 * S], [L.rDish * 0.74, 0.032 * S],
            [L.rDish * 0.68, 0.035 * S], [0, 0.033 * S]
        ], 18);
        animGroup.add(makeMesh('peach_linen_coaster', coasterGeo, matLinen));
        coasterGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rDish * 0.95, L.dishH - 0.003 * S], [L.rDish * 1.025, L.dishH + 0.001 * S],
            [L.rDish * 1.025, L.dishH + 0.008 * S], [L.rDish * 0.93, L.dishH + 0.008 * S]
        ], 22));
        animGroup.add(makeMesh('peach_saucer_brass_rim', rimGeo, matBrass));
        rimGeo.dispose();

        const footGeo = makeRoundedBox(0.034 * S, 0.016 * S, 0.034 * S, 0.005 * S, 1, 2.3);
        const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const foot = makeMesh(`peach_saucer_foot_${i + 1}`, footGeo, matDish);
            foot.position.set(c * L.rDish * 0.58, 0.008 * S, s * L.rDish * 0.58);
            foot.rotation.y = -ang;
            animGroup.add(foot);

            const stud = makeMesh(`peach_saucer_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(c * L.rDish * 1.015, L.dishH + 0.004 * S, s * L.rDish * 1.015);
            animGroup.add(stud);
        }
        footGeo.dispose();
        studGeo.dispose();
    }

    // Optional twin orchard leaves, peach blossom & hanging harvest tag
    if (hasLeafSprig) {
        const nodeX = 0.012 * S, nodeY = L.stemBaseY + 0.030 * S, nodeZ = -0.012 * S;
        const mainLeafPts = [
            [nodeX, nodeY, nodeZ],
            [nodeX - 0.058 * S, nodeY + 0.036 * S, nodeZ + 0.036 * S],
            [nodeX - 0.132 * S, nodeY + 0.034 * S, nodeZ + 0.078 * S],
            [nodeX - 0.195 * S, nodeY + 0.006 * S, nodeZ + 0.106 * S]
        ];
        const mainLeafGeo = makeLoftSurface(mainLeafPts, [
            { t: 0.0, profile: 'd_trim', scaleX: 0.006 * S, scaleY: 0.010 * S },
            { t: 0.35, profile: 'd_trim', scaleX: 0.011 * S, scaleY: 0.048 * S },
            { t: 0.72, profile: 'd_trim', scaleX: 0.009 * S, scaleY: 0.038 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.003 * S, scaleY: 0.004 * S }
        ], { tubularSeg: 12, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
        animGroup.add(markNamedPart(makeMesh('peach_leaf_main_blade', mainLeafGeo, matLeaf)));
        mainLeafGeo.dispose();

        const mainMidribGeo = makeTaperedTube(mainLeafPts, [0.0065 * S, 0.0052 * S, 0.0038 * S, 0.002 * S], 10, 6);
        const mainMidrib = makeMesh('peach_leaf_main_midrib', mainMidribGeo, matLeafVein);
        mainMidrib.position.y = 0.005 * S;
        animGroup.add(mainMidrib);
        mainMidribGeo.dispose();

        const secLeafPts = [
            [nodeX, nodeY + 0.004 * S, nodeZ],
            [nodeX + 0.048 * S, nodeY + 0.032 * S, nodeZ - 0.036 * S],
            [nodeX + 0.106 * S, nodeY + 0.030 * S, nodeZ - 0.072 * S],
            [nodeX + 0.148 * S, nodeY + 0.012 * S, nodeZ - 0.092 * S]
        ];
        const secLeafGeo = makeLoftSurface(secLeafPts, [
            { t: 0.0, profile: 'd_trim', scaleX: 0.005 * S, scaleY: 0.008 * S },
            { t: 0.38, profile: 'd_trim', scaleX: 0.009 * S, scaleY: 0.034 * S },
            { t: 0.75, profile: 'd_trim', scaleX: 0.007 * S, scaleY: 0.026 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.0025 * S, scaleY: 0.003 * S }
        ], { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
        animGroup.add(markNamedPart(makeMesh('peach_leaf_secondary_blade', secLeafGeo, matLeaf)));
        secLeafGeo.dispose();

        const secMidribGeo = makeTaperedTube(secLeafPts, [0.005 * S, 0.004 * S, 0.003 * S, 0.0018 * S], 8, 6);
        const secMidrib = makeMesh('peach_leaf_secondary_midrib', secMidribGeo, matLeafVein);
        secMidrib.position.y = 0.004 * S;
        animGroup.add(secMidrib);
        secMidribGeo.dispose();

        // Sculpted 5-petal peach blossom nestled at stem collar
        const bx = -0.038 * S, by = L.stemBaseY + 0.024 * S, bz = 0.036 * S;
        const petalGeo = makeRoundedBox(0.024 * S, 0.009 * S, 0.030 * S, 0.004 * S, 1, 2.5);
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2 + 0.18;
            const petal = makeMesh(`peach_blossom_petal_${i + 1}`, petalGeo, matBlossom);
            petal.position.set(bx + Math.cos(ang) * 0.017 * S, by + 0.002 * S, bz + Math.sin(ang) * 0.017 * S);
            petal.rotation.set(0.32 + (rand() - 0.5) * 0.08, -ang + Math.PI * 0.5, 0.18);
            animGroup.add(petal);
        }
        petalGeo.dispose();

        const coreGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
        const blossomCore = markNamedPart(makeMesh('peach_blossom_core', coreGeo, matCoreGlow));
        blossomCore.position.set(bx, by + 0.008 * S, bz);
        animGroup.add(blossomCore);
        coreGeo.dispose();

        // Hanging orchard tag strictly outside peach outer radius
        const tagX = L.rBody + 0.032 * S;
        const tagY = L.peachCy + L.rBody * 0.24;
        const tagZ = 0.044 * S;
        const cordGeo = makeTaperedTube([
            [nodeX, nodeY, nodeZ],
            [L.rBody * 0.62, L.stemBaseY + 0.036 * S, 0.018 * S],
            [tagX, L.peachCy + L.rBody * 0.68, tagZ],
            [tagX, tagY + 0.030 * S, tagZ]
        ], 0.0035 * S, 12, 6);
        animGroup.add(makeMesh('peach_orchard_tag_cord', cordGeo, matBrass));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(0.052 * S, 0.066 * S, 0.008 * S, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('peach_orchard_tag_card', tagGeo, matLinen));
        tagMesh.position.set(tagX, tagY, tagZ);
        tagMesh.rotation.set(0, 0.28, -0.06);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('peach_orchard_tag_decal', tagMesh, matTagDecal, [0.044 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    addSocket('pickup_center', animGroup, [0, L.peachCy, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_peach_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: roleProfile ? {} : {}
    });
}