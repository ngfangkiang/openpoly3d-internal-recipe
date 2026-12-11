// Asset: crystal_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Hero Crystal Dagger: forged tang, faceted crystal blade, swept filigree guard, spiral grip, core_pivot gem & skinned tassel

export const meta = {
    id: 'crystal_dagger',
    name: 'Arcane Crystal Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'crystal', 'arcane', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.03 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.19, min: 0.15, max: 0.25, step: 0.02 },
        crystalCluster: { type: 'select', group: 'structure', default: 'spurs', options: ['none', 'spurs', 'crowned'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amethyst Shard Dagger', values: { rarity: 'epic', accentColor: '', bladeLength: 0.34, guardWidth: 0.19, crystalCluster: 'spurs', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sleek Frost Dirk', values: { rarity: 'rare', accentColor: '', bladeLength: 0.26, guardWidth: 0.15, crystalCluster: 'none', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Prism Kris', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.44, guardWidth: 0.25, crystalCluster: 'crowned', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Nightfang', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.36, guardWidth: 0.20, crystalCluster: 'crowned', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Relic Stiletto', values: { rarity: 'legendary', accentColor: '#FF3B6B', bladeLength: 0.31, guardWidth: 0.23, crystalCluster: 'spurs', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crystal_spell_staff', 'amethyst_buckler_shield', 'arcane_crystal_potion', 'shadow_elf_assassin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeRecessedPanel, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.26, 0.44, 0.34);
    const guardWidth = clamp(options.guardWidth, 0.15, 0.25, 0.19);
    const crystalCluster = pick(options.crystalCluster, ['none', 'spurs', 'crowned'], 'spurs');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, crystalCluster, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#5CC8FF', guard: '#B8C4D0', core: '#2C3340', grip: '#3D354B', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { crystal: '#8E6CFF', guard: '#C6B8D6', core: '#262436', grip: '#422B4A', tassel: '#A348D6', glow: '#C47BFF' },
        legendary: { crystal: '#4EE6C8', guard: '#D4A24C', core: '#2A2F3A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);
    const crystalHex = accentColor ? glowHex : pal.crystal;

    const L = strictLayout({
        S,
        gripLen: 0.145 * S,
        rGrip: 0.020 * S,
        guardW: guardWidth * S,
        guardH: 0.056 * S,
        guardThickX: 0.050 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.092 * S,
        bladeWShoulder: 0.114 * S,
        bladeThickX: 0.038 * S,
        rCoreGem: 0.026 * S,
        rRivet: 0.008 * S,
        rPommelRing: 0.017 * S
    });

    const matCrystal = makeMat('mat_dg_crystal', 'primary_surface', {
        color: crystalHex, roughness: 0.12, metalness: 0.18, hdrMetalness: 0.36,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.18 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0, nightEmissive: glowHex, nightEmissiveIntensity: 0.18, nightUseAccent: true
    });
    const matGuard = makeMat('mat_dg_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset === 'none' ? 'none' : 'subtle'
    });
    const matCore = makeMat('mat_dg_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_dg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_dg_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_dg_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        const c = (typeof applied.accentColor === 'string' && applied.accentColor.trim()) ? g : p.crystal;
        if (matByName.mat_dg_crystal) {
            matByName.mat_dg_crystal.color.set(c);
            setDayEmissive(matByName.mat_dg_crystal, g, 0.0);
            setNightEmissive(matByName.mat_dg_crystal, g, 0.18);
        }
        if (matByName.mat_dg_guard) matByName.mat_dg_guard.color.set(p.guard);
        if (matByName.mat_dg_core) matByName.mat_dg_core.color.set(p.core);
        if (matByName.mat_dg_grip) matByName.mat_dg_grip.color.set(p.grip);
        if (matByName.mat_dg_tassel) matByName.mat_dg_tassel.color.set(p.tassel);
        if (matByName.mat_dg_gem) {
            matByName.mat_dg_gem.color.set(g);
            setDayEmissive(matByName.mat_dg_gem, g, 0.35);
            setNightEmissive(matByName.mat_dg_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.008 * S, 0], [0.008 * S, 0], [0.005 * S, -0.032 * S], [0, -0.040 * S], [-0.005 * S, -0.032 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const prong = makeMesh(`pommel_claw_${i + 1}`, prongGeo, matGuard);
        prong.position.set(Math.cos(ang) * 0.019 * S, gripRes.pommelBottomY + 0.034 * S, Math.sin(ang) * 0.019 * S);
        prong.rotation.y = -ang;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const collarY = gripRes.topY + 0.004 * S;
    const collarGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rGrip * 1.18, -0.012 * S], [L.rGrip * 1.48, 0.0],
        [L.rGrip * 1.38, 0.014 * S], [L.rGrip * 1.10, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('dagger_ferrule_collar', collarGeo, matGuard));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.026 * S], [-hw * 0.72, -0.016 * S], [-hw * 0.34, -0.024 * S],
        [0, -0.032 * S], [hw * 0.34, -0.024 * S], [hw * 0.72, -0.016 * S],
        [hw, 0.026 * S], [hw * 0.88, 0.044 * S], [hw * 0.42, 0.022 * S],
        [0, 0.040 * S], [-hw * 0.42, 0.022 * S], [-hw * 0.88, 0.044 * S]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('dagger_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ricassoY = guardY + 0.048 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.072 * S, L.bladeWBase * 1.14, 0.010 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('dagger_ricasso_housing', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.034 * S, 0.032 * S, 0.008 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.026 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.004 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    capGeo.dispose();
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_dg_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.30, clipCircle: true });

    mountSurfaceDecal('dagger_ricasso_crest_l', ricasso, crestMat, [0.048 * S, 0.048 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('dagger_ricasso_crest_r', ricasso, crestMat, [0.048 * S, 0.048 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rCoreGem * 1.24, -0.008 * S], [L.rCoreGem * 1.12, 0.006 * S],
        [L.rCoreGem * 0.84, 0.008 * S], [0, 0.008 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.44), guardY + 0.004 * S, 0);
        bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)), 0.16);
    coreGemGeo.scale(1.18, 1.28, 0.92);
    corePivot.add(makeMesh('dagger_core_gem', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const bladeBaseY = ricassoY + 0.024 * S;
    const bladeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.34),
        0.18
    );
    const bladeMesh = markNamedPart(makeMesh('dagger_crystal_blade', bladeGeo, matCrystal));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const tangLen = L.bladeLen * 0.54;
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.62, tangLen, L.bladeWBase * 0.36, 0.006 * S, 2, 2.4));
    const tangMesh = makeMesh('dagger_inner_tang', tangGeo, matCore);
    tangMesh.position.set(0, bladeBaseY + tangLen * 0.46, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const fullerH = L.bladeLen * 0.44;
    for (const sx of [-1, 1]) {
        const fullerGeo = makeRecessedPanel(0.010 * S, fullerH, L.bladeWBase * 0.28, 0.005 * S, 0.004 * S, 0.002 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const fuller = makeMesh(`dagger_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.36), bladeBaseY + fullerH * 0.56, 0);
        animGroup.add(fuller);
        fullerGeo.dispose();

        const veinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)), 0.15);
        veinGeo.scale(0.38, fullerH * 0.34 / (0.012 * S), 0.56);
        const vein = makeMesh(`dagger_arcane_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matGem, false);
        vein.position.set(sx * (L.bladeThickX * 0.40), bladeBaseY + fullerH * 0.56, 0);
        animGroup.add(vein);
        veinGeo.dispose();
    }

    const toothGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
        [0, 0], [0.032 * S, 0.010 * S], [0.044 * S, 0.068 * S], [0.018 * S, 0.095 * S], [0, 0.072 * S]
    ], L.bladeThickX * 0.72, 0.004 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 })), 0.16);
    for (const sz of [-1, 1]) {
        const tooth = makeMesh(`blade_shoulder_facet_${sz > 0 ? 'f' : 'b'}`, toothGeo, matCrystal);
        tooth.position.set(0, bladeBaseY + 0.008 * S, sz * (L.bladeWBase * 0.36));
        if (sz < 0) tooth.rotation.y = Math.PI;
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    if (crystalCluster === 'spurs' || crystalCluster === 'crowned') {
        const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
            [-0.012 * S, 0], [0.016 * S, 0], [0.024 * S, 0.056 * S], [0.006 * S, 0.088 * S], [-0.014 * S, 0.046 * S]
        ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 })), 0.18);
        for (const sz of [-1, 1]) {
            const spur = makeMesh(`guard_crystal_spur_${sz > 0 ? 'f' : 'b'}`, spurGeo, matCrystal);
            spur.position.set(0, guardY + 0.028 * S, sz * (hw * 0.68));
            spur.rotation.x = sz * (sz > 0 ? 0.34 : 0.42);
            if (sz < 0) spur.rotation.y = Math.PI;
            animGroup.add(spur);
        }
        spurGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('dagger_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.014 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('dagger_pommel_tassel', [
            [0, 0, 0], [0.006 * S, -0.058 * S, -0.008 * S], [0.012 * S, -0.122 * S, -0.014 * S]
        ], [0.013 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    if (crystalCluster === 'crowned') {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, bladeBaseY + L.bladeLen * 0.36, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
        }));
        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.16);
        moteGeo.scale(0.65, 1.55, 0.65);
        for (const side of [-1, 1]) {
            const mote = makeMesh(`orbital_crystal_mote_${side > 0 ? 'f' : 'b'}`, moteGeo, matGem, false);
            mote.position.set(side * 0.022 * S, side * 0.012 * S, side * (L.bladeWShoulder * 0.84));
            mote.rotation.z = side * 0.28;
            mote.userData.allowFloat = true;
            ringPivot.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}