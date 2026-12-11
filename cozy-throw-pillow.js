// Asset: cozy_throw_pillow | Pack: interior | OpenPoly3D V1.0 Recipe
// Plush vinyl-chibi throw pillow with perimeter piping, woven center sash, rear brass zipper, and modular tufts & corner tassels.
// Knobs: colorway, accentColor, pillowWidth, hasCornerTassels, hasCenterTuft, nightMode, scale.

export const meta = {
    id: 'cozy_throw_pillow',
    name: 'Cozy Throw Pillow',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['soft_cushion', 'interior_decor', 'surface_placement'],
    sceneTags: ['pillow', 'cushion', 'interior', 'furniture', 'fabric', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'linen_terracotta', options: ['linen_terracotta', 'velvet_sage', 'nordic_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillowWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.76, step: 0.02 },
        hasCornerTassels: { type: 'boolean', group: 'structure', default: true },
        hasCenterTuft: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Tassel Pillow', values: { colorway: 'linen_terracotta', accentColor: '', pillowWidth: 0.56, hasCornerTassels: true, hasCenterTuft: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Square Cushion', values: { colorway: 'velvet_sage', accentColor: '', pillowWidth: 0.44, hasCornerTassels: false, hasCenterTuft: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Plush Wide Bed Pillow', values: { colorway: 'linen_terracotta', accentColor: '#D4A24C', pillowWidth: 0.74, hasCornerTassels: true, hasCenterTuft: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Fireside Cushion', values: { colorway: 'velvet_sage', accentColor: '#FF9E2C', pillowWidth: 0.58, hasCornerTassels: true, hasCenterTuft: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Tufted Lumbar', values: { colorway: 'nordic_indigo', accentColor: '#00E5FF', pillowWidth: 0.68, hasCornerTassels: false, hasCenterTuft: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_lounge_sofa', 'artisan_wooden_bed', 'woven_floor_rug', 'nordic_bedside_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeBeveledExtrude, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['linen_terracotta', 'velvet_sage', 'nordic_indigo'], 'linen_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillowWidth = clamp(options.pillowWidth, 0.42, 0.76, 0.56);
    const hasCornerTassels = options.hasCornerTassels !== undefined ? Boolean(options.hasCornerTassels) : true;
    const hasCenterTuft = options.hasCenterTuft !== undefined ? Boolean(options.hasCenterTuft) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, pillowWidth, hasCornerTassels, hasCenterTuft, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        linen_terracotta: { cloth: '#D87A56', sash: '#FFF6E5', piping: '#9E4B32', brass: '#D4A24C', pearl: '#F8EFE2', tag: '#E6D6BE', glow: '#FF9E2C', motif: '#7A3824' },
        velvet_sage: { cloth: '#5F8D73', sash: '#F2EAD9', piping: '#3A5E4B', brass: '#D4A24C', pearl: '#EEF4EF', tag: '#DDD4C0', glow: '#FFB84D', motif: '#2C493A' },
        nordic_indigo: { cloth: '#3B5C8C', sash: '#EEF3F9', piping: '#243A5E', brass: '#C4CDD8', pearl: '#F2F6FB', tag: '#D6DFEA', glow: '#00E5FF', motif: '#1B2D4A' }
    };
    const pal = PALETTES[colorway] || PALETTES.linen_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const w = pillowWidth * S;
    const d = 0.48 * S;
    const h = 0.22 * S;
    const L = strictLayout({
        S, w, d, h,
        halfW: w * 0.5,
        halfD: d * 0.5,
        halfH: h * 0.5,
        rEdge: Math.min(h * 0.45, d * 0.34),
        rLobe: 0.088 * S,
        rPiping: 0.011 * S,
        sashW: Math.min(0.115 * S, w * 0.24),
        sashThick: 0.010 * S,
        rStripe: 0.006 * S,
        rTuft: 0.026 * S,
        rTassel: 0.024 * S,
        decalD: Math.min(w * 0.44, d * 0.46)
    });

    const matCloth = makeMat('mat_pillow_cloth', 'primary_surface', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matSash = makeMat('mat_pillow_sash', 'cloth_accent', {
        color: pal.sash, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPiping = makeMat('mat_pillow_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.78, metalness: 0.03, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_pillow_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPearl = makeMat('mat_pillow_pearl', 'secondary_trim', {
        color: pal.pearl, roughness: 0.14, metalness: 0.10, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matTag = makeMat('mat_pillow_tag', 'cloth_accent', {
        color: pal.tag, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_pillow_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matEmbroidery = makeCanvasDecal('mat_pillow_embroidery', (ctx, cw, ch) => {
        const cx = cw * 0.5, cy = ch * 0.5, rad = cw * 0.45;
        ctx.clearRect(0, 0, cw, ch);
        ctx.strokeStyle = pal.sash;
        ctx.lineWidth = 10;
        ctx.setLineDash([14, 10]);
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.strokeStyle = pal.motif;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx + Math.cos(a) * rad * 0.52, cy + Math.sin(a) * rad * 0.52);
            ctx.rotate(a);
            ctx.fillStyle = i % 2 === 0 ? pal.sash : pal.brass;
            ctx.beginPath();
            ctx.ellipse(0, 0, rad * 0.17, rad * 0.075, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = pal.motif;
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('COZY HOME', cx, cy + rad * 0.34, cw * 0.58);
    }, {
        size: 512, clipCircle: true, roughness: 0.78, metalness: 0.02,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: nightMode ? 0.35 : 0.0, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.linen_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillow_cloth) matByName.mat_pillow_cloth.color.set(p.cloth);
        if (matByName.mat_pillow_sash) matByName.mat_pillow_sash.color.set(p.sash);
        if (matByName.mat_pillow_piping) matByName.mat_pillow_piping.color.set(p.piping);
        if (matByName.mat_pillow_brass) matByName.mat_pillow_brass.color.set(p.brass);
        if (matByName.mat_pillow_pearl) matByName.mat_pillow_pearl.color.set(p.pearl);
        if (matByName.mat_pillow_tag) matByName.mat_pillow_tag.color.set(p.tag);
        if (matByName.mat_pillow_glow) {
            matByName.mat_pillow_glow.color.set(g);
            setDayEmissive(matByName.mat_pillow_glow, g, 0.18);
            setNightEmissive(matByName.mat_pillow_glow, g, 1.45);
        }
        if (matByName.mat_pillow_embroidery) {
            setDayEmissive(matByName.mat_pillow_embroidery, '#000000', 0.0);
            setNightEmissive(matByName.mat_pillow_embroidery, g, 0.35);
        }
    });

    // Primary: plump G2 superellipse pillow core + 4 sculpted corner lobes
    const coreGeo = makeRoundedBox(L.w, L.h, L.d, L.rEdge, { segments: 3, smoothness: 2.15 });
    const coreMesh = markNamedPart(makeMesh('pillow_core_body', coreGeo, matCloth));
    coreMesh.position.set(0, L.halfH, 0);
    animGroup.add(coreMesh);

    const corners = [
        { tag: 'fl', sx: 1, sz: 1 },
        { tag: 'fr', sx: -1, sz: 1 },
        { tag: 'bl', sx: 1, sz: -1 },
        { tag: 'br', sx: -1, sz: -1 }
    ];
    for (let i = 0; i < corners.length; i++) {
        const { tag, sx, sz } = corners[i];
        const lobeGeo = makeSmoothBlob(L.rLobe, {
            wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0,
            scaleX: 1.04, scaleY: 0.66, scaleZ: 1.04, seed: 101 + i * 17
        });
        const lobe = markNamedPart(makeMesh(`pillow_lobe_${tag}`, lobeGeo, matCloth));
        lobe.position.set(sx * (L.halfW - L.rLobe * 0.62), L.halfH, sz * (L.halfD - L.rLobe * 0.62));
        lobe.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(lobe);
    }

    // Secondary: continuous perimeter welting piping cord hugging the mid-seam
    const pipePts = [];
    const pipeN = 28;
    const expPipe = 2 / 2.25;
    for (let i = 0; i < pipeN; i++) {
        const a = (i / pipeN) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        const px = Math.sign(ca) * Math.pow(Math.abs(ca), expPipe) * (L.halfW + L.rPiping * 0.25);
        const pz = Math.sign(sa) * Math.pow(Math.abs(sa), expPipe) * (L.halfD + L.rPiping * 0.25);
        pipePts.push([px, L.halfH, pz]);
    }
    const pipeGeo = makeTaperedTube(pipePts, L.rPiping, 36, 8, { closed: true, profile: 'round' });
    const pipeMesh = markNamedPart(makeMesh('pillow_piping_cord', pipeGeo, matPiping));
    animGroup.add(pipeMesh);

    // Secondary: woven vertical center sash + twin flanking accent stripes (full 360 wrap for front, top, back, bottom)
    const expWrap = 2 / 2.20;
    const buildWrapLoop = (xPos, rad, pad, aspectVal, profileKind) => {
        const pts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            const py = L.halfH + Math.sign(sa) * Math.pow(Math.abs(sa), expWrap) * (L.halfH + pad);
            const pz = Math.sign(ca) * Math.pow(Math.abs(ca), expWrap) * (L.halfD + pad);
            pts.push([xPos, py, pz]);
        }
        return makeTaperedTube(pts, rad, 32, 6, {
            closed: true, profile: profileKind, aspect: aspectVal, normalHint: [1, 0, 0]
        });
    };
    const sashMesh = markNamedPart(makeMesh(
        'pillow_woven_sash_center',
        buildWrapLoop(0, L.sashThick * 0.5, 0.005 * S, (L.sashW * 0.5) / (L.sashThick * 0.5), 'strap'),
        matSash
    ));
    animGroup.add(sashMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripeX = sgn * (L.sashW * 0.66 + 0.012 * S);
        const stripe = markNamedPart(makeMesh(
            `pillow_stripe_trim_${tag}`,
            buildWrapLoop(stripeX, L.rStripe, 0.006 * S, 1.35, 'strap'),
            matPiping
        ));
        animGroup.add(stripe);
    }

    // Secondary: 4 corner whipstitch seam wraps
    for (const { tag, sx, sz } of corners) {
        const cx = sx * (L.halfW - 0.022 * S);
        const cz = sz * (L.halfD - 0.022 * S);
        const stitchPts = [
            [cx - sx * 0.018 * S, L.halfH + 0.030 * S, cz - sz * 0.018 * S],
            [cx + sx * 0.018 * S, L.halfH + 0.014 * S, cz + sz * 0.018 * S],
            [cx + sx * 0.022 * S, L.halfH, cz + sz * 0.022 * S],
            [cx + sx * 0.018 * S, L.halfH - 0.014 * S, cz + sz * 0.018 * S],
            [cx - sx * 0.018 * S, L.halfH - 0.030 * S, cz - sz * 0.018 * S]
        ];
        const stitch = makeMesh(`pillow_corner_stitch_${tag}`, makeTaperedTube(stitchPts, 0.0065 * S, 10, 6), matSash);
        animGroup.add(stitch);
    }

    // Secondary: rear (-Z) concealed zipper assembly & asymmetric woven care tag for back-3/4 richness
    const zipW = L.w * 0.44;
    const zipZ = -L.halfD - 0.003 * S;
    const zipTrack = markNamedPart(makeMesh('pillow_zipper_track', makeRoundedBox(zipW, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matPiping));
    zipTrack.position.set(0, L.halfH, zipZ);
    animGroup.add(zipTrack);

    for (const sgn of [-1, 1]) {
        const stop = makeMesh(`pillow_zipper_stop_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4)), matBrass);
        stop.position.set(sgn * (zipW * 0.5 - 0.006 * S), L.halfH, zipZ - 0.002 * S);
        animGroup.add(stop);
    }

    const sliderX = zipW * 0.24;
    const zipSlider = markNamedPart(makeMesh('pillow_zipper_slider', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.4)), matBrass));
    zipSlider.position.set(sliderX, L.halfH, zipZ - 0.006 * S);
    const pullGeo = makeBeveledExtrude([
        [-0.007 * S, 0], [0.007 * S, 0], [0.011 * S, -0.026 * S], [0, -0.036 * S], [-0.011 * S, -0.026 * S]
    ], 0.006 * S, 0.002 * S, { cornerRadius: 0.003 * S });
    const zipPull = markNamedPart(makeMesh('pillow_zipper_pull', bakeConvexEdgeHighlight(pullGeo), matBrass));
    zipPull.position.set(sliderX, L.halfH - 0.004 * S, zipZ - 0.015 * S);
    zipPull.rotation.set(0.24, 0, -0.14);
    animGroup.add(zipSlider, zipPull);

    const tagX = -L.halfW * 0.54;
    const careTag = markNamedPart(makeMesh('pillow_care_tag', makeRoundedBox(0.044 * S, 0.006 * S, 0.036 * S, 0.0025 * S, 1, 2.5), matTag));
    careTag.position.set(tagX, L.halfH, -L.halfD - 0.011 * S);
    careTag.rotation.set(0.10, 0.14 + (rand() - 0.5) * 0.06, -0.08);
    animGroup.add(careTag);

    const rivetGeo = makeLatheProfile([[0, 0], [0.0075 * S, 0], [0.0075 * S, 0.004 * S], [0.0045 * S, 0.008 * S], [0, 0.0085 * S]], 8);
    for (const sgn of [-1, 1]) {
        const riv = makeMesh(`pillow_brass_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        riv.position.set(tagX + sgn * 0.013 * S, L.halfH + 0.002 * S, -L.halfD - 0.006 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Tertiary: top embroidered medallion decal + 4 localized luminous star beads
    mountSurfaceDecal('pillow_top_embroidery', coreMesh, matEmbroidery, [L.decalD, L.decalD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    const beadGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.003 * S], [0.008 * S, 0.011 * S], [0, 0.014 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const bx = Math.cos(a) * L.decalD * 0.42;
        const bz = Math.sin(a) * L.decalD * 0.42;
        const starBead = makeMesh(`pillow_star_bead_${i}`, beadGeo, matGlow);
        starBead.position.set(bx, L.h - 0.012 * S, bz);
        animGroup.add(starBead);
    }
    beadGeo.dispose();

    // Conditional Structure 1: Center Tufted Buttons + Radial Pleat Creases (Top & Bottom)
    if (hasCenterTuft) {
        const ringGeo = makeLatheProfile([
            [0, 0], [L.rTuft * 1.28, 0], [L.rTuft * 1.32, 0.008 * S],
            [L.rTuft * 0.96, 0.014 * S], [0, 0.012 * S]
        ], 14);
        const btnGeo = makeLatheProfile([
            [0, 0], [L.rTuft * 0.88, 0.002 * S], [L.rTuft * 0.98, 0.012 * S],
            [L.rTuft * 0.72, 0.022 * S], [0, 0.025 * S]
        ], 14);

        for (const sideY of [1, -1]) {
            const sTag = sideY > 0 ? 'top' : 'bot';
            const baseY = sideY > 0 ? L.h - 0.014 * S : 0.014 * S;
            const ring = markNamedPart(makeMesh(`pillow_tuft_ring_${sTag}`, ringGeo, matBrass));
            ring.position.set(0, baseY, 0);
            if (sideY < 0) ring.rotation.x = Math.PI;
            const btn = markNamedPart(makeMesh(`pillow_tuft_btn_${sTag}`, btnGeo, matPearl));
            btn.position.set(0, baseY + sideY * 0.004 * S, 0);
            if (sideY < 0) btn.rotation.x = Math.PI;
            animGroup.add(ring, btn);

            for (let k = 0; k < 4; k++) {
                const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
                const ca = Math.cos(a), sa = Math.sin(a);
                const pleatPts = [
                    [ca * L.rTuft * 0.7, baseY + sideY * 0.006 * S, sa * L.rTuft * 0.7],
                    [ca * L.decalD * 0.34, baseY + sideY * 0.011 * S, sa * L.decalD * 0.34],
                    [ca * L.decalD * 0.62, baseY - sideY * 0.004 * S, sa * L.decalD * 0.62]
                ];
                const pleat = makeMesh(`pillow_pleat_${sTag}_${k}`, makeTaperedTube(pleatPts, [0.007 * S, 0.006 * S, 0.003 * S], 8, 6), matPiping);
                animGroup.add(pleat);
            }
        }
        ringGeo.dispose();
        btnGeo.dispose();
    }

    // Conditional Structure 2: 4 Handcrafted Corner Tassels (Cord + Brass Ferrule + Flared Skirt + End Bead)
    if (hasCornerTassels) {
        const ferruleGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.013 * S, 0.012 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]
        ], 10);
        const skirtGeo = makeLatheProfile([
            [0, 0], [L.rTassel * 0.45, 0], [L.rTassel * 0.78, 0.022 * S],
            [L.rTassel * 1.05, 0.058 * S], [L.rTassel * 0.92, 0.068 * S], [0, 0.064 * S]
        ], 12);
        const knotGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0.004 * S], [0.014 * S, 0.014 * S], [0.009 * S, 0.022 * S], [0, 0.024 * S]
        ], 10);

        for (const { tag, sx, sz } of corners) {
            const dx = sx * 0.7071, dz = sz * 0.7071;
            const ax = sx * (L.halfW - 0.014 * S);
            const az = sz * (L.halfD - 0.014 * S);
            const tipX = ax + dx * 0.056 * S;
            const tipY = L.halfH - 0.028 * S;
            const tipZ = az + dz * 0.056 * S;

            const cordPts = [
                [ax - dx * 0.016 * S, L.halfH, az - dz * 0.016 * S],
                [ax + dx * 0.026 * S, L.halfH - 0.004 * S, az + dz * 0.026 * S],
                [tipX, tipY, tipZ]
            ];
            const cord = markNamedPart(makeMesh(`pillow_tassel_cord_${tag}`, makeTaperedTube(cordPts, 0.0065 * S, 8, 6), matPiping));
            animGroup.add(cord);

            const yaw = Math.atan2(dx, dz);
            const pitch = 1.18 + (rand() - 0.5) * 0.12;

            const knot = makeMesh(`pillow_tassel_knot_${tag}`, knotGeo, matPearl);
            knot.position.set(tipX, tipY, tipZ);
            knot.rotation.set(pitch, yaw, 0, 'YXZ');

            const fer = makeMesh(`pillow_tassel_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(tipX + dx * 0.014 * S, tipY - 0.008 * S, tipZ + dz * 0.014 * S);
            fer.rotation.set(pitch, yaw, 0, 'YXZ');

            const skirt = markNamedPart(makeMesh(`pillow_tassel_skirt_${tag}`, skirtGeo, matSash));
            skirt.position.set(tipX + dx * 0.028 * S, tipY - 0.015 * S, tipZ + dz * 0.028 * S);
            skirt.rotation.set(pitch + 0.08, yaw, 0, 'YXZ');

            animGroup.add(knot, fer, skirt);
        }
        ferruleGeo.dispose();
        skirtGeo.dispose();
        knotGeo.dispose();
    }

    addSocket('top_stack', animGroup, [0, L.h, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, L.h * 0.96, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_pillow_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}