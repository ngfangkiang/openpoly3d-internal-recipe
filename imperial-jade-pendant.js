// Asset: imperial_jade_pendant | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Imperial Bi-Disc Jade Pendant with swivel spirit-core, gilded cloud filigree, skinned crimson silk tassel, and carved rosewood cradle stand.

export const meta = {
    id: 'imperial_jade_pendant',
    name: 'Imperial Jade Pendant',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_amulet', 'display_relic'],
    sceneTags: ['jade', 'pendant', 'amulet', 'bi_disc', 'relic', 'loot', 'pickup', 'eastern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        jadeGrade: { type: 'select', group: 'style', default: 'imperial', options: ['imperial', 'celadon', 'mutton_fat', 'obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Emerald Bi-Disc',
            values: { jadeGrade: 'imperial', accentColor: '', discThickness: 1.0, hasSilkTassel: true, hasDisplayStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Travel Celadon Charm',
            values: { jadeGrade: 'celadon', accentColor: '', discThickness: 0.8, hasSilkTassel: false, hasDisplayStand: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Hetian Heirloom',
            values: { jadeGrade: 'mutton_fat', accentColor: '', discThickness: 1.3, hasSilkTassel: true, hasDisplayStand: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Spirit-Lit Obsidian Jade',
            values: { jadeGrade: 'obsidian', accentColor: '#00E5FF', discThickness: 1.05, hasSilkTassel: true, hasDisplayStand: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Loose Tasseled Pendant',
            values: { jadeGrade: 'imperial', accentColor: '#FFB347', discThickness: 0.9, hasSilkTassel: true, hasDisplayStand: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['carved_rosewood_relic_box', 'gilded_dragon_incense_burner', 'crimson_silk_scroll_case', 'celadon_spirit_elixir_gourd'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeSkinnedTube, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const jadeGrade = pick(options.jadeGrade, ['imperial', 'celadon', 'mutton_fat', 'obsidian'], 'imperial');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discThickness = clamp(options.discThickness, 0.75, 1.35, 1.0);
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ jadeGrade, accentColor, discThickness, hasSilkTassel, hasDisplayStand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'legendary'
    });

    const PALETTES = {
        imperial: { jade: '#2CA56D', carving: '#9BF0BE', gold: '#D8A648', silk: '#B92B38', wood: '#5A3222', core: '#5EF5A8' },
        celadon: { jade: '#79B79C', carving: '#D6F5E3', gold: '#CFA558', silk: '#A63A46', wood: '#6A402A', core: '#7DF5D4' },
        mutton_fat: { jade: '#EAE5D3', carving: '#FFFFFF', gold: '#E2B44E', silk: '#C4313E', wood: '#4E2A1E', core: '#FFE28A' },
        obsidian: { jade: '#263B3A', carving: '#63D9C8', gold: '#C8A15A', silk: '#8C2332', wood: '#3D241C', core: '#00E5FF' }
    };
    const pal = PALETTES[jadeGrade] || PALETTES.imperial;
    const coreHex = resolveHex(accentColor, pal.core);

    const rDisc = 0.146 * S;
    const rHole = 0.050 * S;
    const discD = 0.036 * S * discThickness;
    const baseH = hasDisplayStand ? 0.048 * S : 0;
    const discCenterY = (hasDisplayStand ? 0.214 : 0.166) * S;

    const L = strictLayout({
        S,
        rDisc,
        rHole,
        discD,
        baseH,
        discCenterY,
        rGem: rHole * 0.56,
        rSpindle: 0.0052 * S,
        plinthW: 0.270 * S,
        plinthD: 0.132 * S,
        tasselX: -(rDisc + 0.034 * S),
        tasselTopY: discCenterY - 0.034 * S,
        hasSilkTassel,
        hasDisplayStand
    });

    const matJade = makeMat('mat_jade_body', 'stone_mineral', {
        color: pal.jade,
        roughness: 0.18,
        metalness: 0.04,
        clearcoat: 0.68,
        clearcoatRoughness: 0.12,
        hdrClearcoat: 0.85,
        hdrClearcoatRoughness: 0.08,
        aoMode: 'warm',
        aoBottom: 0.72,
        aoTop: 1.05,
        weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_gold_filigree', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matSilk = makeMat('mat_crimson_silk', 'cloth_accent', {
        color: pal.silk,
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_rosewood_stand', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matCore = makeMat('mat_spirit_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.38 : 0.30,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.38,
        nightUseAccent: true
    });

    const drawJadeRelief = (ctx, w, h, isBack) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const outerR = w * 0.45;
        const innerR = w * 0.21;

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, outerR * 0.93, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(18, 60, 42, 0.32)';
        ctx.lineWidth = w * 0.010;
        ctx.beginPath();
        ctx.arc(cx, cy, innerR * 1.12, 0, Math.PI * 2);
        ctx.stroke();

        const motifCount = isBack ? 6 : 8;
        for (let i = 0; i < motifCount; i++) {
            const a = (i / motifCount) * Math.PI * 2;
            const mx = cx + Math.cos(a) * ((outerR + innerR) * 0.51);
            const my = cy + Math.sin(a) * ((outerR + innerR) * 0.51);
            ctx.save();
            ctx.translate(mx, my);
            ctx.rotate(a + Math.PI * 0.5);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.48)';
            ctx.lineWidth = w * 0.012;
            ctx.beginPath();
            ctx.arc(-w * 0.026, 0, w * 0.026, Math.PI * 0.15, Math.PI * 1.55);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(w * 0.026, 0, w * 0.026, -Math.PI * 0.55, Math.PI * 0.85);
            ctx.stroke();
            ctx.fillStyle = 'rgba(235, 255, 240, 0.55)';
            ctx.beginPath();
            ctx.arc(0, -w * 0.032, w * 0.011, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(cx, cy, innerR * 0.96, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
    };

    const matCarvingFront = makeCanvasDecal('mat_jade_carving_front', (ctx, w, h) => drawJadeRelief(ctx, w, h, false), {
        size: 512, clipCircle: true, transparent: true, roughness: 0.22, metalness: 0.06, tint: pal.carving
    });
    const matCarvingBack = makeCanvasDecal('mat_jade_carving_back', (ctx, w, h) => drawJadeRelief(ctx, w, h, true), {
        size: 512, clipCircle: true, transparent: true, roughness: 0.24, metalness: 0.06, tint: pal.carving
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.jadeGrade] || PALETTES.imperial;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_jade_body) matByName.mat_jade_body.color.set(p.jade);
        if (matByName.mat_gold_filigree) matByName.mat_gold_filigree.color.set(p.gold);
        if (matByName.mat_crimson_silk) matByName.mat_crimson_silk.color.set(p.silk);
        if (matByName.mat_rosewood_stand) matByName.mat_rosewood_stand.color.set(p.wood);
        if (matByName.mat_jade_carving_front) matByName.mat_jade_carving_front.color.set(p.carving);
        if (matByName.mat_jade_carving_back) matByName.mat_jade_carving_back.color.set(p.carving);
        if (matByName.mat_spirit_core) {
            matByName.mat_spirit_core.color.set(cHex);
            setDayEmissive(matByName.mat_spirit_core, cHex, 0.30);
            setNightEmissive(matByName.mat_spirit_core, cHex, 1.38);
        }
    });

    const outerPts = [];
    const holePts = [];
    const segRing = 36;
    for (let i = 0; i < segRing; i++) {
        const a = (i / segRing) * Math.PI * 2;
        const ripple = 1 + 0.018 * Math.cos(a * 8);
        outerPts.push([Math.cos(a) * L.rDisc * ripple, Math.sin(a) * L.rDisc * ripple]);
    }
    for (let i = 0; i < 24; i++) {
        const a = -(i / 24) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rHole, Math.sin(a) * L.rHole]);
    }

    const discGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.discD, 0.0075 * S, {
        axis: 'z',
        holes: [holePts],
        bevelSegments: 3,
        smoothBevel: true,
        bevelHighlight: 0.16
    }));
    const discMesh = markNamedPart(makeMesh('jade_bi_disc', discGeo, matJade));
    discMesh.position.set(0, L.discCenterY, 0);
    animGroup.add(discMesh);
    discGeo.dispose();

    const decalSpan = L.rDisc * 1.66;
    mountSurfaceDecal('jade_carving_front', discMesh, matCarvingFront, [decalSpan, decalSpan], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });
    mountSurfaceDecal('jade_carving_back', discMesh, matCarvingBack, [decalSpan, decalSpan], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });

    const rimOuterPts = [];
    const rimInnerPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        rimOuterPts.push([Math.cos(a) * (L.rHole + 0.013 * S), Math.sin(a) * (L.rHole + 0.013 * S)]);
        rimInnerPts.push([Math.cos(-a) * (L.rHole - 0.001 * S), Math.sin(-a) * (L.rHole - 0.001 * S)]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, 0.007 * S, 0.002 * S, {
        axis: 'z', holes: [rimInnerPts], bevelSegments: 2, smoothBevel: true
    }));
    for (const [tag, zSign] of [['f', 1], ['b', -1]]) {
        const rim = makeMesh(`inner_gold_rim_${tag}`, rimGeo, matGold);
        rim.position.set(0, L.discCenterY, zSign * (L.discD * 0.5 + 0.003 * S));
        animGroup.add(rim);
    }
    rimGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.discCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });

    const spindleGeo = makeLatheProfile([
        [0, -(L.rHole + 0.012 * S)], [L.rSpindle, -(L.rHole + 0.012 * S)],
        [L.rSpindle * 1.45, -L.rHole * 0.72], [L.rSpindle, -L.rGem * 0.85],
        [L.rSpindle, L.rGem * 0.85], [L.rSpindle * 1.45, L.rHole * 0.72],
        [L.rSpindle, L.rHole + 0.012 * S], [0, L.rHole + 0.012 * S]
    ], 10);
    corePivot.add(markNamedPart(makeMesh('core_swivel_spindle', spindleGeo, matGold)));
    spindleGeo.dispose();

    const rawGemGeo = new THREE.OctahedronGeometry(L.rGem, 1);
    rawGemGeo.scale(0.84, 1.08, 0.56);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGemGeo));
    corePivot.add(markNamedPart(makeMesh('core_spirit_gem', gemGeo, matCore, false)));
    gemGeo.dispose();

    const eqPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        eqPts.push([Math.cos(a) * L.rGem * 0.88, 0, Math.sin(a) * L.rGem * 0.60]);
    }
    const eqGeo = makeTaperedTube(eqPts, 0.0042 * S, 18, 6, { closed: true, profile: 'round' });
    corePivot.add(makeMesh('core_equator_band', eqGeo, matGold));
    eqGeo.dispose();

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.032 * S, L.discD + 0.018 * S, 0.009 * S, 2, 2.35));
    const topSaddle = markNamedPart(makeMesh('top_gold_saddle', saddleGeo, matGold));
    topSaddle.position.set(0, L.discCenterY + L.rDisc - 0.002 * S, 0);
    animGroup.add(topSaddle);
    saddleGeo.dispose();

    const bailCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.025 * S, 0.012 * S], [0.016 * S, 0.024 * S], [0, 0.026 * S]
    ], 12));
    const bailCap = makeMesh('top_bail_cap', bailCapGeo, matGold);
    bailCap.position.set(0, L.discCenterY + L.rDisc + 0.011 * S, 0);
    animGroup.add(bailCap);
    bailCapGeo.dispose();

    const bailPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        bailPts.push([Math.cos(a) * 0.020 * S, L.discCenterY + L.rDisc + 0.046 * S + Math.sin(a) * 0.024 * S, 0]);
    }
    const bailRingGeo = makeTaperedTube(bailPts, 0.0062 * S, 18, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('top_bail_ring', bailRingGeo, matGold)));
    bailRingGeo.dispose();

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const scrollPts = [
            [sgn * 0.034 * S, L.discCenterY + L.rDisc + 0.006 * S, 0],
            [sgn * 0.068 * S, L.discCenterY + L.rDisc - 0.004 * S, 0],
            [sgn * 0.094 * S, L.discCenterY + L.rDisc - 0.026 * S, 0],
            [sgn * 0.082 * S, L.discCenterY + L.rDisc - 0.044 * S, 0]
        ];
        const scrollGeo = makeTaperedTube(scrollPts, [0.0085 * S, 0.0075 * S, 0.006 * S, 0.0045 * S], 12, 6, { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] });
        animGroup.add(makeMesh(`top_cloud_scroll_${sideTag}`, scrollGeo, matGold));
        scrollGeo.dispose();

        const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.056 * S, L.discD + 0.016 * S, 0.008 * S, 2, 2.35));
        const earMesh = markNamedPart(makeMesh(`side_ear_clasp_${sideTag}`, earGeo, matGold));
        earMesh.position.set(sgn * (L.rDisc - 0.002 * S), L.discCenterY, 0);
        animGroup.add(earMesh);
        earGeo.dispose();

        const earLoopPts = [];
        for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            earLoopPts.push([sgn * (L.rDisc + 0.018 * S) + Math.cos(a) * 0.013 * S, L.discCenterY + Math.sin(a) * 0.015 * S, 0]);
        }
        const earLoopGeo = makeTaperedTube(earLoopPts, 0.0048 * S, 14, 6, { closed: true });
        animGroup.add(makeMesh(`side_ear_loop_${sideTag}`, earLoopGeo, matGold));
        earLoopGeo.dispose();
    }

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, L.discD + 0.016 * S, 0.008 * S, 2, 2.35));
    const bottomFoot = markNamedPart(makeMesh('bottom_cloud_foot', footGeo, matGold));
    bottomFoot.position.set(0, L.discCenterY - L.rDisc + 0.002 * S, 0);
    animGroup.add(bottomFoot);
    footGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0082 * S, 8, 6);
    const studCoords = [
        [0.024 * S, L.discCenterY + L.rDisc - 0.002 * S, L.discD * 0.5 + 0.008 * S],
        [-0.024 * S, L.discCenterY + L.rDisc - 0.002 * S, L.discD * 0.5 + 0.008 * S],
        [0.024 * S, L.discCenterY + L.rDisc - 0.002 * S, -(L.discD * 0.5 + 0.008 * S)],
        [-0.024 * S, L.discCenterY + L.rDisc - 0.002 * S, -(L.discD * 0.5 + 0.008 * S)]
    ];
    for (let i = 0; i < studCoords.length; i++) {
        const st = makeMesh(`filigree_stud_${i + 1}`, studGeo, matGold);
        st.position.set(studCoords[i][0], studCoords[i][1], studCoords[i][2]);
        animGroup.add(st);
    }
    studGeo.dispose();

    if (L.hasSilkTassel) {
        const cordPts = [
            [-0.010 * S, L.discCenterY + L.rDisc + 0.064 * S, 0],
            [-0.022 * S, L.discCenterY + L.rDisc + 0.094 * S, 0.004 * S],
            [0, L.discCenterY + L.rDisc + 0.114 * S, 0],
            [0.022 * S, L.discCenterY + L.rDisc + 0.094 * S, -0.004 * S],
            [0.010 * S, L.discCenterY + L.rDisc + 0.064 * S, 0]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0052 * S, 16, 6);
        animGroup.add(markNamedPart(makeMesh('top_silk_cord_loop', cordGeo, matSilk)));
        cordGeo.dispose();

        const sliderBeadGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
        const sliderBead = makeMesh('top_cord_jade_bead', sliderBeadGeo, matJade);
        sliderBead.position.set(0, L.discCenterY + L.rDisc + 0.078 * S, 0);
        animGroup.add(sliderBead);
        sliderBeadGeo.dispose();

        const sideCordPts = [
            [-(L.rDisc + 0.024 * S), L.discCenterY - 0.004 * S, 0],
            [L.tasselX, L.discCenterY - 0.018 * S, 0.004 * S],
            [L.tasselX, L.tasselTopY + 0.008 * S, 0.006 * S]
        ];
        const sideCordGeo = makeTaperedTube(sideCordPts, 0.0048 * S, 10, 6);
        animGroup.add(makeMesh('side_tassel_cord', sideCordGeo, matSilk));
        sideCordGeo.dispose();

        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.016 * S, 0.006 * S, 2, 2.35));
        const knotMesh = markNamedPart(makeMesh('chinese_panchang_knot', knotGeo, matSilk));
        knotMesh.position.set(L.tasselX, L.tasselTopY + 0.012 * S, 0.006 * S);
        knotMesh.rotation.z = Math.PI * 0.25;
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const bellCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.017 * S, 0.012 * S], [0.009 * S, 0.024 * S], [0, 0.026 * S]
        ], 10));
        const bellCap = makeMesh('tassel_gold_cap', bellCapGeo, matGold);
        bellCap.position.set(L.tasselX, L.tasselTopY - 0.020 * S, 0.006 * S);
        animGroup.add(bellCap);
        bellCapGeo.dispose();

        const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [L.tasselX, L.tasselTopY - 0.018 * S, 0.006 * S], {
            role: 'cloth_chain',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-28, 28] }
        });
        const tasselLen = Math.min(0.112 * S, Math.max(0.072 * S, L.tasselTopY - 0.048 * S));
        const tasselPts = [
            [0, 0.004 * S, 0],
            [-0.004 * S, -tasselLen * 0.34, 0.003 * S],
            [-0.010 * S, -tasselLen * 0.70, 0.007 * S],
            [-0.014 * S, -tasselLen, 0.010 * S]
        ];
        const tasselRadii = [0.011 * S, 0.015 * S, 0.019 * S, 0.022 * S];
        makeSkinnedTube('pendant_silk_tassel', tasselPts, tasselRadii, matSilk, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            tubularSeg: 12,
            radialSeg: 10
        });
    }

    if (L.hasDisplayStand) {
        const lowerPlinthH = 0.028 * S;
        const upperPlinthH = 0.020 * S;
        const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, lowerPlinthH, L.plinthD, 0.008 * S, 2, 2.35));
        const lowerPlinth = markNamedPart(makeMesh('stand_plinth_base', lowerGeo, matWood));
        lowerPlinth.position.set(0, lowerPlinthH * 0.5, 0);
        animGroup.add(lowerPlinth);
        lowerGeo.dispose();

        const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.028 * S, upperPlinthH, L.plinthD - 0.024 * S, 0.007 * S, 2, 2.35));
        const upperPlinth = makeMesh('stand_plinth_tier', upperGeo, matWood);
        upperPlinth.position.set(0, lowerPlinthH + upperPlinthH * 0.5 - 0.002 * S, 0);
        animGroup.add(upperPlinth);
        upperGeo.dispose();

        const plaqueMat = makeCanvasDecal('mat_stand_nameplate', (ctx, w, h) => {
            ctx.fillStyle = '#3B2816';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#E2B44E';
            ctx.lineWidth = Math.max(4, h * 0.08);
            ctx.strokeRect(w * 0.04, h * 0.12, w * 0.92, h * 0.76);
            ctx.fillStyle = '#F6DDA0';
            ctx.font = `bold ${Math.round(h * 0.42)}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('IMPERIAL JADE', w * 0.5, h * 0.52, w * 0.82);
        }, { width: 256, height: 64, transparent: false, roughness: 0.30, metalness: 0.50 });

        mountSurfaceDecal('stand_front_plaque', lowerPlinth, plaqueMat, [0.105 * S, 0.020 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
        });

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const armPts = [
                [sgn * 0.074 * S, L.baseH - 0.010 * S, 0],
                [sgn * 0.092 * S, L.baseH + 0.028 * S, 0],
                [sgn * 0.084 * S, L.discCenterY - L.rDisc * 0.80, 0],
                [sgn * 0.064 * S, L.discCenterY - L.rDisc * 0.88, 0]
            ];
            const armGeo = makeTaperedTube(armPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.010 * S], 12, 8, { profile: 'rect', aspect: 1.25, normalHint: [0, 0, 1] });
            animGroup.add(markNamedPart(makeMesh(`stand_cradle_arm_${sideTag}`, armGeo, matWood)));
            armGeo.dispose();

            const padGeo = makeRoundedBox(0.024 * S, 0.014 * S, L.discD + 0.012 * S, 0.004 * S, 1, 2.4);
            const padMesh = makeMesh(`stand_velvet_pad_${sideTag}`, padGeo, matSilk);
            padMesh.position.set(sgn * 0.068 * S, L.discCenterY - L.rDisc * 0.85, 0);
            padMesh.rotation.z = sgn * 0.42;
            animGroup.add(padMesh);
            padGeo.dispose();

            const footTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, L.plinthD + 0.008 * S, 0.004 * S, 1, 2.3));
            const footTrim = makeMesh(`stand_corner_brass_${sideTag}`, footTrimGeo, matGold);
            footTrim.position.set(sgn * (L.plinthW * 0.5 - 0.010 * S), 0.011 * S, 0);
            animGroup.add(footTrim);
            footTrimGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.discCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_jade_pendant_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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