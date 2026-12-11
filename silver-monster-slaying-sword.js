// Asset: silver_monster_slaying_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +/-Z edge)
// 5-Layer Silver Monster-Slayer: Forged Core, Faceted Sterling Blade, V-Swept Guard, Spiral Grip, Moonstone Core & Trophy Tassel

export const meta = {
    id: 'silver_monster_slaying_sword',
    name: 'Silver Monster-Slaying Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'silver', 'monster_slayer', 'hunter', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.08, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        hasWolfTrophy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Masterwork Silver Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, guardWidth: 0.34, hasWolfTrophy: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Initiate Hunter Sword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.70, guardWidth: 0.26, hasWolfTrophy: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Monster Claymore', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.08, guardWidth: 0.42, hasWolfTrophy: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Runeblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.94, guardWidth: 0.34, hasWolfTrophy: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Viper Guard Slayer', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.82, guardWidth: 0.42, hasWolfTrophy: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steel_hunter_longsword', 'wolf_medallion_amulet', 'alchemy_oil_vial', 'monster_hunter_ranger'],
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
    const bladeLength = clamp(options.bladeLength, 0.70, 1.08, 0.90);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.42, 0.34);
    const hasWolfTrophy = options.hasWolfTrophy !== undefined ? Boolean(options.hasWolfTrophy) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasWolfTrophy, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D4DEE8', guard: '#8A96A6', core: '#2E343E', grip: '#4B3626', tassel: '#385478', glow: '#4CC9F0' },
        epic: { blade: '#DCE6F2', guard: '#7D899E', core: '#242934', grip: '#3A2A2E', tassel: '#8C2D42', glow: '#00E5FF' },
        legendary: { blade: '#E8F0F8', guard: '#B8C4D4', core: '#2A303B', grip: '#4A3120', tassel: '#B83242', glow: '#38D9FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardThickX: 0.066 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.142 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.050 * S,
        ricassoH: 0.115 * S,
        hasWolfTrophy: hasWolfTrophy ? 1 : 0
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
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
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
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
            setDayEmissive(matByName.mat_wpn_gem, g, 0.30);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.75, 0.028 * S, L.rGrip * 2.95, 0.008 * S, 2, 2.5));
    const pommelCollar = markNamedPart(makeMesh('weapon_pommel_collar', pommelCollarGeo, matCore));
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.044 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const stud = makeMesh(`pommel_stud_${sz > 0 ? 'f' : 'b'}`, studGeo, matBlade);
        stud.position.set(0, gripRes.pommelBottomY + 0.026 * S, sz * (L.rGrip * 1.48));
        animGroup.add(stud);
    }

    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;

    const collarLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.036 * S, 0.095 * S, 0.010 * S, 2, 2.5));
    const collarLow = markNamedPart(makeMesh('guard_collar_low', collarLowGeo, matCore));
    collarLow.position.set(0, guardY - 0.030 * S, 0);
    animGroup.add(collarLow);
    collarLowGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.068 * S], [-hw * 0.68, -0.016 * S], [0, -0.044 * S],
        [hw * 0.68, -0.016 * S], [hw, 0.068 * S], [hw * 0.84, 0.090 * S],
        [hw * 0.36, 0.030 * S], [0, 0.052 * S], [-hw * 0.36, 0.030 * S], [-hw * 0.84, 0.090 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.046 * S, -0.034 * S], [0.046 * S, -0.034 * S], [0.062 * S, 0.008 * S],
        [0.042 * S, 0.050 * S], [-0.042 * S, 0.050 * S], [-0.062 * S, 0.008 * S]
    ], L.guardThickX + 0.014 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const escutcheon = markNamedPart(makeMesh('guard_escutcheon', escGeo, matCore));
    escutcheon.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(escutcheon);
    escGeo.dispose();

    const quillonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.046 * S, 0.044 * S, 0.011 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_quillon_${sz > 0 ? 'f' : 'b'}`, quillonCapGeo, matCore);
        cap.position.set(0, guardY + 0.074 * S, sz * (hw - 0.010 * S));
        cap.rotation.x = sz * -0.35;
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.016 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    quillonCapGeo.dispose();
    studGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, L.ricassoH, L.bladeWBase * 1.10, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.066 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, -0.046 * S], [0.022 * S, -0.040 * S], [0.026 * S, 0.036 * S], [-0.014 * S, 0.048 * S]
    ], L.guardThickX * 0.96, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const bolster = makeMesh(`ricasso_bolster_${sz > 0 ? 'f' : 'b'}`, bolsterGeo, matGuard);
        bolster.position.set(0, guardY + 0.068 * S, sz * (L.bladeWBase * 0.56));
        if (sz < 0) bolster.rotation.y = Math.PI;
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_wolf_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.22);
        ctx2d.lineTo(w * 0.38, h * 0.36);
        ctx2d.lineTo(w * 0.50, h * 0.30);
        ctx2d.lineTo(w * 0.62, h * 0.36);
        ctx2d.lineTo(w * 0.76, h * 0.22);
        ctx2d.lineTo(w * 0.72, h * 0.56);
        ctx2d.lineTo(w * 0.50, h * 0.84);
        ctx2d.lineTo(w * 0.28, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.36, h * 0.48);
        ctx2d.lineTo(w * 0.46, h * 0.53);
        ctx2d.lineTo(w * 0.38, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.64, h * 0.48);
        ctx2d.lineTo(w * 0.54, h * 0.53);
        ctx2d.lineTo(w * 0.62, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.030 * S, 0.006 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bezel.position.set(sx * (L.guardThickX * 0.5 + 0.009 * S), guardY + 0.008 * S, 0);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const bladeStartY = guardY + 0.075 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeStartY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.022 * S], [0.034 * S, 0.004 * S], [0.044 * S, 0.036 * S],
        [0.014 * S, 0.028 * S], [-0.012 * S, 0.018 * S]
    ], L.bladeThickX * 0.86, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.15);
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`blade_parry_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matGuard);
        lug.position.set(0, bladeStartY + L.bladeLen * 0.22, sz * (L.bladeWShoulder * 0.45));
        if (sz < 0) lug.rotation.y = Math.PI;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    if (hasWolfTrophy) {
        const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.012 * S, -0.014 * S], [0.046 * S, 0.056 * S], [0.022 * S, 0.068 * S], [-0.018 * S, 0.014 * S]
        ], L.guardThickX * 0.58, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        for (const sz of [-1, 1]) {
            const spur = makeMesh(`guard_fang_spur_${sz > 0 ? 'f' : 'b'}`, spurGeo, matBlade);
            spur.position.set(0, guardY + 0.056 * S, sz * (hw * 0.68));
            if (sz < 0) spur.rotation.y = Math.PI;
            animGroup.add(spur);
        }
        spurGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.015 * S, -0.142 * S, -0.018 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}