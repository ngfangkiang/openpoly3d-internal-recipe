// Asset: fresh_milk_carton | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fresh_milk_carton',
    name: 'Fresh Milk Carton',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'pourable_drink'],
    sceneTags: ['milk', 'carton', 'dairy', 'drink', 'beverage', 'breakfast', 'food', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'whole_milk', options: ['whole_milk', 'strawberry', 'chocolate', 'matcha'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.40, step: 0.02 },
        hasScrewCap: { type: 'boolean', group: 'structure', default: true },
        hasStrawAndTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Whole Milk', values: { flavor: 'whole_milk', accentColor: '', bodyHeight: 0.34, hasScrewCap: true, hasStrawAndTray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Strawberry Box', values: { flavor: 'strawberry', accentColor: '', bodyHeight: 0.26, hasScrewCap: false, hasStrawAndTray: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Family Matcha Carton', values: { flavor: 'matcha', accentColor: '', bodyHeight: 0.40, hasScrewCap: true, hasStrawAndTray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Chilled Dairy', values: { flavor: 'whole_milk', accentColor: '#00E5FF', bodyHeight: 0.36, hasScrewCap: true, hasStrawAndTray: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Retro Cocoa Gable', values: { flavor: 'chocolate', accentColor: '#D4A24C', bodyHeight: 0.32, hasScrewCap: false, hasStrawAndTray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['glazed_strawberry_donut', 'ceramic_breakfast_mug', 'cereal_bowl_spoon', 'artisan_butter_croissant'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['whole_milk', 'strawberry', 'chocolate', 'matcha'], 'whole_milk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.26, 0.40, 0.34);
    const hasScrewCap = options.hasScrewCap !== undefined ? Boolean(options.hasScrewCap) : true;
    const hasStrawAndTray = options.hasStrawAndTray !== undefined ? Boolean(options.hasStrawAndTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, bodyHeight, hasScrewCap, hasStrawAndTray, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        whole_milk: { paper: '#FFF8EE', band: '#2F6FD6', cap: '#255BB5', glow: '#64D8FF', labelTitle: 'FRESH MILK', labelSub: 'WHOLE · 100% DAIRY' },
        strawberry: { paper: '#FFF4F6', band: '#E85D75', cap: '#D13B57', glow: '#FF8FA3', labelTitle: 'BERRY MILK', labelSub: 'STRAWBERRY · SWEET' },
        chocolate: { paper: '#FBF1E4', band: '#6E4726', cap: '#523218', glow: '#FFAD5A', labelTitle: 'COCOA MILK', labelSub: 'RICH CHOCOLATE' },
        matcha: { paper: '#F6FAF0', band: '#4C9A52', cap: '#35783B', glow: '#8AF096', labelTitle: 'MATCHA MILK', labelSub: 'KYOTO GREEN TEA' }
    };
    const pal = PALETTES[flavor] || PALETTES.whole_milk;
    const bandHex = resolveHex(accentColor, pal.band);
    const capHex = resolveHex(accentColor, pal.cap);
    const glowHex = resolveHex(accentColor, pal.glow);

    const coasterH = 0.022 * S;
    const coasterWellY = 0.014 * S;
    const baseY = hasStrawAndTray ? coasterWellY : 0;
    const baseFootH = 0.016 * S;
    const bodyH = bodyHeight * S;
    const bodyBotY = baseY + baseFootH * 0.72;
    const bodyCenterY = bodyBotY + bodyH * 0.5;
    const bodyTopY = bodyBotY + bodyH;
    const gableH = 0.112 * S;
    const gableBotY = bodyTopY - 0.008 * S;
    const gableTopY = gableBotY + gableH;
    const finH = 0.036 * S;
    const finThick = 0.022 * S;

    const L = strictLayout({
        S,
        w: 0.195 * S,
        d: 0.195 * S,
        coasterH,
        coasterWellY,
        rCoaster: 0.168 * S,
        baseY,
        baseFootH,
        bodyH,
        bodyBotY,
        bodyCenterY,
        bodyTopY,
        bandH: Math.max(0.034 * S, bodyH * 0.13),
        lowerBandH: Math.max(0.028 * S, bodyH * 0.11),
        gableH,
        gableBotY,
        gableTopY,
        finH,
        finThick,
        rCap: 0.032 * S,
        rStraw: 0.0105 * S,
        rBadge: 0.017 * S
    });

    const matPaper = makeMat('mat_carton_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.64, metalness: 0.02, aoMode: 'warm', microKind: 'cloth', weathering: roleProfile.weatheringPreset
    });
    const matBand = makeMat('mat_flavor_band', 'secondary_trim', {
        color: bandHex, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matCap = makeMat('mat_cap_gloss', 'organic_skin', {
        color: capHex, roughness: 0.16, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.14
    });
    const matFoil = makeMat('mat_foil_seal', 'metal_hardware', {
        color: '#C4CED8', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCoaster = makeMat('mat_coaster_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.76, metalness: 0.02, aoMode: 'warm', microKind: 'wood'
    });
    const matStraw = makeMat('mat_straw_plastic', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.22, metalness: 0.04
    });
    const matFreshGlow = makeMat('mat_fresh_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_carton_front_decal', (ctx, cw, ch) => {
        ctx.clearRect(0, 0, cw, ch);
        ctx.fillStyle = '#FFFDF9';
        ctx.beginPath();
        ctx.roundRect(18, 18, cw - 36, ch - 36, 36);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = bandHex;
        ctx.stroke();

        ctx.fillStyle = bandHex;
        ctx.beginPath();
        ctx.roundRect(36, 36, cw - 72, 108, 22);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.labelTitle, cw * 0.5, 92, cw - 104);

        ctx.fillStyle = bandHex;
        ctx.beginPath();
        ctx.moveTo(cw * 0.5, 178);
        ctx.bezierCurveTo(cw * 0.5 + 84, 268, cw * 0.5 + 78, 362, cw * 0.5, 362);
        ctx.bezierCurveTo(cw * 0.5 - 78, 362, cw * 0.5 - 84, 268, cw * 0.5, 178);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(cw * 0.5 - 22, 286, 13, 28, -0.25, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#3A414A';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText(pal.labelSub, cw * 0.5, 412, cw - 88);
        ctx.fillStyle = '#6E7785';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('GRADE A · PASTEURIZED · 1L', cw * 0.5, 454, cw - 88);
    }, { width: 512, height: 512, roughness: 0.50, metalness: 0.02 });

    const matBackDecal = makeCanvasDecal('mat_carton_back_decal', (ctx, cw, ch) => {
        ctx.clearRect(0, 0, cw, ch);
        ctx.fillStyle = '#FFFDF9';
        ctx.beginPath();
        ctx.roundRect(22, 22, cw - 44, ch - 44, 28);
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#3A414A';
        ctx.stroke();

        ctx.fillStyle = '#2A3038';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('NUTRITION FACTS', 48, 46, cw - 96);

        ctx.fillRect(48, 102, cw - 96, 10);
        const rows = [
            ['Calories', '150 kcal'],
            ['Calcium', '30% DV'],
            ['Protein', '8 g'],
            ['Vitamin D', '25% DV']
        ];
        ctx.font = 'bold 28px sans-serif';
        rows.forEach(([k, v], idx) => {
            const ry = 128 + idx * 48;
            ctx.fillStyle = '#3A414A';
            ctx.textAlign = 'left';
            ctx.fillText(k, 48, ry, 240);
            ctx.textAlign = 'right';
            ctx.fillText(v, cw - 48, ry, 160);
            ctx.fillStyle = '#D0D6DE';
            ctx.fillRect(48, ry + 36, cw - 96, 3);
        });

        ctx.fillStyle = '#2A3038';
        let bx = 76;
        const widths = [6, 3, 9, 4, 6, 3, 8, 5, 3, 9, 4, 6, 3, 8, 4, 6, 9, 3, 5, 7, 4, 6, 8, 3, 6];
        for (let i = 0; i < widths.length; i++) {
            const bw = widths[i];
            if (i % 2 === 0) ctx.fillRect(bx, 344, bw * 2, 92);
            bx += bw * 2 + 4;
            if (bx > cw - 88) break;
        }
        ctx.textAlign = 'center';
        ctx.font = '600 22px monospace';
        ctx.fillText('8 850123 456789', cw * 0.5, 444, cw - 96);
    }, { width: 512, height: 512, roughness: 0.58, metalness: 0.02 });

    const matSideStamp = makeCanvasDecal('mat_carton_side_stamp', (ctx, cw, ch) => {
        ctx.clearRect(0, 0, cw, ch);
        ctx.fillStyle = '#FFFDF9';
        ctx.beginPath();
        ctx.arc(cw * 0.5, ch * 0.5, cw * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 14;
        ctx.strokeStyle = bandHex;
        ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cw * 0.5, ch * 0.5, cw * 0.37, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = bandHex;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('FARM', cw * 0.5, ch * 0.38, cw * 0.62);
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('FRESH', cw * 0.5, ch * 0.55, cw * 0.66);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('GRADE A', cw * 0.5, ch * 0.72, cw * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.52, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.whole_milk;
        const bHex = rHex(applied.accentColor, p.band);
        const cHex = rHex(applied.accentColor, p.cap);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carton_paper) matByName.mat_carton_paper.color.set(p.paper);
        if (matByName.mat_flavor_band) matByName.mat_flavor_band.color.set(bHex);
        if (matByName.mat_cap_gloss) matByName.mat_cap_gloss.color.set(cHex);
        if (matByName.mat_fresh_glow) {
            matByName.mat_fresh_glow.color.set(gHex);
            setDayEmissive(matByName.mat_fresh_glow, gHex, 0.14);
            setNightEmissive(matByName.mat_fresh_glow, gHex, 1.35);
        }
    });

    const baseFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.94, L.baseFootH, L.d * 0.94, 0.006 * S, 2, 2.3));
    const baseFootMesh = makeMesh('carton_base_foot', baseFootGeo, matPaper);
    baseFootMesh.position.set(0, L.baseY + L.baseFootH * 0.5, 0);
    animGroup.add(baseFootMesh);
    baseFootGeo.dispose();

    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w, L.bodyH, L.d, 0.016 * S, 2, 2.35));
    const cartonBodyMesh = markNamedPart(makeMesh('carton_body_main', bodyGeo, matPaper));
    cartonBodyMesh.position.set(0, L.bodyCenterY, 0);
    animGroup.add(cartonBodyMesh);
    bodyGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.012 * S, L.bandH, L.d + 0.012 * S, 0.016 * S, 2, 2.35));
    const upperBandMesh = markNamedPart(makeMesh('carton_shoulder_band', bandGeo, matBand));
    upperBandMesh.position.set(0, L.bodyTopY - L.bandH * 0.5 - 0.010 * S, 0);
    animGroup.add(upperBandMesh);
    bandGeo.dispose();

    const lowerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.012 * S, L.lowerBandH, L.d + 0.012 * S, 0.016 * S, 2, 2.35));
    const lowerBandMesh = makeMesh('carton_lower_stripe', lowerBandGeo, matBand);
    lowerBandMesh.position.set(0, L.bodyBotY + L.lowerBandH * 0.5 + 0.008 * S, 0);
    animGroup.add(lowerBandMesh);
    lowerBandGeo.dispose();

    const rearSeamGeo = makeRoundedBox(0.016 * S, L.bodyH * 0.94, 0.008 * S, 0.003 * S, 1, 2.2);
    const rearSeamMesh = makeMesh('carton_rear_seam_strip', rearSeamGeo, matPaper);
    rearSeamMesh.position.set(L.w * 0.34, L.bodyCenterY, -L.d * 0.5 - 0.002 * S);
    animGroup.add(rearSeamMesh);
    rearSeamGeo.dispose();

    const gablePts = [
        [-L.d * 0.485, 0],
        [L.d * 0.485, 0],
        [L.finThick * 0.52, L.gableH],
        [-L.finThick * 0.52, L.gableH]
    ];
    const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, L.w - 0.014 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const gableMesh = markNamedPart(makeMesh('carton_gable_roof', gableGeo, matPaper));
    gableMesh.position.set(0, L.gableBotY, 0);
    animGroup.add(gableMesh);
    gableGeo.dispose();

    const earPts = [
        [-L.d * 0.37, 0.010 * S],
        [L.d * 0.37, 0.010 * S],
        [0, L.gableH * 0.84]
    ];
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.010 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }));
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const earMesh = makeMesh(`carton_gable_ear_${sideTag}`, earGeo, matBand);
        earMesh.position.set(sgn * (L.w * 0.5 - 0.002 * S), L.gableBotY, 0);
        animGroup.add(earMesh);
    }
    earGeo.dispose();

    const creaseGeo = makeRoundedBox(L.w + 0.010 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    for (const [cTag, zSgn] of [['f', 1], ['b', -1]]) {
        const crease = makeMesh(`carton_gable_crease_${cTag}`, creaseGeo, matPaper);
        crease.position.set(0, L.gableBotY + 0.005 * S, zSgn * (L.d * 0.488));
        animGroup.add(crease);
    }
    creaseGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.985, L.finH, L.finThick, 0.005 * S, 2, 2.4));
    const finMesh = markNamedPart(makeMesh('carton_top_fin', finGeo, matBand));
    finMesh.position.set(0, L.gableTopY + L.finH * 0.38, 0);
    animGroup.add(finMesh);
    finGeo.dispose();

    const crimpGeo = makeRoundedBox(0.010 * S, L.finH * 0.72, L.finThick + 0.006 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 5; i++) {
        const cx = (-0.34 + i * 0.17) * L.w;
        const crimp = makeMesh(`carton_top_crimp_${i + 1}`, crimpGeo, matFoil);
        crimp.position.set(cx, L.gableTopY + L.finH * 0.42, 0);
        animGroup.add(crimp);
    }
    crimpGeo.dispose();

    const badgeRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBadge * 1.18, 0], [L.rBadge * 1.18, 0.007 * S], [L.rBadge * 0.88, 0.010 * S], [0, 0.010 * S]
    ], 14));
    const badgeCoreGeo = makeLatheProfile([
        [0, 0.006 * S], [L.rBadge * 0.82, 0.006 * S], [L.rBadge * 0.76, 0.013 * S], [0, 0.015 * S]
    ], 14);
    const badgeGrp = makeGroup('carton_freshness_badge_grp');
    badgeGrp.position.set(L.w * 0.32, L.bodyTopY - L.bandH * 0.5 - 0.010 * S, L.d * 0.5 + 0.004 * S);
    badgeGrp.rotation.x = Math.PI * 0.5;
    badgeGrp.add(makeMesh('carton_badge_rim', badgeRimGeo, matFoil));
    badgeGrp.add(markNamedPart(makeMesh('carton_freshness_badge', badgeCoreGeo, matFreshGlow)));
    animGroup.add(badgeGrp);
    badgeRimGeo.dispose();
    badgeCoreGeo.dispose();

    mountSurfaceDecal('carton_front_label', cartonBodyMesh, matFrontDecal, [L.w * 0.74, L.bodyH * 0.54], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
    });
    mountSurfaceDecal('carton_back_label', cartonBodyMesh, matBackDecal, [L.w * 0.74, L.bodyH * 0.54], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
    });
    mountSurfaceDecal('carton_side_badge', cartonBodyMesh, matSideStamp, [L.w * 0.48, L.w * 0.48], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
    });

    if (hasScrewCap) {
        const zSlopeBot = L.d * 0.485;
        const zSlopeTop = L.finThick * 0.52;
        const slopeDz = zSlopeTop - zSlopeBot;
        const slopeDy = L.gableH;
        const slopeLen = Math.hypot(slopeDz, slopeDy);
        const normY = -slopeDz / slopeLen;
        const normZ = slopeDy / slopeLen;
        const tiltX = Math.atan2(normZ, normY);

        const spoutGrp = makeGroup('carton_spout_assembly');
        spoutGrp.position.set(0.018 * S, L.gableBotY + slopeDy * 0.46, zSlopeBot + slopeDz * 0.46);
        spoutGrp.rotation.x = tiltX;
        animGroup.add(spoutGrp);

        const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [L.rCap * 1.32, -0.008 * S], [L.rCap * 1.24, 0.008 * S], [L.rCap * 0.94, 0.012 * S], [0, 0.012 * S]
        ], 16));
        spoutGrp.add(makeMesh('spout_base_flange', flangeGeo, matPaper));
        flangeGeo.dispose();

        const tamperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCap * 0.86, 0.008 * S], [L.rCap * 1.08, 0.008 * S], [L.rCap * 1.08, 0.017 * S], [L.rCap * 0.86, 0.017 * S]
        ], 16));
        spoutGrp.add(makeMesh('spout_tamper_ring', tamperGeo, matFreshGlow));
        tamperGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.015 * S], [L.rCap * 1.02, 0.015 * S], [L.rCap * 1.04, 0.038 * S], [L.rCap * 0.92, 0.044 * S], [0, 0.046 * S]
        ], 18));
        spoutGrp.add(markNamedPart(makeMesh('spout_screw_cap', capGeo, matCap)));
        capGeo.dispose();

        const ribGeo = makeRoundedBox(0.005 * S, 0.020 * S, 0.006 * S, 0.0018 * S, 1, 2.2);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const rib = makeMesh(`spout_cap_rib_${i + 1}`, ribGeo, matCap);
            rib.position.set(Math.cos(ang) * L.rCap * 1.02, 0.027 * S, Math.sin(ang) * L.rCap * 1.02);
            rib.rotation.y = -ang;
            spoutGrp.add(rib);
        }
        ribGeo.dispose();
    }

    if (hasStrawAndTray) {
        const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCoaster * 0.96, 0], [L.rCoaster, 0.006 * S], [L.rCoaster, L.coasterH],
            [L.rCoaster * 0.88, L.coasterH], [L.rCoaster * 0.84, L.coasterWellY], [0, L.coasterWellY]
        ], 24));
        const coasterMesh = markNamedPart(makeMesh('carton_coaster_tray', coasterGeo, matCoaster));
        animGroup.add(coasterMesh);
        coasterGeo.dispose();

        const strawX = -L.w * 0.5 - L.rStraw - 0.004 * S;
        const strawPts = [
            [strawX, L.bodyBotY + 0.045 * S, 0.010 * S],
            [strawX, L.bodyBotY + L.bodyH * 0.55, 0.010 * S],
            [strawX, L.bodyTopY + 0.025 * S, 0.010 * S],
            [strawX - 0.012 * S, L.bodyTopY + 0.068 * S, 0.022 * S],
            [strawX - 0.052 * S, L.bodyTopY + 0.095 * S, 0.054 * S]
        ];
        const strawGeo = makeTaperedTube(strawPts, L.rStraw, 18, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('carton_drinking_straw', strawGeo, matStraw)));
        strawGeo.dispose();

        const clipGeo = makeRoundedBox(L.rStraw * 2.4 + 0.010 * S, 0.018 * S, L.rStraw * 2.5, 0.004 * S, 1, 2.2);
        for (const [ci, cy] of [[1, L.bodyBotY + L.bodyH * 0.34], [2, L.bodyBotY + L.bodyH * 0.68]]) {
            const clip = makeMesh(`straw_holder_clip_${ci}`, clipGeo, matFoil);
            clip.position.set(-L.w * 0.5 - L.rStraw * 0.72, cy, 0.010 * S);
            animGroup.add(clip);
        }
        clipGeo.dispose();

        const stripeGeo = makeLatheProfile([
            [L.rStraw * 0.96, 0], [L.rStraw * 1.12, 0], [L.rStraw * 1.12, 0.014 * S], [L.rStraw * 0.96, 0.014 * S]
        ], 12);
        for (const [si, sy] of [[1, L.bodyBotY + L.bodyH * 0.22], [2, L.bodyBotY + L.bodyH * 0.52], [3, L.bodyBotY + L.bodyH * 0.82]]) {
            const stripe = makeMesh(`straw_accent_stripe_${si}`, stripeGeo, matCap);
            stripe.position.set(strawX, sy, 0.010 * S);
            animGroup.add(stripe);
        }
        stripeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_milk_carton_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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