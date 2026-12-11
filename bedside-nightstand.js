// Asset: bedside_nightstand | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism (prismatic_slide drawers)
// Style: vinyl_chibi Cozy Artisan Wood with turned legs, recessed back, optional lamp & twin-bell clock

export const meta = {
    id: 'bedside_nightstand',
    name: 'Bedside Nightstand',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_nightstand', 'openable_drawer', 'surface_placement', 'bedside_lighting'],
    sceneTags: ['nightstand', 'bedside', 'furniture', 'bedroom', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'midnight_sage'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.54, min: 0.46, max: 0.66, step: 0.05 },
        drawerCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasBedsideLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Double Drawer', values: { colorway: 'warm_walnut', widthSpan: 0.54, drawerCount: 2, hasBedsideLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Cubby', values: { colorway: 'nordic_oak', widthSpan: 0.46, drawerCount: 1, hasBedsideLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Sage Open', values: { colorway: 'midnight_sage', widthSpan: 0.66, drawerCount: 2, hasBedsideLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Nightlight Cubby', values: { colorway: 'warm_walnut', widthSpan: 0.54, drawerCount: 1, hasBedsideLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Oak Twin Drawer', values: { colorway: 'nordic_oak', widthSpan: 0.60, drawerCount: 2, hasBedsideLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_platform_bed', 'bedroom_wardrobe_cabinet', 'upholstered_reading_armchair', 'ceramic_table_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'midnight_sage'], 'warm_walnut');
    const widthSpan = clamp(options.widthSpan, 0.46, 0.66, 0.54);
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

    const PALETTES = {
        warm_walnut: { wood: '#8B5A34', woodDark: '#633D20', trim: '#D4A24C', metalDark: '#3A3E46', ceramic: '#E8DFD1', shade: '#FFF4E0', leather: '#5A3A22', bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#3B8C5A', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D4B489', woodDark: '#B08D60', trim: '#C8A458', metalDark: '#474F5C', ceramic: '#DDE7EC', shade: '#FFF8EC', leather: '#7E5738', bookA: '#3B8C5A', bookB: '#D97B38', bookC: '#2F6FD6', glow: '#FFB84D' },
        midnight_sage: { wood: '#4C6259', woodDark: '#374841', trim: '#D8B05C', metalDark: '#262C33', ceramic: '#F2E8D8', shade: '#FFF3DA', leather: '#4B3424', bookA: '#D48A3B', bookB: '#C93B4B', bookC: '#5E7C94', glow: '#FFA63D' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const bodyW = widthSpan * S;
    const bodyD = 0.44 * S;
    const totalH = 0.60 * S;
    const topThick = 0.036 * S;
    const legH = 0.16 * S;
    const wallT = 0.026 * S;
    const carcaseBotY = legH;
    const carcaseTopY = totalH - topThick;
    const carcaseH = carcaseTopY - carcaseBotY;
    const midY = carcaseBotY + carcaseH * 0.5;
    const divT = 0.020 * S;
    const upperBayBot = midY + divT * 0.5;
    const upperBayH = carcaseTopY - upperBayBot;
    const lowerBayBot = carcaseBotY + wallT;
    const lowerBayH = (midY - divT * 0.5) - lowerBayBot;
    const bayW = bodyW - wallT * 2;
    const bayD = bodyD - 0.030 * S;

    const L = strictLayout({
        S, bodyW, bodyD, totalH, topThick, legH, wallT,
        carcaseBotY, carcaseTopY, carcaseH, midY, divT,
        upperBayBot, upperBayH, lowerBayBot, lowerBayH, bayW, bayD,
        plinthH: 0.030 * S,
        topOverhangX: 0.022 * S,
        topOverhangZ: 0.020 * S,
        drawerW: bayW - 0.016 * S,
        drawerD: bayD - 0.022 * S,
        drawerStroke: 0.24 * S,
        rLegBot: 0.014 * S,
        rLegTop: 0.023 * S,
        rKnob: 0.016 * S,
        rClock: 0.044 * S,
        rBell: 0.015 * S
    });

    const matWood = makeMat('mat_ns_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_ns_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matTrim = makeMat('mat_ns_brass', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matMetalDark = makeMat('mat_ns_iron', 'metal_hardware', { color: pal.metalDark, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82 });
    const matCeramic = makeMat('mat_ns_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.42, metalness: 0.04 });
    const matShade = makeMat('mat_ns_shade', 'cloth_accent', {
        color: pal.shade, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold',
        emissive: pal.glow, emissiveIntensity: nightMode ? 0.35 : 0.0,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.0, nightEmissive: pal.glow, nightEmissiveIntensity: 0.35
    });
    const matLeather = makeMat('mat_ns_leather', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matBookA = makeMat('mat_ns_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_ns_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookC = makeMat('mat_ns_book_c', 'cloth_accent', { color: pal.bookC, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matPages = makeMat('mat_ns_pages', 'secondary_trim', { color: '#F5ECD8', roughness: 0.88, metalness: 0.0 });
    const matGlow = makeMat('mat_ns_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18, nightEmissive: pal.glow, nightEmissiveIntensity: 1.65
    });

    const decalClock = makeCanvasDecal('decal_ns_clock', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#FFF9EC';
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3A3E46'; ctx.lineWidth = w * 0.035;
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.94, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const inner = i % 3 === 0 ? rad * 0.68 : rad * 0.77;
            ctx.strokeStyle = i % 3 === 0 ? '#22262E' : '#6A707A';
            ctx.lineWidth = i % 3 === 0 ? w * 0.032 : w * 0.018;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.87, cy + Math.sin(a) * rad * 0.87);
            ctx.stroke();
        }
        ctx.strokeStyle = '#22262E'; ctx.lineCap = 'round';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - rad * 0.42, cy - rad * 0.28); ctx.stroke();
        ctx.lineWidth = w * 0.026;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + rad * 0.54, cy - rad * 0.36); ctx.stroke();
        ctx.strokeStyle = '#C93B4B'; ctx.lineWidth = w * 0.014;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + rad * 0.14, cy + rad * 0.56); ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.045, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#5A606A'; ctx.font = `bold ${Math.round(w * 0.08)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('12', cx, cy - rad * 0.44, w * 0.28);
    }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        if (matByName.mat_ns_wood) matByName.mat_ns_wood.color.set(p.wood);
        if (matByName.mat_ns_wood_dark) matByName.mat_ns_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ns_brass) matByName.mat_ns_brass.color.set(p.trim);
        if (matByName.mat_ns_iron) matByName.mat_ns_iron.color.set(p.metalDark);
        if (matByName.mat_ns_ceramic) matByName.mat_ns_ceramic.color.set(p.ceramic);
        if (matByName.mat_ns_leather) matByName.mat_ns_leather.color.set(p.leather);
        if (matByName.mat_ns_book_a) matByName.mat_ns_book_a.color.set(p.bookA);
        if (matByName.mat_ns_book_b) matByName.mat_ns_book_b.color.set(p.bookB);
        if (matByName.mat_ns_book_c) matByName.mat_ns_book_c.color.set(p.bookC);
        if (matByName.mat_ns_shade) {
            matByName.mat_ns_shade.color.set(p.shade);
            setDayEmissive(matByName.mat_ns_shade, p.glow, 0.0);
            setNightEmissive(matByName.mat_ns_shade, p.glow, 0.35);
        }
        if (matByName.mat_ns_glow) {
            matByName.mat_ns_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_ns_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_ns_glow, p.glow, 1.65);
        }
    });

    // --- 1. PRIMARY CARCASE & TABLETOP ---
    const topW = L.bodyW + L.topOverhangX * 2;
    const topD = L.bodyD + L.topOverhangZ * 2;
    const topMesh = markNamedPart(makeMesh('nightstand_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(topW, L.topThick, topD, 0.012 * S, 2, smoothVal)), matWood));
    topMesh.position.set(0, L.totalH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const galleryRail = makeMesh('nightstand_top_gallery', makeRoundedBox(topW - 0.032 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, smoothVal), matWoodDark);
    galleryRail.position.set(0, L.totalH + 0.007 * S, -topD * 0.5 + 0.018 * S);
    animGroup.add(galleryRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(`nightstand_side_${tag}`, makeRoundedBox(L.wallT, L.carcaseH + 0.008 * S, L.bodyD, 0.006 * S, 2, smoothVal), matWood));
        sideWall.position.set(sgn * (L.bodyW * 0.5 - L.wallT * 0.5), L.carcaseBotY + L.carcaseH * 0.5, 0);
        animGroup.add(sideWall);
    }

    const botDeck = markNamedPart(makeMesh('nightstand_bottom_deck', makeRoundedBox(L.bayW + 0.008 * S, L.wallT, L.bodyD - 0.014 * S, 0.005 * S, 1, smoothVal), matWood));
    botDeck.position.set(0, L.carcaseBotY + L.wallT * 0.5, 0);
    const midDivider = makeMesh('nightstand_mid_divider', makeRoundedBox(L.bayW + 0.008 * S, L.divT, L.bodyD - 0.026 * S, 0.004 * S, 1, smoothVal), matWoodDark);
    midDivider.position.set(0, L.midY, -0.003 * S);
    animGroup.add(botDeck, midDivider);

    // Recessed back panel + rear cord grommet & louvered vents for back_34 detail
    const backPanel = markNamedPart(makeMesh('nightstand_back_panel', makeRecessedPanel(L.bayW + 0.008 * S, L.carcaseH - 0.010 * S, 0.024 * S, 0.034 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }), matWoodDark));
    backPanel.position.set(0, L.carcaseBotY + L.carcaseH * 0.5, -L.bodyD * 0.5 + 0.014 * S);
    const cordGrommetGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.010 * S], [0.012 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const cordGrommet = makeMesh('nightstand_rear_grommet', cordGrommetGeo, matMetalDark);
    cordGrommet.rotation.x = -Math.PI * 0.5;
    cordGrommet.position.set(0, L.midY + 0.075 * S, -L.bodyD * 0.5 + 0.008 * S);
    cordGrommetGeo.dispose();

    const rearBracket = makeMesh('nightstand_rear_anchor', makeRoundedBox(0.068 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5), matTrim);
    rearBracket.position.set(0, L.carcaseTopY - 0.032 * S, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(backPanel, cordGrommet, rearBracket);

    for (const sgn of [-1, 1]) {
        const louver = makeMesh(`nightstand_rear_vent_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.095 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5), matMetalDark);
        louver.position.set(sgn * (L.bayW * 0.24), L.lowerBayBot + L.lowerBayH * 0.52, -L.bodyD * 0.5 + 0.004 * S);
        animGroup.add(louver);
    }

    // --- 2. CONTINUOUS PLINTH APRON, TURNED LEGS & STRETCHERS ---
    const apronY = L.carcaseBotY - L.plinthH * 0.5 + 0.006 * S;
    const apronW = L.bodyW - 0.056 * S;
    const apronD = L.bodyD - 0.056 * S;
    for (const sz of [-1, 1]) {
        const railFB = makeMesh(`nightstand_apron_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(apronW, L.plinthH, 0.024 * S, 0.005 * S, 1, 2.4), matWoodDark);
        railFB.position.set(0, apronY, sz * (apronD * 0.5 - 0.012 * S));
        animGroup.add(railFB);
    }
    for (const sx of [-1, 1]) {
        const railLR = makeMesh(`nightstand_apron_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, L.plinthH, apronD - 0.036 * S, 0.005 * S, 1, 2.4), matWoodDark);
        railLR.position.set(sx * (apronW * 0.5 - 0.012 * S), apronY, 0);
        animGroup.add(railLR);
    }

    const underLed = makeMesh('nightstand_under_nightlight', makeRoundedBox(apronW * 0.72, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
    underLed.position.set(0, L.carcaseBotY - L.plinthH + 0.004 * S, apronD * 0.5 - 0.026 * S);
    animGroup.add(underLed);

    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.08, 0.038 * S],
        [L.rLegTop * 0.88, L.legH * 0.65], [L.rLegTop, L.legH + 0.014 * S], [0, L.legH + 0.014 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot + 0.002 * S, 0], [L.rLegBot * 1.12 + 0.002 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    const legOffX = L.bodyW * 0.5 - 0.046 * S;
    const legOffZ = L.bodyD * 0.5 - 0.046 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`nightstand_leg_${tag}`, legGeo, matWood));
            leg.position.set(sx * legOffX, 0, sz * legOffZ);
            const fer = makeMesh(`nightstand_ferrule_${tag}`, ferruleGeo, matTrim);
            fer.position.set(sx * legOffX, 0, sz * legOffZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `nightstand_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legOffX, 0.062 * S, -legOffZ],
            [sx * legOffX, 0.062 * S, legOffZ],
            0.009 * S, matWoodDark, { parent: animGroup, embed: 0.012 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // --- 3. PRISMATIC SLIDE DRAWER BUILDER ---
    const knobGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0], [0.007 * S, 0.012 * S],
        [L.rKnob, 0.018 * S], [L.rKnob, 0.025 * S], [L.rKnob * 0.72, 0.029 * S], [0, 0.030 * S]
    ], 12);
    const buildDrawerUnit = (prefix, bayBotY, bayH, slideRatio) => {
        const dH = bayH - 0.016 * S;
        const centerY = bayBotY + bayH * 0.5;
        const pivot = markNamedPart(mountPivotAtLocal(`${prefix}_pivot`, animGroup, [0, centerY, L.bodyD * 0.5 - 0.014 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: slideRatio
        }));
        const off = makeOffsetGroup(pivot, `${prefix}_offset`, { pos: [0, 0, slideRatio * L.drawerStroke] });
        const box = markNamedPart(makeMesh(`${prefix}_box`, makeRecessedPanel(L.drawerW, dH, L.drawerD, 0.016 * S, dH * 0.76, 0.005 * S, { upAxis: '+y' }), matWoodDark));
        box.position.set(0, 0, -L.drawerD * 0.5);
        const front = makeMesh(`${prefix}_front`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.008 * S, bayH - 0.008 * S, 0.022 * S, 0.007 * S, 2, smoothVal)), matWood);
        front.position.set(0, 0, 0.006 * S);
        const bezel = makeMesh(`${prefix}_bezel`, makeRoundedBox(L.bayW - 0.048 * S, bayH - 0.042 * S, 0.008 * S, 0.004 * S, 1, 2.5), matWoodDark);
        bezel.position.set(0, 0, 0.016 * S);
        const knob = makeMesh(`${prefix}_knob`, knobGeo, matTrim);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(0, 0, 0.017 * S);
        off.add(box, front, bezel, knob);
        return { pivot, off, dH };
    };

    const topDrawer = buildDrawerUnit('drawer_top', L.upperBayBot, L.upperBayH, openAmount);
    let botDrawer = null;

    if (drawerCount === 2) {
        botDrawer = buildDrawerUnit('drawer_bot', L.lowerBayBot, L.lowerBayH, openAmount * 0.55);
    } else {
        const cubbyLiner = makeMesh('nightstand_cubby_liner', makeRoundedBox(L.bayW - 0.012 * S, 0.008 * S, L.bayD - 0.024 * S, 0.003 * S, 1, 2.5), matLeather);
        cubbyLiner.position.set(0, L.lowerBayBot + 0.004 * S, -0.004 * S);
        animGroup.add(cubbyLiner);

        const bookSpecs = [
            { name: 'cubby_book_1', w: 0.135 * S, h: 0.026 * S, d: 0.195 * S, mat: matBookA, x: -L.bayW * 0.18, y: 0, yaw: (rand() - 0.5) * 0.14 },
            { name: 'cubby_book_2', w: 0.125 * S, h: 0.024 * S, d: 0.182 * S, mat: matBookB, x: -L.bayW * 0.17, y: 0.026 * S, yaw: (rand() - 0.5) * 0.18 },
            { name: 'cubby_book_3', w: 0.115 * S, h: 0.022 * S, d: 0.168 * S, mat: matBookC, x: -L.bayW * 0.16, y: 0.050 * S, yaw: (rand() - 0.5) * 0.22 }
        ];
        for (const b of bookSpecs) {
            const book = makeMesh(b.name, makeRoundedBox(b.w, b.h, b.d, 0.004 * S, 1, 2.4), b.mat);
            book.position.set(b.x, L.lowerBayBot + 0.008 * S + b.y + b.h * 0.5, 0.015 * S);
            book.rotation.y = b.yaw;
            const pages = makeMesh(`${b.name}_pages`, makeRoundedBox(b.w - 0.008 * S, b.h - 0.007 * S, b.d - 0.008 * S, 0.002 * S, 1, 2.5), matPages);
            pages.position.set(b.x + 0.003 * S, L.lowerBayBot + 0.008 * S + b.y + b.h * 0.5, 0.018 * S);
            pages.rotation.y = b.yaw;
            animGroup.add(book, pages);
        }
        const bookend = makeMesh('cubby_brass_bookend', makeRoundedBox(0.018 * S, 0.095 * S, 0.078 * S, 0.005 * S, 2, 2.5), matTrim);
        bookend.position.set(L.bayW * 0.26, L.lowerBayBot + 0.008 * S + 0.0475 * S, 0.010 * S);
        animGroup.add(bookend);
    }
    knobGeo.dispose();

    // --- 4. TABLETOP VALET TRAY, BEDSIDE LAMP & VINTAGE ALARM CLOCK ---
    const valetTray = makeMesh('nightstand_valet_tray', makeRecessedPanel(0.145 * S, 0.020 * S, 0.105 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }), matLeather);
    valetTray.position.set(L.bodyW * 0.20, L.totalH + 0.008 * S, L.bodyD * 0.22);
    valetTray.rotation.y = -0.08;
    const coasterGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.007 * S], [0.036 * S, 0.008 * S], [0, 0.008 * S]], 14);
    const coaster = makeMesh('nightstand_brass_coaster', coasterGeo, matTrim);
    coaster.position.set(-L.bodyW * 0.12, L.totalH - 0.001 * S, L.bodyD * 0.26);
    coasterGeo.dispose();
    animGroup.add(valetTray, coaster);

    if (hasBedsideLamp) {
        const lampGroup = makeGroup('nightstand_lamp_group');
        lampGroup.position.set(-L.bodyW * 0.22, L.totalH - 0.002 * S, -L.bodyD * 0.10);
        animGroup.add(lampGroup);

        const baseGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.062 * S, 0.028 * S], [0.068 * S, 0.072 * S],
            [0.052 * S, 0.118 * S], [0.024 * S, 0.142 * S], [0, 0.142 * S]
        ], 16);
        const lampBase = markNamedPart(makeMesh('lamp_ceramic_base', baseGeo, matCeramic));
        baseGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.026 * S, 0.014 * S], [0.012 * S, 0.018 * S], [0.012 * S, 0.056 * S], [0, 0.056 * S]
        ], 12);
        const lampCollar = makeMesh('lamp_brass_neck', collarGeo, matTrim);
        lampCollar.position.set(0, 0.136 * S, 0);
        collarGeo.dispose();

        const shadeGeo = makeLatheProfile([
            [0.094 * S, 0], [0.100 * S, 0], [0.070 * S, 0.142 * S], [0.064 * S, 0.142 * S], [0.094 * S, 0]
        ], 18);
        const lampShade = markNamedPart(makeMesh('lamp_linen_shade', shadeGeo, matShade));
        lampShade.position.set(0, 0.174 * S, 0);
        shadeGeo.dispose();

        const bulb = makeMesh('lamp_warm_bulb', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
        bulb.position.set(0, 0.214 * S, 0);

        const finialGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.013 * S, 0.016 * S], [0, 0.028 * S]], 10);
        const finial = makeMesh('lamp_brass_finial', finialGeo, matTrim);
        finial.position.set(0, 0.312 * S, 0);
        finialGeo.dispose();

        makeStrutBetween('lamp_pull_chain', [0.018 * S, 0.184 * S, 0.016 * S], [0.024 * S, 0.132 * S, 0.022 * S], 0.0025 * S, matTrim, { parent: lampGroup, embed: 0.004 * S });
        const pullBead = makeMesh('lamp_pull_bead', new THREE.SphereGeometry(0.007 * S, 8, 6), matTrim);
        pullBead.position.set(0.024 * S, 0.130 * S, 0.022 * S);
        lampGroup.add(lampBase, lampCollar, lampShade, bulb, finial, pullBead);

        // Twin-Bell Vintage Alarm Clock
        const clockGroup = makeGroup('nightstand_alarm_clock');
        clockGroup.position.set(L.bodyW * 0.22, L.totalH, -L.bodyD * 0.08);
        clockGroup.rotation.y = -0.24;
        animGroup.add(clockGroup);

        const clockGeo = makeLatheProfile([
            [0, -0.022 * S], [L.rClock * 0.94, -0.022 * S], [L.rClock, -0.015 * S],
            [L.rClock, 0.015 * S], [L.rClock * 0.94, 0.022 * S], [0, 0.022 * S]
        ], 16);
        const clockBody = markNamedPart(makeMesh('clock_case_body', clockGeo, matCeramic));
        clockBody.rotation.x = Math.PI * 0.5;
        clockBody.position.set(0, L.rClock + 0.012 * S, 0);
        clockGeo.dispose();
        clockGroup.add(clockBody);

        mountSurfaceDecal('clock_face_decal', clockBody, decalClock, [L.rClock * 1.66, L.rClock * 1.66], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: clockGroup
        });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bell = makeMesh(`clock_bell_${tag}`, new THREE.SphereGeometry(L.rBell, 10, 8), matTrim);
            bell.position.set(sgn * L.rClock * 0.68, L.rClock * 1.88 + 0.012 * S, 0);
            clockGroup.add(bell);
            makeStrutBetween(`clock_bell_stem_${tag}`, [sgn * L.rClock * 0.44, L.rClock * 1.56 + 0.012 * S, 0], [sgn * L.rClock * 0.68, L.rClock * 1.88 + 0.012 * S, 0], 0.0035 * S, matTrim, { parent: clockGroup, embed: 0.004 * S });
            makeStrutBetween(`clock_foot_${tag}`, [sgn * L.rClock * 0.45, 0.026 * S, 0], [sgn * L.rClock * 0.56, 0.002 * S, 0], 0.005 * S, matTrim, { parent: clockGroup, embed: 0.004 * S });
        }
        makeStrutBetween('clock_top_handle', [-L.rClock * 0.58, L.rClock * 2.02 + 0.012 * S, 0], [L.rClock * 0.58, L.rClock * 2.02 + 0.012 * S, 0], 0.0035 * S, matTrim, { parent: clockGroup, embed: 0.004 * S });
    }

    // --- 5. SOCKETS & ANALYTICAL COLLIDERS ---
    addSocket('tabletop_center', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', topDrawer.off, [0, -topDrawer.dH * 0.22, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (botDrawer) {
        addSocket('slot_1', botDrawer.off, [0, -botDrawer.dH * 0.22, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    } else {
        addSocket('slot_1', animGroup, [0.04 * S, L.lowerBayBot + 0.008 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider(animGroup, { name: 'col_nightstand_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}