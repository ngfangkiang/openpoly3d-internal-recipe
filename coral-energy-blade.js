// Asset: coral_energy_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'coral_energy_blade',
    name: 'Coral Energy Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'energy_blade', 'coral', 'aquatic', 'underwater', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.68, max: 1.10, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.46, step: 0.04 },
        coralCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Reef Sovereign', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, guardWidth: 0.36, coralCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tidecutter Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.68, guardWidth: 0.26, coralCrest: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Leviathan Reef Claymore', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.10, guardWidth: 0.46, coralCrest: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Biolume Blade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.96, guardWidth: 0.38, coralCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Pearl Sabre', values: { rarity: 'epic', accentColor: '#FF5E7E', bladeLength: 0.80, guardWidth: 0.42, coralCrest: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_tide_shield', 'coral_reef_guardian', 'nautilus_plasma_staff', 'bioluminescent_pearl_potion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.10, 0.90);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.46, 0.36);
    const coralCrest = options.coralCrest !== undefined ? Boolean(options.coralCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, coralCrest, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: {
            blade: '#C8DCE4', guard: '#8CA8B8', coral: '#E27D78', core: '#263544',
            grip: '#2F4A48', tassel: '#2C8C99', pearl: '#EDF7FA', glow: '#00E5FF'
        },
        epic: {
            blade: '#C6C2DC', guard: '#7E649E', coral: '#D95D8C', core: '#202438',
            grip: '#342A44', tassel: '#9A48B8', pearl: '#F6E8FA', glow: '#38F2FF'
        },
        legendary: {
            blade: '#DCE8EC', guard: '#D4A24C', coral: '#F07167', core: '#24313C',
            grip: '#4B3629', tassel: '#1F9D8B', pearl: '#FFF4E6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.10 * S,
        guardThickX: 0.066 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.178 * S,
        bladeThickX: 0.052 * S,
        rCore: 0.042 * S,
        rRing: 0.056 * S,
        rRivet: 0.012 * S,
        rPearl: 0.016 * S,
        coralCrest
    });

    const matBlade = makeMat('mat_coral_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGuard = makeMat('mat_coral_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCoral = makeMat('mat_coral_shell', 'stone_mineral', {
        color: pal.coral, roughness: 0.84, metalness: 0.02, microKind: 'stone'
    });
    const matCore = makeMat('mat_coral_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_coral_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_coral_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPearl = makeMat('mat_coral_pearl', 'glass_clear', {
        color: pal.pearl, roughness: 0.12, metalness: 0.25
    });
    const matEnergy = makeMat('mat_coral_energy', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matEnergy, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coral_blade) matByName.mat_coral_blade.color.set(p.blade);
        if (matByName.mat_coral_guard) matByName.mat_coral_guard.color.set(p.guard);
        if (matByName.mat_coral_shell) matByName.mat_coral_shell.color.set(p.coral);
        if (matByName.mat_coral_core) matByName.mat_coral_core.color.set(p.core);
        if (matByName.mat_coral_grip) matByName.mat_coral_grip.color.set(p.grip);
        if (matByName.mat_coral_tassel) matByName.mat_coral_tassel.color.set(p.tassel);
        if (matByName.mat_coral_pearl) matByName.mat_coral_pearl.color.set(p.pearl);
        if (matByName.mat_coral_energy) {
            matByName.mat_coral_energy.color.set(g);
            setDayEmissive(matByName.mat_coral_energy, g, 0.42);
            setNightEmissive(matByName.mat_coral_energy, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matEnergy }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'coral_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.072 * S, 0.012 * S, 2, 2.5));
    const pommelCrown = markNamedPart(makeMesh('pommel_coral_crown', pommelCrownGeo, matCoral));
    pommelCrown.position.set(0, gripRes.pommelBottomY + 0.024 * S, 0);
    animGroup.add(pommelCrown);
    pommelCrownGeo.dispose();

    const guardY = gripRes.topY + 0.026 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.034 * S], [-hw * 0.68, -0.026 * S], [0, -0.048 * S],
        [hw * 0.68, -0.026 * S], [hw, 0.034 * S], [hw * 0.88, 0.068 * S],
        [hw * 0.36, 0.038 * S], [0, 0.062 * S], [-hw * 0.36, 0.038 * S], [-hw * 0.88, 0.068 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const guardCoralCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.72, 0.018 * S], [-hw * 0.42, -0.020 * S], [0, -0.034 * S],
        [hw * 0.42, -0.020 * S], [hw * 0.72, 0.018 * S], [hw * 0.56, 0.042 * S],
        [0, 0.046 * S], [-hw * 0.56, 0.042 * S]
    ], L.guardThickX + 0.014 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const guardCoralCollar = markNamedPart(makeMesh('guard_coral_trim', guardCoralCollarGeo, matCoral));
    guardCoralCollar.position.set(0, guardY - 0.004 * S, 0);
    animGroup.add(guardCoralCollar);
    guardCoralCollarGeo.dispose();

    const ricassoY = guardY + 0.068 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.11 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.050 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.036 * S, sz * (hw - 0.012 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_pearl_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matPearl);
            riv.position.set(sx * (L.guardThickX * 0.56), guardY + 0.008 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    capGeo.dispose();
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_coral_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.5, h * 0.22);
        ctx2d.moveTo(w * 0.5, h * 0.58);
        ctx2d.lineTo(w * 0.24, h * 0.34);
        ctx2d.moveTo(w * 0.5, h * 0.52);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.coral;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.22, w * 0.08, 0, Math.PI * 2);
        ctx2d.arc(w * 0.24, h * 0.34, w * 0.06, 0, Math.PI * 2);
        ctx2d.arc(w * 0.76, h * 0.30, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.28 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matEnergy, false));
    gemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const haloRingGeo = new THREE.TorusGeometry(L.rRing, 0.006 * S, 6, 18);
    haloRingGeo.rotateY(Math.PI * 0.5);
    ringPivot.add(makeMesh('weapon_core_ring', haloRingGeo, matGuard, false));
    haloRingGeo.dispose();

    const bladeBaseY = guardY + 0.08 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matEnergy }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'coral_hero_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const calyxY = bladeBaseY + 0.058 * S;
    const calyxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.58, -0.014 * S], [L.bladeWBase * 0.58, -0.014 * S],
        [L.bladeWBase * 0.66, 0.036 * S], [L.bladeWBase * 0.24, 0.072 * S],
        [0, 0.034 * S], [-L.bladeWBase * 0.28, 0.084 * S], [-L.bladeWBase * 0.68, 0.044 * S]
    ], L.bladeThickX + 0.016 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const calyxMesh = markNamedPart(makeMesh('blade_coral_calyx', calyxGeo, matCoral));
    calyxMesh.position.set(0, calyxY, 0);
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    for (const sx of [-1, 1]) {
        const conduitGeo = makeTaperedTube([
            [sx * (L.bladeThickX * 0.44), bladeBaseY + 0.04 * S, 0],
            [sx * (L.bladeThickX * 0.40), bladeBaseY + L.bladeLen * 0.34, 0.010 * S],
            [sx * (L.bladeThickX * 0.34), bladeBaseY + L.bladeLen * 0.66, -0.006 * S]
        ], [0.009 * S, 0.007 * S, 0.004 * S], 12, 6);
        const conduit = makeMesh(`blade_energy_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matEnergy, false);
        animGroup.add(conduit);
        conduitGeo.dispose();
    }

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.70, 0.068 * S, 0.028 * S, 0.008 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const prong = makeMesh(`blade_emitter_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matGuard);
        prong.position.set(0, ricassoY + 0.048 * S, sz * (L.bladeWBase * 0.56));
        animGroup.add(prong);
    }
    prongGeo.dispose();

    if (L.coralCrest) {
        const branchFwdGeo = makeTaperedTube([
            [0, guardY + 0.024 * S, hw * 0.78],
            [0.010 * S, guardY + 0.115 * S, hw * 0.98],
            [-0.006 * S, guardY + 0.215 * S, hw * 0.84]
        ], [0.022 * S, 0.015 * S, 0.007 * S], 10, 7);
        animGroup.add(markNamedPart(makeMesh('coral_guard_branch_fwd', branchFwdGeo, matCoral)));
        branchFwdGeo.dispose();

        const branchAftGeo = makeTaperedTube([
            [0, guardY + 0.024 * S, -hw * 0.78],
            [-0.010 * S, guardY + 0.095 * S, -hw * 0.96],
            [0.006 * S, guardY + 0.165 * S, -hw * 0.80]
        ], [0.020 * S, 0.013 * S, 0.006 * S], 10, 7);
        animGroup.add(markNamedPart(makeMesh('coral_guard_branch_aft', branchAftGeo, matCoral)));
        branchAftGeo.dispose();

        const polypGeo = new THREE.SphereGeometry(L.rPearl * 0.78, 8, 6);
        const polypFwd = makeMesh('coral_branch_polyp_fwd', polypGeo, matEnergy, false);
        polypFwd.position.set(-0.006 * S, guardY + 0.215 * S, hw * 0.84);
        animGroup.add(polypFwd);
        const polypAft = makeMesh('coral_branch_polyp_aft', polypGeo, matEnergy, false);
        polypAft.position.set(0.006 * S, guardY + 0.165 * S, -hw * 0.80);
        animGroup.add(polypAft);

        const finSpecs = [
            { frac: 0.26, h: 0.095 * S, outZ: 0.056 * S },
            { frac: 0.46, h: 0.082 * S, outZ: 0.048 * S },
            { frac: 0.64, h: 0.068 * S, outZ: 0.038 * S }
        ];
        for (const [idx, fin] of finSpecs.entries()) {
            const fy = bladeBaseY + L.bladeLen * fin.frac;
            const edgeZ = -L.bladeWShoulder * (0.48 - fin.frac * 0.12);
            const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0.014 * S, -fin.h * 0.45], [0.014 * S, fin.h * 0.42],
                [-fin.outZ, fin.h * 0.72], [-fin.outZ * 0.62, -fin.h * 0.20]
            ], L.bladeThickX * 0.56, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.12);
            const finMesh = makeMesh(`coral_blade_spine_${idx + 1}`, finGeo, matCoral);
            finMesh.position.set(0, fy, edgeZ);
            animGroup.add(finMesh);
            finGeo.dispose();

            const nodePearl = makeMesh(`coral_spine_node_${idx + 1}`, polypGeo, matEnergy, false);
            nodePearl.position.set(0, fy + fin.h * 0.12, edgeZ - fin.outZ * 0.36);
            animGroup.add(nodePearl);
        }
        polypGeo.dispose();
    }

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const pearlBeadGeo = new THREE.SphereGeometry(L.rPearl, 8, 6);
    const pommelPearl = makeMesh('weapon_pommel_pearl', pearlBeadGeo, matPearl);
    pommelPearl.position.set(0, gripRes.pommelBottomY - 0.022 * S, 0);
    animGroup.add(pommelPearl);
    pearlBeadGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.020 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_kelp_tassel', [
        [0, 0, 0], [0.010 * S, -0.072 * S, -0.012 * S], [0.016 * S, -0.145 * S, -0.018 * S]
    ], [0.017 * S, 0.026 * S, 0.009 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}