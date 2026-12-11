// Asset: stamina_potion | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Sub-Category: alchemical_vessel
// Plump vinyl-chibi stamina elixir flask with opaque glowing brew, rising bubbles, energy core, leather-brass harness, and hanging emblem tag.

export const meta = {
    id: 'stamina_potion',
    name: 'Stamina Potion',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'stamina_restore'],
    sceneTags: ['potion', 'stamina', 'elixir', 'flask', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.45, max: 0.90, step: 0.05 },
        hasLeatherHarness: { type: 'boolean', group: 'structure', default: true },
        hasStaminaTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Vigor Flask',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.76, hasLeatherHarness: true, hasStaminaTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Stamina Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.45, hasLeatherHarness: false, hasStaminaTag: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Surge Elixir',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, hasLeatherHarness: true, hasStaminaTag: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Night Surge',
            values: { rarity: 'epic', accentColor: '#76FF03', fillRatio: 0.80, hasLeatherHarness: true, hasStaminaTag: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Solar Draught',
            values: { rarity: 'legendary', accentColor: '#FFD600', fillRatio: 0.65, hasLeatherHarness: false, hasStaminaTag: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['health_potion', 'mana_potion', 'alchemist_satchel', 'wooden_potion_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.76);
    const hasLeatherHarness = options.hasLeatherHarness !== undefined ? Boolean(options.hasLeatherHarness) : true;
    const hasStaminaTag = options.hasStaminaTag !== undefined ? Boolean(options.hasStaminaTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasLeatherHarness, hasStaminaTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { liquid: '#2ECC71', meniscus: '#A6F7B8', core: '#D4FF66', metal: '#A8B6C4', leather: '#5E4029', cork: '#9C6B3F', wax: '#2B7A4B' },
        epic: { liquid: '#39D353', meniscus: '#C4FF8A', core: '#EEFF41', metal: '#D4A24C', leather: '#5A3A22', cork: '#8B5A32', wax: '#C93B4B' },
        legendary: { liquid: '#8CE82E', meniscus: '#F0FF8C', core: '#FFF176', metal: '#E6B84C', leather: '#472B18', cork: '#7A4A28', wax: '#D97706' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);

    const L = strictLayout({
        S,
        rBase: 0.090 * S,
        rBelly: 0.142 * S,
        rNeck: 0.044 * S,
        bodyH: 0.275 * S,
        neckH: 0.098 * S,
        corkH: 0.062 * S,
        tagW: 0.058 * S,
        tagH: 0.076 * S,
        tagThick: 0.010 * S,
        rCore: 0.026 * S,
        hasLeatherHarness,
        hasStaminaTag
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        return L.rNeck + (L.rBelly - L.rNeck) * Math.pow(Math.sin(u * Math.PI), 0.78) + (1 - u) * (1 - u) * (L.rBase - L.rNeck);
    };

    let maxOuterR = L.rBelly;
    for (let i = 0; i <= 24; i++) {
        const rSample = evalOuterR((i / 24) * L.bodyH);
        if (rSample > maxOuterR) maxOuterR = rSample;
    }

    const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
        color: '#E0F7FA', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_potion_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.04,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.32,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_potion_meniscus', 'emissive_core', {
        color: pal.meniscus, roughness: 0.22, metalness: 0.02,
        emissive: pal.meniscus, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: pal.meniscus, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.meniscus, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCore = makeMat('mat_potion_core', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.55,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matMetal = makeMat('mat_potion_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_potion_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matCork = makeMat('mat_potion_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matParchment = makeMat('mat_potion_parchment', 'cloth_accent', {
        color: '#F3E5C8', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_potion_wax', 'cloth_accent', {
        color: pal.wax, roughness: 0.38, metalness: 0.04
    });

    const matTagDecal = makeCanvasDecal('mat_potion_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);

        ctx.fillStyle = '#2E7D32';
        ctx.beginPath();
        ctx.moveTo(w * 0.56, h * 0.18);
        ctx.lineTo(w * 0.30, h * 0.52);
        ctx.lineTo(w * 0.48, h * 0.52);
        ctx.lineTo(w * 0.42, h * 0.76);
        ctx.lineTo(w * 0.70, h * 0.42);
        ctx.lineTo(w * 0.52, h * 0.42);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = '#4A2E16';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STAMINA', w * 0.5, h * 0.88, w - 40);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_potion_metal) matByName.mat_potion_metal.color.set(p.metal);
        if (matByName.mat_potion_leather) matByName.mat_potion_leather.color.set(p.leather);
        if (matByName.mat_potion_cork) matByName.mat_potion_cork.color.set(p.cork);
        if (matByName.mat_potion_wax) matByName.mat_potion_wax.color.set(p.wax);
        if (matByName.mat_potion_liquid) {
            matByName.mat_potion_liquid.color.set(g);
            setDayEmissive(matByName.mat_potion_liquid, g, 0.32);
            setNightEmissive(matByName.mat_potion_liquid, g, 1.35);
        }
        if (matByName.mat_potion_meniscus) {
            matByName.mat_potion_meniscus.color.set(p.meniscus);
            setDayEmissive(matByName.mat_potion_meniscus, p.meniscus, 0.45);
            setNightEmissive(matByName.mat_potion_meniscus, p.meniscus, 1.45);
        }
        if (matByName.mat_potion_core) {
            matByName.mat_potion_core.color.set(p.core);
            setDayEmissive(matByName.mat_potion_core, p.core, 0.55);
            setNightEmissive(matByName.mat_potion_core, p.core, 1.65);
        }
    });

    const glassPts = [[0, 0]];
    for (let i = 0; i <= 12; i++) {
        const y = (i / 12) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck, L.bodyH + L.neckH * 0.78],
        [L.rNeck * 1.28, L.bodyH + L.neckH],
        [L.rNeck * 0.86, L.bodyH + L.neckH],
        [L.rNeck * 0.86, L.bodyH + L.neckH * 0.55]
    );
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('potion_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqBotY = 0.015 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.030 * S) * fillRatio;
    const liqPts = [[0, liqBotY]];
    for (let i = 0; i <= 10; i++) {
        const y = liqBotY + (i / 10) * (liqTopY - liqBotY);
        liqPts.push([evalOuterR(y) * 0.86, y]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('potion_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopY) * 0.86;
    const meniscusGeo = makeLatheProfile([
        [0, liqTopY - 0.002 * S],
        [rMeniscus * 0.98, liqTopY - 0.002 * S],
        [rMeniscus * 1.01, liqTopY + 0.006 * S],
        [rMeniscus * 0.72, liqTopY + 0.009 * S],
        [0, liqTopY + 0.004 * S]
    ], 16);
    animGroup.add(makeMesh('potion_liquid_meniscus', meniscusGeo, matMeniscus, false));
    meniscusGeo.dispose();

    const coreY = liqBotY + (liqTopY - liqBotY) * 0.52;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: (roleProfile && roleProfile.idleMotion && roleProfile.idleMotion.spinRpm) ? roleProfile.idleMotion.spinRpm : 24,
            spinAxis: 'y',
            bobAmpMeters: 0.006 * S,
            bobHz: 1.2
        }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.82, 1.45, 0.82);
    corePivot.add(markNamedPart(makeMesh('potion_energy_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.036, 0.30, 0.028, 1.05],
        [2, -0.042, 0.54, -0.022, 0.85],
        [3, 0.022, 0.74, -0.032, 0.75],
        [4, -0.026, 0.24, 0.036, 0.92]
    ]) {
        const by = liqBotY + (liqTopY - liqBotY) * byFrac;
        const maxBubR = evalOuterR(by) * 0.65;
        const dXZ = Math.hypot(bx * S, bz * S);
        const clampK = dXZ > maxBubR ? maxBubR / dXZ : 1;
        const bub = makeMesh(`potion_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(bx * S * clampK, Math.min(liqTopY - 0.015 * S, by), bz * S * clampK);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const basePadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.92, 0], [L.rBase * 0.98, 0.012 * S], [L.rBase * 0.84, 0.014 * S], [0, 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('potion_base_cushion', basePadGeo, matMetal));
    basePadGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.46],
        [L.rNeck * 0.80, L.bodyH + L.neckH * 0.46],
        [L.rNeck * 1.08, L.bodyH + L.neckH + L.corkH],
        [L.rNeck * 0.94, L.bodyH + L.neckH + L.corkH + 0.008 * S],
        [0, L.bodyH + L.neckH + L.corkH + 0.008 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('potion_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + L.neckH + L.corkH + 0.004 * S],
        [L.rNeck * 0.82, L.bodyH + L.neckH + L.corkH + 0.004 * S],
        [L.rNeck * 0.68, L.bodyH + L.neckH + L.corkH + 0.020 * S],
        [0, L.bodyH + L.neckH + L.corkH + 0.022 * S]
    ], 12));
    animGroup.add(makeMesh('potion_cork_brass_cap', corkCapGeo, matMetal));
    corkCapGeo.dispose();

    const corkFinialGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
    const corkFinial = makeMesh('potion_cork_ring', corkFinialGeo, matMetal);
    corkFinial.position.set(0, L.bodyH + L.neckH + L.corkH + 0.032 * S, 0);
    animGroup.add(corkFinial);
    corkFinialGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.008 * S],
        [L.rNeck * 1.28, L.bodyH + 0.014 * S],
        [L.rNeck * 1.28, L.bodyH + 0.044 * S],
        [L.rNeck * 0.96, L.bodyH + 0.050 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('potion_neck_collar', neckCollarGeo, matMetal)));
    neckCollarGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.012 * S],
        [L.rNeck * 1.34, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.34, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('potion_lip_rim', lipRingGeo, matMetal));
    lipRingGeo.dispose();

    const cordWrapGeo = wrapRibbonOnSurface(L.rNeck * 1.04, L.bodyH + 0.048 * S, L.bodyH + L.neckH - 0.016 * S, {
        turns: 2.5, samples: 36, thickness: 0.005 * S, width: 0.007 * S, embed: 0.001 * S, profile: 'round'
    });
    animGroup.add(makeMesh('potion_collar_cord', cordWrapGeo, matParchment));
    cordWrapGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`potion_collar_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rNeck * 1.26, L.bodyH + 0.029 * S, Math.sin(a) * L.rNeck * 1.26);
        animGroup.add(stud);
    }
    studGeo.dispose();

    if (L.hasLeatherHarness) {
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBase * 1.08, 0], [L.rBase * 1.14, 0.026 * S],
            [L.rBase * 0.96, 0.026 * S], [0, 0.012 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('potion_foot_ring', footRingGeo, matMetal)));
        footRingGeo.dispose();

        const bandY0 = L.bodyH * 0.34;
        const bandY1 = L.bodyH * 0.54;
        const bandPts = [];
        for (let k = 0; k <= 5; k++) {
            const y = bandY0 + (k / 5) * (bandY1 - bandY0);
            bandPts.push([evalOuterR(y) + 0.011 * S, y]);
        }
        for (let k = 5; k >= 0; k--) {
            const y = bandY0 + (k / 5) * (bandY1 - bandY0);
            bandPts.push([evalOuterR(y) + 0.003 * S, y]);
        }
        bandPts.push(bandPts[0]);
        const leatherBandGeo = makeLatheProfile(bandPts, 20);
        animGroup.add(markNamedPart(makeMesh('potion_leather_band', leatherBandGeo, matLeather)));
        leatherBandGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.016 * S + (k / 8) * (L.bodyH + 0.008 * S);
                const r = (y <= L.bodyH ? evalOuterR(y) : L.rNeck * 1.08) + 0.010 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`potion_harness_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();
        }

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.032 * S, 0.004 * S, 2, 2.3));
        const rBuckle = evalOuterR(L.bodyH * 0.44) + 0.013 * S;
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const buckle = makeMesh(`potion_buckle_${tag}`, buckleGeo, matMetal);
            buckle.position.set(sgn * rBuckle, L.bodyH * 0.44, 0);
            animGroup.add(buckle);
        }
        buckleGeo.dispose();

        const backSealGeo = new THREE.CylinderGeometry(0.022 * S, 0.025 * S, 0.010 * S, 12);
        backSealGeo.rotateX(Math.PI * 0.5);
        const backSeal = makeMesh('potion_back_wax_seal', backSealGeo, matWax);
        backSeal.position.set(0, L.bodyH * 0.44, -(evalOuterR(L.bodyH * 0.44) + 0.013 * S));
        animGroup.add(backSeal);
        backSealGeo.dispose();
    }

    if (L.hasStaminaTag) {
        const tagCenterY = L.bodyH * 0.58;
        const tagZ = maxOuterR + 0.018 * S;
        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagThick, 0.004 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('potion_tag_board', tagGeo, matParchment));
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('potion_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.86, L.tagH * 0.84], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        const cordPts = [
            [0, L.bodyH + 0.028 * S, L.rNeck * 1.15],
            [0, L.bodyH * 0.96, L.rNeck * 1.48],
            [0, L.bodyH * 0.84, maxOuterR + 0.014 * S],
            [0, tagCenterY + L.tagH * 0.42, tagZ]
        ];
        const tagCordGeo = makeTaperedTube(cordPts, 0.0042 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('potion_tag_cord', tagCordGeo, matParchment));
        tagCordGeo.dispose();

        const tagSealGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.008 * S, 10);
        tagSealGeo.rotateX(Math.PI * 0.5);
        const tagSeal = makeMesh('potion_tag_wax_seal', tagSealGeo, matWax);
        tagSeal.position.set(0, tagCenterY + L.tagH * 0.42, tagZ + L.tagThick * 0.5 + 0.003 * S);
        animGroup.add(tagSeal);
        tagSealGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_stamina_potion', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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