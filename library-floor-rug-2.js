// Asset: library_floor_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Plush multi-tiered academic library floor rug with 512px woven Persian medallion decal, braided tassel fringe, brass corner rug-weights, and optional reading-corner books & warm floor lantern.

export const meta = {
    id: 'library_floor_rug',
    name: 'Library Floor Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_decor', 'surface_placement', 'cozy_lighting'],
    sceneTags: ['rug', 'carpet', 'library', 'interior', 'furniture', 'study', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'emerald_study', 'indigo_archive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.40, min: 1.80, max: 3.00, step: 0.20 },
        hasFringe: { type: 'boolean', group: 'structure', default: true },
        hasReadingCorner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Crimson Library Rug',
            values: { colorway: 'royal_crimson', accentColor: '', widthSpan: 2.40, hasFringe: true, hasReadingCorner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Study Runner',
            values: { colorway: 'emerald_study', accentColor: '', widthSpan: 1.80, hasFringe: false, hasReadingCorner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Archive Carpet',
            values: { colorway: 'indigo_archive', accentColor: '', widthSpan: 3.00, hasFringe: true, hasReadingCorner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Late Night Reading Nook',
            values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', widthSpan: 2.40, hasFringe: true, hasReadingCorner: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Emerald Tapestry',
            values: { colorway: 'emerald_study', accentColor: '#40E0D0', widthSpan: 2.60, hasFringe: true, hasReadingCorner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['library_oak_bookshelf', 'library_reading_armchair', 'library_brass_floor_lamp', 'library_study_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'emerald_study', 'indigo_archive'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.80, 3.00, 2.40);
    const hasFringe = options.hasFringe !== undefined ? Boolean(options.hasFringe) : true;
    const hasReadingCorner = options.hasReadingCorner !== undefined ? Boolean(options.hasReadingCorner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasFringe, hasReadingCorner, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        royal_crimson: {
            primary: '#8E2430',
            field: '#A8323E',
            trim: '#E5C687',
            border: '#4E1A22',
            fringe: '#EFE3C8',
            leather: '#5A3622',
            brass: '#D4A24C',
            bookA: '#2D5A3E',
            bookB: '#324A72',
            bookC: '#7C2B33',
            glow: '#FF9E2C'
        },
        emerald_study: {
            primary: '#1F5440',
            field: '#2A6B52',
            trim: '#E3C988',
            border: '#143328',
            fringe: '#EFE6D2',
            leather: '#663E26',
            brass: '#D8AB56',
            bookA: '#8B2E38',
            bookB: '#6E4726',
            bookC: '#2D4F6E',
            glow: '#FFB84D'
        },
        indigo_archive: {
            primary: '#23365A',
            field: '#2F4874',
            trim: '#DFC48C',
            border: '#17223A',
            fringe: '#E9E2D4',
            leather: '#4E3122',
            brass: '#C9A052',
            bookA: '#86303B',
            bookB: '#2E664C',
            bookC: '#5E3E26',
            glow: '#FFD27A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rugW = widthSpan * S;
    const rugD = clamp(widthSpan * 0.68, 1.24, 2.04, 1.62) * S;
    const padH = 0.012 * S;
    const baseH = 0.026 * S;
    const baseTopY = padH + baseH - 0.004 * S;
    const pileH = 0.018 * S;
    const pileTopY = baseTopY + 0.010 * S;
    const borderW = 0.24 * S;
    const fieldW = rugW - borderW * 2;
    const fieldD = rugD - borderW * 2;

    const L = strictLayout({
        S,
        rugW,
        rugD,
        padH,
        baseH,
        baseTopY,
        pileH,
        pileTopY,
        borderW,
        fieldW,
        fieldD,
        cornerSize: 0.16 * S,
        cornerOffsetX: rugW * 0.5 - 0.092 * S,
        cornerOffsetZ: rugD * 0.5 - 0.092 * S,
        fringeCount: 7,
        fringeLen: 0.13 * S,
        rKnob: 0.024 * S,
        rLantern: 0.062 * S,
        rCore: 0.026 * S
    });

    const matUnderpad = makeMat('mat_rug_underpad', 'secondary_trim', {
        color: '#2B2D32', roughness: 0.91, metalness: 0.0, microKind: 'rubber'
    });
    const matPrimary = makeMat('mat_rug_primary', 'cloth_accent', {
        color: pal.primary, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket',
        weathering: roleProfile.weatheringPreset
    });
    const matField = makeMat('mat_rug_field', 'primary_surface', {
        color: pal.field, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_rug_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matFringe = makeMat('mat_rug_fringe', 'cloth_accent', {
        color: pal.fringe, roughness: 0.89, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_rug_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_rug_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', {
        color: '#F2E7CF', roughness: 0.82, metalness: 0.0
    });
    const matBookA = makeMat('mat_book_cover_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matBookB = makeMat('mat_book_cover_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matBookC = makeMat('mat_book_cover_c', 'cloth_accent', {
        color: pal.bookC, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#F5E8C8', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matTapestryDecal = makeCanvasDecal('mat_rug_tapestry_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);

        // Outer ornamental border band
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.022;
        ctx.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);

        ctx.strokeStyle = pal.border;
        ctx.lineWidth = w * 0.010;
        ctx.strokeRect(w * 0.085, h * 0.085, w * 0.83, h * 0.83);

        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.008;
        ctx.strokeRect(w * 0.115, h * 0.115, w * 0.77, h * 0.77);

        // Repeating border diamonds
        const stepCount = 12;
        ctx.fillStyle = pal.trim;
        for (let i = 1; i < stepCount; i++) {
            const u = 0.085 + (0.83 * i) / stepCount;
            const r = w * 0.011;
            for (const v of [0.062, 0.938]) {
                ctx.beginPath();
                ctx.moveTo(w * u, h * v - r);
                ctx.lineTo(w * u + r, h * v);
                ctx.lineTo(w * u, h * v + r);
                ctx.lineTo(w * u - r, h * v);
                ctx.closePath();
                ctx.fill();
            }
            for (const x of [0.062, 0.938]) {
                ctx.beginPath();
                ctx.moveTo(w * x, h * u - r);
                ctx.lineTo(w * x + r, h * u);
                ctx.lineTo(w * x, h * u + r);
                ctx.lineTo(w * x - r, h * u);
                ctx.closePath();
                ctx.fill();
            }
        }

        // Corner spandrels
        const corners = [[0.125, 0.125, 1, 1], [0.875, 0.125, -1, 1], [0.125, 0.875, 1, -1], [0.875, 0.875, -1, -1]];
        for (const [cx, cy, dx, dy] of corners) {
            ctx.fillStyle = pal.border;
            ctx.beginPath();
            ctx.moveTo(w * cx, h * cy);
            ctx.lineTo(w * (cx + dx * 0.14), h * cy);
            ctx.lineTo(w * cx, h * (cy + dy * 0.14));
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = pal.trim;
            ctx.lineWidth = w * 0.007;
            ctx.stroke();
        }

        // Central stepped Persian library medallion
        const midX = w * 0.5;
        const midY = h * 0.5;
        const rxOuter = w * 0.23;
        const ryOuter = h * 0.25;

        ctx.fillStyle = pal.border;
        ctx.beginPath();
        ctx.moveTo(midX, midY - ryOuter);
        ctx.lineTo(midX + rxOuter * 0.45, midY - ryOuter * 0.58);
        ctx.lineTo(midX + rxOuter, midY);
        ctx.lineTo(midX + rxOuter * 0.45, midY + ryOuter * 0.58);
        ctx.lineTo(midX, midY + ryOuter);
        ctx.lineTo(midX - rxOuter * 0.45, midY + ryOuter * 0.58);
        ctx.lineTo(midX - rxOuter, midY);
        ctx.lineTo(midX - rxOuter * 0.45, midY - ryOuter * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.012;
        ctx.stroke();

        // Inner medallion rosette
        ctx.fillStyle = pal.primary;
        ctx.beginPath();
        ctx.arc(midX, midY, w * 0.105, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.009;
        ctx.stroke();

        // 8-point academic compass star
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
            const ang = (i * Math.PI) / 8;
            const rad = i % 2 === 0 ? w * 0.075 : w * 0.032;
            const px = midX + Math.cos(ang) * rad;
            const py = midY + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        // Axial finials along X
        for (const sgn of [-1, 1]) {
            const fx = midX + sgn * w * 0.295;
            ctx.fillStyle = pal.trim;
            ctx.beginPath();
            ctx.moveTo(fx + sgn * w * 0.045, midY);
            ctx.lineTo(fx, midY - h * 0.038);
            ctx.lineTo(fx - sgn * w * 0.030, midY);
            ctx.lineTo(fx, midY + h * 0.038);
            ctx.closePath();
            ctx.fill();
        }
    }, { size: 512, roughness: 0.85, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rug_primary) matByName.mat_rug_primary.color.set(p.primary);
        if (matByName.mat_rug_field) matByName.mat_rug_field.color.set(p.field);
        if (matByName.mat_rug_trim) matByName.mat_rug_trim.color.set(p.trim);
        if (matByName.mat_rug_fringe) matByName.mat_rug_fringe.color.set(p.fringe);
        if (matByName.mat_rug_leather) matByName.mat_rug_leather.color.set(p.leather);
        if (matByName.mat_rug_brass) matByName.mat_rug_brass.color.set(p.brass);
        if (matByName.mat_book_cover_a) matByName.mat_book_cover_a.color.set(p.bookA);
        if (matByName.mat_book_cover_b) matByName.mat_book_cover_b.color.set(p.bookB);
        if (matByName.mat_book_cover_c) matByName.mat_book_cover_c.color.set(p.bookC);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary Plush Multi-Tiered Rug Body
    const underpad = markNamedPart(makeMesh(
        'rug_underpad',
        makeRoundedBox(L.rugW - 0.06 * S, L.padH, L.rugD - 0.06 * S, 0.006 * S, 1, 2.5),
        matUnderpad
    ));
    underpad.position.set(0, L.padH * 0.5, 0);
    animGroup.add(underpad);

    const baseWeave = markNamedPart(makeMesh(
        'rug_base_weave',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rugW, L.baseH, L.rugD, 0.014 * S, 2, 2.35)),
        matPrimary
    ));
    baseWeave.position.set(0, L.padH + L.baseH * 0.5 - 0.004 * S, 0);
    animGroup.add(baseWeave);

    const innerField = markNamedPart(makeMesh(
        'rug_inner_field',
        bakeConvexEdgeHighlight(makeRoundedBox(L.fieldW, L.pileH, L.fieldD, 0.010 * S, 2, 2.4)),
        matField
    ));
    innerField.position.set(0, L.pileTopY - L.pileH * 0.5, 0);
    animGroup.add(innerField);

    mountSurfaceDecal(
        'rug_tapestry_decal',
        innerField,
        matTapestryDecal,
        [L.fieldW * 0.90, L.fieldD * 0.90],
        { face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup }
    );

    // 2. Secondary Raised Braided Piping Frame & Outer Edge Welts (non-overlapping corners)
    const pipeNSGeo = makeRoundedBox(L.fieldW + 0.064 * S, 0.016 * S, 0.026 * S, 0.008 * S, 2, 2.4);
    const pipeEWGeo = makeRoundedBox(0.024 * S, 0.014 * S, L.fieldD - 0.008 * S, 0.007 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const pipeNS = markNamedPart(makeMesh(`rug_piping_${sz > 0 ? 's' : 'n'}`, pipeNSGeo, matTrim));
        pipeNS.position.set(0, L.baseTopY + 0.004 * S, sz * (L.fieldD * 0.5 + 0.019 * S));
        animGroup.add(pipeNS);
    }
    for (const sx of [-1, 1]) {
        const pipeEW = markNamedPart(makeMesh(`rug_piping_${sx > 0 ? 'e' : 'w'}`, pipeEWGeo, matTrim));
        pipeEW.position.set(sx * (L.fieldW * 0.5 + 0.019 * S), L.baseTopY + 0.003 * S, 0);
        animGroup.add(pipeEW);
    }
    pipeNSGeo.dispose();
    pipeEWGeo.dispose();

    const outerWeltGeo = makeRoundedBox(L.rugW - 0.36 * S, 0.014 * S, 0.028 * S, 0.007 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const welt = makeMesh(`rug_outer_welt_${sz > 0 ? 's' : 'n'}`, outerWeltGeo, matLeather);
        welt.position.set(0, L.baseTopY + 0.002 * S, sz * (L.rugD * 0.5 - 0.022 * S));
        animGroup.add(welt);
    }
    outerWeltGeo.dispose();

    const hemGeo = makeRoundedBox(0.032 * S, 0.024 * S, L.rugD - 0.32 * S, 0.009 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const hem = markNamedPart(makeMesh(`rug_hem_${sx > 0 ? 'r' : 'l'}`, hemGeo, matTrim));
        hem.position.set(sx * (L.rugW * 0.5 + 0.006 * S), L.baseTopY - 0.009 * S, 0);
        animGroup.add(hem);
    }
    hemGeo.dispose();

    // 3. Tertiary Corner Leather Patches & Sculpted Antiqued Brass Rug-Weights
    const cornerPatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize, 0.014 * S, L.cornerSize, 0.007 * S, 2, 2.45));
    const weightBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.016 * S, 0.095 * S, 0.006 * S, 2, 2.5));
    const weightKnobGeo = makeLatheProfile([
        [0, 0],
        [L.rKnob * 1.15, 0],
        [L.rKnob * 1.05, 0.010 * S],
        [L.rKnob * 0.65, 0.016 * S],
        [L.rKnob * 0.92, 0.028 * S],
        [L.rKnob * 0.55, 0.040 * S],
        [0, 0.044 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'r' : 'l'}`;
            const cx = sx * L.cornerOffsetX;
            const cz = sz * L.cornerOffsetZ;

            const patch = markNamedPart(makeMesh(`rug_corner_patch_${tag}`, cornerPatchGeo, matLeather));
            patch.position.set(cx, L.baseTopY + 0.002 * S, cz);
            animGroup.add(patch);

            const wBase = markNamedPart(makeMesh(`rug_weight_base_${tag}`, weightBaseGeo, matBrass));
            wBase.position.set(cx, L.baseTopY + 0.014 * S, cz);
            animGroup.add(wBase);

            const wKnob = makeMesh(`rug_weight_knob_${tag}`, weightKnobGeo, matBrass);
            wKnob.position.set(cx, L.baseTopY + 0.020 * S, cz);
            animGroup.add(wKnob);
        }
    }
    cornerPatchGeo.dispose();
    weightBaseGeo.dispose();
    weightKnobGeo.dispose();

    // 4. Optional Sculpted Braided Tassel Fringe (Structure Knob)
    if (hasFringe) {
        const usableSpan = L.rugD - 0.40 * S;
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'r' : 'l';
            for (let i = 0; i < L.fringeCount; i++) {
                const frac = L.fringeCount > 1 ? (i / (L.fringeCount - 1)) - 0.5 : 0;
                const tz = frac * usableSpan;
                const jitterYaw = (rand() - 0.5) * 0.16;
                const jitterLen = L.fringeLen * (0.94 + rand() * 0.12);
                const xStart = sx * (L.rugW * 0.5 + 0.004 * S);
                const tasselGeo = makeTaperedTube(
                    [
                        [0, 0.015 * S, 0],
                        [sx * jitterLen * 0.35, 0.012 * S, 0],
                        [sx * jitterLen * 0.72, 0.009 * S, 0.004 * S * (i % 2 === 0 ? 1 : -1)],
                        [sx * jitterLen, 0.007 * S, 0]
                    ],
                    [0.011 * S, 0.008 * S, 0.012 * S, 0.005 * S],
                    6,
                    6,
                    { capEnds: true }
                );
                const tassel = makeMesh(`rug_fringe_${sideTag}_${i}`, tasselGeo, matFringe);
                tassel.position.set(xStart, 0, tz);
                tassel.rotation.y = jitterYaw;
                animGroup.add(tassel);
            }
        }
    }

    // 5. Optional Cozy Library Reading-Corner Accents (Structure Knob, strictly on outer border off decal)
    if (hasReadingCorner) {
        // Rear-left outer border: tilted stack of 3 leather-bound library books
        const bookX = -L.rugW * 0.5 + 0.115 * S;
        const bookZ = -L.rugD * 0.5 + 0.36 * S;
        const bookSpecs = [
            { name: 'book_bottom', w: 0.165 * S, h: 0.036 * S, d: 0.22 * S, yaw: 0.14, mat: matBookA },
            { name: 'book_mid', w: 0.150 * S, h: 0.032 * S, d: 0.20 * S, yaw: -0.18, mat: matBookB },
            { name: 'book_top', w: 0.138 * S, h: 0.028 * S, d: 0.185 * S, yaw: 0.09, mat: matBookC }
        ];
        let stackY = L.baseTopY - 0.002 * S;
        for (const b of bookSpecs) {
            const cover = markNamedPart(makeMesh(
                `rug_${b.name}`,
                bakeConvexEdgeHighlight(makeRoundedBox(b.w, b.h, b.d, 0.005 * S, 1, 2.5)),
                b.mat
            ));
            cover.position.set(bookX, stackY + b.h * 0.5, bookZ);
            cover.rotation.y = b.yaw;
            animGroup.add(cover);

            const pages = makeMesh(
                `rug_${b.name}_pages`,
                makeRoundedBox(b.w - 0.014 * S, b.h * 0.72, b.d - 0.016 * S, 0.003 * S, 1, 2.6),
                matPages
            );
            pages.position.set(bookX + Math.cos(b.yaw) * 0.008 * S, stackY + b.h * 0.5, bookZ - Math.sin(b.yaw) * 0.008 * S);
            pages.rotation.y = b.yaw;
            animGroup.add(pages);

            stackY += b.h - 0.002 * S;
        }

        // Rear-right outer border: warm brass library floor lantern
        const lx = L.rugW * 0.5 - 0.115 * S;
        const lz = -L.rugD * 0.5 + 0.36 * S;
        const baseY = L.baseTopY - 0.002 * S;

        const lanternBaseGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern, 0],
            [L.rLantern * 0.92, 0.016 * S],
            [L.rLantern * 0.74, 0.030 * S],
            [0, 0.030 * S]
        ], 12);
        const lanternBase = markNamedPart(makeMesh('rug_lantern_base', lanternBaseGeo, matBrass));
        lanternBase.position.set(lx, baseY, lz);
        animGroup.add(lanternBase);
        lanternBaseGeo.dispose();

        const lanternGlassGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 0.68, 0],
            [L.rLantern * 0.78, 0.065 * S],
            [L.rLantern * 0.66, 0.130 * S],
            [0, 0.130 * S]
        ], 12);
        const lanternGlass = makeMesh('rug_lantern_glass', lanternGlassGeo, matGlass, false);
        lanternGlass.position.set(lx, baseY + 0.026 * S, lz);
        animGroup.add(lanternGlass);
        lanternGlassGeo.dispose();

        const lanternCore = makeMesh('rug_lantern_core', new THREE.SphereGeometry(L.rCore, 10, 8), matGlow, false);
        lanternCore.position.set(lx, baseY + 0.088 * S, lz);
        animGroup.add(lanternCore);

        const lanternCapGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 0.88, 0],
            [L.rLantern * 0.62, 0.028 * S],
            [L.rLantern * 0.24, 0.048 * S],
            [L.rLantern * 0.32, 0.060 * S],
            [0, 0.072 * S]
        ], 12);
        const lanternCap = markNamedPart(makeMesh('rug_lantern_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(lx, baseY + 0.152 * S, lz);
        animGroup.add(lanternCap);
        lanternCapGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('tile_center', animGroup, [0, L.pileTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, L.pileTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, 0, L.rugD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_library_rug_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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