// Asset: isometric_sword_prop | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Description: A chunky isometric fantasy sword prop optimized for isometric diorama setups.
// Uses a stylized "vinyl_chibi" proportion profile with oversized crossguard, heavy blade bevels, and golden accents.

export const meta = {
    id: 'isometric_sword_prop',
    name: 'Isometric Sword Prop',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'isometric', 'fantasy', 'vinyl_chibi', 'prop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 30, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.55, max: 0.90, step: 0.05 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chibi Broadsword', values: { rarity: 'epic', accentColor: '', bladeLength: 0.72, guardWidth: 0.32, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Dagger-Sword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.55, guardWidth: 0.24, hasPommelTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Buster', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, guardWidth: 0.40, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void Nightblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.75, guardWidth: 0.32, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Guard Defender', values: { rarity: 'legendary', accentColor: '#FF9E2C', bladeLength: 0.65, guardWidth: 0.38, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'aegis_kite_shield', 'golden_vinyl_ranger', 'vfx_slash_arc'],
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
    const bladeLength = clamp(options.bladeLength, 0.55, 0.90, 0.72);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.40, 0.32);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#AEC0D0', guard: '#758290', core: '#21252C', grip: '#50382E', tassel: '#3873D9', glow: '#3B82F6' },
        epic: { blade: '#CAD6E2', guard: '#D49E35', core: '#2B2B32', grip: '#322538', tassel: '#8B5CF6', glow: '#A78BFA' },
        legendary: { blade: '#E2ECF5', guard: '#E5A93C', core: '#1E222A', grip: '#5C381E', tassel: '#EF4444', glow: '#F59E0B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, gripLen: 0.22 * S, gripR: 0.024 * S,
        guardW: guardWidth * S, guardH: 0.085 * S, guardThickX: 0.065 * S,
        bladeLen: bladeLength * S, bladeWBase: 0.135 * S, bladeWShoulder: 0.155 * S, bladeThickX: 0.048 * S
    });

    // 10 Standard materialSlots Mapping:
    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.90 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.05, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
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

    // 1. Core Ergonomic Grip
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Oversized Stylized Guard
    const guardY = gripRes.topY + 0.02 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.025 * S], [-hw * 0.6, -0.025 * S], [0, -0.04 * S],
        [hw * 0.6, -0.025 * S], [hw, 0.025 * S], [hw * 0.8, 0.05 * S],
        [hw * 0.3, 0.03 * S], [0, 0.05 * S], [-hw * 0.3, 0.03 * S], [-hw * 0.8, 0.05 * S]
    ], L.guardThickX, 0.01 * S, { axis: 'x', cornerRadius: 0.01 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // 3. Central Ricasso Section
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.85, 0.09 * S, L.bladeWBase * 1.1, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.06 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    // 4. Decal details on Ricasso
    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx, w, h) => {
        ctx.fillStyle = pal.core;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.guard;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.2);
        ctx.lineTo(w * 0.8, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.8);
        ctx.lineTo(w * 0.2, h * 0.5);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.3, metalness: 0.2 });
    mountSurfaceDecal('weapon_ricasso_crest', ricasso, crestMat, [0.065 * S, 0.065 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Gem Core
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.005 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.035 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 6. Blade Geometry
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, guardY + 0.07 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // 7. Pommel Tassel Setup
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
            [0, 0, 0], [0.005 * S, -0.06 * S, -0.008 * S], [0.01 * S, -0.13 * S, -0.012 * S]
        ], [0.014 * S, 0.02 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Kinematics and Sockets
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.08 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.07 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}