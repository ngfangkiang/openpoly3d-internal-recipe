// Asset: obsidian_broadsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Obsidian Broadsword: Basalt Tang Core -> Faceted Obsidian Blade -> Winged Guard -> Spiral Grip -> Magma Core & Tassel

export const meta = {
    id: 'obsidian_broadsword',
    name: 'Obsidian Broadsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'broadsword', 'obsidian', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.66, max: 1.04, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'spined_tassel', options: ['spined_tassel', 'spined_only', 'tassel_only', 'clean'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Obsidian Broadsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.84, guardWidth: 0.34, attachmentStyle: 'spined_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Volcanic Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, guardWidth: 0.26, attachmentStyle: 'clean', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Basalt Greatblade', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, guardWidth: 0.44, attachmentStyle: 'spined_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Molten Riftblade', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.90, guardWidth: 0.36, attachmentStyle: 'tassel_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jagged Fang Cleaver', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.78, guardWidth: 0.42, attachmentStyle: 'spined_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_tower_shield', 'volcanic_battleaxe', 'ember_knight_warrior', 'lava_forge_chest'],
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

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.04, 0.84);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.44, 0.34);
    const attachmentStyle = pick(options.attachmentStyle, ['spined_tassel', 'spined_only', 'tassel_only', 'clean'], 'spined_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#232734', guard: '#6A7280', core: '#1B1E26', grip: '#3E2D24', tassel: '#525964', glow: '#38BDF8' },
        epic: { blade: '#241F33', guard: '#6E5A88', core: '#191622', grip: '#362432', tassel: '#8B3A62', glow: '#D946EF' },
        legendary: { blade: '#1A1C24', guard: '#B8843B', core: '#262930', grip: '#4A2E1E', tassel: '#B83232', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSpines = attachmentStyle === 'spined_tassel' || attachmentStyle === 'spined_only';
    const hasTassel = attachmentStyle === 'spined_tassel' || attachmentStyle === 'tassel_only';

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.098 * S,
        guardThickX: 0.070 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.152 * S,
        bladeWShoulder: 0.184 * S,
        bladeThickX: 0.054 * S,
        rRivet: 0.012 * S,
        rCore: 0.038 * S,
        hasSpines,
        hasTassel
    });

    const matBlade = makeMat('mat_obs_blade', 'stone_mineral', {
        color: pal.blade, roughness: 0.16, metalness: 0.44, hdrMetalness: 0.72,
        clearcoat: 0.35, clearcoatRoughness: 0.14
    });
    const matGuard = makeMat('mat_obs_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_obs_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_obs_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_obs_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_obs_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obs_blade) matByName.mat_obs_blade.color.set(p.blade);
        if (matByName.mat_obs_guard) matByName.mat_obs_guard.color.set(p.guard);
        if (matByName.mat_obs_core) matByName.mat_obs_core.color.set(p.core);
        if (matByName.mat_obs_grip) matByName.mat_obs_grip.color.set(p.grip);
        if (matByName.mat_obs_tassel) matByName.mat_obs_tassel.color.set(p.tassel);
        if (matByName.mat_obs_gem) {
            matByName.mat_obs_gem.color.set(g);
            setDayEmissive(matByName.mat_obs_gem, g, 0.40);
            setNightEmissive(matByName.mat_obs_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bolsterGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.48, 0], [L.rGrip * 1.62, 0.010 * S],
        [L.rGrip * 1.50, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const bolsterTop = makeMesh('grip_bolster_top', bolsterGeo, matCore);
    bolsterTop.position.set(0, gripRes.topY - 0.014 * S, 0);
    animGroup.add(bolsterTop);
    const bolsterBot = makeMesh('grip_bolster_bot', bolsterGeo, matCore);
    bolsterBot.position.set(0, gripRes.pommelBottomY + 0.048 * S, 0);
    animGroup.add(bolsterBot);
    bolsterGeo.dispose();

    const guardY = gripRes.topY + 0.026 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.040 * S], [-hw * 0.72, -0.024 * S], [-hw * 0.28, -0.040 * S],
        [0, -0.050 * S], [hw * 0.28, -0.040 * S], [hw * 0.72, -0.024 * S],
        [hw, 0.040 * S], [hw * 0.86, 0.068 * S], [hw * 0.36, 0.036 * S],
        [0, 0.060 * S], [-hw * 0.36, 0.036 * S], [-hw * 0.86, 0.068 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const fangGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
        [-0.018 * S, 0], [0.020 * S, 0], [0.030 * S, 0.072 * S], [0.004 * S, 0.095 * S], [-0.012 * S, 0.050 * S]
    ], L.guardThickX * 0.62, 0.006 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 })), 0.16);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const fang = makeMesh(`guard_fang_${tag}`, fangGeo, matBlade);
        fang.position.set(0, guardY + 0.034 * S, sz * (L.bladeWBase * 0.56));
        if (sz < 0) fang.rotation.y = Math.PI;
        animGroup.add(fang);
    }
    fangGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const wingCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.054 * S, 0.048 * S, 0.012 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const cap = makeMesh(`guard_wing_cap_${zTag}`, wingCapGeo, matCore);
        cap.position.set(0, guardY + 0.042 * S, sz * (hw - 0.014 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${zTag}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.010 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    wingCapGeo.dispose();
    rivetGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rCore * 0.92, 0.009 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`guard_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.44), guardY + 0.006 * S, 0);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.115 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.072 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.92, 0.032 * S, L.bladeWBase * 1.20, 0.008 * S, 2, 2.4));
    const ricassoCollar = makeMesh('weapon_ricasso_collar', collarGeo, matGuard);
    ricassoCollar.position.set(0, guardY + 0.122 * S, 0);
    animGroup.add(ricassoCollar);
    collarGeo.dispose();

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
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.072 * S, 0.072 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.072 * S, 0.072 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    for (const sz of [-1, 1]) {
        const shard = makeMesh(`weapon_core_shard_${sz > 0 ? 'f' : 'b'}`, shardGeo, matGem, false);
        shard.position.set(0, 0, sz * (L.rCore * 1.12));
        shard.scale.set(0.65, 1.35, 0.65);
        corePivot.add(shard);
    }
    shardGeo.dispose();

    const bladeBaseY = guardY + 0.085 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || true
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, 0.036 * S, L.bladeWBase * 0.56, 0.008 * S, 2, 2.4));
    const asymClasp = makeMesh('blade_binding_clasp', claspGeo, matGuard);
    asymClasp.position.set(0, bladeBaseY + L.bladeLen * 0.24, L.bladeWBase * 0.24);
    asymClasp.rotation.x = 0.12;
    animGroup.add(asymClasp);
    claspGeo.dispose();

    if (L.hasSpines) {
        const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
            [-0.022 * S, 0], [0.018 * S, 0.012 * S], [0.044 * S, 0.068 * S],
            [0.008 * S, 0.092 * S], [-0.022 * S, 0.072 * S]
        ], L.bladeThickX * 0.56, 0.006 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 })), 0.18);
        const spurRatios = [0.20, 0.44];
        for (const [idx, frac] of spurRatios.entries()) {
            const yPos = bladeBaseY + L.bladeLen * frac;
            const zEdge = (L.bladeWBase + (L.bladeWShoulder - L.bladeWBase) * frac) * 0.44;
            for (const sz of [-1, 1]) {
                const spur = makeMesh(`obsidian_spur_${sz > 0 ? 'f' : 'b'}_${idx + 1}`, spurGeo, matBlade);
                spur.position.set(0, yPos, sz * zEdge);
                if (sz < 0) spur.rotation.y = Math.PI;
                animGroup.add(spur);
            }
        }
        spurGeo.dispose();
    }

    if (L.hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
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
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(guardMesh, { name: 'col_weapon_guard', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}