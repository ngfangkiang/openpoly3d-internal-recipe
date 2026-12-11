// Asset: crimson_blood_katana | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'crimson_blood_katana',
    name: 'Crimson Blood Katana',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'katana', 'crimson', 'blood', 'samurai', 'assassin', 'vinyl_chibi'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.72, max: 1.12, step: 0.08 },
        tsubaWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.03 },
        hasBloodTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Blood Katana', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, tsubaWidth: 0.22, hasBloodTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Blood Wakizashi', values: { rarity: 'rare', accentColor: '', bladeLength: 0.72, tsubaWidth: 0.16, hasBloodTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Crimson Odachi', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.12, tsubaWidth: 0.28, hasBloodTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Blood Moon Awakening', values: { rarity: 'epic', accentColor: '#FF2A55', bladeLength: 0.96, tsubaWidth: 0.22, hasBloodTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oni Fang Katana', values: { rarity: 'epic', accentColor: '#FF6B00', bladeLength: 0.82, tsubaWidth: 0.26, hasBloodTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crimson_samurai_ronin', 'lacquered_katana_scabbard', 'oni_demon_mask', 'torii_shrine_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.72, 1.12, 0.90);
    const tsubaWidth = clamp(options.tsubaWidth, 0.16, 0.28, 0.22);
    const hasBloodTassel = options.hasBloodTassel !== undefined ? Boolean(options.hasBloodTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, tsubaWidth, hasBloodTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#BCC6D2', guard: '#68707C', core: '#262930', grip: '#421C22', tassel: '#A82434', glow: '#E63946' },
        epic: { blade: '#A89CA8', guard: '#4A2B36', core: '#201B22', grip: '#2D161E', tassel: '#C92A42', glow: '#FF2A55' },
        legendary: { blade: '#D4BCC0', guard: '#C8923E', core: '#241B1E', grip: '#5C1822', tassel: '#C91E32', glow: '#FF1E42' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.023 * S,
        tsubaW: tsubaWidth * S,
        tsubaH: 0.024 * S,
        habakiH: 0.078 * S,
        habakiW: 0.056 * S,
        habakiD: 0.118 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.106 * S,
        bladeWTip: 0.086 * S,
        bladeThickX: 0.036 * S,
        bladeCurveZ: 0.092 * S,
        rGem: 0.028 * S,
        rRing: 0.021 * S,
        rRivet: 0.009 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVein = makeMat('mat_wpn_vein', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.38);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.50);
        }
        if (matByName.mat_wpn_vein) {
            matByName.mat_wpn_vein.color.set(g);
            setDayEmissive(matByName.mat_wpn_vein, g, 0.28);
            setNightEmissive(matByName.mat_wpn_vein, g, 1.35);
        }
    });

    // 1. Sculpted Tsuka Grip & Menuki Ornaments
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'katana_tsuka_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const menukiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.020 * S, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const menuki = makeMesh(`tsuka_menuki_${sx > 0 ? 'l' : 'r'}`, menukiGeo, matGuard);
        menuki.position.set(sx * (L.rGrip * 1.12), sx > 0 ? 0.024 * S : -0.022 * S, 0);
        animGroup.add(menuki);
    }
    menukiGeo.dispose();

    const fuchiY = gripRes.topY;
    const fuchiGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.32, 0], [L.rGrip * 1.44, 0.012 * S],
        [L.rGrip * 1.48, 0.030 * S], [L.rGrip * 1.38, 0.034 * S], [0, 0.034 * S]
    ], 14, [0.92, 1.0, 1.24]);
    const fuchiMesh = markNamedPart(makeMesh('katana_fuchi_collar', fuchiGeo, matCore));
    fuchiMesh.position.set(0, fuchiY - 0.006 * S, 0);
    animGroup.add(fuchiMesh);
    fuchiGeo.dispose();

    // 2. Seppa Washers & Sculpted 8-Lobe Oni-Petal Tsuba
    const guardY = fuchiY + 0.034 * S;
    const seppaGeo = makeLatheProfile([
        [0, 0], [L.tsubaW * 0.25, 0], [L.tsubaW * 0.27, 0.008 * S],
        [L.tsubaW * 0.25, 0.014 * S], [0, 0.014 * S]
    ], 14, [0.88, 1.0, 1.28]);
    const seppaBot = makeMesh('katana_seppa_lower', seppaGeo, matGuard);
    seppaBot.position.set(0, guardY - L.tsubaH * 0.5 - 0.010 * S, 0);
    animGroup.add(seppaBot);
    const seppaTop = makeMesh('katana_seppa_upper', seppaGeo, matGuard);
    seppaTop.position.set(0, guardY + L.tsubaH * 0.5 - 0.004 * S, 0);
    animGroup.add(seppaTop);
    seppaGeo.dispose();

    const tsubaPts = [];
    const lobeCount = 8;
    for (let i = 0; i < lobeCount * 2; i++) {
        const ang = (i / (lobeCount * 2)) * Math.PI * 2;
        const r = i % 2 === 0 ? L.tsubaW * 0.50 : L.tsubaW * 0.40;
        tsubaPts.push([Math.cos(ang) * r * 0.86, Math.sin(ang) * r * 1.12]);
    }
    const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tsubaPts, L.tsubaH, 0.006 * S, {
        axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const tsubaMesh = markNamedPart(makeMesh('katana_tsuba_guard', tsubaGeo, matGuard));
    tsubaMesh.position.set(0, guardY, 0);
    animGroup.add(tsubaMesh);
    tsubaGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.016 * S], [0.044 * S, -0.008 * S], [0.056 * S, 0.022 * S],
        [0.024 * S, 0.032 * S], [0, 0.016 * S]
    ], 0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const flangeFwd = makeMesh('tsuba_fang_fwd', flangeGeo, matCore);
    flangeFwd.position.set(0, guardY + 0.004 * S, L.tsubaW * 0.44);
    animGroup.add(flangeFwd);
    const flangeBack = makeMesh('tsuba_fang_back', flangeGeo, matCore);
    flangeBack.position.set(0, guardY + 0.004 * S, -L.tsubaW * 0.44);
    flangeBack.rotation.y = Math.PI;
    animGroup.add(flangeBack);
    flangeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [rx, rz, tag] of [
        [L.tsubaW * 0.30, L.tsubaW * 0.32, 'fl'], [-L.tsubaW * 0.30, L.tsubaW * 0.32, 'fr'],
        [L.tsubaW * 0.30, -L.tsubaW * 0.32, 'bl'], [-L.tsubaW * 0.30, -L.tsubaW * 0.32, 'br']
    ]) {
        const riv = makeMesh(`tsuba_rivet_${tag}`, rivetGeo, matBlade);
        riv.position.set(rx, guardY + L.tsubaH * 0.48, rz);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 3. Habaki Collar, Oni-Fang Wings, Decals & Crimson Core Pivot
    const habakiY = guardY + L.tsubaH * 0.5 + L.habakiH * 0.46;
    const habakiGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.habakiW, L.habakiH, L.habakiD, 0.010 * S, 2, 2.45, 0.90), 0.14);
    const habakiMesh = markNamedPart(makeMesh('katana_habaki_collar', habakiGeo, matCore));
    habakiMesh.position.set(0, habakiY, 0);
    animGroup.add(habakiMesh);
    habakiGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.58, h * 0.44, w * 0.20, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('habaki_crest_l', habakiMesh, crestMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('habaki_crest_r', habakiMesh, crestMat, [0.056 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.046 * S, 0.026 * S, 0.008 * S, 2, 2.4));
    const coreBezel = makeMesh('habaki_core_bezel', bezelGeo, matGuard);
    coreBezel.position.set(0, habakiY - 0.004 * S, L.habakiD * 0.48);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, habakiY - 0.004 * S, L.habakiD * 0.50 + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.16);
    corePivot.add(makeMesh('katana_blood_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Asymmetric Sageo Cord & Brass Talisman Tag on +X Collar
    const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.3));
    const sideKnot = makeMesh('katana_sageo_knot', knotGeo, matTassel);
    sideKnot.position.set(L.tsubaW * 0.36, guardY - 0.022 * S, -0.018 * S);
    animGroup.add(sideKnot);
    knotGeo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.068 * S, 0.026 * S, 0.003 * S, 2, 2.3));
    const sideTag = makeMesh('katana_oni_talisman', tagGeo, matGuard);
    sideTag.position.set(L.tsubaW * 0.39, guardY - 0.064 * S, -0.022 * S);
    sideTag.rotation.z = 0.14;
    animGroup.add(sideTag);
    tagGeo.dispose();

    // 4. Curved Sori Katana Blade, Dark-Iron Mune Spine & Blood-Vein Fullers
    const bladeStartY = habakiY + L.habakiH * 0.42;
    const evalSpineZ = (t) => -L.bladeWBase * 0.44 - L.bladeCurveZ * t * t;
    const evalEdgeZ = (t) => {
        const w = L.bladeWBase * (1 - 0.18 * t);
        return evalSpineZ(t) + w;
    };

    const bladePts = [];
    const steps = 6;
    for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * 0.86;
        bladePts.push([evalSpineZ(t), t * L.bladeLen]);
    }
    const tipZ = evalSpineZ(1.0) + L.bladeWTip * 0.16;
    bladePts.push([tipZ, L.bladeLen]);
    for (let i = steps; i >= 0; i--) {
        const t = (i / steps) * 0.86;
        bladePts.push([evalEdgeZ(t), t * L.bladeLen]);
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2, bevelHighlight: 0.16
    }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('katana_crimson_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeStartY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [];
    const veinPts = [];
    for (let i = 0; i <= 7; i++) {
        const t = (i / 7) * 0.82;
        const y = bladeStartY + t * L.bladeLen;
        spinePts.push([0, y, evalSpineZ(t) - 0.004 * S]);
        veinPts.push([0, y, evalSpineZ(t) + (evalEdgeZ(t) - evalSpineZ(t)) * 0.42]);
    }
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S, 0.008 * S], 14, 8, {
        profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, -1]
    }), 0.12);
    const spineMesh = markNamedPart(makeMesh('katana_mune_spine', spineGeo, matCore));
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const veinGeo = makeTaperedTube(veinPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S, 0.004 * S], 14, 6, {
        profile: 'ribbon', aspect: 0.35, normalHint: [1, 0, 0]
    });
    for (const sx of [-1, 1]) {
        const vein = makeMesh(`katana_blood_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matVein, false);
        vein.position.set(sx * (L.bladeThickX * 0.46), 0, 0);
        animGroup.add(vein);
    }
    veinGeo.dispose();

    if (roleProfile.enableEnergyCore || rarity !== 'rare') {
        const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), 0.14);
        for (const [idx, t] of [0.16, 0.34, 0.52].entries()) {
            const ry = bladeStartY + t * L.bladeLen;
            const rz = evalSpineZ(t) + (evalEdgeZ(t) - evalSpineZ(t)) * 0.42;
            for (const sx of [-1, 1]) {
                const rune = makeMesh(`blade_blood_rune_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
                rune.position.set(sx * (L.bladeThickX * 0.50), ry, rz);
                rune.scale.set(0.55, 1.45, 0.85);
                animGroup.add(rune);
            }
        }
        runeGeo.dispose();
    }

    // 5. Optional Skinned Crimson Pommel Tassel
    if (hasBloodTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('katana_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const knotBead = makeMesh('katana_tassel_bead', beadGeo, matGem, false);
        knotBead.position.set(0, gripRes.pommelBottomY - 0.024 * S, 0);
        animGroup.add(knotBead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.026 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('katana_blood_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.018 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + L.bladeLen, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}