// Asset: elixir_of_wrath_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Broad-shouldered crimson wrath flask with opaque glowing core, forged iron claw cage, horned collar & wax-sealed rune tag.
export const meta = {
    id: 'elixir_of_wrath_bottle',
    name: 'Elixir of Wrath Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'buff_elixir'],
    sceneTags: ['potion', 'elixir', 'wrath', 'flask', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.45, max: 0.90, step: 0.05 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.34, step: 0.02 },
        hasIronCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Wrath Elixir',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.78, bodyHeight: 0.28, hasIronCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Fury Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.50, bodyHeight: 0.22, hasIronCage: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Berserker Grand Flagon',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, bodyHeight: 0.34, hasIronCage: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Molten Night Rage',
            values: { rarity: 'epic', accentColor: '#FF5500', fillRatio: 0.82, bodyHeight: 0.28, hasIronCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Uncaged Blood Draught',
            values: { rarity: 'legendary', accentColor: '#D91B3A', fillRatio: 0.68, bodyHeight: 0.30, hasIronCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['berserker_war_axe', 'alchemist_brewing_cauldron', 'elixir_of_iron_flask', 'rage_aura_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.78);
    const bodyHeight = clamp(options.bodyHeight, 0.22, 0.34, 0.28);
    const hasIronCage = options.hasIronCage !== undefined ? Boolean(options.hasIronCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, bodyHeight, hasIronCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { liquid: '#D93829', core: '#FF8C3B', iron: '#434B56', brass: '#C49A48', wax: '#9E242E', cork: '#9C6B3F', leather: '#5A3A22' },
        epic: { liquid: '#C91E32', core: '#FF6B2B', iron: '#363C45', brass: '#D4A24C', wax: '#8E1928', cork: '#8B5A32', leather: '#4E311E' },
        legendary: { liquid: '#E01A3F', core: '#FFB02E', iron: '#2A2F38', brass: '#E8BC54', wax: '#7A1224', cork: '#7A4A28', leather: '#422818' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const coreHex = resolveHex(accentColor, pal.core);

    const bodyH = bodyHeight * S;
    const neckH = 0.098 * S;
    const rBelly = 0.146 * S;
    const rNeck = 0.048 * S;
    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (bodyH - 0.032 * S) * fillRatio;

    const L = strictLayout({
        S,
        bodyH,
        neckH,
        rBelly,
        rNeck,
        liqBotY,
        liqTopY,
        coreY: liqBotY + (liqTopY - liqBotY) * 0.54,
        tagW: 0.058 * S,
        tagH: 0.078 * S,
        tagD: 0.009 * S,
        tagMidY: bodyH * 0.50,
        rSeal: 0.017 * S
    });

    const matGlass = makeMat('mat_wrath_glass', 'glass_clear', {
        color: '#E6D8DC', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_wrath_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.25 : 0.34,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.34,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matCore = makeMat('mat_wrath_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.16,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.65,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matIron = makeMat('mat_wrath_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_wrath_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matCork = makeMat('mat_wrath_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matLeather = makeMat('mat_wrath_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matParchment = makeMat('mat_wrath_parchment', 'cloth_accent', {
        color: '#EBD9B7', roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_wrath_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.44, metalness: 0.04
    });

    const matTagDecal = makeCanvasDecal('mat_wrath_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5B3420';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);

        ctx.fillStyle = '#9E1B28';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.20);
        ctx.lineTo(w * 0.67, h * 0.44);
        ctx.lineTo(w * 0.57, h * 0.44);
        ctx.lineTo(w * 0.63, h * 0.62);
        ctx.lineTo(w * 0.50, h * 0.53);
        ctx.lineTo(w * 0.37, h * 0.62);
        ctx.lineTo(w * 0.43, h * 0.44);
        ctx.lineTo(w * 0.33, h * 0.44);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#3B1E16';
        ctx.font = `bold ${Math.round(h * 0.14)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WRATH', w * 0.50, h * 0.78, w * 0.76);
    }, { width: 256, height: 320, roughness: 0.78, metalness: 0.0, alphaTest: 0.25 });

    const matSealDecal = makeCanvasDecal('mat_wrath_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.08;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F2C96B';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.22);
        ctx.lineTo(w * 0.68, h * 0.58);
        ctx.lineTo(w * 0.50, h * 0.49);
        ctx.lineTo(w * 0.32, h * 0.58);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.12, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const gLiq = rHex(applied.accentColor, p.liquid);
        const gCore = rHex(applied.accentColor, p.core);
        if (matByName.mat_wrath_iron) matByName.mat_wrath_iron.color.set(p.iron);
        if (matByName.mat_wrath_brass) matByName.mat_wrath_brass.color.set(p.brass);
        if (matByName.mat_wrath_wax) matByName.mat_wrath_wax.color.set(p.wax);
        if (matByName.mat_wrath_cork) matByName.mat_wrath_cork.color.set(p.cork);
        if (matByName.mat_wrath_leather) matByName.mat_wrath_leather.color.set(p.leather);
        if (matByName.mat_wrath_liquid) {
            matByName.mat_wrath_liquid.color.set(gLiq);
            setDayEmissive(matByName.mat_wrath_liquid, gLiq, 0.34);
            setNightEmissive(matByName.mat_wrath_liquid, gLiq, 1.25);
        }
        if (matByName.mat_wrath_core) {
            matByName.mat_wrath_core.color.set(gCore);
            setDayEmissive(matByName.mat_wrath_core, gCore, 0.65);
            setNightEmissive(matByName.mat_wrath_core, gCore, 1.65);
        }
    });

    const outerProfile = [
        [L.rBelly * 0.62, 0],
        [L.rBelly * 0.78, L.bodyH * 0.14],
        [L.rBelly * 0.96, L.bodyH * 0.38],
        [L.rBelly * 1.00, L.bodyH * 0.58],
        [L.rBelly * 0.88, L.bodyH * 0.78],
        [L.rNeck * 1.32, L.bodyH * 0.92],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.76],
        [L.rNeck * 1.32, L.bodyH + L.neckH * 0.92],
        [L.rNeck * 1.28, L.bodyH + L.neckH]
    ];

    const evalOuterR = (y) => {
        if (y <= outerProfile[0][1]) return outerProfile[0][0];
        for (let i = 1; i < outerProfile.length; i++) {
            const [r0, y0] = outerProfile[i - 1];
            const [r1, y1] = outerProfile[i];
            if (y <= y1) {
                const t = y1 > y0 ? (y - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return outerProfile[outerProfile.length - 1][0];
    };

    const evalMaxOuterR = (y0, y1) => {
        let maxR = 0;
        for (let i = 0; i <= 12; i++) {
            const y = y0 + (y1 - y0) * (i / 12);
            const r = evalOuterR(y);
            if (r > maxR) maxR = r;
        }
        return maxR;
    };

    const glassPts = [
        [0, 0],
        ...outerProfile,
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH * 0.96]
    ];
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqPts = [[0, L.liqBotY]];
    for (let k = 0; k <= 7; k++) {
        const y = L.liqBotY + (L.liqTopY - L.liqBotY) * (k / 7);
        liqPts.push([evalOuterR(y) * 0.85, y]);
    }
    liqPts.push([0, L.liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(L.liqTopY) * 0.85;
    const meniscusGeo = new THREE.TorusGeometry(rMeniscus * 0.92, 0.0055 * S, 8, 20);
    meniscusGeo.rotateX(Math.PI * 0.5);
    const meniscusMesh = makeMesh('flask_liquid_meniscus', meniscusGeo, matCore, false);
    meniscusMesh.position.set(0, L.liqTopY + 0.002 * S, 0);
    animGroup.add(meniscusMesh);
    meniscusGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.1 }
    });
    const rawCoreGeo = new THREE.OctahedronGeometry(0.028 * S, 0);
    rawCoreGeo.scale(0.85, 1.35, 0.85);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo));
    const coreMesh = markNamedPart(makeMesh('flask_wrath_core', coreGeo, matCore, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    for (const [si, sx, sy, sz] of [[1, 0.042, 0.014, 0.018], [2, -0.040, -0.012, -0.020]]) {
        const shard = makeMesh(`flask_core_shard_${si}`, shardGeo, matCore, false);
        shard.position.set(sx * S, sy * S, sz * S);
        shard.rotation.set(0.4 * si, 0.7 * si, 0.3);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.032, 0.30, 0.024, 1.0],
        [2, -0.036, 0.48, -0.022, 0.88],
        [3, 0.014, 0.68, -0.034, 0.76],
        [4, -0.022, 0.24, 0.034, 0.92],
        [5, 0.026, 0.82, 0.018, 0.68]
    ]) {
        const bubY = Math.min(L.liqTopY - 0.016 * S, L.liqBotY + (L.liqTopY - L.liqBotY) * byFrac);
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matCore, false);
        bub.position.set(bx * S, bubY, bz * S);
        bub.scale.setScalar(bs);
        bub.userData.allowFloat = true;
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBelly * 0.66, 0], [L.rBelly * 0.70, 0.016 * S], [L.rBelly * 0.62, 0.020 * S], [0, 0.010 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flask_base_plinth', basePlinthGeo, matIron)));
    basePlinthGeo.dispose();

    const stopperOffset = makeOffsetGroup(animGroup, 'stopper_tilt_offset', {
        rot: [0.03, 0, -0.05],
        pos: [0, L.bodyH + L.neckH * 0.50, 0]
    });
    const corkGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 0.80, 0], [L.rNeck * 0.94, L.neckH * 0.52],
        [L.rNeck * 1.08, L.neckH * 0.92], [L.rNeck * 0.96, L.neckH * 1.06], [0, L.neckH * 1.08]
    ], 14);
    stopperOffset.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const capY = L.neckH * 1.00;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capY], [L.rNeck * 0.86, capY], [L.rNeck * 0.92, capY + 0.014 * S],
        [L.rNeck * 0.66, capY + 0.024 * S], [0, capY + 0.026 * S]
    ], 12));
    stopperOffset.add(markNamedPart(makeMesh('flask_stopper_cap', capGeo, matBrass)));
    capGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, 2.2));
    const crownMesh = makeMesh('flask_stopper_crown', crownGeo, matIron);
    crownMesh.position.set(0, capY + 0.028 * S, 0);
    crownMesh.rotation.y = Math.PI * 0.25;
    stopperOffset.add(crownMesh);
    crownGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0038 * S, 8, 16);
    const pullRing = makeMesh('flask_stopper_ring', pullRingGeo, matBrass);
    pullRing.position.set(0, capY + 0.044 * S, 0);
    stopperOffset.add(pullRing);
    pullRingGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.008 * S], [L.rNeck * 1.34, L.bodyH + 0.014 * S],
        [L.rNeck * 1.38, L.bodyH + 0.036 * S], [L.rNeck * 1.28, L.bodyH + 0.052 * S],
        [L.rNeck * 0.96, L.bodyH + 0.054 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', collarGeo, matIron)));
    collarGeo.dispose();

    const twineGeo = makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.052 * S], [L.rNeck * 1.22, L.bodyH + 0.056 * S],
        [L.rNeck * 1.20, L.bodyH + 0.072 * S], [L.rNeck * 0.98, L.bodyH + 0.074 * S]
    ], 14);
    animGroup.add(makeMesh('flask_neck_twine', twineGeo, matLeather));
    twineGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.014 * S], [L.rNeck * 1.38, L.bodyH + L.neckH - 0.008 * S],
        [L.rNeck * 1.38, L.bodyH + L.neckH + 0.008 * S], [L.rNeck * 0.88, L.bodyH + L.neckH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('flask_lip_rim', lipGeo, matBrass));
    lipGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rNeck * 1.36, L.bodyH + 0.032 * S, Math.sin(a) * L.rNeck * 1.36);
        animGroup.add(stud);
    }
    studGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const hornPts = [
            [sgn * L.rNeck * 1.10, L.bodyH + 0.030 * S, 0],
            [sgn * L.rNeck * 1.68, L.bodyH + 0.044 * S, -0.004 * S],
            [sgn * L.rNeck * 2.02, L.bodyH + 0.078 * S, -0.008 * S],
            [sgn * L.rNeck * 1.88, L.bodyH + 0.116 * S, -0.004 * S]
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.012 * S, 0.010 * S, 0.007 * S, 0.002 * S], 10, 8));
        animGroup.add(markNamedPart(makeMesh(`flask_collar_horn_${side}`, hornGeo, matBrass)));
        hornGeo.dispose();
    }

    if (hasIronCage) {
        const footTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBelly * 0.64, 0.012 * S], [L.rBelly * 0.74, 0.016 * S],
            [L.rBelly * 0.74, 0.028 * S], [L.rBelly * 0.64, 0.028 * S]
        ], 18));
        animGroup.add(makeMesh('flask_base_ring', footTrimGeo, matBrass));
        footTrimGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.010 * S, 0.024 * S, 5)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);

            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.018 * S + (k / 8) * (L.bodyH + 0.012 * S);
                const r = evalOuterR(y) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap' });
            animGroup.add(markNamedPart(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matIron)));
            ribGeo.dispose();

            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = 0.014 * S + (k / 4) * (L.bodyH * 0.26);
                const r = evalOuterR(y) + 0.011 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.013 * S, 0.011 * S, 0.009 * S, 0.006 * S, 0.003 * S], 8, 6);
            animGroup.add(makeMesh(`flask_base_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();

            const ySpike = L.bodyH * 0.58;
            const rSpike = evalOuterR(ySpike) + 0.016 * S;
            const spike = makeMesh(`flask_rib_spike_${i + 1}`, spikeGeo, matBrass);
            spike.position.set(c * rSpike, ySpike, s * rSpike);
            spike.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(c, 0.12, s).normalize());
            animGroup.add(spike);
        }
        spikeGeo.dispose();

        const yTagBot = L.tagMidY - L.tagH * 0.5;
        const yTagTop = L.tagMidY + L.tagH * 0.5;
        const maxTagSpanR = evalMaxOuterR(yTagBot, yTagTop);
        const zTag = maxTagSpanR + L.tagD * 0.5 + 0.009 * S;

        const cordPts = [
            [0, L.bodyH + 0.032 * S, L.rNeck * 1.24],
            [0, L.bodyH * 0.88, evalOuterR(L.bodyH * 0.88) + 0.011 * S],
            [0, L.bodyH * 0.72, evalOuterR(L.bodyH * 0.72) + 0.012 * S],
            [0, yTagTop - 0.004 * S, zTag]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, 10, 6);
        animGroup.add(makeMesh('flask_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('flask_parchment_tag', tagGeo, matParchment));
        tagMesh.position.set(0, L.tagMidY, zTag);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.72], {
            face: '+z',
            surfaceOffset: 0.0045,
            offsetUV: [0, -0.007 * S],
            conformToSurface: 'auto',
            parent: animGroup
        });

        const sealGeo = makeLatheProfile([
            [0, -0.004 * S], [L.rSeal * 0.92, -0.004 * S], [L.rSeal, 0],
            [L.rSeal * 0.88, 0.005 * S], [0, 0.005 * S]
        ], 14);
        sealGeo.rotateX(Math.PI * 0.5);
        const sealMesh = markNamedPart(makeMesh('flask_wax_seal', sealGeo, matWax));
        sealMesh.position.set(0, yTagTop - 0.002 * S, zTag + L.tagD * 0.5 + 0.002 * S);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        mountSurfaceDecal('flask_wax_decal', sealMesh, matSealDecal, [L.rSeal * 1.56, L.rSeal * 1.56], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        const rearStrapPts = [
            [0, L.bodyH + 0.032 * S, -L.rNeck * 1.24],
            [0, L.bodyH * 0.84, -(evalOuterR(L.bodyH * 0.84) + 0.010 * S)],
            [0, L.bodyH * 0.58, -(evalOuterR(L.bodyH * 0.58) + 0.010 * S)],
            [0, L.bodyH * 0.24, -(evalOuterR(L.bodyH * 0.24) + 0.010 * S)],
            [0, 0.020 * S, -(L.rBelly * 0.70)]
        ];
        const rearStrapGeo = makeTaperedTube(rearStrapPts, 0.009 * S, 12, 6, { profile: 'strap' });
        animGroup.add(makeMesh('flask_rear_strap', rearStrapGeo, matLeather));
        rearStrapGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.3));
        const claspMesh = makeMesh('flask_rear_clasp', claspGeo, matBrass);
        claspMesh.position.set(0, L.bodyH * 0.54, -(evalOuterR(L.bodyH * 0.54) + 0.014 * S));
        animGroup.add(claspMesh);
        claspGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_wrath_bottle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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