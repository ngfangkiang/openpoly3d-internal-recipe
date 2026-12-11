// Asset: bastard_hand_and_half_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Hand-and-a-half bastard sword with stepped dual grip, scent-stopper pommel, optional side ring/wings, and faceted fuller blade.
export const meta = {
    id: 'bastard_hand_and_half_sword',
    name: 'Bastard Hand-and-a-Half Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'bastard_sword', 'longsword', 'knight', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.70, max: 1.04, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        guardStyle: { type: 'select', group: 'structure', default: 'ringed', options: ['cruciform', 'ringed', 'winged'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Knightly Ringed Bastard', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.34, guardStyle: 'ringed', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Cruciform', values: { rarity: 'rare', accentColor: '', bladeLength: 0.70, guardWidth: 0.26, guardStyle: 'cruciform', nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Winged Longsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, guardWidth: 0.44, guardStyle: 'winged', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Nightblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.92, guardWidth: 0.34, guardStyle: 'ringed', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Parrying Sword', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.80, guardWidth: 0.40, guardStyle: 'winged', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['knight_heater_shield', 'leather_sword_scabbard', 'arming_dagger_rondel', 'iron_greathelm_visored'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.70, 1.04, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.44, 0.34);
    const guardStyle = pick(options.guardStyle, ['cruciform', 'ringed', 'winged'], 'ringed');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, guardStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', guard: '#8C97A6', core: '#323842', grip: '#4E3524', tassel: '#2F6FD6', glow: '#38A3FF' },
        epic: { blade: '#BCC7D9', guard: '#5D4E7A', core: '#262A36', grip: '#3B283A', tassel: '#8E5CE6', glow: '#A371F7' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2C313A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.30 * S,
        rGrip: 0.024 * S,
        rRiser: 0.032 * S,
        rPommel: 0.044 * S,
        pommelH: 0.088 * S,
        guardW: guardWidth * S,
        guardH: 0.088 * S,
        guardThickX: 0.066 * S,
        ricassoH: 0.115 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.132 * S,
        bladeWShoulder: 0.158 * S,
        bladeThickX: 0.048 * S,
        rSideRing: 0.011 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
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
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // 1. Hand-and-a-half sculpted grip + waist riser + faceted scent-stopper pommel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const riserGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rGrip * 1.12, -0.014 * S], [L.rRiser, -0.004 * S],
        [L.rRiser, 0.004 * S], [L.rGrip * 1.12, 0.014 * S], [0, 0.016 * S]
    ], 14));
    const gripRiser = markNamedPart(makeMesh('grip_waist_riser', riserGeo, matGuard));
    gripRiser.position.set(0, -0.055 * S, 0);
    animGroup.add(gripRiser);
    riserGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rGrip * 1.18, -0.010 * S], [L.rGrip * 1.24, 0],
        [L.rGrip * 1.14, 0.010 * S], [0, 0.012 * S]
    ], 14));
    const lowerCollar = makeMesh('grip_lower_collar', lowerCollarGeo, matCore);
    lowerCollar.position.set(0, gripRes.pommelBottomY + 0.048 * S, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.pommelH * 0.52],
        [L.rPommel * 0.56, -L.pommelH * 0.44],
        [L.rPommel, -L.pommelH * 0.10],
        [L.rPommel * 0.88, L.pommelH * 0.24],
        [L.rGrip * 1.08, L.pommelH * 0.48],
        [0, L.pommelH * 0.52]
    ], 8)), 0.14);
    const pommelCenterY = gripRes.pommelBottomY - 0.010 * S;
    const pommelMesh = markNamedPart(makeMesh('pommel_scent_stopper', pommelGeo, matGuard));
    pommelMesh.position.set(0, pommelCenterY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const peenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.018 * S, -0.010 * S], [0.022 * S, 0.004 * S], [0, 0.010 * S]
    ], 8));
    const peenY = pommelCenterY - L.pommelH * 0.50;
    const peenMesh = makeMesh('pommel_peen_block', peenGeo, matCore);
    peenMesh.position.set(0, peenY, 0);
    animGroup.add(peenMesh);
    peenGeo.dispose();

    // 2. Swept cruciform crossguard + ecusson plates + finials + rivets
    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.032 * S], [-hw * 0.66, -0.022 * S], [0, -0.042 * S],
        [hw * 0.66, -0.022 * S], [hw, 0.032 * S], [hw * 0.88, 0.056 * S],
        [hw * 0.30, 0.032 * S], [0, 0.052 * S], [-hw * 0.30, 0.032 * S], [-hw * 0.88, 0.056 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ecussonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.082 * S, 0.096 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const ecusson = makeMesh(`guard_ecusson_${sx > 0 ? 'l' : 'r'}`, ecussonGeo, matCore);
        ecusson.position.set(sx * (L.guardThickX * 0.48), guardY + 0.006 * S, 0);
        animGroup.add(ecusson);
    }
    ecussonGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.046 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    const qCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const finial = makeMesh(`guard_finial_${sz > 0 ? 'f' : 'b'}`, finialGeo, matCore);
        finial.position.set(0, guardY + 0.036 * S, sz * (hw - 0.010 * S));
        animGroup.add(finial);

        const qCollar = makeMesh(`guard_collar_${sz > 0 ? 'f' : 'b'}`, qCollarGeo, matBlade);
        qCollar.position.set(0, guardY + 0.018 * S, sz * (hw * 0.74));
        animGroup.add(qCollar);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, sz * (hw * 0.46));
            animGroup.add(riv);
        }
    }
    finialGeo.dispose();
    qCollarGeo.dispose();
    rivetGeo.dispose();

    // 3. Structure knob variants: late-medieval side finger-ring ('ringed') or parrying wings ('winged')
    if (guardStyle === 'ringed') {
        const ringArchX = L.guardThickX * 0.50 + 0.054 * S;
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [L.guardThickX * 0.25, guardY + 0.006 * S, -hw * 0.44],
            [ringArchX * 0.86, guardY + 0.014 * S, -hw * 0.30],
            [ringArchX, guardY + 0.018 * S, 0],
            [ringArchX * 0.86, guardY + 0.014 * S, hw * 0.30],
            [L.guardThickX * 0.25, guardY + 0.006 * S, hw * 0.44]
        ], [L.rSideRing * 1.15, L.rSideRing, L.rSideRing * 1.25, L.rSideRing, L.rSideRing * 1.15], 16, 8));
        const sideRing = markNamedPart(makeMesh('guard_side_ring', ringGeo, matGuard));
        animGroup.add(sideRing);
        ringGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.5));
        for (const sz of [-1, 1]) {
            const stud = makeMesh(`guard_side_ring_stud_${sz > 0 ? 'f' : 'b'}`, studGeo, matCore);
            stud.position.set(L.guardThickX * 0.48, guardY + 0.006 * S, sz * (hw * 0.44));
            animGroup.add(stud);
        }
        studGeo.dispose();
    } else if (guardStyle === 'winged') {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.048 * S, 0.022 * S], [0.068 * S, 0.105 * S],
            [0.036 * S, 0.125 * S], [0.010 * S, 0.068 * S], [-0.014 * S, 0.018 * S]
        ], L.guardThickX * 0.64, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const wRivGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const sz of [-1, 1]) {
            const wing = markNamedPart(makeMesh(`guard_wing_${sz > 0 ? 'f' : 'b'}`, wingGeo, matGuard));
            wing.position.set(0, guardY + 0.034 * S, sz * (L.bladeWBase * 0.56));
            if (sz < 0) wing.rotation.y = Math.PI;
            animGroup.add(wing);

            const wRiv = makeMesh(`guard_wing_rivet_${sz > 0 ? 'f' : 'b'}`, wRivGeo, matBlade);
            wRiv.position.set(0, guardY + 0.095 * S, sz * (L.bladeWBase * 0.56 + 0.036 * S));
            animGroup.add(wRiv);
        }
        wingGeo.dispose();
        wRivGeo.dispose();
    }

    // 4. Stepped ricasso + half-swording leather wrap + dual-face heraldic crest decals
    const ricassoY = guardY + 0.072 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, L.ricassoH, L.bladeWBase * 1.08, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const wrapBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.90, 0.036 * S, L.bladeWBase * 1.14, 0.008 * S, 2, 2.5));
    const wrapBand = makeMesh('ricasso_wrap_band', wrapBandGeo, matGrip);
    wrapBand.position.set(0, ricassoY - 0.032 * S, 0);
    animGroup.add(wrapBand);
    wrapBandGeo.dispose();

    const topCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.80, 0.026 * S, L.bladeWBase * 1.18, 0.007 * S, 2, 2.5));
    const topCollar = makeMesh('ricasso_collar_top', topCollarGeo, matGuard);
    topCollar.position.set(0, ricassoY + L.ricassoH * 0.48, 0);
    animGroup.add(topCollar);
    topCollarGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.46);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.moveTo(w * 0.30, h * 0.46);
        ctx2d.lineTo(w * 0.70, h * 0.46);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '+x', offsetUV: [0, 0.016 * S], surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '-x', offsetUV: [0, 0.016 * S], surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Energy core gem in crossguard ecusson + hero diamond blade
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = ricassoY + L.ricassoH * 0.38;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // 6. Optional skinned pommel tassel on ringed & winged variants
    if (guardStyle !== 'cruciform') {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, peenY - 0.016 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, peenY - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.016 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 7. Standard sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}