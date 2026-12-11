// Asset: woven_carpet | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy vinyl-chibi woven area carpet with raised kilim borders, diamond medallion, braided selvedge, optional fringe tassels & floor pouf/lantern accent.

export const meta = {
    id: 'woven_carpet',
    name: 'Woven Carpet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_decor', 'surface_placement', 'cozy_zone'],
    sceneTags: ['carpet', 'rug', 'woven', 'interior', 'textile', 'decor', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'persian_crimson', options: ['persian_crimson', 'nordic_cream', 'emerald_kilim', 'indigo_loom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carpetWidth: { type: 'number', group: 'proportion', default: 2.00, min: 1.40, max: 2.60, step: 0.20 },
        hasTasselFringe: { type: 'boolean', group: 'structure', default: true },
        hasFloorAccent: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Persian Crimson Rug', values: { colorway: 'persian_crimson', accentColor: '', carpetWidth: 2.00, hasTasselFringe: true, hasFloorAccent: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Mat', values: { colorway: 'nordic_cream', accentColor: '', carpetWidth: 1.40, hasTasselFringe: false, hasFloorAccent: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Emerald Kilim', values: { colorway: 'emerald_kilim', accentColor: '', carpetWidth: 2.60, hasTasselFringe: true, hasFloorAccent: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Lantern Lounge', values: { colorway: 'indigo_loom', accentColor: '#FF9E2C', carpetWidth: 2.20, hasTasselFringe: true, hasFloorAccent: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Fringed Runner', values: { colorway: 'nordic_cream', accentColor: '#D4A24C', carpetWidth: 1.80, hasTasselFringe: true, hasFloorAccent: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cozy_coffee_table', 'tufted_floor_pouf', 'woven_storage_basket', 'brass_floor_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['persian_crimson', 'nordic_cream', 'emerald_kilim', 'indigo_loom'], 'persian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carpetWidth = clamp(options.carpetWidth, 1.40, 2.60, 2.00);
    const hasTasselFringe = options.hasTasselFringe !== undefined ? Boolean(options.hasTasselFringe) : true;
    const hasFloorAccent = options.hasFloorAccent !== undefined ? Boolean(options.hasFloorAccent) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carpetWidth, hasTasselFringe, hasFloorAccent, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        persian_crimson: { pile: '#A93640', border: '#2D3A4E', trim: '#E8D5B7', pouf: '#D98E4E', brass: '#D4A24C', backing: '#4C3E34', glow: '#FF9E2C' },
        nordic_cream: { pile: '#E9DFCE', border: '#6C7A89', trim: '#C6A984', pouf: '#5D7B6F', brass: '#C89B54', backing: '#5A524A', glow: '#FFD27D' },
        emerald_kilim: { pile: '#2E6F55', border: '#C25B3E', trim: '#F0DEC0', pouf: '#D4A24C', brass: '#D9AD5B', backing: '#3C362E', glow: '#FFAD42' },
        indigo_loom: { pile: '#2E4770', border: '#B94A48', trim: '#E6D8C3', pouf: '#7C587A', brass: '#D4A24C', backing: '#333640', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.persian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const w = carpetWidth * S;
    const d = Math.max(1.05 * S, carpetWidth * 0.68 * S);
    const backH = 0.008 * S;
    const pileH = 0.026 * S;
    const pileTopY = backH + pileH - 0.003 * S;
    const L = strictLayout({
        S, w, d, backH, pileH, pileTopY,
        cornerR: 0.036 * S,
        borderW: 0.085 * S,
        borderInset: 0.145 * S,
        medOuterW: w * 0.21,
        medOuterD: d * 0.25,
        medInnerW: w * 0.135,
        medInnerD: d * 0.165,
        rCornerMed: 0.056 * S,
        rPin: 0.015 * S,
        rBinding: 0.015 * S,
        fringeLen: 0.115 * S,
        poufSize: 0.44 * S,
        poufH: 0.16 * S,
        rCoaster: 0.125 * S,
        rLantern: 0.072 * S,
        lanternH: 0.22 * S
    });

    const matBacking = makeMat('mat_carpet_backing', 'secondary_trim', {
        color: pal.backing, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'rubber'
    });
    const matPile = makeMat('mat_carpet_pile', 'primary_surface', {
        color: pal.pile, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket',
        weathering: roleProfile.weatheringPreset
    });
    const matBorder = makeMat('mat_carpet_border', 'cloth_accent', {
        color: pal.border, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_carpet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth'
    });
    const matPouf = makeMat('mat_carpet_pouf', 'cloth_accent', {
        color: pal.pouf, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_carpet_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_carpet_glass', 'glass_clear', {
        color: '#E6F4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_carpet_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPatternDecal = makeCanvasDecal('mat_carpet_pattern', (ctx, cw, ch) => {
        const cx = cw * 0.5, cy = ch * 0.5, rOuter = cw * 0.46;
        ctx.clearRect(0, 0, cw, ch);
        ctx.fillStyle = pal.border;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = cw * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = cw * 0.014;
        ctx.setLineDash([cw * 0.03, cw * 0.022]);
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = pal.pile;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const rr = i % 2 === 0 ? rOuter * 0.58 : rOuter * 0.28;
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = cw * 0.018;
        ctx.stroke();

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, roughness: 0.82, metalness: 0.0, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.persian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carpet_backing) matByName.mat_carpet_backing.color.set(p.backing);
        if (matByName.mat_carpet_pile) matByName.mat_carpet_pile.color.set(p.pile);
        if (matByName.mat_carpet_border) matByName.mat_carpet_border.color.set(p.border);
        if (matByName.mat_carpet_trim) matByName.mat_carpet_trim.color.set(p.trim);
        if (matByName.mat_carpet_pouf) matByName.mat_carpet_pouf.color.set(p.pouf);
        if (matByName.mat_carpet_brass) matByName.mat_carpet_brass.color.set(p.brass);
        if (matByName.mat_carpet_glow) {
            matByName.mat_carpet_glow.color.set(g);
            setDayEmissive(matByName.mat_carpet_glow, g, 0.25);
            setNightEmissive(matByName.mat_carpet_glow, g, 1.55);
        }
    });

    const carpetBaseGroup = makeGroup('carpet_base_group');
    animGroup.add(carpetBaseGroup);

    const backingMesh = markNamedPart(makeMesh(
        'carpet_backing_pad',
        makeRoundedBox(L.w - 0.04 * S, L.backH, L.d - 0.04 * S, 0.018 * S, 2, 2.5),
        matBacking
    ));
    backingMesh.position.set(0, L.backH * 0.5, 0);
    carpetBaseGroup.add(backingMesh);

    const mainPile = markNamedPart(makeMesh(
        'carpet_main_pile',
        bakeConvexEdgeHighlight(makeRoundedBox(L.w, L.pileH, L.d, L.cornerR, 3, smoothVal)),
        matPile
    ));
    mainPile.position.set(0, L.backH + L.pileH * 0.5 - 0.003 * S, 0);
    carpetBaseGroup.add(mainPile);

    const bindY = L.backH + L.pileH * 0.48;
    const halfW = L.w * 0.5 - 0.006 * S;
    const halfD = L.d * 0.5 - 0.006 * S;
    const bindingSpecs = [
        ['carpet_binding_n', [[-halfW + 0.02 * S, bindY, -halfD], [0, bindY, -halfD], [halfW - 0.02 * S, bindY, -halfD]]],
        ['carpet_binding_s', [[-halfW + 0.02 * S, bindY, halfD], [0, bindY, halfD], [halfW - 0.02 * S, bindY, halfD]]],
        ['carpet_binding_w', [[-halfW, bindY, -halfD + 0.02 * S], [-halfW, bindY, 0], [-halfW, bindY, halfD - 0.02 * S]]],
        ['carpet_binding_e', [[halfW, bindY, -halfD + 0.02 * S], [halfW, bindY, 0], [halfW, bindY, halfD - 0.02 * S]]]
    ];
    for (const [bName, pts] of bindingSpecs) {
        const bMesh = markNamedPart(makeMesh(bName, makeTaperedTube(pts, L.rBinding, 12, 8, { capEnds: true }), matTrim));
        carpetBaseGroup.add(bMesh);
    }

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.036 * S, 0.058 * S, 0.015 * S, 2, 2.3));
    const pinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin * 0.92, 0.007 * S], [L.rPin * 0.45, 0.011 * S], [0, 0.012 * S]], 10);
    for (const [sx, sz, tag] of [[-1, -1, 'nw'], [1, -1, 'ne'], [-1, 1, 'sw'], [1, 1, 'se']]) {
        const cx = sx * (L.w * 0.5 - 0.018 * S);
        const cz = sz * (L.d * 0.5 - 0.018 * S);
        const cCap = markNamedPart(makeMesh(`carpet_corner_${tag}`, cornerGeo, matBorder));
        cCap.position.set(cx, 0.020 * S, cz);
        const cPin = makeMesh(`carpet_corner_pin_${tag}`, pinGeo, matBrass);
        cPin.position.set(cx, 0.034 * S, cz);
        carpetBaseGroup.add(cCap, cPin);
    }
    cornerGeo.dispose();
    pinGeo.dispose();

    const borderNSLen = L.w - L.borderInset * 2 - L.borderW * 0.25;
    const borderWELen = L.d - L.borderInset * 2 - L.borderW * 1.15;
    const borderNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(borderNSLen, 0.012 * S, L.borderW, 0.005 * S, 2, 2.4));
    const borderWEGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.borderW, 0.012 * S, borderWELen, 0.005 * S, 2, 2.4));
    for (const [sz, tag] of [[-1, 'n'], [1, 's']]) {
        const bStrip = markNamedPart(makeMesh(`carpet_border_${tag}`, borderNSGeo, matBorder));
        bStrip.position.set(0, L.pileTopY + 0.002 * S, sz * (L.d * 0.5 - L.borderInset));
        carpetBaseGroup.add(bStrip);
    }
    for (const [sx, tag] of [[-1, 'w'], [1, 'e']]) {
        const bStrip = markNamedPart(makeMesh(`carpet_border_${tag}`, borderWEGeo, matBorder));
        bStrip.position.set(sx * (L.w * 0.5 - L.borderInset), L.pileTopY + 0.002 * S, 0);
        carpetBaseGroup.add(bStrip);
    }
    borderNSGeo.dispose();
    borderWEGeo.dispose();

    const cornerDiamondPts = [
        [0, L.rCornerMed], [L.rCornerMed, 0], [0, -L.rCornerMed], [-L.rCornerMed, 0]
    ];
    const cornerMedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerDiamondPts, 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    for (const [sx, sz, tag] of [[-1, -1, 'nw'], [1, -1, 'ne'], [-1, 1, 'sw'], [1, 1, 'se']]) {
        const cMed = makeMesh(`carpet_medallion_${tag}`, cornerMedGeo, matTrim);
        cMed.position.set(sx * (L.w * 0.5 - L.borderInset), L.pileTopY + 0.005 * S, sz * (L.d * 0.5 - L.borderInset));
        carpetBaseGroup.add(cMed);
    }
    cornerMedGeo.dispose();

    const ribLen = L.d - L.borderInset * 2 - L.borderW * 1.45;
    const ribGeo = makeRoundedBox(0.034 * S, 0.010 * S, ribLen, 0.004 * S, 1, 2.5);
    const ribXs = [-L.w * 0.33, -L.w * 0.27, L.w * 0.27, L.w * 0.33];
    for (let i = 0; i < ribXs.length; i++) {
        const rib = makeMesh(`carpet_weave_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matTrim : matBorder);
        rib.position.set(ribXs[i], L.pileTopY + 0.001 * S, 0);
        carpetBaseGroup.add(rib);
    }
    ribGeo.dispose();

    const outerMedPts = [
        [0, L.medOuterD], [L.medOuterW * 0.65, L.medOuterD * 0.52], [L.medOuterW, 0],
        [L.medOuterW * 0.65, -L.medOuterD * 0.52], [0, -L.medOuterD],
        [-L.medOuterW * 0.65, -L.medOuterD * 0.52], [-L.medOuterW, 0], [-L.medOuterW * 0.65, L.medOuterD * 0.52]
    ];
    const centerMedOuter = markNamedPart(makeMesh(
        'carpet_center_medallion_outer',
        bakeConvexEdgeHighlight(makeBeveledExtrude(outerMedPts, 0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 })),
        matBorder
    ));
    centerMedOuter.position.set(0, L.pileTopY + 0.002 * S, 0);
    carpetBaseGroup.add(centerMedOuter);

    const innerMedPts = [
        [0, L.medInnerD], [L.medInnerW, 0], [0, -L.medInnerD], [-L.medInnerW, 0]
    ];
    const centerMedInner = markNamedPart(makeMesh(
        'carpet_center_medallion_inner',
        bakeConvexEdgeHighlight(makeBeveledExtrude(innerMedPts, 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2 })),
        matTrim
    ));
    centerMedInner.position.set(0, L.pileTopY + 0.008 * S, 0);
    carpetBaseGroup.add(centerMedInner);

    const rDecal = (L.medInnerW * L.medInnerD) / Math.hypot(L.medInnerW, L.medInnerD);
    const decalDiam = rDecal * 1.55;
    mountSurfaceDecal('carpet_center_weave_decal', centerMedInner, matPatternDecal, [decalDiam, decalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: carpetBaseGroup
    });

    if (hasTasselFringe) {
        const tasselCount = 6;
        const zSpan = L.d - 0.22 * S;
        for (const [sx, tag] of [[-1, 'w'], [1, 'e']]) {
            const edgeX = sx * (L.w * 0.5 + 0.004 * S);
            const cord = makeMesh(
                `carpet_fringe_cord_${tag}`,
                makeTaperedTube([[edgeX, 0.014 * S, -zSpan * 0.52], [edgeX, 0.014 * S, 0], [edgeX, 0.014 * S, zSpan * 0.52]], 0.009 * S, 10, 6, { capEnds: true }),
                matTrim
            );
            carpetBaseGroup.add(cord);
            for (let i = 0; i < tasselCount; i++) {
                const u = tasselCount > 1 ? (i / (tasselCount - 1) - 0.5) : 0;
                const tz = u * zSpan;
                const jitterZ = (rand() - 0.5) * 0.018 * S;
                const tPts = [
                    [sx * (L.w * 0.5 - 0.010 * S), 0.015 * S, tz],
                    [sx * (L.w * 0.5 + L.fringeLen * 0.48), 0.011 * S, tz + jitterZ * 0.5],
                    [sx * (L.w * 0.5 + L.fringeLen), 0.009 * S, tz + jitterZ]
                ];
                const tMesh = makeMesh(
                    `carpet_tassel_${tag}_${i + 1}`,
                    makeTaperedTube(tPts, [0.010 * S, 0.008 * S, 0.011 * S], 6, 6, { capEnds: true }),
                    matTrim
                );
                carpetBaseGroup.add(tMesh);
            }
        }
    }

    if (hasFloorAccent) {
        const accentGroup = makeGroup('carpet_floor_accent_group');
        animGroup.add(accentGroup);

        const poufX = -L.w * 0.29;
        const poufZ = -L.d * 0.24;
        const poufBaseY = L.pileTopY + L.poufH * 0.5 - 0.008 * S;
        const poufBody = markNamedPart(makeMesh(
            'carpet_pouf_cushion',
            bakeConvexEdgeHighlight(makeRoundedBox(L.poufSize, L.poufH, L.poufSize, 0.068 * S, 3, 2.2)),
            matPouf
        ));
        poufBody.position.set(poufX, poufBaseY, poufZ);
        poufBody.rotation.y = 0.24;
        accentGroup.add(poufBody);

        const rPiping = L.poufSize * 0.49;
        const pipePts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            const cr = Math.cos(ang), sr = Math.sin(ang);
            const sxp = Math.sign(cr) * Math.pow(Math.abs(cr), 0.65) * rPiping;
            const szp = Math.sign(sr) * Math.pow(Math.abs(sr), 0.65) * rPiping;
            pipePts.push([sxp, 0, szp]);
        }
        const poufPiping = makeMesh('carpet_pouf_piping', makeTaperedTube(pipePts, 0.011 * S, 24, 6, { closed: true }), matTrim);
        poufPiping.position.set(poufX, poufBaseY, poufZ);
        poufPiping.rotation.y = 0.24;
        accentGroup.add(poufPiping);

        const tuftBtn = makeMesh(
            'carpet_pouf_button',
            makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.010 * S], [0.010 * S, 0.016 * S], [0, 0.017 * S]], 10),
            matBrass
        );
        tuftBtn.position.set(poufX, poufBaseY + L.poufH * 0.5 - 0.006 * S, poufZ);
        accentGroup.add(tuftBtn);

        const pomGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 17 });
        const cosP = Math.cos(0.24), sinP = Math.sin(0.24);
        const cornerOff = L.poufSize * 0.44;
        for (let i = 0; i < 4; i++) {
            const sx = i < 2 ? -1 : 1;
            const sz = i % 2 === 0 ? -1 : 1;
            const lx = sx * cornerOff, lz = sz * cornerOff;
            const wx = poufX + lx * cosP + lz * sinP;
            const wz = poufZ - lx * sinP + lz * cosP;
            const pom = makeMesh(`carpet_pouf_pom_${i + 1}`, pomGeo, matTrim);
            pom.position.set(wx, poufBaseY, wz);
            accentGroup.add(pom);
        }
        pomGeo.dispose();

        const lanX = L.w * 0.31;
        const lanZ = -L.d * 0.25;
        const lanY = L.pileTopY - 0.003 * S;
        const coaster = makeMesh(
            'carpet_lantern_coaster',
            makeLatheProfile([[0, 0], [L.rCoaster, 0], [L.rCoaster * 0.96, 0.010 * S], [0, 0.010 * S]], 16),
            matTrim
        );
        coaster.position.set(lanX, lanY, lanZ);
        accentGroup.add(coaster);

        const lanBaseY = lanY + 0.007 * S;
        const lanBase = markNamedPart(makeMesh(
            'carpet_lantern_base',
            makeLatheProfile([
                [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 0.98, 0.024 * S],
                [L.rLantern * 0.78, 0.036 * S], [0, 0.036 * S]
            ], 14),
            matBrass
        ));
        lanBase.position.set(lanX, lanBaseY, lanZ);
        accentGroup.add(lanBase);

        const lanCore = makeMesh(
            'carpet_lantern_core',
            makeLatheProfile([
                [0, 0], [L.rLantern * 0.34, 0], [L.rLantern * 0.32, 0.075 * S],
                [L.rLantern * 0.16, 0.105 * S], [0, 0.115 * S]
            ], 10),
            matGlow,
            false
        );
        lanCore.position.set(lanX, lanBaseY + 0.028 * S, lanZ);
        accentGroup.add(lanCore);

        const lanGlass = makeMesh(
            'carpet_lantern_glass',
            makeLatheProfile([
                [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.92, 0.065 * S],
                [L.rLantern * 0.86, 0.125 * S], [L.rLantern * 0.68, 0.145 * S], [0, 0.145 * S]
            ], 14),
            matGlass,
            false
        );
        lanGlass.position.set(lanX, lanBaseY + 0.030 * S, lanZ);
        accentGroup.add(lanGlass);

        const lanCap = makeMesh(
            'carpet_lantern_cap',
            makeLatheProfile([
                [0, 0], [L.rLantern * 0.88, 0], [L.rLantern * 0.70, 0.032 * S],
                [L.rLantern * 0.28, 0.052 * S], [0, 0.056 * S]
            ], 14),
            matBrass
        );
        lanCap.position.set(lanX, lanBaseY + 0.168 * S, lanZ);
        accentGroup.add(lanCap);

        const bailPts = [
            [-L.rLantern * 0.56, 0, 0],
            [-L.rLantern * 0.42, 0.068 * S, 0],
            [0, 0.088 * S, 0],
            [L.rLantern * 0.42, 0.068 * S, 0],
            [L.rLantern * 0.56, 0, 0]
        ];
        const lanHandle = makeMesh('carpet_lantern_handle', makeTaperedTube(bailPts, 0.007 * S, 12, 6, { capEnds: true }), matBrass);
        lanHandle.position.set(lanX, lanBaseY + 0.195 * S, lanZ);
        lanHandle.rotation.y = 0.45;
        accentGroup.add(lanHandle);

        addAutoCollider(poufBody, { name: 'col_carpet_pouf', type: 'box', parentNode: animGroup, layer: 'prop' });
        addAutoCollider([lanBase, lanGlass, lanCap], { name: 'col_carpet_lantern', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('top_stack', animGroup, [0, L.pileTopY + 0.015 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(carpetBaseGroup, { name: 'col_carpet_base', type: 'box', parentNode: animGroup, layer: 'prop' });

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