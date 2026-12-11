// Asset: crystal_shortsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi faceted crystal shortsword with sculpted crossguard, energy core, and skinned pommel tassel.
// Rig: handheld_showcase | Pivot: grip-center (locked) | Sockets: grip, tip_fx

export const meta = {
    id: 'crystal_shortsword',
    name: 'Crystal Shortsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'shortsword', 'crystal', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        crystalType: { type: 'select', group: 'style', default: 'azure', options: ['azure', 'amethyst', 'emerald', 'sunstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        hasCrystalSpurs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Prism Shortsword', values: { crystalType: 'azure', accentColor: '', bladeLength: 0.56, guardWidth: 0.26, hasCrystalSpurs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Emerald Gladius', values: { crystalType: 'emerald', accentColor: '', bladeLength: 0.44, guardWidth: 0.20, hasCrystalSpurs: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sunstone Broadblade', values: { crystalType: 'sunstone', accentColor: '', bladeLength: 0.68, guardWidth: 0.34, hasCrystalSpurs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Amethyst Nightshard', values: { crystalType: 'amethyst', accentColor: '#FF3B6B', bladeLength: 0.62, guardWidth: 0.28, hasCrystalSpurs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aegis Frostfang', values: { crystalType: 'azure', accentColor: '#00E5FF', bladeLength: 0.50, guardWidth: 0.32, hasCrystalSpurs: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crystal_buckler_shield', 'arcane_crystal_dagger', 'crystal_spellblade_staff', 'amethyst_loot_chest'],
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
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const crystalType = pick(options.crystalType, ['azure', 'amethyst', 'emerald', 'sunstone'], 'azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.44, 0.68, 0.56);
    const guardWidth = clamp(options.guardWidth, 0.20, 0.34, 0.26);
    const hasCrystalSpurs = options.hasCrystalSpurs !== undefined ? Boolean(options.hasCrystalSpurs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ crystalType, accentColor, bladeLength, guardWidth, hasCrystalSpurs, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: hasCrystalSpurs ? 'epic' : 'rare'
    });

    const PALETTES = {
        azure: { crystal: '#5CC8FF', crystalFacet: '#8FE0FF', guard: '#D4A24C', core: '#2E3542', grip: '#4E3524', tassel: '#2F6FD6', glow: '#00E5FF' },
        amethyst: { crystal: '#A36BFF', crystalFacet: '#CFA8FF', guard: '#C6CED8', core: '#2A2538', grip: '#3F283A', tassel: '#7E3FD6', glow: '#D55CFF' },
        emerald: { crystal: '#3ED18B', crystalFacet: '#82F2BA', guard: '#D4A24C', core: '#273530', grip: '#543924', tassel: '#2E8B57', glow: '#2BFF9E' },
        sunstone: { crystal: '#FF9E3B', crystalFacet: '#FFC978', guard: '#D8A648', core: '#382B26', grip: '#5A3422', tassel: '#C93B4B', glow: '#FFB830' }
    };
    const pal = PALETTES[crystalType] || PALETTES.azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.023 * S,
        guardW: guardWidth * S,
        guardH: 0.084 * S,
        guardThickX: 0.058 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.124 * S,
        bladeWShoulder: 0.148 * S,
        bladeThickX: 0.044 * S,
        ricassoH: 0.094 * S,
        hasCrystalSpurs
    });

    const matCrystal = makeMat('mat_wpn_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.16,
        clearcoat: 0.85, clearcoatRoughness: 0.10, aoMode: 'cool'
    });
    const matCrystalFacet = makeMat('mat_wpn_crystal_facet', 'primary_surface', {
        color: pal.crystalFacet, roughness: 0.12, metalness: 0.18,
        clearcoat: 0.90, clearcoatRoughness: 0.08, aoMode: 'cool'
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.crystalType] || PALETTES.azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_crystal) matByName.mat_wpn_crystal.color.set(p.crystal);
        if (matByName.mat_wpn_crystal_facet) matByName.mat_wpn_crystal_facet.color.set(p.crystalFacet);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.55);
        }
    });

    // 1. Wrapped ergonomic grip & sculpted pommel centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted swept-wing crossguard & inner housing
    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.026 * S], [-hw * 0.64, -0.024 * S], [0, -0.040 * S],
        [hw * 0.64, -0.024 * S], [hw, 0.026 * S], [hw * 0.84, 0.052 * S],
        [hw * 0.34, 0.032 * S], [0, 0.054 * S], [-hw * 0.34, 0.032 * S], [-hw * 0.84, 0.052 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX + 0.014 * S, 0.062 * S, L.bladeWBase * 1.18, 0.012 * S, 2, 2.5
    ), 0.12);
    const guardHousing = markNamedPart(makeMesh('guard_inner_housing', housingGeo, matCore));
    guardHousing.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(guardHousing);
    housingGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.044 * S, 0.042 * S, 0.011 * S, 2, 2.5), 0.12);
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'f' : 'b';
        const cap = makeMesh(`guard_tip_cap_${tagZ}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.028 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${tagZ}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    capGeo.dispose();
    rivetGeo.dispose();

    // 3. Armored ricasso collar, edge clamps, and dual-sided arcane crest decals
    const ricassoY = guardY + 0.064 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.88, L.ricassoH, L.bladeWBase * 1.12, 0.013 * S, 2, 2.5
    ), 0.12);
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, -0.036 * S], [0.022 * S, -0.022 * S], [0.016 * S, 0.042 * S], [-0.012 * S, 0.032 * S]
    ], L.guardThickX * 0.66, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const clampMesh = makeMesh(`ricasso_clamp_${sz > 0 ? 'f' : 'b'}`, clampGeo, matGuard);
        clampMesh.position.set(0, ricassoY + 0.026 * S, sz * (L.bladeWBase * 0.55));
        if (sz < 0) clampMesh.rotation.y = Math.PI;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.crystalFacet;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.82, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.18, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.68, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.lineTo(w * 0.32, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.064 * S, 0.064 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.064 * S, 0.064 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Energy core pivot + protective bezels
    const bezelGeo = new THREE.TorusGeometry(0.032 * S, 0.007 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.5 + 0.008 * S), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.037 * S, 0)), 0.16);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 5. Faceted crystal blade, dark tang spine, crystal shoulder facets, and localized rune inlays
    const bladeBaseY = ricassoY - 0.012 * S;
    const bladeGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.70)),
        0.18
    );
    const bladeMesh = markNamedPart(makeMesh('weapon_crystal_blade', bladeGeo, matCrystal));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineLen = L.bladeLen * 0.54;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bladeThickX * 1.24, spineLen, 0.036 * S, 0.007 * S, 2, 2.4, 0.72
    ), 0.14);
    const spineMesh = markNamedPart(makeMesh('weapon_tang_spine', spineGeo, matCore));
    spineMesh.position.set(0, bladeBaseY + spineLen * 0.5 + 0.032 * S, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const facetRidgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
        [0, 0], [0.028 * S, 0.045 * S], [0.022 * S, L.bladeLen * 0.34], [0, L.bladeLen * 0.42]
    ], L.bladeThickX * 0.62, 0.006 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 })), 0.16);
    for (const sz of [-1, 1]) {
        const ridge = makeMesh(`blade_facet_ridge_${sz > 0 ? 'f' : 'b'}`, facetRidgeGeo, matCrystalFacet);
        ridge.position.set(0, bladeBaseY + 0.048 * S, sz * (L.bladeWBase * 0.38));
        if (sz < 0) ridge.rotation.y = Math.PI;
        animGroup.add(ridge);
    }
    facetRidgeGeo.dispose();

    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.14);
    runeGeo.scale(0.65, 1.45, 0.75);
    const runeCount = 3;
    for (let i = 0; i < runeCount; i++) {
        const ry = bladeBaseY + 0.105 * S + i * (spineLen * 0.26);
        const rune = makeMesh(`blade_rune_${i + 1}`, runeGeo, matGem, false);
        rune.scale.setScalar(1.0 - i * 0.12);
        rune.position.set(0, ry, 0);
        rune.scale.x *= 2.6;
        animGroup.add(rune);
    }
    runeGeo.dispose();

    // 6. Structure knob: faceted crystal guard spurs, asymmetric blade prongs, and orbiting core shards
    if (L.hasCrystalSpurs) {
        const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.020 * S, 0.008 * S], [0.024 * S, 0.036 * S], [0.014 * S, 0.088 * S], [0, 0.118 * S]
        ], 6)), 0.18);
        for (const sz of [-1, 1]) {
            const spur = makeMesh(`guard_crystal_spur_${sz > 0 ? 'f' : 'b'}`, spurGeo, matCrystalFacet);
            spur.position.set(0, guardY + 0.036 * S, sz * (hw * 0.76));
            spur.rotation.x = sz * (sz > 0 ? 0.56 : 0.44);
            spur.scale.setScalar(sz > 0 ? 1.08 : 0.92);
            animGroup.add(spur);
        }
        spurGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.016 * S, 0.006 * S], [0.018 * S, 0.032 * S], [0.009 * S, 0.072 * S], [0, 0.094 * S]
        ], 6)), 0.18);
        for (const sz of [-1, 1]) {
            const prong = makeMesh(`ricasso_crystal_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matCrystal);
            prong.position.set(0, ricassoY + 0.042 * S, sz * (L.bladeWBase * 0.48));
            prong.rotation.x = sz * (sz > 0 ? 0.24 : 0.16);
            prong.scale.y = sz > 0 ? 1.15 : 0.88;
            animGroup.add(prong);
        }
        prongGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.15);
        shardGeo.scale(0.65, 1.55, 0.65);
        for (const sx of [-1, 1]) {
            const shard = makeMesh(`core_orbit_shard_${sx > 0 ? 'l' : 'r'}`, shardGeo, matGem, false);
            shard.position.set(sx * (L.guardThickX * 0.86), 0.012 * S * sx, 0);
            shard.userData.allowFloat = true;
            corePivot.add(shard);
        }
        shardGeo.dispose();
    }

    // 7. Pommel ring, collar bead, and skinned 3-bone tassel
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.012 * S, 0.004 * S], [0.015 * S, 0.014 * S], [0.010 * S, 0.024 * S], [0, 0.026 * S]
    ], 10), 0.12);
    const tasselBead = makeMesh('weapon_tassel_collar', beadGeo, matCore);
    tasselBead.position.set(0, gripRes.pommelBottomY - 0.036 * S, 0);
    animGroup.add(tasselBead);
    beadGeo.dispose();

    if (roleProfile.enableTasselOrPlume !== false) {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.020 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -0.062 * S, -0.009 * S], [0.013 * S, -0.132 * S, -0.015 * S]
        ], [0.014 * S, 0.021 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Standard handheld weapon sockets & physics collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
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