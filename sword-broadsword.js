// Asset: sword_broadsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Style: vinyl_chibi

export const meta = {
    id: 'sword_broadsword',
    name: 'Knight Broadsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'broadsword', 'knight', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.82, min: 0.66, max: 1.02, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.42, step: 0.03 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        hasGuardSideRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Vanguard Broadsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.82, guardWidth: 0.32, hasPommelTassel: true, hasGuardSideRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Arming Sword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, guardWidth: 0.24, hasPommelTassel: false, hasGuardSideRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Champion Heavy Broadsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.02, guardWidth: 0.42, hasPommelTassel: true, hasGuardSideRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aegis Runeblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.88, guardWidth: 0.35, hasPommelTassel: true, hasGuardSideRings: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Templar Bastard Sword', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.76, guardWidth: 0.38, hasPommelTassel: false, hasGuardSideRings: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['aegis_kite_shield', 'golden_aegis_greatsword', 'golden_vinyl_paladin', 'stylized_weapon_rack'],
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
    const bladeLength = clamp(options.bladeLength, 0.66, 1.02, 0.82);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.42, 0.32);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const hasGuardSideRings = options.hasGuardSideRings !== undefined ? Boolean(options.hasGuardSideRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, hasGuardSideRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8C4D0', guard: '#7A828E', core: '#3A414A', grip: '#6E4726', tassel: '#2F6FD6', glow: '#8FD3F4' },
        epic: { blade: '#C4D0DC', guard: '#525964', core: '#2E333B', grip: '#5A3A22', tassel: '#C93B4B', glow: '#00E5FF' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#3A414A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.024 * S,
        guardW: guardWidth * S,
        guardH: 0.088 * S,
        guardThickX: 0.064 * S,
        ricassoH: 0.096 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.048 * S,
        rRivet: 0.011 * S,
        rSideRing: 0.036 * S,
        rSideRingTube: 0.008 * S,
        hasPommelTassel,
        hasGuardSideRings
    });

    const matBlade = makeMat('mat_broadsword_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matGuard = makeMat('mat_broadsword_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matCore = makeMat('mat_broadsword_core', 'primary_surface', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, weathering: 'subtle'
    });
    const matGrip = makeMat('mat_broadsword_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_broadsword_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_broadsword_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_broadsword_blade) matByName.mat_broadsword_blade.color.set(p.blade);
        if (matByName.mat_broadsword_guard) matByName.mat_broadsword_guard.color.set(p.guard);
        if (matByName.mat_broadsword_core) matByName.mat_broadsword_core.color.set(p.core);
        if (matByName.mat_broadsword_grip) matByName.mat_broadsword_grip.color.set(p.grip);
        if (matByName.mat_broadsword_tassel) matByName.mat_broadsword_tassel.color.set(p.tassel);
        if (matByName.mat_broadsword_gem) {
            matByName.mat_broadsword_gem.color.set(g);
            setDayEmissive(matByName.mat_broadsword_gem, g, 0.35);
            setNightEmissive(matByName.mat_broadsword_gem, g, 1.45);
        }
    });

    // 1. Sculpted Ergonomic Grip & Pommel Assembly (socket_grip centered at [0,0,0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'broadsword_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Pommel Crown Bolster Collar
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.45, 0.026 * S, L.rGrip * 2.75, 0.008 * S, 2, 2.4));
    const bolsterMesh = makeMesh('broadsword_grip_ferrule', bolsterGeo, matCore);
    bolsterMesh.position.set(0, gripRes.topY - 0.006 * S, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    // 2. Sculpted Cruciform Broadsword Crossguard with Quillon Flares
    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S],
        [-hw * 0.72, -0.020 * S],
        [-hw * 0.28, -0.014 * S],
        [0, -0.038 * S],
        [hw * 0.28, -0.014 * S],
        [hw * 0.72, -0.020 * S],
        [hw, 0.022 * S],
        [hw * 0.88, 0.052 * S],
        [hw * 0.36, 0.032 * S],
        [0, 0.056 * S],
        [-hw * 0.36, 0.032 * S],
        [-hw * 0.88, 0.052 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('broadsword_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // Quillon Finials & Hardware Rivets
    const quillonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.046 * S, 0.044 * S, 0.012 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const cap = makeMesh(`quillon_finial_${zTag}`, quillonCapGeo, matCore);
        cap.position.set(0, guardY + 0.022 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);

        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const riv = makeMesh(`guard_rivet_${xTag}_${zTag}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    quillonCapGeo.dispose();

    // 3. Heavy Broadsword Ricasso & Chappe (Rain-Guard Collar)
    const ricassoY = guardY + 0.062 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, L.ricassoH, L.bladeWBase * 1.08, 0.013 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('broadsword_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    // Sculpted Chappe Locket Collar wrapping the blade base
    const chappeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.94, 0.044 * S, L.bladeWBase * 0.76, 0.010 * S, 2, 2.5));
    const chappe = markNamedPart(makeMesh('broadsword_chappe_collar', chappeGeo, matGuard));
    chappe.position.set(0, guardY + 0.036 * S, 0);
    animGroup.add(chappe);
    chappeGeo.dispose();

    // Optional Side Guard Rings (Broadsword Hilt Protection Loops)
    if (L.hasGuardSideRings) {
        const sideRingGeo = new THREE.TorusGeometry(L.rSideRing, L.rSideRingTube, 8, 16, Math.PI);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const ring = makeMesh(`guard_side_ring_${sideTag}`, sideRingGeo, matGuard);
            ring.position.set(sx * (L.guardThickX * 0.44), guardY + 0.014 * S, 0);
            ring.rotation.set(0, sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0);
            animGroup.add(ring);
        }
        sideRingGeo.dispose();
    }

    // 4. Heraldic Crest Decal on Ricasso (+XHero Face)
    const crestMat = makeCanvasDecal('mat_broadsword_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.80, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.20, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('broadsword_ricasso_crest', ricasso, crestMat, [0.064 * S, 0.064 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Ricasso Rivet Plate (-X Back-3/4 Polish)
    for (const sz of [-1, 1]) {
        const backStud = makeMesh(`ricasso_back_stud_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGuard);
        backStud.position.set(-(L.guardThickX * 0.42), ricassoY + 0.012 * S, sz * (L.bladeWBase * 0.28));
        animGroup.add(backStud);
    }
    rivetGeo.dispose();

    // 5. Energy Core Gem under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.16);
    corePivot.add(makeMesh('broadsword_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 6. Broad Double-Edged Hero Blade with Fuller & Runes
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: roleProfile.enableEnergyCore,
        name: 'broadsword_blade_assembly'
    });
    const bladeStartY = guardY + 0.074 * S;
    bladeRes.group.position.set(0, bladeStartY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // 7. Skinned Pommel Tassel Chain
    if (L.hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('broadsword_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.011 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('broadsword_tassel', [
            [0, 0, 0],
            [0.007 * S, -0.065 * S, -0.009 * S],
            [0.013 * S, -0.135 * S, -0.015 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Hardware Sockets & Physics Envelope
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.088 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_broadsword_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}