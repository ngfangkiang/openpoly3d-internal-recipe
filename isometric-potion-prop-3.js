// Asset: isometric_potion_prop | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Isometric Vinyl Chibi Alchemist Potion Prop (Archetype #6 loot_pickup · Rig handheld_showcase)
export const meta = {
    id: 'isometric_potion_prop',
    name: 'Isometric Alchemist Potion Prop',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['potion', 'elixir', 'flask', 'isometric', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.42, max: 0.88, step: 0.06 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.29, min: 0.22, max: 0.36, step: 0.02 },
        hasCageAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Alchemist Potion',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.74, bodyHeight: 0.29, hasCageAndTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Travel Health Vial',
            values: { rarity: 'common', accentColor: '', fillRatio: 0.44, bodyHeight: 0.22, hasCageAndTag: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Sovereign Elixir',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, bodyHeight: 0.36, hasCageAndTag: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Mana Brew',
            values: { rarity: 'rare', accentColor: '#00E5FF', fillRatio: 0.78, bodyHeight: 0.30, hasCageAndTag: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Crimson Draught',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.64, bodyHeight: 0.26, hasCageAndTag: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['isometric_mana_crystal_prop', 'isometric_alchemy_scroll', 'isometric_treasure_chest', 'isometric_cauldron_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.42, 0.88, 0.74);
    const bodyHeight = clamp(options.bodyHeight, 0.22, 0.36, 0.29);
    const hasCageAndTag = options.hasCageAndTag !== undefined ? Boolean(options.hasCageAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, bodyHeight, hasCageAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'mage_chibi'
    });

    const PALETTES = {
        common: { liquid: '#D93B4B', meniscus: '#FF8A80', metal: '#8E99A8', leather: '#5A3A22', cork: '#9C6B3F', wax: '#B83344', label: 'HP+' },
        rare: { liquid: '#2F81F7', meniscus: '#7DD3FC', metal: '#B8C4D0', leather: '#4B3628', cork: '#94633B', wax: '#2B5EA8', label: 'MP+' },
        epic: { liquid: '#9B5DE5', meniscus: '#E0AAFF', metal: '#D4A24C', leather: '#5A3A22', cork: '#8B5A32', wax: '#C93B4B', label: 'ARC' },
        legendary: { liquid: '#FF9E2C', meniscus: '#FFF0A5', metal: '#E6B84C', leather: '#4E2E1E', cork: '#7D4D2B', wax: '#C93B4B', label: 'ELX' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const meniscusHex = resolveHex(accentColor, pal.meniscus);

    const L = strictLayout({
        S,
        bodyH: bodyHeight * S,
        neckH: 0.095 * S,
        corkH: 0.068 * S,
        rBelly: 0.148 * S,
        rBase: 0.096 * S,
        rNeck: 0.044 * S,
        rLip: 0.062 * S,
        rCore: 0.022 * S,
        rWax: 0.022 * S,
        tagW: 0.066 * S,
        tagH: 0.084 * S,
        tagD: 0.010 * S
    });

    const evalOuterR = (y) => {
        if (y <= 0) return L.rBase;
        if (y >= L.bodyH) return L.rNeck;
        const u = y / L.bodyH;
        const bulge = Math.sin(Math.pow(u, 0.82) * Math.PI);
        const baseLerp = L.rBase * (1 - u) + L.rNeck * u;
        return baseLerp + (L.rBelly - baseLerp) * Math.pow(bulge, 0.85);
    };

    const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
        color: '#DCF4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, renderOrder: 4
    });
    const matLiquid = makeMat('mat_potion_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.32,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_potion_meniscus', 'emissive_core', {
        color: meniscusHex, roughness: 0.12, metalness: 0.04,
        emissive: meniscusHex, emissiveIntensity: nightMode ? 1.55 : 0.46,
        dayEmissive: meniscusHex, dayEmissiveIntensity: 0.46,
        nightEmissive: meniscusHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBrass = makeMat('mat_potion_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCork = makeMat('mat_potion_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_potion_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matWax = makeMat('mat_potion_wax', 'cloth_accent', {
        color: pal.wax, roughness: 0.42, metalness: 0.04
    });
    const matParchment = makeMat('mat_potion_parchment', 'primary_surface', {
        color: '#F5E8CE', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });

    const matTagDecal = makeCanvasDecal('mat_potion_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#B8893A';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#4B2E1A';
        ctx.beginPath();
        const cx = w * 0.5, cy = h * 0.44, rOut = 38, rIn = 15;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rOut : rIn;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.5, h * 0.78, w - 64);
    }, { size: 256, roughness: 0.78, metalness: 0.0, alphaTest: 0.25 });

    const matWaxDecal = makeCanvasDecal('mat_potion_wax_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFE4B5';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFE4B5';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.26 : w * 0.11;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.36, metalness: 0.12, clipCircle: true, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        const m = rHex(applied.accentColor, p.meniscus);
        if (matByName.mat_potion_brass) matByName.mat_potion_brass.color.set(p.metal);
        if (matByName.mat_potion_leather) matByName.mat_potion_leather.color.set(p.leather);
        if (matByName.mat_potion_cork) matByName.mat_potion_cork.color.set(p.cork);
        if (matByName.mat_potion_wax) matByName.mat_potion_wax.color.set(p.wax);
        if (matByName.mat_potion_liquid) {
            matByName.mat_potion_liquid.color.set(g);
            setDayEmissive(matByName.mat_potion_liquid, g, 0.32);
            setNightEmissive(matByName.mat_potion_liquid, g, 1.35);
        }
        if (matByName.mat_potion_meniscus) {
            matByName.mat_potion_meniscus.color.set(m);
            setDayEmissive(matByName.mat_potion_meniscus, m, 0.46);
            setNightEmissive(matByName.mat_potion_meniscus, m, 1.55);
        }
    });

    const glassPts = [[0, 0]];
    for (let i = 0; i <= 14; i++) {
        const y = (i / 14) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck, L.bodyH + L.neckH * 0.72],
        [L.rLip, L.bodyH + L.neckH * 0.88],
        [L.rLip, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH * 0.32],
        [0, L.bodyH + L.neckH * 0.32]
    );
    const glassGeo = makeLatheProfile(glassPts, 24);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.036 * S) * fillRatio;
    const liqPts = [[0, liqBotY]];
    for (let i = 0; i <= 10; i++) {
        const y = liqBotY + (i / 10) * (liqTopY - liqBotY);
        liqPts.push([evalOuterR(y) * 0.86, y]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 20);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopY) * 0.85;
    const meniscusGeo = makeLatheProfile([
        [0, liqTopY - 0.004 * S],
        [rMeniscus, liqTopY - 0.002 * S],
        [rMeniscus * 0.96, liqTopY + 0.008 * S],
        [rMeniscus * 0.72, liqTopY + 0.011 * S],
        [0, liqTopY + 0.007 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('flask_liquid_meniscus', meniscusGeo, matMeniscus, false)));
    meniscusGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const airMidY = Math.min(L.bodyH - 0.014 * S, liqTopY + 0.022 * S);
    const bubbleSpecs = [
        [1, 0.024, liqTopY + 0.009 * S, 0.020, 1.05],
        [2, -0.026, liqTopY + 0.007 * S, -0.014, 0.85],
        [3, 0.008, airMidY, -0.020, 0.72],
        [4, -0.014, Math.min(L.bodyH - 0.010 * S, liqTopY + 0.034 * S), 0.016, 0.64],
        [5, 0.022, liqTopY + 0.008 * S, -0.022, 0.78]
    ];
    for (const [bi, bx, by, bz, bs] of bubbleSpecs) {
        const maxR = Math.max(0.012 * S, evalOuterR(by) * 0.66);
        const rx = clamp(bx * S, -maxR, maxR, 0);
        const rz = clamp(bz * S, -maxR, maxR, 0);
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(rx, by, rz);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const corkBotY = L.bodyH + L.neckH * 0.36;
    const corkTopY = L.bodyH + L.neckH + L.corkH;
    const corkGeo = makeLatheProfile([
        [0, corkBotY],
        [L.rNeck * 0.78, corkBotY],
        [L.rNeck * 0.86, L.bodyH + L.neckH],
        [L.rNeck * 1.18, corkTopY - 0.012 * S],
        [L.rNeck * 1.10, corkTopY],
        [0, corkTopY + 0.004 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const leatherCollarGeo = makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.010 * S],
        [L.rNeck * 1.24, L.bodyH + 0.014 * S],
        [L.rNeck * 1.26, L.bodyH + 0.056 * S],
        [L.rNeck * 0.98, L.bodyH + 0.060 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('flask_neck_leather_wrap', leatherCollarGeo, matLeather)));
    leatherCollarGeo.dispose();

    const neckRingBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.004 * S],
        [L.rNeck * 1.32, L.bodyH + 0.008 * S],
        [L.rNeck * 1.32, L.bodyH + 0.020 * S],
        [L.rNeck * 0.96, L.bodyH + 0.022 * S]
    ], 18));
    animGroup.add(makeMesh('flask_neck_brass_ring_bot', neckRingBotGeo, matBrass));
    neckRingBotGeo.dispose();

    const neckRingTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.052 * S],
        [L.rNeck * 1.32, L.bodyH + 0.054 * S],
        [L.rNeck * 1.32, L.bodyH + 0.066 * S],
        [L.rNeck * 0.96, L.bodyH + 0.068 * S]
    ], 18));
    animGroup.add(makeMesh('flask_neck_brass_ring_top', neckRingTopGeo, matBrass));
    neckRingTopGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.014 * S],
        [L.rLip * 1.08, L.bodyH + L.neckH - 0.008 * S],
        [L.rLip * 1.08, L.bodyH + L.neckH + 0.006 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.006 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flask_lip_rim', lipRimGeo, matBrass)));
    lipRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rNeck * 1.25, L.bodyH + 0.036 * S, Math.sin(a) * L.rNeck * 1.25);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.004 * S],
        [L.rNeck * 0.92, corkTopY - 0.004 * S],
        [L.rNeck * 0.78, corkTopY + 0.014 * S],
        [0, corkTopY + 0.018 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('flask_cork_cap', corkCapGeo, matBrass)));
    corkCapGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const cradlePts = [
            [sgn * L.rNeck * 0.52, corkTopY + 0.008 * S, 0],
            [sgn * L.rNeck * 0.88, corkTopY + 0.032 * S, 0],
            [sgn * L.rNeck * 0.56, corkTopY + 0.056 * S, 0]
        ];
        const cradleGeo = bakeConvexEdgeHighlight(makeTaperedTube(cradlePts, [0.007 * S, 0.0055 * S, 0.004 * S], 10, 6));
        animGroup.add(makeMesh(`flask_cork_cradle_${side}`, cradleGeo, matBrass));
        cradleGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, corkTopY + 0.036 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.0 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const coreMesh = markNamedPart(makeMesh('flask_arcane_core', coreGeo, matMeniscus, false));
    coreMesh.scale.set(0.86, 1.18, 0.86);
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    if (hasCageAndTag) {
        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBase * 1.14, 0],
            [L.rBase * 1.18, 0.016 * S],
            [L.rBase * 1.06, 0.028 * S],
            [L.rBase * 0.88, 0.028 * S],
            [0, 0.010 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('flask_base_plinth_ring', footGeo, matBrass)));
        footGeo.dispose();

        const beltY = L.bodyH * 0.46;
        const rBelt = evalOuterR(beltY) + 0.007 * S;
        const beltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBelt - 0.003 * S, beltY - 0.012 * S],
            [rBelt + 0.008 * S, beltY - 0.010 * S],
            [rBelt + 0.008 * S, beltY + 0.010 * S],
            [rBelt - 0.003 * S, beltY + 0.012 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('flask_belly_belt', beltGeo, matBrass)));
        beltGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);

            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.018 * S + (k / 8) * (L.bodyH - 0.004 * S);
                const r = evalOuterR(y) + 0.009 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap' }));
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();

            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = 0.010 * S + (k / 4) * (L.bodyH * 0.28);
                const r = evalOuterR(y) + 0.012 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.013 * S, 0.010 * S, 0.006 * S], 8, 6, { profile: 'strap' }));
            animGroup.add(makeMesh(`flask_base_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();

            const rivet = makeMesh(`flask_belt_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(c * (rBelt + 0.008 * S), beltY, s * (rBelt + 0.008 * S));
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        const wireGeo = wrapRibbonOnSurface(
            (y) => evalOuterR(y) + 0.007 * S,
            L.bodyH * 0.86,
            L.bodyH + L.neckH * 0.16,
            { turns: 2.2, samples: 28, thickness: 0.004 * S, width: 0.007 * S, embed: 0, startDeg: 20, profile: 'round' }
        );
        animGroup.add(makeMesh('flask_spiral_wire', wireGeo, matBrass));
        wireGeo.dispose();

        const tagY = L.bodyH * 0.56;
        const tagZ = L.rBelly + 0.014 * S;
        const cordPts = [
            [0, L.bodyH + 0.032 * S, L.rNeck * 1.24],
            [0, L.bodyH * 0.92, evalOuterR(L.bodyH * 0.92) + 0.014 * S],
            [0, L.bodyH * 0.78, Math.max(evalOuterR(L.bodyH * 0.78) + 0.014 * S, tagZ - 0.004 * S)],
            [0, tagY + L.tagH * 0.44, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 12, 6);
        animGroup.add(makeMesh('flask_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.004 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('flask_parchment_tag', tagGeo, matParchment));
        tagMesh.position.set(0, tagY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_label_decal', tagMesh, matTagDecal, [L.tagW * 0.86, L.tagH * 0.86], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const waxPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const wob = 1 + 0.06 * Math.sin(i * 3);
            waxPts.push([Math.cos(a) * L.rWax * wob, Math.sin(a) * L.rWax * wob]);
        }
        const waxGeo = makeBeveledExtrude(waxPts, 0.009 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 });
        const waxMesh = markNamedPart(makeMesh('flask_wax_seal', waxGeo, matWax));
        waxMesh.position.set(0, tagY + L.tagH * 0.44, tagZ + L.tagD * 0.5 + 0.003 * S);
        animGroup.add(waxMesh);
        waxGeo.dispose();

        mountSurfaceDecal('flask_wax_crest_decal', waxMesh, matWaxDecal, [L.rWax * 1.72, L.rWax * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.014 * S, 0.005 * S, 2, 2.4));
        const claspMesh = makeMesh('flask_back_clasp', claspGeo, matBrass);
        claspMesh.position.set(0, beltY, -(rBelt + 0.009 * S));
        animGroup.add(claspMesh);
        claspGeo.dispose();

        const starPts = [];
        for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 - Math.PI * 0.5;
            const r = i % 2 === 0 ? 0.024 * S : 0.010 * S;
            starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }));
        const starMesh = makeMesh('flask_back_star_charm', starGeo, matBrass);
        starMesh.position.set(0, beltY - 0.036 * S, -(rBelt + 0.011 * S));
        animGroup.add(starMesh);
        starGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_potion_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}