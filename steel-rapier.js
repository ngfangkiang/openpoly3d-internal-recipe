// Asset: steel_rapier | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +-Z edge)
// 5-Layer Hero Anatomy: Spiral Leather Grip + Swept/Cup/Basket Guard + Ricasso Crest + Core Gem + Diamond Blade

export const meta = {
    id: 'steel_rapier',
    name: 'Steel Rapier',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed_dueling', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'rapier', 'steel', 'duelist', 'fencing', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.78, max: 1.12, step: 0.06 },
        guardStyle: { type: 'select', group: 'structure', default: 'swept_hilt', options: ['swept_hilt', 'cup_hilt', 'basket_cage'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Duelist Swept Rapier',
            values: { rarity: 'rare', accentColor: '', bladeLength: 0.94, guardStyle: 'swept_hilt', hasPommelTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Court Smallsword',
            values: { rarity: 'common', accentColor: '', bladeLength: 0.78, guardStyle: 'cup_hilt', hasPommelTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Royal Estoc Grand',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 1.12, guardStyle: 'basket_cage', hasPommelTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Shadow Rapier',
            values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.96, guardStyle: 'swept_hilt', hasPommelTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cavalier Cup-Hilt',
            values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.88, guardStyle: 'cup_hilt', hasPommelTassel: true, nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['duelist_buckler_shield', 'main_gauche_dagger', 'steel_duelist_helm', 'noble_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.78, 1.12, 0.94);
    const guardStyle = pick(options.guardStyle, ['swept_hilt', 'cup_hilt', 'basket_cage'], 'swept_hilt');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardStyle, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#BCC6D2', guard: '#8E98A6', trim: '#A8B2C0', core: '#343A44', grip: '#4E3626', tassel: '#3B6E8C', glow: '#66C2FF' },
        rare: { blade: '#D0DCE8', guard: '#B8C4D4', trim: '#D4A24C', core: '#2C3340', grip: '#5A3A22', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#C2CCE0', guard: '#6A5B8A', trim: '#C8A4E8', core: '#242836', grip: '#3B2838', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#E2E9F0', guard: '#D4A24C', trim: '#F0C86E', core: '#2B303A', grip: '#5A2C28', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.022 * S,
        guardW: 0.28 * S,
        guardThickX: 0.044 * S,
        knuckleBowZ: 0.094 * S,
        rCup: 0.088 * S,
        cupH: 0.082 * S,
        ricassoH: 0.086 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.086 * S,
        bladeWShoulder: 0.068 * S,
        bladeThickX: 0.036 * S,
        rPommel: 0.036 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // Layer 1: Ergonomic Spiral Leather Grip & Sculpted Urn Pommel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.32, 0], [L.rGrip * 1.44, 0.012 * S], [L.rGrip * 1.24, 0.024 * S], [0, 0.024 * S]
    ], lodSeg(16, 10));
    const upperFerrule = makeMesh('grip_ferrule_top', ferruleGeo, matTrim);
    upperFerrule.position.set(0, gripRes.topY - 0.014 * S, 0);
    animGroup.add(upperFerrule);

    const lowerFerrule = makeMesh('grip_ferrule_bot', ferruleGeo, matTrim);
    lowerFerrule.position.set(0, gripRes.pommelBottomY + 0.044 * S, 0);
    animGroup.add(lowerFerrule);
    ferruleGeo.dispose();

    const pommelUrnY = gripRes.pommelBottomY + 0.012 * S;
    const pommelUrnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.052 * S],
        [0.012 * S, -0.048 * S],
        [0.016 * S, -0.036 * S],
        [L.rPommel * 0.92, -0.022 * S],
        [L.rPommel, -0.004 * S],
        [L.rPommel * 0.82, 0.016 * S],
        [L.rGrip * 1.12, 0.032 * S],
        [0, 0.034 * S]
    ], lodSeg(18, 12)), 0.12);
    const pommelUrn = markNamedPart(makeMesh('weapon_pommel_urn', pommelUrnGeo, matGuard));
    pommelUrn.position.set(0, pommelUrnY, 0);
    animGroup.add(pommelUrn);
    pommelUrnGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const stud = makeMesh(`pommel_stud_${i}`, studGeo, matTrim);
        stud.position.set(Math.cos(ang) * L.rPommel * 0.96, pommelUrnY - 0.004 * S, Math.sin(ang) * L.rPommel * 0.96);
        animGroup.add(stud);
    }

    // Layer 2: Sculpted Crossguard Quillons, Knuckle-Bow & Pas d'Ane Finger Rings
    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;

    const quillonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -0.014 * S],
        [-hw * 0.62, -0.024 * S],
        [-hw * 0.24, -0.022 * S],
        [0, -0.028 * S],
        [hw * 0.24, -0.022 * S],
        [hw * 0.62, -0.024 * S],
        [hw, 0.016 * S],
        [hw * 0.84, 0.038 * S],
        [hw * 0.42, 0.016 * S],
        [0, 0.034 * S],
        [-hw * 0.42, 0.016 * S],
        [-hw * 0.84, 0.018 * S]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const quillonMesh = markNamedPart(makeMesh('weapon_quillon_bar', quillonGeo, matGuard));
    quillonMesh.position.set(0, guardY, 0);
    animGroup.add(quillonMesh);
    quillonGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.034 * S, 0.034 * S, 0.011 * S, 2, 2.5));
    const finialFwd = makeMesh('quillon_finial_f', finialGeo, matTrim);
    finialFwd.position.set(0, guardY + 0.022 * S, hw - 0.006 * S);
    animGroup.add(finialFwd);

    const finialRear = makeMesh('quillon_finial_b', finialGeo, matTrim);
    finialRear.position.set(0, guardY - 0.002 * S, -hw + 0.006 * S);
    animGroup.add(finialRear);
    finialGeo.dispose();

    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`quillon_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matTrim);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.002 * S, sz * (hw * 0.48));
            animGroup.add(riv);
        }
    }

    const bowPts = [
        [0, guardY + 0.008 * S, hw * 0.46],
        [0, guardY - 0.012 * S, L.knuckleBowZ * 0.94],
        [0, 0.03 * S, L.knuckleBowZ],
        [0, -0.055 * S, L.knuckleBowZ * 0.88],
        [0, pommelUrnY + 0.016 * S, L.knuckleBowZ * 0.48],
        [0, pommelUrnY + 0.006 * S, 0.008 * S]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.013 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.011 * S, 0.010 * S], lodSeg(22, 14), lodSeg(10, 8), {
        profile: 'd_trim', aspect: 1.25, normalHint: [1, 0, 0]
    }), 0.12);
    const knuckleBow = markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matGuard));
    animGroup.add(knuckleBow);
    bowGeo.dispose();

    const bowCenterCap = makeMesh('knuckle_bow_accent', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.026 * S, 0.008 * S, 2, 2.4)), matTrim);
    bowCenterCap.position.set(0, 0.02 * S, L.knuckleBowZ);
    animGroup.add(bowCenterCap);

    for (const sz of [-1, 1]) {
        const ringPts = [
            [0, guardY + 0.012 * S, sz * 0.026 * S],
            [0, guardY + 0.036 * S, sz * 0.068 * S],
            [0, guardY + 0.068 * S, sz * 0.066 * S],
            [0, guardY + 0.088 * S, sz * 0.024 * S]
        ];
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, [0.009 * S, 0.010 * S, 0.009 * S, 0.008 * S], lodSeg(14, 10), lodSeg(8, 6), {
            profile: 'round'
        }), 0.10);
        animGroup.add(makeMesh(`weapon_pas_dane_${sz > 0 ? 'f' : 'b'}`, ringGeo, matTrim));
        ringGeo.dispose();
    }

    // Layer 3: Structural Guard Mode (Swept-Hilt | Cup-Hilt | Basket-Cage)
    if (guardStyle === 'swept_hilt') {
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const upperBarPts = [
                [sx * 0.014 * S, guardY + 0.004 * S, -0.022 * S],
                [sx * 0.056 * S, guardY + 0.018 * S, 0.018 * S],
                [sx * 0.062 * S, guardY + 0.002 * S, 0.064 * S],
                [sx * 0.006 * S, guardY - 0.012 * S, L.knuckleBowZ * 0.88]
            ];
            const upperBarGeo = bakeConvexEdgeHighlight(makeTaperedTube(upperBarPts, [0.009 * S, 0.011 * S, 0.010 * S, 0.009 * S], lodSeg(16, 10), lodSeg(8, 6), {
                profile: 'd_trim', aspect: 1.15
            }), 0.12);
            animGroup.add(makeMesh(`swept_bar_upper_${tag}`, upperBarGeo, matGuard));
            upperBarGeo.dispose();

            const lowerBarPts = [
                [sx * 0.012 * S, guardY - 0.010 * S, -0.028 * S],
                [sx * 0.068 * S, guardY - 0.032 * S, 0.016 * S],
                [sx * 0.052 * S, 0.035 * S, 0.072 * S],
                [sx * 0.006 * S, 0.026 * S, L.knuckleBowZ * 0.96]
            ];
            const lowerBarGeo = bakeConvexEdgeHighlight(makeTaperedTube(lowerBarPts, [0.008 * S, 0.010 * S, 0.009 * S, 0.008 * S], lodSeg(16, 10), lodSeg(8, 6), {
                profile: 'round'
            }), 0.12);
            animGroup.add(makeMesh(`swept_bar_lower_${tag}`, lowerBarGeo, matTrim));
            lowerBarGeo.dispose();

            const sideBadge = makeMesh(`swept_side_badge_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, 0.052 * S, 0.007 * S, 2, 2.5)), matCore);
            sideBadge.position.set(sx * 0.060 * S, guardY - 0.008 * S, 0.022 * S);
            animGroup.add(sideBadge);
        }
    } else if (guardStyle === 'cup_hilt') {
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.036 * S],
            [0.038 * S, 0.034 * S],
            [L.rCup * 0.72, 0.018 * S],
            [L.rCup * 0.96, -0.014 * S],
            [L.rCup, -0.044 * S],
            [L.rCup * 0.91, -0.048 * S],
            [L.rCup * 0.84, -0.018 * S],
            [L.rCup * 0.58, 0.008 * S],
            [0.024 * S, 0.018 * S],
            [0, 0.018 * S]
        ], lodSeg(24, 16)), 0.14);
        const cupMesh = markNamedPart(makeMesh('weapon_cup_guard', cupGeo, matGuard));
        cupMesh.position.set(0, guardY - 0.004 * S, 0);
        animGroup.add(cupMesh);
        cupGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(L.rCup * 0.96, 0.009 * S, 8, lodSeg(24, 16));
        const cupRim = makeMesh('cup_guard_rim', rimGeo, matTrim);
        cupRim.rotation.x = Math.PI * 0.5;
        cupRim.position.set(0, guardY - 0.048 * S, 0);
        animGroup.add(cupRim);
        rimGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const cx = Math.cos(ang);
            const cz = Math.sin(ang);
            const ribPts = [
                [cx * 0.026 * S, guardY + 0.030 * S, cz * 0.026 * S],
                [cx * L.rCup * 0.78, guardY + 0.012 * S, cz * L.rCup * 0.78],
                [cx * L.rCup * 1.01, guardY - 0.044 * S, cz * L.rCup * 1.01]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.007 * S, 0.008 * S, 0.007 * S], lodSeg(10, 8), lodSeg(6, 6), { profile: 'round' });
            animGroup.add(makeMesh(`cup_guard_rib_${i}`, ribGeo, matTrim));
            ribGeo.dispose();
        }
    } else {
        const ringTopGeo = new THREE.TorusGeometry(0.072 * S, 0.0085 * S, 8, lodSeg(20, 14));
        const cageRingTop = makeMesh('basket_ring_top', ringTopGeo, matTrim);
        cageRingTop.rotation.x = Math.PI * 0.5;
        cageRingTop.position.set(0, guardY + 0.004 * S, 0.012 * S);
        animGroup.add(cageRingTop);
        ringTopGeo.dispose();

        const ringBotGeo = new THREE.TorusGeometry(0.064 * S, 0.008 * S, 8, lodSeg(20, 14));
        const cageRingBot = makeMesh('basket_ring_bot', ringBotGeo, matGuard);
        cageRingBot.rotation.x = Math.PI * 0.5;
        cageRingBot.position.set(0, 0.006 * S, 0.016 * S);
        animGroup.add(cageRingBot);
        ringBotGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const cx = Math.cos(ang);
            const cz = Math.sin(ang);
            const barPts = [
                [cx * 0.072 * S, guardY + 0.004 * S, 0.012 * S + cz * 0.072 * S],
                [cx * 0.084 * S, guardY - 0.044 * S, 0.016 * S + cz * 0.084 * S],
                [cx * 0.064 * S, 0.006 * S, 0.016 * S + cz * 0.064 * S]
            ];
            const barGeo = bakeConvexEdgeHighlight(makeTaperedTube(barPts, [0.0075 * S, 0.009 * S, 0.0075 * S], lodSeg(12, 8), lodSeg(6, 6), { profile: 'round' }), 0.10);
            animGroup.add(makeMesh(`basket_cage_bar_${i}`, barGeo, matGuard));
            barGeo.dispose();
        }

        for (const sx of [-1, 1]) {
            const plate = makeMesh(`basket_side_plate_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.062 * S, 0.062 * S, 0.007 * S, 2, 2.5)), matCore);
            plate.position.set(sx * 0.078 * S, guardY - 0.042 * S, 0.016 * S);
            animGroup.add(plate);
        }
    }

    // Layer 4: Ricasso Tang Block, Heraldic Crest Decal & Energy Core Pivot
    const ricassoY = guardY + 0.056 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.92, L.ricassoH, L.bladeWBase * 1.18, 0.010 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.66, -0.012 * S],
        [L.bladeWBase * 0.66, -0.012 * S],
        [L.bladeWBase * 0.50, 0.024 * S],
        [0, 0.046 * S],
        [-L.bladeWBase * 0.50, 0.024 * S]
    ], L.bladeThickX * 1.24, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const bladeChape = markNamedPart(makeMesh('weapon_blade_chape', chapeGeo, matTrim));
    bladeChape.position.set(0, ricassoY + L.ricassoH * 0.44, 0);
    animGroup.add(bladeChape);
    chapeGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 5: Faceted Diamond-Section Rapier Blade & Optional Skinned Pommel Tassel
    const bladeStartY = ricassoY + L.ricassoH * 0.42;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, bladeStartY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (hasPommelTassel) {
        const pommelTipY = pommelUrnY - 0.052 * S;
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, pommelTipY - 0.008 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelTipY - 0.014 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.007 * S, -0.068 * S, -0.010 * S],
            [0.014 * S, -0.138 * S, -0.016 * S]
        ], [0.013 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    studGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}