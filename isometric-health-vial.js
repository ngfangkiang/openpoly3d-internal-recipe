// Asset: isometric_health_vial | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'isometric_health_vial',
    name: 'Isometric Health Vial',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'health_restore'],
    sceneTags: ['health', 'vial', 'potion', 'isometric', 'loot', 'pickup', 'alchemy', 'rpg', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.35, max: 0.90, step: 0.05 },
        hasProtectiveCage: { type: 'boolean', group: 'structure', default: true },
        hasWaxSealTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Health Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.76, hasProtectiveCage: true, hasWaxSealTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Travel Minor Vial',
            values: { rarity: 'common', accentColor: '', fillRatio: 0.45, hasProtectiveCage: false, hasWaxSealTag: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Elixir of Vitality',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasProtectiveCage: true, hasWaxSealTag: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Night Draught',
            values: { rarity: 'epic', accentColor: '#FF3B6B', fillRatio: 0.72, hasProtectiveCage: true, hasWaxSealTag: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unbound Ruby Flask',
            values: { rarity: 'epic', accentColor: '#E83B4A', fillRatio: 0.62, hasProtectiveCage: false, hasWaxSealTag: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['isometric_mana_vial', 'alchemist_potion_rack', 'stylized_treasure_chest', 'healing_aura_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, smooth01, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, mountPivotAtLocal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.76);
    const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
    const hasWaxSealTag = options.hasWaxSealTag !== undefined ? Boolean(options.hasWaxSealTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasProtectiveCage, hasWaxSealTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { liquid: '#D93848', meniscus: '#FF6B7A', hardware: '#8A94A2', cork: '#9C6B3F', leather: '#634128', wax: '#B8293A' },
        rare: { liquid: '#E62E45', meniscus: '#FF6E80', hardware: '#D4A24C', cork: '#8F5E34', leather: '#5A3A22', wax: '#C92A3E' },
        epic: { liquid: '#FF2A5F', meniscus: '#FF7EA0', hardware: '#E0AE52', cork: '#82522C', leather: '#4D2E1E', wax: '#D62850' },
        legendary: { liquid: '#FF3B5C', meniscus: '#FFB066', hardware: '#F0C05A', cork: '#7A4A26', leather: '#4A2B1B', wax: '#E63946' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const menHex = resolveHex(accentColor, pal.meniscus);

    const L = strictLayout({
        S,
        rBase: 0.092 * S,
        rBelly: 0.146 * S,
        rShoulder: 0.118 * S,
        rNeck: 0.044 * S,
        rLip: 0.060 * S,
        bodyH: 0.270 * S,
        neckH: 0.095 * S,
        corkTopH: 0.064 * S,
        liqBotY: 0.016 * S,
        liqTopY: 0.016 * S + (0.270 * S - 0.032 * S) * fillRatio,
        girdleY: 0.270 * S * 0.45,
        tagW: 0.068 * S,
        tagH: 0.086 * S,
        tagD: 0.010 * S,
        tagCenterY: 0.270 * S * 0.56,
        tagZ: 0.146 * S + 0.022 * S,
        coreCenterY: 0.016 * S + (0.270 * S - 0.032 * S) * fillRatio * 0.50,
        hasProtectiveCage,
        hasWaxSealTag
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        if (u <= 0.44) {
            const t = smooth01(u / 0.44);
            return L.rBase + (L.rBelly - L.rBase) * t;
        }
        if (u <= 0.80) {
            const t = smooth01((u - 0.44) / 0.36);
            return L.rBelly + (L.rShoulder - L.rBelly) * t;
        }
        const t = smooth01((u - 0.80) / 0.20);
        return L.rShoulder + (L.rNeck - L.rShoulder) * t;
    };

    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_vial_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.05,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.38,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_vial_meniscus', 'emissive_core', {
        color: menHex, roughness: 0.10, metalness: 0.08,
        emissive: menHex, emissiveIntensity: nightMode ? 1.65 : 0.52,
        dayEmissive: menHex, dayEmissiveIntensity: 0.52,
        nightEmissive: menHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_vial_brass', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_vial_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matParchment = makeMat('mat_vial_parchment', 'primary_surface', {
        color: '#F5E8C8', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_vial_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.38, metalness: 0.04
    });

    const matTagDecal = makeCanvasDecal('mat_vial_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#8C6239';
        ctx.lineWidth = w * 0.045;
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#D92B3A';
        const cx = w * 0.50;
        const cy = h * 0.42;
        const armW = w * 0.16;
        const armL = w * 0.44;
        ctx.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);
        ctx.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx.fillStyle = '#52341E';
        ctx.font = `bold ${Math.round(h * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HP+', cx, h * 0.78, w * 0.74);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const lHex = rHex(applied.accentColor, p.liquid);
        const mHex = rHex(applied.accentColor, p.meniscus);
        if (matByName.mat_vial_brass) matByName.mat_vial_brass.color.set(p.hardware);
        if (matByName.mat_vial_cork) matByName.mat_vial_cork.color.set(p.cork);
        if (matByName.mat_vial_leather) matByName.mat_vial_leather.color.set(p.leather);
        if (matByName.mat_vial_wax) matByName.mat_vial_wax.color.set(p.wax);
        if (matByName.mat_vial_liquid) {
            matByName.mat_vial_liquid.color.set(lHex);
            setDayEmissive(matByName.mat_vial_liquid, lHex, 0.38);
            setNightEmissive(matByName.mat_vial_liquid, lHex, 1.45);
        }
        if (matByName.mat_vial_meniscus) {
            matByName.mat_vial_meniscus.color.set(mHex);
            setDayEmissive(matByName.mat_vial_meniscus, mHex, 0.52);
            setNightEmissive(matByName.mat_vial_meniscus, mHex, 1.65);
        }
    });

    const segBody = lodSeg(20, 12);
    const glassProfile = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const y = (i / 10) * L.bodyH;
        glassProfile.push([evalOuterR(y), y]);
    }
    glassProfile.push(
        [L.rNeck, L.bodyH + L.neckH * 0.74],
        [L.rLip, L.bodyH + L.neckH * 0.90],
        [L.rLip, L.bodyH + L.neckH],
        [L.rNeck * 0.78, L.bodyH + L.neckH],
        [L.rNeck * 0.78, L.bodyH],
        [0, L.bodyH]
    );
    const glassGeo = makeLatheProfile(glassProfile, segBody);
    animGroup.add(markNamedPart(makeMesh('vial_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqProfile = [[0, L.liqBotY]];
    const liqSteps = 7;
    for (let i = 0; i <= liqSteps; i++) {
        const y = L.liqBotY + (i / liqSteps) * (L.liqTopY - L.liqBotY);
        liqProfile.push([evalOuterR(y) * 0.86, y]);
    }
    liqProfile.push([0, L.liqTopY]);
    const liqGeo = makeLatheProfile(liqProfile, lodSeg(18, 12));
    animGroup.add(markNamedPart(makeMesh('vial_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(L.liqTopY) * 0.85;
    const meniscusGeo = makeLatheProfile([
        [0, L.liqTopY - 0.002 * S],
        [rMeniscus, L.liqTopY - 0.002 * S],
        [rMeniscus * 0.94, L.liqTopY + 0.005 * S],
        [rMeniscus * 0.55, L.liqTopY + 0.002 * S],
        [0, L.liqTopY + 0.001 * S]
    ], lodSeg(18, 12));
    animGroup.add(makeMesh('vial_liquid_meniscus', meniscusGeo, matMeniscus, false));
    meniscusGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
    });
    markNamedPart(corePivot);

    const gemRaw = new THREE.OctahedronGeometry(0.026 * S, 0);
    gemRaw.scale(0.85, 1.35, 0.85);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    animGroup.updateMatrixWorld(true);
    corePivot.add(makeMesh('vial_core_gem', gemGeo, matMeniscus, false));
    gemGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const liqSpanH = Math.max(0.04 * S, L.liqTopY - L.liqBotY);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.036, 0.22, 0.026, 1.0],
        [2, -0.038, -0.10, -0.024, 0.85],
        [3, 0.018, 0.30, -0.036, 0.72],
        [4, -0.024, -0.24, 0.034, 0.90]
    ]) {
        const bub = makeMesh(`vial_elixir_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(bx * S, byFrac * liqSpanH * 0.65, bz * S);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    const corkBotY = L.bodyH + L.neckH * 0.38;
    const corkTopY = L.bodyH + L.neckH + L.corkTopH;
    const corkGeo = makeLatheProfile([
        [0, corkBotY],
        [L.rNeck * 0.76, corkBotY],
        [L.rNeck * 0.86, L.bodyH + L.neckH],
        [L.rNeck * 1.12, corkTopY - 0.010 * S],
        [L.rNeck * 0.94, corkTopY],
        [0, corkTopY + 0.004 * S]
    ], lodSeg(14, 10));
    animGroup.add(markNamedPart(makeMesh('vial_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.002 * S],
        [L.rNeck * 0.86, corkTopY - 0.002 * S],
        [L.rNeck * 0.90, corkTopY + 0.008 * S],
        [L.rNeck * 0.72, corkTopY + 0.014 * S],
        [0, corkTopY + 0.014 * S]
    ], lodSeg(14, 10)));
    animGroup.add(makeMesh('vial_cork_cap', corkCapGeo, matBrass));
    corkCapGeo.dispose();

    const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.010 * S, 0.015 * S, 0.003 * S, 1, 2.4));
    const crossH = makeMesh('vial_cork_cross_h', crossHGeo, matWax);
    crossH.position.set(0, corkTopY + 0.017 * S, 0);
    animGroup.add(crossH);
    crossHGeo.dispose();

    const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.010 * S, 0.044 * S, 0.003 * S, 1, 2.4));
    const crossV = makeMesh('vial_cork_cross_v', crossVGeo, matWax);
    crossV.position.set(0, corkTopY + 0.017 * S, 0);
    animGroup.add(crossV);
    crossVGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.006 * S],
        [L.rNeck * 1.28, L.bodyH + 0.010 * S],
        [L.rNeck * 1.32, L.bodyH + 0.026 * S],
        [L.rNeck * 1.28, L.bodyH + 0.042 * S],
        [L.rNeck * 0.96, L.bodyH + 0.046 * S]
    ], lodSeg(16, 10)));
    animGroup.add(markNamedPart(makeMesh('vial_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + L.neckH * 0.72],
        [L.rLip * 1.08, L.bodyH + L.neckH * 0.80],
        [L.rLip * 1.08, L.bodyH + L.neckH * 0.94],
        [L.rNeck * 0.96, L.bodyH + L.neckH * 0.96]
    ], lodSeg(16, 10)));
    animGroup.add(makeMesh('vial_lip_rim', lipRimGeo, matBrass));
    lipRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`vial_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(ang) * L.rNeck * 1.30, L.bodyH + 0.026 * S, Math.sin(ang) * L.rNeck * 1.30);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const cordPts = [];
    const cordY = L.bodyH + 0.056 * S;
    const rCord = L.rNeck * 1.16;
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        cordPts.push([Math.cos(a) * rCord, cordY + Math.sin(a * 2) * 0.003 * S, Math.sin(a) * rCord]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.0075 * S, 18, 6, { closed: true });
    animGroup.add(makeMesh('vial_neck_cord', cordGeo, matLeather));
    cordGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase * 1.06, 0],
        [L.rBase * 1.08, 0.012 * S],
        [L.rBase * 0.96, 0.012 * S],
        [0, 0.008 * S]
    ], lodSeg(16, 10)));
    animGroup.add(makeMesh('vial_foot_pad', footPadGeo, hasProtectiveCage ? matBrass : matLeather));
    footPadGeo.dispose();

    if (hasProtectiveCage) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 1.02, 0.002 * S],
            [L.rBase + 0.016 * S, 0.002 * S],
            [L.rBase + 0.018 * S, 0.026 * S],
            [evalOuterR(0.032 * S) + 0.008 * S, 0.032 * S],
            [evalOuterR(0.032 * S) + 0.002 * S, 0.026 * S],
            [L.rBase * 1.02, 0.014 * S]
        ], lodSeg(16, 12)));
        animGroup.add(markNamedPart(makeMesh('vial_base_plinth', plinthGeo, matBrass)));
        plinthGeo.dispose();

        const rGirdle = evalOuterR(L.girdleY) + 0.008 * S;
        const girdleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rGirdle - 0.004 * S, L.girdleY - 0.011 * S],
            [rGirdle + 0.007 * S, L.girdleY - 0.008 * S],
            [rGirdle + 0.007 * S, L.girdleY + 0.008 * S],
            [rGirdle - 0.004 * S, L.girdleY + 0.011 * S]
        ], segBody));
        animGroup.add(markNamedPart(makeMesh('vial_belly_girdle', girdleGeo, matBrass)));
        girdleGeo.dispose();

        const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.3));
        const gStudGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.022 * S + (k / 8) * (L.bodyH + 0.004 * S);
                const r = evalOuterR(Math.min(y, L.bodyH)) + 0.009 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 14, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`vial_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();

            const rClaw = evalOuterR(0.038 * S) + 0.012 * S;
            const claw = makeMesh(`vial_base_claw_${i + 1}`, clawGeo, matBrass);
            claw.position.set(c * rClaw, 0.038 * S, s * rClaw);
            claw.rotation.y = Math.atan2(c, s);
            animGroup.add(claw);

            const gStud = makeMesh(`vial_girdle_stud_${i + 1}`, gStudGeo, matBrass);
            gStud.position.set(c * (rGirdle + 0.007 * S), L.girdleY, s * (rGirdle + 0.007 * S));
            animGroup.add(gStud);
        }
        clawGeo.dispose();
        gStudGeo.dispose();
    }

    if (hasWaxSealTag) {
        const tagTopY = L.tagCenterY + L.tagH * 0.5;
        const tetherPts = [
            [0, cordY, rCord + 0.002 * S],
            [0, L.bodyH - 0.008 * S, L.rShoulder + 0.018 * S],
            [0, tagTopY + 0.010 * S, L.tagZ],
            [0, tagTopY - 0.004 * S, L.tagZ]
        ];
        const tetherGeo = makeTaperedTube(tetherPts, 0.0045 * S, 10, 6);
        animGroup.add(makeMesh('vial_tag_tether', tetherGeo, matLeather));
        tetherGeo.dispose();

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.0035 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('vial_parchment_tag', tagGeo, matParchment));
        tagMesh.position.set(0, L.tagCenterY, L.tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('vial_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.86, L.tagH * 0.86], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0035 * S, conformToSurface: false, parent: animGroup
        });

        const grommetGeo = makeLatheProfile([
            [0.004 * S, -0.006 * S], [0.009 * S, -0.006 * S],
            [0.009 * S, 0.006 * S], [0.004 * S, 0.006 * S]
        ], 10);
        const grommet = makeMesh('vial_tag_grommet', grommetGeo, matBrass);
        grommet.rotation.x = Math.PI * 0.5;
        grommet.position.set(0, tagTopY - 0.010 * S, L.tagZ);
        animGroup.add(grommet);
        grommetGeo.dispose();

        const rWax = 0.020 * S;
        const waxGeo = makeLatheProfile([
            [0, 0], [rWax, 0], [rWax * 1.06, 0.005 * S], [rWax * 0.86, 0.009 * S],
            [rWax * 0.62, 0.006 * S], [0, 0.006 * S]
        ], 12);
        const waxSeal = markNamedPart(makeMesh('vial_wax_seal', waxGeo, matWax));
        waxSeal.rotation.x = Math.PI * 0.5;
        waxSeal.position.set(0, L.bodyH + 0.026 * S, L.rNeck * 1.30);
        animGroup.add(waxSeal);
        waxGeo.dispose();

        const backKnotGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.3);
        const backKnot = makeMesh('vial_cord_knot_back', backKnotGeo, matLeather);
        backKnot.position.set(0, cordY, -(rCord + 0.006 * S));
        animGroup.add(backKnot);
        backKnotGeo.dispose();

        for (const [ti, sx, lenDrop] of [[1, -0.014, 0.055], [2, 0.016, 0.072]]) {
            const tailPts = [
                [0, cordY - 0.002 * S, -(rCord + 0.008 * S)],
                [sx * 0.5 * S, L.bodyH - 0.010 * S, -(L.rShoulder + 0.016 * S)],
                [sx * S, L.bodyH - lenDrop * S, -(L.rBelly + 0.012 * S)]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.005 * S, 0.004 * S, 0.003 * S], 8, 6);
            animGroup.add(makeMesh(`vial_cord_tail_${ti}`, tailGeo, matLeather));
            tailGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_health_vial', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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