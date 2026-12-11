// Asset: stiletto_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'stiletto_dagger',
    name: 'Stiletto Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'thrusting_weapon'],
    sceneTags: ['weapon', 'dagger', 'stiletto', 'assassin', 'rogue', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.20, step: 0.02 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silent Stiletto', values: { rarity: 'rare', accentColor: '', bladeLength: 0.36, guardWidth: 0.16, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Concealed Bodkin', values: { rarity: 'rare', accentColor: '', bladeLength: 0.28, guardWidth: 0.12, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Poignard', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.44, guardWidth: 0.20, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Shadow Needle', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.38, guardWidth: 0.16, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Misericorde', values: { rarity: 'legendary', accentColor: '#C93B4B', bladeLength: 0.34, guardWidth: 0.18, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stiletto_sheath', 'poison_vial', 'silent_leather_bracer', 'rogue_hood'],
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

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.28, 0.44, 0.36);
    const guardWidth = clamp(options.guardWidth, 0.12, 0.20, 0.16);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#A8B4C0', guard: '#525964', core: '#2E333B', grip: '#3A414A', tassel: '#525964', glow: '#FF9E2C' },
        epic: { blade: '#8FD3F4', guard: '#404E68', core: '#1E2530', grip: '#2E3D52', tassel: '#8FD3F4', glow: '#00E5FF' },
        legendary: { blade: '#E2C285', guard: '#3A2214', core: '#1F120A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, gripLen: 0.14 * S, gripR: 0.016 * S,
        guardW: guardWidth * S, guardH: 0.038 * S, guardThickX: 0.026 * S,
        bladeLen: bladeLength * S, bladeWBase: 0.042 * S, bladeWShoulder: 0.032 * S, bladeThickX: 0.024 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.85 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.45, metalness: 0.48, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.25);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.5);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.012 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.008 * S], [-hw * 0.7, -0.008 * S], [0, -0.012 * S],
        [hw * 0.7, -0.008 * S], [hw, 0.008 * S], [hw * 0.85, 0.016 * S],
        [0, 0.014 * S], [-hw * 0.85, 0.016 * S]
    ], L.guardThickX, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.024 * S, L.bladeWBase * 1.15, 0.004 * S, 2, 2.5));
    const bolster = markNamedPart(makeMesh('weapon_bolster', bolsterGeo, matCore));
    bolster.position.set(0, guardY + 0.014 * S, 0);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.35, metalness: 0.20 });
    mountSurfaceDecal('weapon_bolster_crest', bolster, crestMat, [0.016 * S, 0.016 * S], { face: '+x', surfaceOffset: 0.0015 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, guardY + 0.02 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.010 * S, 0.003 * S, 5, 10);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.004 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.006 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.003 * S, -0.03 * S, -0.004 * S], [0.006 * S, -0.065 * S, -0.007 * S]
        ], [0.006 * S, 0.009 * S, 0.003 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.02 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}