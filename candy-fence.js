// Asset: candy_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m seamless modular candy-cane & wafer picket fence with swappable finials and icing swag.
// Zero-dependency modular recipe targeting vinyl_chibi commercial diorama quality.

export const meta = {
    id: 'candy_fence',
    name: 'Candy Cane Picket Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['candy', 'fence', 'fairytale', 'boundary', 'modular', 'picket', 'sweet'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'peppermint_classic', options: ['peppermint_classic', 'cotton_pastel', 'gingerbread_caramel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.2, min: 1.0, max: 1.5, step: 0.1 },
        picketCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'lollipop_swirl', options: ['lollipop_swirl', 'peppermint_disc', 'gumdrop_crown'] },
        hasFrostingGarland: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Peppermint Lollipop', values: { colorway: 'peppermint_classic', accentColor: '', fenceHeight: 1.2, picketCount: 5, topTrimStyle: 'lollipop_swirl', hasFrostingGarland: true, nightMode: false } },
        compact_min: { label: 'Low Gumdrop Fence', values: { colorway: 'peppermint_classic', accentColor: '', fenceHeight: 1.0, picketCount: 4, topTrimStyle: 'gumdrop_crown', hasFrostingGarland: false, nightMode: false } },
        grand_max: { label: 'Tall Pastel Parade', values: { colorway: 'cotton_pastel', accentColor: '', fenceHeight: 1.5, picketCount: 6, topTrimStyle: 'lollipop_swirl', hasFrostingGarland: true, nightMode: false } },
        night_or_state: { label: 'Sugar Lantern Night', values: { colorway: 'peppermint_classic', accentColor: '#FF9E2C', fenceHeight: 1.3, picketCount: 5, topTrimStyle: 'peppermint_disc', hasFrostingGarland: true, nightMode: true } },
        alt_silhouette: { label: 'Gingerbread Mint', values: { colorway: 'gingerbread_caramel', accentColor: '#FF3B6B', fenceHeight: 1.4, picketCount: 6, topTrimStyle: 'peppermint_disc', hasFrostingGarland: false, nightMode: false } }
    },
    relatedAssets: ['candy_arch_gate', 'gingerbread_cottage', 'lollipop_street_lamp', 'marshmallow_cobble_path'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['peppermint_classic', 'cotton_pastel', 'gingerbread_caramel'], 'peppermint_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.0, 1.5, 1.2);
    const picketCount = clampInt(options.picketCount, 4, 6, 5);
    const topTrimStyle = pick(options.topTrimStyle, ['lollipop_swirl', 'peppermint_disc', 'gumdrop_crown'], 'lollipop_swirl');
    const hasFrostingGarland = options.hasFrostingGarland !== undefined ? Boolean(options.hasFrostingGarland) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasFrostingGarland, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        peppermint_classic: {
            wafer: '#C88D55', icing: '#FFF6EA', stripe: '#E03E52',
            gumdrop: '#43B88C', brass: '#D9A441', glow: '#FF9E2C'
        },
        cotton_pastel: {
            wafer: '#E4B990', icing: '#FFF5F8', stripe: '#6BC4F0',
            gumdrop: '#F279A8', brass: '#E2B857', glow: '#FFB8E0'
        },
        gingerbread_caramel: {
            wafer: '#9B5F34', icing: '#FCEFD8', stripe: '#3FA36C',
            gumdrop: '#E85C4A', brass: '#D49A3A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.peppermint_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        plinthH: 0.16,
        plinthD: 0.24,
        icingCapH: 0.044,
        icingCapD: 0.272,
        postX: 0.86,
        postW: 0.18,
        postH: fenceHeight - 0.16,
        railH: 0.068,
        railD: 0.068,
        railLowY: 0.34,
        railHighY: fenceHeight - 0.24,
        picketW: 0.092,
        picketD: 0.094,
        picketTopY: fenceHeight - 0.10,
        rPostCollar: 0.108,
        rLollipop: 0.105,
        rGumdrop: 0.088,
        rCane: 0.036,
        rRivet: 0.016,
        rLantern: 0.036
    });

    const smoothVal = Math.min(2.45, Math.max(2.15, roleProfile.smoothness || 2.3));

    const matWafer = makeMat('mat_candy_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cork', aoYRange: [0, L.fenceH]
    });
    const matIcing = makeMat('mat_candy_icing', 'primary_surface', {
        color: pal.icing, roughness: 0.44, metalness: 0.02,
        surfaceFinish: 'satin', aoYRange: [0, L.fenceH]
    });
    const matStripe = makeMat('mat_candy_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.14, metalness: 0.06,
        surfaceFinish: 'glossy', clearcoat: 0.45, clearcoatRoughness: 0.12
    });
    const matGumdrop = makeMat('mat_candy_gumdrop', 'secondary_trim', {
        color: pal.gumdrop, roughness: 0.12, metalness: 0.08,
        surfaceFinish: 'glossy', clearcoat: 0.5, clearcoatRoughness: 0.1
    });
    const matBrass = makeMat('mat_candy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_candy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSwirlDecal = makeCanvasDecal('mat_candy_swirl_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx.fillStyle = pal.icing;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = w * 0.085;
        ctx.lineCap = 'round';
        ctx.beginPath();
        const turns = 2.6;
        const steps = 90;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = t * turns * Math.PI * 2;
            const rad = t * rMax * 0.84;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = pal.gumdrop;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.16, metalness: 0.04 });

    const matCrestDecal = makeCanvasDecal('mat_candy_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.icing;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.roundRect(14, 18, w - 28, h - 36, 28);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const r = i % 2 === 0 ? h * 0.24 : h * 0.11;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.gumdrop;
        for (const dx of [-w * 0.28, w * 0.28]) {
            ctx.beginPath();
            ctx.arc(cx + dx, cy, h * 0.10, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 256, height: 128, roughness: 0.26, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.peppermint_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
        if (matByName.mat_candy_icing) matByName.mat_candy_icing.color.set(p.icing);
        if (matByName.mat_candy_stripe) matByName.mat_candy_stripe.color.set(p.stripe);
        if (matByName.mat_candy_gumdrop) matByName.mat_candy_gumdrop.color.set(p.gumdrop);
        if (matByName.mat_candy_brass) matByName.mat_candy_brass.color.set(p.brass);
        if (matByName.mat_candy_glow) {
            matByName.mat_candy_glow.color.set(g);
            setDayEmissive(matByName.mat_candy_glow, g, 0.25);
            setNightEmissive(matByName.mat_candy_glow, g, 1.55);
        }
    });

    const plinthGeo = makeRoundedBox(L.spanW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
    const plinth = markNamedPart(makeMesh('fence_plinth_base', plinthGeo, matWafer));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    mountSurfaceDecal('plinth_crest_front', plinth, matCrestDecal, [0.30, 0.11], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('plinth_crest_back', plinth, matCrestDecal, [0.30, 0.11], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const icingCapGeo = makeRoundedBox(L.spanW - 0.008, L.icingCapH, L.icingCapD, 0.014, { segments: 2, smoothness: smoothVal });
    const icingCap = markNamedPart(makeMesh('plinth_icing_cap', icingCapGeo, matIcing));
    icingCap.position.set(0, L.plinthH + L.icingCapH * 0.34, 0);
    animGroup.add(icingCap);
    icingCapGeo.dispose();

    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.012, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
    const railLow = markNamedPart(makeMesh('fence_rail_lower', railGeo, matWafer));
    railLow.position.set(0, L.railLowY, 0);
    const railHigh = markNamedPart(makeMesh('fence_rail_upper', railGeo, matWafer));
    railHigh.position.set(0, L.railHighY, 0);
    animGroup.add(railLow, railHigh);
    railGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.024, { segments: 2, smoothness: smoothVal }));
    const baseCollarGeo = makeLatheProfile([
        [0, 0], [L.rPostCollar + 0.006, 0], [L.rPostCollar + 0.004, 0.032],
        [L.rPostCollar - 0.008, 0.056], [0, 0.056]
    ], 14);
    const neckCollarGeo = makeLatheProfile([
        [0, 0], [L.rPostCollar - 0.002, 0], [L.rPostCollar + 0.008, 0.024],
        [L.rPostCollar - 0.004, 0.048], [0, 0.048]
    ], 14);
    const postCapGeo = makeLatheProfile([
        [0, 0], [L.rPostCollar + 0.006, 0], [L.rPostCollar + 0.008, 0.026],
        [L.rPostCollar - 0.014, 0.052], [0, 0.058]
    ], 16);
    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.012], [0, 0.016]
    ], 8);
    const lanternCageGeo = makeLatheProfile([
        [0, 0], [L.rLantern + 0.012, 0], [L.rLantern + 0.016, 0.018],
        [L.rLantern + 0.008, 0.052], [0, 0.058]
    ], 10);
    const lanternCoreGeo = makeSmoothBlob(L.rLantern * 0.88, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.15, seed: 11 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matIcing));
        post.position.set(px, L.plinthH + L.postH * 0.5 - 0.012, 0);
        animGroup.add(post);

        const stripeBand = makeMesh(`post_candy_band_${tag}`, makeRoundedBox(L.postW + 0.018, 0.14, L.postW + 0.018, 0.018, 2, smoothVal), matStripe);
        stripeBand.position.set(px, L.plinthH + L.postH * 0.48, 0);
        animGroup.add(stripeBand);

        const baseCollar = makeMesh(`post_base_collar_${tag}`, baseCollarGeo, matBrass);
        baseCollar.position.set(px, L.plinthH + 0.018, 0);
        const neckCollar = makeMesh(`post_neck_collar_${tag}`, neckCollarGeo, matStripe);
        neckCollar.position.set(px, L.fenceH - 0.072, 0);
        const postCap = markNamedPart(makeMesh(`post_icing_cap_${tag}`, postCapGeo, matIcing));
        postCap.position.set(px, L.fenceH - 0.022, 0);
        animGroup.add(baseCollar, neckCollar, postCap);

        const capTopY = L.fenceH + 0.026;
        if (topTrimStyle === 'lollipop_swirl') {
            const stick = makeMesh(`finial_stick_${tag}`, makeLatheProfile([[0, 0], [0.018, 0], [0.016, 0.078], [0, 0.078]], 10), matBrass);
            stick.position.set(px, capTopY - 0.012, 0);
            const discGeo = makeLatheProfile([
                [0, -0.026], [L.rLollipop * 0.88, -0.026], [L.rLollipop, -0.014],
                [L.rLollipop, 0.014], [L.rLollipop * 0.88, 0.026], [0, 0.026]
            ], 20);
            discGeo.rotateX(Math.PI * 0.5);
            const lollipop = markNamedPart(makeMesh(`finial_lollipop_${tag}`, discGeo, matStripe));
            lollipop.position.set(px, capTopY + 0.056 + L.rLollipop * 0.88, 0);
            animGroup.add(stick, lollipop);
            mountSurfaceDecal(`lollipop_swirl_f_${tag}`, lollipop, matSwirlDecal, [L.rLollipop * 1.72, L.rLollipop * 1.72], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
            mountSurfaceDecal(`lollipop_swirl_b_${tag}`, lollipop, matSwirlDecal, [L.rLollipop * 1.72, L.rLollipop * 1.72], {
                face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
            discGeo.dispose();
        } else if (topTrimStyle === 'peppermint_disc') {
            const pts = [];
            const lobes = 12;
            for (let k = 0; k < lobes * 2; k++) {
                const a = (k / (lobes * 2)) * Math.PI * 2;
                const r = k % 2 === 0 ? L.rLollipop : L.rLollipop * 0.84;
                pts.push([Math.cos(a) * r, Math.sin(a) * r]);
            }
            const mintGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.052, 0.012, { axis: 'z', cornerRadius: 0.008 }));
            const mint = markNamedPart(makeMesh(`finial_peppermint_${tag}`, mintGeo, matIcing));
            mint.position.set(px, capTopY + L.rLollipop * 0.88, 0);
            animGroup.add(mint);
            mountSurfaceDecal(`mint_swirl_f_${tag}`, mint, matSwirlDecal, [L.rLollipop * 1.52, L.rLollipop * 1.52], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
            mountSurfaceDecal(`mint_swirl_b_${tag}`, mint, matSwirlDecal, [L.rLollipop * 1.52, L.rLollipop * 1.52], {
                face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
            mintGeo.dispose();
            const cradle = makeMesh(`finial_cradle_${tag}`, makeRoundedBox(0.088, 0.042, 0.072, 0.010, 1, smoothVal), matBrass);
            cradle.position.set(px, capTopY + 0.008, 0);
            animGroup.add(cradle);
        } else {
            const bezel = makeMesh(`finial_bezel_${tag}`, makeLatheProfile([[0, 0], [L.rGumdrop + 0.012, 0], [L.rGumdrop + 0.008, 0.032], [0, 0.032]], 14), matBrass);
            bezel.position.set(px, capTopY - 0.008, 0);
            const gumGeo = makeLatheProfile([
                [0, 0], [L.rGumdrop, 0], [L.rGumdrop * 0.96, 0.048],
                [L.rGumdrop * 0.72, 0.112], [L.rGumdrop * 0.36, 0.148], [0, 0.158]
            ], 16);
            const gumdrop = markNamedPart(makeMesh(`finial_gumdrop_${tag}`, gumGeo, matGumdrop));
            gumdrop.position.set(px, capTopY + 0.014, 0);
            animGroup.add(bezel, gumdrop);
            gumGeo.dispose();
            const pearlGeo = makeSmoothBlob(0.018, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 5 });
            for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
                const pearl = makeMesh(`finial_pearl_${tag}_${Math.round(ang * 10)}`, pearlGeo, matIcing);
                pearl.position.set(px + Math.cos(ang) * (L.rGumdrop + 0.004), capTopY + 0.022, Math.sin(ang) * (L.rGumdrop + 0.004));
                animGroup.add(pearl);
            }
            pearlGeo.dispose();
        }

        const lanternY = L.fenceH - 0.16;
        const lanternX = px - sgn * (L.postW * 0.5 + 0.032);
        const bracket = makeMesh(`lantern_bracket_${tag}`, makeRoundedBox(0.056, 0.026, 0.034, 0.006, 1, smoothVal), matBrass);
        bracket.position.set(px - sgn * (L.postW * 0.5 + 0.014), lanternY + 0.028, 0);
        const cage = makeMesh(`lantern_cap_${tag}`, lanternCageGeo, matBrass);
        cage.position.set(lanternX, lanternY + 0.004, 0);
        const core = markNamedPart(makeMesh(`sugar_lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
        core.position.set(lanternX, lanternY - 0.016, 0);
        animGroup.add(bracket, cage, core);

        for (const zSgn of [-1, 1]) {
            const zFace = zSgn * (L.postW * 0.5 + 0.002);
            for (const [ri, ry] of [[1, L.railLowY], [2, L.railHighY]]) {
                const rv = makeMesh(`post_rivet_${tag}_${ri}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                rv.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                rv.position.set(px, ry, zFace);
                animGroup.add(rv);
            }
        }
    }
    postGeo.dispose();
    baseCollarGeo.dispose();
    neckCollarGeo.dispose();
    postCapGeo.dispose();
    rivetGeo.dispose();
    lanternCageGeo.dispose();
    lanternCoreGeo.dispose();

    const picketSpan = 1.24;
    const picketH = L.picketTopY - L.plinthH;
    const picketShaftGeo = makeRoundedBox(L.picketW, picketH, L.picketD, 0.018, { segments: 2, smoothness: smoothVal });
    const picketBandGeo = makeRoundedBox(L.picketW + 0.014, 0.082, L.picketD + 0.014, 0.012, { segments: 1, smoothness: smoothVal });
    const picketDomeGeo = makeLatheProfile([
        [0, 0], [L.picketW * 0.52, 0], [L.picketW * 0.48, 0.048], [L.picketW * 0.24, 0.088], [0, 0.098]
    ], 12);
    const caneHookGeo = makeTaperedTube([
        [0, -0.02, 0], [0, 0.06, 0], [0.018, 0.118, 0],
        [0.056, 0.132, 0], [0.086, 0.104, 0], [0.090, 0.054, 0]
    ], [L.rCane, L.rCane, L.rCane * 0.98, L.rCane * 0.96, L.rCane * 0.94, L.rCane * 0.92], 14, 10, { capEnds: true });

    for (let i = 0; i < picketCount; i++) {
        const u = picketCount === 1 ? 0.5 : i / (picketCount - 1);
        const x = -picketSpan * 0.5 + u * picketSpan;
        const microTilt = (rand() - 0.5) * 0.032;
        const isCane = i % 2 === 1;

        const shaft = markNamedPart(makeMesh(`candy_picket_${i + 1}`, picketShaftGeo, isCane ? matIcing : matWafer));
        shaft.position.set(x, L.plinthH + picketH * 0.5 - 0.010, 0);
        shaft.rotation.z = microTilt;
        animGroup.add(shaft);

        const band = makeMesh(`picket_band_${i + 1}`, picketBandGeo, isCane ? matStripe : matIcing);
        band.position.set(x, L.plinthH + picketH * 0.54, 0);
        band.rotation.z = microTilt;
        animGroup.add(band);

        if (isCane) {
            const hook = makeMesh(`picket_cane_hook_${i + 1}`, caneHookGeo, matStripe);
            hook.position.set(x, L.picketTopY - 0.022, 0);
            if (x > 0) hook.rotation.y = Math.PI;
            animGroup.add(hook);
        } else {
            const dome = makeMesh(`picket_dome_tip_${i + 1}`, picketDomeGeo, matGumdrop);
            dome.position.set(x, L.picketTopY - 0.016, 0);
            dome.rotation.z = microTilt;
            animGroup.add(dome);
        }
    }
    picketShaftGeo.dispose();
    picketBandGeo.dispose();
    picketDomeGeo.dispose();
    caneHookGeo.dispose();

    const sprinkleGeo = makeRoundedBox(0.052, 0.020, 0.024, 0.008, 1, 2.2);
    const sprinklePositions = [
        [-0.52, 0.082], [-0.18, -0.078], [0.16, 0.084], [0.54, -0.080]
    ];
    for (let i = 0; i < sprinklePositions.length; i++) {
        const sp = makeMesh(`plinth_sprinkle_${i + 1}`, sprinkleGeo, i % 2 === 0 ? matStripe : matGumdrop);
        sp.position.set(sprinklePositions[i][0], L.plinthH + L.icingCapH * 0.72, sprinklePositions[i][1]);
        sp.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(sp);
    }
    sprinkleGeo.dispose();

    if (hasFrostingGarland) {
        const swagYTop = L.railHighY + 0.036;
        const swagSag = 0.14;
        const beadGeo = makeSmoothBlob(0.034, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 0.92, seed: 19 });
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const zOff = zSgn * 0.088;
            const pts = [];
            for (let s = 0; s <= 8; s++) {
                const t = s / 8;
                const gx = -L.postX + 0.075 + t * ((L.postX - 0.075) * 2);
                const sag = Math.sin(t * Math.PI) * swagSag;
                pts.push([gx, swagYTop - sag, zOff]);
            }
            const swagGeo = makeTaperedTube(pts, [0.020, 0.026, 0.030, 0.026, 0.020], 18, 8, { capEnds: true });
            const swag = markNamedPart(makeMesh(`frosting_garland_${zTag}`, swagGeo, matIcing));
            animGroup.add(swag);
            swagGeo.dispose();

            for (const [bi, frac] of [[1, 0.25], [2, 0.50], [3, 0.75]]) {
                const bx = -L.postX + 0.075 + frac * ((L.postX - 0.075) * 2);
                const by = swagYTop - Math.sin(frac * Math.PI) * swagSag - 0.008;
                const bead = makeMesh(`garland_gumdrop_${zTag}_${bi}`, beadGeo, bi === 2 ? matStripe : matGumdrop);
                bead.position.set(bx, by, zOff + zSgn * 0.018);
                animGroup.add(bead);
            }
        }
        beadGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_candy_fence', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}