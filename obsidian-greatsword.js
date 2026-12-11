// Asset: obsidian_greatsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Volcanic obsidian greatsword with swept horned crossguard, molten core_pivot, and skinned pommel tassel.

export const meta = {
    id: 'obsidian_greatsword',
    name: 'Obsidian Greatsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'obsidian', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.16, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Obsidian Claymore', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.96, guardWidth: 0.36, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Basalt Bastard Sword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.76, guardWidth: 0.28, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Caldera Titanblade', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.16, guardWidth: 0.46, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void-Fire Nightblade', values: { rarity: 'epic', accentColor: '#C44DFF', bladeLength: 1.0, guardWidth: 0.36, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Executioner', values: { rarity: 'epic', accentColor: '#FF6B1A', bladeLength: 0.84, guardWidth: 0.44, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_obsidian_shield', 'magma_forge_anvil', 'ember_knight_helm', 'obsidian_war_axe'],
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
    const bladeLength = clamp(options.bladeLength, 0.76, 1.16, 0.96);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.46, 0.36);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#1C222D', guard: '#7A8594', core: '#2A2F3A', grip: '#3B2B22', tassel: '#2C5E9E', glow: '#00D4FF' },
        epic: { blade: '#221A2E', guard: '#7E5E9B', core: '#272233', grip: '#3A2636', tassel: '#7C3AED', glow: '#C44DFF' },
        legendary: { blade: '#1E1A24', guard: '#C48A3A', core: '#2C2830', grip: '#4A2E20', tassel: '#B82D32', glow: '#FF6B1A' }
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
        ricassoH: 0.12 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.156 * S,
        bladeWShoulder: 0.188 * S,
        bladeThickX: 0.056 * S
    });

    const matBlade = makeMat('mat_obs_blade', 'stone_mineral', {
        color: pal.blade, roughness: 0.14, metalness: 0.28, hdrMetalness: 0.44,
        clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matGuard = makeMat('mat_obs_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_obs_core', 'metal_hardware', {
        color: pal.core, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_obs_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_obs_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMagma = makeMat('mat_obs_magma', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obs_blade) matByName.mat_obs_blade.color.set(p.blade);
        if (matByName.mat_obs_guard) matByName.mat_obs_guard.color.set(p.guard);
        if (matByName.mat_obs_tassel) matByName.mat_obs_tassel.color.set(p.tassel);
        if (matByName.mat_obs_magma) {
            matByName.mat_obs_magma.color.set(g);
            setDayEmissive(matByName.mat_obs_magma, g, 0.42);
            setNightEmissive(matByName.mat_obs_magma, g, 1.65);
        }
    });

    // Layer 4: Wrapped ergonomic two-handed grip & sculpted pommel (locked around grip-center [0,0,0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matMagma }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Layer 3: Swept volcanic horned crossguard + obsidian tip spurs + stepped rivets
    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.046 * S], [-hw * 0.72, -0.022 * S], [-hw * 0.28, -0.042 * S], [0, -0.052 * S],
        [hw * 0.28, -0.042 * S], [hw * 0.72, -0.022 * S], [hw, 0.046 * S],
        [hw * 0.82, 0.072 * S], [hw * 0.34, 0.036 * S], [0, 0.064 * S],
        [-hw * 0.34, 0.036 * S], [-hw * 0.82, 0.072 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.018 * S], [0.024 * S, -0.014 * S], [0.040 * S, 0.064 * S],
        [0.012 * S, 0.072 * S], [-0.018 * S, 0.030 * S]
    ], L.guardThickX * 0.70, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const horn = makeMesh(`weapon_guard_horn_${sz > 0 ? 'f' : 'b'}`, hornGeo, matBlade);
        horn.position.set(0, guardY + 0.046 * S, sz * (hw - 0.016 * S));
        if (sz < 0) horn.rotation.y = Math.PI;
        animGroup.add(horn);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCore);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    hornGeo.dispose();
    rivetGeo.dispose();

    // Layer 1: Dark basalt-iron ricasso housing + bronze edge clamps + dual-side volcanic crest decals
    const ricassoY = guardY + 0.074 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, L.ricassoH, L.bladeWBase * 1.14, 0.014 * S, 2, 2.45));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, L.ricassoH * 0.62, 0.028 * S, 0.008 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const clampMesh = makeMesh(`weapon_ricasso_clamp_${sz > 0 ? 'f' : 'b'}`, clampGeo, matGuard);
        clampMesh.position.set(0, ricassoY + 0.004 * S, sz * (L.bladeWBase * 0.56));
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const crestMat = makeCanvasDecal('mat_obs_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.48);
        ctx2d.lineTo(w * 0.62, h * 0.86);
        ctx2d.lineTo(w * 0.5, h * 0.68);
        ctx2d.lineTo(w * 0.38, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.5, h * 0.62);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.076 * S, 0.076 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.076 * S, 0.076 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Layer 5A: Molten energy core under mandatory core_pivot + bronze claw cradles
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matMagma, false));
    gemGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.12, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const claw = makeMesh(`weapon_core_claw_${sz > 0 ? 'f' : 'b'}`, clawGeo, matCore);
        claw.position.set(0, guardY + 0.006 * S, sz * 0.048 * S);
        animGroup.add(claw);
    }
    clawGeo.dispose();

    // Layer 2: Faceted obsidian hero blade + serrated volcanic shard shoulders + spine chevron ribs
    const bladeStartY = guardY + 0.088 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matMagma }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeStartY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const shardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, 0], [0.026 * S, 0.024 * S], [0.056 * S, 0.145 * S],
        [0.018 * S, 0.185 * S], [-0.024 * S, 0.155 * S]
    ], L.bladeThickX * 0.72, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.18);
    for (const sz of [-1, 1]) {
        const shard = makeMesh(`weapon_obsidian_shard_${sz > 0 ? 'f' : 'b'}`, shardGeo, matBlade);
        shard.position.set(0, bladeStartY + 0.11 * S, sz * (L.bladeWBase * 0.46));
        if (sz < 0) shard.rotation.y = Math.PI;
        animGroup.add(shard);
    }
    shardGeo.dispose();

    const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.012 * S], [0, 0.026 * S], [0.044 * S, -0.012 * S],
        [0.036 * S, -0.032 * S], [0, 0.004 * S], [-0.036 * S, -0.032 * S]
    ], L.bladeThickX + 0.014 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const [idx, frac] of [0.28, 0.52].entries()) {
        const chev = makeMesh(`weapon_spine_chevron_${idx + 1}`, chevronGeo, matGuard);
        chev.position.set(0, bladeStartY + L.bladeLen * frac, 0);
        animGroup.add(chev);
    }
    chevronGeo.dispose();

    // Layer 5B: Optional skinned ember-cloth pommel tassel
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.009 * S, -0.072 * S, -0.010 * S], [0.015 * S, -0.148 * S, -0.016 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Strongly-bound weapon sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}