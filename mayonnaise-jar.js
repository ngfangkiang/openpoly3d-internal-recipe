// Asset: mayonnaise_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A chubby, stylized mayonnaise jar with a ridged plastic cap, cozy blue neck ribbon, and a retro chibi "MAYO" label.

export const meta = {
    id: 'mayonnaise_jar',
    name: 'Chubby Mayonnaise Jar',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['sauce', 'condiment', 'mayo', 'food', 'loot', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'uncommon', 'rare'] },
        brandColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.85, min: 0.50, max: 0.95, step: 0.05 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Classic Mayo', values: { rarity: 'common', brandColor: '', fillRatio: 0.85, hasRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Garlic Mayo', values: { rarity: 'uncommon', brandColor: '#D4A24C', fillRatio: 0.70, hasRibbon: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Family Pack Mayo', values: { rarity: 'rare', brandColor: '#FF3B6B', fillRatio: 0.92, hasRibbon: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glowing Bioluminescent Mayo', values: { rarity: 'rare', brandColor: '#00E5FF', fillRatio: 0.80, hasRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spicy Chili Mayo', values: { rarity: 'uncommon', brandColor: '#C93B4B', fillRatio: 0.60, hasRibbon: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_honey_pot', 'chibi_burger_combo', 'golden_vinyl_ranger', 'cozy_wooden_barrel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare'], 'common');
    const brandColor = typeof options.brandColor === 'string' ? options.brandColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.50, 0.95, 0.85);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, brandColor, fillRatio, hasRibbon, nightMode, scale: S });

    // Master Palettes supporting cozy vinyl, organic skin, and high metal gloss
    const PALETTES = {
        common: { lid: '#2F6FD6', ribbon: '#C93B4B', liquid: '#FFF6E5' },
        uncommon: { lid: '#D4A24C', ribbon: '#3B8C5A', liquid: '#FFFDF0' },
        rare: { lid: '#EEF5FB', ribbon: '#9C6B3F', liquid: '#FFFCEB' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const lidHex = resolveHex(brandColor, pal.lid);

    const L = strictLayout({
        S,
        rBelly: 0.13 * S,
        bodyH: 0.22 * S,
        neckH: 0.05 * S,
        rNeck: 0.09 * S,
        capH: 0.04 * S
    });

    // Material setups keeping precise roughness ladder contrast
    const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
        color: '#EEF5FB',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matMayo = makeMat('mat_mayo_fill', 'organic_skin', {
        color: pal.liquid,
        roughness: 0.65,
        metalness: 0.0,
        surfaceFinish: 'satin',
        aoMode: 'warm',
        aoAxis: 'radial_y',
        dayEmissive: nightMode ? pal.liquid : '#000000',
        dayEmissiveIntensity: nightMode ? 0.30 : 0.0,
        nightEmissive: nightMode ? pal.liquid : '#000000',
        nightEmissiveIntensity: nightMode ? 1.10 : 0.0,
        nightUseAccent: true
    });

    const matCap = makeMat('mat_jar_cap', 'primary_surface', {
        color: lidHex,
        roughness: 0.32,
        metalness: 0.06,
        surfaceFinish: 'glossy'
    });

    const matRibbon = makeMat('mat_jar_ribbon', 'cloth_accent', {
        color: pal.ribbon,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });

    // Retro "MAYO" graphic label via Canvas Decal
    const decalMat = makeCanvasDecal('mayo_label_decal', (ctx, w, h) => {
        // Redraw retro badge backing
        ctx.fillStyle = '#FFFDF0';
        ctx.fillRect(0, 0, w, h);
        
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(16, 16, w - 32, h - 32);

        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(24, 24, w - 48, 64);

        // Core text layout
        ctx.font = 'bold 64px monospace';
        ctx.fillStyle = '#FFFDF0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUPER', w * 0.5, 56, w - 64);

        ctx.font = 'black 120px sans-serif';
        ctx.fillStyle = '#2F6FD6';
        ctx.fillText('MAYO', w * 0.5, h * 0.54, w - 48);

        ctx.font = 'bold 36px sans-serif';
        ctx.fillStyle = '#9C6B3F';
        ctx.fillText('Chubby & Creamy', w * 0.5, h * 0.82, w - 64);
    }, { width: 512, height: 512, roughness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const brand = rHex(applied.brandColor, p.lid);
        if (matByName.mat_jar_cap) matByName.mat_jar_cap.color.set(brand);
        if (matByName.mat_jar_ribbon) matByName.mat_jar_ribbon.color.set(p.ribbon);
        if (matByName.mat_mayo_fill) {
            if (applied.nightMode) {
                setDayEmissive(matByName.mat_mayo_fill, p.liquid, 0.30);
                setNightEmissive(matByName.mat_mayo_fill, p.liquid, 1.10);
            } else {
                setDayEmissive(matByName.mat_mayo_fill, '#000000', 0);
                setNightEmissive(matByName.mat_mayo_fill, '#000000', 0);
            }
        }
    });

    const evalOuterR = (y) => {
        if (y < 0.02 * S) {
            return L.rBelly * 0.80; // slightly tapered base
        }
        if (y > L.bodyH) {
            return L.rNeck;
        }
        return L.rBelly; // straight sturdy cylindrical body
    };

    // 1. Primary Glass Jar Silhouette (Watertight Profile)
    const glassGeo = makeLatheProfile([
        [0, 0], [L.rBelly * 0.75, 0], [L.rBelly * 0.95, 0.02 * S], [L.rBelly, 0.04 * S],
        [L.rBelly, L.bodyH * 0.88], [L.rNeck * 1.12, L.bodyH], [L.rNeck, L.bodyH + L.neckH],
        [L.rNeck * 1.05, L.bodyH + L.neckH], [L.rNeck * 0.92, L.bodyH + L.neckH], [0, L.bodyH + L.neckH]
    ], 20);
    const glassMesh = makeMesh('jar_outer_glass', glassGeo, matGlass, false);
    animGroup.add(markNamedPart(glassMesh));
    glassGeo.dispose();

    // 2. Interior Creamy Mayo Filling
    const fillH = L.bodyH * fillRatio;
    const mayoGeo = makeLatheProfile([
        [0, 0.01 * S], [L.rBelly * 0.70, 0.01 * S], [L.rBelly * 0.96, 0.02 * S], [L.rBelly * 0.97, fillH * 0.90],
        [evalOuterR(fillH) * 0.97, fillH], [0, fillH]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('jar_mayo_filling', mayoGeo, matMayo, false)));
    mayoGeo.dispose();

    // 3. Ribbed Plastic Cap (Screw Cap)
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.95, L.bodyH + L.neckH - 0.005 * S], [L.rNeck * 1.10, L.bodyH + L.neckH],
        [L.rNeck * 1.10, L.bodyH + L.neckH + L.capH], [0, L.bodyH + L.neckH + L.capH]
    ], 18));
    const capMesh = makeMesh('jar_plastic_cap', capGeo, matCap);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Ribbed vertical grooves on the plastic lid cap
    const ribGeo = new THREE.BoxGeometry(0.006 * S, L.capH * 0.85, 0.008 * S);
    for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const rib = makeMesh(`cap_rib_${i + 1}`, ribGeo, matCap);
        rib.position.set(Math.cos(a) * L.rNeck * 1.09, L.bodyH + L.neckH + L.capH * 0.5, Math.sin(a) * L.rNeck * 1.09);
        rib.rotation.y = -a;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Tiny trapped oil bubbles inside mayo jar
    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, by, bz, bs] of [
        [1, 0.045, 0.45, 0.035, 1.0],
        [2, -0.050, 0.65, -0.042, 0.80],
        [3, 0.022, 0.78, -0.055, 0.70],
        [4, -0.038, 0.28, 0.052, 0.90]
    ]) {
        const bub = makeMesh(`mayo_bubble_${bi}`, bubbleGeo, matMayo, false);
        bub.position.set(bx * S, Math.min(fillH - 0.02 * S, L.bodyH * by), bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // 5. Ribbon and Decal Label
    if (hasRibbon) {
        // Neck Ribbon collar
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNeck * 0.98, L.bodyH + 0.005 * S], [L.rNeck * 1.15, L.bodyH + 0.010 * S],
            [L.rNeck * 1.15, L.bodyH + L.neckH - 0.005 * S], [L.rNeck * 0.98, L.bodyH + L.neckH]
        ], 14));
        animGroup.add(makeMesh('jar_neck_ribbon', collarGeo, matRibbon));
        collarGeo.dispose();

        // Charming hanging ribbon tails
        const tailPts = [
            [L.rNeck * 1.08, L.bodyH + L.neckH * 0.5, 0.02 * S],
            [L.rNeck * 1.18, L.bodyH * 0.85, 0.04 * S],
            [L.rNeck * 1.25, L.bodyH * 0.65, 0.05 * S]
        ];
        const leftTailGeo = makeTaperedTube(tailPts, 0.008 * S, 8, 4, { profile: 'ribbon' });
        const leftTail = makeMesh('jar_ribbon_tail_l', leftTailGeo, matRibbon);
        leftTail.position.set(-0.01 * S, 0, 0);
        animGroup.add(leftTail);
        leftTailGeo.dispose();
    }

    // High fidelity retro sticker placement
    mountSurfaceDecal('mayo_sticker', glassMesh, decalMat, [0.15 * S, 0.12 * S], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.003,
        conformToSurface: 'auto'
    });

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_jar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}