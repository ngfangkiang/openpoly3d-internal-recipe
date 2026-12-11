// Asset: stylized_soda_can | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'stylized_soda_can',
    name: 'Stylized Soda Can',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_beverage', 'articulated_pull_tab'],
    sceneTags: ['soda', 'can', 'beverage', 'drink', 'food', 'pickup', 'refreshment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'cola_cherry', options: ['cola_cherry', 'citrus_lime', 'berry_volt', 'peach_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canHeight: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.46, step: 0.04 },
        hasCondensation: { type: 'boolean', group: 'structure', default: true },
        hasStrawGarnish: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Chilled Cola', values: { flavor: 'cola_cherry', accentColor: '', canHeight: 0.38, hasCondensation: true, hasStrawGarnish: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Stubby Can', values: { flavor: 'peach_cream', accentColor: '', canHeight: 0.30, hasCondensation: false, hasStrawGarnish: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tallboy Party Fizz', values: { flavor: 'citrus_lime', accentColor: '', canHeight: 0.46, hasCondensation: true, hasStrawGarnish: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Neon Cyber Volt', values: { flavor: 'berry_volt', accentColor: '#00E5FF', canHeight: 0.42, hasCondensation: true, hasStrawGarnish: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cafe Straw Special', values: { flavor: 'citrus_lime', accentColor: '#FF9E2C', canHeight: 0.34, hasCondensation: false, hasStrawGarnish: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chilled_boba_cup', 'retro_vending_machine', 'vinyl_burger_combo', 'cafe_ice_bucket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['cola_cherry', 'citrus_lime', 'berry_volt', 'peach_cream'], 'cola_cherry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canHeight = clamp(options.canHeight, 0.30, 0.46, 0.38);
    const hasCondensation = options.hasCondensation !== undefined ? Boolean(options.hasCondensation) : true;
    const hasStrawGarnish = options.hasStrawGarnish !== undefined ? Boolean(options.hasStrawGarnish) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, canHeight, hasCondensation, hasStrawGarnish, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        cola_cherry: { body: '#C93B4B', trim: '#FFF6E5', glow: '#FF9E2C', straw: '#FFF6E5', stripe: '#C93B4B', rind: '#E8A838', pulp: '#FFD166', label: 'FIZZ POP', sub: 'CHERRY COLA' },
        citrus_lime: { body: '#3B8C5A', trim: '#FFF6E5', glow: '#A8FF3E', straw: '#FFF6E5', stripe: '#3B8C5A', rind: '#56A846', pulp: '#D4F56E', label: 'ZEST UP', sub: 'CITRUS LIME' },
        berry_volt: { body: '#2F6FD6', trim: '#EEF5FB', glow: '#00E5FF', straw: '#EEF5FB', stripe: '#2F6FD6', rind: '#5B4FCF', pulp: '#7CE8FF', label: 'VOLT FIZZ', sub: 'BLUE BERRY' },
        peach_cream: { body: '#F08A74', trim: '#FFF6E5', glow: '#FF6B9D', straw: '#FFF6E5', stripe: '#F08A74', rind: '#F4A261', pulp: '#FFD6BA', label: 'MOMO SODA', sub: 'WHITE PEACH' }
    };
    const pal = PALETTES[flavor] || PALETTES.cola_cherry;
    const glowHex = resolveHex(accentColor, pal.glow);

    const canH = canHeight * S;
    const rCan = 0.112 * S;
    const L = strictLayout({
        S,
        canH,
        rCan,
        rNeck: rCan * 0.84,
        rBase: rCan * 0.80,
        rRimOuter: rCan * 0.885,
        rRimInner: rCan * 0.815,
        bodyBotY: 0.036 * S,
        bodyTopY: canH - 0.050 * S,
        lidY: canH - 0.015 * S,
        rimTopY: canH,
        barrelMidY: 0.036 * S + (canH - 0.086 * S) * 0.5,
        barrelSpanH: canH - 0.086 * S,
        rTabRivet: 0.011 * S,
        tabLen: rCan * 0.64,
        tabW: rCan * 0.38,
        tabOpenRatio: hasStrawGarnish ? 0.82 : 0.14,
        hasCondensation,
        hasStrawGarnish
    });

    const matBody = makeMat('mat_can_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.26, hdrMetalness: 0.48,
        clearcoat: 0.38, clearcoatRoughness: 0.20, aoMode: 'warm',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matAluminum = makeMat('mat_can_aluminum', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', aoMode: 'cool'
    });
    const matTrim = makeMat('mat_can_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.06, aoMode: 'warm'
    });
    const matCavity = makeMat('mat_can_cavity', 'secondary_trim', {
        color: '#242930', roughness: 0.88, metalness: 0.02, aoMode: 'cool'
    });
    const matGlow = makeMat('mat_can_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matDroplet = makeMat('mat_can_droplet', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.60, side: THREE.FrontSide, depthWrite: false
    });
    const matStraw = makeMat('mat_straw_main', 'cloth_accent', {
        color: pal.straw, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matStrawBand = makeMat('mat_straw_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.64, metalness: 0.04, aoMode: 'warm'
    });
    const matCitrusRind = makeMat('mat_citrus_rind', 'organic_skin', {
        color: pal.rind, roughness: 0.76, metalness: 0.02, aoMode: 'warm'
    });
    const matCitrusPulp = makeMat('mat_citrus_pulp', 'organic_skin', {
        color: pal.pulp, roughness: 0.16, metalness: 0.04, aoMode: 'warm'
    });

    const matFrontDecal = makeCanvasDecal('mat_can_label_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.roundRect(w * 0.06, h * 0.12, w * 0.88, h * 0.76, 36);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = glowHex;
        ctx.stroke();

        ctx.fillStyle = pal.body;
        ctx.beginPath();
        ctx.roundRect(w * 0.10, h * 0.17, w * 0.80, h * 0.66, 26);
        ctx.fill();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.10, h * 0.56);
        ctx.lineTo(w * 0.90, h * 0.36);
        ctx.lineTo(w * 0.90, h * 0.47);
        ctx.lineTo(w * 0.10, h * 0.67);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.5, h * 0.43, w * 0.74);

        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText(pal.sub, w * 0.5, h * 0.65, w * 0.70);

        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('355 ML  •  CHILLED', w * 0.5, h * 0.76, w * 0.66);
        ctx.restore();
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.08,
        transparent: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });

    const matBackDecal = makeCanvasDecal('mat_can_label_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(w * 0.10, h * 0.12, w * 0.80, h * 0.76, 24);
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#3A414A';
        ctx.stroke();

        ctx.fillStyle = '#242930';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('NUTRITION FACTS', w * 0.16, h * 0.24, w * 0.68);
        ctx.fillRect(w * 0.16, h * 0.27, w * 0.68, 8);

        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ENERGY          140 KCAL', w * 0.16, h * 0.36, w * 0.68);
        ctx.fillText('SPARKLE         100% MAX', w * 0.16, h * 0.44, w * 0.68);
        ctx.fillText('SERVING         1 CAN', w * 0.16, h * 0.52, w * 0.68);
        ctx.fillRect(w * 0.16, h * 0.57, w * 0.68, 4);

        const barStartX = w * 0.20;
        const barW = w * 0.60;
        for (let i = 0; i < 24; i++) {
            const bw = (i % 3 === 0 ? 1.5 : 0.75) * (barW / 36);
            ctx.fillRect(barStartX + i * (barW / 24), h * 0.62, bw, h * 0.17);
        }
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('0 8820 3550 1', w * 0.5, h * 0.84, w * 0.64);
        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.54, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.cola_cherry;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_can_body) matByName.mat_can_body.color.set(p.body);
        if (matByName.mat_can_trim) matByName.mat_can_trim.color.set(p.trim);
        if (matByName.mat_straw_main) matByName.mat_straw_main.color.set(p.straw);
        if (matByName.mat_straw_stripe) matByName.mat_straw_stripe.color.set(p.stripe);
        if (matByName.mat_citrus_rind) matByName.mat_citrus_rind.color.set(p.rind);
        if (matByName.mat_citrus_pulp) matByName.mat_citrus_pulp.color.set(p.pulp);
        if (matByName.mat_can_glow) {
            matByName.mat_can_glow.color.set(g);
            setDayEmissive(matByName.mat_can_glow, g, 0.22);
            setNightEmissive(matByName.mat_can_glow, g, 1.45);
        }
        if (matByName.mat_can_label_front) {
            setDayEmissive(matByName.mat_can_label_front, g, 0.04);
            setNightEmissive(matByName.mat_can_label_front, g, 0.42);
        }
    });

    const evalOuterR = (y) => {
        if (y <= L.bodyBotY) {
            const t = Math.max(0, y / L.bodyBotY);
            return L.rBase + (L.rCan - L.rBase) * Math.sin(t * Math.PI * 0.5);
        }
        if (y >= L.bodyTopY) {
            const t = Math.min(1, (y - L.bodyTopY) / (L.lidY - L.bodyTopY));
            return L.rCan - (L.rCan - L.rNeck) * (t * t);
        }
        const u = (y - L.bodyBotY) / L.barrelSpanH;
        return L.rCan + 0.003 * S * Math.sin(u * Math.PI);
    };

    const bodyProfile = [
        [0, 0.012 * S],
        [L.rBase * 0.72, 0.010 * S],
        [L.rBase * 0.96, 0.004 * S],
        [L.rBase, 0.014 * S],
        [L.rCan * 0.96, L.bodyBotY * 0.72],
        [L.rCan, L.bodyBotY],
        [L.rCan + 0.003 * S, L.barrelMidY],
        [L.rCan, L.bodyTopY],
        [L.rCan * 0.95, L.bodyTopY + 0.014 * S],
        [L.rNeck, L.lidY - 0.004 * S],
        [L.rRimInner, L.lidY],
        [0, L.lidY]
    ];
    const bodyGeo = makeLatheProfile(bodyProfile, 32);
    const bodyMesh = markNamedPart(makeMesh('can_body', bodyGeo, matBody));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const topRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRimInner, L.lidY - 0.002 * S],
        [L.rRimInner, L.rimTopY - 0.004 * S],
        [L.rRimInner + 0.004 * S, L.rimTopY],
        [L.rRimOuter - 0.004 * S, L.rimTopY],
        [L.rRimOuter, L.rimTopY - 0.006 * S],
        [L.rRimOuter, L.lidY - 0.008 * S],
        [L.rNeck, L.lidY - 0.012 * S],
        [L.rRimInner, L.lidY - 0.002 * S]
    ], 32));
    animGroup.add(markNamedPart(makeMesh('can_top_rim', topRimGeo, matAluminum)));
    topRimGeo.dispose();

    const botRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.008 * S],
        [L.rBase * 0.74, 0.006 * S],
        [L.rBase * 0.88, 0],
        [L.rBase * 0.98, 0],
        [L.rBase + 0.004 * S, 0.012 * S],
        [L.rBase + 0.002 * S, 0.022 * S],
        [L.rBase * 0.92, 0.016 * S],
        [0, 0.016 * S]
    ], 32));
    animGroup.add(markNamedPart(makeMesh('can_bottom_rim', botRimGeo, matAluminum)));
    botRimGeo.dispose();

    const lidDeckGeo = makeLatheProfile([
        [0, L.lidY - 0.002 * S],
        [L.rRimInner * 0.96, L.lidY - 0.002 * S],
        [L.rRimInner * 0.99, L.lidY + 0.003 * S],
        [L.rRimInner * 0.88, L.lidY + 0.003 * S],
        [L.rRimInner * 0.84, L.lidY + 0.001 * S],
        [0, L.lidY + 0.001 * S]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('can_lid_deck', lidDeckGeo, matAluminum)));
    lidDeckGeo.dispose();

    const lidStampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRimInner * 0.74, L.lidY + 0.001 * S],
        [L.rRimInner * 0.78, L.lidY + 0.005 * S],
        [L.rRimInner * 0.82, L.lidY + 0.001 * S],
        [L.rRimInner * 0.74, L.lidY + 0.001 * S]
    ], 28));
    animGroup.add(makeMesh('can_lid_stamp_ring', lidStampGeo, matAluminum));
    lidStampGeo.dispose();

    const upperBandY = L.bodyTopY - 0.012 * S;
    const upperBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCan - 0.002 * S, upperBandY - 0.006 * S],
        [L.rCan + 0.006 * S, upperBandY - 0.004 * S],
        [L.rCan + 0.006 * S, upperBandY + 0.004 * S],
        [L.rCan - 0.002 * S, upperBandY + 0.006 * S],
        [L.rCan - 0.002 * S, upperBandY - 0.006 * S]
    ], 32));
    animGroup.add(markNamedPart(makeMesh('can_upper_band', upperBandGeo, matTrim)));
    upperBandGeo.dispose();

    const lowerBandY = L.bodyBotY + 0.012 * S;
    const lowerBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCan - 0.002 * S, lowerBandY - 0.006 * S],
        [L.rCan + 0.006 * S, lowerBandY - 0.004 * S],
        [L.rCan + 0.006 * S, lowerBandY + 0.004 * S],
        [L.rCan - 0.002 * S, lowerBandY + 0.006 * S],
        [L.rCan - 0.002 * S, lowerBandY - 0.006 * S]
    ], 32));
    animGroup.add(markNamedPart(makeMesh('can_lower_band', lowerBandGeo, matTrim)));
    lowerBandGeo.dispose();

    const neonBandY = L.bodyTopY + 0.006 * S;
    const rNeon = evalOuterR(neonBandY);
    const neonRingGeo = makeLatheProfile([
        [rNeon - 0.002 * S, neonBandY - 0.003 * S],
        [rNeon + 0.005 * S, neonBandY - 0.002 * S],
        [rNeon + 0.005 * S, neonBandY + 0.002 * S],
        [rNeon - 0.002 * S, neonBandY + 0.003 * S],
        [rNeon - 0.002 * S, neonBandY - 0.003 * S]
    ], 32);
    animGroup.add(markNamedPart(makeMesh('can_neon_accent_ring', neonRingGeo, matGlow, false)));
    neonRingGeo.dispose();

    const openPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        openPts.push([Math.cos(a) * L.rCan * 0.24, Math.sin(a) * L.rCan * 0.17]);
    }
    const drinkRimGeo = makeBeveledExtrude(openPts, 0.004 * S, 0.0015 * S, { axis: 'y' });
    const drinkRim = makeMesh('can_drink_score_rim', drinkRimGeo, matAluminum);
    drinkRim.position.set(0, L.lidY + 0.002 * S, L.rRimInner * 0.44);
    animGroup.add(drinkRim);
    drinkRimGeo.dispose();

    const cavityPts = openPts.map(([x, z]) => [x * 0.80, z * 0.80]);
    const drinkCavGeo = makeBeveledExtrude(cavityPts, 0.005 * S, 0.001 * S, { axis: 'y' });
    const drinkCav = makeMesh('can_drink_cavity', drinkCavGeo, matCavity, false);
    drinkCav.position.set(0, L.lidY + 0.003 * S, L.rRimInner * 0.44);
    animGroup.add(drinkCav);
    drinkCavGeo.dispose();

    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rTabRivet, 0], [L.rTabRivet * 1.15, 0.006 * S],
        [L.rTabRivet * 0.82, 0.011 * S], [0, 0.012 * S]
    ], 12);
    const rivetMesh = makeMesh('can_tab_rivet', rivetGeo, matAluminum);
    rivetMesh.position.set(0, L.lidY, 0);
    animGroup.add(rivetMesh);
    rivetGeo.dispose();

    for (const [idx, sx] of [-1, 1].entries()) {
        const embGeo = makeRoundedBox(0.014 * S, 0.004 * S, 0.026 * S, 0.0018 * S, 1, 2.3);
        const emb = makeMesh(`can_lid_emboss_${idx + 1}`, embGeo, matAluminum);
        emb.position.set(sx * L.rRimInner * 0.56, L.lidY + 0.003 * S, -L.rRimInner * 0.12);
        animGroup.add(emb);
        embGeo.dispose();
    }

    const pullTabPivot = mountPivotAtLocal('pull_tab_pivot', animGroup, [0, L.lidY + 0.007 * S, 0], {
        role: 'pull_tab_hinge', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [0, 80] }, defaultOpenRatio: L.tabOpenRatio
    });
    const pullTabOffset = makeOffsetGroup(pullTabPivot, 'pull_tab_offset', { rot: [L.tabOpenRatio * 1.15, 0, 0] });

    const tabOuterPts = [
        [-L.tabW * 0.36, -L.tabLen * 0.30],
        [L.tabW * 0.36, -L.tabLen * 0.30],
        [L.tabW * 0.50, L.tabLen * 0.18],
        [L.tabW * 0.46, L.tabLen * 0.68],
        [L.tabW * 0.24, L.tabLen * 0.80],
        [-L.tabW * 0.24, L.tabLen * 0.80],
        [-L.tabW * 0.46, L.tabLen * 0.68],
        [-L.tabW * 0.50, L.tabLen * 0.18]
    ];
    const fingerHolePts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        fingerHolePts.push([Math.cos(a) * L.tabW * 0.26, L.tabLen * 0.48 + Math.sin(a) * L.tabLen * 0.18]);
    }
    const pullTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabOuterPts, 0.005 * S, 0.0018 * S, {
        cornerRadius: 0.006 * S, holes: [fingerHolePts]
    }));
    const pullTabMesh = markNamedPart(makeMesh('can_pull_tab', pullTabGeo, matAluminum));
    pullTabMesh.rotation.x = -Math.PI * 0.5;
    pullTabOffset.add(pullTabMesh);
    pullTabGeo.dispose();

    const ribGeo = makeRoundedBox(0.005 * S, 0.004 * S, L.tabLen * 0.46, 0.0015 * S, 1, 2.2);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const rib = makeMesh(`can_tab_rib_${side}`, ribGeo, matAluminum);
        rib.position.set(sx * L.tabW * 0.34, 0.004 * S, -L.tabLen * 0.22);
        pullTabOffset.add(rib);
    }
    ribGeo.dispose();

    const decalH = L.barrelSpanH * 0.72;
    const frontDecal = mountSurfaceDecal('can_label_front_decal', bodyMesh, matFrontDecal, [L.rCan * 1.48, decalH], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });
    if (frontDecal) markNamedPart(frontDecal);

    const backDecal = mountSurfaceDecal('can_label_back_decal', bodyMesh, matBackDecal, [L.rCan * 1.24, decalH * 0.94], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });
    if (backDecal) markNamedPart(backDecal);

    if (L.hasCondensation) {
        const dropSpecs = [
            [0.62, 0.78, 1.15], [-0.66, 0.72, 1.0], [1.18, 0.56, 1.25], [-1.24, 0.62, 0.95],
            [1.68, 0.34, 1.10], [-1.72, 0.40, 1.20], [2.22, 0.74, 0.90], [-2.18, 0.28, 1.05],
            [0.82, 0.24, 0.88], [-0.88, 0.18, 1.12], [1.45, 0.84, 0.82], [-1.52, 0.82, 0.92],
            [2.52, 0.48, 1.05], [-2.58, 0.66, 0.86]
        ];
        for (let i = 0; i < dropSpecs.length; i++) {
            const [ang, uY, dScale] = dropSpecs[i];
            const py = L.bodyBotY + 0.024 * S + uY * (L.barrelSpanH - 0.048 * S);
            const rSurf = evalOuterR(py);
            const rDrop = 0.0075 * S * dScale;
            const dropGeo = makeSmoothBlob(rDrop, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.85, scaleY: 1.32, scaleZ: 0.55, seed: 41 + i * 7 });
            const drop = makeMesh(`can_condensation_drop_${i + 1}`, dropGeo, matDroplet, false);
            drop.position.set(Math.sin(ang) * (rSurf + rDrop * 0.22), py, Math.cos(ang) * (rSurf + rDrop * 0.22));
            drop.rotation.y = ang;
            animGroup.add(drop);
            dropGeo.dispose();
        }
    }

    if (L.hasStrawGarnish) {
        const strawPts = [
            [0, L.lidY - 0.015 * S, L.rRimInner * 0.44],
            [0.010 * S, L.rimTopY + 0.048 * S, L.rRimInner * 0.44],
            [0.022 * S, L.rimTopY + 0.095 * S, L.rRimInner * 0.46],
            [0.068 * S, L.rimTopY + 0.132 * S, L.rRimInner * 0.52],
            [0.105 * S, L.rimTopY + 0.145 * S, L.rRimInner * 0.56]
        ];
        const strawGeo = makeTaperedTube(strawPts, 0.0115 * S, 16, 10, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('can_bendy_straw', strawGeo, matStraw)));
        strawGeo.dispose();

        const bendRingGeo = makeLatheProfile([
            [0.010 * S, -0.004 * S], [0.0145 * S, 0], [0.010 * S, 0.004 * S], [0.010 * S, -0.004 * S]
        ], 12);
        for (let k = 0; k < 3; k++) {
            const ring = makeMesh(`can_straw_stripe_ring_${k + 1}`, bendRingGeo, matStrawBand);
            ring.position.set((0.012 + k * 0.005) * S, L.rimTopY + (0.062 + k * 0.016) * S, L.rRimInner * (0.44 + k * 0.008));
            ring.rotation.z = -(0.18 + k * 0.14);
            animGroup.add(ring);
        }
        bendRingGeo.dispose();

        const citrusRindGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.009 * S], [0.048 * S, -0.009 * S], [0.052 * S, 0],
            [0.048 * S, 0.009 * S], [0, 0.009 * S]
        ], 18));
        const citrusRind = markNamedPart(makeMesh('can_citrus_slice_rind', citrusRindGeo, matCitrusRind));
        citrusRind.position.set(-L.rRimOuter * 0.86, L.rimTopY + 0.022 * S, L.rRimOuter * 0.24);
        citrusRind.rotation.set(0.32 + (rand() - 0.5) * 0.06, 0.45, 0.68);
        animGroup.add(citrusRind);
        citrusRindGeo.dispose();

        const citrusPulpGeo = makeLatheProfile([
            [0, -0.0105 * S], [0.040 * S, -0.0105 * S], [0.042 * S, 0],
            [0.040 * S, 0.0105 * S], [0, 0.0105 * S]
        ], 18);
        const citrusPulp = makeMesh('can_citrus_slice_pulp', citrusPulpGeo, matCitrusPulp);
        citrusPulp.position.copy(citrusRind.position);
        citrusPulp.rotation.copy(citrusRind.rotation);
        animGroup.add(citrusPulp);
        citrusPulpGeo.dispose();

        const fizzGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.16, seed: 19 });
        for (const [fi, fx, fy, fz, fs] of [
            [1, 0.016, 0.006, 0.004, 1.0],
            [2, -0.014, 0.005, -0.006, 0.82],
            [3, 0.002, 0.010, -0.012, 0.72]
        ]) {
            const fizz = makeMesh(`can_fizz_bubble_${fi}`, fizzGeo, matGlow, false);
            fizz.position.set(fx * S, L.lidY + fy * S, L.rRimInner * 0.44 + fz * S);
            fizz.scale.setScalar(fs);
            animGroup.add(fizz);
        }
        fizzGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.canH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_soda_can_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}