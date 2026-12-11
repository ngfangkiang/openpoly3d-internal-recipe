// Asset: isometric_sword_prop | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'isometric_sword_prop',
    name: 'Isometric Sword Prop',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'fantasy', 'isometric', 'vinyl_chibi', 'prop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.82, min: 0.65, max: 0.98, step: 0.05 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.38, step: 0.04 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chibi Paladin Blade', values: { rarity: 'epic', accentColor: '', bladeLength: 0.82, guardWidth: 0.30, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Chunky Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.65, guardWidth: 0.22, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Broadsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.98, guardWidth: 0.38, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Luminous Mage Blade', values: { rarity: 'legendary', accentColor: '#00E5FF', bladeLength: 0.85, guardWidth: 0.32, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fighter Bastardsword', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.75, guardWidth: 0.34, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['isometric_shield_prop', 'golden_vinyl_ranger', 'stylized_treasure_chest', 'powerup_heart_pickup'],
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

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.65, 0.98, 0.82);
    const guardWidth = clamp(options.guardWidth, 0.22, 0.38, 0.30);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // Stylized Warm Palette Configuration (60-30-10 Rule)
    const PALETTES = {
        rare: { blade: '#B4C3D0', guard: '#7B8491', core: '#2E333B', grip: '#5A3A22', tassel: '#EEF5FB', glow: '#D4A24C' },
        epic: { blade: '#DCE4EC', guard: '#D4A24C', core: '#3A414A', grip: '#6E4726', tassel: '#C93B4B', glow: '#FF9E2C' },
        legendary: { blade: '#E2F0FD', guard: '#D4A24C', core: '#21252B', grip: '#422817', tassel: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, gripLen: 0.22 * S, gripR: 0.024 * S,
        guardW: guardWidth * S, guardH: 0.08 * S, guardThickX: 0.062 * S,
        bladeLen: bladeLength * S, bladeWBase: 0.125 * S, bladeWShoulder: 0.155 * S, bladeThickX: 0.048 * S
    });

    // Material definitions utilizing the 5-Tier Roughness Ladder
    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.3, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.3);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.5);
        }
    });

    // 1. Grip & Pommel Generation
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Chunky Crossguard (Faceted & Beveled Silhouette)
    const guardY = gripRes.topY + 0.02 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.024 * S], [-hw * 0.5, -0.02 * S], [0, -0.038 * S],
        [hw * 0.5, -0.02 * S], [hw, 0.024 * S], [hw * 0.8, 0.048 * S],
        [hw * 0.25, 0.032 * S], [0, 0.052 * S], [-hw * 0.25, 0.032 * S], [-hw * 0.8, 0.048 * S]
    ], L.guardThickX, 0.01 * S, { axis: 'x', cornerRadius: 0.01 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // 3. Central Ricasso Base (Core Structural Block)
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.85, 0.10 * S, L.bladeWBase * 1.10, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.06 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    // 4. Rivet Hardware Accents
    const rivetGeo = new THREE.SphereGeometry(0.01 * S, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.006 * S, sz * (hw * 0.5));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 5. Embossed Decal Crest on Ricasso Flat
    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.2);
        ctx2d.lineTo(w * 0.8, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.8);
        ctx2d.lineTo(w * 0.2, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('weapon_ricasso_crest', ricasso, crestMat, [0.065 * S, 0.065 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 6. Energy Core / Embedded Power Gem
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.005 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 7. Heroic Sword Blade
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, guardY + 0.075 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // 8. Tassel Chain (Underneath Pommel Ring)
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.02 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.01 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.015 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -0.06 * S, -0.008 * S], [0.012 * S, -0.13 * S, -0.012 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Kinematic Sockets & Mechanical Alignment Bounds
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.08 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.075 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}