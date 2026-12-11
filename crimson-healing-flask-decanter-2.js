// Asset: crimson_healing_flask_decanter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'crimson_healing_flask_decanter',
    name: 'Crimson Healing Flask Decanter',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'healing_elixir'],
    sceneTags: ['potion', 'flask', 'decanter', 'healing', 'crimson', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.45, max: 0.90, step: 0.05 },
        hasFiligreeCage: { type: 'boolean', group: 'structure', default: true },
        hasDecanterHandle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Crimson Decanter',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.76, hasFiligreeCage: true, hasDecanterHandle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Healing Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.45, hasFiligreeCage: false, hasDecanterHandle: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Apothecary Decanter',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, hasFiligreeCage: true, hasDecanterHandle: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Vitae Brew',
            values: { rarity: 'epic', accentColor: '#FF2A5F', fillRatio: 0.80, hasFiligreeCage: true, hasDecanterHandle: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Uncaged Carafe',
            values: { rarity: 'legendary', accentColor: '#E8384F', fillRatio: 0.65, hasFiligreeCage: false, hasDecanterHandle: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['azure_mana_crystal_phial', 'apothecary_alchemy_satchel', 'gilded_elixir_tray', 'antidote_emerald_ampoule'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.76);
    const hasFiligreeCage = options.hasFiligreeCage !== undefined ? Boolean(options.hasFiligreeCage) : true;
    const hasDecanterHandle = options.hasDecanterHandle !== undefined ? Boolean(options.hasDecanterHandle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasFiligreeCage, hasDecanterHandle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { liquid: '#C92A42', core: '#FF5C77', metal: '#A8B5C4', cork: '#9C6B3F', wax: '#9E1F34', parchment: '#F3E5C8' },
        epic: { liquid: '#D91E41', core: '#FF4D6D', metal: '#D4A24C', cork: '#8E5E35', wax: '#A81C38', parchment: '#F5E7CC' },
        legendary: { liquid: '#E0113A', core: '#FF6B81', metal: '#E6B84C', cork: '#7D4E2B', wax: '#8C152E', parchment: '#FFF2D6' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rFoot: 0.102 * S,
        rBelly: 0.156 * S,
        rShoulder: 0.118 * S,
        rNeck: 0.044 * S,
        rLip: 0.062 * S,
        footH: 0.026 * S,
        bodyH: 0.290 * S,
        neckH: 0.108 * S,
        corkTopY: 0.452 * S,
        coreY: 0.138 * S
    });

    const evalOuterR = (y) => {
        const yClamped = Math.max(0, Math.min(L.bodyH + L.neckH, y));
        if (yClamped <= L.footH) {
            const t = yClamped / L.footH;
            return L.rFoot * (0.96 - 0.10 * t);
        }
        if (yClamped <= L.bodyH) {
            const u = (yClamped - L.footH) / (L.bodyH - L.footH);
            const bulge = Math.sin(Math.pow(u, 0.85) * Math.PI);
            const baseR = L.rFoot * 0.86 * (1 - u) + L.rNeck * u;
            return baseR + (L.rBelly - baseR) * bulge;
        }
        const v = (yClamped - L.bodyH) / L.neckH;
        return L.rNeck + (L.rLip - L.rNeck) * Math.pow(v, 2.2);
    };

    const maxOuterRInSpan = (yBot, yTop, steps = 12) => {
        let m = 0;
        for (let i = 0; i <= steps; i++) {
            const y = yBot + (i / steps) * (yTop - yBot);
            m = Math.max(m, evalOuterR(y));
        }
        return m;
    };

    const matGlass = makeMat('mat_decanter_glass', 'glass_clear', {
        color: '#E6F5FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_decanter_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.22,
        nightEmissive: liqHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matCore = makeMat('mat_decanter_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBrass = makeMat('mat_decanter_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCork = makeMat('mat_decanter_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matWax = makeMat('mat_decanter_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matParchment = makeMat('mat_decanter_parchment', 'cloth_accent', {
        color: pal.parchment, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matTwine = makeMat('mat_decanter_twine', 'secondary_trim', {
        color: '#6E4726', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });

    const decalWaxSeal = makeCanvasDecal('decal_healing_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#8F162D';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3D6';
        const armW = w * 0.14, armL = w * 0.46;
        ctx.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);
        ctx.fillStyle = '#FF3B6B';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.40, metalness: 0.10 });

    const decalTagLabel = makeCanvasDecal('decal_apothecary_tag', (ctx, w, h) => {
        ctx.fillStyle = '#F5E7CC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A4A28';
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.07, h * 0.07, w * 0.86, h * 0.86);
        ctx.fillStyle = '#B81D38';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, w * 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(w * 0.46, h * 0.24, w * 0.08, h * 0.20);
        ctx.fillRect(w * 0.39, h * 0.30, w * 0.22, h * 0.08);
        ctx.fillStyle = '#4A2C16';
        ctx.font = `bold ${Math.round(w * 0.20)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VITAE', w * 0.5, h * 0.72, w * 0.76);
    }, { size: 256, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const lHex = rHex(applied.accentColor, p.liquid);
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_decanter_brass) matByName.mat_decanter_brass.color.set(p.metal);
        if (matByName.mat_decanter_cork) matByName.mat_decanter_cork.color.set(p.cork);
        if (matByName.mat_decanter_wax) matByName.mat_decanter_wax.color.set(p.wax);
        if (matByName.mat_decanter_liquid) {
            matByName.mat_decanter_liquid.color.set(lHex);
            setDayEmissive(matByName.mat_decanter_liquid, lHex, 0.22);
            setNightEmissive(matByName.mat_decanter_liquid, lHex, 0.95);
        }
        if (matByName.mat_decanter_core) {
            matByName.mat_decanter_core.color.set(cHex);
            setDayEmissive(matByName.mat_decanter_core, cHex, 0.42);
            setNightEmissive(matByName.mat_decanter_core, cHex, 1.55);
        }
    });

    // 1. Primary Crystal Decanter Vessel (watertight lathe)
    const glassPairs = [[0, 0.008 * S], [L.rFoot * 0.90, 0.008 * S]];
    for (let i = 0; i <= 12; i++) {
        const y = L.footH + (i / 12) * (L.bodyH - L.footH);
        glassPairs.push([evalOuterR(y), y]);
    }
    glassPairs.push(
        [L.rNeck * 1.02, L.bodyH + L.neckH * 0.65],
        [L.rLip, L.bodyH + L.neckH * 0.96],
        [L.rLip * 0.92, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH * 0.94],
        [L.rNeck * 0.84, L.bodyH + L.neckH * 0.40],
        [0, L.bodyH + L.neckH * 0.40]
    );
    const glassGeo = makeLatheProfile(glassPairs, 20);
    animGroup.add(markNamedPart(makeMesh('decanter_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Opaque Glossy Inner Crimson Liquid + Meniscus (zero glTF Z-sort flicker)
    const liqBotY = L.footH + 0.014 * S;
    const liqTopY = liqBotY + (L.bodyH - liqBotY - 0.018 * S) * fillRatio;
    const liqPairs = [[0, liqBotY]];
    for (let i = 0; i <= 8; i++) {
        const y = liqBotY + (i / 8) * (liqTopY - liqBotY);
        liqPairs.push([evalOuterR(y) * 0.84, y]);
    }
    liqPairs.push([evalOuterR(liqTopY) * 0.72, liqTopY - 0.004 * S], [0, liqTopY - 0.005 * S]);
    const liqGeo = makeLatheProfile(liqPairs, 18);
    animGroup.add(markNamedPart(makeMesh('decanter_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopY) * 0.83;
    const meniscusGeo = makeLatheProfile([
        [rMeniscus * 0.78, liqTopY - 0.005 * S], [rMeniscus, liqTopY - 0.002 * S],
        [rMeniscus, liqTopY + 0.006 * S], [rMeniscus * 0.80, liqTopY + 0.001 * S]
    ], 18);
    animGroup.add(makeMesh('decanter_meniscus_ring', meniscusGeo, matCore, false));
    meniscusGeo.dispose();

    // 3. Energy Core Pivot (floating ruby heart crystal inside elixir)
    const corePivotY = Math.min(L.coreY, liqTopY - 0.030 * S);
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, corePivotY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    });
    const rawHeartGeo = new THREE.OctahedronGeometry(0.032 * S, 0);
    rawHeartGeo.scale(0.85, 1.30, 0.75);
    const heartGeo = bakeConvexEdgeHighlight(makeFaceted(rawHeartGeo));
    corePivot.add(markNamedPart(makeMesh('decanter_core_heart', heartGeo, matCore, false)));
    heartGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.044 * S, 0.0045 * S, 6, 16);
    coreRingGeo.rotateX(Math.PI * 0.35);
    corePivot.add(makeMesh('decanter_core_ring', coreRingGeo, matBrass, false));
    coreRingGeo.dispose();

    // Rising alchemical elixir bubbles strictly inside liquid volume
    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const bubbleSpecs = [
        [0.038, 0.32, 0.026, 1.05],
        [-0.042, 0.48, -0.022, 0.88],
        [0.018, 0.64, -0.036, 0.74],
        [-0.024, 0.26, 0.038, 0.92],
        [0.008, 0.78, 0.024, 0.68]
    ];
    for (let i = 0; i < bubbleSpecs.length; i++) {
        const [bx, byFrac, bz, bs] = bubbleSpecs[i];
        const by = liqBotY + (liqTopY - liqBotY - 0.018 * S) * byFrac;
        const maxR = evalOuterR(by) * 0.68;
        const d = Math.hypot(bx * S, bz * S);
        const clampK = d > maxR ? maxR / d : 1.0;
        const bub = makeMesh(`decanter_bubble_${i + 1}`, bubbleGeo, matCore, false);
        bub.position.set(bx * S * clampK, by, bz * S * clampK);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // 4. Stepped Gilded Pedestal Foot, Neck Collar, Pouring Rim & Spout
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFoot * 1.08, 0], [L.rFoot * 1.10, 0.012 * S],
        [L.rFoot * 0.98, 0.020 * S], [L.rFoot * 0.96, L.footH + 0.006 * S],
        [L.rFoot * 0.84, L.footH + 0.006 * S], [0, 0.012 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('decanter_foot_ring', footGeo, matBrass)));
    footGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.95, L.bodyH + 0.006 * S], [L.rNeck * 1.34, L.bodyH + 0.012 * S],
        [L.rNeck * 1.36, L.bodyH + 0.030 * S], [L.rNeck * 1.30, L.bodyH + 0.048 * S],
        [L.rNeck * 0.95, L.bodyH + 0.052 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('decanter_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.86, L.bodyH + L.neckH - 0.016 * S], [L.rLip * 1.08, L.bodyH + L.neckH - 0.008 * S],
        [L.rLip * 1.10, L.bodyH + L.neckH + 0.006 * S], [L.rNeck * 0.86, L.bodyH + L.neckH + 0.006 * S]
    ], 16));
    animGroup.add(makeMesh('decanter_lip_rim', lipRimGeo, matBrass));
    lipRimGeo.dispose();

    // Decanter front pouring spout (+Z)
    const spoutPts = [
        [0, L.bodyH + L.neckH - 0.004 * S, L.rLip * 0.88],
        [0, L.bodyH + L.neckH + 0.004 * S, L.rLip * 1.24],
        [0, L.bodyH + L.neckH + 0.014 * S, L.rLip * 1.44]
    ];
    const spoutGeo = bakeConvexEdgeHighlight(makeTaperedTube(spoutPts, [0.018 * S, 0.014 * S, 0.008 * S], 8, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }));
    animGroup.add(makeMesh('decanter_spout_lip', spoutGeo, matBrass));
    spoutGeo.dispose();

    // 6 chunky collar rivets
    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const stud = makeMesh(`decanter_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rNeck * 1.34, L.bodyH + 0.030 * S, Math.sin(a) * L.rNeck * 1.34);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 5. Cork Stopper + Gilded Collar + Faceted Ruby Finial
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.42], [L.rNeck * 0.80, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 0.96, L.bodyH + L.neckH + 0.010 * S],
        [L.rNeck * 1.08, L.corkTopY], [0, L.corkTopY + 0.006 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('decanter_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const stopperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.corkTopY - 0.002 * S], [L.rNeck * 1.14, L.corkTopY - 0.002 * S],
        [L.rNeck * 1.06, L.corkTopY + 0.014 * S], [L.rNeck * 0.68, L.corkTopY + 0.020 * S],
        [0, L.corkTopY + 0.020 * S]
    ], 14));
    animGroup.add(makeMesh('decanter_stopper_collar', stopperCollarGeo, matBrass));
    stopperCollarGeo.dispose();

    const rawFinialGeo = new THREE.OctahedronGeometry(0.036 * S, 0);
    rawFinialGeo.scale(1.0, 1.35, 1.0);
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(rawFinialGeo));
    const finialMesh = makeMesh('decanter_ruby_finial', finialGeo, matCore);
    finialMesh.position.set(0, L.corkTopY + 0.056 * S, 0);
    finialMesh.rotation.y = Math.PI * 0.25;
    animGroup.add(markNamedPart(finialMesh));
    finialGeo.dispose();

    // 6. Curved Decanter Pouring Handle (-Z, opposite spout)
    if (hasDecanterHandle) {
        const yBotAttach = L.bodyH * 0.50;
        const rBotAttach = evalOuterR(yBotAttach);
        const rMaxMid = maxOuterRInSpan(L.bodyH * 0.45, L.bodyH * 0.95);
        const handlePts = [
            [0, L.bodyH + 0.032 * S, -(L.rNeck * 1.10)],
            [0, L.bodyH + 0.044 * S, -(L.rNeck * 1.95)],
            [0, L.bodyH * 0.94, -(rMaxMid + 0.068 * S)],
            [0, L.bodyH * 0.70, -(rMaxMid + 0.074 * S)],
            [0, yBotAttach + 0.012 * S, -(rBotAttach + 0.046 * S)],
            [0, yBotAttach, -(rBotAttach - 0.006 * S)]
        ];
        const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            handlePts,
            [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.012 * S, 0.015 * S],
            16, 8, { profile: 'strap', aspect: 1.35, normalHint: [1, 0, 0] }
        ));
        animGroup.add(markNamedPart(makeMesh('decanter_handle_arch', handleGeo, matBrass)));
        handleGeo.dispose();

        const thumbSpurPts = [
            [0, L.bodyH + 0.042 * S, -(L.rNeck * 1.85)],
            [0, L.bodyH + 0.066 * S, -(L.rNeck * 2.18)],
            [0, L.bodyH + 0.074 * S, -(L.rNeck * 2.38)]
        ];
        const spurGeo = bakeConvexEdgeHighlight(makeTaperedTube(thumbSpurPts, [0.011 * S, 0.009 * S, 0.006 * S], 6, 6));
        animGroup.add(makeMesh('decanter_thumb_spur', spurGeo, matBrass));
        spurGeo.dispose();

        const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, 0.020 * S, 0.005 * S, 1, 2.3));
        const bolster = makeMesh('decanter_handle_bolster', bolsterGeo, matBrass);
        bolster.position.set(0, yBotAttach, -(rBotAttach + 0.004 * S));
        animGroup.add(bolster);
        bolsterGeo.dispose();
    }

    // 7. Ornate Filigree Cage, Base Claws, Front Wax Crest & Hanging Tag
    if (hasFiligreeCage) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = L.footH * 0.70 + (k / 8) * (L.bodyH + 0.022 * S - L.footH * 0.70);
                const r = evalOuterR(y) + 0.009 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, 0.008 * S, 12, 6, { profile: 'strap' }));
            animGroup.add(makeMesh(`decanter_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();

            // Sculpted lotus base claw hugging outer belly strictly outside evalOuterR(y)
            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = L.footH * 0.85 + (k / 4) * (L.bodyH * 0.34);
                const r = evalOuterR(y) + 0.010 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.015 * S, 0.013 * S, 0.010 * S, 0.007 * S, 0.004 * S], 8, 6, { profile: 'd_trim' }));
            animGroup.add(makeMesh(`decanter_base_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();
        }

        // Mid-belly filigree equatorial band strictly outside max belly radius
        const beltY = L.bodyH * 0.54;
        const rBelt = evalOuterR(beltY) + 0.008 * S;
        const beltGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rBelt, 0.0065 * S, 8, 24));
        beltGeo.rotateX(Math.PI * 0.5);
        const beltMesh = makeMesh('decanter_belly_band', beltGeo, matBrass);
        beltMesh.position.y = beltY;
        animGroup.add(beltMesh);
        beltGeo.dispose();

        // Front heraldic wax seal medallion (+Z, azimuth 0 deg, staggered between 45/315 ribs)
        const sealY = beltY;
        const rSealFront = maxOuterRInSpan(sealY - 0.036 * S, sealY + 0.036 * S) + 0.012 * S;
        const escutcheonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [0.044 * S, -0.006 * S], [0.046 * S, 0.004 * S], [0.038 * S, 0.008 * S], [0, 0.008 * S]
        ], 16));
        escutcheonGeo.rotateX(Math.PI * 0.5);
        const escutcheon = makeMesh('decanter_front_escutcheon', escutcheonGeo, matBrass);
        escutcheon.position.set(0, sealY, rSealFront);
        animGroup.add(escutcheon);
        escutcheonGeo.dispose();

        const waxGeo = makeLatheProfile([
            [0, 0], [0.035 * S, 0], [0.037 * S, 0.006 * S], [0.032 * S, 0.010 * S], [0, 0.010 * S]
        ], 16);
        waxGeo.rotateX(Math.PI * 0.5);
        const waxMesh = makeMesh('decanter_wax_seal', waxGeo, matWax);
        waxMesh.position.set(0, sealY, rSealFront + 0.005 * S);
        animGroup.add(markNamedPart(waxMesh));
        waxGeo.dispose();

        mountSurfaceDecal('decal_wax_crest_front', waxMesh, decalWaxSeal, [0.056 * S, 0.056 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Hanging apothecary parchment tag (+X, azimuth 90 deg, staggered between 45/135 ribs)
        const tagH = 0.082 * S;
        const tagW = 0.052 * S;
        const tagYCenter = L.bodyH * 0.72;
        const rTagClear = maxOuterRInSpan(tagYCenter - tagH * 0.55, tagYCenter + tagH * 0.55) + 0.014 * S;
        const tagGeo = makeRoundedBox(0.010 * S, tagH, tagW, 0.003 * S, 1, 2.3);
        const tagMesh = makeMesh('decanter_apothecary_tag', tagGeo, matParchment);
        tagMesh.position.set(rTagClear, tagYCenter, 0);
        tagMesh.rotation.z = (rand() - 0.5) * 0.06;
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('decal_tag_label_side', tagMesh, decalTagLabel, [tagW * 0.84, tagH * 0.84], {
            face: '+x', shape: 'rect', surfaceOffset: 0.0045
        });

        const cordPts = [
            [L.rNeck * 1.24, L.bodyH + 0.028 * S, 0],
            [rTagClear * 0.82, L.bodyH + 0.008 * S, 0],
            [rTagClear, tagYCenter + tagH * 0.44, 0]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 8, 6);
        animGroup.add(makeMesh('decanter_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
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