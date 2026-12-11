// Asset: crystal_longsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-layer crystalline hero longsword with faceted diamond core, rotating energy heart, and toggleable crystal wing spurs + skinned tassel.

export const meta = {
    id: 'crystal_longsword',
    name: 'Crystal Longsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'longsword', 'crystal', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.06, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        crystalSpurs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aether Crystal Longsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.34, crystalSpurs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quartz Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.68, guardWidth: 0.26, crystalSpurs: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Prismatic Greatsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.06, guardWidth: 0.44, crystalSpurs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Shardblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.92, guardWidth: 0.34, crystalSpurs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sentinel Bastard Sword', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.80, guardWidth: 0.42, crystalSpurs: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crystal_aegis_shield', 'arcane_crystal_staff', 'crystal_knight_hero', 'crystal_relic_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeDiamondBlade, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.06, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.44, 0.34);
    const crystalSpurs = options.crystalSpurs !== undefined ? Boolean(options.crystalSpurs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, crystalSpurs, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#86E8FF', crystalDeep: '#2C7AB8', frame: '#B8C4D0', core: '#2E3646', grip: '#4A3628', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { crystal: '#C99EFF', crystalDeep: '#693FA0', frame: '#AAB2C4', core: '#252438', grip: '#3A2838', tassel: '#9B5DE5', glow: '#D47AFF' },
        legendary: { crystal: '#9AF2FF', crystalDeep: '#3292C6', frame: '#D4A24C', core: '#2B313D', grip: '#5A3A22', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.096 * S,
        guardThickX: 0.068 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.142 * S,
        bladeWShoulder: 0.172 * S,
        bladeThickX: 0.052 * S,
        rRivet: 0.011 * S,
        rCore: 0.038 * S,
        rPommelRing: 0.022 * S
    });

    const matBlade = makeMat('mat_crys_blade', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.22, hdrMetalness: 0.36,
        clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matDeep = makeMat('mat_crys_deep', 'stone_mineral', {
        color: pal.crystalDeep, roughness: 0.18, metalness: 0.16, hdrMetalness: 0.28,
        clearcoat: 0.50, clearcoatRoughness: 0.16
    });
    const matFrame = makeMat('mat_crys_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_crys_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_crys_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_crys_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_crys_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crys_blade) matByName.mat_crys_blade.color.set(p.crystal);
        if (matByName.mat_crys_deep) matByName.mat_crys_deep.color.set(p.crystalDeep);
        if (matByName.mat_crys_frame) matByName.mat_crys_frame.color.set(p.frame);
        if (matByName.mat_crys_core) matByName.mat_crys_core.color.set(p.core);
        if (matByName.mat_crys_grip) matByName.mat_crys_grip.color.set(p.grip);
        if (matByName.mat_crys_tassel) matByName.mat_crys_tassel.color.set(p.tassel);
        if (matByName.mat_crys_gem) {
            matByName.mat_crys_gem.color.set(g);
            setDayEmissive(matByName.mat_crys_gem, g, 0.36);
            setNightEmissive(matByName.mat_crys_gem, g, 1.45);
        }
    });

    // 1. Ergonomic wrapped grip + crystal pommel counterweight
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matFrame, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), 0.14);
    pommelShardGeo.scale(0.85, 1.55, 0.95);
    const pommelShard = markNamedPart(makeMesh('weapon_pommel_crystal', pommelShardGeo, matDeep));
    pommelShard.position.set(0, gripRes.pommelBottomY - 0.018 * S, 0);
    animGroup.add(pommelShard);
    pommelShardGeo.dispose();

    // 2. Oversized sculpted winged crossguard + ricasso housing
    const guardY = gripRes.topY + 0.026 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.036 * S], [-hw * 0.68, -0.026 * S], [0, -0.044 * S],
        [hw * 0.68, -0.026 * S], [hw, 0.036 * S], [hw * 0.84, 0.064 * S],
        [hw * 0.34, 0.034 * S], [0, 0.056 * S], [-hw * 0.34, 0.034 * S], [-hw * 0.84, 0.064 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matFrame));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.115 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.068 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const quillonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.046 * S, 0.046 * S, 0.011 * S, 2, 2.5));
    const quillonTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.14);
    quillonTipGeo.scale(0.82, 0.90, 1.55);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.94, 0.054 * S, 0.034 * S, 0.008 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const cap = makeMesh(`guard_quillon_cap_${tag}`, quillonCapGeo, matCore);
        cap.position.set(0, guardY + 0.038 * S, sz * (hw - 0.012 * S));
        animGroup.add(cap);

        const tip = makeMesh(`guard_crystal_tip_${tag}`, quillonTipGeo, matDeep);
        tip.position.set(0, guardY + 0.044 * S, sz * (hw + 0.018 * S));
        tip.rotation.x = sz * -0.22;
        animGroup.add(tip);

        const clampMesh = makeMesh(`ricasso_clamp_${tag}`, clampGeo, matFrame);
        clampMesh.position.set(0, guardY + 0.072 * S, sz * (L.bladeWBase * 0.56));
        animGroup.add(clampMesh);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${tag}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    quillonCapGeo.dispose();
    quillonTipGeo.dispose();
    clampGeo.dispose();
    rivetGeo.dispose();

    // Asymmetric arcane focus clasp on +Z/+X shoulder
    const asymGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), 0.12);
    asymGeo.scale(0.75, 1.35, 0.85);
    const asymPin = makeMesh('ricasso_asymm_crystal', asymGeo, matGem, false);
    asymPin.position.set(L.guardThickX * 0.44, guardY + 0.105 * S, L.bladeWBase * 0.44);
    asymPin.rotation.z = -0.24;
    animGroup.add(asymPin);
    asymGeo.dispose();

    // 256px crystal heraldry decal on both +X and -X faces of ricasso
    const crestMat = makeCanvasDecal('mat_crys_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.frame;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.crystalDeep;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.82, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.18, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.68, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.lineTo(w * 0.32, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.072 * S, 0.072 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.072 * S, 0.072 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 3. Rotating arcane crystal core under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    gemGeo.scale(1.05, 1.25, 0.92);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelRingGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.TorusGeometry(L.rCore * 1.18, 0.0065 * S, 4, 8)), 0.12);
    const bezelRing = makeMesh('weapon_core_ring', bezelRingGeo, matFrame);
    bezelRing.rotation.y = Math.PI * 0.5;
    corePivot.add(bezelRing);
    bezelRingGeo.dispose();

    // 4. Layered crystalline hero blade + inner prism spine + shoulder chevrons
    const bladeBaseY = guardY + 0.078 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const spineGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.bladeLen * 0.78, L.bladeWBase * 0.44, L.bladeWShoulder * 0.36, L.bladeThickX * 1.12, 0.22),
        0.16
    );
    const spineMesh = markNamedPart(makeMesh('blade_crystal_spine', spineGeo, matDeep));
    spineMesh.position.set(0, bladeBaseY + 0.03 * S, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.052 * S, 0.022 * S], [0.028 * S, 0.125 * S], [0, 0.095 * S]
    ], L.bladeThickX * 0.82, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const chev = makeMesh(`blade_shoulder_facet_${sz > 0 ? 'f' : 'b'}`, chevGeo, matDeep);
        chev.position.set(0, bladeBaseY + 0.015 * S, sz * (L.bladeWBase * 0.36));
        if (sz < 0) chev.rotation.y = Math.PI;
        animGroup.add(chev);
    }
    chevGeo.dispose();

    // 5. Toggleable structure: faceted crystal wing spurs + skinned pommel tassel
    if (crystalSpurs) {
        const mainSpurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.015 * S], [0.098 * S, 0.052 * S], [0.072 * S, 0.135 * S], [0.010 * S, 0.072 * S]
        ], L.guardThickX * 0.56, 0.009 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
        const upperSpurGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), 0.15);
        upperSpurGeo.scale(0.68, 2.05, 0.85);
        const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.68, 0.044 * S, 0.032 * S, 0.008 * S, 2, 2.5));

        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const spur = markNamedPart(makeMesh(`crystal_wing_spur_${tag}`, mainSpurGeo, matBlade));
            spur.position.set(0, guardY + 0.048 * S, sz * (L.bladeWBase * 0.48));
            if (sz < 0) spur.rotation.y = Math.PI;
            animGroup.add(spur);

            const upper = makeMesh(`crystal_upper_shard_${tag}`, upperSpurGeo, matDeep);
            upper.position.set(0, guardY + 0.155 * S, sz * (L.bladeWBase * 0.72));
            upper.rotation.x = sz * 0.28;
            animGroup.add(upper);

            const claw = makeMesh(`spur_claw_${tag}`, clawGeo, matFrame);
            claw.position.set(0, guardY + 0.056 * S, sz * (L.bladeWBase * 0.64));
            claw.rotation.x = sz * 0.35;
            animGroup.add(claw);
        }
        mainSpurGeo.dispose();
        upperSpurGeo.dispose();
        clawGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matFrame);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.048 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.056 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.14);
        const bead = makeMesh('tassel_crystal_bead', beadGeo, matGem, false);
        bead.position.set(...tassel.tipLocalPos);
        tassel.tipBone.add(bead);
        beadGeo.dispose();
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