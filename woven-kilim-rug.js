// Asset: woven_kilim_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Sculpted flat-weave Anatolian kilim rug with 3D selvedges, braided fringe, Moroccan pouf & brass lantern.

export const meta = {
    id: 'woven_kilim_rug',
    name: 'Woven Kilim Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_decor', 'surface_placement', 'cozy_lounge_accent'],
    sceneTags: ['rug', 'kilim', 'carpet', 'textile', 'interior', 'furniture', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'anatolian_crimson', options: ['anatolian_crimson', 'indigo_nomad', 'saffron_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.50, max: 2.70, step: 0.15 },
        hasFringe: { type: 'boolean', group: 'structure', default: true },
        hasLoungePouf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Anatolian Crimson Hero', values: { colorway: 'anatolian_crimson', accentColor: '', widthSpan: 2.10, hasFringe: true, hasLoungePouf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Flat-Weave Mat', values: { colorway: 'indigo_nomad', accentColor: '', widthSpan: 1.50, hasFringe: false, hasLoungePouf: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Oasis Lounge Rug', values: { colorway: 'saffron_oasis', accentColor: '', widthSpan: 2.70, hasFringe: true, hasLoungePouf: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Evening Lounge', values: { colorway: 'anatolian_crimson', accentColor: '#FF9E2C', widthSpan: 2.25, hasFringe: true, hasLoungePouf: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Indigo Nomad Runner', values: { colorway: 'indigo_nomad', accentColor: '#00E5FF', widthSpan: 1.95, hasFringe: true, hasLoungePouf: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['moroccan_floor_pouf', 'artisan_low_tea_table', 'pierced_brass_lantern', 'woven_rattan_armchair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['anatolian_crimson', 'indigo_nomad', 'saffron_oasis'], 'anatolian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.70, 2.10);
    const hasFringe = options.hasFringe !== undefined ? Boolean(options.hasFringe) : true;
    const hasLoungePouf = options.hasLoungePouf !== undefined ? Boolean(options.hasLoungePouf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasFringe, hasLoungePouf, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        anatolian_crimson: {
            base: '#9E3136', trim: '#2B4C59', field: '#B43A3F', dark: '#2E2426',
            cream: '#F2E5CF', leather: '#7D4A2A', brass: '#D4A24C', motif: '#E2A84B', glow: '#FF9E2C'
        },
        indigo_nomad: {
            base: '#2C466B', trim: '#B85D3B', field: '#32527A', dark: '#1E2838',
            cream: '#EFE7D8', leather: '#63412B', brass: '#C9A86A', motif: '#56A3A6', glow: '#FFD166'
        },
        saffron_oasis: {
            base: '#C47E2C', trim: '#2E6254', field: '#D18B34', dark: '#36271C',
            cream: '#F6EBD6', leather: '#8C4E2C', brass: '#DCAD52', motif: '#C93B4B', glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.anatolian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rugW: widthSpan * S,
        rugD: widthSpan * 0.69 * S,
        underlayH: 0.006 * S,
        bodyH: 0.020 * S,
        rugTopY: 0.024 * S,
        selvedgeW: 0.044 * S,
        endHemD: 0.068 * S,
        borderThick: 0.030 * S,
        fieldW: widthSpan * 0.64 * S,
        fieldD: widthSpan * 0.69 * 0.62 * S,
        fringeLen: 0.125 * S,
        fringeCount: Math.max(6, Math.round(widthSpan * 4)),
        rPouf: 0.20 * S,
        poufH: 0.21 * S,
        poufX: -widthSpan * 0.415 * S,
        poufZ: -widthSpan * 0.69 * 0.37 * S,
        rTray: 0.125 * S,
        trayX: widthSpan * 0.42 * S,
        trayZ: -widthSpan * 0.69 * 0.35 * S,
        rLantern: 0.068 * S,
        lanternH: 0.23 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWoolBase = makeMat('mat_kilim_base', 'primary_surface', {
        color: pal.base, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWoolTrim = makeMat('mat_kilim_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matFringe = makeMat('mat_kilim_fringe', 'secondary_trim', {
        color: pal.cream, roughness: 0.90, metalness: 0.0, microKind: 'cloth'
    });
    const matUnderlay = makeMat('mat_kilim_underlay', 'secondary_trim', {
        color: '#2B2E33', roughness: 0.92, metalness: 0.0, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_kilim_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_kilim_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_kilim_glass', 'glass_clear', {
        color: '#FFE9C2', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_kilim_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matTapestry = makeCanvasDecal('mat_kilim_tapestry', (ctx, w, h) => {
        ctx.fillStyle = pal.field;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.dark;
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 28;
        ctx.strokeRect(36, 36, w - 72, h - 72);

        const step = 28;
        ctx.fillStyle = pal.cream;
        for (let x = 52; x < w - 52; x += step) {
            ctx.beginPath();
            ctx.moveTo(x, 24);
            ctx.lineTo(x + step * 0.5, 46);
            ctx.lineTo(x + step, 24);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(x, h - 24);
            ctx.lineTo(x + step * 0.5, h - 46);
            ctx.lineTo(x + step, h - 24);
            ctx.closePath();
            ctx.fill();
        }
        for (let y = 52; y < h - 52; y += step) {
            ctx.beginPath();
            ctx.moveTo(24, y);
            ctx.lineTo(46, y + step * 0.5);
            ctx.lineTo(24, y + step);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(w - 24, y);
            ctx.lineTo(w - 46, y + step * 0.5);
            ctx.lineTo(w - 24, y + step);
            ctx.closePath();
            ctx.fill();
        }

        ctx.strokeStyle = pal.motif;
        ctx.lineWidth = 8;
        ctx.strokeRect(60, 60, w - 120, h - 120);

        const drawSteppedDiamond = (cx, cy, rx, ry, fillHex) => {
            ctx.fillStyle = fillHex;
            ctx.beginPath();
            ctx.moveTo(cx, cy - ry);
            ctx.lineTo(cx + rx * 0.35, cy - ry * 0.65);
            ctx.lineTo(cx + rx * 0.65, cy - ry * 0.65);
            ctx.lineTo(cx + rx * 0.65, cy - ry * 0.35);
            ctx.lineTo(cx + rx, cy);
            ctx.lineTo(cx + rx * 0.65, cy + ry * 0.35);
            ctx.lineTo(cx + rx * 0.65, cy + ry * 0.65);
            ctx.lineTo(cx + rx * 0.35, cy + ry * 0.65);
            ctx.lineTo(cx, cy + ry);
            ctx.lineTo(cx - rx * 0.35, cy + ry * 0.65);
            ctx.lineTo(cx - rx * 0.65, cy + ry * 0.65);
            ctx.lineTo(cx - rx * 0.65, cy + ry * 0.35);
            ctx.lineTo(cx - rx, cy);
            ctx.lineTo(cx - rx * 0.65, cy - ry * 0.35);
            ctx.lineTo(cx - rx * 0.65, cy - ry * 0.65);
            ctx.lineTo(cx - rx * 0.35, cy - ry * 0.65);
            ctx.closePath();
            ctx.fill();
        };

        const centers = [
            { x: w * 0.24, rx: 64, ry: 88 },
            { x: w * 0.50, rx: 86, ry: 124 },
            { x: w * 0.76, rx: 64, ry: 88 }
        ];
        for (const c of centers) {
            drawSteppedDiamond(c.x, h * 0.5, c.rx, c.ry, pal.dark);
            drawSteppedDiamond(c.x, h * 0.5, c.rx * 0.76, c.ry * 0.76, pal.cream);
            drawSteppedDiamond(c.x, h * 0.5, c.rx * 0.50, c.ry * 0.50, pal.trim);
            drawSteppedDiamond(c.x, h * 0.5, c.rx * 0.26, c.ry * 0.26, pal.motif);
        }

        const corners = [[94, 94], [w - 94, 94], [94, h - 94], [w - 94, h - 94]];
        for (const [cx, cy] of corners) {
            drawSteppedDiamond(cx, cy, 24, 24, pal.cream);
            drawSteppedDiamond(cx, cy, 12, 12, pal.dark);
        }

        for (let y = 0; y < h; y += 4) {
            ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.055)';
            ctx.fillRect(0, y, w, 2);
        }
        for (let x = 0; x < w; x += 6) {
            ctx.fillStyle = 'rgba(0,0,0,0.03)';
            ctx.fillRect(x, 0, 2, h);
        }
    }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0, alphaTest: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.anatolian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kilim_base) matByName.mat_kilim_base.color.set(p.base);
        if (matByName.mat_kilim_trim) matByName.mat_kilim_trim.color.set(p.trim);
        if (matByName.mat_kilim_fringe) matByName.mat_kilim_fringe.color.set(p.cream);
        if (matByName.mat_kilim_leather) matByName.mat_kilim_leather.color.set(p.leather);
        if (matByName.mat_kilim_brass) matByName.mat_kilim_brass.color.set(p.brass);
        if (matByName.mat_kilim_glow) {
            matByName.mat_kilim_glow.color.set(g);
            setDayEmissive(matByName.mat_kilim_glow, g, 0.25);
            setNightEmissive(matByName.mat_kilim_glow, g, 1.65);
        }
    });

    const rugGroup = makeGroup('kilim_rug_assembly');
    animGroup.add(rugGroup);

    const underlay = markNamedPart(makeMesh(
        'rug_underlay_pad',
        makeRoundedBox(L.rugW - 0.06 * S, L.underlayH, L.rugD - 0.06 * S, 0.003 * S, 1, 2.5),
        matUnderlay
    ));
    underlay.position.set(0, L.underlayH * 0.5, 0);
    rugGroup.add(underlay);

    const mainBody = markNamedPart(makeMesh(
        'rug_main_body',
        makeRoundedBox(L.rugW, L.bodyH, L.rugD, 0.008 * S, 2, L.smooth),
        matWoolBase
    ));
    mainBody.position.set(0, L.rugTopY - L.bodyH * 0.5, 0);
    rugGroup.add(mainBody);

    mountSurfaceDecal('rug_tapestry_pattern', mainBody, matTapestry, [L.fieldW, L.fieldD], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: rugGroup
    });

    const selvedgeGeo = makeRoundedBox(L.selvedgeW, L.bodyH + 0.005 * S, L.rugD - 0.014 * S, 0.009 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const selvedge = markNamedPart(makeMesh(`rug_selvedge_${tag}`, selvedgeGeo, matWoolTrim));
        selvedge.position.set(sx * (L.rugW * 0.5 - L.selvedgeW * 0.42), L.rugTopY - L.bodyH * 0.5 + 0.0025 * S, 0);
        rugGroup.add(selvedge);
    }
    selvedgeGeo.dispose();

    const endHemW = L.rugW - L.selvedgeW * 2.15;
    const endHemGeo = makeRoundedBox(endHemW, L.bodyH + 0.003 * S, L.endHemD, 0.008 * S, 2, 2.4);
    const weftRibGeo = makeRoundedBox(endHemW * 0.22, 0.006 * S, 0.018 * S, 0.003 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const hemZ = sz * (L.rugD * 0.5 - L.endHemD * 0.44);
        const endHem = markNamedPart(makeMesh(`rug_end_hem_${tag}`, endHemGeo, matWoolTrim));
        endHem.position.set(0, L.rugTopY - L.bodyH * 0.5 + 0.0015 * S, hemZ);
        rugGroup.add(endHem);

        for (let i = 0; i < 3; i++) {
            const rx = (i - 1) * (endHemW * 0.30);
            const rib = makeMesh(`rug_weft_rib_${tag}_${i}`, weftRibGeo, matFringe);
            rib.position.set(rx, L.rugTopY + 0.004 * S, hemZ);
            rugGroup.add(rib);
        }
    }
    endHemGeo.dispose();
    weftRibGeo.dispose();

    const borderXGeo = makeRoundedBox(L.borderThick, 0.008 * S, L.fieldD + L.borderThick * 2.0, 0.003 * S, 1, 2.4);
    const borderZGeo = makeRoundedBox(L.fieldW - 0.006 * S, 0.006 * S, L.borderThick, 0.003 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`rug_border_rail_${sx > 0 ? 'l' : 'r'}`, borderXGeo, matFringe));
        rail.position.set(sx * (L.fieldW * 0.5 + L.borderThick * 0.55), L.rugTopY + 0.002 * S, 0);
        rugGroup.add(rail);
    }
    for (const sz of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`rug_border_rail_${sz > 0 ? 'f' : 'b'}`, borderZGeo, matWoolTrim));
        rail.position.set(0, L.rugTopY + 0.0015 * S, sz * (L.fieldD * 0.5 + L.borderThick * 0.55));
        rugGroup.add(rail);
    }
    borderXGeo.dispose();
    borderZGeo.dispose();

    const rBead = 0.017 * S;
    const cornerBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rBead * 1.1, 0.002 * S], [rBead, 0.010 * S], [rBead * 0.55, 0.016 * S], [0, 0.018 * S]
    ], 10));
    const stitchBandGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.rugW * 0.5 - 0.024 * S);
            const cz = sz * (L.rugD * 0.5 - 0.024 * S);
            const bead = markNamedPart(makeMesh(`rug_corner_clasp_${tag}`, cornerBeadGeo, matBrass));
            bead.position.set(cx, L.rugTopY + 0.001 * S, cz);
            const stitch = makeMesh(`rug_corner_stitch_${tag}`, stitchBandGeo, matFringe);
            stitch.position.set(cx - sx * 0.036 * S, L.rugTopY + 0.002 * S, cz - sz * 0.018 * S);
            stitch.rotation.y = sx * sz * -0.785;
            rugGroup.add(bead, stitch);
        }
    }
    cornerBeadGeo.dispose();
    stitchBandGeo.dispose();

    if (hasFringe) {
        const knotGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0.003 * S], [0.011 * S, 0.010 * S], [0.007 * S, 0.018 * S], [0, 0.020 * S]
        ], 8);
        const spanW = endHemW * 0.90;
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const edgeZ = sz * (L.rugD * 0.5 - 0.006 * S);
            for (let i = 0; i < L.fringeCount; i++) {
                const u = L.fringeCount > 1 ? (i / (L.fringeCount - 1) - 0.5) : 0;
                const fx = u * spanW;
                const driftX = (rand() - 0.5) * 0.022 * S;
                const lenVar = L.fringeLen * (0.90 + rand() * 0.20);
                const pts = [
                    [fx, L.rugTopY * 0.52, edgeZ - sz * 0.012 * S],
                    [fx + driftX * 0.35, 0.009 * S, edgeZ + sz * lenVar * 0.36],
                    [fx + driftX * 0.78, 0.007 * S, edgeZ + sz * lenVar * 0.72],
                    [fx + driftX, 0.006 * S, edgeZ + sz * lenVar]
                ];
                const tasselGeo = makeTaperedTube(pts, [0.0065 * S, 0.0075 * S, 0.0085 * S, 0.0045 * S], 5, 6);
                const tassel = makeMesh(`rug_fringe_${tag}_${i}`, tasselGeo, matFringe);
                const knot = makeMesh(`rug_fringe_knot_${tag}_${i}`, knotGeo, matWoolTrim);
                knot.position.set(fx, L.rugTopY * 0.52, edgeZ + sz * 0.004 * S);
                knot.rotation.x = sz * Math.PI * 0.5;
                rugGroup.add(tassel, knot);
            }
        }
        knotGeo.dispose();
    }

    if (hasLoungePouf) {
        const poufGroup = makeGroup('kilim_lounge_pouf_group');
        poufGroup.position.set(L.poufX, L.rugTopY - 0.004 * S, L.poufZ);
        poufGroup.rotation.y = 0.24;
        animGroup.add(poufGroup);

        const poufBodyGeo = makeLatheProfile([
            [0, 0],
            [L.rPouf * 0.84, 0.005 * S],
            [L.rPouf * 1.02, L.poufH * 0.30],
            [L.rPouf * 1.04, L.poufH * 0.58],
            [L.rPouf * 0.90, L.poufH * 0.88],
            [L.rPouf * 0.42, L.poufH * 0.98],
            [0, L.poufH * 0.94]
        ], 16);
        const poufBody = markNamedPart(makeMesh('rug_pouf_body', poufBodyGeo, matLeather));
        const pipeGeo = new THREE.TorusGeometry(L.rPouf * 0.86, 0.011 * S, 6, 18);
        const pipeTop = makeMesh('rug_pouf_piping_top', pipeGeo, matFringe);
        pipeTop.rotation.x = Math.PI * 0.5;
        pipeTop.position.y = L.poufH * 0.86;
        const pipeBot = makeMesh('rug_pouf_piping_bot', pipeGeo, matWoolTrim);
        pipeBot.rotation.x = Math.PI * 0.5;
        pipeBot.position.y = 0.018 * S;
        const poufBtn = makeMesh('rug_pouf_button', makeLatheProfile([
            [0, 0], [0.028 * S, 0.004 * S], [0.024 * S, 0.014 * S], [0, 0.017 * S]
        ], 10), matBrass);
        poufBtn.position.y = L.poufH * 0.93;
        poufGroup.add(poufBody, pipeTop, pipeBot, poufBtn);

        const pTasselGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.005 * S], [0.011 * S, 0.024 * S], [0.006 * S, 0.036 * S], [0, 0.038 * S]
        ], 8);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + 0.4;
            const pt = makeMesh(`rug_pouf_tassel_${i}`, pTasselGeo, matWoolBase);
            pt.position.set(Math.cos(ang) * L.rPouf * 0.92, L.poufH * 0.82, Math.sin(ang) * L.rPouf * 0.92);
            pt.rotation.z = -Math.cos(ang) * 0.35;
            pt.rotation.x = Math.sin(ang) * 0.35;
            poufGroup.add(pt);
        }
        poufBodyGeo.dispose();
        pipeGeo.dispose();
        pTasselGeo.dispose();

        const lanternGroup = makeGroup('kilim_brass_lantern_group');
        lanternGroup.position.set(L.trayX, L.rugTopY - 0.003 * S, L.trayZ);
        animGroup.add(lanternGroup);

        const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rTray * 0.92, 0.002 * S], [L.rTray, 0.014 * S],
            [L.rTray * 0.94, 0.016 * S], [L.rTray * 0.88, 0.006 * S], [0, 0.006 * S]
        ], 16));
        const trayMesh = markNamedPart(makeMesh('rug_brass_tray', trayGeo, matBrass));
        lanternGroup.add(trayMesh);

        const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rLantern * 1.02, 0.003 * S], [L.rLantern * 0.96, 0.026 * S],
            [L.rLantern * 0.86, 0.034 * S], [0, 0.034 * S]
        ], 12));
        const lBase = markNamedPart(makeMesh('rug_lantern_base', lBaseGeo, matBrass));
        lBase.position.y = 0.005 * S;
        lanternGroup.add(lBase);

        const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.72, L.rLantern * 0.76, L.lanternH * 0.52, 12, 1, false);
        const lGlass = makeMesh('rug_lantern_glass', glassGeo, matGlass, false);
        lGlass.position.y = 0.036 * S + L.lanternH * 0.26;
        lanternGroup.add(lGlass);

        const flameGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0.008 * S], [0.022 * S, 0.024 * S], [0.010 * S, 0.048 * S], [0, 0.058 * S]
        ], 8);
        const lCore = markNamedPart(makeMesh('rug_lantern_flame_core', flameGeo, matGlow, false));
        lCore.position.y = 0.044 * S;
        lanternGroup.add(lCore);

        const capY = 0.036 * S + L.lanternH * 0.52;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const px = Math.cos(ang) * L.rLantern * 0.86;
            const pz = Math.sin(ang) * L.rLantern * 0.86;
            makeStrutBetween(`rug_lantern_pillar_${i}`, [px, 0.028 * S, pz], [px * 0.94, capY + 0.008 * S, pz * 0.94], 0.006 * S, matBrass, {
                parent: lanternGroup, embed: 0.006 * S, radialSeg: 6
            });
        }

        const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rLantern * 1.04, 0.004 * S], [L.rLantern * 0.92, 0.026 * S],
            [L.rLantern * 0.54, 0.054 * S], [L.rLantern * 0.18, 0.074 * S], [0, 0.082 * S]
        ], 12));
        const lDome = markNamedPart(makeMesh('rug_lantern_dome', domeGeo, matBrass));
        lDome.position.y = capY;
        const ringMesh = makeMesh('rug_lantern_ring', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12), matBrass);
        ringMesh.position.y = capY + 0.094 * S;
        lanternGroup.add(lDome, ringMesh);

        trayGeo.dispose();
        lBaseGeo.dispose();
        flameGeo.dispose();
        domeGeo.dispose();

        addAutoCollider(poufGroup, { name: 'col_rug_pouf', type: 'box', parentNode: animGroup, layer: 'prop' });
        addAutoCollider(lanternGroup, { name: 'col_rug_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('tile_center', animGroup, [0, L.rugTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.rugTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(rugGroup, { name: 'col_rug_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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