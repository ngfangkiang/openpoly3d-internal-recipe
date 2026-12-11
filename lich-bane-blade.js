// Asset: lich_bane_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)

export const meta = {
    id: 'lich_bane_blade',
    name: 'Lich Bane Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'spellblade', 'arcane', 'lich', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.66, max: 1.06, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.46, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'halo_and_tassel', options: ['halo_and_tassel', 'halo_only', 'tassel_only', 'clean_blade'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lich Bane Spellblade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.36, attachmentStyle: 'halo_and_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acolyte Dirksword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, guardWidth: 0.26, attachmentStyle: 'clean_blade', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archlich Greatsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.06, guardWidth: 0.46, attachmentStyle: 'halo_and_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Soulfire Awakened', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.90, guardWidth: 0.38, attachmentStyle: 'halo_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wraith Fang Saber', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.78, guardWidth: 0.42, attachmentStyle: 'tassel_only', nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['lich_lord_staff', 'arcane_spellbook_tome', 'wraith_knight_armor', 'cursed_phylactery_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.06, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.46, 0.36);
    const attachmentStyle = pick(options.attachmentStyle, ['halo_and_tassel', 'halo_only', 'tassel_only', 'clean_blade'], 'halo_and_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDC', guard: '#8A96A8', core: '#2A3040', grip: '#453028', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#BCC6DC', guard: '#6A548E', core: '#221E30', grip: '#35243D', tassel: '#8B5CF6', glow: '#B86BFF' },
        legendary: { blade: '#D4DCE8', guard: '#D4A24C', core: '#272136', grip: '#46294C', tassel: '#7C3AED', glow: '#A855F7' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHalo = attachmentStyle === 'halo_and_tassel' || attachmentStyle === 'halo_only';
    const hasTassel = attachmentStyle === 'halo_and_tassel' || attachmentStyle === 'tassel_only';

    const L = strictLayout({
        S,
        gripLen: 0.255 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.066 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.178 * S,
        bladeThickX: 0.052 * S,
        rGem: 0.042 * S,
        rHalo: 0.068 * S,
        rRivet: 0.011 * S,
        hasHalo,
        hasTassel
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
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
            setDayEmissive(matByName.mat_wpn_gem, g, 0.40);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.044 * S], [-hw * 0.72, -0.020 * S], [-hw * 0.28, -0.042 * S], [0, -0.052 * S],
        [hw * 0.28, -0.042 * S], [hw * 0.72, -0.020 * S], [hw, 0.044 * S],
        [hw * 0.82, 0.072 * S], [hw * 0.40, 0.036 * S], [0, 0.064 * S],
        [-hw * 0.40, 0.036 * S], [-hw * 0.82, 0.072 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const inlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.64, 0.022 * S], [-hw * 0.30, -0.022 * S], [0, -0.030 * S],
        [hw * 0.30, -0.022 * S], [hw * 0.64, 0.022 * S], [hw * 0.34, 0.024 * S],
        [0, 0.042 * S], [-hw * 0.34, 0.024 * S]
    ], L.guardThickX + 0.012 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const inlayMesh = makeMesh('weapon_crossguard_inlay', inlayGeo, matCore);
    inlayMesh.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(inlayMesh);
    inlayGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX + 0.022 * S, 0.074 * S, 0.074 * S, 0.016 * S, 2, 2.4));
    const bezelMesh = makeMesh('guard_core_bezel', bezelGeo, matGuard);
    bezelMesh.position.set(0, guardY + 0.006 * S, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.125 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.074 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, -0.010 * S], [0.034 * S, 0.016 * S], [0.048 * S, 0.098 * S],
        [0.014 * S, 0.072 * S], [-0.014 * S, 0.030 * S]
    ], L.guardThickX * 0.56, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.94, 0.036 * S, 0.044 * S, 0.009 * S, 2, 2.4));
    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.052 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'f' : 'b';
        const cap = makeMesh(`guard_tip_cap_${tagZ}`, tipCapGeo, matCore);
        cap.position.set(0, guardY + 0.046 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);

        const fang = makeMesh(`weapon_ricasso_fang_${tagZ}`, fangGeo, matGuard);
        fang.position.set(0, guardY + 0.042 * S, sz * (L.bladeWBase * 0.48));
        if (sz < 0) fang.rotation.y = Math.PI;
        animGroup.add(fang);

        const collar = makeMesh(`weapon_ricasso_collar_${tagZ}`, collarGeo, matGuard);
        collar.position.set(0, guardY + 0.122 * S, sz * (L.bladeWBase * 0.44));
        animGroup.add(collar);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${tagZ}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.52), guardY + 0.012 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    fangGeo.dispose();
    collarGeo.dispose();
    tipCapGeo.dispose();
    rivetGeo.dispose();

    const wardSpurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, 0], [0.036 * S, 0.022 * S], [0.022 * S, 0.088 * S], [-0.014 * S, 0.058 * S]
    ], L.bladeThickX * 0.74, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
    const wardSpur = makeMesh('weapon_blade_ward_spur', wardSpurGeo, matGuard);
    wardSpur.position.set(0, guardY + 0.195 * S, L.bladeWShoulder * 0.44);
    animGroup.add(wardSpur);
    wardSpurGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.078 * S, 0.078 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.078 * S, 0.078 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (L.hasHalo) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: -16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.0065 * S, 6, 18);
        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        const haloOffsetX = L.guardThickX * 0.5 + 0.016 * S;
        for (const sx of [-1, 1]) {
            const tagX = sx > 0 ? 'l' : 'r';
            const haloMesh = makeMesh(`arcane_halo_ring_${tagX}`, haloGeo, matGuard);
            haloMesh.position.set(sx * haloOffsetX, 0, 0);
            haloMesh.rotation.y = Math.PI * 0.5;
            haloMesh.userData.allowFloat = true;
            ringPivot.add(haloMesh);
            for (let i = 0; i < 4; i++) {
                const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
                const stud = makeMesh(`arcane_halo_stud_${tagX}_${i}`, studGeo, matGem, false);
                stud.position.set(sx * haloOffsetX, Math.sin(ang) * L.rHalo, Math.cos(ang) * L.rHalo);
                stud.userData.allowFloat = true;
                ringPivot.add(stud);
            }
        }
        haloGeo.dispose();
        studGeo.dispose();
    }

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, guardY + 0.082 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const spineCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.92, 0.056 * S, 0.036 * S, 0.008 * S, 2, 2.4));
    const spineCap = makeMesh('weapon_fuller_crown', spineCapGeo, matGuard);
    spineCap.position.set(0, guardY + 0.082 * S + L.bladeLen * 0.52, 0);
    animGroup.add(spineCap);
    spineCapGeo.dispose();

    if (L.hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4));
        const clasp = makeMesh('weapon_tassel_clasp', claspGeo, matCore);
        clasp.position.set(0, gripRes.pommelBottomY - 0.026 * S, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.026 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.082 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}