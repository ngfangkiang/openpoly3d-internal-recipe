// Asset: neon_nightclub_bar | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Two-tier neon nightclub bar counter with recessed wainscoting, brass footrail,
// backlit bottle risers, optional overhead stemware gantry, outward rear cooler doors, and sliding ice drawer.

export const meta = {
    id: 'neon_nightclub_bar',
    name: 'Neon Nightclub Bar',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bar_counter', 'openable_cooler', 'sliding_ice_drawer', 'surface_placement'],
    sceneTags: ['bar', 'nightclub', 'neon', 'lounge', 'counter', 'music_stage', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_magenta', options: ['cyber_magenta', 'electric_cyan', 'velvet_gold'] },
        widthSpan: { type: 'number', group: 'proportion', default: 2.00, min: 1.60, max: 2.40, step: 0.20 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        bottleTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyber Magenta Club Bar', values: { colorway: 'cyber_magenta', widthSpan: 2.00, hasOverheadRack: true, bottleTiers: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lounge Counter', values: { colorway: 'electric_cyan', widthSpan: 1.60, hasOverheadRack: false, bottleTiers: 1, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'VIP Grand Bottle Bar', values: { colorway: 'velvet_gold', widthSpan: 2.40, hasOverheadRack: true, bottleTiers: 3, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Neon Glow', values: { colorway: 'cyber_magenta', widthSpan: 2.00, hasOverheadRack: true, bottleTiers: 3, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Cyan Bar', values: { colorway: 'electric_cyan', widthSpan: 2.20, hasOverheadRack: false, bottleTiers: 2, openAmount: 0.2, nightMode: true, scale: 1.0 } }
    },
    relatedAssets: ['neon_bar_stool', 'club_dj_booth', 'neon_cocktail_sign', 'vip_velvet_booth_sofa'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_magenta', 'electric_cyan', 'velvet_gold'], 'cyber_magenta');
    const widthSpan = clamp(options.widthSpan, 1.60, 2.40, 2.00);
    const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
    const bottleTiers = clampInt(options.bottleTiers, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, hasOverheadRack, bottleTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cyber_magenta: {
            body: '#252336', wood: '#3D2B3D', leather: '#4B2846', stone: '#2D3042',
            chrome: '#C8D2DE', darkMetal: '#1D202C', neonA: '#FF3B6B', neonB: '#00E5FF',
            bottleA: '#2EC4B6', bottleB: '#FF9E2C', bottleC: '#9B5DE5'
        },
        electric_cyan: {
            body: '#1E2736', wood: '#2B3A4A', leather: '#233B4D', stone: '#283344',
            chrome: '#D0DCE8', darkMetal: '#171E29', neonA: '#00E5FF', neonB: '#FF3B6B',
            bottleA: '#FF6B6B', bottleB: '#38B000', bottleC: '#FFD166'
        },
        velvet_gold: {
            body: '#2B2428', wood: '#5A3825', leather: '#5E2430', stone: '#363032',
            chrome: '#D4A24C', darkMetal: '#221C1F', neonA: '#FF9E2C', neonB: '#FF3B6B',
            bottleA: '#3B8C5A', bottleB: '#D4A24C', bottleC: '#2F6FD6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_magenta;
    const sm = roleProfile.smoothness || 2.45;

    const L = strictLayout({
        S,
        barW: widthSpan * S,
        barH: 1.04 * S,
        barD: 0.78 * S,
        plinthH: 0.12 * S,
        topThick: 0.065 * S,
        bodyH: 0.855 * S,
        workDeckH: 0.80 * S,
        frontOverhang: 0.12 * S,
        coreD: 0.56 * S,
        coreZ: -0.02 * S,
        footrailY: 0.19 * S,
        footrailZ: 0.43 * S,
        rFootrail: 0.020 * S,
        coolerW: Math.min(0.86 * S, widthSpan * 0.44 * S),
        coolerH: 0.58 * S,
        coolerD: 0.34 * S,
        drawerW: Math.min(0.54 * S, widthSpan * 0.28 * S),
        drawerH: 0.18 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.28 * S,
        rackY: 1.96 * S,
        rackD: 0.48 * S,
        colW: 0.085 * S,
        hasOverheadRack,
        bottleTiers
    });

    const matBody = makeMat('mat_bar_body', 'primary_surface', {
        color: pal.body, roughness: 0.52, metalness: 0.08, microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_bar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matLeather = makeMat('mat_bar_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matStone = makeMat('mat_bar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.36, metalness: 0.06
    });
    const matChrome = makeMat('mat_bar_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_bar_dark_metal', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', {
        color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matBottleA = makeMat('mat_bottle_a', 'secondary_trim', { color: pal.bottleA, roughness: 0.14, metalness: 0.12 });
    const matBottleB = makeMat('mat_bottle_b', 'secondary_trim', { color: pal.bottleB, roughness: 0.14, metalness: 0.12 });
    const matBottleC = makeMat('mat_bottle_c', 'secondary_trim', { color: pal.bottleC, roughness: 0.14, metalness: 0.12 });
    const matIce = makeMat('mat_ice_cubes', 'glass_clear', { color: '#DDF6FF', roughness: 0.16, metalness: 0.06 });

    const matNeonA = makeMat('mat_neon_primary', 'emissive_core', {
        color: pal.neonA, roughness: 0.14, metalness: 0.04,
        emissive: pal.neonA, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.neonA, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.neonA, nightEmissiveIntensity: 1.65
    });
    const matNeonB = makeMat('mat_neon_secondary', 'emissive_core', {
        color: pal.neonB, roughness: 0.14, metalness: 0.04,
        emissive: pal.neonB, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.neonB, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.neonB, nightEmissiveIntensity: 1.45
    });

    const signDecalMat = makeCanvasDecal('mat_bar_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141322';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.neonA;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = pal.neonB;
        ctx.lineWidth = 4;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        const bars = [0.42, 0.78, 0.56, 0.92, 0.64, 0.85, 0.48];
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * (h * 0.28);
            ctx.fillStyle = i % 2 === 0 ? pal.neonB : pal.neonA;
            ctx.fillRect(46 + i * 22, h - 46 - bh, 14, bh);
            ctx.fillRect(w - 60 - i * 22, h - 46 - bh, 14, bh);
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLUB NOVA', w * 0.5, h * 0.42, w - 100);
        ctx.fillStyle = pal.neonB;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('NEON LOUNGE & BAR', w * 0.5, h * 0.70, w - 120);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.04, transparent: false,
        dayEmissive: pal.neonA, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.neonA, nightEmissiveIntensity: 1.15
    });

    const posDecalMat = makeCanvasDecal('mat_bar_pos_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0E1522';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.neonB;
        ctx.fillRect(18, 18, w - 36, 36);
        ctx.fillStyle = '#0E1522';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('POS // TAB #04', 28, 36, w - 56);
        const cols = ['#FF3B6B', '#00E5FF', '#FF9E2C', '#38B000'];
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = cols[(r * 3 + c) % cols.length];
                ctx.fillRect(22 + c * 74, 70 + r * 58, 62, 46);
            }
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('$48.00', w - 24, h - 28, w - 48);
    }, {
        width: 256, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
        dayEmissive: '#44CCFF', dayEmissiveIntensity: 0.30,
        nightEmissive: '#44CCFF', nightEmissiveIntensity: 1.05
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_magenta;
        if (matByName.mat_bar_body) matByName.mat_bar_body.color.set(p.body);
        if (matByName.mat_bar_wood) matByName.mat_bar_wood.color.set(p.wood);
        if (matByName.mat_bar_leather) matByName.mat_bar_leather.color.set(p.leather);
        if (matByName.mat_bar_stone) matByName.mat_bar_stone.color.set(p.stone);
        if (matByName.mat_bar_chrome) matByName.mat_bar_chrome.color.set(p.chrome);
        if (matByName.mat_bar_dark_metal) matByName.mat_bar_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_bottle_a) matByName.mat_bottle_a.color.set(p.bottleA);
        if (matByName.mat_bottle_b) matByName.mat_bottle_b.color.set(p.bottleB);
        if (matByName.mat_bottle_c) matByName.mat_bottle_c.color.set(p.bottleC);
        if (matByName.mat_neon_primary) {
            matByName.mat_neon_primary.color.set(p.neonA);
            setDayEmissive(matByName.mat_neon_primary, p.neonA, 0.35);
            setNightEmissive(matByName.mat_neon_primary, p.neonA, 1.65);
        }
        if (matByName.mat_neon_secondary) {
            matByName.mat_neon_secondary.color.set(p.neonB);
            setDayEmissive(matByName.mat_neon_secondary, p.neonB, 0.25);
            setNightEmissive(matByName.mat_neon_secondary, p.neonB, 1.45);
        }
    });

    const counterGroup = makeGroup('bar_counter_assembly');
    animGroup.add(counterGroup);

    const plinth = markNamedPart(makeMesh('bar_plinth_base', makeRoundedBox(L.barW - 0.08 * S, L.plinthH, L.coreD - 0.04 * S, 0.016 * S, 2, sm), matDarkMetal));
    plinth.position.set(0, L.plinthH * 0.5, L.coreZ);
    counterGroup.add(plinth);

    const plinthNeon = makeMesh('bar_plinth_neon_strip', makeRoundedBox(L.barW - 0.14 * S, 0.022 * S, 0.020 * S, 0.008 * S, 1, 2.5), matNeonB, false);
    plinthNeon.position.set(0, L.plinthH - 0.014 * S, L.coreZ + (L.coreD - 0.04 * S) * 0.5 + 0.004 * S);
    counterGroup.add(plinthNeon);

    const mainCore = markNamedPart(makeMesh('bar_main_cabinet', makeRoundedBox(L.barW - 0.04 * S, L.bodyH, L.coreD, 0.020 * S, 2, sm), matBody));
    mainCore.position.set(0, L.plinthH + L.bodyH * 0.5 - 0.008 * S, L.coreZ);
    counterGroup.add(mainCore);

    const frontFaceZ = L.coreZ + L.coreD * 0.5;
    const bayCount = 3;
    const bayGap = 0.045 * S;
    const bayW = (L.barW - 0.16 * S - bayGap * (bayCount - 1)) / bayCount;
    const bayH = L.bodyH - 0.14 * S;
    const bayY = L.plinthH + L.bodyH * 0.5 - 0.01 * S;
    let centerFrontBay = null;

    for (let i = 0; i < bayCount; i++) {
        const bx = -((bayCount - 1) * 0.5) * (bayW + bayGap) + i * (bayW + bayGap);
        const panel = makeMesh(`bar_front_bay_${i + 1}`, makeRecessedPanel(bayW, bayH, 0.045 * S, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }), matLeather);
        panel.position.set(bx, bayY, frontFaceZ + 0.016 * S);
        counterGroup.add(panel);
        if (i === 1) centerFrontBay = panel;

        const ribTop = makeMesh(`bar_front_trim_top_${i + 1}`, makeRoundedBox(bayW - 0.04 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matChrome);
        ribTop.position.set(bx, bayY + bayH * 0.5 + 0.016 * S, frontFaceZ + 0.026 * S);
        counterGroup.add(ribTop);
    }

    for (let d = 0; d < bayCount - 1; d++) {
        const dx = (d === 0 ? -0.5 : 0.5) * (bayW + bayGap);
        const neonRib = makeMesh(`bar_front_neon_rib_${d + 1}`, makeRoundedBox(0.018 * S, bayH - 0.04 * S, 0.022 * S, 0.006 * S, 1, 2.5), matNeonA, false);
        neonRib.position.set(dx, bayY, frontFaceZ + 0.022 * S);
        counterGroup.add(neonRib);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const endCap = makeMesh(`bar_side_wainscot_${tag}`, makeRecessedPanel(0.042 * S, bayH, L.coreD - 0.10 * S, 0.030 * S, 0.020 * S, 0.007 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
        endCap.position.set(sgn * ((L.barW - 0.04 * S) * 0.5 + 0.014 * S), bayY, L.coreZ);
        counterGroup.add(endCap);
    }

    const plaqueW = Math.min(bayW - 0.08 * S, 0.54 * S);
    const plaqueH = 0.26 * S;
    const plaqueFrame = markNamedPart(makeMesh('bar_front_sign_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW + 0.03 * S, plaqueH + 0.03 * S, 0.028 * S, 0.009 * S, 2, 2.5)), matDarkMetal));
    if (centerFrontBay) {
        mountOnBounds(plaqueFrame, centerFrontBay, '+z', -0.004 * S, [0, 0.06 * S, 0], counterGroup);
        mountSurfaceDecal('bar_front_sign_decal', plaqueFrame, signDecalMat, [plaqueW, plaqueH], { face: '+z', surfaceOffset: 0.0045 });
    }

    const servingD = L.barD * 0.56;
    const servingZ = L.coreZ + L.coreD * 0.5 - servingD * 0.5 + L.frontOverhang;
    const topSlab = markNamedPart(makeMesh('bar_serving_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.barW + 0.04 * S, L.topThick, servingD, 0.022 * S, 2, sm)), matStone));
    topSlab.position.set(0, L.barH - L.topThick * 0.5, servingZ);
    counterGroup.add(topSlab);

    const bolster = markNamedPart(makeMesh('bar_front_armrest_bolster', makeRoundedBox(L.barW + 0.05 * S, 0.048 * S, 0.072 * S, 0.022 * S, 2, 2.2), matLeather));
    bolster.position.set(0, L.barH - 0.022 * S, servingZ + servingD * 0.5 - 0.014 * S);
    counterGroup.add(bolster);

    const underCounterNeon = makeMesh('bar_undercounter_neon', makeRoundedBox(L.barW - 0.06 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.5), matNeonA, false);
    underCounterNeon.position.set(0, L.barH - L.topThick - 0.010 * S, frontFaceZ + 0.045 * S);
    counterGroup.add(underCounterNeon);

    const railHalfW = L.barW * 0.5 - 0.06 * S;
    const footrail = markNamedPart(makeStrutBetween('bar_footrail_tube', [-railHalfW, L.footrailY, L.footrailZ], [railHalfW, L.footrailY, L.footrailZ], L.rFootrail, matChrome, { parent: counterGroup, embed: 0.0 }));
    for (const sx of [-1, 1]) {
        const capGeo = new THREE.SphereGeometry(L.rFootrail * 1.18, 8, 6);
        const cap = makeMesh(`bar_footrail_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matChrome);
        cap.position.set(sx * railHalfW, L.footrailY, L.footrailZ);
        counterGroup.add(cap);
        capGeo.dispose();
    }
    const bracketCount = widthSpan >= 2.20 ? 4 : 3;
    for (let b = 0; b < bracketCount; b++) {
        const u = bracketCount === 1 ? 0 : -1 + (2 * b) / (bracketCount - 1);
        const bx = u * (railHalfW - 0.08 * S);
        makeStrutBetween(`bar_footrail_arm_${b + 1}`, [bx, L.footrailY, frontFaceZ - 0.015 * S], [bx, L.footrailY, L.footrailZ], 0.014 * S, matChrome, { parent: counterGroup, embed: 0.012 * S });
        makeStrutBetween(`bar_footrail_post_${b + 1}`, [bx, 0.005 * S, L.footrailZ], [bx, L.footrailY, L.footrailZ], 0.014 * S, matChrome, { parent: counterGroup, embed: 0.010 * S });
        const footFlange = makeMesh(`bar_footrail_flange_${b + 1}`, makeRoundedBox(0.056 * S, 0.018 * S, 0.056 * S, 0.006 * S, 1, 2.5), matDarkMetal);
        footFlange.position.set(bx, 0.009 * S, L.footrailZ);
        counterGroup.add(footFlange);
    }

    const rearFaceZ = L.coreZ - L.coreD * 0.5;
    const workDeckD = 0.36 * S;
    const workDeckZ = rearFaceZ + workDeckD * 0.5 - 0.02 * S;
    const workDeck = markNamedPart(makeMesh('bar_bartender_workdeck', makeRoundedBox(L.barW - 0.08 * S, 0.042 * S, workDeckD, 0.012 * S, 2, sm), matDarkMetal));
    workDeck.position.set(0, L.workDeckH - 0.021 * S, workDeckZ);
    counterGroup.add(workDeck);

    const sinkX = -L.barW * 0.24;
    const sinkBasin = makeMesh('bar_prep_sink_basin', makeRecessedPanel(0.36 * S, 0.09 * S, 0.24 * S, 0.022 * S, 0.072 * S, 0.006 * S, { upAxis: '+y' }), matChrome);
    sinkBasin.position.set(sinkX, L.workDeckH - 0.028 * S, workDeckZ - 0.01 * S);
    counterGroup.add(sinkBasin);

    const faucetBase = makeMesh('bar_sink_faucet_base', makeRoundedBox(0.05 * S, 0.024 * S, 0.05 * S, 0.008 * S, 1, 2.5), matChrome);
    faucetBase.position.set(sinkX, L.workDeckH + 0.012 * S, workDeckZ + 0.11 * S);
    counterGroup.add(faucetBase);
    makeStrutBetween('bar_sink_faucet_neck', [sinkX, L.workDeckH + 0.018 * S, workDeckZ + 0.11 * S], [sinkX, L.workDeckH + 0.15 * S, workDeckZ + 0.08 * S], 0.010 * S, matChrome, { parent: counterGroup });
    makeStrutBetween('bar_sink_faucet_spout', [sinkX, L.workDeckH + 0.15 * S, workDeckZ + 0.08 * S], [sinkX, L.workDeckH + 0.12 * S, workDeckZ + 0.01 * S], 0.009 * S, matChrome, { parent: counterGroup });

    const tapX = L.barW * 0.22;
    const tapColGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.042 * S, 0.03 * S], [0.028 * S, 0.24 * S], [0.036 * S, 0.27 * S], [0, 0.27 * S]], 10);
    const tapTower = markNamedPart(makeMesh('bar_draft_tap_tower', tapColGeo, matChrome));
    tapTower.position.set(tapX, L.barH - 0.008 * S, servingZ - servingD * 0.22);
    counterGroup.add(tapTower);
    tapColGeo.dispose();

    const tapCrossbar = makeMesh('bar_draft_tap_head', makeRoundedBox(0.18 * S, 0.048 * S, 0.058 * S, 0.014 * S, 2, 2.4), matChrome);
    tapCrossbar.position.set(tapX, L.barH + 0.245 * S, servingZ - servingD * 0.22);
    counterGroup.add(tapCrossbar);

    for (const dx of [-0.055 * S, 0, 0.055 * S]) {
        const idx = dx < 0 ? 1 : (dx > 0 ? 3 : 2);
        makeStrutBetween(`bar_tap_handle_${idx}`, [tapX + dx, L.barH + 0.26 * S, servingZ - servingD * 0.22 - 0.01 * S], [tapX + dx, L.barH + 0.36 * S, servingZ - servingD * 0.22 + 0.015 * S], [0.007 * S, 0.012 * S], idx === 2 ? matNeonA : matDarkMetal, { parent: counterGroup });
    }

    const posX = L.barW * 0.34;
    const posStand = makeMesh('bar_pos_stand', makeRoundedBox(0.10 * S, 0.09 * S, 0.09 * S, 0.012 * S, 1, 2.5), matDarkMetal);
    posStand.position.set(posX, L.workDeckH + 0.042 * S, workDeckZ - 0.03 * S);
    const posBody = markNamedPart(makeMesh('bar_pos_terminal', makeRoundedBox(0.22 * S, 0.17 * S, 0.034 * S, 0.010 * S, 2, 2.5), matDarkMetal));
    posBody.position.set(posX, L.workDeckH + 0.125 * S, workDeckZ - 0.04 * S);
    posBody.rotation.x = 0.42;
    counterGroup.add(posStand, posBody);
    mountSurfaceDecal('bar_pos_screen_decal', posBody, posDecalMat, [0.185 * S, 0.14 * S], { face: '-z', surfaceOffset: 0.0045 });

    const coolerX = -L.barW * 0.14;
    const coolerY = L.plinthH + L.coolerH * 0.5 + 0.015 * S;
    const coolerBay = markNamedPart(makeMesh('bar_rear_cooler_bay', makeRecessedPanel(L.coolerW, L.coolerH, L.coolerD, 0.032 * S, L.coolerD * 0.80, 0.008 * S, { upAxis: '-z' }), matDarkMetal));
    coolerBay.position.set(coolerX, coolerY, rearFaceZ + L.coolerD * 0.5 - 0.012 * S);
    counterGroup.add(coolerBay);

    const coolerShelf = makeMesh('bar_cooler_inner_shelf', makeRoundedBox(L.coolerW - 0.08 * S, 0.016 * S, L.coolerD * 0.65, 0.004 * S, 1, 2.5), matChrome);
    coolerShelf.position.set(coolerX, coolerY - 0.02 * S, rearFaceZ + L.coolerD * 0.42);
    const coolerLed = makeMesh('bar_cooler_led_strip', makeRoundedBox(L.coolerW - 0.10 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matNeonB, false);
    coolerLed.position.set(coolerX, coolerY + L.coolerH * 0.5 - 0.042 * S, rearFaceZ + 0.08 * S);
    counterGroup.add(coolerShelf, coolerLed);

    const canGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.095 * S], [0.022 * S, 0.105 * S], [0, 0.105 * S]], 8);
    for (let c = 0; c < 4; c++) {
        const cx = coolerX - L.coolerW * 0.28 + c * (L.coolerW * 0.185);
        const can = makeMesh(`bar_cooler_can_${c + 1}`, canGeo, c % 2 === 0 ? matBottleA : matBottleB);
        can.position.set(cx, coolerY - 0.012 * S, rearFaceZ + L.coolerD * 0.36);
        counterGroup.add(can);
    }
    canGeo.dispose();

    const doorHalfW = (L.coolerW - 0.04 * S) * 0.5;
    const doorH = L.coolerH - 0.03 * S;
    const doorZ = rearFaceZ - 0.016 * S;

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [coolerX - doorHalfW, coolerY, doorZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.48, 0] });
    const doorLFrame = makeMesh('bar_cooler_door_l_frame', makeRecessedPanel(doorHalfW - 0.008 * S, doorH, 0.028 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matDarkMetal);
    doorLFrame.position.set(doorHalfW * 0.5, 0, -0.010 * S);
    const doorLGlass = makeMesh('bar_cooler_door_l_glass', makeRoundedBox(doorHalfW - 0.056 * S, doorH - 0.056 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
    doorLGlass.position.set(doorHalfW * 0.5, 0, -0.012 * S);
    const doorLHandle = makeMesh('bar_cooler_door_l_handle', makeRoundedBox(0.016 * S, 0.14 * S, 0.024 * S, 0.005 * S, 1, 2.5), matChrome);
    doorLHandle.position.set(doorHalfW - 0.026 * S, 0, -0.032 * S);
    doorLOff.add(doorLFrame, doorLGlass, doorLHandle);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [coolerX + doorHalfW, coolerY, doorZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openAmount * 1.48, 0] });
    const doorRFrame = makeMesh('bar_cooler_door_r_frame', makeRecessedPanel(doorHalfW - 0.008 * S, doorH, 0.028 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matDarkMetal);
    doorRFrame.position.set(-doorHalfW * 0.5, 0, -0.010 * S);
    const doorRGlass = makeMesh('bar_cooler_door_r_glass', makeRoundedBox(doorHalfW - 0.056 * S, doorH - 0.056 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
    doorRGlass.position.set(-doorHalfW * 0.5, 0, -0.012 * S);
    const doorRHandle = makeMesh('bar_cooler_door_r_handle', makeRoundedBox(0.016 * S, 0.14 * S, 0.024 * S, 0.005 * S, 1, 2.5), matChrome);
    doorRHandle.position.set(-doorHalfW + 0.026 * S, 0, -0.032 * S);
    doorROff.add(doorRFrame, doorRGlass, doorRHandle);

    const drawerX = L.barW * 0.28;
    const drawerY = L.plinthH + L.coolerH - L.drawerH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ice_pivot', animGroup, [drawerX, drawerY, rearFaceZ - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_ice_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('bar_ice_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matChrome));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('bar_ice_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('bar_ice_drawer_pull', makeRoundedBox(0.14 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matChrome);
    drawerPull.position.set(0, 0, -0.028 * S);
    const iceBed = makeMesh('bar_ice_drawer_bed', makeRoundedBox(L.drawerW - 0.06 * S, 0.05 * S, L.drawerD - 0.08 * S, 0.014 * S, 1, 2.4), matIce);
    iceBed.position.set(0, -0.02 * S, L.drawerD * 0.5);
    drawerOff.add(drawerBox, drawerFront, drawerPull, iceBed);

    const riserW = L.barW * 0.48;
    const riserBaseZ = workDeckZ + 0.08 * S;
    const bottleMats = [matBottleA, matBottleB, matBottleC];
    const tallBottleGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.14 * S], [0.028 * S, 0.18 * S],
        [0.013 * S, 0.21 * S], [0.013 * S, 0.27 * S], [0.016 * S, 0.28 * S], [0, 0.28 * S]
    ], 10);
    const stoutBottleGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.040 * S, 0.11 * S], [0.032 * S, 0.15 * S],
        [0.015 * S, 0.18 * S], [0.015 * S, 0.22 * S], [0.018 * S, 0.23 * S], [0, 0.23 * S]
    ], 10);

    for (let t = 0; t < L.bottleTiers; t++) {
        const tierW = riserW - t * 0.024 * S;
        const tierH = 0.065 * S;
        const tierD = 0.115 * S;
        const tierY = L.workDeckH + tierH * 0.5 + t * (tierH - 0.006 * S);
        const tierZ = riserBaseZ + t * 0.075 * S;
        const tierBox = makeMesh(`bar_bottle_riser_${t + 1}`, makeRoundedBox(tierW, tierH, tierD, 0.010 * S, 2, 2.5), matDarkMetal);
        tierBox.position.set(-0.04 * S, tierY, tierZ);
        const tierGlow = makeMesh(`bar_bottle_riser_glow_${t + 1}`, makeRoundedBox(tierW - 0.04 * S, 0.012 * S, tierD - 0.03 * S, 0.004 * S, 1, 2.5), t % 2 === 0 ? matNeonB : matNeonA, false);
        tierGlow.position.set(-0.04 * S, tierY + tierH * 0.5 + 0.002 * S, tierZ);
        counterGroup.add(tierBox, tierGlow);

        const bCount = Math.max(3, Math.floor((tierW / S) * 4.5));
        for (let b = 0; b < bCount; b++) {
            const u = bCount === 1 ? 0 : -0.5 + b / (bCount - 1);
            const bx = -0.04 * S + u * (tierW - 0.12 * S);
            const bGeo = (b + t) % 3 === 0 ? stoutBottleGeo : tallBottleGeo;
            const bMesh = makeMesh(`bar_bottle_t${t + 1}_${b + 1}`, bGeo, bottleMats[(b + t) % 3]);
            bMesh.position.set(bx, tierY + tierH * 0.5 + 0.004 * S, tierZ + (rand() - 0.5) * 0.016 * S);
            bMesh.rotation.y = (rand() - 0.5) * 0.5;
            counterGroup.add(bMesh);
        }
    }
    tallBottleGeo.dispose();
    stoutBottleGeo.dispose();

    const shakerGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.038 * S, 0.15 * S], [0.026 * S, 0.19 * S], [0.018 * S, 0.21 * S], [0, 0.21 * S]], 10);
    const shaker = makeMesh('bar_cocktail_shaker', shakerGeo, matChrome);
    shaker.position.set(-L.barW * 0.34, L.barH - 0.004 * S, servingZ - 0.02 * S);
    shaker.rotation.z = 0.04;
    counterGroup.add(shaker);
    shakerGeo.dispose();

    let rackGroup = null;
    if (L.hasOverheadRack) {
        rackGroup = makeGroup('bar_overhead_gantry');
        animGroup.add(rackGroup);

        const colX = L.barW * 0.5 - 0.09 * S;
        const colH = L.rackY - L.barH + 0.06 * S;
        const colZ = servingZ - 0.04 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const col = markNamedPart(makeMesh(`bar_gantry_column_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colW, 0.018 * S, 2, sm)), matDarkMetal));
            col.position.set(sgn * colX, L.barH + colH * 0.5 - 0.02 * S, colZ);
            const collar = makeMesh(`bar_gantry_collar_${tag}`, makeRoundedBox(L.colW + 0.026 * S, 0.048 * S, L.colW + 0.026 * S, 0.012 * S, 2, 2.5), matChrome);
            collar.position.set(sgn * colX, L.barH + 0.020 * S, colZ);
            const colNeon = makeMesh(`bar_gantry_neon_${tag}`, makeRoundedBox(0.016 * S, colH - 0.14 * S, 0.018 * S, 0.005 * S, 1, 2.5), matNeonB, false);
            colNeon.position.set(sgn * colX, L.barH + colH * 0.5, colZ + L.colW * 0.5 + 0.004 * S);
            rackGroup.add(col, collar, colNeon);

            makeStrutBetween(`bar_gantry_brace_${tag}`, [sgn * (colX - 0.02 * S), L.rackY - 0.24 * S, colZ], [sgn * (colX - 0.22 * S), L.rackY - 0.02 * S, colZ], 0.014 * S, matChrome, { parent: rackGroup, embed: 0.016 * S });
        }

        const canopy = markNamedPart(makeMesh('bar_gantry_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.barW + 0.06 * S, 0.095 * S, L.rackD, 0.022 * S, 2, sm)), matBody));
        canopy.position.set(0, L.rackY + 0.03 * S, colZ);
        rackGroup.add(canopy);

        const canopyRimNeon = makeMesh('bar_gantry_marquee_neon', makeRoundedBox(L.barW - 0.02 * S, 0.022 * S, 0.022 * S, 0.007 * S, 1, 2.5), matNeonA, false);
        canopyRimNeon.position.set(0, L.rackY + 0.03 * S, colZ + L.rackD * 0.5 + 0.006 * S);
        rackGroup.add(canopyRimNeon);

        const topAccentBadge = makeMesh('bar_gantry_top_fin', makeRoundedBox(0.46 * S, 0.08 * S, 0.042 * S, 0.014 * S, 2, 2.4), matDarkMetal);
        topAccentBadge.position.set(L.barW * 0.16, L.rackY + 0.105 * S, colZ + 0.04 * S);
        topAccentBadge.rotation.z = -0.06;
        const topAccentGlow = makeMesh('bar_gantry_top_fin_neon', makeRoundedBox(0.36 * S, 0.024 * S, 0.016 * S, 0.006 * S, 1, 2.5), matNeonB, false);
        topAccentGlow.position.set(L.barW * 0.16, L.rackY + 0.105 * S, colZ + 0.064 * S);
        topAccentGlow.rotation.z = -0.06;
        rackGroup.add(topAccentBadge, topAccentGlow);

        const stemGlassGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.032 * S, 0.012 * S], [0.006 * S, 0.022 * S],
            [0.006 * S, 0.085 * S], [0.044 * S, 0.155 * S], [0.038 * S, 0.155 * S], [0, 0.105 * S]
        ], 10);
        const glassCount = Math.min(6, Math.max(4, Math.floor((L.barW / S) * 2.5)));
        for (let g = 0; g < glassCount; g++) {
            const u = -0.5 + g / (glassCount - 1);
            const gx = u * (L.barW - 0.44 * S);
            const rail = makeMesh(`bar_stemware_rail_${g + 1}`, makeRoundedBox(0.016 * S, 0.016 * S, L.rackD - 0.12 * S, 0.004 * S, 1, 2.5), matChrome);
            rail.position.set(gx, L.rackY - 0.022 * S, colZ);
            const glass = makeMesh(`bar_hanging_glass_${g + 1}`, stemGlassGeo, matGlass, false);
            glass.position.set(gx, L.rackY - 0.185 * S, colZ + (g % 2 === 0 ? 0.04 * S : -0.04 * S));
            glass.rotation.x = Math.PI;
            rackGroup.add(rail, glass);
        }
        stemGlassGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.barH, servingZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    for (let s = 0; s < 3; s++) {
        const sx = (-0.30 + s * 0.30) * L.barW;
        addSocket(`cup_slot_${s + 1}`, animGroup, [sx, L.barH, servingZ + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.hasOverheadRack ? L.rackY + 0.078 * S : L.barH, servingZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(counterGroup, { name: 'col_bar_counter', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (rackGroup) {
        addAutoCollider(rackGroup, { name: 'col_bar_gantry', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}