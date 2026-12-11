// Asset: chaotic_glass_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chaotic alchemical glass bottle with opaque swirling core elixir, core_pivot,
// full-height-cleared spiral brass cage, hanging rune tag decal, and optional orbiting chaos ring.

export const meta = {
    id: 'chaotic_glass_bottle',
    name: 'Chaotic Glass Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['potion', 'bottle', 'glass', 'chaos', 'alchemy', 'loot', 'pickup', 'magic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.45, max: 0.88, step: 0.08 },
        hasChaosCage: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Chaotic Rift Elixir',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.72, hasChaosCage: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Unstable Pocket Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.48, hasChaosCage: false, hasOrbitRing: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Abyssal Decanter',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.86, hasChaosCage: true, hasOrbitRing: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Midnight Chaos Brew',
            values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.76, hasChaosCage: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Caged Crimson Concoction',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.64, hasChaosCage: true, hasOrbitRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['unstable_alchemist_cauldron', 'arcane_spellbook_tome', 'crystal_mana_shard', 'enchanted_apothecary_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.88, 0.72);
    const hasChaosCage = options.hasChaosCage !== undefined ? Boolean(options.hasChaosCage) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasChaosCage, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { liquid: '#2F81F7', core: '#00E5FF', metal: '#8E99A8', cork: '#9C6B3F', wax: '#B83248', glass: '#CFEFFF' },
        epic: { liquid: '#8B4CE6', core: '#FF3B9A', metal: '#D4A24C', cork: '#8B5A32', wax: '#C93B4B', glass: '#E2D4FF' },
        legendary: { liquid: '#E6396A', core: '#FF9E2C', metal: '#E6B84C', cork: '#7A4A28', wax: '#9E1B32', glass: '#FFE0E8' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rBelly: 0.148 * S,
        rNeck: 0.045 * S,
        bodyH: 0.290 * S,
        neckH: 0.105 * S,
        glassBottomY: 0.015 * S,
        rOrbitRing: 0.218 * S,
        rOrbitTube: 0.0075 * S,
        tagW: 0.054 * S,
        tagH: 0.072 * S,
        tagD: 0.008 * S,
        hasChaosCage,
        hasOrbitRing
    });

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_bottle_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.30,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matCore = makeMat('mat_chaos_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCork = makeMat('mat_bottle_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_bottle_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matOrbit = makeMat('mat_orbit_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matWax = makeMat('mat_bottle_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.44, metalness: 0.04
    });
    const matParchment = makeMat('mat_bottle_parchment', 'cloth_accent', {
        color: '#EDE0C4', roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });

    const matTagDecal = makeCanvasDecal('mat_chaos_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#7A2E3A';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.10, h * 0.42 + Math.sin(a) * w * 0.10);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.32, h * 0.42 + Math.sin(a) * w * 0.32);
            ctx.stroke();
        }
        ctx.fillStyle = '#3A2418';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHAOS', w * 0.5, h * 0.80, w - 40);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const gLiq = rHex(applied.accentColor, p.liquid);
        const gCore = rHex(applied.accentColor, p.core);
        if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
        if (matByName.mat_bottle_hardware) matByName.mat_bottle_hardware.color.set(p.metal);
        if (matByName.mat_orbit_ring) matByName.mat_orbit_ring.color.set(p.metal);
        if (matByName.mat_bottle_cork) matByName.mat_bottle_cork.color.set(p.cork);
        if (matByName.mat_bottle_wax) matByName.mat_bottle_wax.color.set(p.wax);
        if (matByName.mat_bottle_liquid) {
            matByName.mat_bottle_liquid.color.set(gLiq);
            setDayEmissive(matByName.mat_bottle_liquid, gLiq, 0.30);
            setNightEmissive(matByName.mat_bottle_liquid, gLiq, 1.25);
        }
        if (matByName.mat_chaos_core) {
            matByName.mat_chaos_core.color.set(gCore);
            setDayEmissive(matByName.mat_chaos_core, gCore, 0.48);
            setNightEmissive(matByName.mat_chaos_core, gCore, 1.55);
        }
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        if (u <= 0) return L.rBelly * 0.62;
        const base = L.rBelly * 0.62 * (1 - u) + L.rNeck * u;
        const belly = (L.rBelly - base) * Math.sin(Math.pow(u, 0.78) * Math.PI);
        const chaosWave = 0.010 * S * Math.sin(u * Math.PI * 3.0) * Math.sin(u * Math.PI);
        return Math.max(L.rNeck * 0.92, base + belly + chaosWave);
    };

    // 1. Primary Outer Glass Bottle (Lathe profile matching evalOuterR)
    const glassPairs = [[0, 0]];
    const profileSteps = 12;
    for (let i = 0; i <= profileSteps; i++) {
        const y = (i / profileSteps) * L.bodyH;
        glassPairs.push([evalOuterR(y), y]);
    }
    glassPairs.push(
        [L.rNeck * 0.96, L.bodyH + L.neckH * 0.45],
        [L.rNeck * 1.04, L.bodyH + L.neckH * 0.80],
        [L.rNeck * 1.32, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH]
    );
    const glassGeo = makeLatheProfile(glassPairs, 20);
    animGroup.add(markNamedPart(makeMesh('bottle_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Opaque Glossy/Emissive Inner Liquid + Meniscus
    const liqTopY = L.glassBottomY + (L.bodyH - L.glassBottomY - 0.020 * S) * fillRatio;
    const liqPairs = [[0, L.glassBottomY]];
    const liqSteps = 8;
    for (let i = 0; i <= liqSteps; i++) {
        const y = L.glassBottomY + (i / liqSteps) * (liqTopY - L.glassBottomY);
        liqPairs.push([evalOuterR(y) * 0.84, y]);
    }
    liqPairs.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPairs, 18);
    animGroup.add(markNamedPart(makeMesh('bottle_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopY) * 0.82;
    const meniscusGeo = makeLatheProfile([
        [0, liqTopY - 0.002 * S], [rMeniscus * 0.65, liqTopY + 0.004 * S],
        [rMeniscus, liqTopY + 0.010 * S], [rMeniscus * 0.86, liqTopY + 0.002 * S], [0, liqTopY - 0.002 * S]
    ], 16);
    animGroup.add(makeMesh('bottle_liquid_meniscus', meniscusGeo, matCore, false));
    meniscusGeo.dispose();

    // 3. Animated Energy Core Pivot (Inner Chaos Crystal + Swirling Ribbon + Rising Bubbles)
    const coreY = Math.min(liqTopY - 0.045 * S, L.bodyH * 0.44);
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    });
    markNamedPart(corePivot);

    const shardRaw = new THREE.OctahedronGeometry(0.036 * S, 0);
    shardRaw.scale(0.85, 1.55, 0.85);
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw));
    const coreCrystal = makeMesh('bottle_chaos_core', shardGeo, matCore, false);
    coreCrystal.rotation.set(0.18, 0.35, -0.14);
    corePivot.add(markNamedPart(coreCrystal));
    shardGeo.dispose();

    const swirlPts = [];
    for (let k = 0; k <= 12; k++) {
        const t = k / 12;
        const a = t * Math.PI * 2.5;
        const rSwirl = (0.042 + 0.018 * Math.sin(t * Math.PI)) * S;
        const ySwirl = (t - 0.5) * 0.095 * S;
        swirlPts.push([Math.cos(a) * rSwirl, ySwirl, Math.sin(a) * rSwirl]);
    }
    const swirlGeo = makeTaperedTube(swirlPts, [0.003 * S, 0.007 * S, 0.003 * S], 14, 6, { profile: 'ribbon', aspect: 1.6 });
    corePivot.add(makeMesh('bottle_chaos_ribbon', swirlGeo, matCore, false));
    swirlGeo.dispose();

    const rBubble = 0.012 * S;
    const bubbleGeo = new THREE.SphereGeometry(rBubble, 8, 6);
    for (const [bi, bx, by, bz, bs] of [
        [1, 0.044, -0.025, 0.032, 1.05],
        [2, -0.048, 0.018, -0.026, 0.88],
        [3, 0.022, 0.042, -0.044, 0.72],
        [4, -0.028, -0.042, 0.042, 0.92]
    ]) {
        const bub = makeMesh(`bottle_elixir_bubble_${bi}`, bubbleGeo, matCore, false);
        const clampedY = Math.min(liqTopY - coreY - 0.016 * S, by * S);
        bub.position.set(bx * S, clampedY, bz * S);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    // 4. Tilted Oversized Cork Stopper, Finial Gem & Neck Hardware
    const corkBaseY = L.bodyH + L.neckH * 0.48;
    const corkGroup = new THREE.Group();
    corkGroup.name = 'bottle_cork_assembly';
    corkGroup.position.set(0, corkBaseY, 0);
    corkGroup.rotation.set(0.055, 0, -0.065);
    animGroup.add(corkGroup);

    const corkGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 0.78, 0], [L.rNeck * 0.86, L.neckH * 0.55],
        [L.rNeck * 1.14, L.neckH * 0.55 + 0.056 * S], [L.rNeck * 0.96, L.neckH * 0.55 + 0.068 * S],
        [0, L.neckH * 0.55 + 0.072 * S]
    ], 14);
    corkGroup.add(markNamedPart(makeMesh('bottle_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapY = L.neckH * 0.55 + 0.066 * S;
    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkCapY], [L.rNeck * 0.82, corkCapY],
        [L.rNeck * 0.68, corkCapY + 0.018 * S], [0, corkCapY + 0.020 * S]
    ], 12));
    corkGroup.add(makeMesh('bottle_cork_cap', corkCapGeo, matHardware));
    corkCapGeo.dispose();

    const finialRaw = new THREE.OctahedronGeometry(0.018 * S, 0);
    finialRaw.scale(0.9, 1.3, 0.9);
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(finialRaw));
    const finialMesh = makeMesh('bottle_cork_gem', finialGeo, matCore, false);
    finialMesh.position.set(0, corkCapY + 0.032 * S, 0);
    corkGroup.add(finialMesh);
    finialGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.008 * S], [L.rNeck * 1.32, L.bodyH + 0.014 * S],
        [L.rNeck * 1.32, L.bodyH + 0.048 * S], [L.rNeck * 0.96, L.bodyH + 0.054 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('bottle_neck_collar', neckCollarGeo, matHardware)));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.012 * S], [L.rNeck * 1.38, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.38, L.bodyH + L.neckH + 0.010 * S], [L.rNeck * 0.88, L.bodyH + L.neckH + 0.010 * S]
    ], 16));
    animGroup.add(makeMesh('bottle_lip_rim', lipRimGeo, matHardware));
    lipRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`bottle_collar_stud_${i + 1}`, studGeo, matHardware);
        stud.position.set(Math.cos(a) * L.rNeck * 1.30, L.bodyH + 0.031 * S, Math.sin(a) * L.rNeck * 1.30);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Front Wax Seal & Back Clasp (4-view front/back polish)
    const sealGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.006 * S], [0.017 * S, 0.010 * S], [0, 0.009 * S]
    ], 12);
    const waxSeal = makeMesh('bottle_wax_seal', sealGeo, matWax);
    waxSeal.rotation.x = Math.PI * 0.5;
    waxSeal.position.set(0, L.bodyH + 0.031 * S, L.rNeck * 1.30);
    animGroup.add(markNamedPart(waxSeal));
    sealGeo.dispose();

    const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.4));
    const backClasp = makeMesh('bottle_back_clasp', backClaspGeo, matHardware);
    backClasp.position.set(0, L.bodyH + 0.031 * S, -L.rNeck * 1.32);
    animGroup.add(backClasp);
    backClaspGeo.dispose();

    // 5. Optional Chaotic Brass Cage, Spiral Wire & Hanging Rune Tag (Full-height evalOuterR clearance)
    if (hasChaosCage) {
        const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBelly * 0.70, 0], [L.rBelly * 0.76, 0.024 * S],
            [L.rBelly * 0.64, 0.026 * S], [0, 0.010 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('bottle_base_ring', baseRingGeo, matHardware)));
        baseRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const baseAng = (i * 0.5 + 0.25) * Math.PI;
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const y = 0.018 * S + t * (L.bodyH + 0.012 * S);
                const twist = Math.sin(t * Math.PI) * 0.22;
                const ang = baseAng + twist;
                const r = evalOuterR(Math.min(y, L.bodyH)) + 0.010 * S;
                ribPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.0075 * S, 0.006 * S, 0.0055 * S], 12, 6, { profile: 'strap', aspect: 1.4 });
            animGroup.add(makeMesh(`bottle_cage_rib_${i + 1}`, ribGeo, matHardware));
            ribGeo.dispose();

            const clawPts = [
                [Math.cos(baseAng) * (L.rBelly * 0.68), 0.012 * S, Math.sin(baseAng) * (L.rBelly * 0.68)],
                [Math.cos(baseAng) * (evalOuterR(0.045 * S) + 0.014 * S), 0.045 * S, Math.sin(baseAng) * (evalOuterR(0.045 * S) + 0.014 * S)],
                [Math.cos(baseAng + 0.08) * (evalOuterR(0.085 * S) + 0.016 * S), 0.085 * S, Math.sin(baseAng + 0.08) * (evalOuterR(0.085 * S) + 0.016 * S)]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.010 * S, 0.007 * S, 0.003 * S], 8, 6);
            animGroup.add(makeMesh(`bottle_base_claw_${i + 1}`, clawGeo, matHardware));
            clawGeo.dispose();
        }

        const wireGeo = wrapRibbonOnSurface(
            (y) => evalOuterR(Math.min(y, L.bodyH)) + 0.007 * S,
            L.bodyH * 0.72,
            L.bodyH + 0.016 * S,
            { turns: 2.2, samples: 28, thickness: 0.0045 * S, width: 0.007 * S, profile: 'strap' }
        );
        animGroup.add(makeMesh('bottle_spiral_wire', wireGeo, matHardware));
        wireGeo.dispose();

        // Hanging parchment tag at azimuth 0 deg (+Z), staggered between 45/135/225/315 deg ribs
        const tagCenterY = L.bodyH * 0.56;
        const tagBotY = tagCenterY - L.tagH * 0.5;
        const tagTopY = tagCenterY + L.tagH * 0.5;
        let maxSpanR = 0;
        for (let k = 0; k <= 8; k++) {
            const sampleY = tagBotY + (k / 8) * (tagTopY - tagBotY);
            maxSpanR = Math.max(maxSpanR, evalOuterR(sampleY));
        }
        const tagZ = maxSpanR + L.tagD * 0.5 + 0.011 * S;
        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.3);
        const tagMesh = makeMesh('bottle_rune_tag', tagGeo, matParchment);
        tagMesh.position.set(0, tagCenterY, tagZ);
        tagMesh.rotation.z = (rand() - 0.5) * 0.06;
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('bottle_rune_decal', tagMesh, matTagDecal, [L.tagW * 0.86, L.tagH * 0.86], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const cordPts = [
            [0, L.bodyH + 0.026 * S, L.rNeck * 1.24],
            [0, L.bodyH * 0.88, evalOuterR(L.bodyH * 0.88) + 0.016 * S],
            [0, tagTopY + 0.008 * S, tagZ],
            [0, tagTopY - 0.006 * S, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0035 * S, 10, 6);
        animGroup.add(makeMesh('bottle_tag_cord', cordGeo, matCork));
        cordGeo.dispose();
    }

    // 6. Optional Orbiting Chaos Ring (ringInnerR >= maxBodyOuterR + 0.025 * S)
    if (hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyH * 0.52, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y' }
        });
        markNamedPart(ringPivot);

        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.24, 0, -0.18] });
        const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rOrbitRing, L.rOrbitTube, 8, 28));
        ringGeo.rotateX(Math.PI * 0.5);
        const ringMesh = makeMesh('bottle_orbit_ring', ringGeo, matOrbit);
        ringMesh.userData.allowFloat = true;
        ringOffset.add(markNamedPart(ringMesh));
        ringGeo.dispose();

        const orbShardRaw = new THREE.OctahedronGeometry(0.017 * S, 0);
        orbShardRaw.scale(0.8, 1.4, 0.8);
        const orbShardGeo = bakeConvexEdgeHighlight(makeFaceted(orbShardRaw));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const orbShard = makeMesh(`bottle_orbit_shard_${i + 1}`, orbShardGeo, matCore, false);
            orbShard.position.set(Math.cos(a) * L.rOrbitRing, 0, Math.sin(a) * L.rOrbitRing);
            orbShard.rotation.set(0.3 * i, a, 0.25);
            orbShard.userData.allowFloat = true;
            ringOffset.add(orbShard);
        }
        orbShardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chaotic_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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