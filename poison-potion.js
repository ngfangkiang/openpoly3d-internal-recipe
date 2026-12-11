// Asset: poison_potion | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase
// Sculpted teardrop venom flask, opaque glowing inner toxin, cork & wax seal, leather harness & warning tag

export const meta = {
    id: 'poison_potion',
    name: 'Poison Potion',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'alchemical_toxin'],
    sceneTags: ['poison', 'potion', 'venom', 'flask', 'vial', 'loot', 'pickup', 'alchemy', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['uncommon', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.45, max: 0.88, step: 0.06 },
        hasLeatherHarness: { type: 'boolean', group: 'structure', default: true },
        hasSkullSeal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Viper Venom Flask', values: { rarity: 'rare', accentColor: '', fillRatio: 0.74, hasLeatherHarness: true, hasSkullSeal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Assassin Pocket Vial', values: { rarity: 'uncommon', accentColor: '', fillRatio: 0.48, hasLeatherHarness: false, hasSkullSeal: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Plague Alchemist Decanter', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasLeatherHarness: true, hasSkullSeal: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Blight Brew', values: { rarity: 'epic', accentColor: '#39FF14', fillRatio: 0.78, hasLeatherHarness: true, hasSkullSeal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Nightshade Draught', values: { rarity: 'epic', accentColor: '#B84DFF', fillRatio: 0.62, hasLeatherHarness: false, hasSkullSeal: true, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['health_potion', 'antidote_vial', 'assassin_dagger', 'alchemist_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['uncommon', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.88, 0.74);
    const hasLeatherHarness = options.hasLeatherHarness !== undefined ? Boolean(options.hasLeatherHarness) : true;
    const hasSkullSeal = options.hasSkullSeal !== undefined ? Boolean(options.hasSkullSeal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasLeatherHarness, hasSkullSeal, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        uncommon: { liquid: '#4CAF50', bubble: '#B6FF6B', wax: '#4A2B5E', metal: '#58626E', leather: '#4B3222', cork: '#9A6C42' },
        rare: { liquid: '#2EE658', bubble: '#C8FF52', wax: '#6A1F4E', metal: '#3F4752', leather: '#523422', cork: '#94663E' },
        epic: { liquid: '#8B3DFF', bubble: '#E29BFF', wax: '#3B1D4A', metal: '#B88D44', leather: '#3D2722', cork: '#875934' },
        legendary: { liquid: '#00E676', bubble: '#D4FF38', wax: '#8A1C3A', metal: '#D4A24C', leather: '#42281D', cork: '#7D502E' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const bubHex = resolveHex(accentColor, pal.bubble);

    const L = strictLayout({
        S,
        rBelly: 0.148 * S,
        bodyH: 0.275 * S,
        neckH: 0.095 * S,
        rNeck: 0.044 * S,
        corkH: 0.068 * S,
        liqBotY: 0.014 * S,
        liqTopY: 0.014 * S + (0.275 * S - 0.032 * S) * fillRatio,
        coreY: (0.014 * S + (0.275 * S - 0.032 * S) * fillRatio) * 0.56,
        rSeal: 0.036 * S,
        tagW: 0.056 * S,
        tagH: 0.072 * S,
        tagD: 0.006 * S,
        hasLeatherHarness: hasLeatherHarness ? 1 : 0,
        hasSkullSeal: hasSkullSeal ? 1 : 0
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        const baseW = L.rBelly * 0.62;
        const belly = Math.sin(Math.pow(u, 0.78) * Math.PI);
        const r = baseW * (1 - u) + L.rNeck * u + (L.rBelly - baseW * 0.62 - L.rNeck * 0.38) * belly;
        return Math.max(L.rNeck, r);
    };

    const matGlass = makeMat('mat_poison_glass', 'glass_clear', {
        color: '#C9F2DE', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_venom_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.32,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matBubble = makeMat('mat_venom_bubble', 'emissive_core', {
        color: bubHex, roughness: 0.10, metalness: 0.04,
        emissive: bubHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: bubHex, dayEmissiveIntensity: 0.45,
        nightEmissive: bubHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCork = makeMat('mat_poison_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matWax = makeMat('mat_poison_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.38, metalness: 0.04, aoMode: 'warm'
    });
    const matMetal = makeMat('mat_poison_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_poison_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matParchment = makeMat('mat_poison_parchment', 'cloth_accent', {
        color: '#E6D6B8', roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });
    const matBone = makeMat('mat_poison_bone', 'organic_skin', {
        color: '#EAE2CE', roughness: 0.62, metalness: 0.02, microKind: 'horn_bone'
    });

    const matSkullDecal = makeCanvasDecal('mat_skull_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3B122C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C57B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#F2EAD3';
        ctx.lineWidth = w * 0.065;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.48, cy + r * 0.44);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.12);
        ctx.moveTo(cx + r * 0.48, cy + r * 0.44);
        ctx.lineTo(cx - r * 0.48, cy - r * 0.12);
        ctx.stroke();
        ctx.fillStyle = '#F6F0DC';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.14, r * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - r * 0.18, cy + r * 0.08, r * 0.36, r * 0.22);
        ctx.fillStyle = '#240B1B';
        ctx.beginPath();
        ctx.arc(cx - r * 0.13, cy - r * 0.13, r * 0.095, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.13, cy - r * 0.13, r * 0.095, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.02);
        ctx.lineTo(cx - r * 0.05, cy + r * 0.08);
        ctx.lineTo(cx + r * 0.05, cy + r * 0.08);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.05 });

    const matTagDecal = makeCanvasDecal('mat_warning_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EFE1C2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5E3D28';
        ctx.lineWidth = w * 0.045;
        ctx.strokeRect(w * 0.07, h * 0.07, w * 0.86, h * 0.86);
        ctx.fillStyle = '#2B5B34';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.36, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EFE1C2';
        ctx.beginPath();
        ctx.arc(w * 0.44, h * 0.35, w * 0.045, 0, Math.PI * 2);
        ctx.arc(w * 0.56, h * 0.35, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3B2518';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TOXIN', w * 0.5, h * 0.70, w * 0.76);
        ctx.fillStyle = '#2B5B34';
        ctx.fillRect(w * 0.22, h * 0.82, w * 0.56, h * 0.045);
    }, { width: 256, height: 320, transparent: false, roughness: 0.80, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.liquid);
        const b = rHex(applied.accentColor, p.bubble);
        if (matByName.mat_poison_metal) matByName.mat_poison_metal.color.set(p.metal);
        if (matByName.mat_poison_wax) matByName.mat_poison_wax.color.set(p.wax);
        if (matByName.mat_poison_leather) matByName.mat_poison_leather.color.set(p.leather);
        if (matByName.mat_poison_cork) matByName.mat_poison_cork.color.set(p.cork);
        if (matByName.mat_venom_liquid) {
            matByName.mat_venom_liquid.color.set(g);
            setDayEmissive(matByName.mat_venom_liquid, g, 0.32);
            setNightEmissive(matByName.mat_venom_liquid, g, 1.35);
        }
        if (matByName.mat_venom_bubble) {
            matByName.mat_venom_bubble.color.set(b);
            setDayEmissive(matByName.mat_venom_bubble, b, 0.45);
            setNightEmissive(matByName.mat_venom_bubble, b, 1.55);
        }
    });

    const segLathe = lodSeg(20, 12);
    const glassPts = [[0, 0]];
    for (let i = 0; i <= 14; i++) {
        const y = (i / 14) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck * 0.98, L.bodyH + L.neckH * 0.74],
        [L.rNeck * 1.30, L.bodyH + L.neckH * 0.92],
        [L.rNeck * 1.28, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH]
    );
    const glassGeo = makeLatheProfile(glassPts, segLathe);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqPts = [[0, L.liqBotY]];
    for (let i = 0; i <= 12; i++) {
        const y = L.liqBotY + (i / 12) * (L.liqTopY - L.liqBotY);
        liqPts.push([evalOuterR(y) * 0.87, y]);
    }
    liqPts.push([0, L.liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, lodSeg(18, 10));
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 1.1 }
    });

    const rMeniscus = evalOuterR(L.liqTopY) * 0.83;
    const menGeo = new THREE.TorusGeometry(Math.max(0.016 * S, rMeniscus - 0.007 * S), 0.006 * S, 8, lodSeg(18, 12));
    menGeo.rotateX(Math.PI * 0.5);
    const menMesh = makeMesh('flask_meniscus_ring', menGeo, matBubble, false);
    menMesh.position.y = L.liqTopY - L.coreY - 0.002 * S;
    corePivot.add(menMesh);
    menGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const bubbleSpecs = [
        [1, 0.032, 0.26, 0.024, 1.05],
        [2, -0.036, 0.48, -0.020, 0.90],
        [3, 0.014, 0.72, -0.032, 0.78],
        [4, -0.022, 0.34, 0.034, 0.88],
        [5, 0.006, 0.86, 0.016, 0.68]
    ];
    for (const [bi, bx, frac, bz, bs] of bubbleSpecs) {
        const by = L.liqBotY + (L.liqTopY - L.liqBotY - 0.016 * S) * frac;
        const maxR = Math.max(0.012 * S, evalOuterR(by) * 0.62);
        const dist = Math.hypot(bx * S, bz * S);
        const clampScale = dist > maxR ? maxR / dist : 1.0;
        const bub = makeMesh(`flask_venom_bubble_${bi}`, bubbleGeo, matBubble, false);
        bub.position.set(bx * S * clampScale, by - L.coreY, bz * S * clampScale);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBelly * 0.66, 0], [L.rBelly * 0.70, 0.020 * S],
        [L.rBelly * 0.62, 0.026 * S], [L.rBelly * 0.54, 0.016 * S], [0, 0.010 * S]
    ], segLathe));
    animGroup.add(markNamedPart(makeMesh('flask_base_foot', footGeo, matMetal)));
    footGeo.dispose();

    const corkBaseY = L.bodyH + L.neckH * 0.44;
    const corkTopY = L.bodyH + L.neckH + L.corkH;
    const corkGeo = makeLatheProfile([
        [0, corkBaseY], [L.rNeck * 0.78, corkBaseY],
        [L.rNeck * 0.86, L.bodyH + L.neckH * 0.95],
        [L.rNeck * 1.12, corkTopY - 0.010 * S],
        [L.rNeck * 1.02, corkTopY], [0, corkTopY + 0.004 * S]
    ], lodSeg(14, 10));
    const corkMesh = markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork));
    corkMesh.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const waxCapGeo = makeLatheProfile([
        [0, corkTopY - 0.014 * S], [L.rNeck * 1.14, corkTopY - 0.014 * S],
        [L.rNeck * 1.16, corkTopY + 0.006 * S], [L.rNeck * 0.92, corkTopY + 0.016 * S],
        [0, corkTopY + 0.018 * S]
    ], lodSeg(14, 10));
    animGroup.add(makeMesh('flask_cork_wax_cap', waxCapGeo, matWax));
    waxCapGeo.dispose();

    const dripGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const ang = (i * 2.15 + 0.45);
        const drip = makeMesh(`flask_wax_drip_${i + 1}`, dripGeo, matWax);
        drip.position.set(
            Math.cos(ang) * L.rNeck * 1.09,
            corkTopY - (0.014 + (i % 2) * 0.011) * S,
            Math.sin(ang) * L.rNeck * 1.09
        );
        drip.scale.set(0.85, 1.55, 0.85);
        animGroup.add(drip);
    }
    dripGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.006 * S], [L.rNeck * 1.24, L.bodyH + 0.012 * S],
        [L.rNeck * 1.24, L.bodyH + 0.044 * S], [L.rNeck * 0.98, L.bodyH + 0.050 * S]
    ], lodSeg(16, 10)));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', neckCollarGeo, matMetal)));
    neckCollarGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.012 * S], [L.rNeck * 1.34, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.34, L.bodyH + L.neckH + 0.008 * S], [L.rNeck * 0.88, L.bodyH + L.neckH + 0.008 * S]
    ], lodSeg(16, 10)));
    animGroup.add(makeMesh('flask_lip_rim', lipRingGeo, matMetal));
    lipRingGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        L.rNeck * 1.07,
        L.bodyH + 0.046 * S,
        L.bodyH + L.neckH - 0.014 * S,
        { turns: 2.5, samples: 26, thickness: 0.0055 * S, width: 0.008 * S, profile: 'round' }
    );
    animGroup.add(makeMesh('flask_neck_wrap', wrapGeo, matLeather));
    wrapGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rNeck * 1.23, L.bodyH + 0.028 * S, Math.sin(a) * L.rNeck * 1.23);
        animGroup.add(stud);
    }
    studGeo.dispose();

    if (hasLeatherHarness) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const strapPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.018 * S + (k / 8) * (L.bodyH + 0.014 * S - 0.018 * S);
                const r = evalOuterR(Math.min(y, L.bodyH)) + 0.008 * S;
                strapPts.push([c * r, y, s * r]);
            }
            const strapGeo = makeTaperedTube(strapPts, 0.0075 * S, 12, 6, { profile: 'strap', aspect: 1.8 });
            animGroup.add(makeMesh(`flask_harness_strap_${i + 1}`, strapGeo, matLeather));
            strapGeo.dispose();

            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = 0.016 * S + (k / 4) * (L.bodyH * 0.28);
                const r = evalOuterR(y) + 0.011 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.009 * S, 0.007 * S, 0.0055 * S, 0.004 * S, 0.0025 * S], 8, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`flask_base_claw_${i + 1}`, clawGeo, matMetal));
            clawGeo.dispose();
        }

        const beltY = L.bodyH * 0.40;
        const rBelt = evalOuterR(beltY) + 0.011 * S;
        const beltGeo = makeLatheProfile([
            [rBelt - 0.005 * S, beltY - 0.014 * S], [rBelt + 0.004 * S, beltY - 0.012 * S],
            [rBelt + 0.004 * S, beltY + 0.012 * S], [rBelt - 0.005 * S, beltY + 0.014 * S]
        ], segLathe);
        animGroup.add(markNamedPart(makeMesh('flask_belly_belt', beltGeo, matLeather)));
        beltGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.3));
        const backBuckle = makeMesh('flask_back_buckle', buckleGeo, matMetal);
        backBuckle.position.set(0, beltY, -(rBelt + 0.006 * S));
        animGroup.add(backBuckle);
        buckleGeo.dispose();

        const dringGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 6, 12);
        dringGeo.rotateY(Math.PI * 0.5);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const dring = makeMesh(`flask_dring_${side}`, dringGeo, matMetal);
            dring.position.set(sgn * (rBelt + 0.010 * S), beltY, 0);
            animGroup.add(dring);
        }
        dringGeo.dispose();

        const tagAng = 0.44;
        const tagCenterY = L.bodyH * 0.72;
        const tagYBot = tagCenterY - L.tagH * 0.5;
        const tagYTop = tagCenterY + L.tagH * 0.5;
        let maxSpanR = 0;
        for (let k = 0; k <= 6; k++) {
            const yProbe = tagYBot + (k / 6) * (tagYTop - tagYBot);
            maxSpanR = Math.max(maxSpanR, evalOuterR(Math.min(yProbe, L.bodyH)));
        }
        const tagR = maxSpanR + 0.014 * S;
        const tagGroup = makeGroup('flask_warning_tag_group');
        tagGroup.position.set(Math.sin(tagAng) * tagR, tagCenterY, Math.cos(tagAng) * tagR);
        tagGroup.rotation.set(-0.08, tagAng, -0.06);
        animGroup.add(tagGroup);

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.0025 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('flask_warning_tag', tagGeo, matParchment));
        tagGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.86, L.tagH * 0.86], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: false, parent: tagGroup
        });

        const cordStart = [Math.sin(tagAng) * (L.rNeck * 1.20), L.bodyH + 0.032 * S, Math.cos(tagAng) * (L.rNeck * 1.20)];
        const cordMid = [Math.sin(tagAng) * (tagR * 0.88), (L.bodyH + tagYTop) * 0.52, Math.cos(tagAng) * (tagR * 0.88)];
        const cordEnd = [Math.sin(tagAng) * tagR, tagYTop - 0.004 * S, Math.cos(tagAng) * tagR];
        const cordGeo = makeTaperedTube([cordStart, cordMid, cordEnd], 0.0028 * S, 8, 6);
        animGroup.add(makeMesh('flask_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();
    }

    if (hasSkullSeal) {
        const sealY = L.bodyH * 0.42;
        const sealZ = evalOuterR(sealY) + (hasLeatherHarness ? 0.016 : 0.008) * S;
        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [L.rSeal * 1.04, -0.005 * S], [L.rSeal, 0.004 * S],
            [L.rSeal * 0.88, 0.008 * S], [0, 0.008 * S]
        ], lodSeg(16, 10)));
        sealGeo.rotateX(Math.PI * 0.5);
        const sealMesh = markNamedPart(makeMesh('flask_wax_seal', sealGeo, matWax));
        sealMesh.position.set(0, sealY, sealZ);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        mountSurfaceDecal('flask_skull_decal', sealMesh, matSkullDecal, [L.rSeal * 1.54, L.rSeal * 1.54], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
        });

        const pinStart = [-0.034 * S, corkTopY + 0.028 * S, 0.010 * S];
        const pinEnd = [0.036 * S, corkTopY - 0.016 * S, -0.008 * S];
        const pinGeo = makeTaperedTube([pinStart, pinEnd], [0.0042 * S, 0.0022 * S], 6, 6);
        animGroup.add(makeMesh('flask_cork_pin', pinGeo, matMetal));
        pinGeo.dispose();

        const skullHeadGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        const pinHead = makeMesh('flask_pin_skull_head', skullHeadGeo, matBone);
        pinHead.position.set(pinStart[0], pinStart[1], pinStart[2]);
        pinHead.scale.set(1.0, 1.15, 0.95);
        animGroup.add(pinHead);
        skullHeadGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_poison_potion_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}