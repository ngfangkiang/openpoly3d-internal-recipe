// Asset: blink_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi Arcane Blink Dagger with swept winged crossguard, faceted crystal core, orbiting rune ring, and skinned pommel tassel.

export const meta = {
    id: 'blink_dagger',
    name: 'Arcane Blink Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'arcane_blink'],
    sceneTags: ['weapon', 'dagger', 'blink', 'assassin', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        ornamentStyle: { type: 'select', group: 'structure', default: 'ring_and_tassel', options: ['stealth', 'tassel_only', 'ring_and_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Blink Dagger', values: { rarity: 'epic', accentColor: '', bladeLength: 0.34, guardWidth: 0.18, ornamentStyle: 'ring_and_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Stiletto', values: { rarity: 'rare', accentColor: '', bladeLength: 0.26, guardWidth: 0.14, ornamentStyle: 'stealth', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Astral War Dirk', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.42, guardWidth: 0.24, ornamentStyle: 'ring_and_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Phase Shift Nightblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.36, guardWidth: 0.18, ornamentStyle: 'ring_and_tassel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Rift Kukri', values: { rarity: 'legendary', accentColor: '#FF3B6B', bladeLength: 0.30, guardWidth: 0.22, ornamentStyle: 'tassel_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['shadow_assassin_hood', 'arcane_mana_potion', 'void_throwing_kunai', 'blink_portal_sigil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        makeVolumetricShellPair, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.26, 0.42, 0.34);
    const guardWidth = clamp(options.guardWidth, 0.14, 0.24, 0.18);
    const ornamentStyle = pick(options.ornamentStyle, ['stealth', 'tassel_only', 'ring_and_tassel'], 'ring_and_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, ornamentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#BCC9D8', guard: '#738296', core: '#262D38', grip: '#3B2F2B', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#C6D4E6', guard: '#4F5B8C', core: '#202534', grip: '#2D2438', tassel: '#3B6FD6', glow: '#00E5FF' },
        legendary: { blade: '#DCE6F0', guard: '#D4A24C', core: '#252B36', grip: '#4A3122', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTassel = ornamentStyle === 'tassel_only' || ornamentStyle === 'ring_and_tassel';
    const hasRing = ornamentStyle === 'ring_and_tassel';

    const L = strictLayout({
        S,
        gripLen: 0.145 * S,
        rGrip: 0.021 * S,
        guardW: guardWidth * S,
        guardH: 0.058 * S,
        guardThickX: 0.048 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.092 * S,
        bladeWShoulder: 0.112 * S,
        bladeThickX: 0.036 * S,
        rGem: 0.027 * S,
        rRing: 0.066 * S,
        rRivet: 0.0085 * S,
        rPommelRing: 0.018 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matHalo = makeMat('mat_wpn_halo', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.34 : 0.22, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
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
        if (matByName.mat_wpn_halo) {
            matByName.mat_wpn_halo.color.set(g);
            matByName.mat_wpn_halo.opacity = applied.nightMode ? 0.34 : 0.22;
            setDayEmissive(matByName.mat_wpn_halo, g, 0.30);
            setNightEmissive(matByName.mat_wpn_halo, g, 1.15);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.016 * S], [0.032 * S, -0.008 * S], [0.024 * S, 0.014 * S], [0, 0.016 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const fin = makeMesh(`weapon_pommel_fin_${sz > 0 ? 'f' : 'b'}`, pommelFinGeo, matCore);
        fin.position.set(0, gripRes.pommelBottomY + 0.018 * S, sz * 0.014 * S);
        if (sz < 0) fin.rotation.y = Math.PI;
        animGroup.add(fin);
    }
    pommelFinGeo.dispose();

    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.028 * S, L.bladeWBase * 0.88, 0.008 * S, 2, 2.45));
    const guardCollar = markNamedPart(makeMesh('weapon_guard_collar', collarGeo, matCore));
    guardCollar.position.set(0, gripRes.topY + 0.004 * S, 0);
    animGroup.add(guardCollar);
    collarGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.032 * S], [-hw * 0.76, -0.016 * S], [-hw * 0.28, -0.026 * S],
        [0, -0.032 * S], [hw * 0.28, -0.026 * S], [hw * 0.76, -0.016 * S],
        [hw, 0.032 * S], [hw * 0.82, 0.048 * S], [hw * 0.36, 0.022 * S],
        [0, 0.034 * S], [-hw * 0.36, 0.022 * S], [-hw * 0.82, 0.048 * S]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.056 * S, 0.062 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`weapon_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.44), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.82, 0.072 * S, L.bladeWBase * 1.06, 0.010 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.046 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.68, 0.032 * S, 0.032 * S, 0.008 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matCore);
        cap.position.set(0, guardY + 0.030 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.49), guardY + 0.006 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    tipCapGeo.dispose();
    rivetGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.026 * S, 0.012 * S], [0.018 * S, 0.068 * S], [-0.006 * S, 0.044 * S]
    ], L.bladeThickX * 0.92, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const claw = makeMesh(`blade_claw_${sz > 0 ? 'f' : 'b'}`, clawGeo, matGuard);
        claw.position.set(0, guardY + 0.042 * S, sz * (L.bladeWBase * 0.46));
        if (sz < 0) claw.rotation.y = Math.PI;
        animGroup.add(claw);
    }
    clawGeo.dispose();

    const charmClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.4));
    const charmClasp = makeMesh('guard_charm_clasp', charmClaspGeo, matGuard);
    charmClasp.position.set(0, guardY - 0.018 * S, hw * 0.58);
    animGroup.add(charmClasp);
    charmClaspGeo.dispose();

    const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const charmGem = makeMesh('guard_charm_gem', charmGemGeo, matGem, false);
    charmGem.position.set(0, guardY - 0.032 * S, hw * 0.58);
    animGroup.add(charmGem);
    charmGemGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.66, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.70);
        ctx2d.lineTo(w * 0.34, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.048 * S, 0.048 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.048 * S, 0.048 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const corePair = makeVolumetricShellPair('weapon_core_gem', gemGeo, matGem, matHalo, { coreScale: 0.76, gltfSafeOpaqueCore: true });
    corePivot.add(corePair.group);
    gemGeo.dispose();

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || true
    });
    bladeRes.group.position.set(0, guardY + 0.056 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (hasRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, guardY + 0.092 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, 'arcane_ring_offset', { rot: [Math.PI * 0.5, 0, 0] });
        const torusGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 8, 24);
        const ringMesh = makeMesh('weapon_arcane_ring', torusGeo, matGuard, false);
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        torusGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const pip = makeMesh(`arcane_ring_pip_${i}`, pipGeo, matGem, false);
            pip.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        pipGeo.dispose();
    }

    if (hasTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.015 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -0.055 * S, -0.008 * S], [0.011 * S, -0.115 * S, -0.014 * S]
        ], [0.013 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.056 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}