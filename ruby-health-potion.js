// Asset: ruby_health_potion | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase
// Plump vinyl-chibi apothecary health potion with opaque ruby elixir, brass filigree cage, hanging tag, and rear wax seal.

export const meta = {
    id: 'ruby_health_potion',
    name: 'Ruby Health Potion',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'health_restore'],
    sceneTags: ['health', 'potion', 'flask', 'elixir', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.40, max: 0.90, step: 0.05 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.29, min: 0.24, max: 0.36, step: 0.02 },
        hasCageAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ruby Vitality Flask',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.76, bodyHeight: 0.29, hasCageAndTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minor Healing Vial',
            values: { rarity: 'common', accentColor: '', fillRatio: 0.45, bodyHeight: 0.24, hasCageAndTag: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Elixir of Life',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, bodyHeight: 0.35, hasCageAndTag: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Crimson Brew',
            values: { rarity: 'epic', accentColor: '#FF2A6D', fillRatio: 0.80, bodyHeight: 0.30, hasCageAndTag: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Uncaged Tall Draught',
            values: { rarity: 'epic', accentColor: '#E5253F', fillRatio: 0.65, bodyHeight: 0.33, hasCageAndTag: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['sapphire_mana_potion', 'stylized_treasure_chest', 'alchemist_workbench', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        mountPivotAtLocal, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.76);
    const bodyHeight = clamp(options.bodyHeight, 0.24, 0.36, 0.29);
    const hasCageAndTag = options.hasCageAndTag !== undefined ? Boolean(options.hasCageAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, bodyHeight, hasCageAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { liquid: '#D63348', meniscus: '#FF8596', core: '#FF5C77', metal: '#9AA6B5', cork: '#A36F40', wax: '#9E1B2E' },
        rare: { liquid: '#E5253F', meniscus: '#FF7A90', core: '#FF4769', metal: '#D4A24C', cork: '#9C6B3F', wax: '#B81D33' },
        epic: { liquid: '#E81E63', meniscus: '#FF80AB', core: '#FF3B7F', metal: '#DFA84A', cork: '#8B5A32', wax: '#A81748' },
        legendary: { liquid: '#FF1E42', meniscus: '#FF9EAB', core: '#FFD166', metal: '#ECC054', cork: '#7A4A28', wax: '#C91835' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        bodyH: bodyHeight * S,
        rBelly: 0.148 * S,
        neckH: 0.098 * S,
        rNeck: 0.046 * S,
        corkH: 0.062 * S,
        rStud: 0.0085 * S,
        rBubble: 0.0125 * S,
        rWax: 0.028 * S,
        tagW: 0.064 * S,
        tagH: bodyHeight * 0.28 * S,
        tagD: 0.008 * S,
        hasCageAndTag
    });

    const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
        color: '#E2F6FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matLiquid = makeMat('mat_potion_liquid', 'emissive_core', {
        color: liqHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: liqHex,
        emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: liqHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: liqHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matMeniscus = makeMat('mat_potion_meniscus', 'emissive_core', {
        color: pal.meniscus,
        roughness: 0.12,
        metalness: 0.05,
        emissive: liqHex,
        emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: liqHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: liqHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCore = makeMat('mat_potion_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.10,
        metalness: 0.18,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.75 : 0.55,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    const matMetal = makeMat('mat_potion_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });

    const matCork = makeMat('mat_potion_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork'
    });

    const matLeather = makeMat('mat_potion_leather', 'secondary_trim', {
        color: '#5A3A22',
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'leather'
    });

    const matParchment = makeMat('mat_potion_parchment', 'cloth_accent', {
        color: '#F2E4C9',
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cloth'
    });

    const matWax = makeMat('mat_potion_wax', 'primary_surface', {
        color: pal.wax,
        roughness: 0.44,
        metalness: 0.04
    });

    const matLabelDecal = makeCanvasDecal('decal_potion_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#B8894A';
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        const cx = w * 0.5;
        const cy = h * 0.40;
        ctx.fillStyle = '#C9243B';
        ctx.fillRect(cx - 18, cy - 48, 36, 96);
        ctx.fillRect(cx - 48, cy - 18, 96, 36);
        ctx.strokeStyle = '#7A1222';
        ctx.lineWidth = 4;
        ctx.strokeRect(cx - 18, cy - 48, 36, 96);
        ctx.strokeRect(cx - 48, cy - 18, 96, 36);

        ctx.fillStyle = '#4A2C16';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HP+', cx, h * 0.78, w - 56);
    }, { size: 256, roughness: 0.78, metalness: 0.0, transparent: true });

    const matWaxDecal = makeCanvasDecal('decal_potion_wax', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#F2C166';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F2C166';
        ctx.fillRect(cx - 14, cy - 46, 28, 92);
        ctx.fillRect(cx - 46, cy - 14, 92, 28);
    }, { size: 256, roughness: 0.36, metalness: 0.25, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.liquid);
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_potion_metal) matByName.mat_potion_metal.color.set(p.metal);
        if (matByName.mat_potion_cork) matByName.mat_potion_cork.color.set(p.cork);
        if (matByName.mat_potion_wax) matByName.mat_potion_wax.color.set(p.wax);
        if (matByName.mat_potion_liquid) {
            matByName.mat_potion_liquid.color.set(g);
            setDayEmissive(matByName.mat_potion_liquid, g, 0.28);
            setNightEmissive(matByName.mat_potion_liquid, g, 1.25);
        }
        if (matByName.mat_potion_meniscus) {
            matByName.mat_potion_meniscus.color.set(p.meniscus);
            setDayEmissive(matByName.mat_potion_meniscus, g, 0.38);
            setNightEmissive(matByName.mat_potion_meniscus, g, 1.45);
        }
        if (matByName.mat_potion_core) {
            matByName.mat_potion_core.color.set(c);
            setDayEmissive(matByName.mat_potion_core, c, 0.55);
            setNightEmissive(matByName.mat_potion_core, c, 1.75);
        }
    });

    const evalOuterR = (y) => {
        const u = clamp(y / L.bodyH, 0, 1, 0);
        if (u <= 0.44) {
            const t = u / 0.44;
            return L.rBelly * (0.62 + 0.38 * Math.sin(t * Math.PI * 0.5));
        }
        const t = (u - 0.44) / 0.56;
        const ease = 0.5 - 0.5 * Math.cos(t * Math.PI);
        return L.rBelly + (L.rNeck - L.rBelly) * ease;
    };

    const glassPts = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const y = (i / 10) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck, L.bodyH + L.neckH * 0.76],
        [L.rNeck * 1.32, L.bodyH + L.neckH * 0.90],
        [L.rNeck * 1.32, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH * 0.48],
        [0, L.bodyH + L.neckH * 0.48]
    );
    const glassGeo = makeLatheProfile(glassPts, 24);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.036 * S) * fillRatio;
    const liqPts = [[0, liqBotY]];
    for (let i = 0; i <= 8; i++) {
        const y = liqBotY + (i / 8) * (liqTopY - liqBotY);
        const r = Math.max(0.012 * S, evalOuterR(y) - 0.014 * S);
        liqPts.push([r, y]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 20);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = Math.max(0.018 * S, evalOuterR(liqTopY) - 0.015 * S);
    const meniscusGeo = makeLatheProfile([
        [rMeniscus * 0.64, liqTopY - 0.002 * S],
        [rMeniscus * 0.98, liqTopY - 0.002 * S],
        [rMeniscus * 0.96, liqTopY + 0.006 * S],
        [rMeniscus * 0.68, liqTopY + 0.004 * S],
        [rMeniscus * 0.64, liqTopY - 0.002 * S]
    ], 18);
    animGroup.add(makeMesh('flask_liquid_meniscus', meniscusGeo, matMeniscus, false));
    meniscusGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, Math.min(liqTopY * 0.62, L.bodyH * 0.44), 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 1.1 }
    });
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
    const coreMesh = makeMesh('flask_vitality_core', coreGeo, matCore, false);
    coreMesh.scale.set(0.85, 1.35, 0.85);
    coreMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(coreMesh));
    coreGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(L.rBubble, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.036, 0.34, 0.024, 1.0],
        [2, -0.038, 0.52, -0.020, 0.82],
        [3, 0.014, 0.70, -0.030, 0.68],
        [4, -0.022, 0.26, 0.032, 0.90]
    ]) {
        const by = liqBotY + (liqTopY - liqBotY - 0.018 * S) * byFrac;
        const maxR = Math.max(0.01 * S, evalOuterR(by) - 0.036 * S);
        const dist = Math.hypot(bx * S, bz * S);
        const scaleR = dist > maxR ? maxR / dist : 1;
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(bx * S * scaleR, by, bz * S * scaleR);
        bub.scale.setScalar(bs);
        bub.userData.allowFloat = true;
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const corkBotY = L.bodyH + L.neckH * 0.38;
    const corkTopY = L.bodyH + L.neckH + L.corkH;
    const corkGeo = makeLatheProfile([
        [0, corkBotY],
        [L.rNeck * 0.78, corkBotY],
        [L.rNeck * 1.10, corkTopY - 0.008 * S],
        [L.rNeck * 0.98, corkTopY],
        [0, corkTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.004 * S],
        [L.rNeck * 0.84, corkTopY - 0.004 * S],
        [L.rNeck * 0.88, corkTopY + 0.008 * S],
        [L.rNeck * 0.56, corkTopY + 0.018 * S],
        [0, corkTopY + 0.018 * S]
    ], 14));
    animGroup.add(makeMesh('flask_cork_cap', corkCapGeo, matMetal));
    corkCapGeo.dispose();

    const ringPts = [];
    const rPull = 0.018 * S;
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ringPts.push([Math.cos(a) * rPull, corkTopY + 0.028 * S + Math.sin(a) * rPull, 0]);
    }
    const pullRingGeo = makeTaperedTube(ringPts, 0.0045 * S, 16, 6, { closed: true, profile: 'round' });
    animGroup.add(makeMesh('flask_cork_pull_ring', pullRingGeo, matMetal));
    pullRingGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.006 * S],
        [L.rNeck * 1.28, L.bodyH + 0.010 * S],
        [L.rNeck * 1.28, L.bodyH + 0.040 * S],
        [L.rNeck * 0.96, L.bodyH + 0.044 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', neckCollarGeo, matMetal)));
    neckCollarGeo.dispose();

    const leatherCordGeo = wrapRibbonOnSurface(L.rNeck * 1.02, L.bodyH + 0.042 * S, L.bodyH + L.neckH * 0.74, {
        turns: 2.5,
        samples: 36,
        thickness: 0.007 * S,
        width: 0.010 * S,
        embed: 0.001 * S,
        profile: 'strap'
    });
    animGroup.add(makeMesh('flask_leather_cord', leatherCordGeo, matLeather));
    leatherCordGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.012 * S],
        [L.rNeck * 1.38, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.38, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.008 * S]
    ], 18));
    animGroup.add(makeMesh('flask_lip_rim', lipRingGeo, matMetal));
    lipRingGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rNeck * 1.26, L.bodyH + 0.025 * S, Math.sin(a) * L.rNeck * 1.26);
        animGroup.add(stud);
    }
    studGeo.dispose();

    if (L.hasCageAndTag) {
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBelly * 0.70, 0],
            [L.rBelly * 0.74, 0.026 * S],
            [L.rBelly * 0.62, 0.026 * S],
            [0, 0.010 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('flask_base_foot', footRingGeo, matMetal)));
        footRingGeo.dispose();

        const bandY = L.bodyH * 0.44;
        const bandInnerR = L.rBelly + 0.004 * S;
        const bandOuterR = L.rBelly + 0.013 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [bandInnerR, bandY - 0.012 * S],
            [bandOuterR, bandY - 0.010 * S],
            [bandOuterR, bandY + 0.010 * S],
            [bandInnerR, bandY + 0.012 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('flask_belly_band', bandGeo, matMetal)));
        bandGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);

            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.018 * S + (k / 8) * (L.bodyH + 0.004 * S);
                const r = evalOuterR(y) + 0.009 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap', aspect: 0.65 });
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();

            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = 0.016 * S + (k / 4) * (L.bodyH * 0.16);
                const r = evalOuterR(y) + 0.010 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.012 * S, 0.008 * S, 0.005 * S], 8, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`flask_base_claw_${i + 1}`, clawGeo, matMetal));
            clawGeo.dispose();

            const riv = makeMesh(`flask_belly_rivet_${i + 1}`, rivetGeo, matMetal);
            riv.position.set(c * (bandOuterR + 0.001 * S), bandY, s * (bandOuterR + 0.001 * S));
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const tagCenterY = L.bodyH * 0.48;
        const tagTopY = tagCenterY + L.tagH * 0.5;
        const tagBotY = tagCenterY - L.tagH * 0.5;
        let maxTagR = 0;
        for (let k = 0; k <= 6; k++) {
            const y = tagBotY + (k / 6) * (tagTopY - tagBotY);
            maxTagR = Math.max(maxTagR, evalOuterR(y));
        }
        const tagZ = maxTagR + 0.014 * S + L.tagD * 0.5;

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 1, 2.4);
        const tagMesh = makeMesh('flask_parchment_tag', tagGeo, matParchment);
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('flask_label_decal', tagMesh, matLabelDecal, [L.tagW * 0.86, L.tagH * 0.86], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        const cordPts = [];
        const cordStartY = L.bodyH + 0.048 * S;
        const cordEndY = tagTopY - 0.004 * S;
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const y = cordStartY + (cordEndY - cordStartY) * t;
            const rBase = t < 0.15 ? L.rNeck * 1.12 : evalOuterR(y) + 0.014 * S;
            const z = Math.max(rBase, L.rNeck * 1.12 + (tagZ - L.rNeck * 1.12) * t);
            cordPts.push([0, y, z]);
        }
        const tagCordGeo = makeTaperedTube(cordPts, 0.0038 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('flask_tag_cord', tagCordGeo, matLeather));
        tagCordGeo.dispose();

        const waxPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const wobble = 1.0 + 0.05 * Math.sin(i * 3);
            waxPts.push([Math.cos(a) * L.rWax * wobble, Math.sin(a) * L.rWax * wobble]);
        }
        const waxGeo = makeBeveledExtrude(waxPts, 0.009 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 });
        const waxMesh = makeMesh('flask_wax_seal', waxGeo, matWax);
        waxMesh.position.set(0, bandY, -(bandOuterR + 0.002 * S));
        animGroup.add(markNamedPart(waxMesh));
        waxGeo.dispose();

        mountSurfaceDecal('flask_wax_decal', waxMesh, matWaxDecal, [L.rWax * 1.62, L.rWax * 1.62], {
            face: '-z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_potion_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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