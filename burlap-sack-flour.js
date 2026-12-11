// Asset: burlap_sack_flour | Pack: farm | OpenPoly3D V1.0 Recipe
// Description: A chunky, organic burlap sack bulging with premium flour, tied at the neck, featuring custom rope wraps, stenciled flour mill graphics, and spilled flour mounds at its base.

export const meta = {
    id: 'burlap_sack_flour',
    name: 'Burlap Sack of Flour',
    pack: 'farm',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['destructible_obstacle', 'crafting_ingredient', 'container_loot'],
    sceneTags: ['flour', 'sack', 'bag', 'burlap', 'grain', 'baking', 'farm', 'rustic', 'cozy_artisan_wood'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        weightClass: { type: 'select', group: 'proportion', default: 'medium', options: ['light', 'medium', 'heavy'] },
        hasSpilledFlour: { type: 'boolean', group: 'structure', default: true },
        hasSackPatch: { type: 'boolean', group: 'structure', default: true },
        colorway: { type: 'select', group: 'style', default: 'rustic_jute', options: ['rustic_jute', 'bleached_linen', 'charcoal_hemp'] },
        fullness: { type: 'number', group: 'proportion', default: 0.75, min: 0.55, max: 0.95, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Grain Sack', values: { weightClass: 'medium', hasSpilledFlour: true, hasSackPatch: true, colorway: 'rustic_jute', fullness: 0.75, scale: 1.0 } },
        compact_min: { label: 'Small Flour Pouch', values: { weightClass: 'light', hasSpilledFlour: false, hasSackPatch: false, colorway: 'bleached_linen', fullness: 0.55, scale: 0.85 } },
        grand_max: { label: 'Bulk Bakery Supply', values: { weightClass: 'heavy', hasSpilledFlour: true, hasSackPatch: true, colorway: 'rustic_jute', fullness: 0.95, scale: 1.15 } },
        night_or_state: { label: 'Damp Cellar Bag', values: { weightClass: 'medium', hasSpilledFlour: true, hasSackPatch: true, colorway: 'charcoal_hemp', fullness: 0.80, scale: 1.0 } },
        alt_silhouette: { label: 'Rustic patched sack', values: { weightClass: 'heavy', hasSpilledFlour: false, hasSackPatch: true, colorway: 'rustic_jute', fullness: 0.70, scale: 1.0 } }
    },
    relatedAssets: ['wooden_baking_station', 'heavy_stone_mill', 'artisan_bread_basket', 'farm_grain_silo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options with strict defaults
    const weightClass = pick(options.weightClass, ['light', 'medium', 'heavy'], 'medium');
    const hasSpilledFlour = options.hasSpilledFlour !== undefined ? Boolean(options.hasSpilledFlour) : true;
    const hasSackPatch = options.hasSackPatch !== undefined ? Boolean(options.hasSackPatch) : true;
    const colorway = pick(options.colorway, ['rustic_jute', 'bleached_linen', 'charcoal_hemp'], 'rustic_jute');
    const fullness = clamp(options.fullness, 0.55, 0.95, 0.75);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ weightClass, hasSpilledFlour, hasSackPatch, colorway, fullness, scale: S });

    // Styles & Colors Configuration
    const THEMES = {
        rustic_jute: { burlap: '#C6A983', trim: '#8A6844', cord: '#9C805E', patch: '#AD8D65' },
        bleached_linen: { burlap: '#E2DBC8', trim: '#5A5E6B', cord: '#B2AB98', patch: '#D1C6AF' },
        charcoal_hemp: { burlap: '#4E4D4A', trim: '#8F3F3E', cord: '#74716D', patch: '#3B3B39' }
    };
    const t = THEMES[colorway] || THEMES.rustic_jute;

    // Dimensions derived cleanly from weight classification & fullness parameter
    const baseRadiusMap = { light: 0.16, medium: 0.21, heavy: 0.26 };
    const baseHeightMap = { light: 0.38, medium: 0.52, heavy: 0.65 };
    const rBaseMax = baseRadiusMap[weightClass] * S;
    const sackH = baseHeightMap[weightClass] * S;

    const L = strictLayout({
        S,
        sackH,
        rBase: rBaseMax,
        rBelly: rBaseMax * (1.0 + fullness * 0.28),
        neckY: sackH * 0.76,
        rNeck: rBaseMax * 0.48,
        rCrown: rBaseMax * 0.74,
        patchSize: 0.082 * S
    });

    // Materials definition following PBR roughness standards
    const matBurlap = makeMat('mat_sack_burlap', 'primary_surface', {
        color: t.burlap,
        roughness: 0.88,
        metalness: 0.01,
        microKind: 'cloth',
        normalScale: 1.15
    });

    const matCord = makeMat('mat_sack_rope', 'secondary_trim', {
        color: t.cord,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'leather'
    });

    const matPatch = makeMat('mat_sack_patch', 'cloth_accent', {
        color: t.patch,
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'cloth'
    });

    const matFlour = makeMat('mat_spilled_flour', 'stone_mineral', {
        color: '#FFFDF9',
        roughness: 0.94,
        metalness: 0.0
    });

    // Style Hot-Reload registration
    registerStyleUpdater((applied, { matByName }) => {
        const theme = THEMES[applied.colorway] || THEMES.rustic_jute;
        if (matByName.mat_sack_burlap) matByName.mat_sack_burlap.color.set(theme.burlap);
        if (matByName.mat_sack_rope) matByName.mat_sack_rope.color.set(theme.cord);
        if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(theme.patch);
    });

    // Base sack body using an organic bulged lathe profile
    const bodyGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.90, 0.008 * S],
        [L.rBelly * 0.92, L.neckY * 0.18],
        [L.rBelly, L.neckY * 0.50],
        [L.rBelly * 0.96, L.neckY * 0.82],
        [L.rNeck, L.neckY],
        [L.rCrown * 0.92, L.neckY + (L.sackH - L.neckY) * 0.42],
        [L.rCrown, L.sackH],
        [0, L.sackH]
    ], 18);
    const bodyMesh = markNamedPart(makeMesh('sack_burlap_body', bodyGeo, matBurlap));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Structural neck folds via tapered tubes (ruffle effect above tie-point)
    for (let i = 0; i < 6; i++) {
        const radAngle = (i * Math.PI) / 3;
        const c = Math.cos(radAngle);
        const s = Math.sin(radAngle);

        const foldPts = [
            [c * L.rNeck, L.neckY, s * L.rNeck],
            [c * L.rCrown * 0.82, L.neckY + (L.sackH - L.neckY) * 0.35, s * L.rCrown * 0.82],
            [c * L.rCrown * 1.05, L.sackH, s * L.rCrown * 1.05]
        ];
        const foldGeo = makeTaperedTube(foldPts, [0.012 * S, 0.016 * S, 0.024 * S], 6, 6, { profile: 'round' });
        const foldMesh = makeMesh(`sack_neck_fold_${i + 1}`, foldGeo, matBurlap);
        animGroup.add(foldMesh);
        foldGeo.dispose();
    }

    // Heavy hemp tie ropes wrapped cleanly around the neck cinch
    for (let r = 0; r < 3; r++) {
        const tieOffset = L.neckY - 0.012 * S + (r * 0.008 * S);
        const tieRadius = L.rNeck + 0.006 * S;
        const ropePts = [];
        for (let s = 0; s <= 12; s++) {
            const rotAng = (s * Math.PI) / 6;
            const microOffset = Math.sin(s * 2.5) * 0.002 * S;
            ropePts.push([
                Math.cos(rotAng) * tieRadius,
                tieOffset + microOffset,
                Math.sin(rotAng) * tieRadius
            ]);
        }
        const ropeGeo = makeTaperedTube(ropePts, 0.006 * S, 12, 5, { profile: 'round', closed: true });
        const ropeMesh = makeMesh(`sack_neck_rope_tier_${r + 1}`, ropeGeo, matCord);
        animGroup.add(ropeMesh);
        ropeGeo.dispose();
    }

    // Hanging rope knot details
    const knotPivot = makeMesh('sack_knot_center', new THREE.SphereGeometry(0.014 * S, 8, 6), matCord);
    knotPivot.position.set(L.rNeck + 0.004 * S, L.neckY, 0.010 * S);
    animGroup.add(knotPivot);

    const tailAPts = [
        [0, 0, 0],
        [0.015 * S, -0.040 * S, 0.008 * S],
        [0.022 * S, -0.090 * S, 0.024 * S]
    ];
    const tailAGeo = makeTaperedTube(tailAPts, [0.006 * S, 0.005 * S, 0.003 * S], 6, 4, { profile: 'round' });
    const tailAMesh = makeMesh('sack_knot_tail_a', tailAGeo, matCord);
    knotPivot.add(tailAMesh);
    tailAGeo.dispose();

    const tailBPts = [
        [0, 0, 0],
        [-0.010 * S, -0.052 * S, 0.014 * S],
        [-0.012 * S, -0.095 * S, 0.032 * S]
    ];
    const tailBGeo = makeTaperedTube(tailBPts, [0.006 * S, 0.005 * S, 0.003 * S], 6, 4, { profile: 'round' });
    const tailBMesh = makeMesh('sack_knot_tail_b', tailBGeo, matCord);
    knotPivot.add(tailBMesh);
    tailBGeo.dispose();

    // Flour brand/stencil decal on the front face of the sack
    const stencilDecalMat = makeCanvasDecal('decal_flour_stencil', (ctx, w, h) => {
        ctx.fillStyle = 'rgba(0,0,0,0)';
        ctx.fillRect(0, 0, w, h);

        // Circular frame outline
        ctx.strokeStyle = t.trim;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.32, 0, Math.PI * 2);
        ctx.stroke();

        // Stylized grain sheaf
        ctx.fillStyle = t.trim;
        ctx.font = 'bold 36px Serif';
        ctx.textAlign = 'center';
        ctx.fillText('🌾', w * 0.5, h * 0.44, w * 0.6);

        // Core Brand typography (Strictly bounded with maxWidth)
        ctx.font = 'bold 32px monospace';
        ctx.fillText('RAKYAT', w * 0.5, h * 0.78, w * 0.82);
        ctx.font = 'bold 24px monospace';
        ctx.fillText('FLOUR MILLS', w * 0.5, h * 0.88, w * 0.88);
    }, { width: 256, height: 256, transparent: true, polygonOffset: true });

    mountSurfaceDecal('front_branding_decal', bodyMesh, stencilDecalMat, [0.24 * S, 0.24 * S], {
        face: '+z',
        surfaceOffset: 0.005,
        offsetUV: [0.0, L.neckY * 0.48],
        alignToNormal: true
    });

    // Optional structure-altering patch
    if (hasSackPatch) {
        const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.patchSize, L.patchSize, 0.006 * S, 0.002 * S, 2, 2.5));
        const patchMesh = makeMesh('sack_repair_patch', patchGeo, matPatch);
        // Positioned neatly on the rear right quadrant of the sack
        const pAng = Math.PI * 0.64;
        patchMesh.position.set(Math.cos(pAng) * L.rBelly * 0.95, L.neckY * 0.36, Math.sin(pAng) * L.rBelly * 0.95);
        patchMesh.rotation.set(0.12, -pAng + Math.PI, 0.22);
        animGroup.add(patchMesh);
        patchGeo.dispose();

        // Thick black stitches holding patch edges
        for (let s = 0; s < 4; s++) {
            const sideAng = (s * Math.PI) * 0.5 + 0.15;
            const stitchPts = [
                [-L.patchSize * 0.58, L.patchSize * 0.24, 0.002 * S],
                [-L.patchSize * 0.42, L.patchSize * 0.24, 0.008 * S]
            ];
            const stitchGeo = makeTaperedTube(stitchPts, 0.0025 * S, 4, 3, { profile: 'round' });
            const stitchMesh = makeMesh(`sack_stitch_${s + 1}`, stitchGeo, matCord);
            stitchMesh.rotation.z = sideAng;
            patchMesh.add(stitchMesh);
            stitchGeo.dispose();
        }
    }

    // Secondary spilled flour structures around base
    if (hasSpilledFlour) {
        // Main flat spilled flour sheet on floor
        const mainSpillGeo = makeSmoothBlob(L.rBase * 1.54, { wSeg: 16, hSeg: 12, amp: 0.015 * S, freq: 3.5, scaleY: 0.06 });
        const mainSpill = makeMesh('spilled_flour_base', mainSpillGeo, matFlour, false);
        mainSpill.position.set(0.01 * S, 0.002 * S, 0.02 * S);
        animGroup.add(mainSpill);
        mainSpillGeo.dispose();

        // Additional chunky piled mounds leaning against the sack body
        for (const [mi, mx, mz, ms, mr] of [
            [1, 0.88, 0.24, 1.15, 0.052],
            [2, -0.62, -0.68, 0.85, 0.046],
            [3, 0.12, -0.92, 0.95, 0.048]
        ]) {
            const moundGeo = makeSmoothBlob(mr * S, { wSeg: 10, hSeg: 8, amp: 0.006 * S, freq: 2.5, scaleY: 0.62 });
            const moundMesh = makeMesh(`spilled_flour_mound_${mi}`, moundGeo, matFlour, false);
            moundMesh.position.set(mx * L.rBase * 1.1, 0.01 * S, mz * L.rBase * 1.1);
            moundMesh.scale.setScalar(ms);
            animGroup.add(moundMesh);
            moundGeo.dispose();
        }
    }

    // Interact sockets & standardized prop colliders
    addSocket('loot_drop_site', animGroup, [0, L.neckY, 0], [0, 0, 0], { provides: 'interior_socket' });
    addAutoCollider(animGroup, { name: 'col_sack_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}