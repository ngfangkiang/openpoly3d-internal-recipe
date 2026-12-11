// Asset: nightstand | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'nightstand',
    name: 'Cozy Bedside Nightstand',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bedside_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['nightstand', 'bedroom', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'sage_cream'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.04 },
        drawerCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasBedsideLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Walnut Hero', values: { colorway: 'warm_walnut', widthSpan: 0.56, drawerCount: 2, hasBedsideLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Cubby', values: { colorway: 'nordic_oak', widthSpan: 0.46, drawerCount: 1, hasBedsideLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Sage Open', values: { colorway: 'sage_cream', widthSpan: 0.68, drawerCount: 2, hasBedsideLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Bedtime Glow', values: { colorway: 'warm_walnut', widthSpan: 0.58, drawerCount: 2, hasBedsideLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Open Shelf', values: { colorway: 'nordic_oak', widthSpan: 0.60, drawerCount: 1, hasBedsideLamp: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_platform_bed', 'tufted_reading_chair', 'wooden_wardrobe_cabinet', 'bedroom_vanity_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'sage_cream'], 'warm_walnut');
    const widthSpan = clamp(options.widthSpan, 0.46, 0.68, 0.56);
    const drawerCount = clampInt(options.drawerCount, 1, 2, 2);
    const hasBedsideLamp = options.hasBedsideLamp !== undefined ? Boolean(options.hasBedsideLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, drawerCount, hasBedsideLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.20, 2.60, 2.35);

    const PALETTES = {
        warm_walnut: { wood: '#8B5A32', woodDark: '#623D20', brass: '#D4A24C', ceramic: '#E8DFD1', shade: '#FFF4E0', bookA: '#3B6E5C', bookB: '#B84A42', clock: '#3A4652', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D2B084', woodDark: '#9C7A52', brass: '#C8A658', ceramic: '#5E849C', shade: '#FFF8EC', bookA: '#2F6FD6', bookB: '#D48A3B', clock: '#4F5A66', glow: '#FFE394' },
        sage_cream: { wood: '#7C9482', woodDark: '#586E5E', brass: '#D9AE59', ceramic: '#F2E8D8', shade: '#FFF6E5', bookA: '#C96352', bookB: '#4E6B8A', clock: '#3E4C47', glow: '#FFB14A' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(options.accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabD = 0.44 * S;
    const cabH = 0.60 * S;
    const legH = 0.16 * S;
    const topThick = 0.036 * S;
    const moldH = 0.018 * S;
    const botThick = 0.028 * S;
    const sideThick = 0.026 * S;
    const carcassInnerH = cabH - topThick - legH - botThick;
    const innerW = cabW - sideThick * 2;
    const bayH = (carcassInnerH - 0.020 * S) * 0.5;

    const L = strictLayout({
        S, cabW, cabD, cabH, legH, topThick, moldH, botThick, sideThick,
        carcassInnerH, innerW, bayH,
        topW: cabW + 0.038 * S, topD: cabD + 0.034 * S,
        botW: cabW + 0.016 * S, botD: cabD + 0.014 * S,
        drawerW: innerW - 0.018 * S,
        drawerBoxH: bayH - 0.024 * S,
        drawerFrontW: innerW - 0.008 * S,
        drawerFrontH: bayH - 0.008 * S,
        drawerD: cabD - 0.068 * S,
        drawerStroke: 0.24 * S,
        topBayY: legH + botThick + bayH * 1.5 + 0.020 * S,
        botBayY: legH + botThick + bayH * 0.5,
        midShelfY: legH + botThick + bayH + 0.010 * S
    });

    const matWood = makeMat('mat_ns_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_ns_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_ns_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCeramic = makeMat('mat_ns_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.36, metalness: 0.04 });
    const matShade = makeMat('mat_ns_shade', 'cloth_accent', { color: pal.shade, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matBookA = makeMat('mat_ns_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matBookB = makeMat('mat_ns_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matPaper = makeMat('mat_ns_paper', 'secondary_trim', { color: '#F6EFE2', roughness: 0.88, metalness: 0.0 });
    const matClock = makeMat('mat_ns_clock', 'metal_hardware', { color: pal.clock, roughness: 0.32, metalness: 0.48, hdrMetalness: 0.82 });
    const matGlow = makeMat('mat_ns_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matClockFace = makeCanvasDecal('mat_ns_clock_face', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#FFF9EC';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A322C';
        ctx.lineWidth = w * 0.03;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const rIn = i % 3 === 0 ? rad * 0.72 : rad * 0.80;
            const rOut = rad * 0.90;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
            ctx.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
            ctx.lineWidth = i % 3 === 0 ? w * 0.032 : w * 0.016;
            ctx.stroke();
        }
        ctx.fillStyle = '#3A322C';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('12', cx, cy - rad * 0.52, w * 0.28);
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#2B2420';
        ctx.lineWidth = w * 0.034;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - rad * 0.36, cy - rad * 0.28);
        ctx.stroke();
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.46, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.04, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.16, metalness: 0.04,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.30, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ns_wood) matByName.mat_ns_wood.color.set(p.wood);
        if (matByName.mat_ns_wood_dark) matByName.mat_ns_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ns_brass) matByName.mat_ns_brass.color.set(p.brass);
        if (matByName.mat_ns_ceramic) matByName.mat_ns_ceramic.color.set(p.ceramic);
        if (matByName.mat_ns_shade) matByName.mat_ns_shade.color.set(p.shade);
        if (matByName.mat_ns_book_a) matByName.mat_ns_book_a.color.set(p.bookA);
        if (matByName.mat_ns_book_b) matByName.mat_ns_book_b.color.set(p.bookB);
        if (matByName.mat_ns_clock) matByName.mat_ns_clock.color.set(p.clock);
        if (matByName.mat_ns_glow) {
            matByName.mat_ns_glow.color.set(g);
            setDayEmissive(matByName.mat_ns_glow, g, 0.22);
            setNightEmissive(matByName.mat_ns_glow, g, 1.55);
        }
        if (matByName.mat_ns_clock_face) {
            setNightEmissive(matByName.mat_ns_clock_face, g, 0.30);
        }
    });

    const topMesh = markNamedPart(makeMesh('nightstand_top', bakeConvexEdgeHighlight(makeRoundedBox(L.topW, L.topThick, L.topD, 0.014 * S, 2, smooth)), matWood));
    topMesh.position.set(0, L.cabH - L.topThick * 0.5, 0);
    const moldMesh = makeMesh('nightstand_top_molding', makeRoundedBox(L.cabW + 0.014 * S, L.moldH, L.cabD + 0.012 * S, 0.006 * S, 1, smooth), matWoodDark);
    moldMesh.position.set(0, L.cabH - L.topThick - L.moldH * 0.5 + 0.002 * S, 0);
    const botMesh = markNamedPart(makeMesh('nightstand_base_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.botW, L.botThick, L.botD, 0.010 * S, 2, smooth)), matWood));
    botMesh.position.set(0, L.legH + L.botThick * 0.5, 0);
    animGroup.add(topMesh, moldMesh, botMesh);

    const carcassY = L.legH + L.botThick + L.carcassInnerH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(`nightstand_side_${tag}`, makeRoundedBox(L.sideThick, L.carcassInnerH, L.cabD, 0.007 * S, 2, smooth), matWood));
        sideWall.position.set(sgn * (L.cabW * 0.5 - L.sideThick * 0.5), carcassY, 0);
        const sideTrim = makeMesh(`nightstand_side_panel_${tag}`, makeRecessedPanel(0.016 * S, L.carcassInnerH - 0.048 * S, L.cabD - 0.068 * S, 0.020 * S, 0.008 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWoodDark);
        sideTrim.position.set(sgn * (L.cabW * 0.5 + 0.002 * S), carcassY, 0);
        animGroup.add(sideWall, sideTrim);
    }

    const midShelf = markNamedPart(makeMesh('nightstand_mid_shelf', makeRoundedBox(L.innerW + 0.004 * S, 0.020 * S, L.cabD - 0.042 * S, 0.005 * S, 1, smooth), matWoodDark));
    midShelf.position.set(0, L.midShelfY, -0.004 * S);
    const backPanel = markNamedPart(makeMesh('nightstand_back_panel', makeRecessedPanel(L.innerW + 0.008 * S, L.carcassInnerH - 0.008 * S, 0.028 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }), matWoodDark));
    backPanel.rotation.y = Math.PI;
    backPanel.position.set(0, carcassY, -L.cabD * 0.5 + 0.008 * S);
    const rearCleat = makeMesh('nightstand_rear_cleat', makeRoundedBox(L.cabW * 0.42, 0.032 * S, 0.018 * S, 0.005 * S, 1, smooth), matBrass);
    rearCleat.position.set(0, L.cabH - L.topThick - 0.042 * S, -L.cabD * 0.5 - 0.006 * S);
    const grommetGeo = makeLatheProfile([[0.012 * S, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.012 * S, 0.016 * S]], 12);
    const rearGrommet = makeMesh('nightstand_rear_grommet', grommetGeo, matBrass);
    rearGrommet.rotation.x = Math.PI * 0.5;
    rearGrommet.position.set(L.cabW * 0.22, L.midShelfY - 0.055 * S, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(midShelf, backPanel, rearCleat, rearGrommet);
    grommetGeo.dispose();

    const legGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.016 * S, 0.024 * S], [0.023 * S, L.legH * 0.6], [0.028 * S, L.legH + 0.014 * S], [0, L.legH + 0.014 * S]], 12);
    const ferGeo = makeLatheProfile([[0, 0], [0.0155 * S, 0], [0.018 * S, 0.046 * S], [0, 0.046 * S]], 12);
    const legOffX = L.cabW * 0.5 - 0.052 * S;
    const legOffZ = L.cabD * 0.5 - 0.052 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`nightstand_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legOffX, 0, sz * legOffZ);
            const fer = makeMesh(`nightstand_ferrule_${tag}`, ferGeo, matBrass);
            fer.position.set(sx * legOffX, 0, sz * legOffZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(`nightstand_stretcher_${sx > 0 ? 'l' : 'r'}`, [sx * legOffX, 0.072 * S, -legOffZ], [sx * legOffX, 0.072 * S, legOffZ], 0.011 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });
    }
    makeStrutBetween('nightstand_stretcher_b', [-legOffX, 0.072 * S, -legOffZ], [legOffX, 0.072 * S, -legOffZ], 0.011 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });
    legGeo.dispose();
    ferGeo.dispose();

    const buildDrawerUnit = (prefix, bayY, slideFrac) => {
        const pivot = markNamedPart(mountPivotAtLocal(`${prefix}_pivot`, animGroup, [0, bayY, L.cabD * 0.5], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * slideFrac
        }));
        const off = makeOffsetGroup(pivot, `${prefix}_offset`, { pos: [0, 0, openAmount * L.drawerStroke * slideFrac] });
        const box = markNamedPart(makeMesh(`${prefix}_box`, makeRecessedPanel(L.drawerW, L.drawerBoxH, L.drawerD, 0.018 * S, L.drawerBoxH * 0.78, 0.005 * S, { upAxis: '+y' }), matWoodDark));
        box.position.set(0, -0.004 * S, -L.drawerD * 0.5 - 0.006 * S);
        const front = makeMesh(`${prefix}_front`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerFrontW, L.drawerFrontH, 0.024 * S, 0.008 * S, 2, smooth)), matWood);
        front.position.set(0, 0, 0.004 * S);
        const pullW = Math.min(0.14 * S, L.drawerFrontW * 0.34);
        const pullBar = makeMesh(`${prefix}_pull_bar`, bakeConvexEdgeHighlight(makeRoundedBox(pullW, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.5)), matBrass);
        pullBar.position.set(0, 0, 0.032 * S);
        const postGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.007 * S, 0.022 * S], [0, 0.022 * S]], 8);
        for (const ps of [-1, 1]) {
            const post = makeMesh(`${prefix}_pull_post_${ps > 0 ? 'l' : 'r'}`, postGeo, matBrass);
            post.rotation.x = Math.PI * 0.5;
            post.position.set(ps * (pullW * 0.36), 0, 0.012 * S);
            off.add(post);
        }
        postGeo.dispose();
        off.add(box, front, pullBar);
        return off;
    };

    const topDrawerOff = buildDrawerUnit('drawer_top', L.topBayY, 1.0);
    const journal = makeMesh('drawer_top_journal', makeRoundedBox(0.14 * S, 0.018 * S, 0.19 * S, 0.004 * S, 1, 2.5), matBookA);
    journal.position.set(-L.drawerW * 0.18, -L.drawerBoxH * 0.28, -L.drawerD * 0.45);
    journal.rotation.y = 0.08 + (rand() - 0.5) * 0.05;
    topDrawerOff.add(journal);

    let lowerSocketParent = animGroup;
    let lowerSocketPos = [0, L.legH + L.botThick + 0.005 * S, 0];

    if (drawerCount >= 2) {
        const botDrawerOff = buildDrawerUnit('drawer_bot', L.botBayY, 0.45);
        lowerSocketParent = botDrawerOff;
        lowerSocketPos = [0, -0.018 * S, -L.drawerD * 0.48];
    } else {
        const shelfFloorY = L.legH + L.botThick;
        const cubBook1 = makeMesh('cubby_book_bottom', makeRoundedBox(0.19 * S, 0.032 * S, 0.24 * S, 0.006 * S, 1, 2.4), matBookA);
        cubBook1.position.set(-L.innerW * 0.14, shelfFloorY + 0.016 * S, -0.01 * S);
        cubBook1.rotation.y = 0.06;
        const cubBook2 = makeMesh('cubby_book_top', makeRoundedBox(0.16 * S, 0.026 * S, 0.21 * S, 0.005 * S, 1, 2.4), matBookB);
        cubBook2.position.set(-L.innerW * 0.12, shelfFloorY + 0.045 * S, -0.015 * S);
        cubBook2.rotation.y = -0.10;
        const cubPages = makeMesh('cubby_book_pages', makeRoundedBox(0.15 * S, 0.020 * S, 0.195 * S, 0.003 * S, 1, 2.4), matPaper);
        cubPages.position.set(-L.innerW * 0.12 + 0.006 * S, shelfFloorY + 0.045 * S, -0.015 * S);
        cubPages.rotation.y = -0.10;
        animGroup.add(cubBook1, cubBook2, cubPages);
    }

    if (hasBedsideLamp) {
        const lx = -L.topW * 0.22;
        const lz = -L.topD * 0.12;
        const baseY = L.cabH;
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.064 * S, 0.022 * S], [0.072 * S, 0.072 * S],
            [0.052 * S, 0.128 * S], [0.024 * S, 0.156 * S], [0, 0.156 * S]
        ], 16);
        const lampBase = markNamedPart(makeMesh('bedside_lamp_base', lampBaseGeo, matCeramic));
        lampBase.position.set(lx, baseY - 0.002 * S, lz);
        const lampNeckGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.014 * S, 0.048 * S], [0.018 * S, 0.062 * S], [0, 0.062 * S]], 12);
        const lampNeck = makeMesh('bedside_lamp_neck', lampNeckGeo, matBrass);
        lampNeck.position.set(lx, baseY + 0.148 * S, lz);
        const shadeGeo = makeLatheProfile([
            [0.068 * S, 0.158 * S], [0.114 * S, 0], [0.106 * S, 0], [0.062 * S, 0.152 * S], [0.068 * S, 0.158 * S]
        ], 18);
        const lampShade = markNamedPart(makeMesh('bedside_lamp_shade', shadeGeo, matShade));
        lampShade.position.set(lx, baseY + 0.186 * S, lz);
        const lampFinialGeo = makeLatheProfile([[0, 0], [0.010 * S, 0.006 * S], [0.014 * S, 0.018 * S], [0, 0.032 * S]], 10);
        const lampFinial = makeMesh('bedside_lamp_finial', lampFinialGeo, matBrass);
        lampFinial.position.set(lx, baseY + 0.342 * S, lz);
        const rBulb = 0.026 * S;
        const lampBulb = makeMesh('bedside_lamp_bulb', new THREE.SphereGeometry(rBulb, 10, 8), matGlow, false);
        lampBulb.position.set(lx, baseY + 0.232 * S, lz);
        makeStrutBetween('bedside_lamp_pull_chain', [lx + 0.024 * S, baseY + 0.195 * S, lz + 0.018 * S], [lx + 0.026 * S, baseY + 0.132 * S, lz + 0.022 * S], 0.003 * S, matBrass, { parent: animGroup });
        animGroup.add(lampBase, lampNeck, lampShade, lampFinial, lampBulb);
        lampBaseGeo.dispose(); lampNeckGeo.dispose(); shadeGeo.dispose(); lampFinialGeo.dispose();

        const cx = L.topW * 0.24;
        const cz = L.topD * 0.12;
        const clockW = 0.092 * S, clockH = 0.092 * S, clockD = 0.044 * S;
        const clockBody = markNamedPart(makeMesh('bedside_alarm_clock', makeRoundedBox(clockW, clockH, clockD, 0.036 * S, 2, 2.2), matClock));
        clockBody.position.set(cx, baseY + clockH * 0.5 + 0.010 * S, cz);
        clockBody.rotation.y = -0.24;
        animGroup.add(clockBody);
        mountSurfaceDecal('clock_dial_decal', clockBody, matClockFace, [clockW * 0.78, clockH * 0.78], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
        const rBell = 0.020 * S;
        const bellGeo = new THREE.SphereGeometry(rBell, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.62);
        for (const bs of [-1, 1]) {
            const bell = makeMesh(`clock_bell_${bs > 0 ? 'l' : 'r'}`, bellGeo, matBrass);
            bell.position.set(bs * 0.034 * S, clockH * 0.48, 0);
            bell.rotation.z = -bs * 0.45;
            const foot = makeMesh(`clock_foot_${bs > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4), matBrass);
            foot.position.set(bs * 0.028 * S, -clockH * 0.5 - 0.004 * S, 0);
            clockBody.add(bell, foot);
        }
        bellGeo.dispose();
    } else {
        const coaster = makeMesh('nightstand_coaster', makeRoundedBox(0.10 * S, 0.008 * S, 0.10 * S, 0.012 * S, 1, 2.4), matBrass);
        coaster.position.set(L.topW * 0.22, L.cabH + 0.004 * S, L.topD * 0.12);
        const topBook = makeMesh('nightstand_top_book', makeRoundedBox(0.17 * S, 0.024 * S, 0.22 * S, 0.005 * S, 1, 2.4), matBookB);
        topBook.position.set(-L.topW * 0.16, L.cabH + 0.012 * S, -0.02 * S);
        topBook.rotation.y = 0.18;
        animGroup.add(coaster, topBook);
    }

    addSocket('tabletop_center', animGroup, [0, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', topDrawerOff, [0, -0.018 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', lowerSocketParent, lowerSocketPos, [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_nightstand_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}