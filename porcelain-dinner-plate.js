// Asset: porcelain_dinner_plate | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (Culinary Food / Plate) | Style: vinyl_chibi / diorama

export const meta = {
    id: 'porcelain_dinner_plate',
    name: 'Porcelain Dinner Plate',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'culinary_food'],
    sceneTags: ['plate', 'porcelain', 'culinary', 'tableware', 'southeast_asia', 'china', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        colorway: { type: 'select', group: 'style', default: 'nyonya_turquoise', options: ['nyonya_turquoise', 'imperial_cobalt', 'rose_glaze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rimDiameter: { type: 'number', group: 'proportion', default: 0.54, min: 0.44, max: 0.65, step: 0.05 },
        baseDepth: { type: 'number', group: 'proportion', default: 0.055, min: 0.042, max: 0.075, step: 0.008 },
        hasTrimRing: { type: 'boolean', group: 'structure', default: true },
        hasFoodGarnish: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nyonya Turquoise Plate', values: { rarity: 'epic', colorway: 'nyonya_turquoise', accentColor: '', rimDiameter: 0.54, baseDepth: 0.055, hasTrimRing: true, hasFoodGarnish: true, scale: 1.0 } },
        compact_min: { label: 'Small Rose Saucer', values: { rarity: 'common', colorway: 'rose_glaze', accentColor: '', rimDiameter: 0.44, baseDepth: 0.042, hasTrimRing: false, hasFoodGarnish: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Cobalt Charger', values: { rarity: 'legendary', colorway: 'imperial_cobalt', accentColor: '', rimDiameter: 0.65, baseDepth: 0.075, hasTrimRing: true, hasFoodGarnish: true, scale: 1.20 } },
        night_or_state: { label: 'Glowing Luminous Platter', values: { rarity: 'epic', colorway: 'nyonya_turquoise', accentColor: '#00E5FF', rimDiameter: 0.54, baseDepth: 0.058, hasTrimRing: true, hasFoodGarnish: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Cobalt Plat', values: { rarity: 'rare', colorway: 'imperial_cobalt', accentColor: '#2F6FD6', rimDiameter: 0.50, baseDepth: 0.048, hasTrimRing: true, hasFoodGarnish: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'golden_artisan_desk', 'golden_ui_trophy', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const colorway = pick(options.colorway, ['nyonya_turquoise', 'imperial_cobalt', 'rose_glaze'], 'nyonya_turquoise');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rimDiameter = clamp(options.rimDiameter, 0.44, 0.65, 0.54);
    const baseDepth = clamp(options.baseDepth, 0.042, 0.075, 0.055);
    const hasTrimRing = options.hasTrimRing !== undefined ? Boolean(options.hasTrimRing) : true;
    const hasFoodGarnish = options.hasFoodGarnish !== undefined ? Boolean(options.hasFoodGarnish) : true;
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, colorway, accentColor, rimDiameter, baseDepth, hasTrimRing, hasFoodGarnish, scale: S });

    // Traditional Nyonya / South-East Asian inspired color palettes with high-quality PBR values
    const PALETTES = {
        nyonya_turquoise: { glaze: '#E6F9F6', decalAccent: '#00A896', goldTrim: '#D4A24C', rimOuter: '#1F4E5B' },
        imperial_cobalt: { glaze: '#F2F6FC', decalAccent: '#1F4096', goldTrim: '#E5C158', rimOuter: '#16224F' },
        rose_glaze: { glaze: '#FFF5F6', decalAccent: '#E05A70', goldTrim: '#C99E52', rimOuter: '#6D2030' }
    };
    const pal = PALETTES[colorway] || PALETTES.nyonya_turquoise;
    const motifHex = resolveHex(accentColor, pal.decalAccent);

    // Standard rigid metrics based on traditional "Chibi / Pop Mart" thick-rim geometry
    const L = strictLayout({
        S,
        rPlate: (rimDiameter * 0.5) * S,
        hPlate: baseDepth * S,
        rFoot: (rimDiameter * 0.28) * S,
        hFoot: 0.012 * S,
        wallThickness: 0.014 * S
    });

    // High Gloss Porcelain PBR shader setup
    const matGlaze = makeMat('mat_plate_glaze', 'primary_surface', {
        color: pal.glaze,
        roughness: 0.12,
        metalness: 0.02,
        hdrClearcoat: 1.0,
        hdrClearcoatRoughness: 0.06,
        surfaceFinish: 'glossy'
    });

    const matGold = makeMat('mat_plate_gold', 'metal_hardware', {
        color: pal.goldTrim,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.94,
        surfaceFinish: 'glossy'
    });

    // Traditional Nyonya Motif Decal inside the flat center basin
    const decalSize = L.rPlate * 1.05;
    const matCenterDecal = makeCanvasDecal('mat_porcelain_decal', (ctx2d, w, h) => {
        const cx = w / 2;
        const cy = h / 2;
        ctx2d.clearRect(0, 0, w, h);

        // Intricate Southeast Asian floral & concentric circular band motif
        ctx2d.strokeStyle = motifHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();

        // Radiating sunburst/floral scalloped patterns on outer band
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 36; i++) {
            const angle = (i * 10 * Math.PI) / 180;
            const x1 = cx + Math.cos(angle) * (w * 0.40);
            const y1 = cy + Math.sin(angle) * (w * 0.40);
            const x2 = cx + Math.cos(angle) * (w * 0.44);
            const y2 = cy + Math.sin(angle) * (w * 0.44);
            ctx2d.beginPath();
            ctx2d.moveTo(x1, y1);
            ctx2d.lineTo(x2, y2);
            ctx2d.stroke();
        }

        // Center blooming flower symbol
        ctx2d.fillStyle = motifHex;
        for (let j = 0; j < 8; j++) {
            const angle = (j * 45 * Math.PI) / 180;
            const px = cx + Math.cos(angle) * (w * 0.12);
            const py = cy + Math.sin(angle) * (w * 0.12);
            ctx2d.beginPath();
            ctx2d.arc(px, py, w * 0.08, 0, Math.PI * 2);
            ctx2d.fill();
        }

        ctx2d.fillStyle = pal.goldTrim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.12, transparent: true, polygonOffset: true, renderOrder: 2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nyonya_turquoise;
        if (matByName.mat_plate_glaze) matByName.mat_plate_glaze.color.set(p.glaze);
        if (matByName.mat_plate_gold) matByName.mat_plate_gold.color.set(p.goldTrim);
    });

    // 1. Primary Mass: Lathe extrusion for watertight porcelain plate curve
    const plateCurveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], // Center bottom point
        [L.rFoot * 0.95, 0],
        [L.rFoot, L.hFoot * 0.25], // Foot rim outer curve
        [L.rFoot * 0.94, L.hFoot], // Foot recess base inset
        [L.rFoot * 0.88, L.hFoot], // Smooth curve back
        [L.rFoot * 0.92, L.hFoot + 0.002 * S],
        [L.rPlate * 0.55, L.hFoot + L.hPlate * 0.22], // Plate inner bottom tray transition
        [L.rPlate * 0.84, L.hPlate * 0.72], // Flare out to rim shoulder
        [L.rPlate, L.hPlate], // Outer rim edge lip
        [L.rPlate - L.wallThickness, L.hPlate - 0.005 * S], // Upper rim interior slope
        [L.rPlate * 0.82, L.hPlate * 0.62], // Dip into deep food basin
        [L.rPlate * 0.52, L.hFoot + L.hPlate * 0.16 + 0.003 * S], // Bottom flat tray floor
        [0, L.hFoot + L.hPlate * 0.16 + 0.003 * S] // Watertight center point
    ], 24));

    const plateMesh = markNamedPart(makeMesh('porcelain_base_plate', plateCurveGeo, matGlaze));
    animGroup.add(plateMesh);
    plateCurveGeo.dispose();

    // 2. Secondary structural accent: The gold rim overlay band
    if (hasTrimRing) {
        const rimGoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlate * 0.94, L.hPlate - 0.004 * S],
            [L.rPlate, L.hPlate],
            [L.rPlate * 0.96, L.hPlate - 0.006 * S]
        ], 24));
        const rimGoldMesh = makeMesh('porcelain_gold_rim', rimGoldGeo, matGold);
        animGroup.add(rimGoldMesh);
        rimGoldGeo.dispose();
    }

    // 3. Decal application on the central flat basin of the plate
    mountSurfaceDecal('porcelain_basin_motif', plateMesh, matCenterDecal, [decalSize, decalSize], {
        face: '+y',
        surfaceOffset: 0.002 * S,
        parent: animGroup
    });

    // 4. Food Garnish Layering (Vinyl Chibi aesthetic dumplings/rice block in center)
    if (hasFoodGarnish) {
        const matRice = makeMat('mat_garnish_rice', 'organic_skin', { color: '#FFFDF9', roughness: 0.85, metalness: 0.0 });
        const matLeaf = makeMat('mat_garnish_leaf', 'organic_skin', { color: '#3A8246', roughness: 0.78, metalness: 0.02 });

        // A. Pandan Leaf garnish pad at the bottom
        const leafGeo = makeRoundedBox(L.rPlate * 0.62, 0.008 * S, L.rPlate * 0.44, 0.004 * S, 2, 2.3);
        const leafMesh = makeMesh('plate_garnish_pandan_leaf', leafGeo, matLeaf);
        // Slightly offset above plate basin floor (y = L.hFoot + L.hPlate * 0.16 + 0.003 * S)
        leafMesh.position.set(0.01 * S, L.hFoot + L.hPlate * 0.16 + 0.008 * S, -0.01 * S);
        leafMesh.rotation.set(0.02, 0.35, -0.03);
        animGroup.add(leafMesh);
        leafGeo.dispose();

        // B. Compact round stylized rice pyramid block in the center (chibi culinary style)
        const riceGeo = makeRoundedBox(L.rPlate * 0.38, L.rPlate * 0.28, L.rPlate * 0.38, 0.02 * S, 3, 2.6, { taper: 0.78 });
        const riceMesh = makeMesh('plate_garnish_rice_mound', riceGeo, matRice);
        riceMesh.position.set(-0.015 * S, L.hFoot + L.hPlate * 0.16 + 0.11 * S, 0.015 * S);
        riceMesh.rotation.set(-0.05, -0.42, 0.04);
        animGroup.add(riceMesh);
        riceGeo.dispose();
    }

    // Interactive grab sockets
    addSocket('pickup_center', animGroup, [0, L.hPlate * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_plate_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}