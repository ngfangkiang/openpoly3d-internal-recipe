// Asset: isometric_broadsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi isometric broadsword | 5-layer hero anatomy | grip-center [0,0,0]

export const meta = {
    id: 'isometric_broadsword',
    name: 'Isometric Broadsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'broadsword', 'isometric', 'knight', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.04, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.03 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Broadsword',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.34, hasPommelTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Squire Shortsword',
            values: { rarity: 'common', accentColor: '', bladeLength: 0.68, guardWidth: 0.26, hasPommelTassel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Bastion Greatsword',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, guardWidth: 0.44, hasPommelTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Runic Nightblade',
            values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.92, guardWidth: 0.34, hasPommelTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ironclad Cleaver',
            values: { rarity: 'rare', accentColor: '#FF9E2C', bladeLength: 0.80, guardWidth: 0.41, hasPommelTassel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['isometric_kite_shield', 'isometric_warhammer', 'isometric_treasure_chest', 'isometric_knight_hero'],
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

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.04, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.44, 0.34);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { blade: '#B8C4D0', guard: '#6E7785', core: '#3A414A', grip: '#6E4726', tassel: '#3B8C5A', glow: '#8FD3F4' },
        rare: { blade: '#C6D3E0', guard: '#8A98AA', core: '#2E3440', grip: '#5A3A22', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#BCC6DC', guard: '#5D4C7A', core: '#262A36', grip: '#3F2B3D', tassel: '#9B5DE5', glow: '#00E5FF' },
        legendary: { blade: '#DCE5EE', guard: '#D4A24C', core: '#2F3540', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardH: 0.092 * S,
        guardThickX: 0.072 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.156 * S,
        bladeWShoulder: 0.184 * S,
        bladeThickX: 0.054 * S,
        ricassoH: 0.115 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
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
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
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
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip(
        { grip: matGrip, metal: matGuard, gem: matGem },
        { scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral' }
    );
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.026 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S],
        [-hw * 0.68, -0.032 * S],
        [0, -0.048 * S],
        [hw * 0.68, -0.032 * S],
        [hw, 0.022 * S],
        [hw * 0.88, 0.058 * S],
        [hw * 0.36, 0.038 * S],
        [0, 0.062 * S],
        [-hw * 0.36, 0.038 * S],
        [-hw * 0.88, 0.058 * S]
    ], L.guardThickX, 0.013 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.96, 0.032 * S, L.bladeWBase * 1.24, 0.010 * S, 2, 2.5
    ));
    const collarMesh = markNamedPart(makeMesh('ricasso_collar_band', collarGeo, matGuard));
    collarMesh.position.set(0, guardY + 0.044 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.82, L.ricassoH, L.bladeWBase * 1.10, 0.014 * S, 2, 2.5
    ));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.082 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.020 * S],
        [0.056 * S, 0.014 * S],
        [0.042 * S, 0.072 * S],
        [0.008 * S, 0.048 * S]
    ], L.guardThickX * 0.62, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.74, 0.052 * S, 0.050 * S, 0.012 * S, 2, 2.5
    ));
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'f' : 'b';
        const cap = makeMesh(`guard_tip_cap_${tagZ}`, tipCapGeo, matCore);
        cap.position.set(0, guardY + 0.030 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);

        const wing = makeMesh(`guard_wing_${tagZ}`, wingGeo, matGuard);
        wing.position.set(0, guardY + 0.048 * S, sz * (L.bladeWBase * 0.46));
        if (sz < 0) wing.rotation.y = Math.PI;
        animGroup.add(wing);

        for (const sx of [-1, 1]) {
            const tagX = sx > 0 ? 'l' : 'r';
            const riv = makeMesh(`guard_rivet_${tagX}_${tagZ}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.58));
            animGroup.add(riv);

            const stud = makeMesh(`ricasso_stud_${tagX}_${tagZ}`, studGeo, matGuard);
            stud.position.set(sx * (L.guardThickX * 0.41), guardY + 0.118 * S, sz * (L.bladeWBase * 0.42));
            animGroup.add(stud);
        }
    }
    wingGeo.dispose();
    tipCapGeo.dispose();
    rivetGeo.dispose();
    studGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, 0);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.80, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.20, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });

    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.068 * S, 0.068 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.068 * S, 0.068 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = guardY + 0.095 * S;
    const bladeRes = buildHeroBlade(
        { blade: matBlade, core: matCore, emissive: matGem },
        {
            scale: S,
            length: L.bladeLen,
            widthBase: L.bladeWBase,
            widthShoulder: L.bladeWShoulder,
            thickX: L.bladeThickX,
            hasFuller: true,
            hasRunes: roleProfile.enableEnergyCore
        }
    );
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        const knotMesh = makeMesh('tassel_knot', knotGeo, matGuard);
        knotMesh.position.set(0, gripRes.pommelBottomY - 0.024 * S, 0);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.010 * S],
            [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.016 * S, 0.026 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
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