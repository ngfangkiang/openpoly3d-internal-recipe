// Asset: corrupting_dark_potion | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Dark-fantasy alchemical flask with opaque glowing elixir, iron thorn cage, wax sigil & orbiting obsidian shards
export const meta = {
    id: 'corrupting_dark_potion',
    name: 'Corrupting Dark Potion',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'corrupting_elixir'],
    sceneTags: ['potion', 'dark_potion', 'corruption', 'alchemy', 'elixir', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        corruptionTier: { type: 'select', group: 'style', default: 'abyssal', options: ['blight', 'abyssal', 'voidlord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.45, max: 0.90, step: 0.05 },
        hasThornCage: { type: 'boolean', group: 'structure', default: true },
        hasOrbitingShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Corruption',
            values: { corruptionTier: 'abyssal', accentColor: '', fillRatio: 0.74, hasThornCage: true, hasOrbitingShards: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Unbound Blight Vial',
            values: { corruptionTier: 'blight', accentColor: '', fillRatio: 0.45, hasThornCage: false, hasOrbitingShards: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Voidlord Vessel',
            values: { corruptionTier: 'voidlord', accentColor: '', fillRatio: 0.90, hasThornCage: true, hasOrbitingShards: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Awakened Void Brew',
            values: { corruptionTier: 'abyssal', accentColor: '#E040FB', fillRatio: 0.78, hasThornCage: true, hasOrbitingShards: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Caged Plague Draught',
            values: { corruptionTier: 'blight', accentColor: '#39E66B', fillRatio: 0.65, hasThornCage: true, hasOrbitingShards: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cursed_alchemist_cauldron', 'obsidian_rune_dagger', 'blight_plague_lantern', 'void_corruption_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const corruptionTier = pick(options.corruptionTier, ['blight', 'abyssal', 'voidlord'], 'abyssal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.74);
    const hasThornCage = options.hasThornCage !== undefined ? Boolean(options.hasThornCage) : true;
    const hasOrbitingShards = options.hasOrbitingShards !== undefined ? Boolean(options.hasOrbitingShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ corruptionTier, accentColor, fillRatio, hasThornCage, hasOrbitingShards, nightMode, scale: S });

    const rarityMap = { blight: 'rare', abyssal: 'epic', voidlord: 'legendary' };
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[corruptionTier] || 'epic'
    });

    const PALETTES = {
        blight: { liquid: '#1F7A3E', swirl: '#4ADE80', iron: '#343B42', trim: '#8F8A7B', seal: '#5A3A22', glass: '#A7C4B5', obsidian: '#252E2A' },
        abyssal: { liquid: '#5B1B9E', swirl: '#C06CFF', iron: '#2F3340', trim: '#9E93A8', seal: '#7B1E3A', glass: '#B2A8D9', obsidian: '#262133' },
        voidlord: { liquid: '#8F113B', swirl: '#FF3B7F', iron: '#2B2933', trim: '#BFA065', seal: '#5E1328', glass: '#C9A8BC', obsidian: '#241D26' }
    };
    const pal = PALETTES[corruptionTier] || PALETTES.abyssal;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const swirlHex = resolveHex(accentColor, pal.swirl);

    const L = strictLayout({
        S,
        rBelly: 0.148 * S,
        rBase: 0.086 * S,
        rNeck: 0.044 * S,
        bodyH: 0.290 * S,
        neckH: 0.105 * S,
        corkH: 0.068 * S,
        rOrbitRing: 0.205 * S,
        rShard: 0.022 * S
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        const lobe = Math.pow(Math.sin(Math.pow(u, 0.82) * Math.PI), 0.92);
        const baseBlend = (1 - u) * (1 - u) * (L.rBase - L.rNeck);
        return L.rNeck + baseBlend + (L.rBelly - L.rNeck) * lobe;
    };

    const matGlass = makeMat('mat_dark_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_dark_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.12, metalness: 0.08,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.36,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.36,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSwirl = makeMat('mat_corruption_swirl', 'emissive_core', {
        color: swirlHex, roughness: 0.10, metalness: 0.10,
        emissive: swirlHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: swirlHex, dayEmissiveIntensity: 0.55,
        nightEmissive: swirlHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.68, microKind: 'horn_bone'
    });
    const matCork = makeMat('mat_charred_cork', 'wood_natural', {
        color: '#4B3627', roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matSeal = makeMat('mat_wax_seal', 'cloth_accent', {
        color: pal.seal, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matObsidian = makeMat('mat_obsidian_shard', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.56, metalness: 0.18, microKind: 'stone', aoAxis: 'radial_y'
    });
    const matOrbitIron = makeMat('mat_orbit_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });

    const matSigilDecal = makeCanvasDecal('mat_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#2B0D1D';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = swirlHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.56, cy);
        ctx.quadraticCurveTo(cx, cy - rad * 0.48, cx + rad * 0.56, cy);
        ctx.quadraticCurveTo(cx, cy + rad * 0.48, cx - rad * 0.56, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = swirlHex;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rad * 0.12, rad * 0.30, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#F2E7FF';
        ctx.fillText('VOID', cx, cy + rad * 0.68, rad * 1.1);
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.08,
        emissive: swirlHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: swirlHex, dayEmissiveIntensity: 0.30,
        nightEmissive: swirlHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.corruptionTier] || PALETTES.abyssal;
        const lHex = rHex(applied.accentColor, p.liquid);
        const sHex = rHex(applied.accentColor, p.swirl);
        if (matByName.mat_dark_glass) matByName.mat_dark_glass.color.set(p.glass);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_orbit_iron) matByName.mat_orbit_iron.color.set(p.iron);
        if (matByName.mat_bone_trim) matByName.mat_bone_trim.color.set(p.trim);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
        if (matByName.mat_obsidian_shard) matByName.mat_obsidian_shard.color.set(p.obsidian);
        if (matByName.mat_dark_liquid) {
            matByName.mat_dark_liquid.color.set(lHex);
            setDayEmissive(matByName.mat_dark_liquid, lHex, 0.36);
            setNightEmissive(matByName.mat_dark_liquid, lHex, 1.35);
        }
        if (matByName.mat_corruption_swirl) {
            matByName.mat_corruption_swirl.color.set(sHex);
            setDayEmissive(matByName.mat_corruption_swirl, sHex, 0.55);
            setNightEmissive(matByName.mat_corruption_swirl, sHex, 1.65);
        }
        if (matByName.mat_sigil_decal) {
            setDayEmissive(matByName.mat_sigil_decal, sHex, 0.30);
            setNightEmissive(matByName.mat_sigil_decal, sHex, 1.15);
        }
    });

    // 1. Primary Vessel: Outer Smoked Glass Flask
    const glassPts = [[0, 0], [L.rBase * 0.90, 0]];
    for (let i = 1; i <= 10; i++) {
        const y = (i / 10) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck * 0.98, L.bodyH + L.neckH * 0.72],
        [L.rNeck * 1.30, L.bodyH + L.neckH * 0.92],
        [L.rNeck * 1.24, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + 0.008 * S],
        [0, L.bodyH + 0.008 * S]
    );
    const glassGeo = makeLatheProfile(glassPts, 20);
    const glassMesh = markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // 2. Opaque Glossy/Emissive Inner Liquid (Zero Z-sort flicker)
    const liqBotY = 0.015 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.032 * S) * fillRatio;
    const liqPts = [[0, liqBotY], [evalOuterR(liqBotY) * 0.82, liqBotY]];
    for (let i = 1; i <= 8; i++) {
        const y = liqBotY + (i / 8) * (liqTopY - liqBotY);
        liqPts.push([evalOuterR(y) * 0.87, y]);
    }
    liqPts.push([evalOuterR(liqTopY) * 0.72, liqTopY - 0.004 * S], [0, liqTopY + 0.004 * S]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = Math.max(0.018 * S, evalOuterR(liqTopY) * 0.74);
    const meniscusGeo = new THREE.TorusGeometry(rMeniscus, 0.006 * S, 8, 20);
    meniscusGeo.rotateX(Math.PI * 0.5);
    const meniscusMesh = makeMesh('flask_meniscus_glow', meniscusGeo, matSwirl, false);
    meniscusMesh.position.set(0, liqTopY - 0.002 * S, 0);
    animGroup.add(meniscusMesh);
    meniscusGeo.dispose();

    // 3. Energy Core Pivot (Floating Void Crystal, Rising Bubbles & Helical Wisps)
    const coreY = liqBotY + (liqTopY - liqBotY) * 0.52;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    coreGeo.scale(0.82, 1.38, 0.82);
    corePivot.add(markNamedPart(makeMesh('flask_void_core', coreGeo, matSwirl, false)));
    coreGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, by, bz, bs] of [
        [1, 0.036, 0.18, 0.024, 1.05],
        [2, -0.038, -0.14, -0.020, 0.88],
        [3, 0.014, 0.30, -0.032, 0.72],
        [4, -0.022, -0.26, 0.032, 0.94],
        [5, 0.030, -0.06, -0.028, 0.68]
    ]) {
        const yOff = Math.max(liqBotY - coreY + 0.016 * S, Math.min(liqTopY - coreY - 0.016 * S, by * L.bodyH * 0.55));
        const rLim = evalOuterR(coreY + yOff) * 0.68;
        const rCur = Math.hypot(bx * S, bz * S);
        const k = rCur > rLim ? rLim / rCur : 1;
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matSwirl, false);
        bub.position.set(bx * S * k, yOff, bz * S * k);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    for (let wi = 0; wi < 2; wi++) {
        const wispPts = [];
        const baseAng = wi * Math.PI;
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const yLocal = (t - 0.5) * Math.min(0.11 * S, (liqTopY - liqBotY) * 0.62);
            const rMax = evalOuterR(coreY + yLocal) * 0.58;
            const ang = baseAng + t * Math.PI * 1.45;
            wispPts.push([Math.cos(ang) * rMax, yLocal, Math.sin(ang) * rMax]);
        }
        const wispGeo = makeTaperedTube(wispPts, [0.0025 * S, 0.006 * S, 0.0025 * S], 10, 6);
        corePivot.add(makeMesh(`flask_inner_wisp_${wi + 1}`, wispGeo, matSwirl, false));
        wispGeo.dispose();
    }

    // 4. Charred Cork Stopper, Finial Crystal & Neck Hardware
    const corkBaseY = L.bodyH + L.neckH * 0.44;
    const corkTopY = L.bodyH + L.neckH + L.corkH;
    const corkGeo = makeLatheProfile([
        [0, corkBaseY], [L.rNeck * 0.78, corkBaseY],
        [L.rNeck * 1.08, corkTopY - 0.006 * S], [L.rNeck * 0.96, corkTopY], [0, corkTopY]
    ], 14);
    const corkMesh = markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork));
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const finialBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.008 * S], [L.rNeck * 0.88, corkTopY - 0.008 * S],
        [L.rNeck * 0.74, corkTopY + 0.016 * S], [0, corkTopY + 0.016 * S]
    ], 12));
    animGroup.add(makeMesh('flask_stopper_bezel', finialBezelGeo, matIron));
    finialBezelGeo.dispose();

    const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    finialGemGeo.scale(0.85, 1.35, 0.85);
    const finialGem = makeMesh('flask_stopper_crystal', finialGemGeo, matSwirl);
    finialGem.position.set(0, corkTopY + 0.034 * S, 0);
    animGroup.add(finialGem);
    finialGemGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + 0.006 * S], [L.rNeck * 1.30, L.bodyH + 0.010 * S],
        [L.rNeck * 1.34, L.bodyH + 0.044 * S], [L.rNeck * 1.02, L.bodyH + 0.050 * S], [0, L.bodyH + 0.050 * S]
    ], 16));
    animGroup.add(makeMesh('flask_neck_collar', neckCollarGeo, matIron));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.86, L.bodyH + L.neckH - 0.014 * S], [L.rNeck * 1.38, L.bodyH + L.neckH - 0.008 * S],
        [L.rNeck * 1.38, L.bodyH + L.neckH + 0.008 * S], [L.rNeck * 0.86, L.bodyH + L.neckH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('flask_lip_rim', lipRimGeo, matTrim));
    lipRimGeo.dispose();

    const twineGeo = wrapRibbonOnSurface(L.rNeck * 1.03, L.bodyH + 0.046 * S, L.bodyH + L.neckH - 0.016 * S, {
        turns: 3.2, samples: 36, thickness: 0.005 * S, width: 0.009 * S, embed: 0.001 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('flask_neck_twine', twineGeo, matSeal));
    twineGeo.dispose();

    const shoulderBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalOuterR(L.bodyH * 0.92) - 0.004 * S, L.bodyH * 0.90],
        [evalOuterR(L.bodyH * 0.92) + 0.010 * S, L.bodyH * 0.92],
        [evalOuterR(L.bodyH * 0.98) + 0.010 * S, L.bodyH * 0.98],
        [evalOuterR(L.bodyH * 0.98) - 0.004 * S, L.bodyH * 0.99]
    ], 16));
    animGroup.add(makeMesh('flask_shoulder_band', shoulderBandGeo, matTrim));
    shoulderBandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matTrim);
        stud.position.set(Math.cos(a) * L.rNeck * 1.33, L.bodyH + 0.027 * S, Math.sin(a) * L.rNeck * 1.33);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const colliderTargets = [glassMesh, corkMesh];

    // 5. Structure Knob 1: Forged Iron Thorn Cage, Base Cradle & Front Wax Sigil
    if (hasThornCage) {
        const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBase * 1.18, 0], [L.rBase * 1.24, 0.020 * S],
            [evalOuterR(0.032 * S) + 0.010 * S, 0.034 * S], [evalOuterR(0.032 * S) - 0.006 * S, 0.034 * S],
            [0, 0.010 * S]
        ], 18));
        const baseRingMesh = makeMesh('flask_iron_base_cradle', baseRingGeo, matIron);
        animGroup.add(baseRingMesh);
        colliderTargets.push(baseRingMesh);
        baseRingGeo.dispose();

        const waistY = L.bodyH * 0.44;
        const rWaistBand = evalOuterR(waistY) + 0.009 * S;
        const waistGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rWaistBand, 0.0075 * S, 8, 24));
        waistGeo.rotateX(Math.PI * 0.5);
        const waistMesh = makeMesh('flask_iron_waist_band', waistGeo, matIron);
        waistMesh.position.set(0, waistY, 0);
        animGroup.add(waistMesh);
        waistGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.022 * S + (k / 8) * (L.bodyH - 0.004 * S);
                const r = evalOuterR(y) + 0.010 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.010 * S, 0.008 * S, 0.007 * S], 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`flask_thorn_rib_${i + 1}`, ribGeo, matIron));
            ribGeo.dispose();

            const spurY = L.bodyH * 0.52;
            const rStart = evalOuterR(spurY) + 0.008 * S;
            const spurPts = [
                [c * rStart, spurY, s * rStart],
                [c * (rStart + 0.022 * S), spurY + 0.018 * S, s * (rStart + 0.022 * S)],
                [c * (rStart + 0.036 * S), spurY + 0.052 * S, s * (rStart + 0.036 * S)]
            ];
            const spurGeo = makeTaperedTube(spurPts, [0.009 * S, 0.006 * S, 0.0018 * S], 8, 6);
            animGroup.add(makeMesh(`flask_thorn_spur_${i + 1}`, spurGeo, matIron));
            spurGeo.dispose();
        }

        // Front Wax Medallion staggered at 0 deg (+Z) with guaranteed full-height clearance
        const sealY = L.bodyH * 0.50;
        const sealH = 0.072 * S;
        let maxRSealSpan = 0;
        for (let k = -3; k <= 3; k++) {
            const yProbe = sealY + (k / 3) * (sealH * 0.5);
            maxRSealSpan = Math.max(maxRSealSpan, evalOuterR(yProbe));
        }
        const sealZ = maxRSealSpan + 0.013 * S;

        const strapPts = [
            [0, L.bodyH + 0.026 * S, L.rNeck * 1.24],
            [0, L.bodyH * 0.84, evalOuterR(L.bodyH * 0.84) + 0.014 * S],
            [0, sealY + sealH * 0.42, sealZ]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.0065 * S, 8, 6, { profile: 'strap' });
        animGroup.add(makeMesh('flask_seal_strap', strapGeo, matSeal));
        strapGeo.dispose();

        const sealDiscGeo = makeLatheProfile([
            [0, -0.007 * S], [0.034 * S, -0.007 * S], [0.038 * S, 0], [0.034 * S, 0.007 * S], [0, 0.007 * S]
        ], 16);
        sealDiscGeo.rotateX(Math.PI * 0.5);
        const sealDiscMesh = makeMesh('flask_wax_seal', sealDiscGeo, matSeal);
        sealDiscMesh.position.set(0, sealY, sealZ);
        animGroup.add(sealDiscMesh);
        sealDiscGeo.dispose();

        mountSurfaceDecal('flask_wax_sigil_decal', sealDiscMesh, matSigilDecal, [0.058 * S, 0.058 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Rear Lock Clasp at 180 deg (-Z) for rich back_34 silhouette
        const claspZ = -(evalOuterR(waistY) + 0.014 * S);
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.016 * S, 0.005 * S, 2, 2.3));
        const claspMesh = makeMesh('flask_rear_lock_clasp', claspGeo, matTrim);
        claspMesh.position.set(0, waistY, claspZ);
        animGroup.add(claspMesh);
        claspGeo.dispose();
    }

    // 6. Structure Knob 2: Orbiting Runic Halo & Obsidian Corruption Shards
    if (hasOrbitingShards) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyH * 0.54, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.65 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.18, 0, -0.14] });

        const orbitRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rOrbitRing, 0.0055 * S, 8, 28));
        orbitRingGeo.rotateX(Math.PI * 0.5);
        const orbitRingMesh = makeMesh('flask_orbit_halo_ring', orbitRingGeo, matOrbitIron, false);
        orbitRingMesh.userData.allowFloat = true;
        ringOffset.add(orbitRingMesh);
        orbitRingGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rShard, 0)));
        shardGeo.scale(0.62, 1.65, 0.62);
        const shardCoreGeo = new THREE.SphereGeometry(L.rShard * 0.34, 6, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.12) * Math.PI;
            const rx = Math.cos(ang) * L.rOrbitRing;
            const rz = Math.sin(ang) * L.rOrbitRing;
            const shard = makeMesh(`flask_obsidian_shard_${i + 1}`, shardGeo, matObsidian, false);
            shard.position.set(rx, (i % 2 === 0 ? 0.012 : -0.012) * S, rz);
            shard.rotation.set(0.24 * (i % 2 === 0 ? 1 : -1), -ang, 0.18);
            shard.userData.allowFloat = true;
            ringOffset.add(shard);

            const glowNode = makeMesh(`flask_shard_rune_${i + 1}`, shardCoreGeo, matSwirl, false);
            glowNode.position.set(rx * 0.94, shard.position.y, rz * 0.94);
            glowNode.userData.allowFloat = true;
            ringOffset.add(glowNode);
        }
        shardGeo.dispose();
        shardCoreGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(colliderTargets, { name: 'col_dark_potion_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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