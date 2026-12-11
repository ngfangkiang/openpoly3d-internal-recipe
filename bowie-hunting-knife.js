// Asset: bowie_hunting_knife | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Description: A rugged, classic Bowie hunting knife featuring a clip-point blade, a chunky crossguard, and a textured leather handle.

export const meta = {
    id: 'bowie_hunting_knife',
    name: 'Bowie Hunting Knife',
    pack: 'camping_outdoor',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'sharp_edge'],
    sceneTags: ['weapon', 'knife', 'bowie', 'hunting', 'survival', 'camping', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.075, min: 0.060, max: 0.095, step: 0.005 },
        hasPommelLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Hunter Bowie', values: { rarity: 'rare', accentColor: '', bladeLength: 0.32, bladeWidth: 0.075, hasPommelLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Survival Camp Knife', values: { rarity: 'rare', accentColor: '', bladeLength: 0.24, bladeWidth: 0.060, hasPommelLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grizzly Slayer Bowie', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.40, bladeWidth: 0.095, hasPommelLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Shadow Stalker Bowie', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.34, bladeWidth: 0.080, hasPommelLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Trapper Heavy Bowie', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.30, bladeWidth: 0.090, hasPommelLanyard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['camping_backpack_heavy', 'survival_hatchet', 'folding_pocket_knife', 'camp_lantern_classic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.24, 0.40, 0.32);
    const bladeWidth = clamp(options.bladeWidth, 0.060, 0.095, 0.075);
    const hasPommelLanyard = options.hasPommelLanyard !== undefined ? Boolean(options.hasPommelLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, bladeWidth, hasPommelLanyard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C8D4E2', guard: '#D4A24C', core: '#4E3A2B', grip: '#5C4033', lanyard: '#9E2A2B', glow: '#FF9E2C' },
        epic: { blade: '#A0B2C6', guard: '#7C8898', core: '#2C353F', grip: '#2E3B2E', lanyard: '#4A5D4E', glow: '#00E5FF' },
        legendary: { blade: '#EAEFF8', guard: '#E5C158', core: '#2A1D15', grip: '#422513', lanyard: '#C93B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.16 * S,
        gripR: 0.018 * S,
        guardW: 0.075 * S,
        guardH: 0.022 * S,
        guardThickX: 0.016 * S,
        bladeLen: bladeLength * S,
        bladeW: bladeWidth * S,
        bladeThickX: 0.012 * S
    });

    // Materials Configuration
    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.05, microKind: 'leather' });
    const matLanyard = makeMat('mat_wpn_lanyard', 'cloth_accent', { color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_lanyard) matByName.mat_wpn_lanyard.color.set(p.lanyard);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.20);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.50);
        }
    });

    // 1. Grip Build
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Crossguard Build (Classic straight hilt with slightly recurved ends)
    const guardY = gripRes.topY + 0.006 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -L.guardH * 0.4], [-hw * 0.6, -L.guardH * 0.3], [0, -L.guardH * 0.5],
        [hw * 0.6, -L.guardH * 0.3], [hw, -L.guardH * 0.4], [hw * 0.8, L.guardH * 0.5],
        [0, L.guardH * 0.5], [-hw * 0.8, L.guardH * 0.5]
    ], L.guardThickX, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // 3. Classic Bowie Clip-Point Blade (Asymmetric layout)
    const bladeY = guardY + L.guardH * 0.5;
    const bladeHalfW = L.bladeW * 0.5;
    const clipPtZ = L.bladeLen * 0.68; // Where the clip-point recurve slope begins
    
    // Extrude a thick flat blade profile with clip-point design
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeThickX * 0.5, 0], // Spine base (thick back edge)
        [-L.bladeThickX * 0.5, clipPtZ], // Spine where clip point begins
        [0, L.bladeLen * 0.88], // Tapering towards the false edge clip
        [bladeHalfW, L.bladeLen], // Razor tip point
        [bladeHalfW, 0] // Cutting edge base
    ], L.bladeW, 0.005 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.15);
    
    const bladeMesh = markNamedPart(makeMesh('weapon_blade', bladeGeo, matBlade));
    // Center it on the y-axis and align above crossguard
    bladeMesh.position.set(0, bladeY, -bladeHalfW * 0.5);
    // Rotate 90 deg around X to align with the weapon vector
    bladeMesh.rotation.x = -Math.PI * 0.5;
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Decorative fuller groove on the thick flat base of the blade
    const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.4, clipPtZ * 0.8, 0.004 * S, 0.002 * S, 2, 2.0));
    const fuller = makeMesh('weapon_fuller', fullerGeo, matCore);
    fuller.position.set(L.bladeThickX * 0.48, bladeY + clipPtZ * 0.45, -0.008 * S);
    animGroup.add(fuller);
    fullerGeo.dispose();

    // 4. Autonomous Pommel Lanyard (Skinned rope tail)
    if (hasPommelLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.010 * S, 0.003 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.006 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const lanyardPivot = markNamedPart(makeBonePivot('lanyard_pivot', animGroup, [0, gripRes.pommelBottomY - 0.010 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        
        // Build dangling strap from pommel
        const lanyard = makeSkinnedTube('weapon_lanyard', [
            [0, 0, 0], [0.004 * S, -0.04 * S, -0.006 * S], [0.008 * S, -0.085 * S, -0.012 * S]
        ], [0.008 * S, 0.012 * S, 0.004 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'lanyard', parent: lanyardPivot, profile: 'ribbon', aspect: 0.35
        });
        
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
        }
    }

    // Standard Interface Sockets
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    
    // Auto Capsule Collider wrapping handle and blade
    addAutoCollider(animGroup, { name: 'col_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}