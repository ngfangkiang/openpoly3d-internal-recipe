// Asset: wizard_potion_vial | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: mage_chibi alchemical_vessel | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'wizard_potion_vial',
    name: 'Wizard Potion Vial',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'arcane_alchemy'],
    sceneTags: ['potion', 'vial', 'wizard', 'magic', 'alchemy', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.42, max: 0.88, step: 0.04 },
        hasFiligreeCage: { type: 'boolean', group: 'structure', default: true },
        hasArcaneRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Starbrew Vial',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.74, hasFiligreeCage: true, hasArcaneRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Pocket Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.46, hasFiligreeCage: false, hasArcaneRing: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Archmage Grand Elixir',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasFiligreeCage: true, hasArcaneRing: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Astral Brew',
            values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.78, hasFiligreeCage: true, hasArcaneRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Caged Draught',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.66, hasFiligreeCage: true, hasArcaneRing: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['arcane_spellbook_tome', 'wizard_crystal_staff', 'alchemist_brewing_cauldron', 'mana_crystal_shard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.42, 0.88, 0.74);
    const hasFiligreeCage = options.hasFiligreeCage !== undefined ? Boolean(options.hasFiligreeCage) : true;
    const hasArcaneRing = options.hasArcaneRing !== undefined ? Boolean(options.hasArcaneRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasFiligreeCage, hasArcaneRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags,
        rarity, hostRoleTrack: 'mage_chibi'
    });

    const PALETTES = {
        rare: { liquid: '#2F6FD6', metal: '#B8C4D0', cork: '#9C6B3F', wax: '#2B4C8C', leather: '#5A3A22' },
        epic: { liquid: '#8B4CF6', metal: '#D4A24C', cork: '#8F5E36', wax: '#C93B4B', leather: '#5A3A22' },
        legendary: { liquid: '#FF3B6B', metal: '#E6B84C', cork: '#7D4F2B', wax: '#7A1F3D', leather: '#4B2E1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);

    const L = strictLayout({
        S,
        rBelly: 0.148 * S,
        rBase: 0.088 * S,
        bodyH: 0.285 * S,
        neckH: 0.105 * S,
        rNeck: 0.046 * S,
        tagW: 0.058 * S,
        tagH: 0.074 * S,
        tagD: 0.009 * S,
        tagY: 0.156 * S,
        rRingInner: 0.194 * S,
        rRingTube: 0.009 * S,
        hasFiligreeCage,
        hasArcaneRing
    });

    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false,
        transparentLayer: 'outer', renderOrder: 6
    });
    const matLiquid = makeMat('mat_vial_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.35,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCore = makeMat('mat_vial_core_gem', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.18,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.65,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matMetal = makeMat('mat_vial_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matRing = makeMat('mat_vial_arcane_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y',
        emissive: liqHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.12,
        nightEmissive: liqHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matParchment = makeMat('mat_vial_parchment', 'cloth_accent', {
        color: '#F3E5C8', roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_vial_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matLeather = makeMat('mat_vial_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });

    const matTagDecal = makeCanvasDecal('mat_vial_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#8B5A32';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        const cx = w * 0.5;
        const cy = h * 0.46;
        ctx.strokeStyle = '#3B1E54';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#5B2A86';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const r = i % 2 === 0 ? w * 0.19 : w * 0.075;
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#4A2B14';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ELIXIR VII', cx, h * 0.80, w - 48);
    }, { size: 256, roughness: 0.78, metalness: 0.0, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_vial_metal) matByName.mat_vial_metal.color.set(p.metal);
        if (matByName.mat_vial_cork) matByName.mat_vial_cork.color.set(p.cork);
        if (matByName.mat_vial_wax) matByName.mat_vial_wax.color.set(p.wax);
        if (matByName.mat_vial_leather) matByName.mat_vial_leather.color.set(p.leather);
        if (matByName.mat_vial_liquid) {
            matByName.mat_vial_liquid.color.set(g);
            setDayEmissive(matByName.mat_vial_liquid, g, 0.35);
            setNightEmissive(matByName.mat_vial_liquid, g, 1.35);
        }
        if (matByName.mat_vial_core_gem) {
            setDayEmissive(matByName.mat_vial_core_gem, g, 0.65);
            setNightEmissive(matByName.mat_vial_core_gem, g, 1.65);
        }
        if (matByName.mat_vial_arcane_ring) {
            matByName.mat_vial_arcane_ring.color.set(p.metal);
            setDayEmissive(matByName.mat_vial_arcane_ring, g, 0.12);
            setNightEmissive(matByName.mat_vial_arcane_ring, g, 0.55);
        }
    });

    const outerCurve = [
        [0, L.rBase],
        [L.bodyH * 0.16, L.rBelly * 0.86],
        [L.bodyH * 0.46, L.rBelly],
        [L.bodyH * 0.74, L.rBelly * 0.90],
        [L.bodyH * 0.90, L.rBelly * 0.60],
        [L.bodyH, L.rNeck]
    ];
    const evalOuterR = (y) => {
        if (y <= outerCurve[0][0]) return outerCurve[0][1];
        for (let i = 1; i < outerCurve.length; i++) {
            const [y0, r0] = outerCurve[i - 1];
            const [y1, r1] = outerCurve[i];
            if (y <= y1) {
                const t = (y - y0) / Math.max(1e-5, y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rNeck;
    };

    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBelly * 0.86, L.bodyH * 0.16],
        [L.rBelly, L.bodyH * 0.46],
        [L.rBelly * 0.90, L.bodyH * 0.74],
        [L.rBelly * 0.60, L.bodyH * 0.90],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.76],
        [L.rNeck * 1.30, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH * 0.25],
        [0, L.bodyH + L.neckH * 0.25]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('vial_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.032 * S) * fillRatio;
    const liqProfile = [[0, liqBotY]];
    const liqSteps = 6;
    for (let i = 0; i <= liqSteps; i++) {
        const y = liqBotY + (liqTopY - liqBotY) * (i / liqSteps);
        liqProfile.push([evalOuterR(y) * 0.85, y]);
    }
    liqProfile.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqProfile, 18);
    animGroup.add(markNamedPart(makeMesh('vial_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopY) * 0.85;
    const meniscusGeo = makeLatheProfile([
        [rMeniscus * 0.78, liqTopY - 0.002 * S],
        [rMeniscus * 0.98, liqTopY - 0.001 * S],
        [rMeniscus * 0.98, liqTopY + 0.007 * S],
        [rMeniscus * 0.78, liqTopY + 0.003 * S]
    ], 18);
    animGroup.add(makeMesh('vial_liquid_meniscus', meniscusGeo, matCore, false));
    meniscusGeo.dispose();

    const coreY = liqBotY + (liqTopY - liqBotY) * 0.50;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    const coreMesh = markNamedPart(makeMesh('vial_arcane_core', coreGeo, matCore, false));
    coreMesh.scale.set(0.85, 1.35, 0.85);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [bi, ang, rFrac, yFrac, bs] of [
        [1, 0.4, 0.50, 0.28, 1.0],
        [2, 2.2, 0.56, 0.52, 0.82],
        [3, 4.1, 0.48, 0.72, 0.74],
        [4, 5.5, 0.54, 0.84, 0.65]
    ]) {
        const by = liqBotY + (liqTopY - liqBotY) * yFrac;
        const br = evalOuterR(by) * rFrac;
        const bub = makeMesh(`vial_elixir_bubble_${bi}`, bubbleGeo, matCore, false);
        bub.position.set(Math.cos(ang) * br, by, Math.sin(ang) * br);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 1.08, 0], [L.rBase * 1.12, 0.022 * S],
        [L.rBase * 0.98, 0.024 * S], [0, 0.010 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('vial_base_foot', footGeo, matMetal)));
    footGeo.dispose();

    const corkBaseY = L.bodyH + L.neckH * 0.46;
    const corkTopY = L.bodyH + L.neckH + 0.068 * S;
    const corkGroup = makeOffsetGroup(animGroup, 'vial_cork_tilt', {
        rot: [0.05, 0, -0.06],
        pos: [0, corkBaseY, 0]
    });
    const corkGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 0.78, 0], [L.rNeck * 1.12, corkTopY - corkBaseY - 0.008 * S],
        [L.rNeck * 0.96, corkTopY - corkBaseY], [0, corkTopY - corkBaseY + 0.004 * S]
    ], 14);
    corkGroup.add(markNamedPart(makeMesh('vial_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const capY = corkTopY - corkBaseY;
    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capY - 0.004 * S], [L.rNeck * 0.78, capY - 0.004 * S],
        [L.rNeck * 0.64, capY + 0.016 * S], [0, capY + 0.020 * S]
    ], 12));
    corkGroup.add(makeMesh('vial_cork_cap', corkCapGeo, matMetal));
    corkCapGeo.dispose();

    const moonPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = -Math.PI * 0.72 + (i / 10) * Math.PI * 1.38;
        moonPts.push([Math.cos(a) * 0.024 * S, capY + 0.036 * S + Math.sin(a) * 0.024 * S, 0]);
    }
    const moonRadii = moonPts.map((_, i) => {
        const t = i / (moonPts.length - 1);
        return (0.0035 + Math.sin(t * Math.PI) * 0.0065) * S;
    });
    const moonGeo = makeTaperedTube(moonPts, moonRadii, 12, 8);
    corkGroup.add(markNamedPart(makeMesh('vial_cork_crescent', moonGeo, matMetal)));
    moonGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.008 * S], [L.rNeck * 1.30, L.bodyH + 0.014 * S],
        [L.rNeck * 1.30, L.bodyH + 0.048 * S], [L.rNeck * 0.96, L.bodyH + 0.054 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('vial_neck_collar', neckCollarGeo, matMetal)));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.90, L.bodyH + L.neckH - 0.012 * S], [L.rNeck * 1.36, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.36, L.bodyH + L.neckH + 0.008 * S], [L.rNeck * 0.90, L.bodyH + L.neckH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('vial_lip_rim', lipRimGeo, matMetal));
    lipRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`vial_collar_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rNeck * 1.28, L.bodyH + 0.031 * S, Math.sin(a) * L.rNeck * 1.28);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const cordGeo = wrapRibbonOnSurface(() => L.rNeck * 1.18, L.bodyH + 0.052 * S, L.bodyH + L.neckH - 0.016 * S, {
        turns: 2.0, samples: 24, thickness: 0.006 * S, width: 0.009 * S, embed: 0, profile: 'round'
    });
    animGroup.add(makeMesh('vial_neck_cord', cordGeo, matLeather));
    cordGeo.dispose();

    let maxTagOuterR = 0;
    for (let k = 0; k <= 6; k++) {
        const sy = (L.tagY - L.tagH * 0.5) + (k / 6) * L.tagH;
        maxTagOuterR = Math.max(maxTagOuterR, evalOuterR(sy));
    }
    const tagZ = maxTagOuterR + 0.016 * S;
    const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.3);
    const tagMesh = markNamedPart(makeMesh('vial_parchment_tag', tagGeo, matParchment));
    tagMesh.position.set(0, L.tagY, tagZ);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    mountSurfaceDecal('vial_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.82], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const waxGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.008 * S, 8)));
    waxGeo.rotateX(Math.PI * 0.5);
    const waxMesh = markNamedPart(makeMesh('vial_wax_seal', waxGeo, matWax));
    waxMesh.position.set(0, L.tagY + L.tagH * 0.36, tagZ + L.tagD * 0.5 + 0.003 * S);
    animGroup.add(waxMesh);
    waxGeo.dispose();

    const twinePts = [
        [0, L.bodyH + 0.062 * S, L.rNeck * 1.24],
        [0, L.bodyH * 0.92, evalOuterR(L.bodyH * 0.92) + 0.016 * S],
        [0, L.bodyH * 0.78, evalOuterR(L.bodyH * 0.78) + 0.018 * S],
        [0, L.tagY + L.tagH * 0.46, tagZ]
    ];
    const twineGeo = makeTaperedTube(twinePts, 0.0045 * S, 10, 6);
    animGroup.add(makeMesh('vial_tag_twine', twineGeo, matLeather));
    twineGeo.dispose();

    if (hasFiligreeCage) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.018 * S + (k / 8) * (L.bodyH + 0.012 * S);
                const r = evalOuterR(y) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`vial_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();

            const clawPts = [
                [c * (L.rBase * 1.06), 0.014 * S, s * (L.rBase * 1.06)],
                [c * (evalOuterR(L.bodyH * 0.14) + 0.012 * S), L.bodyH * 0.14, s * (evalOuterR(L.bodyH * 0.14) + 0.012 * S)],
                [c * (evalOuterR(L.bodyH * 0.28) + 0.010 * S), L.bodyH * 0.28, s * (evalOuterR(L.bodyH * 0.28) + 0.010 * S)]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.009 * S, 0.004 * S], 8, 6);
            animGroup.add(makeMesh(`vial_base_claw_${i + 1}`, clawGeo, matMetal));
            clawGeo.dispose();
        }

        const wireGeo = wrapRibbonOnSurface((y) => evalOuterR(y) + 0.006 * S, L.bodyH * 0.24, L.bodyH * 0.80, {
            turns: 2.0, samples: 32, thickness: 0.0045 * S, width: 0.0075 * S, embed: 0, profile: 'strap'
        });
        animGroup.add(markNamedPart(makeMesh('vial_spiral_wire', wireGeo, matMetal)));
        wireGeo.dispose();
    }

    if (hasArcaneRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyH * 0.50, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.22, 0, -0.18] });
        const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRingInner + L.rRingTube, L.rRingTube, 8, 28));
        ringGeo.rotateX(Math.PI * 0.5);
        const ringMesh = markNamedPart(makeMesh('vial_arcane_ring', ringGeo, matRing, false));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const nodeMesh = makeMesh(`vial_ring_star_${i + 1}`, nodeGeo, matCore, false);
            nodeMesh.position.set(Math.cos(a) * (L.rRingInner + L.rRingTube), 0, Math.sin(a) * (L.rRingInner + L.rRingTube));
            nodeMesh.userData.allowFloat = true;
            ringOffset.add(nodeMesh);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_vial_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}