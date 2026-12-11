// Asset: obsidian_throwing_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'obsidian_throwing_knife',
    name: 'Obsidian Throwing Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'throwable_blade', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'knife', 'throwing_knife', 'obsidian', 'assassin', 'ranger', 'volcanic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.34, step: 0.03 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.125, min: 0.095, max: 0.155, step: 0.015 },
        hasRingTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Magma Kunai', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.28, guardWidth: 0.125, hasRingTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Slate Spike', values: { rarity: 'rare', accentColor: '', bladeLength: 0.22, guardWidth: 0.095, hasRingTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Obsidian Fang', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.34, guardWidth: 0.155, hasRingTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Nightfang', values: { rarity: 'epic', accentColor: '#FF6B1A', bladeLength: 0.30, guardWidth: 0.125, hasRingTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Winged Rift Dagger', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.25, guardWidth: 0.155, hasRingTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_assassin_hood', 'volcanic_throwing_pouch', 'magma_rune_kunai_rack', 'shadow_ranger_vinyl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.22, 0.34, 0.28);
    const guardWidth = clamp(options.guardWidth, 0.095, 0.155, 0.125);
    const hasRingTassel = options.hasRingTassel !== undefined ? Boolean(options.hasRingTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasRingTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252A36', guard: '#7D8796', core: '#2E3440', grip: '#43352B', tassel: '#3B5C8A', glow: '#38B6FF' },
        epic: { obsidian: '#231D2E', guard: '#6A5B85', core: '#272334', grip: '#3A2A3B', tassel: '#7E4BB8', glow: '#B24BF3' },
        legendary: { obsidian: '#1B1C24', guard: '#C9943E', core: '#2A2C34', grip: '#4F3424', tassel: '#B8333D', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.145 * S,
        rGrip: 0.020 * S,
        guardW: guardWidth * S,
        guardH: 0.048 * S,
        guardThickX: 0.042 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.068 * S,
        bladeWShoulder: 0.098 * S,
        bladeThickX: 0.030 * S,
        rRing: 0.028 * S,
        rRingTube: 0.0085 * S
    });

    const matObsidian = makeMat('mat_wpn_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.24, hdrMetalness: 0.48,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.12, weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_obsidian) matByName.mat_wpn_obsidian.color.set(p.obsidian);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.38);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.012 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.020 * S], [-hw * 0.65, -0.016 * S], [0, -0.024 * S],
        [hw * 0.65, -0.016 * S], [hw, 0.020 * S], [hw * 0.86, 0.036 * S],
        [hw * 0.34, 0.018 * S], [0, 0.032 * S], [-hw * 0.34, 0.018 * S], [-hw * 0.86, 0.036 * S]
    ], L.guardThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.056 * S, L.bladeWBase * 1.12, 0.008 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.036 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.024 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matObsidian);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.005 * S, sz * (hw * 0.52));
            animGroup.add(riv);
        }
    }
    capGeo.dispose();
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.76, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.24, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.30 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.036 * S, 0.036 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.036 * S, 0.036 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.023 * S, 0)), 0.16);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.030 * S, 0.030 * S, 0.003 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.50), guardY + 0.004 * S, 0);
        bezel.rotation.x = Math.PI * 0.25;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const bladeBaseY = guardY + 0.050 * S;
    const bladeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.34),
        0.16
    );
    const bladeMesh = markNamedPart(makeMesh('weapon_obsidian_blade', bladeGeo, matObsidian));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineLen = L.bladeLen * 0.56;
    const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, spineLen, 0.016 * S, 0.004 * S, 2, 2.4, 0.58));
    const veinGeo = makeRoundedBox(0.006 * S, spineLen * 0.72, 0.007 * S, 0.002 * S, 2, 2.2, 0.52);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`blade_spine_rib_${sx > 0 ? 'l' : 'r'}`, spineRibGeo, matCore);
        rib.position.set(sx * (L.bladeThickX * 0.34), bladeBaseY + spineLen * 0.50, 0);
        animGroup.add(rib);

        const vein = makeMesh(`blade_magma_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matGem, false);
        vein.position.set(sx * (L.bladeThickX * 0.44), bladeBaseY + spineLen * 0.46, 0);
        animGroup.add(vein);
    }
    spineRibGeo.dispose();
    veinGeo.dispose();

    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.026 * S, 0.018 * S], [0.018 * S, 0.052 * S], [0, 0.036 * S]
    ], L.bladeThickX * 0.68, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const spur = makeMesh(`blade_shoulder_spur_${sz > 0 ? 'f' : 'b'}`, spurGeo, matObsidian);
        spur.position.set(0, bladeBaseY + L.bladeLen * 0.12, sz * (L.bladeWBase * 0.44));
        if (sz < 0) spur.rotation.y = Math.PI;
        animGroup.add(spur);
    }
    spurGeo.dispose();

    const collarY = gripRes.pommelBottomY - 0.006 * S;
    const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.016 * S, -0.016 * S], [0.022 * S, -0.004 * S],
        [0.020 * S, 0.014 * S], [0, 0.014 * S]
    ], 12), 0.12);
    const pommelCollar = markNamedPart(makeMesh('weapon_pommel_collar', pommelCollarGeo, matCore));
    pommelCollar.position.set(0, collarY, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const ringCenterY = collarY - 0.012 * S - L.rRing;
    const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, L.rRingTube, 8, 16), 0.14);
    const pommelRing = markNamedPart(makeMesh('weapon_pommel_ring', ringGeo, matGuard));
    pommelRing.position.set(0, ringCenterY, 0);
    pommelRing.rotation.y = Math.PI * 0.5;
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const ringLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRingTube * 2.2, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    const lugAngles = [0, Math.PI * 0.5, Math.PI];
    const lugTags = ['f', 'bot', 'b'];
    for (let i = 0; i < lugAngles.length; i++) {
        const ang = lugAngles[i];
        const lug = makeMesh(`pommel_ring_lug_${lugTags[i]}`, ringLugGeo, matCore);
        lug.position.set(0, ringCenterY - Math.sin(ang) * L.rRing, Math.cos(ang) * L.rRing);
        animGroup.add(lug);
    }
    ringLugGeo.dispose();

    if (hasRingTassel) {
        const knotY = ringCenterY - L.rRing - L.rRingTube * 0.6;
        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.4));
        const knot = makeMesh('tassel_knot', knotGeo, matGuard);
        knot.position.set(0, knotY, 0);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, knotY - 0.004 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -0.055 * S, -0.008 * S], [0.011 * S, -0.115 * S, -0.014 * S]
        ], [0.012 * S, 0.018 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}