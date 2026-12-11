// Asset: healing_aura_obelisk | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'healing_aura_obelisk',
    name: 'Healing Aura Obelisk',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'healing_beacon', 'night_beacon'],
    sceneTags: ['vfx', 'healing', 'aura', 'obelisk', 'rune', 'shrine', 'magic', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_sanctuary', options: ['emerald_sanctuary', 'celestial_gold', 'lotus_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        obeliskHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        shardCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasAuraPillar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Sanctuary Obelisk', values: { colorway: 'emerald_sanctuary', accentColor: '', radius: 1.0, obeliskHeight: 1.0, shardCount: 4, hasAuraPillar: true, nightMode: false } },
        compact_min: { label: 'Compact Field Totem', values: { colorway: 'celestial_gold', accentColor: '', radius: 0.8, obeliskHeight: 0.8, shardCount: 2, hasAuraPillar: false, nightMode: false } },
        grand_max: { label: 'Grand Revival Monolith', values: { colorway: 'emerald_sanctuary', accentColor: '', radius: 1.3, obeliskHeight: 1.3, shardCount: 6, hasAuraPillar: true, nightMode: false } },
        night_or_state: { label: 'Night Sanctuary Surge', values: { colorway: 'emerald_sanctuary', accentColor: '#38F2A6', radius: 1.1, obeliskHeight: 1.0, shardCount: 4, hasAuraPillar: true, nightMode: true } },
        alt_silhouette: { label: 'Lotus Blossom Shrine', values: { colorway: 'lotus_rose', accentColor: '#FF7EB6', radius: 1.2, obeliskHeight: 0.9, shardCount: 6, hasAuraPillar: false, nightMode: false } }
    },
    relatedAssets: ['mana_leyline_pylon', 'sanctuary_healing_fountain', 'holy_ward_barrier_rune', 'arcane_revive_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_sanctuary', 'celestial_gold', 'lotus_rose'], 'emerald_sanctuary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.8, 1.3, 1.0);
    const obeliskHeight = clamp(options.obeliskHeight, 0.8, 1.3, 1.0);
    const shardCount = clampInt(options.shardCount, 2, 6, 4);
    const hasAuraPillar = options.hasAuraPillar !== undefined ? Boolean(options.hasAuraPillar) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, obeliskHeight, shardCount, hasAuraPillar, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        emerald_sanctuary: {
            ramp: ['#FFFFFF', '#B8FFD9', '#2AD68B', '#0B4D36'],
            glow: '#38F2A6',
            stone: '#7E8A8F',
            stoneTrim: '#59656D',
            brass: '#D4A24C',
            moss: '#4E9A51',
            backing: '#152024'
        },
        celestial_gold: {
            ramp: ['#FFFFFF', '#FFF3B0', '#F5B041', '#5E3A08'],
            glow: '#FFBE3B',
            stone: '#8B877E',
            stoneTrim: '#635D53',
            brass: '#E0B25A',
            moss: '#6D8C4A',
            backing: '#1F1B14'
        },
        lotus_rose: {
            ramp: ['#FFFFFF', '#FFD1E6', '#F45CA3', '#521134'],
            glow: '#FF7EB6',
            stone: '#887F8C',
            stoneTrim: '#615766',
            brass: '#D9A66C',
            moss: '#488A6B',
            backing: '#1E1520'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_sanctuary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = radius;
    const H = obeliskHeight;
    const L = strictLayout({
        S,
        H,
        rOuter: 1.02 * S,
        rInner: 0.56 * S,
        rBacking: 1.06 * S,
        backingH: 0.014,
        plinthBotH: 0.13 * H,
        plinthTopH: 0.11 * H,
        rPlinthBot: 0.44 * S,
        rPlinthTop: 0.34 * S,
        shaftW: 0.38 * S,
        shaftH: 1.12 * H,
        shaftTaper: 0.74,
        collarH: 0.085 * H,
        capH: 0.24 * H,
        rCap: 0.20 * S,
        bayW: 0.21 * S,
        bayH: 0.58 * H,
        bayD: 0.044 * S,
        bayRecessD: 0.014 * S,
        coreY: (0.24 + 1.12 + 0.24) * H + 0.24 * S,
        rCore: 0.16 * S,
        midRingY: (0.24 + 0.62) * H,
        vortexH: (0.24 + 1.12 + 0.36) * H,
        rVortexBot: 0.48 * S,
        rVortexTop: 0.78 * S,
        rShardOrbit: 0.84 * S,
        rHaloArc: 0.44 * S
    });

    const plinthBotY = L.backingH;
    const plinthTopY = plinthBotY + L.plinthBotH;
    const shaftBaseY = plinthTopY + L.plinthTopH - 0.025 * H;
    const shaftTopY = shaftBaseY + L.shaftH;
    const capBaseY = shaftTopY - 0.015 * H;
    const bayCenterY = shaftBaseY + L.shaftH * 0.50;
    const shaftHalfAtBay = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * 0.50);

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texAura = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04
    });
    const matStone = makeMat('mat_obelisk_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStoneTrim = makeMat('mat_obelisk_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.80, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_obelisk_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matMoss = makeMat('mat_obelisk_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAuraMask = makeMat('mat_vfx_aura_mask', 'emissive_core', {
        color: '#FFFFFF', map: texAura, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHealingDecal = makeCanvasDecal('mat_healing_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.roundRect(w * 0.12, h * 0.08, w * 0.76, h * 0.84, w * 0.12);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        const barW = w * 0.18;
        const barL = w * 0.50;
        ctx.beginPath();
        ctx.roundRect(cx - barW * 0.5, cy - barL * 0.5 - h * 0.08, barW, barL, barW * 0.32);
        ctx.roundRect(cx - barL * 0.5, cy - barW * 0.5 - h * 0.08, barL, barW, barW * 0.32);
        ctx.fill();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.08, w * 0.31, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = glowHex;
        for (let k = -1; k <= 1; k++) {
            ctx.beginPath();
            ctx.arc(cx + k * w * 0.18, h * 0.78, w * 0.045, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        width: 256, height: 512, roughness: 0.25, metalness: 0.05, alphaTest: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0, -1.1], pulseHz: 1.5, pulseAmpRange: [0.75, 1.3] };
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: fxPreset.pulseHz, pulseAmpRange: fxPreset.pulseAmpRange });
    registerMaterialEffect(matAuraMask, { scrollUV: [0, -1.15], pulseHz: fxPreset.pulseHz * 1.15, pulseAmpRange: [0.72, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_sanctuary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_backing) matByName.mat_vfx_backing.color.set(p.backing);
        if (matByName.mat_obelisk_stone) matByName.mat_obelisk_stone.color.set(p.stone);
        if (matByName.mat_obelisk_trim) matByName.mat_obelisk_trim.color.set(p.stoneTrim);
        if (matByName.mat_obelisk_brass) matByName.mat_obelisk_brass.color.set(p.brass);
        if (matByName.mat_obelisk_moss) matByName.mat_obelisk_moss.color.set(p.moss);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.85, 1.65],
            ['mat_vfx_glyph_mask', 0.78, 1.55],
            ['mat_vfx_aura_mask', 0.72, 1.48],
            ['mat_vfx_core_solid', 0.95, 1.85],
            ['mat_vfx_halo_blend', 0.65, 1.35],
            ['mat_healing_emblem', 0.80, 1.55]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const makeOctagonPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    const backingGeo = makeLatheProfile([
        [0, 0], [L.rBacking, 0], [L.rBacking, L.backingH],
        [L.rInner * 0.55, L.backingH], [0, L.backingH * 0.72]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const obeliskGroup = markNamedPart(makeGroup('obelisk_monolith'));
    animGroup.add(obeliskGroup);

    const plinthBotGeo = makeBeveledExtrude(makeOctagonPts(L.rPlinthBot), L.plinthBotH, 0.018 * S, {
        axis: 'y', bevelSegments: 2, cornerRadius: 0.02 * S
    });
    const plinthBot = markNamedPart(makeMesh('obelisk_plinth_lower', plinthBotGeo, matStoneTrim));
    plinthBot.position.set(0, plinthBotY + L.plinthBotH * 0.5, 0);
    obeliskGroup.add(plinthBot);
    plinthBotGeo.dispose();

    const plinthTopGeo = makeBeveledExtrude(makeOctagonPts(L.rPlinthTop), L.plinthTopH, 0.016 * S, {
        axis: 'y', bevelSegments: 2, cornerRadius: 0.018 * S
    });
    const plinthTop = makeMesh('obelisk_plinth_upper', plinthTopGeo, matStone);
    plinthTop.position.set(0, plinthTopY + L.plinthTopH * 0.5, 0);
    obeliskGroup.add(plinthTop);
    plinthTopGeo.dispose();

    const claspGeo = makeRoundedBox(0.08 * S, L.plinthBotH * 0.85, 0.06 * S, 0.012 * S, { segments: 2, smoothness: 2.2 });
    for (let c = 0; c < 4; c++) {
        const ca = (c / 4) * Math.PI * 2 + Math.PI / 4;
        const clasp = makeMesh(`obelisk_plinth_clasp_${c + 1}`, claspGeo, matBrass);
        clasp.position.set(Math.cos(ca) * (L.rPlinthBot - 0.018 * S), plinthBotY + L.plinthBotH * 0.48, Math.sin(ca) * (L.rPlinthBot - 0.018 * S));
        clasp.rotation.y = -ca + Math.PI * 0.5;
        obeliskGroup.add(clasp);
    }
    claspGeo.dispose();

    const shaftGeo = makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.032 * S, {
        segments: 3, smoothness: 2.35, taper: L.shaftTaper, taperAnchor: 'bottom'
    });
    const shaft = markNamedPart(makeMesh('obelisk_shaft', shaftGeo, matStone));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    obeliskGroup.add(shaft);
    shaftGeo.dispose();

    const collarBotGeo = makeRoundedBox(L.shaftW * 1.08, L.collarH, L.shaftW * 1.08, 0.022 * S, { segments: 2, smoothness: 2.2 });
    const collarBot = makeMesh('obelisk_collar_lower', collarBotGeo, matBrass);
    collarBot.position.set(0, shaftBaseY + L.collarH * 0.72, 0);
    obeliskGroup.add(collarBot);
    collarBotGeo.dispose();

    const collarTopGeo = makeRoundedBox(L.shaftW * L.shaftTaper * 1.14, L.collarH * 1.15, L.shaftW * L.shaftTaper * 1.14, 0.020 * S, { segments: 2, smoothness: 2.2 });
    const collarTop = makeMesh('obelisk_collar_upper', collarTopGeo, matBrass);
    collarTop.position.set(0, shaftTopY - L.collarH * 0.35, 0);
    obeliskGroup.add(collarTop);
    collarTopGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rCap, 0], [L.rCap * 0.96, 0.035 * H], [L.rCap * 0.14, L.capH], [0, L.capH]
    ], 4)));
    const capstone = markNamedPart(makeMesh('obelisk_capstone', capGeo, matStoneTrim));
    capstone.position.set(0, capBaseY, 0);
    capstone.rotation.y = Math.PI * 0.25;
    obeliskGroup.add(capstone);
    capGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.034 * S, 0.055 * H], [0.014 * S, 0.12 * H], [0, 0.14 * H]
    ], 8);
    for (let f = 0; f < 4; f++) {
        const fa = (f / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rFin = L.shaftW * L.shaftTaper * 0.56;
        const finial = makeMesh(`obelisk_crown_finial_${f + 1}`, finialGeo, matBrass);
        finial.position.set(Math.cos(fa) * rFin, shaftTopY - 0.01 * H, Math.sin(fa) * rFin);
        obeliskGroup.add(finial);
    }
    finialGeo.dispose();

    const baySpecs = [
        { tag: 'front', face: '+z', pos: [0, bayCenterY, shaftHalfAtBay + 0.012 * S], size: [L.bayW, L.bayH, L.bayD], hasDecal: true },
        { tag: 'back', face: '-z', pos: [0, bayCenterY, -(shaftHalfAtBay + 0.012 * S)], size: [L.bayW, L.bayH, L.bayD], hasDecal: true },
        { tag: 'left', face: '+x', pos: [shaftHalfAtBay + 0.012 * S, bayCenterY, 0], size: [L.bayD, L.bayH, L.bayW], hasDecal: false },
        { tag: 'right', face: '-x', pos: [-(shaftHalfAtBay + 0.012 * S), bayCenterY, 0], size: [L.bayD, L.bayH, L.bayW], hasDecal: false }
    ];
    for (const b of baySpecs) {
        const bayGeo = makeRecessedPanel(b.size[0], b.size[1], b.size[2], 0.028 * S, L.bayRecessD, 0.008 * S, { upAxis: b.face });
        const bayMesh = makeMesh(`obelisk_rune_bay_${b.tag}`, bayGeo, matStoneTrim);
        bayMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
        obeliskGroup.add(bayMesh);
        bayGeo.dispose();

        if (b.hasDecal) {
            const sgn = b.face === '+z' ? 1 : -1;
            const tabGeo = makeRoundedBox(L.bayW - 0.056 * S, L.bayH - 0.056 * S, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.0 });
            const tabMesh = makeMesh(`obelisk_emblem_tablet_${b.tag}`, tabGeo, matBacking);
            tabMesh.position.set(0, bayCenterY, sgn * (shaftHalfAtBay + 0.012 * S + L.bayD * 0.5 - L.bayRecessD + 0.004 * S));
            obeliskGroup.add(tabMesh);
            tabGeo.dispose();
            mountSurfaceDecal(`obelisk_emblem_decal_${b.tag}`, tabMesh, matHealingDecal, [L.bayW * 0.72, L.bayH * 0.78], {
                face: b.face, surfaceOffset: 0.0045, conformToSurface: 'auto', parent: obeliskGroup
            });
        }
    }

    const vinePts = [
        [L.rPlinthTop * 0.72, plinthTopY + 0.02 * H, L.rPlinthTop * 0.45],
        [L.shaftW * 0.54, shaftBaseY + L.shaftH * 0.16, L.shaftW * 0.42],
        [L.shaftW * 0.52, shaftBaseY + L.shaftH * 0.34, L.shaftW * 0.08],
        [L.shaftW * 0.46, shaftBaseY + L.shaftH * 0.54, -L.shaftW * 0.36]
    ];
    const vineGeo = makeTaperedTube(vinePts, [0.028 * S, 0.024 * S, 0.018 * S, 0.010 * S], 18, 8);
    const vineMesh = makeMesh('obelisk_healing_vine', vineGeo, matMoss);
    obeliskGroup.add(vineMesh);
    vineGeo.dispose();

    for (let m = 0; m < 2; m++) {
        const mossGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.15, seed: 41 + m * 13 });
        const mossM = makeMesh(`obelisk_moss_tuft_${m + 1}`, mossGeo, matMoss);
        mossM.position.set(
            (m === 0 ? 0.24 : -0.22) * S,
            (m === 0 ? plinthTopY + L.plinthTopH : plinthBotY + L.plinthBotH) - 0.008 * H,
            (m === 0 ? 0.18 : -0.26) * S
        );
        mossM.rotation.y = (rand() - 0.5) * 0.8;
        obeliskGroup.add(mossM);
        mossGeo.dispose();
    }

    const censerArmPts = [
        [-L.shaftW * L.shaftTaper * 0.42, shaftTopY - 0.05 * H, -L.shaftW * L.shaftTaper * 0.28],
        [-L.shaftW * 0.66, shaftTopY + 0.04 * H, -L.shaftW * 0.42],
        [-L.shaftW * 0.82, shaftTopY - 0.02 * H, -L.shaftW * 0.48]
    ];
    const censerArmGeo = makeTaperedTube(censerArmPts, [0.022 * S, 0.016 * S, 0.012 * S], 12, 8);
    const censerArm = makeMesh('obelisk_censer_arm', censerArmGeo, matBrass);
    obeliskGroup.add(censerArm);
    censerArmGeo.dispose();

    const censerBellGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0.02 * H], [0.052 * S, 0.075 * H], [0.024 * S, 0.115 * H], [0, 0.125 * H]
    ], 10);
    const censerBell = makeMesh('obelisk_censer_lantern', censerBellGeo, matBrass);
    censerBell.position.set(-L.shaftW * 0.82, shaftTopY - 0.145 * H, -L.shaftW * 0.48);
    obeliskGroup.add(censerBell);
    censerBellGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.78, L.rOuter, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * S, 0)));
    const shardBandGeo = makeLatheProfile([
        [0.068 * S, -0.016 * S], [0.095 * S, -0.016 * S], [0.095 * S, 0.016 * S], [0.068 * S, 0.016 * S]
    ], 8);
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2 + Math.PI * 0.12;
        const shY = (0.34 + (i % 2) * 0.28) * H;
        const sh = makeMesh(`vfx_rune_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(Math.cos(ang) * L.rShardOrbit, shY, Math.sin(ang) * L.rShardOrbit);
        sh.scale.set(0.85, 1.55, 0.85);
        sh.rotation.set(0.18 * (i % 2 === 0 ? 1 : -1), ang, 0.14);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);

        const band = makeMesh(`vfx_shard_band_${i + 1}`, shardBandGeo, matBrass);
        band.position.copy(sh.position);
        band.rotation.copy(sh.rotation);
        band.userData.allowFloat = true;
        ringOuterPivot.add(band);
    }
    shardGeo.dispose();
    shardBandGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.midRingY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.8 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.86, L.rInner * 1.14, 0.14 * H, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (hasAuraPillar) {
        const vortexGeo = makeErodedVortexGeo(L.rVortexBot, L.rVortexTop, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.15, waistPinch: 0.22
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_healing_aura_vortex', vortexGeo, matAuraMask, false));
        vortexMesh.position.set(0, 0.04 - L.midRingY, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let hIdx = 0; hIdx < 2; hIdx++) {
            const pts = [];
            const startA = hIdx * Math.PI + 0.25;
            for (let s = 0; s <= 10; s++) {
                const a = startA + (s / 10) * (Math.PI * 0.72);
                pts.push([Math.cos(a) * L.rHaloArc, (hIdx === 0 ? 0.18 : -0.16) * H, Math.sin(a) * L.rHaloArc]);
            }
            const haloGeo = makeTaperedTube(pts, [0.008 * S, 0.018 * S, 0.008 * S], 14, 6);
            const haloArc = makeMesh(`vfx_brass_halo_arc_${hIdx + 1}`, haloGeo, matBrass);
            haloArc.userData.allowFloat = true;
            ringInnerPivot.add(haloArc);
            haloGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.85 }
    }));
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y']
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.82, 1.48, 0.82);
    const shellPair = makeVolumetricShellPair('vfx_healing_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    coreGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0));
    for (let k = 0; k < 4; k++) {
        const ka = (k / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_healing_mote_${k + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ka) * 0.30 * S, (k % 2 === 0 ? 0.12 : -0.10) * S, Math.sin(ka) * 0.30 * S);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('aura_beacon_top', floatPivot, [0, L.rCore * 1.55, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(obeliskGroup, { name: 'col_obelisk_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backing, { name: 'col_aura_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}