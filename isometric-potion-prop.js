// Asset: isometric_potion_prop | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Direction: vinyl_chibi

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
    affordances: ['collectible_pickup', 'consumable_potion', 'isometric_prop'],
    sceneTags: ['potion', 'flask', 'isometric', 'loot', 'pickup', 'alchemy', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        potionType: { type: 'select', group: 'style', default: 'health', options: ['health', 'mana', 'stamina', 'arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.42, max: 0.88, step: 0.06 },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasCageAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Health Elixir',
            values: { potionType: 'health', accentColor: '', fillRatio: 0.74, bodyHeight: 1.0, hasCageAndTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Mana Vial',
            values: { potionType: 'mana', accentColor: '', fillRatio: 0.48, bodyHeight: 0.85, hasCageAndTag: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Alchemist Decanter',
            values: { potionType: 'arcane', accentColor: '', fillRatio: 0.88, bodyHeight: 1.25, hasCageAndTag: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Night Tonic',
            values: { potionType: 'mana', accentColor: '#00E5FF', fillRatio: 0.76, bodyHeight: 1.05, hasCageAndTag: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Emerald Antidote',
            values: { potionType: 'stamina', accentColor: '#3DDC84', fillRatio: 0.64, bodyHeight: 1.15, hasCageAndTag: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['alchemist_mortar_pestle', 'mana_crystal_cluster', 'wooden_potion_crate', 'dungeon_treasure_chest'],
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

    const potionType = pick(options.potionType, ['health', 'mana', 'stamina', 'arcane'], 'health');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.42, 0.88, 0.74);
    const bodyHeight = clamp(options.bodyHeight, 0.85, 1.25, 1.0);
    const hasCageAndTag = options.hasCageAndTag !== undefined ? Boolean(options.hasCageAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ potionType, accentColor, fillRatio, bodyHeight, hasCageAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity: potionType === 'arcane' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        health:  { liquid: '#E83254', meniscus: '#FF758F', wax: '#B8263C', cage: '#D4A24C', leather: '#5A3A22', label: 'HP+' },
        mana:    { liquid: '#2F81F7', meniscus: '#7CC4FF', wax: '#2759B8', cage: '#B8C4D0', leather: '#3B4254', label: 'MP+' },
        stamina: { liquid: '#2EB872', meniscus: '#7AF2B0', wax: '#267A4D', cage: '#C89B4B', leather: '#634328', label: 'SP+' },
        arcane:  { liquid: '#A34BF7', meniscus: '#DCA8FF', wax: '#7A28B8', cage: '#E6B84C', leather: '#473052', label: 'ARC' }
    };
    const pal = PALETTES[potionType] || PALETTES.health;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const menHex = resolveHex(accentColor, pal.meniscus);

    const bodyHVal = 0.255 * bodyHeight * S;
    const neckHVal = 0.095 * S;
    const L = strictLayout({
        S,
        rBase: 0.088 * S,
        rBelly: 0.146 * S,
        rNeck: 0.044 * S,
        bodyH: bodyHVal,
        neckH: neckHVal,
        corkTopY: bodyHVal + neckHVal + 0.058 * S,
        rGem: 0.022 * S,
        rSeal: 0.022 * S
    });

    const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
    });
    const matLiquid = makeMat('mat_potion_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.04,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.30,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_potion_meniscus', 'emissive_core', {
        color: menHex, roughness: 0.10, metalness: 0.06,
        emissive: menHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: menHex, dayEmissiveIntensity: 0.42,
        nightEmissive: menHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGem = makeMat('mat_potion_gem', 'emissive_core', {
        color: menHex, roughness: 0.10, metalness: 0.18,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.35,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCork = makeMat('mat_potion_cork', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.86, metalness: 0.0, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_potion_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_potion_brass', 'metal_hardware', {
        color: pal.cage, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWax = makeMat('mat_potion_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.34, metalness: 0.04
    });
    const matParchment = makeMat('mat_potion_parchment', 'cloth_accent', {
        color: '#F2E3C6', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });

    const matTagDecal = makeCanvasDecal('mat_potion_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.strokeRect(w * 0.10, h * 0.08, w * 0.80, h * 0.84);

        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.38, w * 0.20, 0, Math.PI * 2);
        ctx.strokeStyle = '#9C3B4B';
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.22);
        ctx.lineTo(w * 0.50, h * 0.54);
        ctx.moveTo(w * 0.34, h * 0.38);
        ctx.lineTo(w * 0.66, h * 0.38);
        ctx.stroke();

        ctx.fillStyle = '#3A2618';
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.50, h * 0.74, w * 0.70);
    }, { size: 256, roughness: 0.82, metalness: 0.0, alphaTest: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.potionType] || PALETTES.health;
        const g = rHex(applied.accentColor, p.liquid);
        const m = rHex(applied.accentColor, p.meniscus);
        if (matByName.mat_potion_brass) matByName.mat_potion_brass.color.set(p.cage);
        if (matByName.mat_potion_leather) matByName.mat_potion_leather.color.set(p.leather);
        if (matByName.mat_potion_wax) matByName.mat_potion_wax.color.set(p.wax);
        if (matByName.mat_potion_liquid) {
            matByName.mat_potion_liquid.color.set(g);
            setDayEmissive(matByName.mat_potion_liquid, g, 0.30);
            setNightEmissive(matByName.mat_potion_liquid, g, 1.25);
        }
        if (matByName.mat_potion_meniscus) {
            matByName.mat_potion_meniscus.color.set(m);
            setDayEmissive(matByName.mat_potion_meniscus, m, 0.42);
            setNightEmissive(matByName.mat_potion_meniscus, m, 1.45);
        }
        if (matByName.mat_potion_gem) {
            matByName.mat_potion_gem.color.set(m);
            setDayEmissive(matByName.mat_potion_gem, g, 0.35);
            setNightEmissive(matByName.mat_potion_gem, g, 1.55);
        }
    });

    const outerCurvePts = [
        [L.rBase, 0.000 * S],
        [L.rBelly * 0.88, L.bodyH * 0.16],
        [L.rBelly, L.bodyH * 0.46],
        [L.rBelly * 0.90, L.bodyH * 0.74],
        [L.rNeck * 1.32, L.bodyH * 0.92],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.76],
        [L.rNeck * 1.32, L.bodyH + L.neckH]
    ];

    const evalOuterR = (y) => {
        if (y <= outerCurvePts[0][1]) return outerCurvePts[0][0];
        for (let i = 0; i < outerCurvePts.length - 1; i++) {
            const [r0, y0] = outerCurvePts[i];
            const [r1, y1] = outerCurvePts[i + 1];
            if (y <= y1) {
                const t = y1 > y0 ? (y - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return outerCurvePts[outerCurvePts.length - 1][0];
    };

    const glassProfile = [
        [0, 0],
        ...outerCurvePts,
        [L.rNeck * 0.86, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH * 0.45],
        [0, L.bodyH + L.neckH * 0.45]
    ];
    const glassGeo = makeLatheProfile(glassProfile, 22);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const glassFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 1.04, 0], [L.rBase * 1.02, 0.016 * S], [L.rBase * 0.82, 0.018 * S], [0, 0.014 * S]
    ], 18));
    animGroup.add(makeMesh('flask_glass_foot', glassFootGeo, matGlass, false));
    glassFootGeo.dispose();

    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.036 * S) * fillRatio;
    const liqPts = [[0, liqBotY]];
    const liqSamples = 6;
    for (let i = 0; i <= liqSamples; i++) {
        const y = liqBotY + (liqTopY - liqBotY) * (i / liqSamples);
        const r = Math.max(0.012 * S, evalOuterR(y) - 0.013 * S);
        liqPts.push([r, y]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMen = Math.max(0.014 * S, evalOuterR(liqTopY) - 0.014 * S);
    const menGeo = makeLatheProfile([
        [0, liqTopY - 0.002 * S],
        [rMen * 0.94, liqTopY - 0.002 * S],
        [rMen, liqTopY + 0.006 * S],
        [rMen * 0.78, liqTopY + 0.003 * S],
        [0, liqTopY + 0.002 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('flask_liquid_meniscus', menGeo, matMeniscus, false)));
    menGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.032, 0.92, 0.022, 1.05],
        [2, -0.034, 0.84, -0.016, 0.85],
        [3, 0.008, 0.95, -0.028, 0.75],
        [4, -0.018, 0.72, 0.030, 0.90]
    ]) {
        const bubY = liqBotY + (liqTopY - liqBotY) * byFrac;
        const maxBubR = Math.max(0.010 * S, evalOuterR(bubY) - 0.028 * S);
        const dist = Math.hypot(bx * S, bz * S);
        const clampScale = dist > maxBubR ? maxBubR / dist : 1.0;
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(bx * S * clampScale, Math.min(liqTopY + 0.004 * S, bubY), bz * S * clampScale);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.44],
        [L.rNeck * 0.80, L.bodyH + L.neckH * 0.44],
        [L.rNeck * 0.96, L.bodyH + L.neckH + 0.012 * S],
        [L.rNeck * 1.12, L.corkTopY - 0.008 * S],
        [L.rNeck * 1.02, L.corkTopY],
        [0, L.corkTopY + 0.004 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.92, L.bodyH + L.neckH - 0.014 * S],
        [L.rNeck * 1.38, L.bodyH + L.neckH - 0.008 * S],
        [L.rNeck * 1.38, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.92, L.bodyH + L.neckH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('flask_lip_rim', lipRimGeo, matBrass));
    lipRimGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.006 * S],
        [L.rNeck * 1.30, L.bodyH + 0.012 * S],
        [L.rNeck * 1.30, L.bodyH + 0.044 * S],
        [L.rNeck * 0.96, L.bodyH + 0.050 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(ang) * L.rNeck * 1.28, L.bodyH + 0.028 * S, Math.sin(ang) * L.rNeck * 1.28);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const leatherWrapGeo = wrapRibbonOnSurface(
        (y) => evalOuterR(y) + 0.003 * S,
        L.bodyH + 0.048 * S,
        L.bodyH + L.neckH - 0.016 * S,
        { turns: 2.5, samples: 36, thickness: 0.007 * S, width: 0.011 * S, embed: 0.002 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('flask_leather_cord', leatherWrapGeo, matLeather)));
    leatherWrapGeo.dispose();

    const hookPts = [
        [0, L.bodyH + 0.040 * S, -L.rNeck * 1.22],
        [0, L.bodyH + 0.044 * S, -L.rNeck * 1.65],
        [0, L.bodyH + 0.026 * S, -L.rNeck * 1.78],
        [0, L.bodyH + 0.012 * S, -L.rNeck * 1.56],
        [0, L.bodyH + 0.014 * S, -L.rNeck * 1.22]
    ];
    const backHookGeo = makeTaperedTube(hookPts, 0.0055 * S, 12, 6, { profile: 'round' });
    animGroup.add(makeMesh('flask_back_hook', backHookGeo, matBrass));
    backHookGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.corkTopY - 0.004 * S],
        [L.rNeck * 0.72, L.corkTopY - 0.004 * S],
        [L.rNeck * 0.62, L.corkTopY + 0.016 * S],
        [L.rNeck * 0.44, L.corkTopY + 0.016 * S],
        [0, L.corkTopY + 0.008 * S]
    ], 12));
    animGroup.add(makeMesh('flask_cork_bezel', bezelGeo, matBrass));
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.corkTopY + 0.024 * S, 0], {
        role: 'energy_core',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.85 }
    });
    const gemRawGeo = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRawGeo.scale(0.85, 1.18, 0.85);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
    corePivot.add(markNamedPart(makeMesh('flask_crown_gem', gemGeo, matGem)));
    gemGeo.dispose();

    if (hasCageAndTag) {
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBase * 1.10, 0],
            [L.rBase * 1.14, 0.024 * S],
            [L.rBase * 1.03, 0.026 * S],
            [L.rBase * 0.92, 0.010 * S],
            [0, 0.008 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('flask_base_ring', footRingGeo, matBrass)));
        footRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.016 * S + (k / 8) * (L.bodyH + 0.012 * S);
                const r = evalOuterR(y) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();
        }

        const bellyY = L.bodyH * 0.46;
        const rBandIn = evalOuterR(bellyY) + 0.004 * S;
        const rBandOut = evalOuterR(bellyY) + 0.014 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBandIn, bellyY - 0.014 * S],
            [rBandOut, bellyY - 0.010 * S],
            [rBandOut, bellyY + 0.010 * S],
            [rBandIn, bellyY + 0.014 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('flask_belly_band', bandGeo, matBrass)));
        bandGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const riv = makeMesh(`flask_belly_rivet_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(Math.cos(ang) * (rBandOut + 0.002 * S), bellyY, Math.sin(ang) * (rBandOut + 0.002 * S));
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [L.rSeal, -0.006 * S], [L.rSeal * 1.06, 0],
            [L.rSeal * 0.88, 0.007 * S], [0, 0.008 * S]
        ], 12));
        const sealMesh = markNamedPart(makeMesh('flask_wax_seal', sealGeo, matWax));
        sealMesh.rotation.x = Math.PI * 0.5;
        sealMesh.position.set(0, L.bodyH + 0.026 * S, L.rNeck * 1.32 + 0.004 * S);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        const tagW = 0.064 * S;
        const tagH = 0.084 * S;
        const tagD = 0.008 * S;
        const tagCenterY = L.bodyH * 0.62;
        const tagBotY = tagCenterY - tagH * 0.5;
        const tagTopY = tagCenterY + tagH * 0.5;
        let maxSpanR = 0;
        for (let k = 0; k <= 6; k++) {
            const sampleY = tagBotY + (tagTopY - tagBotY) * (k / 6);
            maxSpanR = Math.max(maxSpanR, evalOuterR(sampleY));
        }
        const tagZ = maxSpanR + 0.018 * S;

        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('flask_parchment_tag', tagGeo, matParchment));
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_decal', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.86], {
            face: '+z',
            surfaceOffset: 0.0045,
            parent: animGroup
        });

        const cordStartY = L.bodyH + 0.022 * S;
        const cordMidY = (cordStartY + tagTopY) * 0.5;
        const cordPts = [
            [0, cordStartY, L.rNeck * 1.28],
            [0, cordMidY, Math.max(evalOuterR(cordMidY) + 0.012 * S, tagZ * 0.86)],
            [0, tagTopY - 0.004 * S, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0035 * S, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh('flask_tag_string', cordGeo, matLeather));
        cordGeo.dispose();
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