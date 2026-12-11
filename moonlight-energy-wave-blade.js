// Asset: moonlight_energy_wave_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'moonlight_energy_wave_blade',
    name: 'Moonlight Energy Wave Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'moonlight', 'energy_wave', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.12, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_lunar', options: ['minimal', 'wave_fins', 'full_lunar'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Full Moon Waveblade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.92, guardWidth: 0.38, attachmentStyle: 'full_lunar', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crescent Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.72, guardWidth: 0.28, attachmentStyle: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Eclipse Greatsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.12, guardWidth: 0.48, attachmentStyle: 'full_lunar', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Surge', values: { rarity: 'epic', accentColor: '#38F2FF', bladeLength: 0.96, guardWidth: 0.40, attachmentStyle: 'full_lunar', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tidal Wave Sabre', values: { rarity: 'epic', accentColor: '#9B7BFF', bladeLength: 0.84, guardWidth: 0.44, attachmentStyle: 'wave_fins', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['moonlight_lunar_shield', 'astral_moon_knight', 'crescent_starlight_wings', 'moonlit_relic_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.72, 1.12, 0.92);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.48, 0.38);
    const attachmentStyle = pick(options.attachmentStyle, ['minimal', 'wave_fins', 'full_lunar'], 'full_lunar');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C4D4E4', guard: '#92A2B8', core: '#28303E', grip: '#363E4F', tassel: '#4A7CB8', wave: '#4CC8FF', glow: '#38B6FF' },
        epic: { blade: '#C8D0EC', guard: '#7C6CA6', core: '#221F34', grip: '#3A2848', tassel: '#8A5CE0', wave: '#A88CFF', glow: '#9B7BFF' },
        legendary: { blade: '#D6E4F0', guard: '#C9B47C', core: '#242B3A', grip: '#2A3550', tassel: '#2F6FD6', wave: '#5CEBFF', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasWaveFins = attachmentStyle === 'wave_fins' || attachmentStyle === 'full_lunar';
    const hasFullLunar = attachmentStyle === 'full_lunar';

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.070 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.176 * S,
        bladeThickX: 0.052 * S,
        rCore: 0.042 * S,
        rHalo: 0.132 * S,
        rRivet: 0.011 * S,
        rPommelRing: 0.022 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matWave = makeMat('mat_wpn_wave', 'glass_clear', {
        color: pal.wave, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.84, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.09, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerMaterialEffect(matGem, { pulseHz: 1.2, pulseAmpRange: [0.85, 1.35] });
    registerMaterialEffect(matWave, { pulseHz: 0.9, pulseAmpRange: [0.80, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_wave) {
            matByName.mat_wpn_wave.color.set(rHex(applied.accentColor, p.wave));
            setDayEmissive(matByName.mat_wpn_wave, g, 0.30);
            setNightEmissive(matByName.mat_wpn_wave, g, 1.15);
        }
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.40);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCrescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.068 * S, 0.022 * S], [-0.046 * S, -0.024 * S], [0, -0.044 * S],
        [0.046 * S, -0.024 * S], [0.068 * S, 0.022 * S], [0.042 * S, 0.012 * S],
        [0, -0.012 * S], [-0.042 * S, 0.012 * S]
    ], 0.044 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const pommelCrescent = markNamedPart(makeMesh('pommel_crescent_cradle', pommelCrescentGeo, matCore));
    pommelCrescent.position.set(0, gripRes.pommelBottomY + 0.024 * S, 0);
    animGroup.add(pommelCrescent);
    pommelCrescentGeo.dispose();

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.068 * S], [-hw * 0.84, 0.008 * S], [-hw * 0.52, -0.036 * S],
        [0, -0.050 * S], [hw * 0.52, -0.036 * S], [hw * 0.84, 0.008 * S],
        [hw, 0.068 * S], [hw * 0.78, 0.082 * S], [hw * 0.54, 0.036 * S],
        [hw * 0.24, 0.034 * S], [0, 0.056 * S], [-hw * 0.24, 0.034 * S],
        [-hw * 0.54, 0.036 * S], [-hw * 0.78, 0.082 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.62, 0.016 * S], [-hw * 0.34, -0.018 * S], [0, -0.028 * S],
        [hw * 0.34, -0.018 * S], [hw * 0.62, 0.016 * S], [hw * 0.42, 0.026 * S],
        [0, 0.016 * S], [-hw * 0.42, 0.026 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const ridge = makeMesh(`guard_ridge_${sx > 0 ? 'l' : 'r'}`, ridgeGeo, matCore);
        ridge.position.set(sx * (L.guardThickX * 0.5 + 0.002 * S), guardY + 0.004 * S, 0);
        animGroup.add(ridge);
    }
    ridgeGeo.dispose();

    const hornCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.056 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const hornCap = makeMesh(`guard_horn_tip_${sz > 0 ? 'f' : 'b'}`, hornCapGeo, matCore);
        hornCap.position.set(0, guardY + 0.064 * S, sz * (hw - 0.016 * S));
        animGroup.add(hornCap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.51), guardY + 0.012 * S, sz * (hw * 0.64));
            animGroup.add(riv);
        }
    }
    hornCapGeo.dispose();
    rivetGeo.dispose();

    const ricassoY = guardY + 0.072 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.118 * S, L.bladeWBase * 1.16, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const spineCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.036 * S, L.bladeWBase * 1.24, 0.010 * S, 2, 2.5));
    const spineCollar = markNamedPart(makeMesh('blade_spine_collar', spineCollarGeo, matGuard));
    spineCollar.position.set(0, ricassoY + 0.062 * S, 0);
    animGroup.add(spineCollar);
    spineCollarGeo.dispose();

    const lunarCrestMat = makeCanvasDecal('mat_lunar_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.46, h * 0.5, w * 0.26, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.57, h * 0.44, w * 0.21, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.64, h * 0.38, w * 0.045, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.28, clipCircle: true });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, lunarCrestMat, [0.068 * S, 0.068 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, lunarCrestMat, [0.068 * S, 0.068 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.02, 0.010 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.46), guardY + 0.006 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = ricassoY + 0.060 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const tipCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0, 0.095 * S], [0.022 * S, 0], [0, -0.032 * S]
    ], L.bladeThickX * 0.74, 0.006 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const tipCrest = makeMesh('blade_tip_crest', tipCrestGeo, matGuard);
    tipCrest.position.set(0, bladeBaseY + bladeRes.tipY - 0.115 * S, 0);
    animGroup.add(tipCrest);
    tipCrestGeo.dispose();

    if (hasWaveFins) {
        const bLen = L.bladeLen;
        const innerU = L.bladeWBase * 0.34;
        const wavePtsPos = [
            [innerU, 0.04 * bLen],
            [innerU + 0.062 * S, 0.10 * bLen],
            [innerU + 0.092 * S, 0.22 * bLen],
            [innerU + 0.056 * S, 0.34 * bLen],
            [innerU + 0.108 * S, 0.48 * bLen],
            [innerU + 0.064 * S, 0.62 * bLen],
            [innerU + 0.088 * S, 0.74 * bLen],
            [innerU * 0.62, 0.89 * bLen],
            [innerU * 0.28, 0.78 * bLen],
            [innerU * 0.42, 0.50 * bLen],
            [innerU * 0.38, 0.20 * bLen]
        ];
        const wavePtsNeg = [...wavePtsPos].reverse().map(([u, v]) => [-u, v]);

        const waveGeoPos = bakeConvexEdgeHighlight(makeBeveledExtrude(wavePtsPos, L.bladeThickX * 0.46, 0.007 * S, {
            axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
        }), 0.16);
        const waveFinF = markNamedPart(makeMesh('moonlight_wave_edge_f', waveGeoPos, matWave, false));
        waveFinF.position.set(0, bladeBaseY, 0);
        animGroup.add(waveFinF);
        waveGeoPos.dispose();

        const waveGeoNeg = bakeConvexEdgeHighlight(makeBeveledExtrude(wavePtsNeg, L.bladeThickX * 0.46, 0.007 * S, {
            axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
        }), 0.16);
        const waveFinB = markNamedPart(makeMesh('moonlight_wave_edge_b', waveGeoNeg, matWave, false));
        waveFinB.position.set(0, bladeBaseY, 0);
        animGroup.add(waveFinB);
        waveGeoNeg.dispose();

        const emitterPtsPos = [
            [hw * 0.46, 0.015 * S], [hw * 0.74, 0.055 * S], [hw * 0.82, 0.165 * S],
            [hw * 0.62, 0.205 * S], [hw * 0.56, 0.115 * S], [hw * 0.38, 0.045 * S]
        ];
        const emitterPtsNeg = [...emitterPtsPos].reverse().map(([u, v]) => [-u, v]);
        const emitterGeoF = bakeConvexEdgeHighlight(makeBeveledExtrude(emitterPtsPos, L.guardThickX * 0.54, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const emitterF = makeMesh('wave_emitter_prong_f', emitterGeoF, matBlade);
        emitterF.position.set(0, guardY + 0.025 * S, 0);
        animGroup.add(emitterF);
        emitterGeoF.dispose();

        const emitterGeoB = bakeConvexEdgeHighlight(makeBeveledExtrude(emitterPtsNeg, L.guardThickX * 0.54, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const emitterB = makeMesh('wave_emitter_prong_b', emitterGeoB, matBlade);
        emitterB.position.set(0, guardY + 0.025 * S, 0);
        animGroup.add(emitterB);
        emitterGeoB.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
        for (const sz of [-1, 1]) {
            const conduitGeo = makeTaperedTube([
                [0, guardY + 0.045 * S, sz * hw * 0.58],
                [0, ricassoY + 0.015 * S, sz * (L.bladeWBase * 0.78)],
                [0, bladeBaseY + 0.055 * bLen, sz * (L.bladeWBase * 0.52)]
            ], [0.011 * S, 0.009 * S, 0.007 * S], 12, 8, { profile: 'round', capEnds: true });
            animGroup.add(makeMesh(`wave_conduit_${sz > 0 ? 'f' : 'b'}`, conduitGeo, matGem, false));
            conduitGeo.dispose();

            const peakNode = makeMesh(`wave_crest_node_${sz > 0 ? 'f' : 'b'}`, nodeGeo, matGem, false);
            peakNode.position.set(0, bladeBaseY + 0.48 * bLen, sz * (innerU + 0.072 * S));
            animGroup.add(peakNode);
        }
        nodeGeo.dispose();
    }

    if (hasFullLunar) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, bladeBaseY + 0.06 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.16, 0, 0.12] });
        const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.008 * S, 8, 28);
        const haloMesh = makeMesh('lunar_halo_ring', haloGeo, matGem, false);
        haloMesh.rotation.x = Math.PI * 0.5;
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        for (const sz of [-1, 1]) {
            const bead = makeMesh(`lunar_halo_bead_${sz > 0 ? 'f' : 'b'}`, beadGeo, matGuard, false);
            bead.position.set(0, 0, sz * L.rHalo);
            bead.userData.allowFloat = true;
            ringOffset.add(bead);
        }
        beadGeo.dispose();

        const pommelRingGeo = new THREE.TorusGeometry(L.rPommelRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', pommelRingGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        pommelRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.072 * S, -0.010 * S], [0.014 * S, -0.148 * S, -0.016 * S]
        ], [0.016 * S, 0.025 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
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