// Asset: abyssal_demon_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Blueprint: Chunky vinyl_chibi demonic greatsword with obsidian faceted blade, swept bat-wing guard, spinning abyssal eye core, removable curved horns & skinned soul tassel.

export const meta = {
    id: 'abyssal_demon_blade',
    name: 'Abyssal Demon Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'demon', 'abyssal', 'orc_monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.10, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.46, step: 0.04 },
        hasDemonHorns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hellfire Abyssal Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, guardWidth: 0.38, hasDemonHorns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ashbone Demon Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.74, guardWidth: 0.28, hasDemonHorns: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Overlord Demon Greatsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.10, guardWidth: 0.46, hasDemonHorns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Voidfire Nightblade', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.98, guardWidth: 0.38, hasDemonHorns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Cleaver', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.86, guardWidth: 0.44, hasDemonHorns: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_demon_lord', 'hellfire_aegis_shield', 'obsidian_demon_wings', 'cursed_soul_chest'],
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
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.74, 1.10, 0.94);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.46, 0.38);
    const hasDemonHorns = options.hasDemonHorns !== undefined ? Boolean(options.hasDemonHorns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasDemonHorns, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#4E5664', guard: '#747B8A', core: '#262A34', horn: '#CBBCA2', grip: '#4B342A', tassel: '#63386B', glow: '#9B5CFF' },
        epic: { blade: '#413D52', guard: '#684C7E', core: '#1F1B2B', horn: '#D6C5AA', grip: '#3E2734', tassel: '#8C2A58', glow: '#FF3B6B' },
        legendary: { blade: '#3C404A', guard: '#9A423A', core: '#1E1D24', horn: '#DCCBB0', grip: '#4E2F24', tassel: '#A62836', glow: '#FF542E' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.072 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.156 * S,
        bladeWShoulder: 0.192 * S,
        bladeThickX: 0.056 * S,
        tasselLen: Math.min(0.132 * S, 0.152)
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matHorn = makeMat('mat_wpn_horn', 'organic_skin', { color: pal.horn, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone' });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_horn) matByName.mat_wpn_horn.color.set(p.horn);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.40);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rGrip * 1.48, -0.016 * S], [L.rGrip * 1.68, 0],
        [L.rGrip * 1.48, 0.016 * S], [0, 0.016 * S]
    ], 12), 0.12);
    const gripCollarTop = makeMesh('grip_collar_top', collarGeo, matCore);
    gripCollarTop.position.set(0, gripRes.topY - 0.014 * S, 0);
    animGroup.add(gripCollarTop);
    const gripCollarBot = makeMesh('grip_collar_bot', collarGeo, matCore);
    gripCollarBot.position.set(0, gripRes.pommelBottomY + 0.044 * S, 0);
    animGroup.add(gripCollarBot);
    collarGeo.dispose();

    const pommelClawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.032 * S], [0.052 * S, 0.014 * S], [0.046 * S, -0.024 * S],
        [0.016 * S, -0.040 * S], [0.008 * S, -0.012 * S]
    ], 0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const claw = makeMesh(`pommel_claw_${sz > 0 ? 'f' : 'b'}`, pommelClawGeo, matGuard);
        claw.position.set(0, gripRes.pommelBottomY + 0.022 * S, 0);
        if (sz < 0) claw.rotation.y = Math.PI;
        animGroup.add(claw);
    }
    pommelClawGeo.dispose();

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.042 * S], [-hw * 0.72, -0.024 * S], [-hw * 0.34, -0.046 * S],
        [0, -0.052 * S], [hw * 0.34, -0.046 * S], [hw * 0.72, -0.024 * S],
        [hw, 0.042 * S], [hw * 0.86, 0.072 * S], [hw * 0.42, 0.044 * S],
        [0, 0.068 * S], [-hw * 0.42, 0.044 * S], [-hw * 0.86, 0.072 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.122 * S, L.bladeWBase * 1.16, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.072 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.084 * S, L.bladeWBase * 0.88, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const plate = makeMesh(`ricasso_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matGuard);
        plate.position.set(sx * (L.guardThickX * 0.44), guardY + 0.074 * S, 0);
        animGroup.add(plate);
    }
    plateGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.052 * S, 0.050 * S, 0.012 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matCore);
        cap.position.set(0, guardY + 0.042 * S, sz * (hw - 0.012 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHorn);
            riv.position.set(sx * (L.guardThickX * 0.51), guardY + 0.008 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    tipCapGeo.dispose();
    rivetGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_wpn_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.30);
        ctx2d.quadraticCurveTo(cx + w * 0.24, cy, cx, cy + h * 0.30);
        ctx2d.quadraticCurveTo(cx - w * 0.24, cy, cx, cy - h * 0.30);
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy, w * 0.055, h * 0.20, 0, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.25, clipCircle: true });
    mountSurfaceDecal('weapon_ricasso_sigil_l', ricasso, sigilMat, [0.068 * S, 0.068 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.009 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('weapon_ricasso_sigil_r', ricasso, sigilMat, [0.068 * S, 0.068 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.009 * S, conformToSurface: 'auto', parent: animGroup
    });

    const bezelGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 16);
    const coreBezel = makeMesh('core_bezel', bezelGeo, matCore);
    coreBezel.position.set(0, guardY + 0.008 * S, 0);
    coreBezel.rotation.y = Math.PI * 0.5;
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.052 * S, 0.005 * S, 6, 14);
    const coreRing = makeMesh('weapon_core_ring', coreRingGeo, matGuard, false);
    coreRing.rotation.x = Math.PI * 0.35;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const bladeBaseY = guardY + 0.088 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const fangFwdGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.bladeWBase * 0.36, -0.015 * S], [L.bladeWBase * 0.86, 0.055 * S],
        [L.bladeWBase * 0.72, 0.185 * S], [L.bladeWBase * 0.34, 0.145 * S]
    ], L.bladeThickX * 0.78, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
    const bladeFangF = markNamedPart(makeMesh('blade_fang_f', fangFwdGeo, matGuard));
    bladeFangF.position.set(0, bladeBaseY + 0.02 * S, 0);
    animGroup.add(bladeFangF);
    fangFwdGeo.dispose();

    const fangBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.36, -0.015 * S], [-L.bladeWBase * 0.74, 0.045 * S],
        [-L.bladeWBase * 0.82, 0.140 * S], [-L.bladeWBase * 0.56, 0.195 * S],
        [-L.bladeWBase * 0.34, 0.130 * S]
    ], L.bladeThickX * 0.76, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
    const bladeFangB = markNamedPart(makeMesh('blade_fang_b', fangBackGeo, matCore));
    bladeFangB.position.set(0, bladeBaseY + 0.02 * S, 0);
    animGroup.add(bladeFangB);
    fangBackGeo.dispose();

    const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.64, L.bladeLen * 0.56, 0.032 * S, 0.008 * S, 2, 2.4));
    const spineRib = makeMesh('blade_spine_rib', spineRibGeo, matCore);
    spineRib.position.set(0, bladeBaseY + L.bladeLen * 0.38, -L.bladeWBase * 0.36);
    animGroup.add(spineRib);
    spineRibGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [-0.044 * S, 0.024 * S], [-0.014 * S, 0.072 * S], [0.012 * S, 0.056 * S]
    ], L.bladeThickX * 0.62, 0.006 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 2; i++) {
        const tooth = makeMesh(`blade_notch_tooth_${i + 1}`, toothGeo, matGuard);
        tooth.position.set(0, bladeBaseY + L.bladeLen * (0.34 + i * 0.18), -L.bladeWBase * 0.40);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    const pommelRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', pommelRingGeo, matGuard);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    if (hasDemonHorns) {
        const hornCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [0.028 * S, -0.012 * S], [0.032 * S, 0], [0.026 * S, 0.014 * S], [0, 0.014 * S]
        ], 10), 0.12);
        for (const sz of [-1, 1]) {
            const hornPts = [
                [0, guardY + 0.026 * S, sz * hw * 0.66],
                [0, guardY + 0.056 * S, sz * (hw * 0.98)],
                [0, guardY + 0.118 * S, sz * (hw * 1.14)],
                [0, guardY + 0.186 * S, sz * (hw * 1.04)],
                [0, guardY + 0.236 * S, sz * (hw * 0.82)]
            ];
            const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [
                0.026 * S, 0.022 * S, 0.016 * S, 0.009 * S, 0.0035 * S
            ], 14, 8, { capEnds: true }), 0.12);
            animGroup.add(markNamedPart(makeMesh(`guard_horn_${sz > 0 ? 'f' : 'b'}`, hornGeo, matHorn)));
            hornGeo.dispose();

            const hCollar = makeMesh(`horn_collar_${sz > 0 ? 'f' : 'b'}`, hornCollarGeo, matCore);
            hCollar.position.set(0, guardY + 0.034 * S, sz * hw * 0.76);
            hCollar.rotation.x = sz * 0.68;
            animGroup.add(hCollar);
        }
        hornCollarGeo.dispose();

        const dorsalBarbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.012 * S, 0], [-0.068 * S, 0.036 * S], [-0.042 * S, 0.125 * S], [0.016 * S, 0.095 * S]
        ], L.bladeThickX * 0.66, 0.007 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.15);
        const dorsalBarb = markNamedPart(makeMesh('blade_dorsal_barb', dorsalBarbGeo, matHorn));
        dorsalBarb.position.set(0, bladeBaseY + L.bladeLen * 0.66, -L.bladeWBase * 0.34);
        animGroup.add(dorsalBarb);
        dorsalBarbGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.008 * S, -L.tasselLen * 0.48, -0.010 * S],
            [0.014 * S, -L.tasselLen, -0.016 * S]
        ], [0.017 * S, 0.026 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}