// Asset: woven_artisan_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Multi-layered tactile area rug with 512px woven tapestry decal, raised piping, brass corner clasps & knotted yarn fringes.
// Supports rectangular & oval_medallion silhouettes across 3 artisanal colorways with localized nightMode enamel accents.

export const meta = {
    id: 'woven_artisan_rug',
    name: 'Woven Artisan Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_decor', 'surface_placement', 'room_anchor'],
    sceneTags: ['rug', 'carpet', 'interior', 'furniture', 'fabric', 'woven', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'persian_crimson', options: ['persian_crimson', 'nordic_cream', 'moroccan_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.00, min: 1.40, max: 2.60, step: 0.20 },
        rugShape: { type: 'select', group: 'structure', default: 'rectangular', options: ['rectangular', 'oval_medallion'] },
        hasFringes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Persian Crimson Rug', values: { colorway: 'persian_crimson', accentColor: '', widthSpan: 2.00, rugShape: 'rectangular', hasFringes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Mat', values: { colorway: 'nordic_cream', accentColor: '', widthSpan: 1.40, rugShape: 'rectangular', hasFringes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Moroccan Carpet', values: { colorway: 'moroccan_indigo', accentColor: '', widthSpan: 2.60, rugShape: 'rectangular', hasFringes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Candlelit Oval Medallion', values: { colorway: 'persian_crimson', accentColor: '#FF9E2C', widthSpan: 2.20, rugShape: 'oval_medallion', hasFringes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Oval Runner', values: { colorway: 'nordic_cream', accentColor: '#00E5FF', widthSpan: 1.80, rugShape: 'oval_medallion', hasFringes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cozy_tufted_armchair', 'walnut_coffee_table', 'woven_rattan_floor_lamp', 'ceramic_planter_pot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['persian_crimson', 'nordic_cream', 'moroccan_indigo'], 'persian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.40, 2.60, 2.00);
    const rugShape = pick(options.rugShape, ['rectangular', 'oval_medallion'], 'rectangular');
    const hasFringes = options.hasFringes !== undefined ? Boolean(options.hasFringes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, rugShape, hasFringes, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        persian_crimson: {
            pile: '#9B2C38', border: '#27364F', fringe: '#EFE3C8', pad: '#3B322C',
            leather: '#5A3A22', brass: '#D4A24C', glow: '#FF9E2C',
            motifBg: '#8F2632', motifMain: '#E8C684', motifSub: '#23334D', motifHi: '#FFF6E5'
        },
        nordic_cream: {
            pile: '#E8DEC8', border: '#6C7A6E', fringe: '#FAF4E6', pad: '#4A433B',
            leather: '#7A5233', brass: '#C8A86B', glow: '#FFF0A8',
            motifBg: '#E2D6BE', motifMain: '#4F5D52', motifSub: '#B87E56', motifHi: '#FFFDF7'
        },
        moroccan_indigo: {
            pile: '#26436E', border: '#C97B3A', fringe: '#F2E7D0', pad: '#2C313A',
            leather: '#4E311E', brass: '#D8AB54', glow: '#00E5FF',
            motifBg: '#213B63', motifMain: '#F2E4C6', motifSub: '#D07D3A', motifHi: '#8FD3F4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.persian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rugW: widthSpan * S,
        rugD: widthSpan * 0.68 * S,
        padH: 0.010 * S,
        pileH: 0.028 * S,
        pileBotY: 0.004 * S,
        rugTopY: 0.032 * S,
        pipingH: 0.034 * S,
        pipingW: 0.036 * S,
        innerInset: 0.145 * S,
        ribW: 0.024 * S,
        ribH: 0.014 * S,
        rPad: 0.048 * S,
        rStud: 0.014 * S,
        rRivet: 0.006 * S,
        fringeLen: 0.115 * S,
        rFringe: 0.011 * S
    });

    const matPile = makeMat('mat_rug_pile', 'primary_surface', {
        color: pal.pile, roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matBorder = makeMat('mat_rug_border', 'cloth_accent', {
        color: pal.border, roughness: 0.84, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket', weathering: roleProfile.weatheringPreset
    });
    const matFringe = makeMat('mat_rug_fringe', 'secondary_trim', {
        color: pal.fringe, roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matUnderpad = makeMat('mat_rug_underpad', 'secondary_trim', {
        color: pal.pad, roughness: 0.92, metalness: 0.0,
        microTexture: true, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_rug_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'leather'
    });
    const matBrass = makeMat('mat_rug_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStud = makeMat('mat_rug_stud', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTapestry = makeCanvasDecal('mat_rug_tapestry', (ctx, w, h) => {
        ctx.fillStyle = pal.motifBg;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.lineWidth = 2;
        for (let y = 4; y < h; y += 8) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(0,0,0,0.06)';
        for (let x = 4; x < w; x += 8) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }

        const pad = Math.round(w * 0.06);
        ctx.strokeStyle = pal.motifSub;
        ctx.lineWidth = 14;
        if (rugShape === 'oval_medallion') {
            ctx.beginPath();
            ctx.ellipse(w * 0.5, h * 0.5, w * 0.44, h * 0.44, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = pal.motifMain;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.ellipse(w * 0.5, h * 0.5, w * 0.39, h * 0.39, 0, 0, Math.PI * 2);
            ctx.stroke();
        } else {
            ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
            ctx.strokeStyle = pal.motifMain;
            ctx.lineWidth = 5;
            ctx.strokeRect(pad + 18, pad + 18, w - (pad + 18) * 2, h - (pad + 18) * 2);
            ctx.fillStyle = pal.motifHi;
            const dotStep = 28;
            for (let x = pad + 26; x <= w - pad - 26; x += dotStep) {
                ctx.fillRect(x - 3, pad - 3, 6, 6);
                ctx.fillRect(x - 3, h - pad - 3, 6, 6);
            }
            for (let y = pad + 26; y <= h - pad - 26; y += dotStep) {
                ctx.fillRect(pad - 3, y - 3, 6, 6);
                ctx.fillRect(w - pad - 3, y - 3, 6, 6);
            }
        }

        const cx = w * 0.5, cy = h * 0.5;
        const rx = w * 0.28, ry = h * 0.28;
        ctx.fillStyle = pal.motifSub;
        ctx.beginPath();
        ctx.moveTo(cx, cy - ry);
        ctx.lineTo(cx + rx, cy);
        ctx.lineTo(cx, cy + ry);
        ctx.lineTo(cx - rx, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.motifMain;
        ctx.lineWidth = 7;
        ctx.stroke();

        ctx.fillStyle = pal.motifMain;
        ctx.beginPath();
        ctx.moveTo(cx, cy - ry * 0.56);
        ctx.lineTo(cx + rx * 0.56, cy);
        ctx.lineTo(cx, cy + ry * 0.56);
        ctx.lineTo(cx - rx * 0.56, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.motifHi;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.motifSub;
        ctx.lineWidth = 5;
        ctx.stroke();

        const corners = [
            [w * 0.22, h * 0.22], [w * 0.78, h * 0.22],
            [w * 0.22, h * 0.78], [w * 0.78, h * 0.78]
        ];
        for (const [qx, qy] of corners) {
            ctx.fillStyle = pal.motifMain;
            ctx.beginPath();
            ctx.moveTo(qx, qy - 18); ctx.lineTo(qx + 18, qy);
            ctx.lineTo(qx, qy + 18); ctx.lineTo(qx - 18, qy);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = pal.motifHi;
            ctx.beginPath();
            ctx.arc(qx, qy, 5, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, roughness: 0.86, metalness: 0.0,
        transparent: true, clipCircle: rugShape === 'oval_medallion'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.persian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rug_pile) matByName.mat_rug_pile.color.set(p.pile);
        if (matByName.mat_rug_border) matByName.mat_rug_border.color.set(p.border);
        if (matByName.mat_rug_fringe) matByName.mat_rug_fringe.color.set(p.fringe);
        if (matByName.mat_rug_underpad) matByName.mat_rug_underpad.color.set(p.pad);
        if (matByName.mat_rug_leather) matByName.mat_rug_leather.color.set(p.leather);
        if (matByName.mat_rug_brass) matByName.mat_rug_brass.color.set(p.brass);
        if (matByName.mat_rug_stud) {
            matByName.mat_rug_stud.color.set(g);
            setDayEmissive(matByName.mat_rug_stud, g, 0.18);
            setNightEmissive(matByName.mat_rug_stud, g, 1.45);
        }
    });

    const makeEllipse2D = (rx, rz, segs = 28) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rx, Math.sin(a) * rz]);
        }
        return pts;
    };

    const makeEllipseRing3D = (rx, rz, y, segs = 32) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rx, y, Math.sin(a) * rz]);
        }
        return pts;
    };

    let rugBody;
    if (rugShape === 'oval_medallion') {
        const padGeo = makeBeveledExtrude(makeEllipse2D(L.rugW * 0.5 - 0.035 * S, L.rugD * 0.5 - 0.035 * S, 24), L.padH, 0.002 * S, { axis: 'y', bevelSegments: 1 });
        const underpad = markNamedPart(makeMesh('rug_underpad', padGeo, matUnderpad));
        underpad.position.set(0, L.padH * 0.5, 0);
        animGroup.add(underpad);

        const bodyGeo = makeBeveledExtrude(makeEllipse2D(L.rugW * 0.5, L.rugD * 0.5, 28), L.pileH - 0.008 * S, 0.006 * S, { axis: 'y', bevelSegments: 2 });
        rugBody = markNamedPart(makeMesh('rug_body_main', bodyGeo, matPile));
        rugBody.position.set(0, L.pileBotY + L.pileH * 0.5, 0);
        animGroup.add(rugBody);

        const outerRingGeo = makeTaperedTube(makeEllipseRing3D(L.rugW * 0.5 - 0.012 * S, L.rugD * 0.5 - 0.012 * S, L.rugTopY - 0.004 * S, 32), 0.015 * S, 32, 8, { closed: true });
        const outerRing = markNamedPart(makeMesh('rug_piping_outer', outerRingGeo, matBorder));
        animGroup.add(outerRing);

        const innerRingGeo = makeTaperedTube(makeEllipseRing3D(L.rugW * 0.5 - L.innerInset, L.rugD * 0.5 - L.innerInset, L.rugTopY + 0.002 * S, 28), 0.011 * S, 28, 8, { closed: true });
        const innerRing = markNamedPart(makeMesh('rug_piping_inner', innerRingGeo, matFringe));
        animGroup.add(innerRing);

        const outerBandRx = L.rugW * 0.5 - 0.072 * S;
        const outerBandRz = L.rugD * 0.5 - 0.072 * S;
        const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.056 * S, 0.006 * S, 1, 2.5));
        const cardinalAngles = [
            ['n', Math.PI * 0.5], ['s', -Math.PI * 0.5], ['e', 0], ['w', Math.PI]
        ];
        for (const [tag, ang] of cardinalAngles) {
            const tab = makeMesh(`rug_cardinal_weave_${tag}`, cardGeo, matBorder);
            tab.position.set(Math.cos(ang) * outerBandRx, L.rugTopY + 0.002 * S, Math.sin(ang) * outerBandRz);
            tab.rotation.y = Math.PI * 0.25;
            animGroup.add(tab);
        }
        cardGeo.dispose();
    } else {
        const underpad = markNamedPart(makeMesh('rug_underpad', makeRoundedBox(L.rugW - 0.06 * S, L.padH, L.rugD - 0.06 * S, 0.004 * S, 1, 2.5), matUnderpad));
        underpad.position.set(0, L.padH * 0.5, 0);
        animGroup.add(underpad);

        rugBody = markNamedPart(makeMesh('rug_body_main', makeRoundedBox(L.rugW, L.pileH, L.rugD, 0.010 * S, 2, roleProfile.smoothness), matPile));
        rugBody.position.set(0, L.pileBotY + L.pileH * 0.5, 0);
        animGroup.add(rugBody);

        const pipeNSGeo = makeRoundedBox(L.rugW - 0.14 * S, L.pipingH, L.pipingW, 0.012 * S, 2, 2.4);
        for (const sz of [-1, 1]) {
            const pNS = markNamedPart(makeMesh(`rug_piping_${sz > 0 ? 's' : 'n'}`, pipeNSGeo, matBorder));
            pNS.position.set(0, L.pileBotY + L.pipingH * 0.5, sz * (L.rugD * 0.5 - L.pipingW * 0.5));
            animGroup.add(pNS);
        }
        pipeNSGeo.dispose();

        const pipeEWGeo = makeRoundedBox(L.pipingW, L.pipingH, L.rugD - 0.14 * S, 0.012 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const pEW = markNamedPart(makeMesh(`rug_piping_${sx > 0 ? 'e' : 'w'}`, pipeEWGeo, matBorder));
            pEW.position.set(sx * (L.rugW * 0.5 - L.pipingW * 0.5), L.pileBotY + L.pipingH * 0.5, 0);
            animGroup.add(pEW);
        }
        pipeEWGeo.dispose();

        const innerW = L.rugW - L.innerInset * 2;
        const innerD = L.rugD - L.innerInset * 2;
        const ribNSGeo = makeRoundedBox(innerW + L.ribW, L.ribH, L.ribW, 0.006 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const rNS = makeMesh(`rug_inner_rib_${sz > 0 ? 's' : 'n'}`, ribNSGeo, matFringe);
            rNS.position.set(0, L.rugTopY + 0.001 * S, sz * (innerD * 0.5));
            animGroup.add(rNS);
        }
        ribNSGeo.dispose();

        const ribEWGeo = makeRoundedBox(L.ribW, L.ribH, innerD - L.ribW - 0.008 * S, 0.006 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const rEW = makeMesh(`rug_inner_rib_${sx > 0 ? 'e' : 'w'}`, ribEWGeo, matFringe);
            rEW.position.set(sx * (innerW * 0.5), L.rugTopY + 0.001 * S, 0);
            animGroup.add(rEW);
        }
        ribEWGeo.dispose();
    }

    const decalW = rugShape === 'oval_medallion' ? L.rugW - 0.36 * S : L.rugW - 0.38 * S;
    const decalD = rugShape === 'oval_medallion' ? L.rugD - 0.36 * S : L.rugD - 0.38 * S;
    mountSurfaceDecal('rug_top_tapestry_decal', rugBody, matTapestry, [decalW, decalD], {
        face: '+y',
        shape: rugShape === 'oval_medallion' ? 'circle' : 'rect',
        surfaceOffset: 0.0045 * S,
        conformToSurface: false
    });

    const cornerPadGeo = makeLatheProfile([
        [0, 0], [L.rPad, 0], [L.rPad * 0.96, 0.012 * S], [L.rPad * 0.68, 0.018 * S], [0, 0.019 * S]
    ], 10);
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.056 * S, 0.006 * S, 1, 2.6));
    const studGeo = makeLatheProfile([
        [0, 0], [L.rStud, 0], [L.rStud * 0.92, 0.007 * S], [L.rStud * 0.45, 0.012 * S], [0, 0.013 * S]
    ], 8);

    const cornerCoords = rugShape === 'oval_medallion'
        ? [
            ['fl', (L.rugW * 0.5 - 0.072 * S) * 0.707, (L.rugD * 0.5 - 0.072 * S) * 0.707],
            ['fr', -(L.rugW * 0.5 - 0.072 * S) * 0.707, (L.rugD * 0.5 - 0.072 * S) * 0.707],
            ['bl', (L.rugW * 0.5 - 0.072 * S) * 0.707, -(L.rugD * 0.5 - 0.072 * S) * 0.707],
            ['br', -(L.rugW * 0.5 - 0.072 * S) * 0.707, -(L.rugD * 0.5 - 0.072 * S) * 0.707]
        ]
        : [
            ['fl', L.rugW * 0.5 - 0.058 * S, L.rugD * 0.5 - 0.058 * S],
            ['fr', -(L.rugW * 0.5 - 0.058 * S), L.rugD * 0.5 - 0.058 * S],
            ['bl', L.rugW * 0.5 - 0.058 * S, -(L.rugD * 0.5 - 0.058 * S)],
            ['br', -(L.rugW * 0.5 - 0.058 * S), -(L.rugD * 0.5 - 0.058 * S)]
        ];

    for (const [tag, cx, cz] of cornerCoords) {
        const cPad = markNamedPart(makeMesh(`rug_corner_pad_${tag}`, cornerPadGeo, matBorder));
        cPad.position.set(cx, L.rugTopY - 0.008 * S, cz);
        const clasp = markNamedPart(makeMesh(`rug_brass_clasp_${tag}`, claspGeo, matBrass));
        clasp.position.set(cx, L.rugTopY + 0.009 * S, cz);
        clasp.rotation.y = Math.PI * 0.25;
        const stud = makeMesh(`rug_corner_stud_${tag}`, studGeo, matStud, false);
        stud.position.set(cx, L.rugTopY + 0.015 * S, cz);
        animGroup.add(cPad, clasp, stud);
    }
    cornerPadGeo.dispose();
    claspGeo.dispose();
    studGeo.dispose();

    const rearTagZ = -(L.rugD * 0.5 - 0.075 * S);
    const rearTagLeather = markNamedPart(makeMesh('rug_rear_tag_leather', makeRoundedBox(0.16 * S, 0.010 * S, 0.068 * S, 0.004 * S, 1, 2.5), matLeather));
    rearTagLeather.position.set(0, L.rugTopY + 0.002 * S, rearTagZ);
    const rearTagPlate = markNamedPart(makeMesh('rug_rear_tag_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.008 * S, 0.040 * S, 0.003 * S, 1, 2.6)), matBrass));
    rearTagPlate.position.set(0, L.rugTopY + 0.008 * S, rearTagZ);
    animGroup.add(rearTagLeather, rearTagPlate);

    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.005 * S], [0, 0.006 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        const riv = makeMesh(`rug_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        riv.position.set(sx * 0.064 * S, L.rugTopY + 0.006 * S, rearTagZ);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const cordX = cornerCoords[0][1];
    const cordZ = cornerCoords[0][2];
    const cordLoopGeo = makeTaperedTube([
        [cordX + 0.015 * S, L.rugTopY + 0.002 * S, cordZ + 0.015 * S],
        [cordX + 0.055 * S, L.rugTopY + 0.012 * S, cordZ + 0.042 * S],
        [cordX + 0.042 * S, L.rugTopY + 0.006 * S, cordZ + 0.072 * S],
        [cordX + 0.010 * S, L.rugTopY + 0.002 * S, cordZ + 0.030 * S]
    ], [0.007 * S, 0.008 * S, 0.007 * S, 0.006 * S], 12, 6);
    const cordLoop = makeMesh('rug_accent_cord_loop', cordLoopGeo, matFringe);
    const knotGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0.004 * S], [0.016 * S, 0.012 * S], [0.010 * S, 0.018 * S], [0, 0.019 * S]
    ], 8);
    const cordKnot = makeMesh('rug_accent_knot', knotGeo, matFringe);
    cordKnot.position.set(cordX + 0.024 * S, L.rugTopY - 0.002 * S, cordZ + 0.024 * S);
    animGroup.add(cordLoop, cordKnot);
    knotGeo.dispose();

    if (hasFringes) {
        const fringeGeo = makeLatheProfile([
            [0, 0], [L.rFringe * 0.85, 0.005 * S], [L.rFringe * 1.15, 0.016 * S],
            [L.rFringe * 0.65, 0.032 * S], [L.rFringe * 0.95, L.fringeLen * 0.72],
            [L.rFringe * 0.55, L.fringeLen * 0.94], [0, L.fringeLen]
        ], 8);

        const countPerSide = 6;
        const zSpan = rugShape === 'oval_medallion' ? L.rugD * 0.58 : L.rugD - 0.16 * S;
        const halfA = L.rugW * 0.5;
        const halfB = L.rugD * 0.5;

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            if (rugShape === 'rectangular') {
                const barGeo = makeRoundedBox(0.026 * S, 0.024 * S, L.rugD - 0.08 * S, 0.008 * S, 1, 2.4);
                const bar = markNamedPart(makeMesh(`rug_fringe_bar_${sideTag}`, barGeo, matFringe));
                bar.position.set(sx * (halfA + 0.004 * S), 0.015 * S, 0);
                animGroup.add(bar);
            } else {
                const arcPts = [];
                for (let k = 0; k <= 8; k++) {
                    const t = -0.5 + k / 8;
                    const z = t * zSpan;
                    const x = sx * (halfA * Math.sqrt(Math.max(0.04, 1 - (z / halfB) * (z / halfB))) + 0.004 * S);
                    arcPts.push([x, 0.015 * S, z]);
                }
                const barGeo = makeTaperedTube(arcPts, 0.012 * S, 12, 6);
                const bar = markNamedPart(makeMesh(`rug_fringe_bar_${sideTag}`, barGeo, matFringe));
                animGroup.add(bar);
            }

            for (let i = 0; i < countPerSide; i++) {
                const frac = countPerSide === 1 ? 0 : (i / (countPerSide - 1)) - 0.5;
                const zPos = frac * zSpan;
                const edgeX = rugShape === 'oval_medallion'
                    ? halfA * Math.sqrt(Math.max(0.04, 1 - (zPos / halfB) * (zPos / halfB)))
                    : halfA;
                const tassel = makeMesh(`rug_fringe_${sideTag}_${i}`, fringeGeo, matFringe);
                tassel.position.set(sx * (edgeX - 0.004 * S), L.rFringe + 0.002 * S, zPos);
                tassel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                tassel.rotation.y = (rand() - 0.5) * 0.14;
                animGroup.add(tassel);
            }
        }
        fringeGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.rugTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, L.rugTopY, L.rugD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_rug_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}