// Asset: crimson_energy_crucible_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Crucible Anatomy: dark iron tang, faceted crimson blade, horned guard, spinning energy core, skinned battle-seal.

export const meta = {
    id: 'crimson_energy_crucible_blade',
    name: 'Crimson Energy Crucible Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'crucible', 'crimson', 'energy', 'scifi', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.72, max: 1.14, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        hasContainmentProngs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Crucible', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, guardWidth: 0.38, hasContainmentProngs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ember Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.72, guardWidth: 0.28, hasContainmentProngs: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Hellfire Claymore', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.14, guardWidth: 0.48, hasContainmentProngs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Crucible', values: { rarity: 'epic', accentColor: '#FF1E42', bladeLength: 0.98, guardWidth: 0.40, hasContainmentProngs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solar Forge Cleaver', values: { rarity: 'epic', accentColor: '#FF7A1A', bladeLength: 0.84, guardWidth: 0.46, hasContainmentProngs: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_crucible_shield', 'crimson_sigil_greataxe', 'hellforge_energy_pistol', 'runic_weapon_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.72, 1.14, 0.94);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.48, 0.38);
    const hasContainmentProngs = options.hasContainmentProngs !== undefined ? Boolean(options.hasContainmentProngs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasContainmentProngs, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#7D1928', trim: '#8F9AA6', frame: '#2E323C', grip: '#452E24', cloth: '#8E2030', glow: '#FF3B4E' },
        epic: { blade: '#8F142C', trim: '#B37A42', frame: '#252630', grip: '#3B2528', cloth: '#A81C34', glow: '#FF2A54' },
        legendary: { blade: '#A31226', trim: '#CFA04C', frame: '#262932', grip: '#4D2D1E', cloth: '#B81E32', glow: '#FF1E3C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.026 * S,
        rPommel: 0.044 * S,
        guardW: guardWidth * S,
        guardH: 0.112 * S,
        guardThickX: 0.076 * S,
        rCore: 0.042 * S,
        rRing: 0.060 * S,
        rRivet: 0.011 * S,
        ricassoH: 0.115 * S,
        collarH: 0.064 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.165 * S,
        bladeWShoulder: 0.196 * S,
        bladeThickX: 0.054 * S,
        hasContainmentProngs
    });

    const matBlade = makeMat('mat_crucible_blade', 'primary_surface', {
        color: pal.blade, roughness: 0.18, metalness: 0.34, hdrMetalness: 0.72,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.52 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.52, nightUseAccent: true
    });
    const matTrim = makeMat('mat_crucible_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_crucible_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_crucible_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_crucible_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_crucible_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matHalo = makeMat('mat_crucible_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.30, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crucible_blade) {
            matByName.mat_crucible_blade.color.set(p.blade);
            setDayEmissive(matByName.mat_crucible_blade, g, 0.18);
            setNightEmissive(matByName.mat_crucible_blade, g, 0.52);
        }
        if (matByName.mat_crucible_trim) matByName.mat_crucible_trim.color.set(p.trim);
        if (matByName.mat_crucible_frame) matByName.mat_crucible_frame.color.set(p.frame);
        if (matByName.mat_crucible_grip) matByName.mat_crucible_grip.color.set(p.grip);
        if (matByName.mat_crucible_cloth) matByName.mat_crucible_cloth.color.set(p.cloth);
        if (matByName.mat_crucible_core) {
            matByName.mat_crucible_core.color.set(g);
            setDayEmissive(matByName.mat_crucible_core, g, 0.55);
            setNightEmissive(matByName.mat_crucible_core, g, 1.65);
        }
        if (matByName.mat_crucible_halo) {
            matByName.mat_crucible_halo.color.set(g);
            setDayEmissive(matByName.mat_crucible_halo, g, 0.28);
            setNightEmissive(matByName.mat_crucible_halo, g, 0.95);
        }
    });

    // 1. Sculpted Two-Handed Ergonomic Grip & Heavy Flared Pommel Collar
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rPommel * 0.70, -0.020 * S], [L.rPommel, -0.004 * S],
        [L.rPommel * 0.92, 0.012 * S], [L.rGrip * 1.18, 0.024 * S], [0, 0.026 * S]
    ], 12), 0.12);
    const pommelCollar = markNamedPart(makeMesh('crucible_pommel_collar', pommelCollarGeo, matFrame));
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.022 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    // 2. Sculpted Horned Crucible Crossguard & Containment Chamber
    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.036 * S], [-hw * 0.72, -0.026 * S], [-hw * 0.34, -0.044 * S],
        [0, -0.052 * S], [hw * 0.34, -0.044 * S], [hw * 0.72, -0.026 * S],
        [hw, 0.036 * S], [hw * 0.88, 0.068 * S], [hw * 0.42, 0.044 * S],
        [0, 0.062 * S], [-hw * 0.42, 0.044 * S], [-hw * 0.88, 0.068 * S]
    ], L.guardThickX, 0.013 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('crucible_crossguard', guardGeo, matFrame));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const guardTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.84, 0.022 * S], [-hw * 0.48, -0.022 * S], [0, -0.032 * S],
        [hw * 0.48, -0.022 * S], [hw * 0.84, 0.022 * S], [hw * 0.68, 0.044 * S],
        [0, 0.036 * S], [-hw * 0.68, 0.044 * S]
    ], L.guardThickX * 1.14, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const guardTrim = markNamedPart(makeMesh('crucible_guard_trim', guardTrimGeo, matTrim));
    guardTrim.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(guardTrim);
    guardTrimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.80, 0.056 * S, 0.050 * S, 0.012 * S, 2, 2.5), 0.12);
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matTrim);
        cap.position.set(0, guardY + 0.038 * S, sz * (hw - 0.014 * S));
        animGroup.add(cap);
        capGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.guardThickX * 0.56), guardY + 0.006 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 3. Spinning Crucible Energy Core & Counter-Rotating Containment Ring
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.12);
    const coreShell = makeVolumetricShellPair('crucible_core_crystal', gemGeo, matCore, matHalo, { coreScale: 0.88, gltfSafeOpaqueCore: true });
    corePivot.add(coreShell.group);
    gemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.008 * S, 8, 18);
    ringGeo.rotateY(Math.PI * 0.5);
    const ringMesh = makeMesh('crucible_containment_ring', ringGeo, matTrim);
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    // 4. Ricasso Emitter Housing, Recessed Side Vents & Crucible Sigil Decals
    const ricassoY = guardY + 0.088 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, L.ricassoH, L.bladeWBase * 1.18, 0.014 * S, 2, 2.5), 0.12);
    const ricasso = markNamedPart(makeMesh('crucible_ricasso', ricassoGeo, matFrame));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarY = ricassoY + L.ricassoH * 0.5 + L.collarH * 0.36;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, L.collarH, L.bladeWBase * 1.06, 0.011 * S, 2, 2.5), 0.12);
    const emitterCollar = markNamedPart(makeMesh('crucible_emitter_collar', collarGeo, matTrim));
    emitterCollar.position.set(0, collarY, 0);
    animGroup.add(emitterCollar);
    collarGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.018 * S, L.collarH * 0.62, L.bladeWBase * 0.64, 0.009 * S, 0.009 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`emitter_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        vent.position.set(sx * (L.guardThickX * 0.39 + 0.004 * S), collarY, 0);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    const sigilMat = makeCanvasDecal('mat_crucible_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.moveTo(w * 0.24, h * 0.38);
        ctx2d.lineTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.76, h * 0.38);
        ctx2d.moveTo(w * 0.28, h * 0.64);
        ctx2d.lineTo(w * 0.72, h * 0.64);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.28, dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    mountSurfaceDecal('crucible_sigil_l', ricasso, sigilMat, [0.082 * S, 0.082 * S], { face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });
    mountSurfaceDecal('crucible_sigil_r', ricasso, sigilMat, [0.082 * S, 0.082 * S], { face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });

    // 5. Faceted Crimson Energy Blade, Structural Emitter Rails & Glowing Runes
    const bladeBaseY = collarY + L.collarH * 0.35;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.24), 0.16);
    const bladeMesh = markNamedPart(makeMesh('crucible_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.54, L.bladeLen * 0.66, 0.036 * S, 0.008 * S, 2, 2.4), 0.10);
    const fullerMesh = markNamedPart(makeMesh('crucible_blade_fuller', fullerGeo, matFrame));
    fullerMesh.position.set(0, bladeBaseY + L.bladeLen * 0.35, 0);
    animGroup.add(fullerMesh);
    fullerGeo.dispose();

    const railLen = L.bladeLen * 0.40;
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.bladeWBase * 0.34, 0], [L.bladeWBase * 0.56, 0.02 * S],
        [L.bladeWShoulder * 0.58, railLen * 0.55], [L.bladeWShoulder * 0.44, railLen],
        [L.bladeWBase * 0.30, railLen * 0.86]
    ], L.bladeThickX * 1.18, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`crucible_spine_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matFrame));
        rail.position.set(0, bladeBaseY - 0.012 * S, 0);
        if (sz < 0) rail.rotation.y = Math.PI;
        animGroup.add(rail);
    }
    railGeo.dispose();

    const runeGeo = makeRoundedBox(0.014 * S, 0.044 * S, 0.022 * S, 0.004 * S, 2, 2.2);
    const runeCount = 4;
    for (let i = 0; i < runeCount; i++) {
        const ry = bladeBaseY + L.bladeLen * (0.14 + i * 0.145);
        for (const sx of [-1, 1]) {
            const rune = makeMesh(`crucible_rune_${i}_${sx > 0 ? 'l' : 'r'}`, runeGeo, matCore, false);
            rune.position.set(sx * (L.bladeThickX * 0.30), ry, 0);
            animGroup.add(rune);
        }
    }
    runeGeo.dispose();

    // 6. Optional Structure: Twin Swept Containment Prongs, Heat-Sink Fins & Conduit Struts
    if (L.hasContainmentProngs) {
        const prongH = L.bladeLen * 0.28;
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [hw * 0.72, 0], [hw * 0.96, 0.015 * S], [hw * 1.06, prongH * 0.62],
            [hw * 0.76, prongH], [hw * 0.64, prongH * 0.72], [hw * 0.70, prongH * 0.25]
        ], L.guardThickX * 0.64, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.56, 0.022 * S, 0.048 * S, 0.006 * S, 2, 2.4), 0.10);

        for (const sz of [-1, 1]) {
            const prong = markNamedPart(makeMesh(`crucible_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matTrim));
            prong.position.set(0, guardY + 0.045 * S, 0);
            if (sz < 0) prong.rotation.y = Math.PI;
            animGroup.add(prong);

            const fin = makeMesh(`crucible_heatsink_fin_${sz > 0 ? 'f' : 'b'}`, finGeo, matCore, false);
            fin.position.set(0, collarY + 0.012 * S, sz * (L.bladeWBase * 0.60));
            animGroup.add(fin);

            makeStrutBetween(
                `crucible_conduit_${sz > 0 ? 'f' : 'b'}`,
                [0, guardY + 0.036 * S, sz * (hw * 0.74)],
                [0, collarY, sz * (L.bladeWBase * 0.48)],
                [0.012 * S, 0.010 * S],
                matFrame,
                { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
            );
        }
        prongGeo.dispose();
        finGeo.dispose();
    }

    // 7. Pommel Ring & Skinned Crimson Battle-Seal Ribbon (<= 0.16m)
    const pommelRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('crucible_pommel_ring', pommelRingGeo, matTrim);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const sealRibbon = makeSkinnedTube('crucible_battle_seal', [
        [0, 0, 0], [0.009 * S, -0.068 * S, -0.012 * S], [0.015 * S, -0.142 * S, -0.018 * S]
    ], [0.017 * S, 0.025 * S, 0.009 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of sealRibbon.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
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