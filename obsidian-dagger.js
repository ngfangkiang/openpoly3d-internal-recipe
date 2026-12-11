// Asset: obsidian_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// Chunky vinyl_chibi volcanic obsidian dagger with faceted blade, magma core_pivot, serrations & stealth tassel.

export const meta = {
    id: 'obsidian_dagger',
    name: 'Obsidian Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'stealth_blade', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'obsidian', 'volcanic', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.19, min: 0.14, max: 0.24, step: 0.02 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_ritual', options: ['minimal', 'serrated', 'full_ritual'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Fang Dagger', values: { rarity: 'epic', accentColor: '', bladeLength: 0.32, guardWidth: 0.19, attachmentStyle: 'full_ritual', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shadow Stiletto', values: { rarity: 'rare', accentColor: '', bladeLength: 0.24, guardWidth: 0.14, attachmentStyle: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Obsidian Ritual Kris', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.40, guardWidth: 0.24, attachmentStyle: 'full_ritual', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Magma Ember Blade', values: { rarity: 'epic', accentColor: '#FF6B1A', bladeLength: 0.34, guardWidth: 0.19, attachmentStyle: 'serrated', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Widow Fang Dirk', values: { rarity: 'legendary', accentColor: '#C84BFF', bladeLength: 0.28, guardWidth: 0.22, attachmentStyle: 'serrated', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['shadow_assassin_hood', 'volcanic_mana_potion', 'obsidian_buckler', 'runic_throwing_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.24, 0.40, 0.32);
    const guardWidth = clamp(options.guardWidth, 0.14, 0.24, 0.19);
    const attachmentStyle = pick(options.attachmentStyle, ['minimal', 'serrated', 'full_ritual'], 'full_ritual');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#232836', guard: '#5D6675', core: '#2E323C', grip: '#433128', tassel: '#334C6B', glow: '#38B6FF' },
        epic: { blade: '#1E1A2B', guard: '#4E4366', core: '#272330', grip: '#3A282E', tassel: '#6E2B5C', glow: '#B84DFF' },
        legendary: { blade: '#1A171E', guard: '#B8873D', core: '#2C262B', grip: '#4D2F20', tassel: '#A62C3B', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSerrations = attachmentStyle === 'serrated' || attachmentStyle === 'full_ritual';
    const hasTassel = attachmentStyle === 'full_ritual';

    const L = strictLayout({
        S,
        gripLen: 0.145 * S,
        rGrip: 0.019 * S,
        guardW: guardWidth * S,
        guardH: 0.056 * S,
        guardThickX: 0.044 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.082 * S,
        bladeWShoulder: 0.098 * S,
        bladeThickX: 0.032 * S,
        rCoreGem: 0.025 * S
    });

    const matObsidian = makeMat('mat_wpn_obsidian', 'primary_surface', {
        color: pal.blade, roughness: 0.16, metalness: 0.28, hdrMetalness: 0.54,
        clearcoat: 0.45, clearcoatRoughness: 0.14, weathering: 'subtle'
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wpn_core', 'stone_mineral', {
        color: pal.core, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.76
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_obsidian) matByName.mat_wpn_obsidian.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.32);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'dagger_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.012 * S], [0.024 * S, 0.010 * S], [0.028 * S, 0], [0.018 * S, -0.018 * S], [0, -0.026 * S]
    ], 10), 0.14);
    const pommelCap = markNamedPart(makeMesh('dagger_pommel_cap', pommelCapGeo, matObsidian));
    pommelCap.position.set(0, gripRes.pommelBottomY - 0.004 * S, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.028 * S, 0.010 * S, 0.003 * S, 2, 2.4, 0.72), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const prong = makeMesh(`dagger_pommel_prong_${i}`, prongGeo, matGuard);
        prong.position.set(Math.cos(ang) * 0.020 * S, gripRes.pommelBottomY - 0.002 * S, Math.sin(ang) * 0.020 * S);
        prong.rotation.set(Math.sin(ang) * 0.24, 0, -Math.cos(ang) * 0.24);
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const guardY = gripRes.topY + 0.016 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.024 * S], [-hw * 0.64, -0.020 * S], [0, -0.028 * S],
        [hw * 0.64, -0.020 * S], [hw, 0.024 * S], [hw * 0.84, 0.042 * S],
        [hw * 0.34, 0.022 * S], [0, 0.036 * S], [-hw * 0.34, 0.022 * S], [-hw * 0.84, 0.042 * S]
    ], L.guardThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('dagger_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.036 * S, hw * 1.05, 0.004 * S, 2, 2.5), 0.14);
    for (const sx of [-1, 1]) {
        const plate = makeMesh(`dagger_guard_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matCore);
        plate.position.set(sx * (L.guardThickX * 0.46), guardY + 0.004 * S, 0);
        animGroup.add(plate);
    }
    plateGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.030 * S, 0.030 * S, 0.007 * S, 2, 2.5), 0.14);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`dagger_guard_tip_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matObsidian);
        cap.position.set(0, guardY + 0.024 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`dagger_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.004 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    tipCapGeo.dispose();
    rivetGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.80, 0.068 * S, L.bladeWBase * 1.14, 0.009 * S, 2, 2.5), 0.14);
    const ricasso = markNamedPart(makeMesh('dagger_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.044 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.016 * S], [0.024 * S, -0.008 * S], [0.032 * S, 0.024 * S], [0.010 * S, 0.014 * S]
    ], L.guardThickX * 0.62, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);
    for (const sz of [-1, 1]) {
        const fang = makeMesh(`dagger_ricasso_fang_${sz > 0 ? 'f' : 'b'}`, fangGeo, matGuard);
        fang.position.set(0, guardY + 0.048 * S, sz * (L.bladeWBase * 0.52));
        if (sz < 0) fang.rotation.y = Math.PI;
        animGroup.add(fang);
    }
    fangGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.76, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.24, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.26);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.28 });
    mountSurfaceDecal('dagger_ricasso_crest_l', ricasso, crestMat, [0.046 * S, 0.046 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('dagger_ricasso_crest_r', ricasso, crestMat, [0.046 * S, 0.046 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.028 * S], [0.022 * S, 0], [0, -0.028 * S], [-0.022 * S, 0]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`dagger_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bezel.position.set(sx * (L.guardThickX * 0.54), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)), 0.16);
    corePivot.add(makeMesh('dagger_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = guardY + 0.056 * S;
    const bladeRes = buildHeroBlade({ blade: matObsidian, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode, name: 'dagger_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (hasSerrations) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.92, L.bladeLen * 0.36, 0.022 * S, 0.005 * S, 2, 2.4), 0.14);
        const spineClamp = markNamedPart(makeMesh('dagger_spine_clamp', clampGeo, matGuard));
        spineClamp.position.set(0, bladeBaseY + L.bladeLen * 0.24, -L.bladeWBase * 0.42);
        animGroup.add(spineClamp);
        clampGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.012 * S], [0.024 * S, 0.004 * S], [0.006 * S, 0.022 * S], [-0.006 * S, 0.012 * S]
        ], L.bladeThickX * 0.56, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.16);
        for (let i = 0; i < 3; i++) {
            const frac = 0.20 + i * 0.16;
            const tooth = makeMesh(`dagger_serration_${i}`, toothGeo, matObsidian);
            tooth.position.set(0, bladeBaseY + L.bladeLen * frac, -L.bladeWBase * (0.48 - i * 0.02));
            tooth.rotation.y = Math.PI;
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }

    if (hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const pommelRing = makeMesh('dagger_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.028 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.032 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('dagger_tassel', [
            [0, 0, 0], [0.006 * S, -0.052 * S, -0.008 * S], [0.011 * S, -0.110 * S, -0.014 * S]
        ], [0.012 * S, 0.018 * S, 0.006 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}