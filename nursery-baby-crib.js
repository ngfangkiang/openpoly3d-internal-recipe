// Asset: nursery_baby_crib | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'nursery_baby_crib',
    name: 'Nursery Baby Crib',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nursery_bed', 'openable_drawer', 'interior_placement'],
    sceneTags: ['crib', 'nursery', 'baby', 'furniture', 'bedroom', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_birch', options: ['warm_birch', 'cloud_white', 'walnut_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cribLength: { type: 'number', group: 'proportion', default: 1.36, min: 1.18, max: 1.52, step: 0.08 },
        hasMobile: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Birch Nursery', values: { colorway: 'warm_birch', accentColor: '', cribLength: 1.36, hasMobile: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cloud Crib', values: { colorway: 'cloud_white', accentColor: '', cribLength: 1.18, hasMobile: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Walnut Open Drawer', values: { colorway: 'walnut_sage', accentColor: '', cribLength: 1.52, hasMobile: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Starlight Bedtime', values: { colorway: 'warm_birch', accentColor: '#FF9E2C', cribLength: 1.36, hasMobile: true, openAmount: 0.4, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Minimalist Cloud', values: { colorway: 'cloud_white', accentColor: '#8FD3F4', cribLength: 1.44, hasMobile: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['nursery_changing_table', 'nursery_rocking_chair', 'plush_teddy_bear', 'nursery_toy_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_birch', 'cloud_white', 'walnut_sage'], 'warm_birch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cribLength = clamp(options.cribLength, 1.18, 1.52, 1.36);
    const hasMobile = options.hasMobile !== undefined ? Boolean(options.hasMobile) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cribLength, hasMobile, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_birch: { wood: '#D6AE7B', trim: '#FFF3DF', sheet: '#FFF9F0', blanket: '#E8927C', plush: '#F4C6A8', brass: '#D4A24C', glow: '#FF9E2C' },
        cloud_white: { wood: '#EFEAE0', trim: '#C69A6B', sheet: '#F4F9FD', blanket: '#8DB8D8', plush: '#F7D4BC', brass: '#C8B282', glow: '#FFE58F' },
        walnut_sage: { wood: '#7D5434', trim: '#B89060', sheet: '#F6F1E7', blanket: '#7DA186', plush: '#EFC29F', brass: '#D4A24C', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_birch;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cribW = cribLength * S;
    const cribD = 0.76 * S;
    const legH = 0.16 * S;
    const apronH = 0.18 * S;
    const deckY = legH + apronH;
    const postW = 0.056 * S;
    const postH = 1.02 * S;
    const headArchH = 1.16 * S;
    const railTopY = 0.96 * S;
    const mattressH = 0.13 * S;
    const innerW = cribW - postW * 2 - 0.016 * S;
    const innerD = cribD - postW * 2 - 0.016 * S;
    const drawerW = cribW - postW * 2 - 0.044 * S;
    const drawerH = apronH - 0.036 * S;
    const drawerD = cribD - 0.14 * S;

    const L = strictLayout({
        S, cribW, cribD, legH, apronH, deckY, postW, postH, headArchH,
        railTopY, mattressH, mattressTopY: deckY + mattressH,
        innerW, innerD, drawerW, drawerH, drawerD, drawerStroke: 0.34 * S,
        railThick: 0.036 * S, railH: 0.044 * S, rSpindle: 0.0105 * S
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_crib_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02, aoMode: 'warm' });
    const matTrim = makeMat('mat_crib_trim', 'secondary_trim', { color: pal.trim, roughness: 0.60, metalness: 0.02, aoMode: 'warm' });
    const matSheet = makeMat('mat_crib_sheet', 'cloth_accent', { color: pal.sheet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBlanket = makeMat('mat_crib_blanket', 'cloth_accent', { color: pal.blanket, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
    const matPlush = makeMat('mat_crib_plush', 'organic_skin', { color: pal.plush, roughness: 0.46, metalness: 0.02 });
    const matBrass = makeMat('mat_crib_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_crib_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_crib_medallion_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF7E8';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#D4A24C'; ctx.lineWidth = w * 0.04;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#E8927C';
        ctx.beginPath();
        ctx.arc(cx - w * 0.04, cy - h * 0.04, r * 0.34, 0.35 * Math.PI, 1.65 * Math.PI, false);
        ctx.arc(cx + w * 0.09, cy - h * 0.08, r * 0.26, 1.52 * Math.PI, 0.48 * Math.PI, true);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('LULLABY', cx, cy + h * 0.29, w * 0.72);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_birch;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crib_wood) matByName.mat_crib_wood.color.set(p.wood);
        if (matByName.mat_crib_trim) matByName.mat_crib_trim.color.set(p.trim);
        if (matByName.mat_crib_sheet) matByName.mat_crib_sheet.color.set(p.sheet);
        if (matByName.mat_crib_blanket) matByName.mat_crib_blanket.color.set(p.blanket);
        if (matByName.mat_crib_plush) matByName.mat_crib_plush.color.set(p.plush);
        if (matByName.mat_crib_brass) matByName.mat_crib_brass.color.set(p.brass);
        if (matByName.mat_crib_glow) {
            matByName.mat_crib_glow.color.set(g);
            setDayEmissive(matByName.mat_crib_glow, g, 0.18);
            setNightEmissive(matByName.mat_crib_glow, g, 1.45);
        }
    });

    const halfW = L.cribW * 0.5 - L.postW * 0.5;
    const halfD = L.cribD * 0.5 - L.postW * 0.5;
    const legSeg = lodSeg(10, 6);

    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.022 * S, 0.045 * S], [0.030 * S, L.legH + 0.025 * S], [0, L.legH + 0.025 * S]
    ], legSeg);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0185 * S, 0], [0.0235 * S, 0.048 * S], [0, 0.048 * S]
    ], legSeg);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.015 * S, 0.016 * S], [0.031 * S, 0.038 * S],
        [0.028 * S, 0.060 * S], [0.012 * S, 0.074 * S], [0, 0.078 * S]
    ], legSeg);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - L.legH + 0.01 * S, L.postW, 0.014 * S, 2, smooth));
    const postCenterY = L.legH - 0.01 * S + (L.postH - L.legH + 0.01 * S) * 0.5;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * halfW;
            const pz = sz * halfD;
            const leg = markNamedPart(makeMesh(`crib_leg_${tag}`, legGeo, matWood));
            leg.position.set(px, 0, pz);
            const fer = makeMesh(`crib_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(px, 0, pz);
            const post = markNamedPart(makeMesh(`crib_post_${tag}`, postGeo, matWood));
            post.position.set(px, postCenterY, pz);
            const finial = makeMesh(`crib_finial_${tag}`, finialGeo, matTrim);
            finial.position.set(px, L.postH - 0.008 * S, pz);
            animGroup.add(leg, fer, post, finial);
        }
    }
    legGeo.dispose(); ferruleGeo.dispose(); finialGeo.dispose(); postGeo.dispose();

    const apronCenterY = L.legH + L.apronH * 0.5;
    const apronBack = markNamedPart(makeMesh(
        'crib_apron_back',
        makeRecessedPanel(L.cribW - L.postW * 1.4, L.apronH, 0.034 * S, 0.024 * S, 0.014 * S, 0.005 * S),
        matWood
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronCenterY, -halfD);
    animGroup.add(apronBack);

    const apronFrontTop = makeMesh('crib_apron_front_top', makeRoundedBox(L.cribW - L.postW * 1.4, 0.026 * S, 0.034 * S, 0.006 * S, 1, smooth), matWood);
    apronFrontTop.position.set(0, L.deckY - 0.013 * S, halfD);
    const apronFrontBot = makeMesh('crib_apron_front_bot', makeRoundedBox(L.cribW - L.postW * 1.4, 0.022 * S, 0.034 * S, 0.006 * S, 1, smooth), matWood);
    apronFrontBot.position.set(0, L.legH + 0.011 * S, halfD);
    animGroup.add(apronFrontTop, apronFrontBot);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `crib_apron_side_${tag}`,
            makeRecessedPanel(L.cribD - L.postW * 1.4, L.apronH, 0.034 * S, 0.024 * S, 0.014 * S, 0.005 * S),
            matWood
        );
        sideApron.rotation.y = sgn * Math.PI * 0.5;
        sideApron.position.set(sgn * halfW, apronCenterY, 0);
        animGroup.add(sideApron);
    }

    const deckPlate = markNamedPart(makeMesh('crib_mattress_deck', makeRoundedBox(L.innerW + 0.02 * S, 0.024 * S, L.innerD + 0.02 * S, 0.006 * S, 1, smooth), matTrim));
    deckPlate.position.set(0, L.deckY - 0.006 * S, 0);
    animGroup.add(deckPlate);

    const hbHalfW = halfW - L.postW * 0.25;
    const hbBaseY = L.deckY - 0.01 * S;
    const hbSideY = L.railTopY + 0.01 * S;
    const hbPts = [
        [-hbHalfW, hbBaseY],
        [hbHalfW, hbBaseY],
        [hbHalfW, hbSideY],
        [hbHalfW * 0.65, L.headArchH - 0.03 * S],
        [0, L.headArchH],
        [-hbHalfW * 0.65, L.headArchH - 0.03 * S],
        [-hbHalfW, hbSideY]
    ];
    const headboardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hbPts, 0.034 * S, 0.007 * S, { cornerRadius: 0.04 * S, cornerSegments: 4, bevelSegments: 2 }));
    const headboard = markNamedPart(makeMesh('crib_headboard_arch', headboardGeo, matWood));
    headboard.position.set(0, 0, -halfD);
    animGroup.add(headboard);

    const rearWainscot = markNamedPart(makeMesh(
        'crib_headboard_rear_panel',
        makeRecessedPanel(L.cribW * 0.72, (L.railTopY - L.deckY) * 0.78, 0.026 * S, 0.028 * S, 0.014 * S, 0.006 * S),
        matTrim
    ));
    rearWainscot.rotation.y = Math.PI;
    rearWainscot.position.set(0, (L.deckY + L.railTopY) * 0.52, -halfD - 0.024 * S);
    animGroup.add(rearWainscot);

    const medRimGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.098 * S, 0.012 * S], [0.088 * S, 0.016 * S], [0, 0.014 * S]], lodSeg(16, 10));
    const medRim = makeMesh('crib_headboard_medallion', medRimGeo, matBrass);
    medRim.rotation.x = Math.PI * 0.5;
    medRim.position.set(0, L.railTopY + 0.055 * S, -halfD + 0.014 * S);
    animGroup.add(medRim);
    mountSurfaceDecal('crib_medallion_art', medRim, matMedallionDecal, [0.168 * S, 0.168 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });
    medRimGeo.dispose();

    const frontTopRail = markNamedPart(makeMesh('crib_front_rail_top', bakeConvexEdgeHighlight(makeRoundedBox(L.cribW - L.postW * 1.35, L.railH, L.railThick, 0.014 * S, 2, smooth)), matTrim));
    frontTopRail.position.set(0, L.railTopY, halfD);
    const frontBotRail = makeMesh('crib_front_rail_bot', makeRoundedBox(L.cribW - L.postW * 1.35, L.railH * 0.85, L.railThick, 0.010 * S, 1, smooth), matWood);
    frontBotRail.position.set(0, L.deckY + 0.024 * S, halfD);
    animGroup.add(frontTopRail, frontBotRail);

    const spindleH = L.railTopY - (L.deckY + 0.024 * S) + 0.02 * S;
    const spindleSeg = lodSeg(8, 6);
    const spindleGeo = makeLatheProfile([
        [0, 0], [L.rSpindle, 0], [L.rSpindle * 1.15, spindleH * 0.5], [L.rSpindle, spindleH], [0, spindleH]
    ], spindleSeg);
    const spindleY0 = L.deckY + 0.014 * S;

    const frontCount = Math.max(7, Math.round(L.innerW / (0.115 * S)));
    const frontSpan = L.innerW - 0.08 * S;
    for (let i = 0; i < frontCount; i++) {
        const t = frontCount > 1 ? i / (frontCount - 1) - 0.5 : 0;
        const sp = makeMesh(`crib_spindle_front_${i + 1}`, spindleGeo, matWood);
        sp.position.set(t * frontSpan, spindleY0, halfD);
        animGroup.add(sp);
    }

    const sideCount = 5;
    const sideSpan = L.innerD - 0.08 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sTop = markNamedPart(makeMesh(`crib_side_rail_top_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, L.cribD - L.postW * 1.35, 0.014 * S, 2, smooth)), matTrim));
        sTop.position.set(sgn * halfW, L.railTopY, 0);
        const sBot = makeMesh(`crib_side_rail_bot_${tag}`, makeRoundedBox(L.railThick, L.railH * 0.85, L.cribD - L.postW * 1.35, 0.010 * S, 1, smooth), matWood);
        sBot.position.set(sgn * halfW, L.deckY + 0.024 * S, 0);
        animGroup.add(sTop, sBot);
        for (let i = 0; i < sideCount; i++) {
            const t = i / (sideCount - 1) - 0.5;
            const sp = makeMesh(`crib_spindle_side_${tag}_${i + 1}`, spindleGeo, matWood);
            sp.position.set(sgn * halfW, spindleY0, t * sideSpan);
            animGroup.add(sp);
        }
    }
    spindleGeo.dispose();

    const mattress = markNamedPart(makeMesh('crib_mattress', makeRoundedBox(L.innerW - 0.016 * S, L.mattressH, L.innerD - 0.016 * S, 0.042 * S, 3, 2.2), matSheet));
    mattress.position.set(0, L.deckY + L.mattressH * 0.5, 0);
    animGroup.add(mattress);

    const blanket = markNamedPart(makeMesh('crib_blanket_fold', makeRoundedBox(L.innerW * 0.44, 0.044 * S, L.innerD * 0.86, 0.018 * S, 2, 2.15), matBlanket));
    blanket.position.set(L.innerW * 0.22, L.mattressTopY + 0.014 * S, 0.015 * S);
    blanket.rotation.y = (rand() - 0.5) * 0.06;
    const blanketCuff = makeMesh('crib_blanket_cuff', makeRoundedBox(0.08 * S, 0.052 * S, L.innerD * 0.87, 0.020 * S, 2, 2.15), matTrim);
    blanketCuff.position.set(L.innerW * 0.02, L.mattressTopY + 0.018 * S, 0.015 * S);
    blanketCuff.rotation.y = blanket.rotation.y;
    animGroup.add(blanket, blanketCuff);

    const pillow = markNamedPart(makeMesh('crib_cloud_pillow', makeSmoothBlob(0.11 * S, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.2, scaleX: 1.55, scaleY: 0.52, scaleZ: 1.12, seed: 17 }), matSheet));
    pillow.position.set(-L.innerW * 0.30, L.mattressTopY + 0.036 * S, -L.innerD * 0.14);
    pillow.rotation.set(0.12, 0.14, -0.06);
    animGroup.add(pillow);

    const plushBody = makeMesh('crib_plush_body', makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.92, seed: 31 }), matPlush);
    plushBody.position.set(-L.innerW * 0.31, L.mattressTopY + 0.062 * S, L.innerD * 0.18);
    const plushHead = makeMesh('crib_plush_head', makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.08, scaleY: 1.0, scaleZ: 1.0, seed: 43 }), matPlush);
    plushHead.position.set(-L.innerW * 0.31, L.mattressTopY + 0.145 * S, L.innerD * 0.18);
    animGroup.add(plushBody, plushHead);
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`crib_plush_ear_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.6, seed: 51 + sgn }), matPlush);
        ear.position.set(-L.innerW * 0.31 + sgn * 0.038 * S, L.mattressTopY + 0.188 * S, L.innerD * 0.175);
        animGroup.add(ear);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronCenterY, halfD - 0.015 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'crib_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matTrim
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = markNamedPart(makeMesh(
        'crib_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.008 * S, 0.024 * S, 0.008 * S, 2, smooth)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.006 * S);
    drawerOff.add(drawerBox, drawerFront);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.009 * S, 0.012 * S], [0.022 * S, 0.022 * S], [0.018 * S, 0.032 * S], [0, 0.034 * S]
    ], lodSeg(10, 6));
    for (const sgn of [-1, 1]) {
        const knob = makeMesh(`crib_drawer_knob_${sgn > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(sgn * L.drawerW * 0.26, 0, 0.014 * S);
        drawerOff.add(knob);
    }
    knobGeo.dispose();

    const fold1 = makeMesh('crib_drawer_linen_1', makeRoundedBox(L.drawerW * 0.32, 0.055 * S, L.drawerD * 0.58, 0.014 * S, 1, 2.2), matSheet);
    fold1.position.set(-L.drawerW * 0.24, -0.018 * S, -L.drawerD * 0.48);
    const fold2 = makeMesh('crib_drawer_linen_2', makeRoundedBox(L.drawerW * 0.30, 0.048 * S, L.drawerD * 0.54, 0.014 * S, 1, 2.2), matBlanket);
    fold2.position.set(L.drawerW * 0.20, -0.022 * S, -L.drawerD * 0.48);
    drawerOff.add(fold1, fold2);

    const nightlightStrip = makeMesh('crib_under_nightlight', makeRoundedBox(L.cribW * 0.42, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5), matGlow, false);
    nightlightStrip.position.set(0, L.legH + 0.008 * S, halfD - 0.018 * S);
    animGroup.add(nightlightStrip);

    if (hasMobile) {
        const mountX = -L.cribW * 0.24;
        const mountZ = -halfD;
        const clampBox = markNamedPart(makeMesh('crib_mobile_clamp', makeRoundedBox(0.064 * S, 0.072 * S, 0.068 * S, 0.012 * S, 2, smooth), matTrim));
        clampBox.position.set(mountX, L.railTopY + 0.008 * S, mountZ);
        const clampBolt = makeMesh('crib_mobile_clamp_bolt', makeLatheProfile([[0, 0], [0.015 * S, 0], [0.018 * S, 0.024 * S], [0, 0.026 * S]], 8), matBrass);
        clampBolt.rotation.x = -Math.PI * 0.5;
        clampBolt.position.set(mountX, L.railTopY + 0.008 * S, mountZ - 0.028 * S);
        animGroup.add(clampBox, clampBolt);

        const mobileTip = [0, L.headArchH + 0.28 * S, 0.02 * S];
        const armPts = [
            [mountX, L.railTopY + 0.02 * S, mountZ],
            [mountX, L.headArchH + 0.16 * S, mountZ + 0.04 * S],
            [mountX * 0.45, L.headArchH + 0.34 * S, mountZ * 0.35],
            mobileTip
        ];
        const armGeo = makeTaperedTube(armPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S], { tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(8, 6), capEnds: true });
        const mobileArm = markNamedPart(makeMesh('crib_mobile_arm', armGeo, matWood));
        animGroup.add(mobileArm);

        const mobilePivot = markNamedPart(mountPivotAtLocal('mobile_spinner_pivot', animGroup, mobileTip, {
            role: 'vfx_spinner', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 6, spinAxis: 'y' }
        }));

        const rMobileRing = 0.16 * S;
        const hub = makeMesh('crib_mobile_hub', makeLatheProfile([[0, -0.022 * S], [0.022 * S, -0.018 * S], [0.020 * S, 0.016 * S], [0, 0.020 * S]], 10), matBrass);
        mobilePivot.add(hub);

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const sx = Math.cos(ang) * rMobileRing;
            const sz = Math.sin(ang) * rMobileRing;
            makeStrutBetween(`crib_mobile_spoke_${i + 1}`, [0, -0.012 * S, 0], [sx, -0.045 * S, sz], 0.006 * S, matTrim, { parent: mobilePivot, embed: 0.008 * S });
            const dropY = -0.17 * S - (i % 2) * 0.035 * S;
            makeStrutBetween(`crib_mobile_string_${i + 1}`, [sx, -0.045 * S, sz], [sx, dropY, sz], 0.0028 * S, matBrass, { parent: mobilePivot, embed: 0.006 * S });

            if (i === 0 || i === 2) {
                const starPts = [];
                for (let k = 0; k < 10; k++) {
                    const a = (k / 10) * Math.PI * 2;
                    const rr = k % 2 === 0 ? 0.042 * S : 0.020 * S;
                    starPts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
                }
                const starMesh = makeMesh(`crib_mobile_star_${i + 1}`, makeBeveledExtrude(starPts, 0.016 * S, 0.004 * S, { bevelSegments: 1 }), i === 0 ? matGlow : matTrim, i !== 0);
                starMesh.position.set(sx, dropY - 0.022 * S, sz);
                starMesh.rotation.y = ang;
                mobilePivot.add(starMesh);
            } else if (i === 1) {
                const cloudCharm = makeMesh('crib_mobile_cloud', makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.5, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.85, seed: 83 }), matSheet);
                cloudCharm.position.set(sx, dropY - 0.022 * S, sz);
                mobilePivot.add(cloudCharm);
            } else {
                const moonPts = [
                    [0.012 * S, 0.042 * S], [-0.024 * S, 0.028 * S], [-0.036 * S, 0],
                    [-0.024 * S, -0.028 * S], [0.012 * S, -0.042 * S], [-0.006 * S, -0.018 * S],
                    [-0.010 * S, 0], [-0.006 * S, 0.018 * S]
                ];
                const moonCharm = makeMesh('crib_mobile_moon', makeBeveledExtrude(moonPts, 0.016 * S, 0.004 * S, { cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 1 }), matGlow, false);
                moonCharm.position.set(sx, dropY - 0.024 * S, sz);
                moonCharm.rotation.y = ang;
                mobilePivot.add(moonCharm);
            }
        }
    }

    addSocket('interior_socket', animGroup, [0, L.mattressTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', drawerOff, [0, 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.railTopY + 0.02 * S, -halfD], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_crib_body', type: 'box', parentNode: animGroup,
        center: [0, L.headArchH * 0.5, 0],
        halfExtents: [L.cribW * 0.5, L.headArchH * 0.5, L.cribD * 0.5],
        layer: 'prop'
    });
    addAutoCollider(drawerOff, { name: 'col_crib_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}