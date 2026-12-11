// Asset: cerulean_mana_flask_decanter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'cerulean_mana_flask_decanter',
    name: 'Cerulean Mana Flask Decanter',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'alchemical_decanter'],
    sceneTags: ['mana', 'potion', 'flask', 'decanter', 'cerulean', 'alchemy', 'magic', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.45, max: 0.90, step: 0.05 },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasFiligreeCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cerulean Mana Decanter',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.76, bodyHeight: 1.0, hasFiligreeCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Mana Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.50, bodyHeight: 0.85, hasFiligreeCage: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Archmage Grand Decanter',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, bodyHeight: 1.22, hasFiligreeCage: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Astral Night Brew',
            values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.80, bodyHeight: 1.05, hasFiligreeCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Crystal Carafe',
            values: { rarity: 'legendary', accentColor: '#38BDF8', fillRatio: 0.65, bodyHeight: 1.15, hasFiligreeCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crimson_vitality_elixir_vial', 'alchemist_brass_distiller', 'arcane_spellbook_pedestal', 'golden_mana_crystal_shard'],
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
    const bodyHeight = clamp(options.bodyHeight, 0.85, 1.25, 1.0);
    const hasFiligreeCage = options.hasFiligreeCage !== undefined ? Boolean(options.hasFiligreeCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, bodyHeight, hasFiligreeCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { liquid: '#1E88E5', meniscus: '#7DD3FC', metal: '#A8B5C4', cork: '#9C6B3F', wax: '#2F6FD6', glass: '#DDF5FF' },
        epic: { liquid: '#00A8FF', meniscus: '#80F2FF', metal: '#D4A24C', cork: '#8B5A32', wax: '#1D4ED8', glass: '#D4F3FF' },
        legendary: { liquid: '#00D4FF', meniscus: '#B8FBFF', metal: '#E6B84C', cork: '#7A4A28', wax: '#C93B4B', glass: '#E2F8FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);

    const L = strictLayout({
        S,
        bodyH: 0.285 * bodyHeight * S,
        neckH: 0.115 * S,
        rBase: 0.092 * S,
        rBelly: 0.148 * S,
        rNeck: 0.043 * S,
        rRim: 0.056 * S,
        liqBotY: 0.018 * S,
        tagW: 0.056 * S,
        tagH: 0.078 * S,
        tagD: 0.010 * S
    });
    const topY = L.bodyH + L.neckH;
    const liqTopY = L.liqBotY + (L.bodyH - 0.036 * S) * fillRatio;

    const evalOuterR = (y) => {
        if (y <= 0) return L.rBase;
        if (y >= L.bodyH) {
            const v = Math.min(1, (y - L.bodyH) / L.neckH);
            return L.rNeck + (L.rRim - L.rNeck) * Math.pow(v, 3);
        }
        const u = y / L.bodyH;
        const swell = Math.sin(Math.pow(u, 0.82) * Math.PI);
        const baseLerp = L.rBase * (1 - u) + L.rNeck * u;
        return baseLerp + (L.rBelly - baseLerp) * Math.pow(swell, 0.92);
    };

    const matGlass = makeMat('mat_decanter_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_mana_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.12, metalness: 0.08,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.40 : 0.38,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.38,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_mana_meniscus', 'emissive_core', {
        color: pal.meniscus, roughness: 0.10, metalness: 0.10,
        emissive: pal.meniscus, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: pal.meniscus, dayEmissiveIntensity: 0.48,
        nightEmissive: pal.meniscus, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_crystal_finial', 'emissive_core', {
        color: liqHex, roughness: 0.10, metalness: 0.16,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.28,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matCork = makeMat('mat_cork_stopper', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_brass_filigree', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matParchment = makeMat('mat_parchment_tag', 'cloth_accent', {
        color: '#F3E5C8', roughness: 0.80, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_wax_seal', 'secondary_trim', {
        color: pal.wax, roughness: 0.44, metalness: 0.04
    });

    const matTagDecal = makeCanvasDecal('mat_mana_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#0B6BCB';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.72, h * 0.48);
        ctx.lineTo(w * 0.5, h * 0.72);
        ctx.lineTo(w * 0.28, h * 0.48);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#00A8FF';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4A2E19';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('MANA', w * 0.5, h * 0.88, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_brass_filigree) matByName.mat_brass_filigree.color.set(p.metal);
        if (matByName.mat_cork_stopper) matByName.mat_cork_stopper.color.set(p.cork);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_decanter_glass) matByName.mat_decanter_glass.color.set(p.glass);
        if (matByName.mat_mana_liquid) {
            matByName.mat_mana_liquid.color.set(g);
            setDayEmissive(matByName.mat_mana_liquid, g, 0.38);
            setNightEmissive(matByName.mat_mana_liquid, g, 1.40);
        }
        if (matByName.mat_crystal_finial) {
            matByName.mat_crystal_finial.color.set(g);
            setDayEmissive(matByName.mat_crystal_finial, g, 0.28);
            setNightEmissive(matByName.mat_crystal_finial, g, 1.25);
        }
        if (matByName.mat_mana_meniscus) {
            matByName.mat_mana_meniscus.color.set(p.meniscus);
            setDayEmissive(matByName.mat_mana_meniscus, p.meniscus, 0.48);
            setNightEmissive(matByName.mat_mana_meniscus, p.meniscus, 1.55);
        }
    });

    // Primary Decanter Glass Vessel
    const glassPts = [[0, 0]];
    for (let i = 0; i <= 14; i++) {
        const y = (i / 14) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    for (let i = 1; i <= 6; i++) {
        const y = L.bodyH + (i / 6) * L.neckH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push([L.rNeck * 0.84, topY], [L.rNeck * 0.84, L.bodyH]);
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('decanter_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Opaque Glossy/Emissive Inner Cerulean Mana Liquid (Zero Z-Sort Flicker)
    const liqPts = [[0, L.liqBotY]];
    for (let i = 0; i <= 10; i++) {
        const y = L.liqBotY + (i / 10) * (liqTopY - L.liqBotY);
        liqPts.push([Math.max(0.016 * S, evalOuterR(y) - 0.013 * S), y]);
    }
    liqPts.push([0, liqTopY - 0.004 * S]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('decanter_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = Math.max(0.018 * S, evalOuterR(liqTopY) - 0.014 * S);
    const meniscusGeo = makeLatheProfile([
        [rMeniscus * 0.80, liqTopY - 0.003 * S],
        [rMeniscus, liqTopY],
        [rMeniscus * 0.96, liqTopY + 0.004 * S],
        [rMeniscus * 0.76, liqTopY + 0.001 * S]
    ], 18);
    animGroup.add(makeMesh('decanter_meniscus_ring', meniscusGeo, matMeniscus, false));
    meniscusGeo.dispose();

    // Suspended Mana Core Pivot (Standard Energy Core Node)
    const coreY = L.liqBotY + (liqTopY - L.liqBotY) * 0.50;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.007 * S, bobHz: 0.80 }
    });
    const coreCrystalGeo = makeFaceted(makeLatheProfile([
        [0, -0.036 * S], [0.022 * S, 0], [0, 0.036 * S]
    ], 6));
    corePivot.add(markNamedPart(makeMesh('decanter_mana_core', coreCrystalGeo, matMeniscus, false)));
    coreCrystalGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
    for (const [mi, mx, my, mz] of [[1, 0.042, 0.012, 0.015], [2, -0.038, -0.014, -0.018]]) {
        const mote = makeMesh(`decanter_mana_mote_${mi}`, moteGeo, matMeniscus, false);
        mote.position.set(mx * S, my * S, mz * S);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.036, 0.28, 0.026, 1.0],
        [2, -0.040, 0.54, 0.018, 0.85],
        [3, 0.016, 0.72, -0.034, 0.75],
        [4, -0.020, 0.36, -0.036, 0.90]
    ]) {
        const bub = makeMesh(`decanter_mana_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(bx * S, Math.min(liqTopY - 0.018 * S, L.liqBotY + (liqTopY - L.liqBotY) * byFrac), bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // Cork Stopper + Faceted Crystal Decanter Finial
    const corkTopY = topY + 0.048 * S;
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.35],
        [L.rNeck * 0.79, L.bodyH + L.neckH * 0.35],
        [L.rNeck * 0.96, topY + 0.004 * S],
        [L.rNeck * 1.04, corkTopY],
        [0, corkTopY + 0.004 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('decanter_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const stopperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.004 * S],
        [L.rNeck * 1.08, corkTopY - 0.004 * S],
        [L.rNeck * 1.12, corkTopY + 0.012 * S],
        [L.rNeck * 0.72, corkTopY + 0.022 * S],
        [0, corkTopY + 0.022 * S]
    ], 14));
    animGroup.add(makeMesh('decanter_stopper_collar', stopperCollarGeo, matBrass));
    stopperCollarGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, corkTopY + 0.016 * S],
        [L.rNeck * 0.62, corkTopY + 0.024 * S],
        [L.rNeck * 1.06, corkTopY + 0.056 * S],
        [L.rNeck * 0.66, corkTopY + 0.088 * S],
        [0, corkTopY + 0.098 * S]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('decanter_crystal_finial', finialGeo, matCrystal)));
    finialGeo.dispose();

    // Base Bezel, Neck Collar, Pouring Lip Rim & Studs
    const baseBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase + 0.006 * S, 0], [L.rBase + 0.008 * S, 0.014 * S],
        [L.rBase * 0.90, 0.014 * S], [0, 0.006 * S]
    ], 18));
    animGroup.add(makeMesh('decanter_base_bezel', baseBezelGeo, matBrass));
    baseBezelGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.010 * S],
        [L.rNeck * 1.28, L.bodyH + 0.016 * S],
        [L.rNeck * 1.28, L.bodyH + 0.044 * S],
        [L.rNeck * 0.96, L.bodyH + 0.050 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('decanter_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, topY - 0.012 * S],
        [L.rRim * 1.08, topY - 0.006 * S],
        [L.rRim * 1.08, topY + 0.008 * S],
        [L.rNeck * 0.88, topY + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('decanter_lip_rim', lipRimGeo, matBrass));
    lipRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const stud = makeMesh(`decanter_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rNeck * 1.26, L.bodyH + 0.030 * S, Math.sin(a) * L.rNeck * 1.26);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Filigree Brass Cage, Decanter Handle, Neck Wire & Hanging Arcane Tag
    if (hasFiligreeCage) {
        const footCradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBase + 0.014 * S, 0], [L.rBase + 0.018 * S, 0.022 * S],
            [L.rBase + 0.004 * S, 0.028 * S], [L.rBase * 0.86, 0.016 * S], [0, 0.008 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('decanter_foot_cradle', footCradleGeo, matBrass)));
        footCradleGeo.dispose();

        const waistY = L.bodyH * 0.42;
        const rWaist = evalOuterR(waistY) + 0.009 * S;
        const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rWaist - 0.003 * S, waistY - 0.010 * S],
            [rWaist + 0.005 * S, waistY - 0.008 * S],
            [rWaist + 0.005 * S, waistY + 0.008 * S],
            [rWaist - 0.003 * S, waistY + 0.010 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('decanter_waist_band', waistBandGeo, matBrass)));
        waistBandGeo.dispose();

        const bossGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);

            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.016 * S + (k / 8) * (L.bodyH + 0.008 * S);
                const r = evalOuterR(y) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.007 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`decanter_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();

            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = 0.014 * S + (k / 4) * (L.bodyH * 0.26);
                const r = evalOuterR(y) + 0.011 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.009 * S, 0.006 * S, 0.004 * S], 8, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`decanter_base_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();

            const boss = makeMesh(`decanter_waist_boss_${i + 1}`, bossGeo, matBrass);
            boss.position.set(c * (rWaist + 0.003 * S), waistY, s * (rWaist + 0.003 * S));
            animGroup.add(boss);
        }
        bossGeo.dispose();

        // Sculpted Rear Decanter Pouring Handle (-Z, Back-3/4 Focal Detail)
        const handlePts = [
            [0, L.bodyH + 0.028 * S, -(L.rNeck * 1.12)],
            [0, L.bodyH + 0.048 * S, -(L.rNeck + 0.068 * S)],
            [0, L.bodyH * 0.84, -(L.rBelly + 0.066 * S)],
            [0, L.bodyH * 0.60, -(L.rBelly + 0.062 * S)],
            [0, waistY + 0.006 * S, -(rWaist + 0.024 * S)],
            [0, waistY, -(rWaist - 0.004 * S)]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.010 * S, 0.012 * S, 0.013 * S, 0.011 * S, 0.009 * S, 0.010 * S], 16, 8, { profile: 'strap', aspect: 1.35 });
        animGroup.add(markNamedPart(makeMesh('decanter_handle_arch', handleGeo, matBrass)));
        handleGeo.dispose();

        const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.026 * S, 0.005 * S, 2, 2.3));
        const thumbMesh = makeMesh('decanter_handle_thumb', thumbGeo, matBrass);
        thumbMesh.position.set(0, L.bodyH + 0.052 * S, -(L.rNeck + 0.056 * S));
        thumbMesh.rotation.x = -0.35;
        animGroup.add(thumbMesh);
        thumbGeo.dispose();

        const mountGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const mountTop = makeMesh('decanter_handle_mount_top', mountGeo, matBrass);
        mountTop.position.set(0, L.bodyH + 0.028 * S, -(L.rNeck * 1.24));
        animGroup.add(mountTop);
        const mountBot = makeMesh('decanter_handle_mount_bot', mountGeo, matBrass);
        mountBot.position.set(0, waistY, -(rWaist + 0.002 * S));
        animGroup.add(mountBot);
        mountGeo.dispose();

        // Spiral Brass Wire Wrap around Neck
        const wireGeo = wrapRibbonOnSurface(
            (y) => evalOuterR(y) + 0.003 * S,
            L.bodyH + 0.048 * S,
            topY - 0.018 * S,
            { turns: 2.5, samples: 28, thickness: 0.004 * S, width: 0.005 * S, profile: 'round' }
        );
        animGroup.add(makeMesh('decanter_neck_wire', wireGeo, matBrass));
        wireGeo.dispose();

        // Hanging Arcane Parchment Tag (+Z Front, Staggered Between Ribs, Full-Height Clearance)
        const tagY = L.bodyH * 0.56;
        let maxRInTagSpan = 0;
        for (let k = 0; k <= 8; k++) {
            const sy = tagY - L.tagH * 0.55 + (k / 8) * (L.tagH * 1.10);
            maxRInTagSpan = Math.max(maxRInTagSpan, evalOuterR(sy));
        }
        const tagZ = maxRInTagSpan + 0.015 * S + L.tagD * 0.5;

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.004 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('decanter_hang_tag', tagGeo, matParchment));
        tagMesh.position.set(0, tagY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('decanter_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.64], {
            face: '+z',
            surfaceOffset: 0.0045,
            offsetUV: [0, -0.009 * S],
            parent: animGroup
        });

        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.013 * S, 0.005 * S], [0.009 * S, 0.007 * S], [0, 0.006 * S]
        ], 12));
        const sealMesh = makeMesh('decanter_wax_seal', sealGeo, matWax);
        sealMesh.rotation.x = Math.PI * 0.5;
        sealMesh.position.set(0, tagY + L.tagH * 0.34, tagZ + L.tagD * 0.5 - 0.001 * S);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        const cordPts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const cy = (L.bodyH + 0.026 * S) * (1 - t) + (tagY + L.tagH * 0.44) * t;
            const cz = Math.max(evalOuterR(cy) + 0.012 * S, (L.rNeck * 1.24) * (1 - t) + tagZ * t);
            cordPts.push([0, cy, cz]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0035 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('decanter_tag_cord', cordGeo, matBrass));
        cordGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_decanter_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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