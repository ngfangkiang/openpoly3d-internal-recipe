// Asset: bath_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Plush tufted spa bath rug with 3 silhouette shapes, woven chenille relief, braided fringe & optional spa accents.

export const meta = {
    id: 'bath_rug',
    name: 'Plush Bath Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_textile', 'surface_placement', 'spa_decor'],
    sceneTags: ['bath_rug', 'bathroom', 'rug', 'mat', 'interior', 'spa', 'cozy', 'textile', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 30, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spa_sage', options: ['spa_sage', 'coastal_blue', 'terracotta_cream'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.95, min: 0.70, max: 1.25, step: 0.05 },
        rugShape: { type: 'select', group: 'structure', default: 'rounded_rect', options: ['rounded_rect', 'oval_spa', 'arch_tufted'] },
        hasFringeTassels: { type: 'boolean', group: 'structure', default: true },
        hasSpaAccents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sage Spa Bath Rug',
            values: { colorway: 'spa_sage', widthSpan: 0.95, rugShape: 'rounded_rect', hasFringeTassels: true, hasSpaAccents: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Coastal Mat',
            values: { colorway: 'coastal_blue', widthSpan: 0.72, rugShape: 'rounded_rect', hasFringeTassels: false, hasSpaAccents: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Oval Spa Runner',
            values: { colorway: 'terracotta_cream', widthSpan: 1.20, rugShape: 'oval_spa', hasFringeTassels: true, hasSpaAccents: true, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Evening Candlelight Spa',
            values: { colorway: 'spa_sage', widthSpan: 0.95, rugShape: 'arch_tufted', hasFringeTassels: true, hasSpaAccents: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimal Arch Mat',
            values: { colorway: 'coastal_blue', widthSpan: 1.05, rugShape: 'arch_tufted', hasFringeTassels: false, hasSpaAccents: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['bath_towel_rack', 'ceramic_bathtub', 'bathroom_vanity_sink', 'woven_laundry_hamper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spa_sage', 'coastal_blue', 'terracotta_cream'], 'spa_sage');
    const widthSpan = clamp(options.widthSpan, 0.70, 1.25, 0.95);
    const rugShape = pick(options.rugShape, ['rounded_rect', 'oval_spa', 'arch_tufted'], 'rounded_rect');
    const hasFringeTassels = options.hasFringeTassels !== undefined ? Boolean(options.hasFringeTassels) : true;
    const hasSpaAccents = options.hasSpaAccents !== undefined ? Boolean(options.hasSpaAccents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, rugShape, hasFringeTassels, hasSpaAccents, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        spa_sage: {
            pile: '#88A692',
            tuft: '#E8EFE6',
            piping: '#5C7866',
            backing: '#4A524C',
            wood: '#A6754B',
            brass: '#D4A24C',
            ceramic: '#F5EFE4',
            soap: '#E9C9A8',
            glass: '#F7D294',
            glow: '#FF9E2C'
        },
        coastal_blue: {
            pile: '#6D9DC5',
            tuft: '#EEF5FB',
            piping: '#436A8F',
            backing: '#3F4B57',
            wood: '#B5895A',
            brass: '#C8D2DC',
            ceramic: '#FFFFFF',
            soap: '#9ED8DB',
            glass: '#A9DEF9',
            glow: '#FFD166'
        },
        terracotta_cream: {
            pile: '#D27D5E',
            tuft: '#FFF6E5',
            piping: '#9E4F38',
            backing: '#57463F',
            wood: '#8C5A34',
            brass: '#D4A24C',
            ceramic: '#FBF3E4',
            soap: '#E8B4A0',
            glass: '#F6BD60',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spa_sage;

    const L = strictLayout({
        S,
        rugW: widthSpan * S,
        rugD: clamp(widthSpan * 0.64, 0.48, 0.78, 0.60) * S,
        backingH: 0.008 * S,
        pileH: 0.032 * S,
        cornerRad: 0.085 * S,
        rPiping: 0.011 * S,
        rInnerTuft: 0.0085 * S,
        rRidge: 0.0075 * S,
        rFringe: 0.0055 * S,
        fringeLen: 0.085 * S,
        rRivet: 0.007 * S,
        coasterW: 0.16 * S,
        coasterD: 0.11 * S,
        coasterH: 0.014 * S,
        rDish: 0.044 * S,
        rVotive: 0.028 * S,
        votiveH: 0.056 * S
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.60, 2.25);

    const matBacking = makeMat('mat_rug_backing', 'secondary_trim', {
        color: pal.backing, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoMode: 'warm'
    });
    const matPile = makeMat('mat_rug_pile', 'primary_surface', {
        color: pal.pile, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matTuft = makeMat('mat_rug_tuft', 'cloth_accent', {
        color: pal.tuft, roughness: 0.86, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matPiping = makeMat('mat_rug_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWood = makeMat('mat_rug_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_rug_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_rug_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matSoap = makeMat('mat_rug_soap', 'organic_skin', {
        color: pal.soap, roughness: 0.44, metalness: 0.02, surfaceFinish: 'satin'
    });
    const matGlass = makeMat('mat_rug_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rug_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matWeaveDecal = makeCanvasDecal('mat_rug_weave_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 250, 240, 0.58)';
        ctx.lineWidth = 7;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = 'rgba(255, 250, 240, 0.34)';
        ctx.lineWidth = 4;
        ctx.strokeRect(42, 42, w - 84, h - 84);

        const rows = 10;
        const cols = 14;
        const padX = 64;
        const padY = 64;
        const stepX = (w - padX * 2) / cols;
        const stepY = (h - padY * 2) / rows;
        for (let r = 0; r <= rows; r++) {
            const cy = padY + r * stepY;
            ctx.beginPath();
            for (let c = 0; c <= cols; c++) {
                const cx = padX + c * stepX;
                const dy = (c % 2 === 0 ? -1 : 1) * (stepY * 0.22);
                if (c === 0) ctx.moveTo(cx, cy + dy);
                else ctx.lineTo(cx, cy + dy);
            }
            ctx.strokeStyle = r % 2 === 0 ? 'rgba(255, 248, 236, 0.44)' : 'rgba(20, 34, 28, 0.16)';
            ctx.lineWidth = r % 2 === 0 ? 5 : 3;
            ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(255, 248, 236, 0.65)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.5, w * 0.22, h * 0.18, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 248, 236, 0.52)';
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const px = w * 0.5 + Math.cos(ang) * w * 0.12;
            const py = h * 0.5 + Math.sin(ang) * h * 0.095;
            ctx.beginPath();
            ctx.arc(px, py, 7, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, roughness: 0.88, metalness: 0.0, alphaTest: 0.08, transparent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spa_sage;
        if (matByName.mat_rug_backing) matByName.mat_rug_backing.color.set(p.backing);
        if (matByName.mat_rug_pile) matByName.mat_rug_pile.color.set(p.pile);
        if (matByName.mat_rug_tuft) matByName.mat_rug_tuft.color.set(p.tuft);
        if (matByName.mat_rug_piping) matByName.mat_rug_piping.color.set(p.piping);
        if (matByName.mat_rug_wood) matByName.mat_rug_wood.color.set(p.wood);
        if (matByName.mat_rug_brass) matByName.mat_rug_brass.color.set(p.brass);
        if (matByName.mat_rug_ceramic) matByName.mat_rug_ceramic.color.set(p.ceramic);
        if (matByName.mat_rug_soap) matByName.mat_rug_soap.color.set(p.soap);
        if (matByName.mat_rug_glass) matByName.mat_rug_glass.color.set(p.glass);
        if (matByName.mat_rug_glow) {
            matByName.mat_rug_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_rug_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_rug_glow, p.glow, 1.65);
        }
    });

    const buildContour2D = (w, d, shapeKind, segCount = 32) => {
        const hw = w * 0.5;
        const hd = d * 0.5;
        const pts = [];
        if (shapeKind === 'oval_spa') {
            for (let i = 0; i < segCount; i++) {
                const a = (i / segCount) * Math.PI * 2;
                pts.push([Math.cos(a) * hw, Math.sin(a) * hd]);
            }
            return pts;
        }
        if (shapeKind === 'arch_tufted') {
            const straightZ = -hd;
            const springZ = 0.04 * d;
            const archR = hd - springZ;
            const cr = Math.min(0.06 * S, hw * 0.25, hd * 0.25);
            pts.push([-hw + cr, straightZ]);
            pts.push([hw - cr, straightZ]);
            pts.push([hw, straightZ + cr]);
            pts.push([hw, springZ]);
            const arcSteps = Math.max(14, Math.floor(segCount * 0.6));
            for (let i = 1; i < arcSteps; i++) {
                const a = (i / arcSteps) * Math.PI;
                pts.push([Math.cos(a) * hw, springZ + Math.sin(a) * archR]);
            }
            pts.push([-hw, springZ]);
            pts.push([-hw, straightZ + cr]);
            return pts;
        }
        const cr = Math.min(L.cornerRad, hw * 0.35, hd * 0.35);
        const cornerSegs = 4;
        const corners = [
            [hw - cr, hd - cr, 0, Math.PI * 0.5],
            [-hw + cr, hd - cr, Math.PI * 0.5, Math.PI],
            [-hw + cr, -hd + cr, Math.PI, Math.PI * 1.5],
            [hw - cr, -hd + cr, Math.PI * 1.5, Math.PI * 2]
        ];
        for (const [cx, cz, a0, a1] of corners) {
            for (let i = 0; i <= cornerSegs; i++) {
                const a = a0 + (i / cornerSegs) * (a1 - a0);
                pts.push([cx + Math.cos(a) * cr, cz + Math.sin(a) * cr]);
            }
        }
        return pts;
    };

    const makeSlabGeo = (w, h, d, bevel, shapeKind) => {
        if (shapeKind === 'rounded_rect') {
            return makeRoundedBox(w, h, d, Math.min(bevel, h * 0.45), 2, smoothVal);
        }
        const contour = buildContour2D(w, d, shapeKind, 32);
        const effBevel = Math.min(bevel, h * 0.36);
        const coreDepth = Math.max(0.003 * S, h - effBevel * 2);
        return makeBeveledExtrude(contour, coreDepth, effBevel, {
            axis: 'y', bevelDepth: effBevel, bevelSegments: 2, smoothBevel: true
        });
    };

    const backingGeo = makeSlabGeo(L.rugW - 0.022 * S, L.backingH, L.rugD - 0.022 * S, 0.003 * S, rugShape);
    backingGeo.computeBoundingBox();
    const backingMesh = markNamedPart(makeMesh('rug_nonslip_backing', backingGeo, matBacking));
    backingMesh.position.set(0, -backingGeo.boundingBox.min.y, 0);
    const backingTopY = backingMesh.position.y + backingGeo.boundingBox.max.y;
    animGroup.add(backingMesh);

    const coreGeo = makeSlabGeo(L.rugW, L.pileH, L.rugD, 0.011 * S, rugShape);
    coreGeo.computeBoundingBox();
    const coreMesh = markNamedPart(makeMesh('rug_plush_core', coreGeo, matPile));
    coreMesh.position.set(0, backingTopY - 0.002 * S - coreGeo.boundingBox.min.y, 0);
    const pileTopY = coreMesh.position.y + coreGeo.boundingBox.max.y;
    animGroup.add(coreMesh);

    const outerPts2D = buildContour2D(L.rugW - 0.018 * S, L.rugD - 0.018 * S, rugShape, 36);
    const outerPts3D = outerPts2D.map(([x, z]) => [x, pileTopY - 0.002 * S, z]);
    const pipingMesh = markNamedPart(makeMesh(
        'rug_border_piping',
        makeTaperedTube(outerPts3D, L.rPiping, 36, 8, { closed: true, profile: 'round' }),
        matPiping
    ));
    animGroup.add(pipingMesh);

    const innerPts2D = buildContour2D(L.rugW - 0.16 * S, L.rugD - 0.14 * S, rugShape, 32);
    const innerPts3D = innerPts2D.map(([x, z]) => [x, pileTopY + 0.0025 * S, z]);
    const innerFrameMesh = markNamedPart(makeMesh(
        'rug_inner_tuft_frame',
        makeTaperedTube(innerPts3D, L.rInnerTuft, 32, 8, { closed: true, profile: 'round' }),
        matTuft
    ));
    animGroup.add(innerFrameMesh);

    const ridgeCount = 6;
    const ridgeHalfW = (L.rugW - 0.24 * S) * 0.5;
    const ridgeSpanZ = (L.rugD - 0.22 * S);
    for (let i = 0; i < ridgeCount; i++) {
        const u = ridgeCount === 1 ? 0 : (i / (ridgeCount - 1)) * 2 - 1;
        const zBase = u * (ridgeSpanZ * 0.44);
        const spanScale = rugShape === 'oval_spa'
            ? Math.sqrt(Math.max(0.28, 1 - u * u * 0.72))
            : (rugShape === 'arch_tufted' && u > 0.15 ? Math.sqrt(Math.max(0.32, 1 - u * u * 0.65)) : 1.0);
        const halfLen = ridgeHalfW * spanScale;
        const rPts = [];
        const samples = 9;
        for (let k = 0; k < samples; k++) {
            const t = (k / (samples - 1)) * 2 - 1;
            const waveZ = Math.sin(t * Math.PI * 2 + i * 0.85) * 0.012 * S;
            const crownY = pileTopY + 0.0015 * S + (1 - t * t) * 0.0025 * S;
            rPts.push([t * halfLen, crownY, zBase + waveZ]);
        }
        const ridgeMat = i % 2 === 0 ? matTuft : matPiping;
        const ridgeMesh = makeMesh(
            `rug_tuft_ridge_${i}`,
            makeTaperedTube(rPts, [L.rRidge * 0.72, L.rRidge, L.rRidge * 0.72], 14, 6, { profile: 'round' }),
            ridgeMat
        );
        animGroup.add(ridgeMesh);
    }

    const puffAnchors = [
        [0.36, 0.32], [-0.36, 0.32], [0.36, -0.32], [-0.36, -0.32],
        [0.42, 0.0], [-0.42, 0.0], [0.0, 0.38], [0.0, -0.38]
    ];
    for (const [idx, [fx, fz]] of puffAnchors.entries()) {
        const px = fx * (L.rugW - 0.08 * S);
        const pz = fz * (L.rugD - 0.08 * S);
        const puffGeo = makeSmoothBlob(0.015 * S, {
            wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 31 + idx * 7
        });
        const puffMesh = makeMesh(`rug_chenille_puff_${idx}`, puffGeo, idx % 2 === 0 ? matTuft : matPile);
        puffMesh.position.set(px, pileTopY + 0.001 * S, pz);
        puffMesh.rotation.y = (rand() - 0.5) * 0.5;
        animGroup.add(puffMesh);
    }

    const decalW = (L.rugW - 0.20 * S) * 0.92;
    const decalD = (L.rugD - 0.18 * S) * 0.92;
    mountSurfaceDecal('rug_weave_decal', coreMesh, matWeaveDecal, [decalW, decalD], {
        face: '+y',
        shape: rugShape === 'oval_spa' ? 'circle' : 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const tagX = -L.rugW * 0.36;
    const tagZ = rugShape === 'oval_spa' ? L.rugD * 0.28 : L.rugD * 0.42;
    const brandTag = markNamedPart(makeMesh(
        'rug_brand_tag',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.008 * S, 0.036 * S, 0.003 * S, 1, 2.5)),
        matWood
    ));
    brandTag.position.set(tagX, pileTopY + 0.003 * S, tagZ);
    brandTag.rotation.y = 0.14;
    animGroup.add(brandTag);

    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet * 0.95, 0.003 * S], [L.rRivet * 0.55, 0.0055 * S], [0, 0.006 * S]
    ], 10);
    const tagRivet = markNamedPart(makeMesh('rug_tag_brass_rivet', rivetGeo, matBrass));
    tagRivet.position.set(tagX - 0.020 * S, pileTopY + 0.006 * S, tagZ + 0.002 * S);
    animGroup.add(tagRivet);
    rivetGeo.dispose();

    for (const sgn of [-1, 1]) {
        const stitch = makeMesh(
            `rug_tag_stitch_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.012 * S, 0.004 * S, 0.004 * S, 0.0015 * S, 1, 2.4),
            matTuft
        );
        stitch.position.set(tagX + 0.018 * S, pileTopY + 0.007 * S, tagZ + sgn * 0.008 * S);
        stitch.rotation.y = 0.14;
        animGroup.add(stitch);
    }

    const rearGripBar = markNamedPart(makeMesh(
        'rug_rear_grip_trim',
        makeRoundedBox(L.rugW * 0.42, 0.009 * S, 0.022 * S, 0.003 * S, 1, 2.5),
        matPiping
    ));
    rearGripBar.position.set(0, pileTopY - 0.003 * S, -L.rugD * 0.46);
    const rearHemTab = makeMesh(
        'rug_rear_care_tab',
        makeRoundedBox(0.056 * S, 0.007 * S, 0.028 * S, 0.003 * S, 1, 2.5),
        matTuft
    );
    rearHemTab.position.set(L.rugW * 0.22, pileTopY + 0.002 * S, -L.rugD * 0.43);
    rearHemTab.rotation.y = -0.06;
    animGroup.add(rearGripBar, rearHemTab);

    if (hasFringeTassels) {
        const cordsPerSide = 6;
        const zRange = rugShape === 'oval_spa' ? L.rugD * 0.30 : L.rugD * 0.38;
        const tasselCapGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.011 * S, 0.008 * S], [0.006 * S, 0.018 * S], [0, 0.020 * S]
        ], 8);
        const tasselCollarGeo = makeLatheProfile([
            [0, 0], [0.0075 * S, 0], [0.0075 * S, 0.005 * S], [0, 0.005 * S]
        ], 8);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            for (let i = 0; i < cordsPerSide; i++) {
                const u = cordsPerSide === 1 ? 0 : (i / (cordsPerSide - 1)) * 2 - 1;
                const cz = u * zRange;
                const edgeInset = rugShape === 'oval_spa'
                    ? (1 - Math.sqrt(Math.max(0.25, 1 - u * u * 0.55))) * (L.rugW * 0.5)
                    : 0;
                const xStart = sx * (L.rugW * 0.5 - edgeInset - 0.018 * S);
                const splayZ = (rand() - 0.5) * 0.014 * S;
                const cordLen = L.fringeLen * (0.90 + rand() * 0.18);
                const fPts = [
                    [xStart, backingTopY + L.pileH * 0.42, cz],
                    [xStart + sx * (cordLen * 0.45), backingTopY + 0.008 * S, cz + splayZ * 0.5],
                    [xStart + sx * cordLen, 0.0065 * S, cz + splayZ]
                ];
                const cordMesh = makeMesh(
                    `rug_fringe_cord_${sideTag}_${i}`,
                    makeTaperedTube(fPts, [L.rFringe * 0.9, L.rFringe, L.rFringe * 0.8], 6, 5, { profile: 'round' }),
                    i % 2 === 0 ? matTuft : matPiping
                );
                animGroup.add(cordMesh);

                if (i === 0 || i === cordsPerSide - 1) {
                    const cTag = i === 0 ? 'b' : 'f';
                    const tx = xStart + sx * (cordLen + 0.006 * S);
                    const tz = cz + splayZ;
                    const tasselMesh = markNamedPart(makeMesh(`rug_corner_tassel_${sideTag}_${cTag}`, tasselCapGeo, matTuft));
                    tasselMesh.position.set(tx, 0.011 * S, tz);
                    tasselMesh.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                    const collarMesh = makeMesh(`rug_tassel_collar_${sideTag}_${cTag}`, tasselCollarGeo, matBrass);
                    collarMesh.position.set(xStart + sx * (cordLen - 0.006 * S), 0.0085 * S, tz);
                    collarMesh.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                    animGroup.add(tasselMesh, collarMesh);
                }
            }
        }
        tasselCapGeo.dispose();
        tasselCollarGeo.dispose();
    }

    if (hasSpaAccents) {
        const trayX = L.rugW * 0.28;
        const trayZ = -L.rugD * 0.18;
        const trayYaw = -0.18;

        const coasterBase = markNamedPart(makeMesh(
            'spa_wood_coaster',
            bakeConvexEdgeHighlight(makeRoundedBox(L.coasterW, L.coasterH, L.coasterD, 0.005 * S, 2, 2.5)),
            matWood
        ));
        coasterBase.position.set(trayX, pileTopY + L.coasterH * 0.5 - 0.003 * S, trayZ);
        coasterBase.rotation.y = trayYaw;
        animGroup.add(coasterBase);

        const coasterTopY = coasterBase.position.y + L.coasterH * 0.5;
        for (let s = -1; s <= 1; s++) {
            const slat = makeMesh(
                `spa_coaster_slat_${s + 1}`,
                makeRoundedBox(L.coasterW - 0.018 * S, 0.005 * S, 0.018 * S, 0.002 * S, 1, 2.4),
                matWood
            );
            const offZ = s * 0.028 * S;
            slat.position.set(
                trayX + Math.sin(trayYaw) * offZ,
                coasterTopY + 0.0015 * S,
                trayZ + Math.cos(trayYaw) * offZ
            );
            slat.rotation.y = trayYaw;
            animGroup.add(slat);
        }

        const dishOffX = -0.036 * S;
        const dishX = trayX + Math.cos(trayYaw) * dishOffX;
        const dishZ = trayZ - Math.sin(trayYaw) * dishOffX;
        const dishGeo = makeLatheProfile([
            [0, 0],
            [L.rDish * 0.72, 0],
            [L.rDish, 0.008 * S],
            [L.rDish * 0.96, 0.015 * S],
            [L.rDish * 0.80, 0.014 * S],
            [L.rDish * 0.60, 0.006 * S],
            [0, 0.005 * S]
        ], 14);
        const dishMesh = markNamedPart(makeMesh('spa_ceramic_dish', dishGeo, matCeramic));
        dishMesh.position.set(dishX, coasterTopY + 0.002 * S, dishZ);
        animGroup.add(dishMesh);
        dishGeo.dispose();

        const soapBar = markNamedPart(makeMesh(
            'spa_artisan_soap',
            makeRoundedBox(0.056 * S, 0.018 * S, 0.036 * S, 0.007 * S, 2, 2.25),
            matSoap
        ));
        soapBar.position.set(dishX, coasterTopY + 0.015 * S, dishZ);
        soapBar.rotation.set(0.04, trayYaw + 0.32, -0.05);
        animGroup.add(soapBar);

        const votOffX = 0.042 * S;
        const votX = trayX + Math.cos(trayYaw) * votOffX;
        const votZ = trayZ - Math.sin(trayYaw) * votOffX;
        const votBaseGeo = makeLatheProfile([
            [0, 0], [L.rVotive * 0.95, 0], [L.rVotive, 0.008 * S], [0, 0.008 * S]
        ], 12);
        const votBase = markNamedPart(makeMesh('spa_votive_base', votBaseGeo, matBrass));
        votBase.position.set(votX, coasterTopY + 0.002 * S, votZ);
        animGroup.add(votBase);
        votBaseGeo.dispose();

        const votGlassGeo = makeLatheProfile([
            [0, 0.006 * S],
            [L.rVotive * 0.86, 0.006 * S],
            [L.rVotive * 0.96, L.votiveH],
            [L.rVotive * 0.84, L.votiveH],
            [L.rVotive * 0.74, 0.012 * S],
            [0, 0.012 * S]
        ], 14);
        const votGlass = markNamedPart(makeMesh('spa_votive_glass', votGlassGeo, matGlass, false));
        votGlass.position.set(votX, coasterTopY + 0.002 * S, votZ);
        animGroup.add(votGlass);
        votGlassGeo.dispose();

        const votRimGeo = makeLatheProfile([
            [L.rVotive * 0.84, 0], [L.rVotive * 0.99, 0], [L.rVotive * 0.99, 0.005 * S], [L.rVotive * 0.84, 0.005 * S], [L.rVotive * 0.84, 0]
        ], 14);
        const votRim = makeMesh('spa_votive_rim', votRimGeo, matBrass);
        votRim.position.set(votX, coasterTopY + L.votiveH - 0.001 * S, votZ);
        animGroup.add(votRim);
        votRimGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0.006 * S], [0.007 * S, 0.016 * S], [0.002 * S, 0.024 * S], [0, 0.026 * S]
        ], 10);
        const votFlame = markNamedPart(makeMesh('spa_votive_core', flameGeo, matGlow, false));
        votFlame.position.set(votX, coasterTopY + 0.016 * S, votZ);
        animGroup.add(votFlame);
        flameGeo.dispose();
    }

    addSocket('top_stack', animGroup, [0, pileTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_bath_rug_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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