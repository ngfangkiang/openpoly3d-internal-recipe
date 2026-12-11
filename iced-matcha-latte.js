// Asset: iced_matcha_latte | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A charming G2 stylized iced matcha latte in a clear ribbed glass cup.
// Features: Dual-layer green matcha & cream swirl, glossy surface, detailed ice cubes, and a tilted candy-striped straw.

export const meta = {
    id: 'iced_matcha_latte',
    name: 'Iced Matcha Latte',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['beverage', 'drink', 'matcha', 'latte', 'sweet', 'food', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        sweetnessColor: { type: 'color', group: 'style', default: '' },
        iceCubeCount: { type: 'number', group: 'structure', default: 3.0, min: 1.0, max: 5.0, step: 1.0 },
        fillRatio: { type: 'number', group: 'proportion', default: 0.80, min: 0.60, max: 0.90, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cozy Matcha Latte', values: { rarity: 'rare', sweetnessColor: '', iceCubeCount: 3.0, fillRatio: 0.80, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Matcha Shot', values: { rarity: 'common', sweetnessColor: '', iceCubeCount: 1.0, fillRatio: 0.65, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Mega Double-Blended Cream', values: { rarity: 'epic', sweetnessColor: '', iceCubeCount: 5.0, fillRatio: 0.90, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glowing Neon Dream', values: { rarity: 'epic', sweetnessColor: '#00FF66', iceCubeCount: 4.0, fillRatio: 0.82, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bold Forest Blend', values: { rarity: 'rare', sweetnessColor: '#1A4D2E', iceCubeCount: 2.0, fillRatio: 0.70, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kawaii_boba_tea', 'fluffy_pancake_stack', 'cozy_wooden_coaster', 'pixel_gaming_mug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const sweetnessColor = typeof options.sweetnessColor === 'string' ? options.sweetnessColor.trim() : '';
    const iceCubeCount = clamp(options.iceCubeCount, 1.0, 5.0, 3.0);
    const fillRatio = clamp(options.fillRatio, 0.60, 0.90, 0.80);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, sweetnessColor, iceCubeCount, fillRatio, nightMode, scale: S });

    const PALETTES = {
        common: { matcha: '#4F8A43', cream: '#FFF9E6', straw: '#FF5E5E' },
        rare: { matcha: '#3E8332', cream: '#FFF6DF', straw: '#4A90E2' },
        epic: { matcha: '#236F17', cream: '#FFF3D1', straw: '#E25B98' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const matchaHex = resolveHex(sweetnessColor, pal.matcha);

    // Strict physical layout rules
    const L = strictLayout({
        S,
        glassH: 0.22 * S,
        rBase: 0.052 * S,
        rRim: 0.076 * S,
        glassThick: 0.006 * S
    });

    // PBR Roughness ladder config
    const matGlass = makeMat('mat_glass_body', 'glass_clear', {
        color: '#EAF9FF',
        roughness: 0.08,
        metalness: 0.15,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matLiquid = makeMat('mat_matcha_liquid', 'organic_skin', {
        color: matchaHex,
        roughness: 0.42,
        metalness: 0.03,
        emissive: matchaHex,
        emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: matchaHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: matchaHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matCream = makeMat('mat_foam_cream', 'organic_skin', {
        color: pal.cream,
        roughness: 0.72,
        metalness: 0.01
    });

    const matIce = makeMat('mat_ice_cube', 'glass_clear', {
        color: '#D8F3FF',
        roughness: 0.10,
        metalness: 0.10,
        transparent: true,
        opacity: 0.65,
        depthWrite: false
    });

    const matStraw = makeMat('mat_straw', 'primary_surface', {
        color: pal.straw,
        roughness: 0.30,
        metalness: 0.05
    });

    const matStrawAccent = makeMat('mat_straw_stripe', 'secondary_trim', {
        color: '#FFFFFF',
        roughness: 0.30,
        metalness: 0.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const mHex = rHex(applied.sweetnessColor, p.matcha);
        if (matByName.mat_matcha_liquid) {
            matByName.mat_matcha_liquid.color.set(mHex);
            setDayEmissive(matByName.mat_matcha_liquid, mHex, 0.12);
            setNightEmissive(matByName.mat_matcha_liquid, mHex, 0.95);
        }
        if (matByName.mat_foam_cream) matByName.mat_foam_cream.color.set(p.cream);
        if (matByName.mat_straw) matByName.mat_straw.color.set(p.straw);
    });

    // 1. Double-walled Ribbed Glass Geometry
    const glassSegments = 24;
    const ribCount = 10;
    const ribDepth = 0.0035 * S;

    const glassPoints = [];
    // Outer wall profile
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = t * L.glassH;
        const r = L.rBase + (L.rRim - L.rBase) * t;
        glassPoints.push([r, y]);
    }
    // Rim lip bridge
    glassPoints.push([L.rRim - L.glassThick * 0.5, L.glassH]);
    // Inner wall profile (hollow core)
    for (let i = steps; i >= 0; i--) {
        const t = i / steps;
        const y = Math.max(L.glassThick, t * L.glassH);
        const r = (L.rBase - L.glassThick) + (L.rRim - L.glassThick - (L.rBase - L.glassThick)) * t;
        glassPoints.push([r, y]);
    }
    // Base seal
    glassPoints.push([0, L.glassThick]);

    const glassGeo = makeLatheProfile(glassPoints, glassSegments);
    const glassMesh = markNamedPart(makeMesh('glass_cup', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // 2. Liquid matcha filling (Opaque glossy with slight surface wave)
    const liqTopY = L.glassThick + (L.glassH - L.glassThick - 0.015 * S) * fillRatio;
    const evalInnerR = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.glassThick) / (L.glassH - L.glassThick)));
        return (L.rBase - L.glassThick * 1.5) + (L.rRim - L.glassThick * 1.5 - (L.rBase - L.glassThick * 1.5)) * t;
    };

    const liqGeo = makeLatheProfile([
        [0, L.glassThick * 1.2],
        [evalInnerR(L.glassThick * 1.2), L.glassThick * 1.2],
        [evalInnerR(liqTopY * 0.5), liqTopY * 0.5],
        [evalInnerR(liqTopY) * 0.98, liqTopY],
        [0, liqTopY]
    ], 18);
    const liquidMesh = markNamedPart(makeMesh('matcha_liquid', liqGeo, matLiquid, false));
    animGroup.add(liquidMesh);
    liqGeo.dispose();

    // 3. Fluffy dynamic cream dollop layers on top
    const creamGeo = makeLatheProfile([
        [0, liqTopY - 0.005 * S],
        [evalInnerR(liqTopY) * 0.96, liqTopY - 0.005 * S],
        [evalInnerR(liqTopY) * 0.92, liqTopY + 0.012 * S],
        [evalInnerR(liqTopY) * 0.65, liqTopY + 0.024 * S],
        [evalInnerR(liqTopY) * 0.35, liqTopY + 0.028 * S],
        [0, liqTopY + 0.030 * S]
    ], 16);
    const creamMesh = makeMesh('cream_foam', creamGeo, matCream);
    animGroup.add(creamMesh);
    creamGeo.dispose();

    // Decorative swirled cocoa sprinkles or matcha powder on top
    const sprinkleGeo = new THREE.SphereGeometry(0.008 * S, 6, 4);
    const positions = [
        [0.020, 0.008, 0.70],
        [-0.018, -0.015, 0.85],
        [0.010, -0.025, 0.90],
        [-0.025, 0.022, 0.75],
        [0.028, -0.018, 0.80]
    ];
    positions.forEach(([bx, bz, scaleFactor], idx) => {
        const spr = makeMesh(`matcha_sprinkle_${idx + 1}`, sprinkleGeo, matLiquid, false);
        const rTop = evalInnerR(liqTopY) * 0.72;
        spr.position.set(bx * rTop, liqTopY + 0.027 * S, bz * rTop);
        spr.scale.set(scaleFactor, 0.25, scaleFactor);
        animGroup.add(spr);
    });
    sprinkleGeo.dispose();

    // 4. Detailed Floating Ice Cubes (Slightly embedded in cream/liquid to prevent floating gaps)
    const cubeSize = 0.035 * S;
    const iceGeo = bakeConvexEdgeHighlight(makeRoundedBox(cubeSize, cubeSize, cubeSize, 0.008 * S, 1, 2));

    const iceLayouts = [
        { pos: [-0.024 * S, liqTopY + 0.006 * S, 0.018 * S], rot: [0.22, 0.45, -0.15] },
        { pos: [0.026 * S, liqTopY + 0.008 * S, -0.012 * S], rot: [-0.35, 0.12, 0.55] },
        { pos: [-0.008 * S, liqTopY + 0.014 * S, -0.028 * S], rot: [0.10, -0.65, -0.30] },
        { pos: [0.014 * S, liqTopY - 0.012 * S, 0.032 * S], rot: [0.40, 0.25, 0.12] },
        { pos: [-0.028 * S, liqTopY - 0.018 * S, -0.022 * S], rot: [-0.15, 0.50, 0.45] }
    ];

    const activeCubes = Math.min(iceCubeCount, iceLayouts.length);
    for (let i = 0; i < activeCubes; i++) {
        const layout = iceLayouts[i];
        const iceMesh = makeMesh(`ice_cube_${i + 1}`, iceGeo, matIce);
        iceMesh.position.fromArray(layout.pos);
        iceMesh.rotation.fromArray(layout.rot);
        animGroup.add(iceMesh);
    }
    iceGeo.dispose();

    // 5. Candy-Striped Tilted Straw
    const strawAngle = 0.15; // Radians tilt
    const strawLen = 0.28 * S;
    const rStraw = 0.008 * S;

    const strawPoints = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        strawPoints.push([rStraw, t * strawLen]);
    }
    const strawBaseGeo = makeLatheProfile(strawPoints, 12);
    
    // We group the straw parts together inside a tilted parent group for clean rotational alignment
    const strawGroup = new THREE.Group();
    strawGroup.name = 'straw_group';
    strawGroup.position.set(0.015 * S, L.glassThick * 1.5, -0.015 * S);
    strawGroup.rotation.set(0.18, 0.0, -0.12); // Elegant tilt leaning to back-right corner
    animGroup.add(strawGroup);

    const strawBody = makeMesh('straw_base', strawBaseGeo, matStraw);
    strawGroup.add(strawBody);
    strawBaseGeo.dispose();

    // Visual red & white striping overlay cuffs
    const stripeGeo = makeLatheProfile([
        [rStraw + 0.0006 * S, 0],
        [rStraw + 0.0012 * S, 0.006 * S],
        [rStraw + 0.0006 * S, 0.012 * S],
        [rStraw, 0.012 * S]
    ], 10);

    const numStripes = 6;
    for (let i = 0; i < numStripes; i++) {
        const stripe = makeMesh(`straw_stripe_${i + 1}`, stripeGeo, matStrawAccent);
        stripe.position.set(0, 0.04 * S + (i / numStripes) * (strawLen - 0.08 * S), 0);
        stripe.rotation.y = i * 0.45; // Diagonal look
        strawGroup.add(stripe);
    }
    stripeGeo.dispose();

    // Auto Collision & Interactive Sockets setup
    addSocket('pickup_center', animGroup, [0, L.glassH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_matcha_glass', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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