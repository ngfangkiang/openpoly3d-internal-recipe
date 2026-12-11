// Asset: iron_broadsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'iron_broadsword',
    name: 'Iron Broadsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'broadsword', 'iron', 'medieval', 'knight', 'blacksmith', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.38, step: 0.04 },
        hasSideRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Broadsword', values: { rarity: 'common', accentColor: '', bladeLength: 0.78, guardWidth: 0.28, hasSideRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Shortsword', values: { rarity: 'common', accentColor: '', bladeLength: 0.62, guardWidth: 0.22, hasSideRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Tempered Bastard Sword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.96, guardWidth: 0.38, hasSideRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Broadsword', values: { rarity: 'epic', accentColor: '#FF6B00', bladeLength: 0.82, guardWidth: 0.30, hasSideRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Garrison Blade', values: { rarity: 'rare', accentColor: '#2F81F7', bladeLength: 0.72, guardWidth: 0.34, hasSideRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iron_heater_shield', 'medieval_footman_helmet', 'blacksmith_anvil_forge', 'leather_weapon_rack'],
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

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.62, 0.96, 0.78);
    const guardWidth = clamp(options.guardWidth, 0.22, 0.38, 0.28);
    const hasSideRings = options.hasSideRings !== undefined ? Boolean(options.hasSideRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasSideRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#A8B3BE', guard: '#4F5762', core: '#323841', brass: '#B8914A', grip: '#5A3A22', tassel: '#8E3538', glow: '#FF9E2C' },
        rare: { blade: '#C2CDD9', guard: '#5D6A7B', core: '#2A313D', brass: '#D4A24C', grip: '#4A3121', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B6C0CC', guard: '#3B3F4A', core: '#23262E', brass: '#C97B36', grip: '#3D271E', tassel: '#C93B4B', glow: '#FF6B00' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.088 * S,
        guardThickX: 0.064 * S,
        ricassoH: 0.105 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.138 * S,
        bladeWShoulder: 0.156 * S,
        bladeThickX: 0.048 * S,
        rRivet: 0.011 * S,
        rSideRing: 0.044 * S,
        rPommelRing: 0.020 * S,
        hasSideRings
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle' });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle' });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80 });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.25);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.036 * S, 0.012 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]
    ], 12));
    const pommelCollar = markNamedPart(makeMesh('pommel_collar', pommelCollarGeo, matBrass));
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.056 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const peenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0.004 * S], [0.014 * S, 0.018 * S], [0, 0.022 * S]
    ], 10));
    const peenNut = markNamedPart(makeMesh('pommel_peen_nut', peenGeo, matBrass));
    peenNut.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    peenNut.rotation.x = Math.PI;
    animGroup.add(peenNut);
    peenGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.020 * S, 0.010 * S], [0, 0.013 * S]
    ], 10));
    for (const sx of [-1, 1]) {
        const pBoss = makeMesh(`pommel_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
        pBoss.position.set(sx * 0.032 * S, gripRes.pommelBottomY + 0.028 * S, 0);
        pBoss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(pBoss);
    }
    bossGeo.dispose();

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.012 * S], [-hw * 0.86, -0.024 * S], [-hw * 0.36, -0.032 * S], [0, -0.042 * S],
        [hw * 0.36, -0.032 * S], [hw * 0.86, -0.024 * S], [hw, 0.012 * S],
        [hw * 0.88, 0.038 * S], [hw * 0.34, 0.030 * S], [0, 0.052 * S],
        [-hw * 0.34, 0.030 * S], [-hw * 0.88, 0.038 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.058 * S, 0.044 * S, 0.013 * S, 2, 2.5));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.12, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'f' : 'b';
        const cap = makeMesh(`quillon_cap_${tagZ}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.008 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);

        const band = makeMesh(`quillon_band_${tagZ}`, bandGeo, matBrass);
        band.position.set(0, guardY + 0.004 * S, sz * (hw * 0.62));
        animGroup.add(band);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${tagZ}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.005 * S, sz * (hw * 0.38));
            animGroup.add(riv);
        }
    }
    capGeo.dispose();
    bandGeo.dispose();
    rivetGeo.dispose();

    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.18, 0.072 * S, 0.088 * S, 0.014 * S, 2, 2.5));
    const escutcheon = markNamedPart(makeMesh('guard_escutcheon', escutcheonGeo, matCore));
    escutcheon.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(escutcheon);
    escutcheonGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.030 * S, 0.006 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.guardThickX * 0.59), guardY + 0.004 * S, 0);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const ricassoY = guardY + 0.072 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.82, L.ricassoH, L.bladeWBase * 1.08, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.94, 0.022 * S, L.bladeWBase * 1.16, 0.008 * S, 2, 2.4));
    const ricassoCollarBot = makeMesh('ricasso_collar_bot', collarGeo, matGuard);
    ricassoCollarBot.position.set(0, ricassoY - L.ricassoH * 0.36, 0);
    animGroup.add(ricassoCollarBot);
    const ricassoCollarTop = makeMesh('ricasso_collar_top', collarGeo, matBrass);
    ricassoCollarTop.position.set(0, ricassoY + L.ricassoH * 0.42, 0);
    animGroup.add(ricassoCollarTop);
    collarGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.46);
        ctx2d.lineTo(w * 0.64, h * 0.84);
        ctx2d.lineTo(w * 0.36, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.50, w * 0.13, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.34 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bladeStartY = guardY + 0.088 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, bladeStartY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, 0], [0.036 * S, 0], [0.020 * S, 0.16 * S], [0, 0.21 * S], [-0.020 * S, 0.16 * S]
    ], 0.016 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const bolster = makeMesh(`blade_bolster_${sx > 0 ? 'l' : 'r'}`, bolsterGeo, matGuard);
        bolster.position.set(sx * (L.bladeThickX * 0.38), bladeStartY + 0.018 * S, 0);
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    if (L.hasSideRings) {
        const sideRingGeo = new THREE.TorusGeometry(L.rSideRing, 0.010 * S, 8, 16);
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.028 * S, 0.006 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const tagX = sx > 0 ? 'l' : 'r';
            const sRing = markNamedPart(makeMesh(`guard_side_ring_${tagX}`, sideRingGeo, matGuard));
            sRing.position.set(sx * (L.guardThickX * 0.52 + L.rSideRing * 0.56), guardY + 0.006 * S, 0);
            sRing.rotation.x = Math.PI * 0.5;
            animGroup.add(sRing);

            for (const sz of [-1, 1]) {
                const rClamp = makeMesh(`side_ring_clamp_${tagX}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBrass);
                rClamp.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (L.rSideRing * 0.85));
                animGroup.add(rClamp);
            }
        }
        sideRingGeo.dispose();
        clampGeo.dispose();

        const pomRingGeo = new THREE.TorusGeometry(L.rPommelRing, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', pomRingGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.018 * S, 0);
        animGroup.add(pommelRing);
        pomRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.024 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -0.065 * S, -0.009 * S], [0.012 * S, -0.135 * S, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.088 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}