// Asset: golden_broadsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi Golden Broadsword with faceted solar blade, winged crossguard, core_pivot gem & skinned tassel.
// Pivot: grip-center [0,0,0] | Tip: +Y | Cutting Edge: ±Z | Spine: X

export const meta = {
    id: 'golden_broadsword',
    name: 'Golden Broadsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'broadsword', 'golden', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.98, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.42, step: 0.03 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Golden Broadsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.78, guardWidth: 0.32, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Short Broadsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.62, guardWidth: 0.24, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Greatsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.98, guardWidth: 0.42, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Astral Blade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.84, guardWidth: 0.32, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Champion Wideguard', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.72, guardWidth: 0.39, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['solar_aegis_kite_shield', 'gilded_knight_scabbard', 'paladin_hero_knight', 'royal_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.62, 0.98, 0.78);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.42, 0.32);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D8BE78', guard: '#A6884A', core: '#323844', grip: '#4E3220', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#E2C36B', guard: '#6A5284', core: '#272B36', grip: '#3D273B', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#E8C15A', guard: '#C79335', core: '#2E333E', grip: '#5A3620', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.092 * S,
        guardThickX: 0.070 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.155 * S,
        bladeWShoulder: 0.184 * S,
        bladeThickX: 0.054 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'primary_surface', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoMode: 'warm'
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoMode: 'warm'
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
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
            setDayEmissive(matByName.mat_wpn_gem, g, 0.32);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.030 * S, 0],
        [0.044 * S, -0.016 * S],
        [0.046 * S, -0.032 * S],
        [0.032 * S, -0.048 * S],
        [0, -0.052 * S]
    ], 10), 0.14);
    const pommelCrown = markNamedPart(makeMesh('weapon_pommel_crown', pommelCrownGeo, matGuard));
    pommelCrown.position.set(0, gripRes.pommelBottomY + 0.022 * S, 0);
    animGroup.add(pommelCrown);
    pommelCrownGeo.dispose();

    const pommelStudGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const stud = makeMesh(`pommel_stud_${i}`, pommelStudGeo, matCore);
        stud.position.set(Math.cos(ang) * 0.044 * S, gripRes.pommelBottomY - 0.002 * S, Math.sin(ang) * 0.044 * S);
        animGroup.add(stud);
    }
    pommelStudGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.034 * S, 0.088 * S, 0.010 * S, 2, 2.4));
    const bolster = makeMesh('weapon_hilt_bolster', bolsterGeo, matCore);
    bolster.position.set(0, gripRes.topY + 0.006 * S, 0);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    const guardY = gripRes.topY + 0.032 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.032 * S],
        [-hw * 0.68, -0.024 * S],
        [-hw * 0.24, -0.044 * S],
        [0, -0.050 * S],
        [hw * 0.24, -0.044 * S],
        [hw * 0.68, -0.024 * S],
        [hw, 0.032 * S],
        [hw * 0.88, 0.062 * S],
        [hw * 0.36, 0.038 * S],
        [0, 0.064 * S],
        [-hw * 0.36, 0.038 * S],
        [-hw * 0.88, 0.062 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const wingFlangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.026 * S, 0.010 * S],
        [hw * 0.82, 0.034 * S],
        [hw * 0.94, 0.070 * S],
        [hw * 0.44, 0.056 * S],
        [0.026 * S, 0.044 * S]
    ], L.guardThickX * 0.58, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const wing = makeMesh(`guard_wing_${sz > 0 ? 'f' : 'b'}`, wingFlangeGeo, matBlade);
        wing.position.set(0, guardY + 0.010 * S, 0);
        if (sz < 0) wing.rotation.y = Math.PI;
        animGroup.add(wing);
    }
    wingFlangeGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.048 * S, 0],
        [0.052 * S, 0.014 * S],
        [0.036 * S, 0.020 * S],
        [0, 0.014 * S]
    ], 8), 0.12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`guard_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.42), guardY + 0.008 * S, 0);
        bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.112 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.072 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.050 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, finialGeo, matCore);
        cap.position.set(0, guardY + 0.036 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.010 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    finialGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const r = i % 2 === 0 ? w * 0.34 : w * 0.16;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.074 * S, 0.074 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.074 * S, 0.074 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = guardY + 0.084 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const shoulderClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, 0.068 * S, 0.032 * S, 0.008 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const clampMesh = makeMesh(`blade_shoulder_clamp_${sz > 0 ? 'f' : 'b'}`, shoulderClampGeo, matGuard);
        clampMesh.position.set(0, bladeBaseY + 0.036 * S, sz * (L.bladeWBase * 0.46));
        animGroup.add(clampMesh);
    }
    shoulderClampGeo.dispose();

    if (hasPommelTassel) {
        const ringY = gripRes.pommelBottomY - 0.036 * S;
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, ringY, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.012 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const knotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.006 * S],
            [0.016 * S, 0.004 * S],
            [0.018 * S, -0.012 * S],
            [0.012 * S, -0.020 * S],
            [0, -0.022 * S]
        ], 8), 0.10);
        tasselPivot.add(makeMesh('weapon_tassel_knot', knotGeo, matGuard));
        knotGeo.dispose();

        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, -0.010 * S, 0],
            [0.008 * S, -0.075 * S, -0.010 * S],
            [0.014 * S, -0.145 * S, -0.016 * S]
        ], [0.015 * S, 0.025 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.090 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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