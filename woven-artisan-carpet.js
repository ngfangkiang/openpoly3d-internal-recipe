// Asset: woven_artisan_carpet | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'woven_artisan_carpet',
    name: 'Woven Artisan Carpet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_decor', 'surface_placement', 'cozy_lounge'],
    sceneTags: ['carpet', 'rug', 'interior', 'furniture', 'woven', 'fabric', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 30, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'persian_crimson', options: ['persian_crimson', 'nordic_cream', 'botanical_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.60, max: 2.60, step: 0.20 },
        hasFringe: { type: 'boolean', group: 'structure', default: true },
        hasLoungeCushions: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Persian Crimson Hero', values: { colorway: 'persian_crimson', accentColor: '', widthSpan: 2.10, hasFringe: true, hasLoungeCushions: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimal Rug', values: { colorway: 'nordic_cream', accentColor: '', widthSpan: 1.60, hasFringe: false, hasLoungeCushions: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Botanical Lounge', values: { colorway: 'botanical_sage', accentColor: '', widthSpan: 2.60, hasFringe: true, hasLoungeCushions: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Lantern Evening', values: { colorway: 'persian_crimson', accentColor: '#FF9E2C', widthSpan: 2.10, hasFringe: true, hasLoungeCushions: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Nordic Fringed Runner', values: { colorway: 'nordic_cream', accentColor: '#00E5FF', widthSpan: 2.20, hasFringe: true, hasLoungeCushions: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_living_sofa', 'walnut_coffee_table', 'woven_floor_pouf', 'brass_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['persian_crimson', 'nordic_cream', 'botanical_sage'], 'persian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.60, 2.10);
    const hasFringe = options.hasFringe !== undefined ? Boolean(options.hasFringe) : true;
    const hasLoungeCushions = options.hasLoungeCushions !== undefined ? Boolean(options.hasLoungeCushions) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasFringe, hasLoungeCushions, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        persian_crimson: {
            pile: '#9E323C', border: '#2E3B55', piping: '#D9A75A', fringe: '#EFE3CE',
            backing: '#3B3430', leather: '#6A4128', brass: '#D4A24C',
            cushion: '#355A52', bolster: '#E5C48B', glow: '#FF9E2C',
            motifBg: '#8E2A34', motifPrimary: '#F3DFB8', motifSecondary: '#2C3D59'
        },
        nordic_cream: {
            pile: '#E9DFCE', border: '#6A7A89', piping: '#B87A4B', fringe: '#F6F0E4',
            backing: '#45423E', leather: '#8A5B36', brass: '#C7A258',
            cushion: '#4D6B82', bolster: '#C97B5A', glow: '#FFE394',
            motifBg: '#E1D5C1', motifPrimary: '#4B5B6B', motifSecondary: '#B87A4B'
        },
        botanical_sage: {
            pile: '#4F775C', border: '#2C4236', piping: '#DFB66C', fringe: '#EDE4D1',
            backing: '#363934', leather: '#5E3D26', brass: '#D4A24C',
            cushion: '#B55B46', bolster: '#E8D6B5', glow: '#FFB347',
            motifBg: '#466B52', motifPrimary: '#F0E4C8', motifSecondary: '#293E33'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.persian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rugW = widthSpan * S;
    const rugD = clamp(widthSpan * 0.68, 1.12, 1.78, 1.42) * S;
    const backH = 0.012 * S;
    const pileH = 0.026 * S;
    const topY = backH + pileH - 0.002 * S;
    const borderW = 0.095 * S;
    const borderH = 0.016 * S;
    const pipingW = 0.026 * S;
    const pipingH = 0.012 * S;
    const decalW = Math.max(0.50 * S, (rugW - 2 * borderW - 0.16 * S) * 0.72);
    const decalD = Math.max(0.36 * S, (rugD - 2 * borderW - 0.16 * S) * 0.72);

    const L = strictLayout({
        S, rugW, rugD, backH, pileH, topY,
        borderW, borderH, pipingW, pipingH,
        decalW, decalD,
        tabSize: 0.066 * S, tabH: 0.012 * S,
        rStud: 0.012 * S,
        selvedgeW: 0.022 * S, selvedgeH: 0.016 * S,
        tasselLen: 0.115 * S, rTassel: 0.014 * S,
        cushionW: 0.44 * S, cushionH: 0.115 * S, cushionD: 0.44 * S,
        rBolster: 0.088 * S, bolsterLen: 0.36 * S,
        rLantern: 0.068 * S, lanternH: 0.18 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matBacking = makeMat('mat_carpet_backing', 'secondary_trim', {
        color: pal.backing, roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matPile = makeMat('mat_carpet_pile', 'cloth_accent', {
        color: pal.pile, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBorder = makeMat('mat_carpet_border', 'primary_surface', {
        color: pal.border, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPiping = makeMat('mat_carpet_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matFringe = makeMat('mat_carpet_fringe', 'cloth_accent', {
        color: pal.fringe, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_carpet_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_carpet_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCushion = makeMat('mat_carpet_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBolster = makeMat('mat_carpet_bolster', 'cloth_accent', {
        color: pal.bolster, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_carpet_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_carpet_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPattern = makeCanvasDecal('mat_carpet_pattern', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 12;
        ctx.fillStyle = pal.motifBg;
        ctx.beginPath();
        ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 22);
        ctx.fill();

        ctx.strokeStyle = pal.motifPrimary;
        ctx.lineWidth = 10;
        ctx.strokeRect(pad + 18, pad + 18, w - (pad + 18) * 2, h - (pad + 18) * 2);

        ctx.strokeStyle = pal.motifSecondary;
        ctx.lineWidth = 6;
        ctx.strokeRect(pad + 36, pad + 36, w - (pad + 36) * 2, h - (pad + 36) * 2);

        const step = 32;
        ctx.fillStyle = pal.motifPrimary;
        for (let x = pad + 56; x <= w - pad - 56; x += step) {
            for (const y of [pad + 27, h - pad - 27]) {
                ctx.beginPath();
                ctx.moveTo(x, y - 6); ctx.lineTo(x + 6, y);
                ctx.lineTo(x, y + 6); ctx.lineTo(x - 6, y);
                ctx.closePath(); ctx.fill();
            }
        }
        for (let y = pad + 56; y <= h - pad - 56; y += step) {
            for (const x of [pad + 27, w - pad - 27]) {
                ctx.beginPath();
                ctx.moveTo(x, y - 6); ctx.lineTo(x + 6, y);
                ctx.lineTo(x, y + 6); ctx.lineTo(x - 6, y);
                ctx.closePath(); ctx.fill();
            }
        }

        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = pal.motifSecondary;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 118); ctx.lineTo(cx + 148, cy);
        ctx.lineTo(cx, cy + 118); ctx.lineTo(cx - 148, cy);
        ctx.closePath(); ctx.fill();

        ctx.strokeStyle = pal.motifPrimary;
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.fillStyle = pal.motifBg;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 72); ctx.lineTo(cx + 92, cy);
        ctx.lineTo(cx, cy + 72); ctx.lineTo(cx - 92, cy);
        ctx.closePath(); ctx.fill();

        ctx.fillStyle = pal.motifPrimary;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.ellipse(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34, 14, 7, a, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, 16, 0, Math.PI * 2);
        ctx.fill();

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const bx = sx > 0 ? w - pad - 44 : pad + 44;
                const by = sy > 0 ? h - pad - 44 : pad + 44;
                ctx.fillStyle = pal.motifPrimary;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx - sx * 52, by);
                ctx.lineTo(bx, by - sy * 52);
                ctx.closePath();
                ctx.fill();
            }
        }

        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.lineWidth = 2;
        for (let y = pad + 8; y < h - pad; y += 8) {
            ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - pad, y); ctx.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.85, metalness: 0.02, transparent: true, alphaTest: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.persian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carpet_backing) matByName.mat_carpet_backing.color.set(p.backing);
        if (matByName.mat_carpet_pile) matByName.mat_carpet_pile.color.set(p.pile);
        if (matByName.mat_carpet_border) matByName.mat_carpet_border.color.set(p.border);
        if (matByName.mat_carpet_piping) matByName.mat_carpet_piping.color.set(p.piping);
        if (matByName.mat_carpet_fringe) matByName.mat_carpet_fringe.color.set(p.fringe);
        if (matByName.mat_carpet_leather) matByName.mat_carpet_leather.color.set(p.leather);
        if (matByName.mat_carpet_brass) matByName.mat_carpet_brass.color.set(p.brass);
        if (matByName.mat_carpet_cushion) matByName.mat_carpet_cushion.color.set(p.cushion);
        if (matByName.mat_carpet_bolster) matByName.mat_carpet_bolster.color.set(p.bolster);
        if (matByName.mat_carpet_glow) {
            matByName.mat_carpet_glow.color.set(g);
            setDayEmissive(matByName.mat_carpet_glow, g, 0.28);
            setNightEmissive(matByName.mat_carpet_glow, g, 1.55);
        }
    });

    const backingMesh = markNamedPart(makeMesh(
        'carpet_backing',
        makeRoundedBox(L.rugW - 0.05 * S, L.backH, L.rugD - 0.05 * S, 0.010 * S, 2, 2.5),
        matBacking
    ));
    backingMesh.position.set(0, L.backH * 0.5, 0);
    animGroup.add(backingMesh);

    const pileMesh = markNamedPart(makeMesh(
        'carpet_pile_main',
        makeRoundedBox(L.rugW, L.pileH, L.rugD, 0.016 * S, 3, L.smooth),
        matPile
    ));
    pileMesh.position.set(0, L.backH + L.pileH * 0.5 - 0.002 * S, 0);
    animGroup.add(pileMesh);

    const borderY = L.topY + 0.002 * S;
    const borderFront = markNamedPart(makeMesh(
        'carpet_border_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rugW - 0.016 * S, L.borderH, L.borderW, 0.008 * S, 2, 2.4)),
        matBorder
    ));
    borderFront.position.set(0, borderY, L.rugD * 0.5 - L.borderW * 0.5 - 0.008 * S);

    const borderBack = markNamedPart(makeMesh(
        'carpet_border_back',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rugW - 0.016 * S, L.borderH, L.borderW, 0.008 * S, 2, 2.4)),
        matBorder
    ));
    borderBack.position.set(0, borderY, -(L.rugD * 0.5 - L.borderW * 0.5 - 0.008 * S));

    const sideBorderLen = L.rugD - 2 * L.borderW - 0.024 * S;
    const borderLeft = markNamedPart(makeMesh(
        'carpet_border_left',
        bakeConvexEdgeHighlight(makeRoundedBox(L.borderW, L.borderH, sideBorderLen, 0.008 * S, 2, 2.4)),
        matBorder
    ));
    borderLeft.position.set(L.rugW * 0.5 - L.borderW * 0.5 - 0.008 * S, borderY, 0);

    const borderRight = markNamedPart(makeMesh(
        'carpet_border_right',
        bakeConvexEdgeHighlight(makeRoundedBox(L.borderW, L.borderH, sideBorderLen, 0.008 * S, 2, 2.4)),
        matBorder
    ));
    borderRight.position.set(-(L.rugW * 0.5 - L.borderW * 0.5 - 0.008 * S), borderY, 0);
    animGroup.add(borderFront, borderBack, borderLeft, borderRight);

    const pipeY = L.topY + 0.001 * S;
    const pipeOffsetZ = L.rugD * 0.5 - L.borderW - L.pipingW * 0.5 - 0.022 * S;
    const pipeOffsetX = L.rugW * 0.5 - L.borderW - L.pipingW * 0.5 - 0.022 * S;
    const pipeSpanX = L.rugW - 2 * L.borderW - 0.044 * S;
    const pipeSpanZ = L.rugD - 2 * L.borderW - 2 * L.pipingW - 0.052 * S;

    const pipeFront = makeMesh('carpet_piping_front', makeRoundedBox(pipeSpanX, L.pipingH, L.pipingW, 0.005 * S, 1, 2.5), matPiping);
    pipeFront.position.set(0, pipeY, pipeOffsetZ);
    const pipeBack = makeMesh('carpet_piping_back', makeRoundedBox(pipeSpanX, L.pipingH, L.pipingW, 0.005 * S, 1, 2.5), matPiping);
    pipeBack.position.set(0, pipeY, -pipeOffsetZ);
    const pipeLeft = makeMesh('carpet_piping_left', makeRoundedBox(L.pipingW, L.pipingH, pipeSpanZ, 0.005 * S, 1, 2.5), matPiping);
    pipeLeft.position.set(pipeOffsetX, pipeY, 0);
    const pipeRight = makeMesh('carpet_piping_right', makeRoundedBox(L.pipingW, L.pipingH, pipeSpanZ, 0.005 * S, 1, 2.5), matPiping);
    pipeRight.position.set(-pipeOffsetX, pipeY, 0);
    animGroup.add(pipeFront, pipeBack, pipeLeft, pipeRight);

    const studGeo = makeLatheProfile([
        [0, 0], [L.rStud, 0], [L.rStud, 0.005 * S], [L.rStud * 0.72, 0.009 * S], [0, 0.010 * S]
    ], 10);
    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tabSize, L.tabH, L.tabSize, 0.008 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.rugW * 0.5 - L.borderW * 0.5 - 0.008 * S);
            const cz = sz * (L.rugD * 0.5 - L.borderW * 0.5 - 0.008 * S);
            const tab = markNamedPart(makeMesh(`carpet_corner_tab_${tag}`, tabGeo, matLeather));
            tab.position.set(cx, borderY + L.borderH * 0.5 + L.tabH * 0.25, cz);
            const stud = makeMesh(`carpet_corner_stud_${tag}`, studGeo, matBrass);
            stud.position.set(cx, borderY + L.borderH * 0.5 + L.tabH * 0.72, cz);
            animGroup.add(tab, stud);
        }
    }
    tabGeo.dispose();
    studGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const selvedge = markNamedPart(makeMesh(
            `carpet_selvedge_${tag}`,
            makeRoundedBox(L.selvedgeW, L.selvedgeH, L.rugD - 0.04 * S, 0.007 * S, 2, 2.4),
            matPiping
        ));
        selvedge.position.set(sgn * (L.rugW * 0.5 + L.selvedgeW * 0.25), L.backH + L.pileH * 0.45, 0);
        animGroup.add(selvedge);
    }

    const makerTag = markNamedPart(makeMesh(
        'carpet_maker_tag',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.010 * S, 0.048 * S, 0.004 * S, 1, 2.5)),
        matLeather
    ));
    makerTag.position.set(0, borderY + L.borderH * 0.5 + 0.002 * S, -(L.rugD * 0.5 - L.borderW * 0.5 - 0.008 * S));
    animGroup.add(makerTag);

    const rivetGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.004 * S], [0, 0.006 * S]], 8);
    for (const sx of [-1, 1]) {
        const rivet = makeMesh(`carpet_tag_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rivet.position.set(sx * 0.052 * S, borderY + L.borderH * 0.5 + 0.006 * S, -(L.rugD * 0.5 - L.borderW * 0.5 - 0.008 * S));
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    mountSurfaceDecal('carpet_pattern_decal', pileMesh, matPattern, [L.decalW, L.decalD], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    if (hasFringe) {
        const tasselGeo = makeLatheProfile([
            [0, 0],
            [L.rTassel * 0.58, 0.008 * S],
            [L.rTassel * 0.95, 0.024 * S],
            [L.rTassel * 0.72, 0.078 * S],
            [L.rTassel * 1.05, 0.096 * S],
            [L.rTassel * 0.55, L.tasselLen - 0.004 * S],
            [0, L.tasselLen]
        ], 8);
        const fringeCount = 6;
        const zSpan = L.rugD - 0.22 * S;
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            for (let i = 0; i < fringeCount; i++) {
                const u = fringeCount > 1 ? (i / (fringeCount - 1)) - 0.5 : 0;
                const tz = u * zSpan;
                const tassel = makeMesh(`carpet_tassel_${sideTag}_${i + 1}`, tasselGeo, matFringe);
                tassel.position.set(sgn * (L.rugW * 0.5 + L.selvedgeW * 0.35), L.backH + 0.006 * S, tz);
                tassel.rotation.set(0, (rand() - 0.5) * 0.14, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
                animGroup.add(tassel);
            }
        }
        tasselGeo.dispose();
    }

    if (hasLoungeCushions) {
        const cX = -L.rugW * 0.33;
        const cZ = -L.rugD * 0.26;
        const cushionBody = markNamedPart(makeMesh(
            'carpet_floor_cushion',
            makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.048 * S, 3, 2.2),
            matCushion
        ));
        cushionBody.position.set(cX, L.topY + L.cushionH * 0.5 - 0.008 * S, cZ);
        cushionBody.rotation.y = 0.22;
        animGroup.add(cushionBody);

        const seamPts = [];
        const segs = 16;
        for (let i = 0; i <= segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const rx = L.cushionW * 0.49;
            const rz = L.cushionD * 0.49;
            const cx = Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.72) * rx;
            const cz = Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), 0.72) * rz;
            seamPts.push([cx, 0, cz]);
        }
        const cushionPiping = makeMesh(
            'carpet_cushion_piping',
            makeTaperedTube(seamPts, 0.010 * S, 20, 6, { closed: true }),
            matPiping
        );
        cushionPiping.position.set(cX, L.topY + L.cushionH * 0.52 - 0.008 * S, cZ);
        cushionPiping.rotation.y = 0.22;
        animGroup.add(cushionPiping);

        const tuftGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.002 * S], [0.024 * S, 0.010 * S], [0.014 * S, 0.018 * S], [0, 0.020 * S]
        ], 10);
        const cushionTuft = makeMesh('carpet_cushion_tuft', tuftGeo, matBrass);
        cushionTuft.position.set(cX, L.topY + L.cushionH - 0.014 * S, cZ);
        animGroup.add(cushionTuft);
        tuftGeo.dispose();

        const bX = cX + 0.24 * S;
        const bZ = cZ - 0.04 * S;
        const bolsterGeo = makeLatheProfile([
            [0, -L.bolsterLen * 0.5],
            [L.rBolster * 0.72, -L.bolsterLen * 0.46],
            [L.rBolster * 0.96, -L.bolsterLen * 0.28],
            [L.rBolster, 0],
            [L.rBolster * 0.96, L.bolsterLen * 0.28],
            [L.rBolster * 0.72, L.bolsterLen * 0.46],
            [0, L.bolsterLen * 0.5]
        ], 14);
        const bolsterMesh = markNamedPart(makeMesh('carpet_bolster_pillow', bolsterGeo, matBolster));
        bolsterMesh.position.set(bX, L.topY + L.rBolster * 0.88, bZ);
        bolsterMesh.rotation.set(0, -0.34, Math.PI * 0.5);
        animGroup.add(bolsterMesh);
        bolsterGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.020 * S, 0.002 * S], [0.018 * S, 0.012 * S], [0, 0.014 * S]], 8);
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`carpet_bolster_button_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
            const dx = Math.cos(-0.34) * sgn * (L.bolsterLen * 0.5 - 0.004 * S);
            const dz = -Math.sin(-0.34) * sgn * (L.bolsterLen * 0.5 - 0.004 * S);
            cap.position.set(bX + dx, L.topY + L.rBolster * 0.88, bZ + dz);
            cap.rotation.set(0, -0.34, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
            animGroup.add(cap);
        }
        capGeo.dispose();

        const lX = L.rugW * 0.36;
        const lZ = L.rugD * 0.28;
        const lBaseY = L.topY - 0.004 * S;
        const coasterGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.22, 0.014 * S], [L.rLantern * 1.05, 0.022 * S], [0, 0.022 * S]
        ], 14);
        const lanternBase = markNamedPart(makeMesh('carpet_lantern_base', coasterGeo, matBrass));
        lanternBase.position.set(lX, lBaseY, lZ);

        const coreGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.42, 0], [L.rLantern * 0.46, 0.055 * S], [L.rLantern * 0.24, 0.088 * S], [0, 0.102 * S]
        ], 10);
        const lanternCore = makeMesh('carpet_lantern_core', coreGeo, matGlow, false);
        lanternCore.position.set(lX, lBaseY + 0.020 * S, lZ);

        const glassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.82, 0], [L.rLantern * 0.92, 0.065 * S], [L.rLantern * 0.78, 0.125 * S], [0, 0.128 * S]
        ], 14);
        const lanternGlass = makeMesh('carpet_lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(lX, lBaseY + 0.018 * S, lZ);

        const lidGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.96, 0], [L.rLantern * 0.78, 0.028 * S], [L.rLantern * 0.28, 0.046 * S], [0, 0.052 * S]
        ], 12);
        const lanternCap = makeMesh('carpet_lantern_cap', lidGeo, matBrass);
        lanternCap.position.set(lX, lBaseY + 0.140 * S, lZ);

        const handlePts = [
            [-L.rLantern * 0.65, 0, 0],
            [-L.rLantern * 0.55, 0.058 * S, 0],
            [0, 0.082 * S, 0],
            [L.rLantern * 0.55, 0.058 * S, 0],
            [L.rLantern * 0.65, 0, 0]
        ];
        const lanternHandle = makeMesh('carpet_lantern_handle', makeTaperedTube(handlePts, 0.007 * S, 12, 6), matBrass);
        lanternHandle.position.set(lX, lBaseY + 0.152 * S, lZ);
        lanternHandle.rotation.y = 0.45;

        animGroup.add(lanternBase, lanternCore, lanternGlass, lanternCap, lanternHandle);
        coasterGeo.dispose(); coreGeo.dispose(); glassGeo.dispose(); lidGeo.dispose();
    }

    addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_carpet_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}