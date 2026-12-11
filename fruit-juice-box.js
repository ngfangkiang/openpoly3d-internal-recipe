// Asset: fruit_juice_box | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'fruit_juice_box',
    name: 'Fruit Juice Box',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink'],
    sceneTags: ['juice', 'drink', 'beverage', 'food', 'carton', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'orange', options: ['orange', 'strawberry', 'apple', 'mango'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boxHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.24, step: 0.06 },
        hasStraw: { type: 'boolean', group: 'structure', default: true },
        hasCoasterAndGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Orange Carton',
            values: { flavor: 'orange', accentColor: '', boxHeight: 1.0, hasStraw: true, hasCoasterAndGarnish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Apple Snack',
            values: { flavor: 'apple', accentColor: '', boxHeight: 0.82, hasStraw: true, hasCoasterAndGarnish: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Mango Deluxe',
            values: { flavor: 'mango', accentColor: '', boxHeight: 1.20, hasStraw: true, hasCoasterAndGarnish: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Neon Berry Night Sip',
            values: { flavor: 'strawberry', accentColor: '#FF4F8B', boxHeight: 1.06, hasStraw: true, hasCoasterAndGarnish: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Sealed Unopened Carton',
            values: { flavor: 'orange', accentColor: '#FF9E2C', boxHeight: 0.94, hasStraw: false, hasCoasterAndGarnish: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stylized_bento_box', 'berry_cupcake_prop', 'golden_croissant_plate', 'iced_matcha_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['orange', 'strawberry', 'apple', 'mango'], 'orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boxHeight = clamp(options.boxHeight, 0.78, 1.24, 1.0);
    const hasStraw = options.hasStraw !== undefined ? Boolean(options.hasStraw) : true;
    const hasCoasterAndGarnish = options.hasCoasterAndGarnish !== undefined ? Boolean(options.hasCoasterAndGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, boxHeight, hasStraw, hasCoasterAndGarnish, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const FLAVORS = {
        orange: {
            body: '#FF8C24',
            trim: '#FFF5E1',
            straw: '#FFFDF7',
            accent: '#FF6A00',
            flesh: '#FFA93A',
            rind: '#E86A10',
            labelTitle: 'ORANGE',
            badge: 'VIT C+'
        },
        strawberry: {
            body: '#E84A6F',
            trim: '#FFF2F5',
            straw: '#FFF7FA',
            accent: '#FF3B6B',
            flesh: '#FF6E91',
            rind: '#C92B52',
            labelTitle: 'BERRY',
            badge: 'SWEET'
        },
        apple: {
            body: '#56A846',
            trim: '#F6FBE8',
            straw: '#FFFDF7',
            accent: '#3B8C5A',
            flesh: '#F2E5B8',
            rind: '#438E36',
            labelTitle: 'APPLE',
            badge: 'CRISP'
        },
        mango: {
            body: '#F5B027',
            trim: '#FFF8E3',
            straw: '#FFFDF5',
            accent: '#FF7B1C',
            flesh: '#FFC83D',
            rind: '#D97B16',
            labelTitle: 'MANGO',
            badge: 'TROPIC'
        }
    };

    const pal = FLAVORS[flavor] || FLAVORS.orange;
    const accentHex = resolveHex(accentColor, pal.accent);

    const coasterH = hasCoasterAndGarnish ? 0.022 * S : 0;
    const baseY = hasCoasterAndGarnish ? 0.018 * S : 0;
    const boxW = 0.178 * S;
    const boxH = 0.285 * S * boxHeight;
    const boxD = 0.118 * S;

    const L = strictLayout({
        S,
        coasterH,
        rCoaster: 0.195 * S,
        baseY,
        boxW,
        boxH,
        boxD,
        bevelR: 0.016 * S,
        topY: baseY + boxH,
        strawX: boxW * 0.24,
        strawZ: boxD * 0.05,
        rPort: 0.021 * S,
        rStraw: 0.011 * S,
        rSlice: 0.056 * S
    });

    const matCarton = makeMat('mat_carton_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.44,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_carton_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.74,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matFoil = makeMat('mat_foil_seal', 'metal_hardware', {
        color: '#C8D4E0',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matStraw = makeMat('mat_straw_plastic', 'cloth_accent', {
        color: pal.straw,
        roughness: 0.16,
        metalness: 0.04
    });
    const matAccentGlow = makeMat('mat_juice_accent', 'emissive_core', {
        color: accentHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.25 : 0.08,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    const matDrop = makeMat('mat_condensation_drop', 'glass_clear', {
        color: '#E8F9FF',
        roughness: 0.08,
        metalness: 0.10,
        transparent: true,
        opacity: 0.68,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCoaster = makeMat('mat_coaster_cork', 'wood_natural', {
        color: '#A6754B',
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork',
        aoMode: 'warm'
    });
    const matFruitFlesh = makeMat('mat_fruit_flesh', 'organic_skin', {
        color: pal.flesh,
        roughness: 0.18,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matFruitRind = makeMat('mat_fruit_rind', 'organic_skin', {
        color: pal.rind,
        roughness: 0.52,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_mint_leaf', 'organic_skin', {
        color: '#3F9E4F',
        roughness: 0.48,
        metalness: 0.02,
        aoMode: 'warm'
    });

    const matFrontDecal = makeCanvasDecal('mat_juice_front_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 20;
        const r = 34;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.moveTo(pad + r, pad);
        ctx.lineTo(w - pad - r, pad);
        ctx.quadraticCurveTo(w - pad, pad, w - pad, pad + r);
        ctx.lineTo(w - pad, h - pad - r);
        ctx.quadraticCurveTo(w - pad, h - pad, w - pad - r, h - pad);
        ctx.lineTo(pad + r, h - pad);
        ctx.quadraticCurveTo(pad, h - pad, pad, h - pad - r);
        ctx.lineTo(pad, pad + r);
        ctx.quadraticCurveTo(pad, pad, pad + r, pad);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 10;
        ctx.stroke();

        ctx.fillStyle = accentHex;
        ctx.fillRect(pad + 14, pad + 18, w - (pad + 14) * 2, 74);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('100% JUICE', w * 0.5, pad + 56, w - 80);

        const cx = w * 0.5;
        const cy = h * 0.50;
        ctx.fillStyle = pal.rind;
        ctx.beginPath();
        ctx.arc(cx, cy, 98, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.flesh;
        ctx.beginPath();
        ctx.arc(cx, cy, 82, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 8;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * 80, cy + Math.sin(a) * 80);
            ctx.stroke();
        }

        ctx.fillStyle = '#3F9E4F';
        ctx.beginPath();
        ctx.ellipse(cx + 58, cy - 84, 34, 16, -0.55, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#3A2A1E';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText(pal.labelTitle, w * 0.5, h - 104, w - 76);

        ctx.fillStyle = accentHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText(`FRESH • ${pal.badge} • 250ML`, w * 0.5, h - 52, w - 76);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.02 });

    const matBackDecal = makeCanvasDecal('mat_juice_back_nutrition', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFFDF7';
        ctx.fillRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#3A3A3A';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = '#2B2B2B';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('NUTRITION', 46, 44, w - 92);

        ctx.fillRect(44, 98, w - 88, 10);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ENERGY     110 kcal', 46, 124, w - 92);
        ctx.fillRect(44, 164, w - 88, 4);
        ctx.fillText('VITAMIN C    120%', 46, 182, w - 92);
        ctx.fillRect(44, 222, w - 88, 4);
        ctx.fillText('FRUIT PULP   100%', 46, 240, w - 92);
        ctx.fillRect(44, 280, w - 88, 8);

        let bx = 54;
        for (let i = 0; i < 24; i++) {
            const bw = (i % 3 === 0) ? 10 : 5;
            ctx.fillRect(bx, 316, bw, 118);
            bx += bw + ((i % 2 === 0) ? 8 : 5);
            if (bx > w - 68) break;
        }
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('0 88412 20265', w * 0.5, 444, w - 80);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = FLAVORS[applied.flavor] || FLAVORS.orange;
        const acc = rHex(applied.accentColor, p.accent);
        if (matByName.mat_carton_body) matByName.mat_carton_body.color.set(p.body);
        if (matByName.mat_carton_trim) matByName.mat_carton_trim.color.set(p.trim);
        if (matByName.mat_straw_plastic) matByName.mat_straw_plastic.color.set(p.straw);
        if (matByName.mat_fruit_flesh) matByName.mat_fruit_flesh.color.set(p.flesh);
        if (matByName.mat_fruit_rind) matByName.mat_fruit_rind.color.set(p.rind);
        if (matByName.mat_juice_accent) {
            matByName.mat_juice_accent.color.set(acc);
            setDayEmissive(matByName.mat_juice_accent, acc, 0.08);
            setNightEmissive(matByName.mat_juice_accent, acc, 1.25);
        }
    });

    // Primary Massing: G2 Rounded Tetra-Pak Carton Body
    const bodyGeo = makeRoundedBox(L.boxW, L.boxH, L.boxD, L.bevelR, { segments: 3, smoothness: 2.35 });
    const bodyMesh = markNamedPart(makeMesh('juice_carton_body', bodyGeo, matCarton));
    bodyMesh.position.set(0, L.baseY + L.boxH * 0.5, 0);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Stepped Cream Bottom Skirt & Top Crown Band
    const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.008 * S, 0.036 * S, L.boxD + 0.008 * S, 0.012 * S, { segments: 2, smoothness: 2.3 }));
    const skirtMesh = makeMesh('juice_carton_base_skirt', skirtGeo, matTrim);
    skirtMesh.position.set(0, L.baseY + 0.020 * S, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.008 * S, 0.032 * S, L.boxD + 0.008 * S, 0.012 * S, { segments: 2, smoothness: 2.3 }));
    const crownMesh = makeMesh('juice_carton_top_crown', crownGeo, matTrim);
    crownMesh.position.set(0, L.topY - 0.018 * S, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    // Top Sealed Crimp Seam & Foil Heat-Seal Strip
    const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.88, 0.016 * S, 0.016 * S, 0.005 * S, { segments: 2, smoothness: 2.2 }));
    const crimpMesh = makeMesh('juice_top_crimp_seam', crimpGeo, matTrim);
    crimpMesh.position.set(0, L.topY + 0.005 * S, 0);
    animGroup.add(crimpMesh);
    crimpGeo.dispose();

    const foilStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.82, 0.006 * S, 0.021 * S, 0.002 * S, { segments: 1, smoothness: 2.2 }));
    const foilStripMesh = makeMesh('juice_crimp_foil_strip', foilStripGeo, matFoil);
    foilStripMesh.position.set(0, L.topY + 0.009 * S, 0);
    animGroup.add(foilStripMesh);
    foilStripGeo.dispose();

    // Folded Triangular Tetra-Pak Ear Flaps (Left & Right)
    const earPts = [
        [-L.boxD * 0.38, 0],
        [L.boxD * 0.38, 0],
        [0, -0.058 * S]
    ];
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }));
    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
        const ear = markNamedPart(makeMesh(`juice_ear_flap_${tag}`, earGeo, matTrim));
        ear.position.set(sgn * (L.boxW * 0.5 + 0.002 * S), L.topY - 0.014 * S, 0);
        ear.rotation.z = sgn * 0.08;
        animGroup.add(ear);
    }
    earGeo.dispose();

    // Side Accent Panels & Bottom Fold Seams
    const sidePanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, L.boxH * 0.56, L.boxD * 0.62, 0.003 * S, { segments: 2, smoothness: 2.2 }));
    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
        const sp = makeMesh(`juice_side_panel_${tag}`, sidePanelGeo, matAccentGlow);
        sp.position.set(sgn * (L.boxW * 0.5 + 0.0015 * S), L.baseY + L.boxH * 0.44, 0);
        animGroup.add(sp);
    }
    sidePanelGeo.dispose();

    const botFoldGeo = makeRoundedBox(0.012 * S, 0.016 * S, L.boxD * 0.72, 0.004 * S, { segments: 1, smoothness: 2.2 });
    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
        const bf = makeMesh(`juice_bottom_fold_${tag}`, botFoldGeo, matTrim);
        bf.position.set(sgn * (L.boxW * 0.5 + 0.002 * S), L.baseY + 0.012 * S, 0);
        animGroup.add(bf);
    }
    botFoldGeo.dispose();

    // Back Vertical Paperboard Seam (Offset from Nutrition Decal)
    const backSeamGeo = makeRoundedBox(0.014 * S, L.boxH * 0.84, 0.009 * S, 0.003 * S, { segments: 2, smoothness: 2.2 });
    const backSeam = makeMesh('juice_back_vertical_seam', backSeamGeo, matTrim);
    backSeam.position.set(-L.boxW * 0.37, L.baseY + L.boxH * 0.5, -(L.boxD * 0.5 + 0.0015 * S));
    animGroup.add(backSeam);
    backSeamGeo.dispose();

    // Top Brushed Foil Puncture Port & Date Emboss
    const portGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPort, 0],
        [L.rPort * 1.05, 0.0045 * S],
        [L.rPort * 0.86, 0.0065 * S],
        [0, 0.0065 * S]
    ], 16));
    const portMesh = markNamedPart(makeMesh('juice_top_foil_port', portGeo, matFoil));
    portMesh.position.set(L.strawX, L.topY - 0.001 * S, L.strawZ);
    animGroup.add(portMesh);
    portGeo.dispose();

    const dateGeo = makeRoundedBox(0.048 * S, 0.005 * S, 0.014 * S, 0.002 * S, { segments: 1, smoothness: 2.2 });
    const dateMesh = makeMesh('juice_top_date_emboss', dateGeo, matFoil);
    dateMesh.position.set(-L.boxW * 0.22, L.topY + 0.001 * S, L.boxD * 0.24);
    animGroup.add(dateMesh);
    dateGeo.dispose();

    // Front Brand Label & Back Nutrition Decals
    mountSurfaceDecal('juice_front_label_decal', bodyMesh, matFrontDecal, [L.boxW * 0.78, L.boxH * 0.68], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    mountSurfaceDecal('juice_back_nutrition_decal', bodyMesh, matBackDecal, [L.boxW * 0.62, L.boxH * 0.62], {
        face: '-z',
        offsetUV: [L.boxW * 0.09, 0],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Glossy Condensation Droplets (Outside Label Bounds)
    const dropGeo = makeSmoothBlob(0.0085 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.55, seed: 17 });
    const dropCoords = [
        [1, -L.boxW * 0.42, L.baseY + L.boxH * 0.82, L.boxD * 0.5 + 0.002 * S, 0.95],
        [2, L.boxW * 0.43, L.baseY + L.boxH * 0.16, L.boxD * 0.5 + 0.002 * S, 0.80],
        [3, L.boxW * 0.5 + 0.002 * S, L.baseY + L.boxH * 0.74, L.boxD * 0.24, 0.88],
        [4, -L.boxW * 0.5 - 0.002 * S, L.baseY + L.boxH * 0.28, -L.boxD * 0.22, 0.76]
    ];
    for (const [idx, dx, dy, dz, ds] of dropCoords) {
        const drop = makeMesh(`juice_condensation_drop_${idx}`, dropGeo, matDrop, false);
        drop.position.set(dx, dy, dz);
        drop.scale.setScalar(ds);
        if (idx >= 3) drop.rotation.y = Math.PI * 0.5;
        animGroup.add(drop);
    }
    dropGeo.dispose();

    // Articulated Bendy Straw Assembly
    if (hasStraw) {
        const strawPivot = mountPivotAtLocal('straw_pivot', animGroup, [L.strawX, L.topY + 0.004 * S, L.strawZ], {
            role: 'straw_flex',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-20, 20] }
        });

        const gasketGeo = makeLatheProfile([
            [L.rStraw * 0.85, -0.002 * S],
            [L.rStraw * 1.38, -0.002 * S],
            [L.rStraw * 1.38, 0.005 * S],
            [L.rStraw * 0.85, 0.005 * S]
        ], 14);
        strawPivot.add(makeMesh('juice_straw_gasket', gasketGeo, matAccentGlow));
        gasketGeo.dispose();

        const strawPts = [
            [0, -0.016 * S, 0],
            [0, 0.042 * S, 0],
            [0.006 * S, 0.072 * S, 0.003 * S],
            [0.026 * S, 0.092 * S, 0.012 * S],
            [0.074 * S, 0.106 * S, 0.032 * S]
        ];
        const strawGeo = makeTaperedTube(strawPts, L.rStraw, 18, 12, { capEnds: true });
        strawPivot.add(markNamedPart(makeMesh('juice_straw_tube', strawGeo, matStraw)));
        strawGeo.dispose();

        const ribGeo = makeLatheProfile([
            [L.rStraw * 0.96, -0.0028 * S],
            [L.rStraw * 1.28, -0.0012 * S],
            [L.rStraw * 1.28, 0.0012 * S],
            [L.rStraw * 0.96, 0.0028 * S]
        ], 12);
        const ribTransforms = [
            [0.002 * S, 0.062 * S, 0.001 * S, -0.18, 0.10],
            [0.008 * S, 0.073 * S, 0.004 * S, -0.45, 0.22],
            [0.017 * S, 0.083 * S, 0.008 * S, -0.78, 0.34],
            [0.028 * S, 0.091 * S, 0.013 * S, -1.06, 0.42]
        ];
        for (let i = 0; i < ribTransforms.length; i++) {
            const [rx, ry, rz, rotZ, rotX] = ribTransforms[i];
            const rib = makeMesh(`juice_straw_bend_rib_${i + 1}`, ribGeo, matStraw);
            rib.position.set(rx, ry, rz);
            rib.rotation.set(rotX, 0, rotZ);
            strawPivot.add(rib);
        }
        ribGeo.dispose();

        const stripeGeo = makeLatheProfile([
            [L.rStraw * 0.98, -0.007 * S],
            [L.rStraw * 1.08, -0.007 * S],
            [L.rStraw * 1.08, 0.007 * S],
            [L.rStraw * 0.98, 0.007 * S]
        ], 12);
        const stripeRing = makeMesh('juice_straw_accent_band', stripeGeo, matAccentGlow);
        stripeRing.position.set(0.056 * S, 0.101 * S, 0.024 * S);
        stripeRing.rotation.set(0.40, 0, -1.26);
        strawPivot.add(stripeRing);
        stripeGeo.dispose();
    }

    // Cork Coaster Plinth + Juicy Fruit Slice & Mint Leaf Garnish
    if (hasCoasterAndGarnish) {
        const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rCoaster * 0.95, 0],
            [L.rCoaster, 0.006 * S],
            [L.rCoaster, L.coasterH - 0.005 * S],
            [L.rCoaster * 0.94, L.coasterH],
            [L.rCoaster * 0.84, L.coasterH],
            [L.rCoaster * 0.81, L.coasterH - 0.004 * S],
            [0, L.coasterH - 0.004 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('juice_cork_coaster', coasterGeo, matCoaster)));
        coasterGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCoaster * 0.98, 0.006 * S],
            [L.rCoaster * 1.025, 0.008 * S],
            [L.rCoaster * 1.025, L.coasterH - 0.006 * S],
            [L.rCoaster * 0.98, L.coasterH - 0.004 * S]
        ], 24));
        animGroup.add(makeMesh('juice_coaster_rim_ring', rimGeo, matAccentGlow));
        rimGeo.dispose();

        const wedgePts = [];
        const wedgeSegs = 10;
        for (let i = 0; i <= wedgeSegs; i++) {
            const a = (i / wedgeSegs) * Math.PI;
            wedgePts.push([Math.cos(a) * L.rSlice, Math.sin(a) * L.rSlice]);
        }
        const rindGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
        const rindMesh = markNamedPart(makeMesh('juice_garnish_fruit_rind', rindGeo, matFruitRind));
        rindMesh.position.set(-L.boxW * 0.54, L.coasterH - 0.002 * S, L.boxD * 0.36);
        rindMesh.rotation.set(-0.22 + (rand() - 0.5) * 0.06, 0.62, 0.14);
        animGroup.add(rindMesh);
        rindGeo.dispose();

        const fleshPts = [];
        for (let i = 0; i <= wedgeSegs; i++) {
            const a = (i / wedgeSegs) * Math.PI;
            fleshPts.push([Math.cos(a) * L.rSlice * 0.82, Math.sin(a) * L.rSlice * 0.82 + 0.003 * S]);
        }
        const fleshGeo = makeBeveledExtrude(fleshPts, 0.022 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        const fleshMesh = makeMesh('juice_garnish_fruit_flesh', fleshGeo, matFruitFlesh);
        fleshMesh.position.copy(rindMesh.position);
        fleshMesh.rotation.copy(rindMesh.rotation);
        animGroup.add(fleshMesh);
        fleshGeo.dispose();

        const leafGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.55, scaleY: 0.24, scaleZ: 0.82, seed: 31 });
        const leaf1 = makeMesh('juice_garnish_leaf_1', leafGeo, matLeaf);
        leaf1.position.set(-L.boxW * 0.64, L.coasterH + 0.008 * S, L.boxD * 0.10);
        leaf1.rotation.set(0.18, 0.45, 0.26);
        animGroup.add(leaf1);

        const leaf2 = makeMesh('juice_garnish_leaf_2', leafGeo, matLeaf);
        leaf2.position.set(-L.boxW * 0.46, L.coasterH + 0.007 * S, L.boxD * 0.56);
        leaf2.rotation.set(-0.14, -0.58, -0.18);
        leaf2.scale.setScalar(0.82);
        animGroup.add(leaf2);
        leafGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + L.boxH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_juice_box_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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