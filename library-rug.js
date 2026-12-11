// Asset: library_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted heirloom library rug with woven border relief, brass corner weights, optional end-fringe tassels & floor reading nook.
export const meta = {
    id: 'library_rug',
    name: 'Library Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_covering', 'surface_placement', 'cozy_reading_zone'],
    sceneTags: ['rug', 'carpet', 'library', 'study', 'interior', 'furniture', 'woven', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 30, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'emerald_scholar', 'indigo_archive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rugWidth: { type: 'number', group: 'proportion', default: 2.20, min: 1.60, max: 2.80, step: 0.20 },
        hasFringeTassels: { type: 'boolean', group: 'structure', default: true },
        hasReadingCushions: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Heirloom Rug',
            values: { colorway: 'crimson_gold', accentColor: '', rugWidth: 2.20, hasFringeTassels: true, hasReadingCushions: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Study Runner',
            values: { colorway: 'emerald_scholar', accentColor: '', rugWidth: 1.60, hasFringeTassels: false, hasReadingCushions: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Archive Carpet',
            values: { colorway: 'indigo_archive', accentColor: '', rugWidth: 2.80, hasFringeTassels: true, hasReadingCushions: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Candlelit Reading Nook',
            values: { colorway: 'crimson_gold', accentColor: '#FF9E2C', rugWidth: 2.40, hasFringeTassels: true, hasReadingCushions: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Fringed Emerald Carpet',
            values: { colorway: 'emerald_scholar', accentColor: '#00E5FF', rugWidth: 2.00, hasFringeTassels: true, hasReadingCushions: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['reading_armchair', 'library_bookshelf', 'brass_floor_lamp', 'carved_study_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gold', 'emerald_scholar', 'indigo_archive'], 'crimson_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rugWidth = clamp(options.rugWidth, 1.60, 2.80, 2.20);
    const hasFringeTassels = options.hasFringeTassels !== undefined ? Boolean(options.hasFringeTassels) : true;
    const hasReadingCushions = options.hasReadingCushions !== undefined ? Boolean(options.hasReadingCushions) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rugWidth, hasFringeTassels, hasReadingCushions, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_gold: {
            pile: '#8C2634', border: '#D9B675', inner: '#5E1822', pad: '#2C282B',
            fringe: '#EDE0C8', brass: '#D4A24C', cushion: '#345B4D', leather: '#5E3824',
            bookAlt: '#2C466B', pages: '#F5EBD4', glow: '#FF9E2C'
        },
        emerald_scholar: {
            pile: '#235943', border: '#DFC486', inner: '#173C2D', pad: '#262B28',
            fringe: '#F0E5CF', brass: '#CFA04A', cushion: '#9A3741', leather: '#663D26',
            bookAlt: '#7A4C2B', pages: '#F7EED8', glow: '#FFB14A'
        },
        indigo_archive: {
            pile: '#263B66', border: '#D4B882', inner: '#1A2848', pad: '#242730',
            fringe: '#EAE3D2', brass: '#D9AE5B', cushion: '#A85832', leather: '#543425',
            bookAlt: '#6D2E3B', pages: '#F4ECDA', glow: '#FFA73B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rugW = rugWidth * S;
    const rugD = rugWidth * 0.68 * S;
    const padH = 0.010 * S;
    const pileH = 0.022 * S;
    const pileTopY = padH + pileH - 0.003 * S;
    const borderInset = 0.11 * S;
    const borderW = 0.085 * S;
    const borderH = 0.012 * S;
    const cornerSize = 0.16 * S;
    const medOuterR = Math.min(rugW, rugD) * 0.255;
    const medInnerR = medOuterR * 0.68;
    const medOuterH = 0.011 * S;
    const medInnerH = 0.011 * S;
    const medallionTopY = pileTopY + 0.014 * S;
    const cushionX = -rugW * 0.30;
    const cushionZ = -rugD * 0.21;
    const cushionH = 0.125 * S;

    const L = strictLayout({
        S, rugW, rugD, padH, pileH, pileTopY,
        borderInset, borderW, borderH, cornerSize,
        rPiping: 0.011 * S,
        rMedOuter: medOuterR,
        rMedInner: medInnerR,
        medOuterH, medInnerH, medallionTopY,
        fringeLen: 0.11 * S,
        rTassel: 0.012 * S,
        cushionX, cushionZ, cushionH,
        cushionW: 0.44 * S, cushionD: 0.44 * S,
        cushionTopY: pileTopY + cushionH - 0.006 * S,
        rLantern: 0.056 * S,
        lanternH: 0.165 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matPad = makeMat('mat_rug_underpad', 'cloth_accent', {
        color: pal.pad, roughness: 0.92, metalness: 0.0, microKind: 'cloth'
    });
    const matPile = makeMat('mat_rug_pile', 'primary_surface', {
        color: pal.pile, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBorder = makeMat('mat_rug_border', 'secondary_trim', {
        color: pal.border, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket'
    });
    const matInner = makeMat('mat_rug_inner', 'cloth_accent', {
        color: pal.inner, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFringe = makeMat('mat_rug_fringe', 'cloth_accent', {
        color: pal.fringe, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_rug_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCushion = makeMat('mat_rug_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_rug_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
    });
    const matBookAlt = makeMat('mat_rug_book_alt', 'secondary_trim', {
        color: pal.bookAlt, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matPages = makeMat('mat_rug_pages', 'secondary_trim', {
        color: pal.pages, roughness: 0.85, metalness: 0.0
    });
    const matGlass = makeMat('mat_rug_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rug_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_rug_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.inner;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.border;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.border;
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const rOuter = i % 2 === 0 ? rad * 0.74 : rad * 0.52;
            const rInner = rad * 0.24;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
            ctx.lineTo(cx + Math.cos(a + 0.14) * rInner, cy + Math.sin(a + 0.14) * rInner);
            ctx.lineTo(cx + Math.cos(a - 0.14) * rInner, cy + Math.sin(a - 0.14) * rInner);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = pal.pile;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.30, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.fringe;
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.26, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.border;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84, w * 0.016, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = pal.fringe;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, roughness: 0.85, metalness: 0.02, alphaTest: 0.35, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rug_underpad) matByName.mat_rug_underpad.color.set(p.pad);
        if (matByName.mat_rug_pile) matByName.mat_rug_pile.color.set(p.pile);
        if (matByName.mat_rug_border) matByName.mat_rug_border.color.set(p.border);
        if (matByName.mat_rug_inner) matByName.mat_rug_inner.color.set(p.inner);
        if (matByName.mat_rug_fringe) matByName.mat_rug_fringe.color.set(p.fringe);
        if (matByName.mat_rug_brass) matByName.mat_rug_brass.color.set(p.brass);
        if (matByName.mat_rug_cushion) matByName.mat_rug_cushion.color.set(p.cushion);
        if (matByName.mat_rug_leather) matByName.mat_rug_leather.color.set(p.leather);
        if (matByName.mat_rug_book_alt) matByName.mat_rug_book_alt.color.set(p.bookAlt);
        if (matByName.mat_rug_pages) matByName.mat_rug_pages.color.set(p.pages);
        if (matByName.mat_rug_glow) {
            matByName.mat_rug_glow.color.set(g);
            setDayEmissive(matByName.mat_rug_glow, g, 0.22);
            setNightEmissive(matByName.mat_rug_glow, g, 1.65);
        }
    });

    const makeStarPoints = (count, rOut, rIn) => {
        const pts = [];
        for (let i = 0; i < count * 2; i++) {
            const a = (i / (count * 2)) * Math.PI * 2;
            const r = i % 2 === 0 ? rOut : rIn;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const rugBaseGroup = makeGroup('rug_base_group');
    animGroup.add(rugBaseGroup);

    const underpad = markNamedPart(makeMesh(
        'rug_underpad',
        makeRoundedBox(L.rugW - 0.08 * S, L.padH, L.rugD - 0.08 * S, 0.004 * S, 1, 2.5),
        matPad
    ));
    underpad.position.set(0, L.padH * 0.5, 0);
    rugBaseGroup.add(underpad);

    const pileBody = markNamedPart(makeMesh(
        'rug_pile_body',
        makeRoundedBox(L.rugW, L.pileH, L.rugD, 0.010 * S, 2, L.smooth),
        matPile
    ));
    pileBody.position.set(0, L.padH + L.pileH * 0.5 - 0.003 * S, 0);
    rugBaseGroup.add(pileBody);

    const borderY = L.pileTopY + 0.001 * S;
    const borderSpanX = L.rugW - (L.borderInset + L.cornerSize * 0.65) * 2;
    const borderSpanZ = L.rugD - (L.borderInset + L.cornerSize * 0.65) * 2;
    const borderZOff = L.rugD * 0.5 - L.borderInset - L.borderW * 0.5;
    const borderXOff = L.rugW * 0.5 - L.borderInset - L.borderW * 0.5;

    const borderFront = markNamedPart(makeMesh('rug_border_front', makeRoundedBox(borderSpanX, L.borderH, L.borderW, 0.004 * S, 2, 2.5), matBorder));
    borderFront.position.set(0, borderY, borderZOff);
    const borderBack = markNamedPart(makeMesh('rug_border_back', makeRoundedBox(borderSpanX, L.borderH, L.borderW, 0.004 * S, 2, 2.5), matBorder));
    borderBack.position.set(0, borderY, -borderZOff);
    const borderLeft = markNamedPart(makeMesh('rug_border_left', makeRoundedBox(L.borderW, L.borderH, borderSpanZ, 0.004 * S, 2, 2.5), matBorder));
    borderLeft.position.set(borderXOff, borderY, 0);
    const borderRight = markNamedPart(makeMesh('rug_border_right', makeRoundedBox(L.borderW, L.borderH, borderSpanZ, 0.004 * S, 2, 2.5), matBorder));
    borderRight.position.set(-borderXOff, borderY, 0);
    rugBaseGroup.add(borderFront, borderBack, borderLeft, borderRight);

    const halfW = L.rugW * 0.5 - 0.006 * S;
    const halfD = L.rugD * 0.5 - 0.006 * S;
    const pipeY = L.padH + L.pileH * 0.55 - 0.003 * S;
    const pipeSegs = lodSeg(14, 8);
    const pipeRadSegs = lodSeg(8, 6);
    const pipingDefs = [
        ['rug_piping_front', [[-halfW, pipeY, halfD], [0, pipeY, halfD + 0.003 * S], [halfW, pipeY, halfD]]],
        ['rug_piping_back', [[-halfW, pipeY, -halfD], [0, pipeY, -halfD - 0.003 * S], [halfW, pipeY, -halfD]]],
        ['rug_piping_left', [[halfW, pipeY, -halfD], [halfW + 0.003 * S, pipeY, 0], [halfW, pipeY, halfD]]],
        ['rug_piping_right', [[-halfW, pipeY, -halfD], [-halfW - 0.003 * S, pipeY, 0], [-halfW, pipeY, halfD]]]
    ];
    for (const [pName, pts] of pipingDefs) {
        const pipeGeo = makeTaperedTube(pts, L.rPiping, pipeSegs, pipeRadSegs, { profile: 'round', capEnds: true });
        rugBaseGroup.add(markNamedPart(makeMesh(pName, pipeGeo, matBorder)));
    }

    const cornerGeo = makeBeveledExtrude(makeStarPoints(4, L.cornerSize * 0.52, L.cornerSize * 0.36), L.borderH + 0.004 * S, 0.0025 * S, {
        axis: 'y', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 2
    });
    const studGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.017 * S, 0.006 * S], [0.011 * S, 0.012 * S], [0, 0.014 * S]
    ], lodSeg(10, 6));
    const weightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.018 * S, 0.082 * S, 0.006 * S, 2, 2.5));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cm = makeMesh(`rug_corner_medallion_${tag}`, cornerGeo, matInner);
            cm.position.set(sx * borderXOff, L.pileTopY + 0.003 * S, sz * borderZOff);
            const wt = markNamedPart(makeMesh(`rug_corner_weight_${tag}`, weightGeo, matBrass));
            wt.position.set(sx * (L.rugW * 0.5 - 0.052 * S), L.pileTopY + 0.002 * S, sz * (L.rugD * 0.5 - 0.052 * S));
            const st = makeMesh(`rug_corner_stud_${tag}`, studGeo, matBrass);
            st.position.set(sx * (L.rugW * 0.5 - 0.052 * S), L.pileTopY + 0.010 * S, sz * (L.rugD * 0.5 - 0.052 * S));
            rugBaseGroup.add(cm, wt, st);
        }
    }
    cornerGeo.dispose();
    studGeo.dispose();
    weightGeo.dispose();

    const outerMedGeo = makeBeveledExtrude(makeStarPoints(8, L.rMedOuter, L.rMedOuter * 0.78), L.medOuterH, 0.003 * S, {
        axis: 'y', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2
    });
    const outerMed = markNamedPart(makeMesh('rug_center_medallion_outer', outerMedGeo, matBorder));
    outerMed.position.set(0, L.pileTopY + 0.002 * S, 0);
    rugBaseGroup.add(outerMed);

    const innerMedGeo = makeBeveledExtrude(makeStarPoints(8, L.rMedInner, L.rMedInner * 0.88), L.medInnerH, 0.0025 * S, {
        axis: 'y', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 2
    });
    const innerMed = markNamedPart(makeMesh('rug_center_medallion_inner', innerMedGeo, matInner));
    innerMed.position.set(0, L.pileTopY + 0.0085 * S, 0);
    rugBaseGroup.add(innerMed);

    const decalDiameter = L.rMedInner * 1.62;
    mountSurfaceDecal('rug_medallion_decal', innerMed, matMedallionDecal, [decalDiameter, decalDiameter], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: rugBaseGroup
    });

    const pendantPts = [
        [0, -0.095 * S], [0.065 * S, -0.025 * S], [0.095 * S, 0], [0.065 * S, 0.025 * S],
        [0, 0.095 * S], [-0.065 * S, 0.025 * S], [-0.095 * S, 0], [-0.065 * S, -0.025 * S]
    ];
    const pendantGeo = makeBeveledExtrude(pendantPts, 0.010 * S, 0.0025 * S, {
        axis: 'y', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 2
    });
    const pendantOffsetX = Math.min(L.rMedOuter + 0.22 * S, borderXOff - 0.16 * S);
    for (const sx of [-1, 1]) {
        const pend = markNamedPart(makeMesh(`rug_pendant_${sx > 0 ? 'l' : 'r'}`, pendantGeo, matBorder));
        pend.position.set(sx * pendantOffsetX, L.pileTopY + 0.002 * S, 0);
        rugBaseGroup.add(pend);
    }
    pendantGeo.dispose();

    if (hasFringeTassels) {
        const fringeGroup = makeGroup('rug_fringe_group');
        animGroup.add(fringeGroup);
        const tasselCount = 7;
        const usableD = L.rugD - 0.24 * S;
        const fringeBarGeo = makeRoundedBox(0.022 * S, 0.015 * S, L.rugD - 0.10 * S, 0.005 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const bar = markNamedPart(makeMesh(`rug_fringe_bar_${sideTag}`, fringeBarGeo, matFringe));
            bar.position.set(sx * (L.rugW * 0.5 + 0.002 * S), L.padH + 0.006 * S, 0);
            fringeGroup.add(bar);
            for (let i = 0; i < tasselCount; i++) {
                const t = tasselCount > 1 ? i / (tasselCount - 1) - 0.5 : 0;
                const tz = t * usableD;
                const jitterZ = (rand() - 0.5) * 0.014 * S;
                const xStart = sx * (L.rugW * 0.5 - 0.010 * S);
                const xMid = sx * (L.rugW * 0.5 + L.fringeLen * 0.55);
                const xEnd = sx * (L.rugW * 0.5 + L.fringeLen);
                const tasselGeo = makeTaperedTube(
                    [
                        [xStart, L.padH + 0.007 * S, tz],
                        [xMid, 0.010 * S, tz + jitterZ * 0.5],
                        [xEnd, 0.007 * S, tz + jitterZ]
                    ],
                    [L.rTassel * 0.72, L.rTassel * 1.05, L.rTassel * 0.55],
                    lodSeg(8, 5), lodSeg(7, 5),
                    { profile: 'round', capEnds: true }
                );
                fringeGroup.add(makeMesh(`rug_tassel_${sideTag}_${i + 1}`, tasselGeo, matFringe));
            }
        }
        fringeBarGeo.dispose();
    }

    const nookGroup = makeGroup('reading_nook_group');
    if (hasReadingCushions) {
        animGroup.add(nookGroup);
        const cx = L.cushionX, cz = L.cushionZ;
        const cushionY = L.pileTopY + L.cushionH * 0.5 - 0.006 * S;

        const cushionBody = markNamedPart(makeMesh(
            'reading_cushion_body',
            makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.052 * S, 3, 2.2),
            matCushion
        ));
        cushionBody.position.set(cx, cushionY, cz);
        cushionBody.rotation.y = 0.24;
        nookGroup.add(cushionBody);

        const cHalf = L.cushionW * 0.48;
        const seamPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            const rx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * cHalf;
            const rz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72) * cHalf;
            seamPts.push([rx, 0, rz]);
        }
        const cushionPipe = makeMesh(
            'reading_cushion_piping',
            makeTaperedTube(seamPts, 0.010 * S, lodSeg(24, 14), lodSeg(7, 5), { closed: true, profile: 'round' }),
            matBorder
        );
        cushionPipe.position.set(cx, cushionY, cz);
        cushionPipe.rotation.y = 0.24;
        nookGroup.add(cushionPipe);

        const btnGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.004 * S], [0.024 * S, 0.012 * S], [0.014 * S, 0.018 * S], [0, 0.020 * S]
        ], lodSeg(10, 6));
        const cushionBtn = makeMesh('reading_cushion_button', btnGeo, matBrass);
        cushionBtn.position.set(cx, L.cushionTopY - 0.006 * S, cz);
        nookGroup.add(cushionBtn);
        btnGeo.dispose();

        const bx = cx + 0.34 * S, bz = cz + 0.06 * S;
        const b1H = 0.046 * S;
        const book1Cover = markNamedPart(makeMesh('reading_book_bottom', makeRoundedBox(0.22 * S, b1H, 0.16 * S, 0.006 * S, 2, 2.5), matLeather));
        book1Cover.position.set(bx, L.pileTopY + b1H * 0.5 - 0.004 * S, bz);
        book1Cover.rotation.y = -0.18;
        const book1Pages = makeMesh('reading_book_bottom_pages', makeRoundedBox(0.205 * S, b1H * 0.74, 0.148 * S, 0.003 * S, 1, 2.6), matPages);
        book1Pages.position.set(bx + 0.008 * S, L.pileTopY + b1H * 0.5 - 0.004 * S, bz + 0.003 * S);
        book1Pages.rotation.y = -0.18;
        nookGroup.add(book1Cover, book1Pages);

        const b2H = 0.038 * S;
        const b2Y = L.pileTopY + b1H + b2H * 0.5 - 0.006 * S;
        const book2Cover = markNamedPart(makeMesh('reading_book_top', makeRoundedBox(0.185 * S, b2H, 0.135 * S, 0.006 * S, 2, 2.5), matBookAlt));
        book2Cover.position.set(bx - 0.010 * S, b2Y, bz - 0.006 * S);
        book2Cover.rotation.y = 0.14;
        const book2Pages = makeMesh('reading_book_top_pages', makeRoundedBox(0.172 * S, b2H * 0.72, 0.124 * S, 0.003 * S, 1, 2.6), matPages);
        book2Pages.position.set(bx - 0.004 * S, b2Y, bz - 0.004 * S);
        book2Pages.rotation.y = 0.14;
        const book2Clasp = makeMesh('reading_book_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, b2H * 0.78, 0.034 * S, 0.003 * S, 1, 2.6)), matBrass);
        book2Clasp.position.set(bx + 0.080 * S, b2Y, bz - 0.018 * S);
        book2Clasp.rotation.y = 0.14;
        nookGroup.add(book2Cover, book2Pages, book2Clasp);

        const lx = cx + 0.16 * S, lz = cz + 0.30 * S;
        const lBaseY = L.pileTopY - 0.004 * S;
        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 1.05, 0.018 * S], [L.rLantern * 0.88, 0.030 * S], [0, 0.030 * S]
        ], lodSeg(12, 8));
        const lanternBase = markNamedPart(makeMesh('reading_lantern_base', lanternBaseGeo, matBrass));
        lanternBase.position.set(lx, lBaseY, lz);
        nookGroup.add(lanternBase);
        lanternBaseGeo.dispose();

        const glassBotY = lBaseY + 0.026 * S;
        const glassH = L.lanternH * 0.56;
        const glassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.80, 0], [L.rLantern * 0.86, glassH * 0.5], [L.rLantern * 0.76, glassH], [0, glassH]
        ], lodSeg(12, 8));
        const lanternGlass = makeMesh('reading_lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(lx, glassBotY, lz);
        nookGroup.add(lanternGlass);
        glassGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0.010 * S], [0.018 * S, 0.028 * S], [0.009 * S, 0.052 * S], [0, 0.064 * S]
        ], lodSeg(10, 6));
        const lanternFlame = markNamedPart(makeMesh('reading_lantern_flame', flameGeo, matGlow, false));
        lanternFlame.position.set(lx, glassBotY + 0.012 * S, lz);
        nookGroup.add(lanternFlame);
        flameGeo.dispose();

        const capY = glassBotY + glassH - 0.004 * S;
        const capGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.10, 0], [L.rLantern * 0.82, 0.028 * S], [L.rLantern * 0.34, 0.048 * S], [0.014 * S, 0.058 * S], [0, 0.062 * S]
        ], lodSeg(12, 8));
        const lanternCap = markNamedPart(makeMesh('reading_lantern_cap', capGeo, matBrass));
        lanternCap.position.set(lx, capY, lz);
        nookGroup.add(lanternCap);
        capGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const px = lx + Math.cos(a) * L.rLantern * 0.90;
            const pz = lz + Math.sin(a) * L.rLantern * 0.90;
            makeStrutBetween(
                `reading_lantern_post_${i + 1}`,
                [px, lBaseY + 0.018 * S, pz],
                [px, capY + 0.010 * S, pz],
                0.0055 * S, matBrass, { embed: 0.006 * S, radialSeg: 6, parent: nookGroup }
            );
        }

        const handlePts = [];
        for (let i = 0; i <= 8; i++) {
            const a = (i / 8) * Math.PI;
            handlePts.push([lx + Math.cos(a) * 0.036 * S, capY + 0.052 * S + Math.sin(a) * 0.038 * S, lz]);
        }
        const lanternHandle = makeMesh(
            'reading_lantern_handle',
            makeTaperedTube(handlePts, 0.005 * S, lodSeg(10, 6), 6, { profile: 'round', capEnds: true }),
            matBrass
        );
        nookGroup.add(lanternHandle);
    }

    addSocket('tile_center', animGroup, [0, L.medallionTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, 0, L.rugD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(rugBaseGroup, { name: 'col_rug_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasReadingCushions) {
        addAutoCollider(nookGroup, { name: 'col_reading_nook', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}