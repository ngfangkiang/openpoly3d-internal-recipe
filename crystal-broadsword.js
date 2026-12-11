// Asset: crystal_broadsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi faceted crystal broadsword with arcane core_pivot, sculpted crystal-cradle crossguard, and skinned pommel tassel.

export const meta = {
    id: 'crystal_broadsword',
    name: 'Crystal Broadsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'crystalline_blade'],
    sceneTags: ['weapon', 'sword', 'broadsword', 'crystal', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.82, min: 0.66, max: 1.02, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.42, step: 0.03 },
        hasCrystalSpurs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Prism Broadsword', values: { rarity: 'epic', accentColor: '', bladeLength: 0.82, guardWidth: 0.32, hasCrystalSpurs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quartz Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, guardWidth: 0.24, hasCrystalSpurs: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Crystalblade', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.02, guardWidth: 0.42, hasCrystalSpurs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Nightblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.88, guardWidth: 0.35, hasCrystalSpurs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Runeblade', values: { rarity: 'legendary', accentColor: '#FF3B6B', bladeLength: 0.76, guardWidth: 0.38, hasCrystalSpurs: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crystal_aegis_shield', 'arcane_crystal_staff', 'crystal_twin_daggers', 'enchanted_loot_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.02, 0.82);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.42, 0.32);
    const hasCrystalSpurs = options.hasCrystalSpurs !== undefined ? Boolean(options.hasCrystalSpurs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasCrystalSpurs, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#7AD7F0', edge: '#C4D6E4', guard: '#9AA8B8', frame: '#2E3644', grip: '#4A3426', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { crystal: '#B988F5', edge: '#D4CCF0', guard: '#B8B0CC', frame: '#292438', grip: '#3E2B3E', tassel: '#7C4DFF', glow: '#D580FF' },
        legendary: { crystal: '#7EE8FA', edge: '#E6EEF5', guard: '#D4A24C', frame: '#2B303A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.098 * S,
        guardThickX: 0.072 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.156 * S,
        bladeWShoulder: 0.184 * S,
        bladeThickX: 0.056 * S,
        tasselLen: Math.min(0.145 * S, 0.155)
    });

    const matCrystal = makeMat('mat_cb_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        clearcoat: 0.65, clearcoatRoughness: 0.10, aoMode: 'cool'
    });
    const matEdge = makeMat('mat_cb_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGuard = makeMat('mat_cb_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matFrame = makeMat('mat_cb_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_cb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_cb_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_cb_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cb_crystal) matByName.mat_cb_crystal.color.set(p.crystal);
        if (matByName.mat_cb_edge) matByName.mat_cb_edge.color.set(p.edge);
        if (matByName.mat_cb_guard) matByName.mat_cb_guard.color.set(p.guard);
        if (matByName.mat_cb_frame) matByName.mat_cb_frame.color.set(p.frame);
        if (matByName.mat_cb_grip) matByName.mat_cb_grip.color.set(p.grip);
        if (matByName.mat_cb_tassel) matByName.mat_cb_tassel.color.set(p.tassel);
        if (matByName.mat_cb_gem) {
            matByName.mat_cb_gem.color.set(g);
            setDayEmissive(matByName.mat_cb_gem, g, 0.35);
            setNightEmissive(matByName.mat_cb_gem, g, 1.45);
        }
    });

    // Layer 4: Wrapped ergonomic grip & faceted pommel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'weapon_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.022 * S, -0.012 * S], [0.026 * S, -0.028 * S], [0.012 * S, -0.048 * S], [0, -0.056 * S]
    ], 6)), 0.14);
    const pommelCrystal = markNamedPart(makeMesh('pommel_crystal_finial', pommelCrystalGeo, matCrystal));
    pommelCrystal.position.set(0, gripRes.pommelBottomY + 0.012 * S, 0);
    animGroup.add(pommelCrystal);
    pommelCrystalGeo.dispose();

    // Skinned pommel tassel
    if (roleProfile.enableTasselOrPlume !== false) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.040 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.048 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.008 * S, -L.tasselLen * 0.48, -0.010 * S],
            [0.014 * S, -L.tasselLen, -0.016 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Layer 3: Sculpted crystal-cradle crossguard & collars
    const guardY = gripRes.topY + 0.026 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.034 * S], [-hw * 0.72, -0.024 * S], [-hw * 0.28, -0.036 * S], [0, -0.048 * S],
        [hw * 0.28, -0.036 * S], [hw * 0.72, -0.024 * S], [hw, 0.034 * S],
        [hw * 0.84, 0.064 * S], [hw * 0.36, 0.042 * S], [0, 0.062 * S],
        [-hw * 0.36, 0.042 * S], [-hw * 0.84, 0.064 * S]
    ], L.guardThickX, 0.013 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.034 * S, 0.095 * S, 0.009 * S, 2, 2.45));
    const lowerCollar = makeMesh('guard_collar_bot', lowerCollarGeo, matFrame);
    lowerCollar.position.set(0, guardY - 0.046 * S, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    // Guard tip caps & chunky domed rivets
    const rivetGeo = new THREE.SphereGeometry(0.0115 * S, 8, 6);
    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.052 * S, 0.048 * S, 0.012 * S, 2, 2.45));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matFrame);
        cap.position.set(0, guardY + 0.038 * S, sz * (hw - 0.014 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matEdge);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    tipCapGeo.dispose();
    rivetGeo.dispose();

    // Layer 1: Dark metallic ricasso housing & prongs
    const ricassoY = guardY + 0.072 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.118 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matFrame));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.94, 0.036 * S, L.bladeWBase * 1.24, 0.010 * S, 2, 2.45));
    const collarTop = makeMesh('ricasso_upper_collar', collarTopGeo, matGuard);
    collarTop.position.set(0, ricassoY + 0.052 * S, 0);
    animGroup.add(collarTop);
    collarTopGeo.dispose();

    // Twin 256px arcane crystal sigil decals on unobstructed +X and -X ricasso faces
    const crestMat = makeCanvasDecal('mat_cb_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.crystal;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.65, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.lineTo(w * 0.35, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.28 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.078 * S, 0.078 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.078 * S, 0.078 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Layer 5: Floating arcane energy core & cradling bezel prongs
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), 0.14);
    const coreGem = makeMesh('weapon_core_gem', gemGeo, matGem, false);
    coreGem.scale.set(0.85, 1.18, 0.85);
    corePivot.add(coreGem);
    gemGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.046 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const prong = makeMesh(`core_prong_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, prongGeo, matEdge);
            prong.position.set(sx * 0.036 * S, guardY + 0.010 * S, sz * 0.036 * S);
            prong.rotation.z = -sx * 0.22;
            prong.rotation.x = sz * 0.22;
            animGroup.add(prong);
        }
    }
    prongGeo.dispose();

    // Layer 2: Faceted crystalline broadsword blade + inner tang spine + inlaid arcane rune core
    const bladeBaseY = ricassoY + 0.032 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(
        L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.24
    )), 0.16);
    const bladeMesh = markNamedPart(makeMesh('weapon_crystal_blade', bladeGeo, matCrystal));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Dark inner metallic spine tang cradling the lower crystal blade
    const tangLen = L.bladeLen * 0.56;
    const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0], [0.032 * S, 0], [0.022 * S, tangLen * 0.82], [0, tangLen], [-0.022 * S, tangLen * 0.82]
    ], L.bladeThickX * 1.10, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const tangMesh = markNamedPart(makeMesh('weapon_blade_tang_spine', tangGeo, matFrame));
    tangMesh.position.set(0, bladeBaseY + 0.005 * S, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    // Raised honed metallic fuller borders along +X and -X
    const fullerStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, tangLen * 0.78, 0.024 * S, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const strip = makeMesh(`blade_fuller_trim_${sx > 0 ? 'l' : 'r'}`, fullerStripGeo, matEdge);
        strip.position.set(sx * (L.bladeThickX * 0.56), bladeBaseY + tangLen * 0.44, 0);
        animGroup.add(strip);
    }
    fullerStripGeo.dispose();

    // Localized glowing arcane rune pips embedded along the central fuller (<= 10% emissive accent)
    const runePipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.10);
    for (let i = 0; i < 3; i++) {
        const py = bladeBaseY + (0.14 + i * 0.16) * L.bladeLen;
        for (const sx of [-1, 1]) {
            const pip = makeMesh(`blade_rune_pip_${i + 1}_${sx > 0 ? 'l' : 'r'}`, runePipGeo, matGem, false);
            pip.position.set(sx * (L.bladeThickX * 0.62), py, 0);
            pip.scale.set(0.55, 1.45, 0.95);
            animGroup.add(pip);
        }
    }
    runePipGeo.dispose();

    // Structure knob: Asymmetric faceted crystal spurs & guard crystal clusters
    if (hasCrystalSpurs) {
        const spurLargeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.028 * S, 0.018 * S], [0.032 * S, 0.058 * S], [0.018 * S, 0.125 * S], [0, 0.165 * S]
        ], 5)), 0.16);
        const spurSmallGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.020 * S, 0.014 * S], [0.024 * S, 0.044 * S], [0.012 * S, 0.092 * S], [0, 0.118 * S]
        ], 5)), 0.16);

        const spurConfigs = [
            { name: 'crystal_spur_upper_f', geo: spurLargeGeo, pos: [0, bladeBaseY + 0.055 * S, L.bladeWBase * 0.46], rot: [0.46, 0, 0] },
            { name: 'crystal_spur_upper_b', geo: spurSmallGeo, pos: [0, bladeBaseY + 0.042 * S, -L.bladeWBase * 0.46], rot: [-0.52, 0, 0] },
            { name: 'crystal_guard_shard_f', geo: spurSmallGeo, pos: [0, guardY + 0.038 * S, hw * 0.86], rot: [0.88, 0, 0] },
            { name: 'crystal_guard_shard_b', geo: spurSmallGeo, pos: [0, guardY + 0.038 * S, -hw * 0.86], rot: [-0.88, 0, 0] }
        ];
        for (const cfg of spurConfigs) {
            const spur = markNamedPart(makeMesh(cfg.name, cfg.geo, matCrystal));
            spur.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
            spur.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
            animGroup.add(spur);
        }
        spurLargeGeo.dispose();
        spurSmallGeo.dispose();

        // Asymmetric glowing shard accent on front ricasso shoulder
        const accentShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.14);
        const accentShard = makeMesh('crystal_shoulder_gem_f', accentShardGeo, matGem, false);
        accentShard.position.set(0, bladeBaseY + 0.030 * S, L.bladeWBase * 0.56);
        accentShard.rotation.set(0.32, 0, 0);
        accentShard.scale.set(0.75, 1.55, 0.75);
        animGroup.add(accentShard);
        accentShardGeo.dispose();
    }

    // Standard handheld_weapon sockets & analytical colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(guardMesh, { name: 'col_weapon_guard', type: 'box', parentNode: animGroup, layer: 'equipment' });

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