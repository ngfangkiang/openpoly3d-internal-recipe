// Asset: phoenix_relic_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Vinyl Chibi Phoenix Relic Greatsword with rotating Ember Core & skinned Tail Plume

export const meta = {
    id: 'phoenix_relic_blade',
    name: 'Phoenix Relic Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'phoenix', 'relic', 'fire', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.68, max: 1.08, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        hasPhoenixPlumes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Phoenix Relic', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, guardWidth: 0.38, hasPhoenixPlumes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ashen Broadblade', values: { rarity: 'rare', accentColor: '', bladeLength: 0.68, guardWidth: 0.28, hasPhoenixPlumes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Sunblade', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.08, guardWidth: 0.48, hasPhoenixPlumes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Awakening', values: { rarity: 'epic', accentColor: '#FF5A1F', bladeLength: 0.94, guardWidth: 0.40, hasPhoenixPlumes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Firebrand', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.82, guardWidth: 0.44, hasPhoenixPlumes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['phoenix_aegis_shield', 'phoenix_relic_wings', 'solar_paladin_knight', 'ember_relic_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeFeatherGeo, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.08, 0.90);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.48, 0.38);
    const hasPhoenixPlumes = options.hasPhoenixPlumes !== undefined ? Boolean(options.hasPhoenixPlumes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPhoenixPlumes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#CAD4DF', guard: '#B8894A', core: '#323742', grip: '#523424', plume: '#B84438', glow: '#FF8C32' },
        epic: { blade: '#D2DAE6', guard: '#C8783C', core: '#2A2736', grip: '#42282E', plume: '#D43F52', glow: '#FF5A1F' },
        legendary: { blade: '#E4EAF0', guard: '#DBA648', core: '#302A2E', grip: '#5A3622', plume: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.070 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.180 * S,
        bladeThickX: 0.054 * S,
        rCore: 0.042 * S,
        rRivet: 0.012 * S
    });

    const matBlade = makeMat('mat_phx_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGuard = makeMat('mat_phx_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_phx_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_phx_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matPlume = makeMat('mat_phx_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_phx_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_phx_blade) matByName.mat_phx_blade.color.set(p.blade);
        if (matByName.mat_phx_guard) matByName.mat_phx_guard.color.set(p.guard);
        if (matByName.mat_phx_core) matByName.mat_phx_core.color.set(p.core);
        if (matByName.mat_phx_grip) matByName.mat_phx_grip.color.set(p.grip);
        if (matByName.mat_phx_plume) matByName.mat_phx_plume.color.set(p.plume);
        if (matByName.mat_phx_ember) {
            matByName.mat_phx_ember.color.set(g);
            setDayEmissive(matByName.mat_phx_ember, g, 0.38);
            setNightEmissive(matByName.mat_phx_ember, g, 1.55);
        }
    });

    // Layer 4: Ergonomic wrapped grip & pommel anchored at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Sculpted throat ferrule bridging grip top into crossguard
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGrip * 1.35, 0],
        [L.rGrip * 1.65, 0.016 * S],
        [L.rGrip * 1.48, 0.036 * S],
        [0, 0.036 * S]
    ], 14), 0.12);
    const ferruleMesh = makeMesh('weapon_throat_ferrule', ferruleGeo, matCore);
    ferruleMesh.position.set(0, gripRes.topY - 0.012 * S, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    // Sculpted 4-claw pommel cage gripping the pommel counterweight
    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const claw = makeMesh(`pommel_claw_${i + 1}`, clawGeo, matGuard);
        claw.position.set(Math.cos(ang) * 0.032 * S, gripRes.pommelBottomY + 0.026 * S, Math.sin(ang) * 0.032 * S);
        claw.rotation.y = -ang;
        claw.rotation.z = 0.24;
        animGroup.add(claw);
    }
    clawGeo.dispose();

    // Layer 3: Swept Phoenix-Wing Crossguard
    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.052 * S],
        [-hw * 0.78, -0.012 * S],
        [-hw * 0.36, -0.038 * S],
        [0, -0.048 * S],
        [hw * 0.36, -0.038 * S],
        [hw * 0.78, -0.012 * S],
        [hw, 0.052 * S],
        [hw * 0.82, 0.080 * S],
        [hw * 0.44, 0.042 * S],
        [0, 0.064 * S],
        [-hw * 0.44, 0.042 * S],
        [-hw * 0.82, 0.080 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // Secondary sculpted wing-flanges layered on guard shoulders
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.02 * S, -0.018 * S],
        [hw * 0.68, 0.012 * S],
        [hw * 0.86, 0.062 * S],
        [hw * 0.56, 0.052 * S],
        [0.04 * S, 0.024 * S]
    ], L.guardThickX * 0.62, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const flange = makeMesh(`guard_wing_flange_${sz > 0 ? 'f' : 'b'}`, flangeGeo, matCore);
        flange.position.set(0, guardY + 0.014 * S, 0);
        if (sz < 0) flange.rotation.y = Math.PI;
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Layer 1: Dark forged ricasso collar & shoulder armor
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.125 * S, L.bladeWBase * 1.18, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.072 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.026 * S, L.bladeWBase * 1.28, 0.008 * S, 2, 2.4));
    const collarBand = makeMesh('weapon_ricasso_collar', collarBandGeo, matGuard);
    collarBand.position.set(0, guardY + 0.126 * S, 0);
    animGroup.add(collarBand);
    collarBandGeo.dispose();

    // Chunky wing-tip caps, flame spurs, and bilateral domed rivets
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.054 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    const flameSpurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.015 * S],
        [0.052 * S, 0.028 * S],
        [0.064 * S, 0.115 * S],
        [0.026 * S, 0.088 * S],
        [-0.010 * S, 0.045 * S]
    ], L.bladeThickX * 0.72, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);

    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matCore);
        cap.position.set(0, guardY + 0.056 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);

        const spur = makeMesh(`blade_flame_spur_${sz > 0 ? 'f' : 'b'}`, flameSpurGeo, matGuard);
        spur.position.set(0, guardY + 0.118 * S, sz * (L.bladeWBase * 0.44));
        if (sz < 0) spur.rotation.y = Math.PI;
        animGroup.add(spur);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.014 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    tipCapGeo.dispose();
    flameSpurGeo.dispose();

    // Dual-sided 256px Phoenix Emblem crest decal on ricasso (+X and -X)
    const crestMat = makeCanvasDecal('mat_phx_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.84, h * 0.42);
        ctx2d.lineTo(w * 0.68, h * 0.62);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.32, h * 0.62);
        ctx2d.lineTo(w * 0.16, h * 0.42);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.64, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.lineTo(w * 0.36, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });

    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.076 * S, 0.076 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.076 * S, 0.076 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Layer 5A: Rotating Phoenix Heart Ember Core under standard core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matEmber, false));
    gemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.16, 0.007 * S, 8, 16);
    const coreRing = makeMesh('weapon_core_bezel', coreRingGeo, matGuard, false);
    coreRing.rotation.y = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // Layer 2: Faceted Hero Blade with fuller & ember runes
    const bladeBaseY = guardY + 0.088 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matEmber }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // Structure Toggle: Sculpted Phoenix Wing Plumes on guard + Skinned Tail-Plume Tassel
    if (hasPhoenixPlumes) {
        const primaryPlumeGeo = makeFeatherGeo(0.165 * S, 0.044 * S, 0.014 * S, {
            segL: 5, ringPts: 6, droop: 0.022 * S, style: 'plume_phoenix'
        });
        const secondaryPlumeGeo = makeFeatherGeo(0.120 * S, 0.036 * S, 0.012 * S, {
            segL: 5, ringPts: 6, droop: 0.016 * S, style: 'plume_phoenix'
        });

        for (const sz of [-1, 1]) {
            const pMain = makeMesh(`guard_plume_main_${sz > 0 ? 'f' : 'b'}`, primaryPlumeGeo, matPlume);
            pMain.position.set(0, guardY + 0.052 * S, sz * (hw - 0.024 * S));
            pMain.rotation.order = 'YXZ';
            pMain.rotation.y = sz > 0 ? 0 : Math.PI;
            pMain.rotation.x = -0.78;
            animGroup.add(pMain);

            const pSub = makeMesh(`guard_plume_sub_${sz > 0 ? 'f' : 'b'}`, secondaryPlumeGeo, matGuard);
            pSub.position.set(0, guardY + 0.036 * S, sz * (hw - 0.044 * S));
            pSub.rotation.order = 'YXZ';
            pSub.rotation.y = sz > 0 ? 0 : Math.PI;
            pSub.rotation.x = -0.46;
            animGroup.add(pSub);
        }
        primaryPlumeGeo.dispose();
        secondaryPlumeGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.072 * S, -0.010 * S],
            [0.015 * S, -0.148 * S, -0.018 * S]
        ], [0.017 * S, 0.026 * S, 0.009 * S], matPlume, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard Hardware Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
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