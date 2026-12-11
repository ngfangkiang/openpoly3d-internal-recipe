// Asset: round_dining_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'round_dining_table',
    name: 'Artisan Round Dining Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'surface_placement', 'gathering_focal'],
    sceneTags: ['table', 'round_table', 'dining', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'espresso_brass', 'sage_bistro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableDiameter: { type: 'number', group: 'proportion', default: 1.16, min: 0.85, max: 1.45, step: 0.05 },
        baseStyle: { type: 'select', group: 'structure', default: 'splayed_legs', options: ['splayed_legs', 'pedestal'] },
        hasCenterpiece: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Table', values: { colorway: 'warm_walnut', accentColor: '', tableDiameter: 1.16, baseStyle: 'splayed_legs', hasCenterpiece: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cafe Pedestal', values: { colorway: 'nordic_oak', accentColor: '', tableDiameter: 0.88, baseStyle: 'pedestal', hasCenterpiece: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Banquet Table', values: { colorway: 'espresso_brass', accentColor: '', tableDiameter: 1.42, baseStyle: 'splayed_legs', hasCenterpiece: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Bistro', values: { colorway: 'espresso_brass', accentColor: '#FF9E2C', tableDiameter: 1.16, baseStyle: 'pedestal', hasCenterpiece: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Sage Bistro', values: { colorway: 'sage_bistro', accentColor: '#00E5FF', tableDiameter: 1.05, baseStyle: 'splayed_legs', hasCenterpiece: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_dining_chair', 'wooden_sideboard_cabinet', 'pendant_brass_lamp', 'ceramic_tea_service'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'espresso_brass', 'sage_bistro'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableDiameter = clamp(options.tableDiameter, 0.85, 1.45, 1.16);
    const baseStyle = pick(options.baseStyle, ['splayed_legs', 'pedestal'], 'splayed_legs');
    const hasCenterpiece = options.hasCenterpiece !== undefined ? Boolean(options.hasCenterpiece) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, tableDiameter, baseStyle, hasCenterpiece, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: { wood: '#8D5B34', woodDark: '#5E3B20', brass: '#D4A24C', cloth: '#EFE3CE', ceramic: '#3B6E6C', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D6B68A', woodDark: '#A68356', brass: '#C2CDD8', cloth: '#F4F1EA', ceramic: '#2F6FD6', glow: '#FFF0A8' },
        espresso_brass: { wood: '#4C3324', woodDark: '#301E15', brass: '#DDA84F', cloth: '#C93B4B', ceramic: '#E8D9C0', glow: '#FF9E2C' },
        sage_bistro: { wood: '#6A836D', woodDark: '#475C4A', brass: '#D4A24C', cloth: '#FFF6E5', ceramic: '#D66D4A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rTopVal = tableDiameter * 0.5 * S;
    const tableHVal = 0.76 * S;
    const topThickVal = 0.056 * S;
    const apronHVal = 0.095 * S;
    const apronBotYVal = tableHVal - topThickVal - apronHVal + 0.010 * S;

    const L = strictLayout({
        S,
        rTop: rTopVal,
        tableH: tableHVal,
        topThick: topThickVal,
        apronH: apronHVal,
        rApron: rTopVal - 0.075 * S,
        apronBotY: apronBotYVal,
        apronY: apronBotYVal + apronHVal * 0.5,
        legTopY: apronBotYVal + 0.036 * S,
        rLegTop: rTopVal - 0.115 * S,
        rLegBot: rTopVal - 0.060 * S,
        stretcherY: 0.21 * S,
        rShelf: Math.max(0.22 * S, rTopVal * 0.46),
        rFootOuter: Math.max(0.28 * S, rTopVal * 0.62)
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_table_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_table_rubber', 'secondary_trim', {
        color: '#2B2F36', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCloth = makeMat('mat_table_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_table_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06, clearcoat: 0.42, clearcoatRoughness: 0.14
    });
    const matGlass = makeMat('mat_table_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_table_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3E2B14';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(w * 0.06, h * 0.12, w * 0.88, h * 0.76);
        ctx.fillStyle = '#3E2B14';
        ctx.font = `700 ${Math.round(h * 0.42)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.53, w * 0.74);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_cloth) matByName.mat_table_cloth.color.set(p.cloth);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.28);
            setNightEmissive(matByName.mat_table_glow, g, 1.55);
        }
    });

    const segRound = lodSeg(32, 16);
    const segMed = lodSeg(16, 10);
    const segSmall = lodSeg(10, 8);
    const sm = roleProfile.smoothness || 2.4;

    // 1. Sculpted bullnose round tabletop + stepped under-bevel brass accent collar
    const yTopBot = L.tableH - L.topThick;
    const topProfile = [
        [0, yTopBot],
        [L.rTop - 0.026 * S, yTopBot],
        [L.rTop - 0.008 * S, yTopBot + 0.012 * S],
        [L.rTop, yTopBot + L.topThick * 0.46],
        [L.rTop, yTopBot + L.topThick * 0.72],
        [L.rTop - 0.008 * S, L.tableH - 0.004 * S],
        [L.rTop - 0.020 * S, L.tableH],
        [0, L.tableH]
    ];
    const topMesh = markNamedPart(makeMesh('table_top', makeLatheProfile(topProfile, segRound, null, 38), matWood));
    animGroup.add(topMesh);

    const rimBandProfile = [
        [0, yTopBot - 0.008 * S],
        [L.rTop - 0.022 * S, yTopBot - 0.008 * S],
        [L.rTop - 0.016 * S, yTopBot + 0.004 * S],
        [L.rTop - 0.030 * S, yTopBot + 0.004 * S],
        [0, yTopBot + 0.004 * S]
    ];
    const rimBandMesh = markNamedPart(makeMesh('table_top_rim_band', makeLatheProfile(rimBandProfile, segRound, null, 35), matBrass));
    animGroup.add(rimBandMesh);

    // 2. Circular molded apron skirt + 4 radial brass medallions + front maker plaque
    const apronProfile = [
        [0, L.apronBotY],
        [L.rApron - 0.008 * S, L.apronBotY],
        [L.rApron, L.apronBotY + 0.014 * S],
        [L.rApron, L.apronBotY + L.apronH - 0.012 * S],
        [L.rApron + 0.006 * S, L.apronBotY + L.apronH],
        [0, L.apronBotY + L.apronH]
    ];
    const apronMesh = markNamedPart(makeMesh('table_apron', makeLatheProfile(apronProfile, segRound, null, 35), matWoodDark));
    animGroup.add(apronMesh);

    const bossGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.007 * S], [0.016 * S, 0.013 * S], [0, 0.015 * S]
    ], segSmall);
    const bossAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [i, ang] of bossAngles.entries()) {
        const boss = makeMesh(`table_apron_boss_${i}`, bossGeo, matBrass);
        boss.position.set(Math.sin(ang) * (L.rApron - 0.002 * S), L.apronY, Math.cos(ang) * (L.rApron - 0.002 * S));
        boss.rotation.order = 'YXZ';
        boss.rotation.set(Math.PI * 0.5, ang, 0);
        animGroup.add(boss);
    }
    bossGeo.dispose();

    const plaqueMesh = markNamedPart(makeMesh(
        'table_maker_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.042 * S, 0.014 * S, 0.004 * S, 2, sm)),
        matBrass
    ));
    plaqueMesh.position.set(0, L.apronY, L.rApron + 0.003 * S);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('table_maker_decal', plaqueMesh, matPlaqueDecal, [0.094 * S, 0.032 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 3. Under-table structural cross-braces + central hub (visible from low angles & back-3/4)
    const underHubY = L.apronBotY + 0.022 * S;
    const underHub = makeMesh('table_under_hub', makeLatheProfile([
        [0, underHubY - 0.018 * S], [0.085 * S, underHubY - 0.018 * S],
        [0.092 * S, underHubY + 0.022 * S], [0, underHubY + 0.022 * S]
    ], segMed), matWoodDark);
    animGroup.add(underHub);

    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        makeStrutBetween(
            `table_under_brace_${i}`,
            [0, underHubY, 0],
            [Math.cos(ang) * (L.rApron - 0.02 * S), underHubY, Math.sin(ang) * (L.rApron - 0.02 * S)],
            0.018 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );
    }

    // 4. Base Assembly (splayed_legs vs pedestal)
    const glideGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, 0.006 * S], [0.017 * S, 0.014 * S], [0, 0.014 * S]
    ], segSmall);

    if (baseStyle === 'splayed_legs') {
        const legBotY = 0.010 * S;
        const dr = L.rLegBot - L.rLegTop;
        const dy = L.legTopY - legBotY;
        const legLen = Math.hypot(dr, dy);
        const ferH = 0.078 * S;

        const legGeo = makeLatheProfile([
            [0, ferH - 0.008 * S],
            [0.018 * S, ferH - 0.008 * S],
            [0.022 * S, legLen * 0.28],
            [0.032 * S, legLen * 0.78],
            [0.036 * S, legLen],
            [0, legLen]
        ], segMed);
        const ferGeo = makeLatheProfile([
            [0, 0],
            [0.015 * S, 0],
            [0.021 * S, ferH - 0.006 * S],
            [0.022 * S, ferH],
            [0, ferH]
        ], segMed);
        const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.088 * S, 0.012 * S, 2, sm));

        const upAxis = new THREE.Vector3(0, 1, 0);
        const stretcherFrac = (L.stretcherY - legBotY) / dy;
        const rAtStretcher = L.rLegBot + (L.rLegTop - L.rLegBot) * stretcherFrac;

        for (let i = 0; i < 4; i++) {
            const ang = (i + 0.5) * Math.PI * 0.5;
            const c = Math.cos(ang), s = Math.sin(ang);
            const pBot = new THREE.Vector3(c * L.rLegBot, legBotY, s * L.rLegBot);
            const pTop = new THREE.Vector3(c * L.rLegTop, L.legTopY, s * L.rLegTop);
            const dir = pTop.clone().sub(pBot).normalize();

            const leg = markNamedPart(makeMesh(`table_leg_${i}`, legGeo, matWood));
            leg.position.copy(pBot);
            leg.quaternion.setFromUnitVectors(upAxis, dir);

            const fer = makeMesh(`table_ferrule_${i}`, ferGeo, matBrass);
            fer.position.copy(pBot);
            fer.quaternion.copy(leg.quaternion);

            const glide = makeMesh(`table_glide_${i}`, glideGeo, matRubber);
            glide.position.set(pBot.x, 0, pBot.z);

            const corbel = makeMesh(`table_corbel_${i}`, corbelGeo, matWoodDark);
            corbel.position.set(pTop.x, L.apronBotY + 0.022 * S, pTop.z);
            corbel.rotation.y = -ang;

            animGroup.add(leg, fer, glide, corbel);

            makeStrutBetween(
                `table_stretcher_${i}`,
                [0, L.stretcherY, 0],
                [c * rAtStretcher, L.stretcherY, s * rAtStretcher],
                0.015 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
            );
        }
        legGeo.dispose();
        ferGeo.dispose();
        corbelGeo.dispose();

        const stretcherHub = markNamedPart(makeMesh('table_stretcher_hub', makeLatheProfile([
            [0, L.stretcherY - 0.022 * S], [0.048 * S, L.stretcherY - 0.018 * S],
            [0.056 * S, L.stretcherY], [0.048 * S, L.stretcherY + 0.018 * S],
            [0, L.stretcherY + 0.022 * S]
        ], segMed), matBrass));
        animGroup.add(stretcherHub);

        // Lower round display shelf with brass gallery rail
        const shelfBotY = L.stretcherY + 0.010 * S;
        const shelfTopY = shelfBotY + 0.026 * S;
        const lowerShelf = markNamedPart(makeMesh('table_lower_shelf', makeLatheProfile([
            [0, shelfBotY], [L.rShelf - 0.008 * S, shelfBotY],
            [L.rShelf, shelfBotY + 0.012 * S], [L.rShelf - 0.006 * S, shelfTopY],
            [0, shelfTopY]
        ], segRound, null, 35), matWood));
        animGroup.add(lowerShelf);

        const railY = shelfTopY + 0.026 * S;
        const rRail = L.rShelf - 0.022 * S;
        const shelfRim = makeMesh('table_shelf_rim', new THREE.TorusGeometry(rRail, 0.0065 * S, 8, segRound), matBrass);
        shelfRim.rotation.x = Math.PI * 0.5;
        shelfRim.position.y = railY;
        animGroup.add(shelfRim);

        const postGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.006 * S, 0.028 * S], [0.010 * S, 0.036 * S], [0, 0.040 * S]
        ], segSmall);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const post = makeMesh(`table_shelf_post_${i}`, postGeo, matBrass);
            post.position.set(Math.cos(ang) * rRail, shelfTopY - 0.004 * S, Math.sin(ang) * rRail);
            animGroup.add(post);
        }
        postGeo.dispose();
    } else {
        // Turned central baluster pedestal + 4 swept cabriole feet
        const colBotY = 0.095 * S;
        const colTopY = L.apronBotY + 0.038 * S;
        const colSpan = colTopY - colBotY;
        const pedestalCol = markNamedPart(makeMesh('pedestal_column', makeLatheProfile([
            [0, colBotY],
            [0.095 * S, colBotY],
            [0.102 * S, colBotY + colSpan * 0.14],
            [0.068 * S, colBotY + colSpan * 0.28],
            [0.092 * S, colBotY + colSpan * 0.50],
            [0.056 * S, colBotY + colSpan * 0.74],
            [0.072 * S, colBotY + colSpan * 0.88],
            [0.115 * S, colTopY],
            [0, colTopY]
        ], segRound, null, 38), matWood));
        animGroup.add(pedestalCol);

        const pedFlange = makeMesh('pedestal_flange_top', makeLatheProfile([
            [0, colTopY - 0.032 * S], [0.165 * S, colTopY - 0.032 * S],
            [0.175 * S, colTopY], [0, colTopY]
        ], segMed), matWoodDark);
        const pedRingTop = makeMesh('pedestal_ring_top', makeLatheProfile([
            [0, colBotY + colSpan * 0.71], [0.068 * S, colBotY + colSpan * 0.71],
            [0.072 * S, colBotY + colSpan * 0.74], [0.068 * S, colBotY + colSpan * 0.77],
            [0, colBotY + colSpan * 0.77]
        ], segMed), matBrass);
        const pedRingMid = makeMesh('pedestal_ring_mid', makeLatheProfile([
            [0, colBotY + colSpan * 0.25], [0.080 * S, colBotY + colSpan * 0.25],
            [0.084 * S, colBotY + colSpan * 0.28], [0.080 * S, colBotY + colSpan * 0.31],
            [0, colBotY + colSpan * 0.31]
        ], segMed), matBrass);
        const pedPlinth = markNamedPart(makeMesh('pedestal_plinth', makeLatheProfile([
            [0, 0.048 * S], [0.115 * S, 0.048 * S],
            [0.122 * S, 0.072 * S], [0.112 * S, 0.148 * S],
            [0, 0.155 * S]
        ], segMed), matWoodDark));
        animGroup.add(pedFlange, pedRingTop, pedRingMid, pedPlinth);

        const toeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.038 * S, 0.064 * S, 0.010 * S, 2, sm));
        const scrollGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.046 * S, 0.082 * S, 0.012 * S, 2, sm));
        for (let i = 0; i < 4; i++) {
            const ang = (i + 0.5) * Math.PI * 0.5;
            const c = Math.cos(ang), s = Math.sin(ang);
            const footPts = [
                [c * 0.065 * S, 0.122 * S, s * 0.065 * S],
                [c * (L.rFootOuter * 0.48), 0.095 * S, s * (L.rFootOuter * 0.48)],
                [c * (L.rFootOuter * 0.80), 0.048 * S, s * (L.rFootOuter * 0.80)],
                [c * L.rFootOuter, 0.026 * S, s * L.rFootOuter]
            ];
            const footGeo = makeTaperedTube(footPts, [0.032 * S, 0.028 * S, 0.024 * S, 0.020 * S], 12, 8, {
                profile: 'rect', squareness: 0.62, normalHint: [0, 1, 0]
            });
            const footMesh = markNamedPart(makeMesh(`pedestal_foot_${i}`, footGeo, matWood));

            const scroll = makeMesh(`pedestal_scroll_${i}`, scrollGeo, matWoodDark);
            scroll.position.set(c * 0.128 * S, 0.125 * S, s * 0.128 * S);
            scroll.rotation.y = Math.atan2(c, s);

            const toeCap = makeMesh(`pedestal_toecap_${i}`, toeCapGeo, matBrass);
            toeCap.position.set(c * L.rFootOuter, 0.026 * S, s * L.rFootOuter);
            toeCap.rotation.y = Math.atan2(c, s);

            const glide = makeMesh(`pedestal_glide_${i}`, glideGeo, matRubber);
            glide.position.set(c * L.rFootOuter, 0, s * L.rFootOuter);

            animGroup.add(footMesh, scroll, toeCap, glide);
        }
        toeCapGeo.dispose();
        scrollGeo.dispose();
    }
    glideGeo.dispose();

    // 5. Optional Cozy Artisan Centerpiece (linen mat, ceramic vase, candle lantern, tea cups)
    if (hasCenterpiece) {
        const rMat = L.rTop * 0.34;
        const linenMat = markNamedPart(makeMesh('table_linen_mat', makeLatheProfile([
            [0, L.tableH - 0.001 * S], [rMat, L.tableH - 0.001 * S],
            [rMat + 0.003 * S, L.tableH + 0.004 * S], [rMat - 0.005 * S, L.tableH + 0.008 * S],
            [0, L.tableH + 0.008 * S]
        ], segRound), matCloth));
        animGroup.add(linenMat);

        const vx = -0.058 * S, vz = -0.042 * S;
        const baseY = L.tableH + 0.006 * S;
        const vase = markNamedPart(makeMesh('table_vase', makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.068 * S, 0.062 * S], [0.062 * S, 0.125 * S],
            [0.032 * S, 0.165 * S], [0.042 * S, 0.195 * S], [0.034 * S, 0.198 * S],
            [0.024 * S, 0.160 * S], [0, 0.145 * S]
        ], segMed, null, 40), matCeramic));
        vase.position.set(vx, baseY, vz);
        const vaseRing = makeMesh('table_vase_ring', makeLatheProfile([
            [0, 0.156 * S], [0.037 * S, 0.156 * S], [0.039 * S, 0.164 * S],
            [0.037 * S, 0.172 * S], [0, 0.172 * S]
        ], segMed), matBrass);
        vaseRing.position.set(vx, baseY, vz);
        animGroup.add(vase, vaseRing);

        const lx = 0.072 * S, lz = 0.032 * S;
        const lanternBase = markNamedPart(makeMesh('table_lantern_base', makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.054 * S, 0.012 * S], [0.046 * S, 0.024 * S], [0, 0.024 * S]
        ], segMed), matBrass));
        lanternBase.position.set(lx, baseY, lz);
        const lanternGlass = makeMesh('table_lantern_glass', makeLatheProfile([
            [0, 0.020 * S], [0.042 * S, 0.020 * S], [0.046 * S, 0.072 * S],
            [0.040 * S, 0.122 * S], [0, 0.122 * S]
        ], segMed), matGlass, false);
        lanternGlass.position.set(lx, baseY, lz);
        const lanternCap = makeMesh('table_lantern_cap', makeLatheProfile([
            [0, 0.118 * S], [0.048 * S, 0.118 * S], [0.036 * S, 0.138 * S],
            [0.016 * S, 0.150 * S], [0, 0.154 * S]
        ], segMed), matBrass);
        lanternCap.position.set(lx, baseY, lz);
        const lanternCore = makeMesh('table_lantern_core', makeLatheProfile([
            [0, 0.022 * S], [0.016 * S, 0.022 * S], [0.018 * S, 0.056 * S],
            [0.012 * S, 0.082 * S], [0, 0.094 * S]
        ], segSmall), matGlow, false);
        lanternCore.position.set(lx, baseY, lz);
        animGroup.add(lanternBase, lanternGlass, lanternCap, lanternCore);

        const coasterGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.049 * S, 0.007 * S], [0.044 * S, 0.010 * S], [0, 0.010 * S]
        ], segMed);
        const cupGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.035 * S, 0.038 * S], [0.037 * S, 0.072 * S],
            [0.032 * S, 0.074 * S], [0.028 * S, 0.038 * S], [0, 0.018 * S]
        ], segMed);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * (L.rTop * 0.50);
            const cz = L.rTop * 0.24 + (sgn > 0 ? 0.02 : -0.02) * S;
            const coaster = makeMesh(`table_coaster_${tag}`, coasterGeo, matWoodDark);
            coaster.position.set(cx, L.tableH - 0.001 * S, cz);
            const cup = makeMesh(`table_cup_${tag}`, cupGeo, matCeramic);
            cup.position.set(cx, L.tableH + 0.008 * S, cz);
            cup.rotation.y = (rand() - 0.5) * 0.5;
            animGroup.add(coaster, cup);
        }
        coasterGeo.dispose();
        cupGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.rTop * 0.52, L.tableH, -L.rTop * 0.28], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(topMesh, { name: 'col_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}