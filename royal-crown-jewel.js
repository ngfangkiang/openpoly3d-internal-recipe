// Asset: royal_crown_jewel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sovereign imperial crown jewel relic with faceted hero gemstones, beaded gold circlet,
// optional imperial arches, plush tufted velvet cushion, and rotating apex energy core.

export const meta = {
    id: 'royal_crown_jewel',
    name: 'Royal Crown Jewel',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_relic'],
    sceneTags: ['crown', 'jewel', 'gem', 'royal', 'treasure', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crownHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasRoyalArches: { type: 'boolean', group: 'structure', default: true },
        hasCushionBase: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sovereign Ruby Crown',
            values: { rarity: 'legendary', accentColor: '', crownHeight: 1.0, hasRoyalArches: true, hasCushionBase: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Silver Baronet Circlet',
            values: { rarity: 'rare', accentColor: '', crownHeight: 0.80, hasRoyalArches: false, hasCushionBase: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Imperial Regalia',
            values: { rarity: 'legendary', accentColor: '', crownHeight: 1.22, hasRoyalArches: true, hasCushionBase: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Starlight Astral Jewel',
            values: { rarity: 'epic', accentColor: '#00E5FF', crownHeight: 1.05, hasRoyalArches: true, hasCushionBase: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Amethyst Crown',
            values: { rarity: 'epic', accentColor: '#FF3B6B', crownHeight: 0.92, hasRoyalArches: true, hasCushionBase: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['royal_scepter_relic', 'velvet_treasure_chest', 'imperial_signet_ring', 'gilded_chalice_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crownHeight = clamp(options.crownHeight, 0.80, 1.25, 1.0);
    const hasRoyalArches = options.hasRoyalArches !== undefined ? Boolean(options.hasRoyalArches) : true;
    const hasCushionBase = options.hasCushionBase !== undefined ? Boolean(options.hasCushionBase) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crownHeight, hasRoyalArches, hasCushionBase, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { metal: '#B8C4D0', velvet: '#274C8C', enamel: '#2A3446', gem: '#2F81F7', gemSec: '#64D2FF', pearl: '#F5F0E6' },
        epic: { metal: '#D4A24C', velvet: '#5A2A78', enamel: '#34224A', gem: '#A371F7', gemSec: '#FF6BD6', pearl: '#FFF6E5' },
        legendary: { metal: '#E4B44C', velvet: '#9E1F32', enamel: '#3D1D26', gem: '#E81E4B', gemSec: '#FF9E2C', pearl: '#FFF7E8' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);
    const secGemHex = resolveHex(accentColor, pal.gemSec);

    const cushionH = hasCushionBase ? 0.088 * S : 0;
    const baseY = hasCushionBase ? cushionH - 0.014 * S : 0;
    const circletH = 0.095 * S * crownHeight;
    const rCirclet = 0.148 * S;
    const domeTopY = baseY + circletH + 0.085 * S * crownHeight;
    const archTopY = baseY + circletH + 0.132 * S * crownHeight;
    const apexPedestalH = 0.036 * S;
    const apexY = hasRoyalArches
        ? archTopY + apexPedestalH + 0.044 * S
        : domeTopY + apexPedestalH + 0.036 * S;

    const L = strictLayout({
        S, crownHeight, hasRoyalArches, hasCushionBase,
        cushionW: 0.36 * S, cushionH, baseY,
        rCirclet, circletH, domeTopY, archTopY, apexPedestalH, apexY,
        rGemMain: 0.036 * S, rGemSide: 0.024 * S, rApexGem: 0.042 * S,
        rPearl: 0.011 * S, rTassel: 0.018 * S,
        totalMidY: (apexY + 0.045 * S) * 0.5
    });

    const matGold = makeMat('mat_crown_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_crown_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matEnamel = makeMat('mat_crown_enamel', 'secondary_trim', {
        color: pal.enamel, roughness: 0.54, metalness: 0.14, microKind: 'leather'
    });
    const matPearl = makeMat('mat_crown_pearl', 'primary_surface', {
        color: pal.pearl, roughness: 0.18, metalness: 0.10, clearcoat: 0.45, clearcoatRoughness: 0.16
    });
    const matGemHero = makeMat('mat_crown_jewel', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.16,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.38 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });
    const matGemAccent = makeMat('mat_crown_jewel_sec', 'emissive_core', {
        color: secGemHex, roughness: 0.12, metalness: 0.14,
        emissive: secGemHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: secGemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: secGemHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_royal_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = pal.enamel;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rOuter = i % 2 === 0 ? rad * 0.72 : rad * 0.34;
            const px = cx + Math.cos(a) * rOuter;
            const py = cy + Math.sin(a) * rOuter;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.26, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const gHero = rHex(applied.accentColor, p.gem);
        const gSec = rHex(applied.accentColor, p.gemSec);
        if (matByName.mat_crown_gold) matByName.mat_crown_gold.color.set(p.metal);
        if (matByName.mat_crown_velvet) matByName.mat_crown_velvet.color.set(p.velvet);
        if (matByName.mat_crown_enamel) matByName.mat_crown_enamel.color.set(p.enamel);
        if (matByName.mat_crown_pearl) matByName.mat_crown_pearl.color.set(p.pearl);
        if (matByName.mat_crown_jewel) {
            matByName.mat_crown_jewel.color.set(gHero);
            setDayEmissive(matByName.mat_crown_jewel, gHero, 0.28);
            setNightEmissive(matByName.mat_crown_jewel, gHero, 1.38);
        }
        if (matByName.mat_crown_jewel_sec) {
            matByName.mat_crown_jewel_sec.color.set(gSec);
            setDayEmissive(matByName.mat_crown_jewel_sec, gSec, 0.22);
            setNightEmissive(matByName.mat_crown_jewel_sec, gSec, 1.15);
        }
    });

    if (L.hasCushionBase) {
        const cushionGeo = makeRoundedBox(L.cushionW, L.cushionH, L.cushionW, 0.036 * S, 2, 2.35, 0.94);
        const cushionMesh = markNamedPart(makeMesh('royal_velvet_cushion', cushionGeo, matVelvet));
        cushionMesh.position.set(0, L.cushionH * 0.5, 0);
        animGroup.add(cushionMesh);
        cushionGeo.dispose();

        const cordPts = [];
        const halfC = L.cushionW * 0.49;
        const stepsPerSide = 4;
        for (let i = 0; i < 4; i++) {
            const corners = [[-halfC, -halfC], [halfC, -halfC], [halfC, halfC], [-halfC, halfC]];
            const c0 = corners[i], c1 = corners[(i + 1) % 4];
            for (let k = 0; k < stepsPerSide; k++) {
                const t = k / stepsPerSide;
                const x = c0[0] + (c1[0] - c0[0]) * t;
                const z = c0[1] + (c1[1] - c0[1]) * t;
                const cornerPull = Math.abs(t - 0.5) < 0.01 ? 1.02 : 0.99;
                cordPts.push([x * cornerPull, L.cushionH * 0.46, z * cornerPull]);
            }
        }
        const cordGeo = bakeConvexEdgeHighlight(makeTaperedTube(cordPts, 0.0085 * S, 24, 6, { closed: true }));
        animGroup.add(makeMesh('cushion_gold_piping', cordGeo, matGold));
        cordGeo.dispose();

        const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rTassel * 0.95, 0.004 * S], [L.rTassel * 0.72, 0.030 * S],
            [L.rTassel * 0.42, 0.038 * S], [L.rTassel * 0.65, 0.048 * S], [0, 0.056 * S]
        ], 10));
        for (const [ti, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const tassel = makeMesh(`cushion_tassel_${ti}`, tasselGeo, matGold);
            tassel.position.set(sx * (halfC - 0.004 * S), 0.004 * S, sz * (halfC - 0.004 * S));
            tassel.rotation.set(sz * 0.22, 0, -sx * 0.22);
            animGroup.add(tassel);
        }
        tasselGeo.dispose();
    }

    const circletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseY],
        [L.rCirclet * 0.96, L.baseY],
        [L.rCirclet * 1.04, L.baseY + 0.012 * S],
        [L.rCirclet * 0.98, L.baseY + 0.022 * S],
        [L.rCirclet * 1.00, L.baseY + L.circletH * 0.50],
        [L.rCirclet * 1.06, L.baseY + L.circletH - 0.018 * S],
        [L.rCirclet * 1.10, L.baseY + L.circletH - 0.006 * S],
        [L.rCirclet * 1.02, L.baseY + L.circletH],
        [L.rCirclet * 0.88, L.baseY + L.circletH],
        [L.rCirclet * 0.86, L.baseY + 0.018 * S],
        [0, L.baseY + 0.018 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('crown_gold_circlet', circletGeo, matGold)));
    circletGeo.dispose();

    const enamelBandGeo = makeLatheProfile([
        [L.rCirclet * 0.99, L.baseY + L.circletH * 0.24],
        [L.rCirclet * 1.025, L.baseY + L.circletH * 0.26],
        [L.rCirclet * 1.045, L.baseY + L.circletH * 0.72],
        [L.rCirclet * 1.00, L.baseY + L.circletH * 0.74]
    ], 24);
    animGroup.add(makeMesh('crown_enamel_inlay', enamelBandGeo, matEnamel));
    enamelBandGeo.dispose();

    const velvetCapGeo = makeLatheProfile([
        [0, L.baseY + L.circletH * 0.35],
        [L.rCirclet * 0.85, L.baseY + L.circletH * 0.42],
        [L.rCirclet * 0.93, L.baseY + L.circletH * 0.92],
        [L.rCirclet * 0.78, L.baseY + L.circletH + 0.048 * S * L.crownHeight],
        [L.rCirclet * 0.42, L.domeTopY - 0.008 * S],
        [0, L.domeTopY]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('crown_velvet_dome', velvetCapGeo, matVelvet)));
    velvetCapGeo.dispose();

    const fleurPts = [
        [-0.022 * S, 0], [0.022 * S, 0],
        [0.015 * S, 0.018 * S], [0.032 * S, 0.032 * S],
        [0.016 * S, 0.044 * S], [0, 0.064 * S],
        [-0.016 * S, 0.044 * S], [-0.032 * S, 0.032 * S],
        [-0.015 * S, 0.018 * S]
    ];
    const fleurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fleurPts, 0.012 * S, 0.003 * S, { cornerRadius: 0.003 * S }));
    const pearlGeo = new THREE.SphereGeometry(L.rPearl, 8, 6);

    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) * 0.25;
        const isFront = i === 0;
        const isCardinal = i % 2 === 0;
        const spireScale = isFront ? 1.24 : (isCardinal ? 1.02 : 0.80);
        const spire = makeMesh(`crown_fleur_spire_${i + 1}`, fleurGeo, matGold);
        spire.position.set(
            Math.sin(ang) * L.rCirclet * 1.01,
            L.baseY + L.circletH - 0.008 * S,
            Math.cos(ang) * L.rCirclet * 1.01
        );
        spire.rotation.set(-0.14, ang, 0);
        spire.scale.set(spireScale, spireScale * L.crownHeight, 1.0);
        animGroup.add(spire);

        const tipPearl = makeMesh(`crown_spire_pearl_${i + 1}`, pearlGeo, matPearl);
        const tipR = L.rCirclet * 1.01 + 0.010 * S * spireScale;
        tipPearl.position.set(
            Math.sin(ang) * tipR,
            L.baseY + L.circletH + 0.056 * S * spireScale * L.crownHeight,
            Math.cos(ang) * tipR
        );
        tipPearl.scale.setScalar(isFront ? 1.15 : (isCardinal ? 0.95 : 0.80));
        animGroup.add(tipPearl);
    }
    fleurGeo.dispose();

    const heroGemBase = makeLatheProfile([
        [0, -0.014 * S], [L.rGemMain * 0.58, -0.010 * S],
        [L.rGemMain, 0], [L.rGemMain * 0.68, 0.016 * S], [0, 0.018 * S]
    ], 8);
    const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(heroGemBase), 0.16, 0.52);
    const heroGem = markNamedPart(makeMesh('crown_front_hero_gem', heroGemGeo, matGemHero));
    const frontGemY = L.baseY + L.circletH * 0.52;
    const frontGemZ = L.rCirclet * 1.06;
    heroGem.position.set(0, frontGemY, frontGemZ);
    heroGem.rotation.x = Math.PI * 0.5;
    heroGem.scale.set(1.0, 1.0, 1.18);
    animGroup.add(heroGem);
    heroGemGeo.dispose();

    const heroBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGemMain * 0.84, -0.014 * S], [L.rGemMain * 1.20, -0.010 * S],
        [L.rGemMain * 1.16, 0.008 * S], [L.rGemMain * 0.92, 0.010 * S]
    ], 8));
    const heroBezel = makeMesh('crown_front_gem_bezel', heroBezelGeo, matGold);
    heroBezel.position.set(0, frontGemY, frontGemZ - 0.002 * S);
    heroBezel.rotation.x = Math.PI * 0.5;
    heroBezel.scale.set(1.0, 1.0, 1.18);
    animGroup.add(heroBezel);
    heroBezelGeo.dispose();

    const prongGeo = makeRoundedBox(0.009 * S, 0.009 * S, 0.022 * S, 0.003 * S, 1, 2.2);
    for (let p = 0; p < 4; p++) {
        const pa = (p * 0.5 + 0.25) * Math.PI;
        const prong = makeMesh(`crown_front_prong_${p + 1}`, prongGeo, matGold);
        prong.position.set(
            Math.cos(pa) * L.rGemMain * 0.94,
            frontGemY + Math.sin(pa) * L.rGemMain * 1.10,
            frontGemZ + 0.006 * S
        );
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const sideGemBase = makeLatheProfile([
        [0, -0.010 * S], [L.rGemSide * 0.60, -0.006 * S],
        [L.rGemSide, 0], [L.rGemSide * 0.66, 0.012 * S], [0, 0.014 * S]
    ], 8);
    const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(sideGemBase), 0.14, 0.52);
    const sideBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGemSide * 0.85, -0.010 * S], [L.rGemSide * 1.24, -0.006 * S],
        [L.rGemSide * 1.18, 0.006 * S], [L.rGemSide * 0.92, 0.008 * S]
    ], 8));

    for (const [si, ang] of [[1, Math.PI * 0.5], [2, -Math.PI * 0.5]]) {
        const sx = Math.sin(ang) * L.rCirclet * 1.05;
        const sz = Math.cos(ang) * L.rCirclet * 1.05;
        const sGem = makeMesh(`crown_side_gem_${si}`, sideGemGeo, matGemAccent);
        sGem.position.set(sx, frontGemY, sz);
        sGem.rotation.set(0, ang, 0);
        sGem.rotateX(Math.PI * 0.5);
        animGroup.add(sGem);

        const sBez = makeMesh(`crown_side_bezel_${si}`, sideBezelGeo, matGold);
        sBez.position.set(sx * 0.985, frontGemY, sz * 0.985);
        sBez.rotation.set(0, ang, 0);
        sBez.rotateX(Math.PI * 0.5);
        animGroup.add(sBez);
    }
    sideGemGeo.dispose();
    sideBezelGeo.dispose();

    const rearMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [0.034 * S, -0.008 * S], [0.036 * S, 0.004 * S],
        [0.030 * S, 0.008 * S], [0, 0.008 * S]
    ], 16));
    const rearMedallion = markNamedPart(makeMesh('crown_rear_medallion', rearMedallionGeo, matGold));
    rearMedallion.position.set(0, frontGemY, -L.rCirclet * 1.05);
    rearMedallion.rotation.x = -Math.PI * 0.5;
    animGroup.add(rearMedallion);
    rearMedallionGeo.dispose();

    mountSurfaceDecal('crown_rear_crest_decal', rearMedallion, matCrestDecal, [0.054 * S, 0.054 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`crown_band_pearl_${i + 1}`, pearlGeo, matPearl);
        stud.position.set(
            Math.sin(ang) * L.rCirclet * 1.045,
            frontGemY,
            Math.cos(ang) * L.rCirclet * 1.045
        );
        stud.scale.setScalar(1.05);
        animGroup.add(stud);
    }

    if (L.hasRoyalArches) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const sA = Math.sin(ang), cA = Math.cos(ang);
            const archPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const r = L.rCirclet * 0.96 * Math.cos(t * Math.PI * 0.48) + 0.012 * S * Math.sin(t * Math.PI);
                const y = L.baseY + L.circletH * 0.88 + (L.archTopY - (L.baseY + L.circletH * 0.88)) * Math.sin(t * Math.PI * 0.5) + 0.016 * S * Math.sin(t * Math.PI);
                archPts.push([sA * r, y, cA * r]);
            }
            const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, [0.014 * S, 0.012 * S, 0.010 * S], 14, 6, {
                profile: 'strap', aspect: 0.52, normalHint: [0, 1, 0]
            }));
            animGroup.add(makeMesh(`crown_imperial_arch_${i + 1}`, archGeo, matGold));
            archGeo.dispose();

            for (let pk = 1; pk <= 3; pk++) {
                const idx = pk * 2;
                const pt = archPts[idx];
                const archPearl = makeMesh(`crown_arch_pearl_${i + 1}_${pk}`, pearlGeo, matPearl);
                archPearl.position.set(pt[0] * 1.04, pt[1] + 0.008 * S, pt[2] * 1.04);
                archPearl.scale.setScalar(0.76);
                animGroup.add(archPearl);
            }
        }
    }
    pearlGeo.dispose();

    const pedBaseY = L.hasRoyalArches ? L.archTopY - 0.010 * S : L.domeTopY - 0.010 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, pedBaseY], [0.044 * S, pedBaseY], [0.036 * S, pedBaseY + 0.014 * S],
        [0.022 * S, pedBaseY + 0.026 * S], [0.038 * S, pedBaseY + L.apexPedestalH + 0.006 * S],
        [0.026 * S, pedBaseY + L.apexPedestalH + 0.010 * S], [0, pedBaseY + L.apexPedestalH]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('crown_apex_chalice', pedGeo, matGold)));
    pedGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.apexY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    });

    const apexGemBase = makeLatheProfile([
        [0, -L.rApexGem * 1.05],
        [L.rApexGem * 0.72, -L.rApexGem * 0.45],
        [L.rApexGem, 0],
        [L.rApexGem * 0.74, L.rApexGem * 0.58],
        [0, L.rApexGem * 1.18]
    ], 8);
    const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(apexGemBase), 0.18, 0.50);
    corePivot.add(markNamedPart(makeMesh('sovereign_apex_jewel', apexGemGeo, matGemHero)));
    apexGemGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        collarPts.push([Math.cos(a) * (L.rApexGem * 1.04), 0, Math.sin(a) * (L.rApexGem * 1.04)]);
    }
    const collarGeo = bakeConvexEdgeHighlight(makeTaperedTube(collarPts, 0.0055 * S, 16, 6, { closed: true }));
    corePivot.add(makeMesh('sovereign_jewel_band', collarGeo, matGold));
    collarGeo.dispose();

    const finialCrossV = makeRoundedBox(0.012 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const finialV = makeMesh('sovereign_finial_cross_v', finialCrossV, matGold);
    finialV.position.set(0, L.rApexGem * 1.18 + 0.016 * S, 0);
    corePivot.add(finialV);
    finialCrossV.dispose();

    const finialCrossH = makeRoundedBox(0.032 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const finialH = makeMesh('sovereign_finial_cross_h', finialCrossH, matGold);
    finialH.position.set(0, L.rApexGem * 1.18 + 0.022 * S, 0);
    corePivot.add(finialH);
    finialCrossH.dispose();

    addSocket('pickup_center', animGroup, [0, L.totalMidY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_crown_jewel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}