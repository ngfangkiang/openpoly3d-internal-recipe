// Asset: red_ketchup_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'red_ketchup_bottle',
    name: 'Red Ketchup Bottle',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'culinary_garnish'],
    sceneTags: ['sauce', 'ketchup', 'condiment', 'diner', 'food', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        fillLevel: { type: 'number', group: 'proportion', default: 0.85, min: 0.30, max: 1.0, step: 0.10 },
        isSqueezed: { type: 'boolean', group: 'structure', default: false },
        hasLabel: { type: 'boolean', group: 'structure', default: true },
        hasDrip: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Tomato Ketchup', values: { fillLevel: 0.85, isSqueezed: false, hasLabel: true, hasDrip: true, scale: 1.0 } },
        compact_min: { label: 'Travel Squeeze Bottle', values: { fillLevel: 0.50, isSqueezed: true, hasLabel: true, hasDrip: false, scale: 0.80 } },
        grand_max: { label: 'Diner Family Bottle', values: { fillLevel: 1.00, isSqueezed: false, hasLabel: true, hasDrip: true, scale: 1.20 } },
        night_or_state: { label: 'Neon Glow Sauce', values: { fillLevel: 0.70, isSqueezed: false, hasLabel: false, hasDrip: true, scale: 1.0 } },
        alt_silhouette: { label: 'Old Vintage Dispenser', values: { fillLevel: 0.90, isSqueezed: false, hasLabel: true, hasDrip: false, scale: 1.05 } }
    },
    relatedAssets: ['yellow_mustard_bottle', 'diner_napkin_dispenser', 'french_fries_basket', 'classic_cheeseburger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, strictLayout, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        mountSurfaceDecal, makeCanvasDecal
    } = K;

    const fillLevel = clamp(options.fillLevel, 0.30, 1.0, 0.85);
    const isSqueezed = options.isSqueezed !== undefined ? Boolean(options.isSqueezed) : false;
    const hasLabel = options.hasLabel !== undefined ? Boolean(options.hasLabel) : true;
    const hasDrip = options.hasDrip !== undefined ? Boolean(options.hasDrip) : true;
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ fillLevel, isSqueezed, hasLabel, hasDrip, scale: S });

    // 60-30-10 palette rules: 60% Cape Red bottle, 30% Cream nozzle/cap/label base, 10% Gold trim details
    const bottleRed = '#C93B4B';
    const creamWhite = '#FFF6E5';
    const goldenYellow = '#D4A24C';
    const darkGray = '#3A414A';

    const L = strictLayout({
        S,
        rBase: 0.082 * S,
        rNeck: 0.032 * S,
        bodyH: 0.28 * S,
        neckH: 0.08 * S,
        capH: 0.06 * S
    });

    // Enforce 5-Tier PBR Roughness Ladder
    const matBottle = makeMat('mat_ketchup_body', 'primary_surface', { color: bottleRed, roughness: 0.35, metalness: 0.05 });
    const matCap = makeMat('mat_ketchup_cap', 'secondary_trim', { color: creamWhite, roughness: 0.48, metalness: 0.02 });
    const matTip = makeMat('mat_ketchup_tip', 'metal_hardware', { color: goldenYellow, roughness: 0.28, metalness: 0.55 });
    const matDrip = makeMat('mat_ketchup_drip', 'organic_skin', { color: '#A62635', roughness: 0.12, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName }) => {
        if (matByName.mat_ketchup_body) {
            matByName.mat_ketchup_body.color.set(applied.isSqueezed ? '#B32D3C' : bottleRed);
        }
    });

    // 1. Build main bottle body shape
    // High-quality Lathe solid utilizing G2 organic rounded proportions with squeeze asymmetry modifier if specified
    const rScaleW = isSqueezed ? 0.82 : 1.0;
    const rScaleD = isSqueezed ? 1.08 : 1.0;

    const bottlePoints = [
        [0, 0],
        [L.rBase * 0.88, 0],
        [L.rBase, L.bodyH * 0.08],
        [L.rBase * 1.02 * rScaleW, L.bodyH * 0.35],
        [L.rBase * 0.96 * rScaleW, L.bodyH * 0.70],
        [L.rNeck * 1.25, L.bodyH * 0.95],
        [L.rNeck, L.bodyH],
        [L.rNeck * 0.94, L.bodyH + L.neckH * 0.80],
        [0, L.bodyH + L.neckH]
    ];

    const bottleGeo = bakeConvexEdgeHighlight(makeLatheProfile(bottlePoints, 20));
    const bottleMesh = markNamedPart(makeMesh('ketchup_bottle_body', bottleGeo, matBottle));
    
    // Scale body slightly to represent squeezed deformation if option is active
    if (isSqueezed) {
        bottleMesh.scale.set(rScaleW, 1.0, rScaleD);
    }
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    // 2. Build Cap (Threaded base structure + nozzle tip)
    const capBasePoints = [
        [0, L.bodyH + L.neckH],
        [L.rNeck * 1.15, L.bodyH + L.neckH],
        [L.rNeck * 1.15, L.bodyH + L.neckH + L.capH * 0.40],
        [L.rNeck * 0.90, L.bodyH + L.neckH + L.capH * 0.50],
        [L.rNeck * 0.50, L.bodyH + L.neckH + L.capH * 0.50],
        [L.rNeck * 0.30, L.bodyH + L.neckH + L.capH]
    ];
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capBasePoints, 16));
    animGroup.add(makeMesh('ketchup_nozzle_cap', capGeo, matCap));
    capGeo.dispose();

    // Golden tip nozzle nozzle opening
    const tipPoints = [
        [0, L.bodyH + L.neckH + L.capH],
        [L.rNeck * 0.28, L.bodyH + L.neckH + L.capH],
        [L.rNeck * 0.12, L.bodyH + L.neckH + L.capH + 0.030 * S],
        [L.rNeck * 0.06, L.bodyH + L.neckH + L.capH + 0.030 * S],
        [0, L.bodyH + L.neckH + L.capH + 0.028 * S]
    ];
    const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile(tipPoints, 12));
    animGroup.add(makeMesh('ketchup_nozzle_tip', tipGeo, matTip));
    tipGeo.dispose();

    // 3. Optional Tomato Drip detail cascading from the nozzle rim down the shoulder
    if (hasDrip) {
        const dripPath = [
            [0.002 * S, L.bodyH + L.neckH + L.capH + 0.015 * S, 0.002 * S],
            [0.012 * S, L.bodyH + L.neckH + L.capH * 0.20, 0.012 * S],
            [L.rNeck * 1.12, L.bodyH + L.neckH * 0.85, L.rNeck * 0.80],
            [L.rBase * 0.72, L.bodyH * 0.90, L.rBase * 0.58],
            [L.rBase * 0.98, L.bodyH * 0.72, L.rBase * 0.78],
            [L.rBase * 1.01 * rScaleW, L.bodyH * 0.54, L.rBase * 0.85]
        ];
        const dripGeo = makeTaperedTube(dripPath, 0.008 * S, 8, 4, { profile: 'drop' });
        animGroup.add(makeMesh('ketchup_dripping_sauce', dripGeo, matDrip));
        dripGeo.dispose();
    }

    // 4. Custom Label Decal (Canvas Decal with retro diner graphics)
    if (hasLabel) {
        const labelWidth = 0.11 * S;
        const labelHeight = 0.09 * S;

        const labelCanvas = makeCanvasDecal('canvas_ketchup_label', 256, 192, (ctx, w, h) => {
            // Rounded background shield
            ctx.fillStyle = creamWhite;
            ctx.beginPath();
            ctx.roundRect(4, 4, w - 8, h - 8, 16);
            ctx.fill();

            // Inner golden border
            ctx.strokeStyle = goldenYellow;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.roundRect(12, 12, w - 24, h - 24, 12);
            ctx.stroke();

            // Tomato red emblem silhouette in center
            ctx.fillStyle = bottleRed;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.44, 28, 0, Math.PI * 2);
            ctx.fill();

            // Gold tomato crown leaf
            ctx.fillStyle = goldenYellow;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.44 - 28);
            ctx.quadraticCurveTo(w * 0.5 - 12, h * 0.44 - 38, w * 0.5, h * 0.44 - 44);
            ctx.quadraticCurveTo(w * 0.5 + 12, h * 0.44 - 38, w * 0.5, h * 0.44 - 28);
            ctx.fill();

            // Styled text layout
            ctx.font = 'bold 22px Helvetica, Arial, sans-serif';
            ctx.fillStyle = darkGray;
            ctx.textAlign = 'center';
            ctx.fillText('RETRO', w * 0.5, h * 0.28, w - 40);

            ctx.font = '900 32px Helvetica, Arial, sans-serif';
            ctx.fillStyle = bottleRed;
            ctx.fillText('TOMATO', w * 0.5, h * 0.72, w - 40);

            ctx.font = 'bold 16px Helvetica, Arial, sans-serif';
            ctx.fillStyle = darkGray;
            ctx.fillText('K E T C H U P', w * 0.5, h * 0.88, w - 40);
        });

        const matLabel = makeMat('mat_label_decal', 'decal_ui', {
            map: labelCanvas,
            roughness: 0.65,
            metalness: 0.05,
            transparent: true
        });

        // Conformed to outer surface of front bottle body
        mountSurfaceDecal('ketchup_label_decal', bottleMesh, matLabel, [labelWidth, labelHeight], {
            face: '+z',
            shape: 'rounded_rect',
            surfaceOffset: 0.005,
            conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ketchup_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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