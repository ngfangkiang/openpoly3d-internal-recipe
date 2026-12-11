// Asset: library_floor_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Ornate woven Persian library floor rug with layered borders, knotted fringe, and reading nook props.

export const meta = {
    id: 'library_floor_rug',
    name: 'Library Floor Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_decor', 'surface_placement', 'cozy_reading_zone'],
    sceneTags: ['rug', 'carpet', 'library', 'interior', 'furniture', 'fabric', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'emerald_study', 'sapphire_archive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.60, max: 2.80, step: 0.20 },
        hasTasselFringe: { type: 'boolean', group: 'structure', default: true },
        hasReadingNook: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Crimson Library Rug', values: { colorway: 'royal_crimson', accentColor: '', widthSpan: 2.20, hasTasselFringe: true, hasReadingNook: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Emerald Runner', values: { colorway: 'emerald_study', accentColor: '', widthSpan: 1.60, hasTasselFringe: false, hasReadingNook: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Archive Tapestry', values: { colorway: 'sapphire_archive', accentColor: '', widthSpan: 2.80, hasTasselFringe: true, hasReadingNook: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Candlelit Reading Nook', values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', widthSpan: 2.20, hasTasselFringe: true, hasReadingNook: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Fringed Study Carpet', values: { colorway: 'emerald_study', accentColor: '#00E5FF', widthSpan: 2.00, hasTasselFringe: true, hasReadingNook: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_oak_bookshelf', 'library_reading_armchair', 'library_brass_floor_lamp', 'library_study_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'emerald_study', 'sapphire_archive'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.80, 2.20);
    const hasTasselFringe = options.hasTasselFringe !== undefined ? Boolean(options.hasTasselFringe) : true;
    const hasReadingNook = options.hasReadingNook !== undefined ? Boolean(options.hasReadingNook) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTasselFringe, hasReadingNook, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: {
            pile: '#8E2836', border: '#46212A', gold: '#D8A94F', tassel: '#F3E7CE',
            cushion: '#2F5D4E', bookA: '#5E3822', bookB: '#2E4664', brass: '#D4A24C', glow: '#FF9E2C'
        },
        emerald_study: {
            pile: '#2C5E49', border: '#1B362C', gold: '#DEC06A', tassel: '#F2EBD9',
            cushion: '#963442', bookA: '#6B4423', bookB: '#4A2B38', brass: '#CFA049', glow: '#FFB84D'
        },
        sapphire_archive: {
            pile: '#29497A', border: '#1B2A47', gold: '#E0B963', tassel: '#EFE9DC',
            cushion: '#A6463B', bookA: '#543524', bookB: '#2F5241', brass: '#D8AE58', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.35,
        rugW: widthSpan * S,
        rugD: widthSpan * 0.68 * S,
        backingH: 0.008 * S,
        pileH: 0.024 * S,
        rugTopY: 0.028 * S,
        borderW: 0.13 * S,
        innerTrimW: 0.042 * S,
        innerInset: 0.20 * S,
        rMedallionOuter: Math.min(widthSpan * 0.17, 0.42) * S,
        rMedallionInner: Math.min(widthSpan * 0.105, 0.26) * S,
        rRosette: 0.052 * S,
        rCornerBoss: 0.068 * S,
        rCornerStud: 0.022 * S,
        tasselCount: 8,
        tasselLen: 0.115 * S,
        rTassel: 0.014 * S,
        cushionSize: 0.44 * S,
        cushionH: 0.135 * S,
        cushionX: -widthSpan * 0.26 * S,
        cushionZ: -widthSpan * 0.13 * S,
        bookX: widthSpan * 0.25 * S,
        bookZ: -widthSpan * 0.14 * S,
        bookW: 0.24 * S,
        bookD: 0.18 * S,
        bookH: 0.046 * S,
        rLantern: 0.048 * S,
        lanternH: 0.155 * S
    });

    const matBacking = makeMat('mat_rug_backing', 'secondary_trim', {
        color: '#2B2624', roughness: 0.90, metalness: 0.02, microKind: 'rubber', weathering: 'subtle'
    });
    const matPile = makeMat('mat_rug_pile', 'cloth_accent', {
        color: pal.pile, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matBorder = makeMat('mat_rug_border', 'primary_surface', {
        color: pal.border, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matGoldThread = makeMat('mat_rug_gold_thread', 'secondary_trim', {
        color: pal.gold, roughness: 0.56, metalness: 0.18, microKind: 'cloth'
    });
    const matTassel = makeMat('mat_rug_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_rug_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCushion = makeMat('mat_nook_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookA = makeMat('mat_book_leather_a', 'wood_natural', {
        color: pal.bookA, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBookB = makeMat('mat_book_leather_b', 'wood_natural', {
        color: pal.bookB, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', {
        color: '#F4EBD6', roughness: 0.86, metalness: 0.0
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matTapestryDecal = makeCanvasDecal('decal_rug_tapestry', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(243, 231, 206, 0.26)';
        ctx.lineWidth = 3;
        for (let y = 12; y < h; y += 16) {
            ctx.beginPath();
            ctx.moveTo(18, y);
            ctx.lineTo(w - 18, y);
            ctx.stroke();
        }
        ctx.strokeStyle = '#E6C275';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#F5E7C6';
        ctx.strokeRect(42, 42, w - 84, h - 84);
        ctx.strokeStyle = 'rgba(230, 194, 117, 0.75)';
        ctx.lineWidth = 3;
        for (let i = 64; i < w - 64; i += 32) {
            ctx.strokeRect(i - 6, 28, 12, 10);
            ctx.strokeRect(i - 6, h - 38, 12, 10);
        }
        for (let j = 64; j < h - 64; j += 32) {
            ctx.strokeRect(28, j - 6, 10, 12);
            ctx.strokeRect(w - 38, j - 6, 10, 12);
        }
        const cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = 'rgba(245, 231, 198, 0.65)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(cx, cy, w * 0.28, h * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(230, 194, 117, 0.35)';
        for (let a = 0; a < 12; a++) {
            const ang = (a / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * w * 0.22, cy + Math.sin(ang) * h * 0.22, 8, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.05 });

    const matMedallionDecal = makeCanvasDecal('decal_rug_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = 'rgba(42, 22, 26, 0.75)';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C574';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, rad - 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#F7EBD0';
        ctx.lineWidth = 4;
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * (rad * 0.28), cy + Math.sin(ang) * (rad * 0.28));
            ctx.lineTo(cx + Math.cos(ang) * (rad * 0.78), cy + Math.sin(ang) * (rad * 0.78));
            ctx.stroke();
        }
        ctx.fillStyle = '#E8C574';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.76, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rug_pile) matByName.mat_rug_pile.color.set(p.pile);
        if (matByName.mat_rug_border) matByName.mat_rug_border.color.set(p.border);
        if (matByName.mat_rug_gold_thread) matByName.mat_rug_gold_thread.color.set(p.gold);
        if (matByName.mat_rug_tassel) matByName.mat_rug_tassel.color.set(p.tassel);
        if (matByName.mat_rug_brass) matByName.mat_rug_brass.color.set(p.brass);
        if (matByName.mat_nook_cushion) matByName.mat_nook_cushion.color.set(p.cushion);
        if (matByName.mat_book_leather_a) matByName.mat_book_leather_a.color.set(p.bookA);
        if (matByName.mat_book_leather_b) matByName.mat_book_leather_b.color.set(p.bookB);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    const rugBacking = markNamedPart(makeMesh(
        'rug_backing_pad',
        makeRoundedBox(L.rugW - 0.04 * S, L.backingH, L.rugD - 0.04 * S, 0.004 * S, 1, 2.5),
        matBacking
    ));
    rugBacking.position.set(0, L.backingH * 0.5, 0);
    animGroup.add(rugBacking);

    const rugPile = markNamedPart(makeMesh(
        'rug_main_pile',
        makeRoundedBox(L.rugW, L.pileH, L.rugD, 0.012 * S, 2, L.smooth),
        matPile
    ));
    rugPile.position.set(0, L.rugTopY - L.pileH * 0.5, 0);
    animGroup.add(rugPile);

    mountSurfaceDecal('rug_tapestry_decal', rugPile, matTapestryDecal, [L.rugW * 0.90, L.rugD * 0.88], {
        face: '+y', surfaceOffset: 0.0045
    });

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 's' : 'n';
        const rail = markNamedPart(makeMesh(
            `rug_outer_border_${tag}`,
            makeRoundedBox(L.rugW - 0.016 * S, 0.014 * S, L.borderW, 0.006 * S, 2, 2.4),
            matBorder
        ));
        rail.position.set(0, L.rugTopY + 0.001 * S, sz * (L.rugD * 0.5 - L.borderW * 0.5 - 0.008 * S));
        animGroup.add(rail);
    }

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'e' : 'w';
        const sideLen = Math.max(0.2 * S, L.rugD - L.borderW * 2 - 0.012 * S);
        const rail = markNamedPart(makeMesh(
            `rug_outer_border_${tag}`,
            makeRoundedBox(L.borderW, 0.012 * S, sideLen, 0.005 * S, 2, 2.4),
            matBorder
        ));
        rail.position.set(sx * (L.rugW * 0.5 - L.borderW * 0.5 - 0.008 * S), L.rugTopY + 0.0005 * S, 0);
        animGroup.add(rail);
    }

    const innerSpanX = L.rugW - L.innerInset * 2;
    const innerSpanZ = L.rugD - L.innerInset * 2;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 's' : 'n';
        const trim = makeMesh(
            `rug_inner_trim_${tag}`,
            makeRoundedBox(innerSpanX, 0.013 * S, L.innerTrimW, 0.005 * S, 1, 2.5),
            matGoldThread
        );
        trim.position.set(0, L.rugTopY + 0.003 * S, sz * (innerSpanZ * 0.5 - L.innerTrimW * 0.5));
        animGroup.add(trim);
    }

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'e' : 'w';
        const sideTrimLen = Math.max(0.16 * S, innerSpanZ - L.innerTrimW * 2 + 0.004 * S);
        const trim = makeMesh(
            `rug_inner_trim_${tag}`,
            makeRoundedBox(L.innerTrimW, 0.011 * S, sideTrimLen, 0.004 * S, 1, 2.5),
            matGoldThread
        );
        trim.position.set(sx * (innerSpanX * 0.5 - L.innerTrimW * 0.5), L.rugTopY + 0.002 * S, 0);
        animGroup.add(trim);
    }

    const makeOctagonPts = (rad, stretchX = 1.0) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(a) * rad * stretchX, Math.sin(a) * rad]);
        }
        return pts;
    };

    const medBaseMesh = markNamedPart(makeMesh(
        'rug_center_medallion_base',
        makeBeveledExtrude(makeOctagonPts(L.rMedallionOuter, 1.32), 0.013 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 }),
        matBorder
    ));
    medBaseMesh.position.set(0, L.rugTopY + 0.0035 * S, 0);
    animGroup.add(medBaseMesh);

    const medInlayMesh = markNamedPart(makeMesh(
        'rug_center_medallion_inlay',
        makeBeveledExtrude(makeOctagonPts(L.rMedallionInner, 1.24), 0.011 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }),
        matGoldThread
    ));
    medInlayMesh.position.set(0, L.rugTopY + 0.0095 * S, 0);
    animGroup.add(medInlayMesh);

    mountSurfaceDecal('rug_medallion_decal', medInlayMesh, matMedallionDecal, [L.rMedallionInner * 1.45, L.rMedallionInner * 1.45], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const rosetteGeo = makeLatheProfile([
        [0, 0], [L.rRosette, 0], [L.rRosette * 0.86, 0.007 * S],
        [L.rRosette * 0.42, 0.011 * S], [0, 0.012 * S]
    ], 12);
    const rosetteMesh = makeMesh('rug_center_rosette', rosetteGeo, matBrass);
    rosetteMesh.position.set(0, L.rugTopY + 0.014 * S, 0);
    animGroup.add(rosetteMesh);
    rosetteGeo.dispose();

    const cornerBossGeo = makeBeveledExtrude(makeOctagonPts(L.rCornerBoss, 1.0), 0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 });
    const cornerStudGeo = makeLatheProfile([
        [0, 0], [L.rCornerStud, 0], [L.rCornerStud * 0.85, 0.007 * S], [0, 0.010 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const cx = sx * (L.rugW * 0.5 - L.borderW * 0.52 - 0.008 * S);
            const cz = sz * (L.rugD * 0.5 - L.borderW * 0.52 - 0.008 * S);
            const boss = makeMesh(`rug_corner_medallion_${tag}`, cornerBossGeo, matGoldThread);
            boss.position.set(cx, L.rugTopY + 0.007 * S, cz);
            const stud = makeMesh(`rug_corner_stud_${tag}`, cornerStudGeo, matBrass);
            stud.position.set(cx, L.rugTopY + 0.012 * S, cz);
            animGroup.add(boss, stud);
        }
    }
    cornerBossGeo.dispose();
    cornerStudGeo.dispose();

    if (hasTasselFringe) {
        const tasselGeo = makeLatheProfile([
            [0, 0], [L.rTassel * 0.55, 0.004 * S], [L.rTassel * 0.72, 0.022 * S],
            [L.rTassel * 0.45, 0.032 * S], [L.rTassel, 0.072 * S],
            [L.rTassel * 0.85, L.tasselLen - 0.012 * S], [0, L.tasselLen]
        ], 8);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const edgeX = sx * (L.rugW * 0.5 - 0.004 * S);
            const braidPts = [];
            for (let i = 0; i <= 6; i++) {
                const u = i / 6;
                braidPts.push([edgeX, 0.015 * S, (u - 0.5) * (L.rugD - 0.06 * S)]);
            }
            const braid = markNamedPart(makeMesh(
                `rug_fringe_braid_${sideTag}`,
                makeTaperedTube(braidPts, 0.013 * S, 12, 8),
                matGoldThread
            ));
            animGroup.add(braid);

            for (let i = 0; i < L.tasselCount; i++) {
                const frac = (i + 0.5) / L.tasselCount - 0.5;
                const tz = frac * (L.rugD - 0.14 * S);
                const tassel = makeMesh(`rug_tassel_${sideTag}_${i}`, tasselGeo, matTassel);
                tassel.position.set(edgeX - sx * 0.008 * S, 0.012 * S, tz);
                tassel.rotation.set(0, (rand() - 0.5) * 0.12, sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
                animGroup.add(tassel);
            }
        }
        tasselGeo.dispose();
    }

    if (hasReadingNook) {
        const cushionGrp = new THREE.Group();
        cushionGrp.name = 'reading_nook_cushion_group';
        cushionGrp.position.set(L.cushionX, L.rugTopY - 0.006 * S, L.cushionZ);
        cushionGrp.rotation.y = 0.22;
        animGroup.add(cushionGrp);

        const cushionBody = markNamedPart(makeMesh(
            'nook_floor_cushion',
            makeRoundedBox(L.cushionSize, L.cushionH, L.cushionSize, 0.052 * S, 3, 2.2),
            matCushion
        ));
        cushionBody.position.set(0, L.cushionH * 0.5, 0);
        cushionGrp.add(cushionBody);

        const pipeHalf = L.cushionSize * 0.5 - 0.004 * S;
        const pipePts = [
            [-pipeHalf, L.cushionH * 0.5, -pipeHalf], [pipeHalf, L.cushionH * 0.5, -pipeHalf],
            [pipeHalf, L.cushionH * 0.5, pipeHalf], [-pipeHalf, L.cushionH * 0.5, pipeHalf]
        ];
        const cushionPiping = makeMesh(
            'nook_cushion_piping',
            makeTaperedTube(pipePts, 0.011 * S, 24, 8, { closed: true }),
            matGoldThread
        );
        cushionGrp.add(cushionPiping);

        const btnGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.010 * S], [0, 0.013 * S]], 10);
        const cushionBtn = makeMesh('nook_cushion_button', btnGeo, matBrass);
        cushionBtn.position.set(0, L.cushionH - 0.004 * S, 0);
        cushionGrp.add(cushionBtn);
        btnGeo.dispose();

        const cTasselGeo = makeLatheProfile([
            [0, 0], [0.010 * S, 0.008 * S], [0.016 * S, 0.036 * S], [0, 0.052 * S]
        ], 8);
        for (const [idx, [cx, cz]] of [[-1, -1], [1, -1], [1, 1], [-1, 1]].entries()) {
            const ct = makeMesh(`nook_cushion_tassel_${idx}`, cTasselGeo, matGoldThread);
            ct.position.set(cx * (L.cushionSize * 0.46), 0.024 * S, cz * (L.cushionSize * 0.46));
            ct.rotation.set(cz * 0.85, 0, -cx * 0.85);
            cushionGrp.add(ct);
        }
        cTasselGeo.dispose();

        const bookBottom = markNamedPart(makeMesh(
            'nook_book_bottom',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bookW, L.bookH, L.bookD, 0.007 * S, 2, 2.5)),
            matBookA
        ));
        bookBottom.position.set(L.bookX, L.rugTopY + L.bookH * 0.5 - 0.004 * S, L.bookZ);
        bookBottom.rotation.y = -0.24;
        const pagesBottom = makeMesh(
            'nook_pages_bottom',
            makeRoundedBox(L.bookW - 0.018 * S, L.bookH - 0.014 * S, L.bookD - 0.018 * S, 0.003 * S, 1, 2.6),
            matPages
        );
        pagesBottom.position.set(0.012 * S, 0, 0);
        bookBottom.add(pagesBottom);
        animGroup.add(bookBottom);

        const bookTopY = L.rugTopY + L.bookH - 0.006 * S;
        const bookTop = markNamedPart(makeMesh(
            'nook_book_top',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bookW * 0.88, L.bookH * 0.86, L.bookD * 0.88, 0.007 * S, 2, 2.5)),
            matBookB
        ));
        bookTop.position.set(L.bookX + 0.012 * S, bookTopY + L.bookH * 0.43, L.bookZ + 0.008 * S);
        bookTop.rotation.y = 0.16;
        const pagesTop = makeMesh(
            'nook_pages_top',
            makeRoundedBox(L.bookW * 0.88 - 0.016 * S, L.bookH * 0.86 - 0.012 * S, L.bookD * 0.88 - 0.016 * S, 0.003 * S, 1, 2.6),
            matPages
        );
        pagesTop.position.set(0.010 * S, 0, 0);
        bookTop.add(pagesTop);
        animGroup.add(bookTop);

        const lanternY = bookTopY + L.bookH * 0.86 - 0.004 * S;
        const lanternX = L.bookX + 0.012 * S;
        const lanternZ = L.bookZ + 0.008 * S;
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 1.05, 0.018 * S],
            [L.rLantern * 0.88, 0.032 * S], [0, 0.032 * S]
        ], 12);
        const lanBase = markNamedPart(makeMesh('nook_lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(lanternX, lanternY, lanternZ);
        lanBaseGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, 0.026 * S], [L.rLantern * 0.78, 0.026 * S], [L.rLantern * 0.90, 0.078 * S],
            [L.rLantern * 0.74, 0.120 * S], [0, 0.120 * S]
        ], 12);
        const lanGlass = makeMesh('nook_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanternX, lanternY, lanternZ);
        lanGlassGeo.dispose();

        const lanFlameGeo = makeLatheProfile([
            [0, 0.034 * S], [L.rLantern * 0.34, 0.044 * S], [L.rLantern * 0.38, 0.068 * S],
            [L.rLantern * 0.18, 0.094 * S], [0, 0.106 * S]
        ], 10);
        const lanFlame = makeMesh('nook_lantern_flame', lanFlameGeo, matGlow, false);
        lanFlame.position.set(lanternX, lanternY, lanternZ);
        lanFlameGeo.dispose();

        const lanCapGeo = makeLatheProfile([
            [0, 0.114 * S], [L.rLantern * 1.02, 0.116 * S], [L.rLantern * 0.72, 0.142 * S],
            [L.rLantern * 0.30, L.lanternH], [0, L.lanternH + 0.008 * S]
        ], 12);
        const lanCap = makeMesh('nook_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanternX, lanternY, lanternZ);
        lanCapGeo.dispose();

        const handlePts = [];
        for (let i = 0; i <= 8; i++) {
            const ang = (i / 8) * Math.PI;
            handlePts.push([
                lanternX + Math.cos(ang) * L.rLantern * 0.85,
                lanternY + L.lanternH - 0.010 * S + Math.sin(ang) * 0.048 * S,
                lanternZ
            ]);
        }
        const lanHandle = makeMesh('nook_lantern_handle', makeTaperedTube(handlePts, 0.005 * S, 10, 6), matBrass);
        animGroup.add(lanBase, lanGlass, lanFlame, lanCap, lanHandle);
    }

    addSocket('top_stack', animGroup, [0, L.rugTopY + 0.024 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_rug_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}