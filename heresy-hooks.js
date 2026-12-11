// Asset: heresy_hooks | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Dark-fantasy stylized twin-barbed ritual hook weapon (handheld_weapon · handheld_showcase)
export const meta = {
    id: 'heresy_hooks',
    name: 'Heresy Hooks',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'hook', 'sickle', 'heresy', 'dark_fantasy', 'ritual', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hookLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.66, max: 1.06, step: 0.08 },
        hookReach: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        hasCounterHook: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Inquisitor Twin-Hook', values: { rarity: 'legendary', accentColor: '', hookLength: 0.86, hookReach: 0.34, hasCounterHook: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acolyte Sickle', values: { rarity: 'rare', accentColor: '', hookLength: 0.66, hookReach: 0.24, hasCounterHook: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Arch-Heretic Cleaver', values: { rarity: 'legendary', accentColor: '', hookLength: 1.06, hookReach: 0.44, hasCounterHook: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bloodmoon Ritual Hook', values: { rarity: 'epic', accentColor: '#FF3B6B', hookLength: 0.90, hookReach: 0.36, hasCounterHook: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Executioner Single-Hook', values: { rarity: 'epic', accentColor: '#FF9E2C', hookLength: 0.78, hookReach: 0.40, hasCounterHook: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['inquisitor_chain_censer', 'heretic_ritual_lantern', 'obsidian_aegis_buckler', 'dungeon_iron_coffer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hookLength = clamp(options.hookLength, 0.66, 1.06, 0.86);
    const hookReach = clamp(options.hookReach, 0.24, 0.44, 0.34);
    const hasCounterHook = options.hasCounterHook !== undefined ? Boolean(options.hasCounterHook) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, hookLength, hookReach, hasCounterHook, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#9BA6B4', brass: '#8E99A8', iron: '#343A44', grip: '#4A3222', tassel: '#3B4C6B', glow: '#00E5FF' },
        epic: { blade: '#B0B8C8', brass: '#7E5E96', iron: '#2B2836', grip: '#3A2838', tassel: '#8E3248', glow: '#FF3B6B' },
        legendary: { blade: '#C6CFD8', brass: '#D4A24C', iron: '#30353E', grip: '#5A3A22', tassel: '#A82E3E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.025 * S,
        guardW: 0.32 * S,
        guardThickX: 0.066 * S,
        ricassoH: 0.115 * S,
        ricassoW: 0.138 * S,
        spineLen: hookLength * S,
        spineThickX: 0.048 * S,
        hookReachZ: hookReach * S,
        bladeThickX: 0.044 * S,
        rRivet: 0.011 * S,
        rRing: 0.024 * S,
        rGem: 0.040 * S,
        hasCounterHook: hasCounterHook ? 1 : 0
    });

    const matBlade = makeMat('mat_hook_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_hook_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matIron = makeMat('mat_hook_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80, weathering: 'subtle'
    });
    const matGrip = makeMat('mat_hook_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_hook_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_hook_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hook_blade) matByName.mat_hook_blade.color.set(p.blade);
        if (matByName.mat_hook_brass) matByName.mat_hook_brass.color.set(p.brass);
        if (matByName.mat_hook_iron) matByName.mat_hook_iron.color.set(p.iron);
        if (matByName.mat_hook_tassel) matByName.mat_hook_tassel.color.set(p.tassel);
        if (matByName.mat_hook_gem) {
            matByName.mat_hook_gem.color.set(g);
            setDayEmissive(matByName.mat_hook_gem, g, 0.36);
            setNightEmissive(matByName.mat_hook_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'heresy_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.036 * S],
        [-hw * 0.72, -0.022 * S],
        [-hw * 0.24, -0.036 * S],
        [0, -0.044 * S],
        [hw * 0.32, -0.034 * S],
        [hw * 0.82, -0.048 * S],
        [hw * 1.06, -0.008 * S],
        [hw * 0.88, 0.052 * S],
        [hw * 0.42, 0.038 * S],
        [0, 0.056 * S],
        [-hw * 0.40, 0.040 * S],
        [-hw * 0.82, 0.062 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('heresy_crossguard', guardGeo, matBrass));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ricassoY = guardY + 0.072 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.88, L.ricassoH, L.ricassoW, 0.014 * S, 2, 2.5
    ), 0.12);
    const ricasso = markNamedPart(makeMesh('heresy_ricasso', ricassoGeo, matIron));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.guardThickX * 0.76, 0.046 * S, 0.046 * S, 0.012 * S, 2, 2.5
        ), 0.12);
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matIron);
        cap.position.set(0, guardY + (sz > 0 ? 0.022 : 0.042) * S, sz * (hw - 0.006 * S));
        animGroup.add(cap);
        capGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.010 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }

    const sigilMat = makeCanvasDecal('mat_heresy_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.27, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.62, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.lineTo(w * 0.38, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('heresy_ricasso_sigil_l', ricasso, sigilMat, [0.076 * S, 0.076 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('heresy_ricasso_sigil_r', ricasso, sigilMat, [0.076 * S, 0.076 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.14);
    corePivot.add(makeMesh('heresy_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const spineBaseY = ricassoY + L.ricassoH * 0.40;
    const hS = L.spineLen;
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, 0],
        [0.056 * S, 0],
        [0.046 * S, hS * 0.28],
        [0.054 * S, hS * 0.56],
        [0.036 * S, hS * 0.78],
        [-0.018 * S, hS * 0.90],
        [-0.064 * S, hS * 0.74],
        [-0.048 * S, hS * 0.42]
    ], L.spineThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('heresy_spine_core', spineGeo, matIron));
    spineMesh.position.set(0, spineBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const reach = L.hookReachZ;
    const hookTopY = spineBaseY + hS;
    const upperHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, hS * 0.46],
        [0.072 * S, hS * 0.56],
        [reach * 0.44, hS * 0.68],
        [reach * 0.72, hS * 0.70],
        [reach * 0.62, hS * 0.58],
        [reach * 0.88, hS * 0.52],
        [reach * 1.00, hS * 0.64],
        [reach * 0.86, hS * 0.86],
        [reach * 0.46, hS * 1.00],
        [0.04 * S, hS * 1.02],
        [-0.058 * S, hS * 0.88],
        [-0.026 * S, hS * 0.64]
    ], L.bladeThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.16);
    const upperHookMesh = markNamedPart(makeMesh('heresy_upper_hook_blade', upperHookGeo, matBlade));
    upperHookMesh.position.set(0, spineBaseY, 0);
    animGroup.add(upperHookMesh);
    upperHookGeo.dispose();

    const dorsalFlukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, hS * 0.82],
        [-0.048 * S, hS * 0.96],
        [-reach * 0.58, hS * 0.94],
        [-reach * 0.42, hS * 0.78],
        [-0.044 * S, hS * 0.72]
    ], L.bladeThickX * 0.86, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const dorsalFluke = markNamedPart(makeMesh('heresy_dorsal_fluke', dorsalFlukeGeo, matBlade));
    dorsalFluke.position.set(0, spineBaseY, 0);
    animGroup.add(dorsalFluke);
    dorsalFlukeGeo.dispose();

    const collarOffsets = [0.22, 0.54, 0.78];
    for (const [idx, frac] of collarOffsets.entries()) {
        const cW = (idx === 1 ? 0.126 : 0.112) * S;
        const cGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.spineThickX + 0.020 * S, 0.046 * S, cW, 0.010 * S, 2, 2.5
        ), 0.12);
        const collar = makeMesh(`heresy_spine_collar_${idx + 1}`, cGeo, matBrass);
        collar.position.set(0, spineBaseY + hS * frac, (idx === 2 ? -0.008 : 0.004) * S);
        animGroup.add(collar);
        cGeo.dispose();

        for (const sx of [-1, 1]) {
            const cRiv = makeMesh(`spine_collar_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
            cRiv.position.set(sx * (L.spineThickX * 0.5 + 0.011 * S), spineBaseY + hS * frac, (idx === 2 ? -0.008 : 0.004) * S);
            animGroup.add(cRiv);
        }
    }

    if (roleProfile.enableEnergyCore) {
        const runeOffsets = [0.36, 0.66];
        for (const [idx, frac] of runeOffsets.entries()) {
            const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.10);
            for (const sx of [-1, 1]) {
                const rune = makeMesh(`heresy_spine_rune_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
                rune.scale.set(0.55, 1.45, 0.75);
                rune.position.set(sx * (L.spineThickX * 0.5 + 0.004 * S), spineBaseY + hS * frac, 0.004 * S);
                animGroup.add(rune);
            }
            runeGeo.dispose();
        }
    }

    const throatRingGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 16);
    const throatRing = markNamedPart(makeMesh('heresy_hook_throat_ring', throatRingGeo, matBrass));
    throatRing.rotation.y = Math.PI * 0.5;
    throatRing.position.set(0, spineBaseY + hS * 0.80, reach * 0.24);
    animGroup.add(throatRing);
    throatRingGeo.dispose();

    if (hasCounterHook) {
        const counterHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, hS * 0.24],
            [-reach * 0.34, hS * 0.32],
            [-reach * 0.68, hS * 0.24],
            [-reach * 0.74, hS * 0.08],
            [-reach * 0.52, hS * 0.14],
            [-reach * 0.36, hS * 0.20],
            [-0.036 * S, hS * 0.12]
        ], L.bladeThickX * 0.88, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
        const counterHook = markNamedPart(makeMesh('heresy_counter_hook_blade', counterHookGeo, matBlade));
        counterHook.position.set(0, spineBaseY, 0);
        animGroup.add(counterHook);
        counterHookGeo.dispose();

        const linkGeo = new THREE.TorusGeometry(L.rRing, 0.007 * S, 6, 12);
        const hookLink = makeMesh('heresy_counter_shackle', linkGeo, matBrass);
        hookLink.rotation.y = Math.PI * 0.5;
        hookLink.position.set(0, spineBaseY + hS * 0.18, -reach * 0.22);
        animGroup.add(hookLink);
        linkGeo.dispose();
    }

    rivetGeo.dispose();

    const pommelRingGeo = new THREE.TorusGeometry(L.rRing, 0.0065 * S, 6, 12);
    const pommelRing = makeMesh('heresy_pommel_ring', pommelRingGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('heresy_ritual_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.014 * S, -0.140 * S, -0.018 * S]
    ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, hookTopY, reach * 0.46], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_heresy_hooks_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}