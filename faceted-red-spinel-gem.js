// Asset: faceted_red_spinel_gem | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Faceted Burmese-crimson red spinel relic on stepped obsidian-velvet plinth with jeweler claw setting & orbiting astro-halo.

export const meta = {
    id: 'faceted_red_spinel_gem',
    name: 'Faceted Red Spinel Gem',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'precious_gem', 'treasure_relic'],
    sceneTags: ['gem', 'spinel', 'ruby', 'crystal', 'faceted', 'loot', 'pickup', 'treasure', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        cutStyle: { type: 'select', group: 'structure', default: 'octagonal_cushion', options: ['octagonal_cushion', 'hex_brilliant', 'marquise_crown'] },
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crownRatio: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.48, step: 0.04 },
        hasProngSetting: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Burmese Spinel', values: { cutStyle: 'octagonal_cushion', rarity: 'legendary', accentColor: '', crownRatio: 0.36, hasProngSetting: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cut Hex Shard', values: { cutStyle: 'hex_brilliant', rarity: 'rare', accentColor: '', crownRatio: 0.28, hasProngSetting: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Crown Spinel', values: { cutStyle: 'octagonal_cushion', rarity: 'legendary', accentColor: '', crownRatio: 0.44, hasProngSetting: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Ember-Heart Night Relic', values: { cutStyle: 'octagonal_cushion', rarity: 'epic', accentColor: '#FF2A5F', crownRatio: 0.40, hasProngSetting: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Marquise Pedestal Cut', values: { cutStyle: 'marquise_crown', rarity: 'epic', accentColor: '#E81E4A', crownRatio: 0.32, hasProngSetting: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['faceted_emerald_relic', 'royal_signet_ring_case', 'golden_elixir_flask', 'ornate_velvet_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const cutStyle = pick(options.cutStyle, ['octagonal_cushion', 'hex_brilliant', 'marquise_crown'], 'octagonal_cushion');
    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crownRatio = clamp(options.crownRatio, 0.24, 0.48, 0.36);
    const hasProngSetting = options.hasProngSetting !== undefined ? Boolean(options.hasProngSetting) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ cutStyle, rarity, accentColor, crownRatio, hasProngSetting, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { outer: '#B81434', core: '#E0244A', metal: '#B8C4D0', darkMetal: '#485260', velvet: '#3A223B', stone: '#3E4550' },
        epic: { outer: '#C91236', core: '#FF2A5F', metal: '#D4A24C', darkMetal: '#524438', velvet: '#4A1E36', stone: '#363B45' },
        legendary: { outer: '#D40E2F', core: '#FF3358', metal: '#E6B84C', darkMetal: '#5B4631', velvet: '#54182E', stone: '#2F343D' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const spinelHex = resolveHex(accentColor, pal.outer);
    const coreHex = resolveHex(accentColor, pal.core);

    const cutSpec = cutStyle === 'hex_brilliant'
        ? { segs: 6, rGirdle: 0.112, sx: 1.0, sz: 1.0, prongs: 6 }
        : cutStyle === 'marquise_crown'
            ? { segs: 10, rGirdle: 0.114, sx: 0.78, sz: 1.18, prongs: 4 }
            : { segs: 8, rGirdle: 0.118, sx: 1.0, sz: 1.0, prongs: 4 };

    const plinthBaseH = 0.044 * S;
    const plinthMidH = 0.028 * S;
    const velvetTopY = plinthBaseH + plinthMidH + 0.018 * S;
    const gemH = 0.272 * S;
    const yCulet = velvetTopY - 0.008 * S;
    const girdleH = 0.024 * S;
    const crownH = gemH * crownRatio;
    const pavH = gemH - crownH - girdleH;
    const yGirdle = yCulet + pavH + girdleH * 0.5;
    const yTop = yCulet + gemH;
    const rGirdle = cutSpec.rGirdle * S;
    const maxGemR = rGirdle * Math.max(cutSpec.sx, cutSpec.sz);

    const L = strictLayout({
        S,
        rPlinth: 0.148 * S,
        plinthBaseH,
        plinthMidH,
        velvetTopY,
        gemH,
        yCulet,
        girdleH,
        crownH,
        pavH,
        yGirdle,
        yTop,
        gemCenterY: yGirdle,
        rGirdle,
        maxGemR,
        gemScaleX: cutSpec.sx,
        gemScaleZ: cutSpec.sz,
        facetSegs: cutSpec.segs,
        prongCount: cutSpec.prongs,
        rHalo: maxGemR + 0.048 * S,
        rHaloTube: 0.008 * S
    });

    const matStone = makeMat('mat_spinel_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_spinel_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_spinel_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_spinel_dark_metal', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80
    });
    const matHalo = makeMat('mat_spinel_halo', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matSpinelOuter = makeMat('mat_spinel_outer', 'glass_clear', {
        color: spinelHex, roughness: 0.08, metalness: 0.14,
        clearcoat: 1.0, clearcoatRoughness: 0.06, hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.05,
        transparent: true, opacity: 0.66, side: THREE.FrontSide, depthWrite: false, renderOrder: 4
    });
    const matSpinelCore = makeMat('mat_spinel_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.26,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.26,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSpinelAccent = makeMat('mat_spinel_accent', 'primary_surface', {
        color: spinelHex, roughness: 0.14, metalness: 0.16,
        clearcoat: 0.85, clearcoatRoughness: 0.10
    });

    const matHallmark = makeCanvasDecal('mat_spinel_hallmark', (ctx, w, h) => {
        ctx.fillStyle = '#2A221B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FF3358';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.64, h * 0.42);
        ctx.lineTo(w * 0.5, h * 0.68);
        ctx.lineTo(w * 0.36, h * 0.42);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF0C8';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPINEL 99', w * 0.5, h * 0.82, w * 0.80);
    }, { width: 256, height: 192, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const gOuter = rHex(applied.accentColor, p.outer);
        const gCore = rHex(applied.accentColor, p.core);
        if (matByName.mat_spinel_plinth) matByName.mat_spinel_plinth.color.set(p.stone);
        if (matByName.mat_spinel_velvet) matByName.mat_spinel_velvet.color.set(p.velvet);
        if (matByName.mat_spinel_gold) matByName.mat_spinel_gold.color.set(p.metal);
        if (matByName.mat_spinel_halo) matByName.mat_spinel_halo.color.set(p.metal);
        if (matByName.mat_spinel_dark_metal) matByName.mat_spinel_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_spinel_outer) matByName.mat_spinel_outer.color.set(gOuter);
        if (matByName.mat_spinel_accent) matByName.mat_spinel_accent.color.set(gOuter);
        if (matByName.mat_spinel_core) {
            matByName.mat_spinel_core.color.set(gCore);
            setDayEmissive(matByName.mat_spinel_core, gCore, 0.26);
            setNightEmissive(matByName.mat_spinel_core, gCore, 1.35);
        }
    });

    const evalGemOuterR = (y, ang) => {
        const yPavMid = L.yCulet + L.pavH * 0.45;
        const yGirdleBot = L.yGirdle - L.girdleH * 0.5;
        const yGirdleTop = L.yGirdle + L.girdleH * 0.5;
        const yCrownMid = yGirdleTop + L.crownH * 0.48;
        let r = 0;
        if (y <= L.yCulet) r = 0;
        else if (y <= yPavMid) r = L.rGirdle * 0.44 * ((y - L.yCulet) / Math.max(1e-4, yPavMid - L.yCulet));
        else if (y <= yGirdleBot) r = L.rGirdle * (0.44 + 0.52 * ((y - yPavMid) / Math.max(1e-4, yGirdleBot - yPavMid)));
        else if (y <= yGirdleTop) r = L.rGirdle;
        else if (y <= yCrownMid) r = L.rGirdle * (1.0 - 0.18 * ((y - yGirdleTop) / Math.max(1e-4, yCrownMid - yGirdleTop)));
        else if (y <= L.yTop) r = L.rGirdle * (0.82 - 0.30 * ((y - yCrownMid) / Math.max(1e-4, L.yTop - yCrownMid)));
        else r = L.rGirdle * 0.52;
        const scaleMult = Math.hypot(Math.cos(ang) * L.gemScaleX, Math.sin(ang) * L.gemScaleZ);
        return r * scaleMult;
    };

    const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthBaseH * 0.72],
        [L.rPlinth * 0.93, L.plinthBaseH], [0, L.plinthBaseH]
    ], 8)), 0.10, 0.25);
    const plinthBaseMesh = markNamedPart(makeMesh('spinel_plinth_base', plinthBaseGeo, matStone));
    plinthBaseMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthBaseMesh);
    plinthBaseGeo.dispose();

    const plinthMidGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthBaseH - 0.006 * S], [L.rPlinth * 0.85, L.plinthBaseH - 0.006 * S],
        [L.rPlinth * 0.85, L.plinthBaseH + L.plinthMidH * 0.72],
        [L.rPlinth * 0.78, L.plinthBaseH + L.plinthMidH], [0, L.plinthBaseH + L.plinthMidH]
    ], 8)), 0.10, 0.25);
    const plinthMidMesh = makeMesh('spinel_plinth_mid', plinthMidGeo, matDarkMetal);
    plinthMidMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMidMesh);
    plinthMidGeo.dispose();

    const upperBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthBaseH + L.plinthMidH - 0.006 * S], [L.rPlinth * 0.72, L.plinthBaseH + L.plinthMidH - 0.006 * S],
        [L.rPlinth * 0.75, L.plinthBaseH + L.plinthMidH + 0.012 * S],
        [L.rPlinth * 0.66, L.plinthBaseH + L.plinthMidH + 0.014 * S], [0, L.plinthBaseH + L.plinthMidH + 0.004 * S]
    ], 16), 0.12, 0.24);
    animGroup.add(makeMesh('spinel_upper_bezel', upperBezelGeo, matGold));
    upperBezelGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.036 * S, 0.007 * S, 2, 2.3), 0.08, 0.28);
    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const foot = makeMesh(`spinel_plinth_foot_${i + 1}`, footGeo, matGold);
        foot.position.set(c * L.rPlinth * 0.88, 0.013 * S, s * L.rPlinth * 0.88);
        foot.rotation.y = -ang + Math.PI * 0.25;
        animGroup.add(foot);

        const stud = makeMesh(`spinel_plinth_stud_${i + 1}`, studGeo, matGold);
        stud.position.set(c * L.rPlinth * 0.79, L.plinthBaseH + L.plinthMidH * 0.48, s * L.rPlinth * 0.79);
        animGroup.add(stud);
    }
    footGeo.dispose();
    studGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.plinthBaseH + L.plinthMidH - 0.004 * S], [L.rPlinth * 0.66, L.plinthBaseH + L.plinthMidH - 0.004 * S],
        [L.rPlinth * 0.63, L.velvetTopY - 0.004 * S], [L.rPlinth * 0.42, L.velvetTopY + 0.004 * S], [0, L.velvetTopY + 0.006 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('spinel_velvet_cushion', velvetGeo, matVelvet)));
    velvetGeo.dispose();

    const trimCordGeo = new THREE.TorusGeometry(L.rPlinth * 0.66, 0.008 * S, 8, 24);
    trimCordGeo.rotateX(Math.PI * 0.5);
    const trimCord = makeMesh('spinel_velvet_trim_cord', trimCordGeo, matGold);
    trimCord.position.y = L.plinthBaseH + L.plinthMidH + 0.012 * S;
    animGroup.add(trimCord);
    trimCordGeo.dispose();

    const seatCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.velvetTopY - 0.012 * S], [L.rGirdle * 0.44, L.velvetTopY - 0.012 * S],
        [L.rGirdle * 0.56, L.yCulet + L.pavH * 0.34], [L.rGirdle * 0.46, L.yCulet + L.pavH * 0.38],
        [0, L.yCulet + 0.004 * S]
    ], 16), 0.12, 0.24);
    animGroup.add(markNamedPart(makeMesh('spinel_seat_cup', seatCupGeo, matGold)));
    seatCupGeo.dispose();

    const colletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yCulet + L.pavH * 0.22], [L.rGirdle * 0.58, L.yCulet + L.pavH * 0.24],
        [L.rGirdle * 0.60, L.yCulet + L.pavH * 0.34], [L.rGirdle * 0.50, L.yCulet + L.pavH * 0.34],
        [0, L.yCulet + L.pavH * 0.28]
    ], 16), 0.12, 0.24);
    animGroup.add(makeMesh('spinel_collet_ring', colletGeo, matDarkMetal));
    colletGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.3), 0.10, 0.26);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const c = Math.cos(ang), s = Math.sin(ang);
        const yClip = L.yCulet + L.pavH * 0.32;
        const rClip = evalGemOuterR(yClip, ang) + 0.008 * S;
        const clip = makeMesh(`spinel_bezel_clip_${i + 1}`, clipGeo, matGold);
        clip.position.set(c * rClip, yClip, s * rClip);
        clip.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clip);
    }
    clipGeo.dispose();

    const plaqueZ = L.rPlinth * Math.cos(Math.PI / 8) - 0.002 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.034 * S, 0.012 * S, 0.004 * S, 2, 2.3), 0.10, 0.26);
    const frontPlaque = makeMesh('spinel_plaque_front', plaqueGeo, matGold);
    frontPlaque.position.set(0, L.plinthBaseH * 0.48, plaqueZ);
    animGroup.add(frontPlaque);
    mountSurfaceDecal('spinel_hallmark_front', frontPlaque, matHallmark, [0.042 * S, 0.026 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045
    });

    const backPlaque = makeMesh('spinel_plaque_back', plaqueGeo, matGold);
    backPlaque.position.set(0, L.plinthBaseH * 0.48, -plaqueZ);
    animGroup.add(backPlaque);
    mountSurfaceDecal('spinel_hallmark_back', backPlaque, matHallmark, [0.042 * S, 0.026 * S], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045
    });
    plaqueGeo.dispose();

    const yPavMid = L.yCulet + L.pavH * 0.45;
    const yGirdleBot = L.yGirdle - L.girdleH * 0.5;
    const yGirdleTop = L.yGirdle + L.girdleH * 0.5;
    const yCrownMid = yGirdleTop + L.crownH * 0.48;
    const yCrownUpper = yGirdleTop + L.crownH * 0.86;

    const outerGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.yCulet],
        [L.rGirdle * 0.44, yPavMid],
        [L.rGirdle * 0.96, yGirdleBot],
        [L.rGirdle, L.yGirdle - L.girdleH * 0.30],
        [L.rGirdle, L.yGirdle + L.girdleH * 0.30],
        [L.rGirdle * 0.96, yGirdleTop],
        [L.rGirdle * 0.82, yCrownMid],
        [L.rGirdle * 0.62, yCrownUpper],
        [L.rGirdle * 0.52, L.yTop],
        [0, L.yTop]
    ], L.facetSegs, [L.gemScaleX, 1.0, L.gemScaleZ])), 0.16, 0.22);
    animGroup.add(markNamedPart(makeMesh('spinel_outer_shell', outerGemGeo, matSpinelOuter, false)));
    outerGemGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 8, spinAxis: 'y' }
    });
    markNamedPart(corePivot);

    const coreHalfH = L.gemH * 0.31;
    const coreR = L.rGirdle * 0.62;
    const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -coreHalfH],
        [coreR * 0.72, -coreHalfH * 0.35],
        [coreR, 0],
        [coreR * 0.76, coreHalfH * 0.55],
        [coreR * 0.42, coreHalfH],
        [0, coreHalfH]
    ], L.facetSegs, [L.gemScaleX, 1.0, L.gemScaleZ])), 0.14, 0.24);
    const innerCoreMesh = markNamedPart(makeMesh('spinel_inner_core', innerCoreGeo, matSpinelCore, false));
    innerCoreMesh.rotation.y = Math.PI / L.facetSegs;
    corePivot.add(innerCoreMesh);
    innerCoreGeo.dispose();

    const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
    for (const [idx, sx, sy, sz, rotY] of [
        [1, 0.026, 0.022, 0.018, 0.4],
        [2, -0.024, -0.014, 0.020, 1.2],
        [3, 0.016, -0.020, -0.024, 2.1],
        [4, -0.020, 0.026, -0.016, 2.9]
    ]) {
        const shard = makeMesh(`spinel_fire_shard_${idx}`, shardGeo, matSpinelCore, false);
        shard.position.set(sx * S * L.gemScaleX, sy * S, sz * S * L.gemScaleZ);
        shard.rotation.set(0.35, rotY, 0.25);
        corePivot.add(shard);
    }
    shardGeo.dispose();

    if (hasProngSetting) {
        const galleryY = L.yCulet + L.pavH * 0.56;
        const galleryR = L.rGirdle * 0.68;
        const galleryGeo = new THREE.TorusGeometry(galleryR, 0.008 * S, 8, 24);
        galleryGeo.rotateX(Math.PI * 0.5);
        const galleryMesh = markNamedPart(makeMesh('spinel_gallery_ring', galleryGeo, matGold));
        galleryMesh.position.y = galleryY;
        galleryMesh.scale.set(L.gemScaleX, 1.0, L.gemScaleZ);
        animGroup.add(galleryMesh);
        galleryGeo.dispose();

        const prongTipGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (let i = 0; i < L.prongCount; i++) {
            const ang = (i / L.prongCount) * Math.PI * 2 + Math.PI / L.prongCount;
            const c = Math.cos(ang), s = Math.sin(ang);
            const pts = [];
            const yStart = L.velvetTopY - 0.006 * S;
            const yEnd = yGirdleTop + L.crownH * 0.28;
            for (let k = 0; k <= 7; k++) {
                const t = k / 7;
                const y = yStart + t * (yEnd - yStart);
                const clearance = k === 7 ? 0.003 * S : 0.011 * S;
                const r = Math.max(L.rPlinth * 0.44 * (1 - t), evalGemOuterR(y, ang) + clearance);
                pts.push([c * r, y, s * r]);
            }
            const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                pts, [0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 12, 8, { profile: 'd_trim' }
            ), 0.10, 0.26);
            animGroup.add(markNamedPart(makeMesh(`spinel_prong_claw_${i + 1}`, prongGeo, matGold)));
            prongGeo.dispose();

            const tipPt = pts[pts.length - 1];
            const tipBead = makeMesh(`spinel_prong_tip_${i + 1}`, prongTipGeo, matGold);
            tipBead.position.set(tipPt[0], tipPt[1], tipPt[2]);
            animGroup.add(tipBead);
        }
        prongTipGeo.dispose();

        const cabGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const c = Math.cos(ang), s = Math.sin(ang);
            const rCab = galleryR * Math.hypot(c * L.gemScaleX, s * L.gemScaleZ) + 0.006 * S;
            const cab = makeMesh(`spinel_side_cabochon_${i + 1}`, cabGeo, matSpinelAccent);
            cab.position.set(c * rCab, galleryY, s * rCab);
            cab.rotation.y = -ang;
            animGroup.add(cab);
        }
        cabGeo.dispose();

        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.gemCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        markNamedPart(ringPivot);
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.26, 0, -0.16] });

        const haloGeo = new THREE.TorusGeometry(L.rHalo, L.rHaloTube, 8, 32);
        haloGeo.rotateX(Math.PI * 0.5);
        const haloMesh = markNamedPart(makeMesh('spinel_relic_halo', haloGeo, matHalo, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const pip = makeMesh(`spinel_halo_gem_${i + 1}`, pipGeo, matSpinelCore, false);
            pip.position.set(Math.cos(ang) * L.rHalo, 0, Math.sin(ang) * L.rHalo);
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.gemCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_spinel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(plinthBaseMesh, { name: 'col_spinel_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}