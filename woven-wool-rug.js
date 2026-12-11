// Asset: woven_wool_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Style: vinyl_chibi / cozy_artisan_wood
// Features: Hand-loomed kilim weave decal, tufted border ribs, corner leather tabs & brass studs, optional braided tassels & pouf/lantern accent.

export const meta = {
    id: 'woven_wool_rug',
    name: 'Woven Wool Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_covering', 'surface_placement', 'ambient_lantern'],
    sceneTags: ['rug', 'carpet', 'wool', 'woven', 'interior', 'cozy', 'textile', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_kilim', options: ['terracotta_kilim', 'nordic_oatmeal', 'indigo_nomad'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rugLength: { type: 'number', group: 'proportion', default: 2.20, min: 1.60, max: 2.80, step: 0.20 },
        fringeStyle: { type: 'select', group: 'structure', default: 'braided_tassels', options: ['none', 'short_fringe', 'braided_tassels'] },
        hasFloorAccent: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terracotta Kilim Lounge',
            values: { colorway: 'terracotta_kilim', accentColor: '', rugLength: 2.20, fringeStyle: 'braided_tassels', hasFloorAccent: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Oatmeal Mat',
            values: { colorway: 'nordic_oatmeal', accentColor: '', rugLength: 1.60, fringeStyle: 'none', hasFloorAccent: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Indigo Nomad',
            values: { colorway: 'indigo_nomad', accentColor: '', rugLength: 2.80, fringeStyle: 'braided_tassels', hasFloorAccent: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Warm Evening Glow',
            values: { colorway: 'terracotta_kilim', accentColor: '#FF9E2C', rugLength: 2.40, fringeStyle: 'short_fringe', hasFloorAccent: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Nordic Runner Fringe',
            values: { colorway: 'nordic_oatmeal', accentColor: '#D4A24C', rugLength: 2.00, fringeStyle: 'short_fringe', hasFloorAccent: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cozy_reading_armchair', 'walnut_coffee_table', 'ceramic_floor_planter', 'woven_storage_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_kilim', 'nordic_oatmeal', 'indigo_nomad'], 'terracotta_kilim');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rugLength = clamp(options.rugLength, 1.60, 2.80, 2.20);
    const fringeStyle = pick(options.fringeStyle, ['none', 'short_fringe', 'braided_tassels'], 'braided_tassels');
    const hasFloorAccent = options.hasFloorAccent !== undefined ? Boolean(options.hasFloorAccent) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rugLength, fringeStyle, hasFloorAccent, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_kilim: {
            woolMain: '#C66B4E', woolTrim: '#EFE4D2', woolAccent: '#3D545E',
            backing: '#5E4B3C', leather: '#6B4226', brass: '#D4A24C',
            pouf: '#D9C4A9', glow: '#FF9E2C', weaveInk: '#7E3524'
        },
        nordic_oatmeal: {
            woolMain: '#E8DFD1', woolTrim: '#A89B8C', woolAccent: '#4B5B63',
            backing: '#686058', leather: '#8C6239', brass: '#C9A86A',
            pouf: '#C5B8A5', glow: '#FFD57E', weaveInk: '#6B6257'
        },
        indigo_nomad: {
            woolMain: '#385273', woolTrim: '#F0E6D6', woolAccent: '#C97B4B',
            backing: '#3A3E47', leather: '#593A22', brass: '#D8A955',
            pouf: '#4C6B8A', glow: '#FFAE42', weaveInk: '#21334A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_kilim;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = clamp(roleProfile.smoothness, 2.20, 2.60, 2.35);

    const rugW = rugLength * S;
    const rugD = rugLength * 0.68 * S;
    const backingH = 0.009 * S;
    const pileH = 0.024 * S;
    const pileTopY = backingH - 0.002 * S + pileH;

    const L = strictLayout({
        S, rugW, rugD, backingH, pileH, pileTopY,
        borderInsetX: 0.115 * S,
        borderInsetZ: 0.095 * S,
        fieldW: rugW - 0.36 * S,
        fieldD: rugD - 0.28 * S,
        rBorderCord: 0.015 * S,
        rStud: 0.013 * S,
        rTassel: 0.010 * S,
        tasselLen: fringeStyle === 'braided_tassels' ? 0.145 * S : 0.085 * S,
        rPouf: 0.235 * S,
        poufH: 0.155 * S,
        poufX: -rugW * 0.28,
        poufZ: -rugD * 0.19,
        rLantern: 0.078 * S,
        lanternH: 0.235 * S,
        lanternX: rugW * 0.30,
        lanternZ: -rugD * 0.21
    });

    const matWoolMain = makeMat('mat_rug_wool_main', 'primary_surface', {
        color: pal.woolMain, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWoolTrim = makeMat('mat_rug_wool_trim', 'cloth_accent', {
        color: pal.woolTrim, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWoolAccent = makeMat('mat_rug_wool_accent', 'secondary_trim', {
        color: pal.woolAccent, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBacking = makeMat('mat_rug_backing', 'secondary_trim', {
        color: pal.backing, roughness: 0.90, metalness: 0.01, microKind: 'woven_basket'
    });
    const matLeather = makeMat('mat_rug_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_rug_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPouf = makeMat('mat_rug_pouf', 'cloth_accent', {
        color: pal.pouf, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_rug_lantern_glass', 'glass_clear', {
        color: '#E8F6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rug_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPattern = makeCanvasDecal('mat_rug_weave_pattern', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.woolMain;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 2;
        for (let y = 4; y < h; y += 8) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(0,0,0,0.07)';
        for (let x = 6; x < w; x += 12) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }

        const pad = 22;
        ctx.strokeStyle = pal.woolTrim;
        ctx.lineWidth = 14;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

        ctx.strokeStyle = pal.woolAccent;
        ctx.lineWidth = 6;
        ctx.strokeRect(pad + 18, pad + 18, w - (pad + 18) * 2, h - (pad + 18) * 2);

        const drawDiamond = (cx, cy, rx, ry, fill, stroke, lw) => {
            ctx.beginPath();
            ctx.moveTo(cx, cy - ry);
            ctx.lineTo(cx + rx, cy);
            ctx.lineTo(cx, cy + ry);
            ctx.lineTo(cx - rx, cy);
            ctx.closePath();
            if (fill) { ctx.fillStyle = fill; ctx.fill(); }
            if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
        };

        const centers = [w * 0.26, w * 0.50, w * 0.74];
        for (const cx of centers) {
            drawDiamond(cx, h * 0.5, w * 0.115, h * 0.24, pal.woolAccent, pal.woolTrim, 7);
            drawDiamond(cx, h * 0.5, w * 0.062, h * 0.13, pal.woolTrim, pal.weaveInk, 4);
            drawDiamond(cx, h * 0.5, w * 0.025, h * 0.055, pal.woolMain, null, 0);
        }

        ctx.fillStyle = pal.woolTrim;
        for (let i = 0; i < 9; i++) {
            const tx = pad + 38 + i * ((w - (pad + 38) * 2) / 8);
            drawDiamond(tx, pad + 36, 9, 9, pal.woolTrim, null, 0);
            drawDiamond(tx, h - pad - 36, 9, 9, pal.woolTrim, null, 0);
        }
    }, { size: 512, roughness: 0.88, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_kilim;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rug_wool_main) matByName.mat_rug_wool_main.color.set(p.woolMain);
        if (matByName.mat_rug_wool_trim) matByName.mat_rug_wool_trim.color.set(p.woolTrim);
        if (matByName.mat_rug_wool_accent) matByName.mat_rug_wool_accent.color.set(p.woolAccent);
        if (matByName.mat_rug_backing) matByName.mat_rug_backing.color.set(p.backing);
        if (matByName.mat_rug_leather) matByName.mat_rug_leather.color.set(p.leather);
        if (matByName.mat_rug_brass) matByName.mat_rug_brass.color.set(p.brass);
        if (matByName.mat_rug_pouf) matByName.mat_rug_pouf.color.set(p.pouf);
        if (matByName.mat_rug_lantern_glow) {
            matByName.mat_rug_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_rug_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_rug_lantern_glow, g, 1.55);
        }
    });

    const rugGroup = makeGroup('rug_body_group');
    animGroup.add(rugGroup);

    const backingMesh = markNamedPart(makeMesh(
        'rug_backing_pad',
        makeRoundedBox(L.rugW - 0.03 * S, L.backingH, L.rugD - 0.03 * S, 0.004 * S, 2, smoothVal),
        matBacking
    ));
    backingMesh.position.set(0, L.backingH * 0.5, 0);
    rugGroup.add(backingMesh);

    const pileMesh = markNamedPart(makeMesh(
        'rug_pile_body',
        makeRoundedBox(L.rugW, L.pileH, L.rugD, 0.011 * S, 2, smoothVal),
        matWoolMain
    ));
    pileMesh.position.set(0, L.backingH - 0.002 * S + L.pileH * 0.5, 0);
    rugGroup.add(pileMesh);

    mountSurfaceDecal('rug_weave_pattern', pileMesh, matPattern, [L.fieldW, L.fieldD], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: rugGroup
    });

    const borderY = L.pileTopY - 0.004 * S;
    const borderFront = markNamedPart(makeMesh(
        'rug_border_front',
        makeRoundedBox(L.rugW + 0.012 * S, L.rBorderCord * 1.45, L.rBorderCord * 1.8, 0.006 * S, 1, 2.5),
        matWoolTrim
    ));
    borderFront.position.set(0, borderY, L.rugD * 0.5 - 0.004 * S);

    const borderBack = markNamedPart(makeMesh(
        'rug_border_back',
        makeRoundedBox(L.rugW + 0.012 * S, L.rBorderCord * 1.45, L.rBorderCord * 1.8, 0.006 * S, 1, 2.5),
        matWoolTrim
    ));
    borderBack.position.set(0, borderY, -L.rugD * 0.5 + 0.004 * S);

    const borderLeft = markNamedPart(makeMesh(
        'rug_border_left',
        makeRoundedBox(L.rBorderCord * 1.8, L.rBorderCord * 1.45, L.rugD - 0.02 * S, 0.006 * S, 1, 2.5),
        matWoolTrim
    ));
    borderLeft.position.set(L.rugW * 0.5 - 0.004 * S, borderY, 0);

    const borderRight = markNamedPart(makeMesh(
        'rug_border_right',
        makeRoundedBox(L.rBorderCord * 1.8, L.rBorderCord * 1.45, L.rugD - 0.02 * S, 0.006 * S, 1, 2.5),
        matWoolTrim
    ));
    borderRight.position.set(-L.rugW * 0.5 + 0.004 * S, borderY, 0);
    rugGroup.add(borderFront, borderBack, borderLeft, borderRight);

    const tuftY = L.pileTopY + 0.003 * S;
    const tuftEndLen = L.rugD - 0.24 * S;
    const tuftSideLen = L.rugW - 0.34 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bandEnd = makeMesh(
            `rug_tuft_band_${tag}`,
            makeRoundedBox(0.042 * S, 0.012 * S, tuftEndLen, 0.005 * S, 1, 2.4),
            matWoolAccent
        );
        bandEnd.position.set(sgn * (L.rugW * 0.5 - L.borderInsetX), tuftY, 0);
        rugGroup.add(bandEnd);

        const tagZ = sgn > 0 ? 'f' : 'b';
        const bandSide = makeMesh(
            `rug_tuft_band_${tagZ}`,
            makeRoundedBox(tuftSideLen, 0.011 * S, 0.036 * S, 0.005 * S, 1, 2.4),
            matWoolTrim
        );
        bandSide.position.set(0, tuftY, sgn * (L.rugD * 0.5 - L.borderInsetZ));
        rugGroup.add(bandSide);
    }

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.015 * S, 0.088 * S, 0.007 * S, 1, 2.5));
    const studGeo = makeLatheProfile([
        [0, 0], [L.rStud, 0], [L.rStud * 0.96, 0.005 * S], [L.rStud * 0.58, 0.010 * S], [0, 0.012 * S]
    ], 10);
    const knotPts = [[0, 0.036 * S], [0.036 * S, 0], [0, -0.036 * S], [-0.036 * S, 0]];
    const knotGeo = makeBeveledExtrude(knotPts, 0.011 * S, 0.003 * S, { axis: 'y', bevelSegments: 2 });

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cTag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const tx = sx * (L.rugW * 0.5 - 0.042 * S);
            const tz = sz * (L.rugD * 0.5 - 0.042 * S);
            const tab = markNamedPart(makeMesh(`rug_corner_tab_${cTag}`, tabGeo, matLeather));
            tab.position.set(tx, L.pileTopY + 0.004 * S, tz);
            const stud = makeMesh(`rug_corner_stud_${cTag}`, studGeo, matBrass);
            stud.position.set(tx, L.pileTopY + 0.009 * S, tz);

            const knot = makeMesh(`rug_corner_knot_${cTag}`, knotGeo, matWoolAccent);
            knot.position.set(sx * (L.rugW * 0.5 - L.borderInsetX), L.pileTopY + 0.002 * S, sz * (L.rugD * 0.5 - L.borderInsetZ));
            rugGroup.add(tab, stud, knot);
        }
    }
    tabGeo.dispose();
    studGeo.dispose();
    knotGeo.dispose();

    const makerTag = markNamedPart(makeMesh(
        'rug_maker_tag',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.009 * S, 0.052 * S, 0.004 * S, 1, 2.5)),
        matLeather
    ));
    makerTag.position.set(L.rugW * 0.24, L.pileTopY + 0.003 * S, -L.rugD * 0.5 + 0.045 * S);
    const makerRivet = makeMesh(
        'rug_maker_rivet',
        makeLatheProfile([[0, 0], [0.008 * S, 0], [0.007 * S, 0.006 * S], [0, 0.008 * S]], 8),
        matBrass
    );
    makerRivet.position.set(L.rugW * 0.24 - 0.036 * S, L.pileTopY + 0.006 * S, -L.rugD * 0.5 + 0.045 * S);
    rugGroup.add(makerTag, makerRivet);

    if (fringeStyle !== 'none') {
        const countPerSide = 6;
        const zSpan = L.rugD - 0.20 * S;
        const collarGeo = fringeStyle === 'braided_tassels'
            ? makeLatheProfile([[0, 0], [L.rTassel * 1.45, 0], [L.rTassel * 1.55, 0.012 * S], [L.rTassel * 1.45, 0.024 * S], [0, 0.024 * S]], 8)
            : null;

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            for (let i = 0; i < countPerSide; i++) {
                const frac = countPerSide > 1 ? i / (countPerSide - 1) : 0.5;
                const zPos = (frac - 0.5) * zSpan;
                const jitterZ = (rand() - 0.5) * 0.014 * S;
                const baseX = sx * (L.rugW * 0.5 - 0.012 * S);
                const tipX = sx * (L.rugW * 0.5 + L.tasselLen);
                const midX = (baseX + tipX) * 0.5;
                const pts = [
                    [baseX, 0.014 * S, zPos],
                    [midX, 0.010 * S, zPos + jitterZ * 0.5],
                    [tipX, 0.008 * S, zPos + jitterZ]
                ];
                const radii = fringeStyle === 'braided_tassels'
                    ? [L.rTassel * 0.95, L.rTassel * 1.15, L.rTassel * 0.72]
                    : [L.rTassel * 0.80, L.rTassel * 0.78, L.rTassel * 0.58];
                const tasselMesh = makeMesh(
                    `rug_tassel_${sideTag}_${i + 1}`,
                    makeTaperedTube(pts, radii, 6, 6, { capEnds: true }),
                    matWoolTrim
                );
                rugGroup.add(tasselMesh);

                if (collarGeo) {
                    const collar = makeMesh(`rug_tassel_collar_${sideTag}_${i + 1}`, collarGeo, matWoolAccent);
                    collar.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                    collar.position.set(sx * (L.rugW * 0.5 + 0.016 * S), 0.012 * S, zPos);
                    rugGroup.add(collar);
                }
            }
        }
        if (collarGeo) collarGeo.dispose();
    }

    let poufGroup = null;
    let lanternGroup = null;
    if (hasFloorAccent) {
        poufGroup = makeGroup('rug_pouf_group');
        poufGroup.position.set(L.poufX, L.pileTopY - 0.004 * S, L.poufZ);
        animGroup.add(poufGroup);

        const poufGeo = makeLatheProfile([
            [0, 0],
            [L.rPouf * 0.84, 0],
            [L.rPouf * 0.98, L.poufH * 0.24],
            [L.rPouf, L.poufH * 0.52],
            [L.rPouf * 0.95, L.poufH * 0.80],
            [L.rPouf * 0.76, L.poufH * 0.96],
            [L.rPouf * 0.28, L.poufH],
            [0, L.poufH * 0.93]
        ], 16);
        const poufBody = markNamedPart(makeMesh('rug_floor_pouf', poufGeo, matPouf));
        const poufButton = makeMesh(
            'rug_pouf_button',
            makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.010 * S], [0, 0.014 * S]], 10),
            matBrass
        );
        poufButton.position.set(0, L.poufH * 0.92, 0);

        const weltGeo = new THREE.TorusGeometry(L.rPouf * 0.88, 0.010 * S, 8, 20);
        weltGeo.rotateX(Math.PI * 0.5);
        const weltTop = makeMesh('rug_pouf_welt_top', weltGeo, matWoolAccent);
        weltTop.position.set(0, L.poufH * 0.84, 0);
        const weltBot = makeMesh('rug_pouf_welt_bot', weltGeo, matWoolAccent);
        weltBot.position.set(0, L.poufH * 0.14, 0);
        weltGeo.dispose();

        const handlePts = [
            [L.rPouf * 0.95, L.poufH * 0.42, -0.055 * S],
            [L.rPouf * 1.07, L.poufH * 0.46, 0],
            [L.rPouf * 0.95, L.poufH * 0.42, 0.055 * S]
        ];
        const poufHandle = makeMesh(
            'rug_pouf_handle',
            makeTaperedTube(handlePts, 0.011 * S, 8, 6, { profile: 'strap', aspect: 0.45, capEnds: true }),
            matLeather
        );
        poufGroup.add(poufBody, poufButton, weltTop, weltBot, poufHandle);

        lanternGroup = makeGroup('rug_lantern_group');
        lanternGroup.position.set(L.lanternX, L.pileTopY - 0.004 * S, L.lanternZ);
        animGroup.add(lanternGroup);

        const baseGeo = makeLatheProfile([
            [0, 0], [L.rLantern, 0], [L.rLantern * 0.96, 0.022 * S],
            [L.rLantern * 0.78, 0.036 * S], [0, 0.036 * S]
        ], 12);
        const lanternBase = markNamedPart(makeMesh('rug_lantern_base', baseGeo, matBrass));

        const glassGeo = makeLatheProfile([
            [0, 0.032 * S], [L.rLantern * 0.68, 0.032 * S],
            [L.rLantern * 0.72, L.lanternH * 0.48],
            [L.rLantern * 0.66, L.lanternH * 0.76],
            [0, L.lanternH * 0.76]
        ], 12);
        const lanternGlass = makeMesh('rug_lantern_glass', glassGeo, matGlass, false);

        const coreGeo = makeLatheProfile([
            [0, 0.036 * S], [0.028 * S, 0.036 * S], [0.028 * S, 0.095 * S],
            [0.014 * S, 0.118 * S], [0, 0.132 * S]
        ], 10);
        const lanternCore = makeMesh('rug_lantern_core', coreGeo, matGlow, false);

        const capGeo = makeLatheProfile([
            [0, L.lanternH * 0.74], [L.rLantern * 0.88, L.lanternH * 0.74],
            [L.rLantern * 0.74, L.lanternH * 0.85], [L.rLantern * 0.34, L.lanternH * 0.95],
            [0, L.lanternH]
        ], 12);
        const lanternCap = makeMesh('rug_lantern_cap', capGeo, matBrass);

        const ringGeo = new THREE.TorusGeometry(0.028 * S, 0.006 * S, 6, 12);
        const lanternRing = makeMesh('rug_lantern_ring', ringGeo, matBrass);
        lanternRing.position.set(0, L.lanternH + 0.022 * S, 0);
        ringGeo.dispose();

        lanternGroup.add(lanternBase, lanternGlass, lanternCore, lanternCap, lanternRing);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const rCage = L.rLantern * 0.80;
            const cx = Math.cos(ang) * rCage;
            const cz = Math.sin(ang) * rCage;
            makeStrutBetween(
                `rug_lantern_strut_${i + 1}`,
                [cx, 0.024 * S, cz],
                [cx, L.lanternH * 0.76, cz],
                0.006 * S,
                matBrass,
                { parent: lanternGroup, embed: 0.008 * S, radialSeg: 6 }
            );
        }
    }

    addSocket('top_stack', animGroup, [0, L.pileTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, 0, L.rugD * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(rugGroup, { name: 'col_rug_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (poufGroup) {
        addAutoCollider(poufGroup, { name: 'col_rug_pouf', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    }
    if (lanternGroup) {
        addAutoCollider(lanternGroup, { name: 'col_rug_lantern', type: 'capsule', parentNode: animGroup, layer: 'prop' });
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