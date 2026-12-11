// Asset: flaming_greatsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi volcanic greatsword with horned brazier crossguard, spinning ember core & sculpted flame tongues.
export const meta = {
    id: 'flaming_greatsword',
    name: 'Flaming Greatsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'fire', 'flame', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        flameVariant: { type: 'select', group: 'style', default: 'solar_ember', options: ['solar_ember', 'hellfire_crimson', 'blue_plasma'] },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.14, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        flameTier: { type: 'select', group: 'structure', default: 'blazing', options: ['smoldering', 'blazing', 'inferno'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Solar Ember Greatsword',
            values: { flameVariant: 'solar_ember', bladeLength: 0.94, guardWidth: 0.38, flameTier: 'blazing', hasPommelTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Smoldering Broadblade',
            values: { flameVariant: 'solar_ember', bladeLength: 0.74, guardWidth: 0.28, flameTier: 'smoldering', hasPommelTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Inferno Colossus Blade',
            values: { flameVariant: 'hellfire_crimson', bladeLength: 1.14, guardWidth: 0.48, flameTier: 'inferno', hasPommelTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Blue Plasma Nightfire',
            values: { flameVariant: 'blue_plasma', bladeLength: 0.98, guardWidth: 0.38, flameTier: 'blazing', hasPommelTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hellfire Cleaver Guard',
            values: { flameVariant: 'hellfire_crimson', bladeLength: 0.86, guardWidth: 0.46, flameTier: 'inferno', hasPommelTassel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['obsidian_fire_shield', 'volcanic_knight_helm', 'ember_mage_staff', 'molten_forge_anvil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const flameVariant = pick(options.flameVariant, ['solar_ember', 'hellfire_crimson', 'blue_plasma'], 'solar_ember');
    const bladeLength = clamp(options.bladeLength, 0.74, 1.14, 0.94);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.48, 0.38);
    const flameTier = pick(options.flameTier, ['smoldering', 'blazing', 'inferno'], 'blazing');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ flameVariant, bladeLength, guardWidth, flameTier, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'legendary'
    });

    const PALETTES = {
        solar_ember: {
            blade: '#4A525E', guard: '#D49A42', core: '#282C34', grip: '#4E3122',
            tassel: '#C93B4B', ember: '#FF9E2C', flame: '#FF6B1A', halo: '#FFD166'
        },
        hellfire_crimson: {
            blade: '#3E414B', guard: '#B85A3A', core: '#22232A', grip: '#3A2322',
            tassel: '#9E2434', ember: '#FF3B47', flame: '#E62E2D', halo: '#FF7A59'
        },
        blue_plasma: {
            blade: '#465264', guard: '#96B2CC', core: '#1E2634', grip: '#2D3446',
            tassel: '#2F6FD6', ember: '#00E5FF', flame: '#1A9BFF', halo: '#7CF2FF'
        }
    };
    const pal = PALETTES[flameVariant] || PALETTES.solar_ember;

    const L = strictLayout({
        S,
        gripLen: 0.30 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.074 * S,
        ricassoH: 0.125 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.156 * S,
        bladeWShoulder: 0.186 * S,
        bladeThickX: 0.056 * S,
        rCore: 0.042 * S,
        rRivet: 0.012 * S,
        rPommelRing: 0.022 * S,
        offhandY: -0.105 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_wpn_ember', 'emissive_core', {
        color: pal.ember, roughness: 0.10, metalness: 0.12,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.42,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.55
    });
    const matFlame = makeMat('mat_wpn_flame', 'emissive_core', {
        color: pal.flame, roughness: 0.16, metalness: 0.04,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.38,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.35
    });
    const matHalo = makeMat('mat_wpn_halo', 'emissive_core', {
        color: pal.halo, roughness: 0.12, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.36 : 0.22, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer',
        emissive: pal.halo, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: pal.halo, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.halo, nightEmissiveIntensity: 1.15
    });

    registerMaterialEffect(matEmber, { pulseHz: 1.8, pulseAmpRange: [0.85, 1.15] });
    registerMaterialEffect(matFlame, { pulseHz: 2.4, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flameVariant] || PALETTES.solar_ember;
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_ember) {
            matByName.mat_wpn_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_wpn_ember, p.ember, 0.42);
            setNightEmissive(matByName.mat_wpn_ember, p.ember, 1.55);
        }
        if (matByName.mat_wpn_flame) {
            matByName.mat_wpn_flame.color.set(p.flame);
            setDayEmissive(matByName.mat_wpn_flame, p.ember, 0.38);
            setNightEmissive(matByName.mat_wpn_flame, p.ember, 1.35);
        }
        if (matByName.mat_wpn_halo) {
            matByName.mat_wpn_halo.color.set(p.halo);
            matByName.mat_wpn_halo.opacity = applied.nightMode ? 0.36 : 0.22;
            setDayEmissive(matByName.mat_wpn_halo, p.halo, 0.30);
            setNightEmissive(matByName.mat_wpn_halo, p.halo, 1.15);
        }
    });

    // 1. Two-Handed Ergonomic Grip & Counterweight Pommel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rGrip * 1.18, -0.014 * S], [L.rGrip * 1.38, 0],
        [L.rGrip * 1.18, 0.014 * S], [0, 0.016 * S]
    ], 14), 0.12);
    const gripCollar = makeMesh('weapon_grip_mid_collar', gripCollarGeo, matGuard);
    gripCollar.position.set(0, -0.055 * S, 0);
    animGroup.add(gripCollar);
    gripCollarGeo.dispose();

    const pommelProngGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.052 * S, 0.024 * S, 0.006 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const prong = makeMesh(`weapon_pommel_prong_${sz > 0 ? 'f' : 'b'}`, pommelProngGeo, matCore);
        prong.position.set(0, gripRes.pommelBottomY + 0.026 * S, sz * 0.036 * S);
        prong.rotation.x = sz * 0.24;
        animGroup.add(prong);
    }
    pommelProngGeo.dispose();

    // 2. Horned Brazier Crossguard & Forged Quillons
    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.044 * S], [-hw * 0.72, -0.022 * S], [-hw * 0.28, -0.042 * S],
        [0, -0.054 * S], [hw * 0.28, -0.042 * S], [hw * 0.72, -0.022 * S],
        [hw, 0.044 * S], [hw * 0.82, 0.076 * S], [hw * 0.44, 0.036 * S],
        [hw * 0.22, 0.052 * S], [0, 0.068 * S], [-hw * 0.22, 0.052 * S],
        [-hw * 0.44, 0.036 * S], [-hw * 0.82, 0.076 * S]
    ], L.guardThickX, 0.013 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.076 * S, L.guardW * 0.44, 0.008 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`guard_cheek_plate_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCore);
        cheek.position.set(sx * (L.guardThickX * 0.48), guardY + 0.008 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, -0.016 * S], [0.026 * S, -0.012 * S],
        [0.052 * S, 0.064 * S], [0.006 * S, 0.048 * S], [-0.022 * S, 0.018 * S]
    ], L.guardThickX * 0.66, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const horn = makeMesh(`guard_quillon_horn_${sz > 0 ? 'f' : 'b'}`, hornGeo, matCore);
        horn.position.set(0, guardY + 0.052 * S, sz * (hw - 0.016 * S));
        if (sz < 0) horn.rotation.y = Math.PI;
        animGroup.add(horn);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.54), guardY + 0.010 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    hornGeo.dispose();
    rivetGeo.dispose();

    // 3. Brazier Ricasso Housing & Dual-Face Volcanic Sigil Decals
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.88, L.ricassoH, L.bladeWBase * 1.18, 0.014 * S, 2, 2.5
    ));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.078 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.96, 0.024 * S, L.bladeWBase * 1.26, 0.008 * S, 2, 2.4
    ));
    const collarRib = makeMesh('weapon_ricasso_collar', collarRibGeo, matGuard);
    collarRib.position.set(0, guardY + 0.132 * S, 0);
    animGroup.add(collarRib);
    collarRibGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_wpn_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.ember;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.12);
        ctx2d.quadraticCurveTo(w * 0.82, h * 0.44, w * 0.68, h * 0.78);
        ctx2d.lineTo(w * 0.5, h * 0.64);
        ctx2d.lineTo(w * 0.32, h * 0.78);
        ctx2d.quadraticCurveTo(w * 0.18, h * 0.44, w * 0.5, h * 0.12);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.26, emissive: pal.ember, emissiveIntensity: nightMode ? 0.65 : 0.18, dayEmissive: pal.ember, dayEmissiveIntensity: 0.18, nightEmissive: pal.ember, nightEmissiveIntensity: 0.65 });

    mountSurfaceDecal('weapon_sigil_l', ricasso, sigilMat, [0.078 * S, 0.078 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_sigil_r', ricasso, sigilMat, [0.078 * S, 0.078 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Spinning Furnace Heart Core (core_pivot + Volumetric Shell Pair)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.010 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const corePair = makeVolumetricShellPair('weapon_ember_core', coreGemGeo, matEmber, matHalo, {
        coreScale: 0.84, gltfSafeOpaqueCore: true
    });
    corePivot.add(corePair.group);
    coreGemGeo.dispose();

    for (const sx of [-1, 1]) {
        const clawGeo = makeTaperedTube([
            [sx * (L.guardThickX * 0.46), guardY - 0.022 * S, 0],
            [sx * (L.guardThickX * 0.64), guardY + 0.010 * S, 0],
            [sx * (L.guardThickX * 0.46), guardY + 0.044 * S, 0]
        ], [0.009 * S, 0.011 * S, 0.008 * S], 10, 8, { profile: 'd_trim' });
        animGroup.add(makeMesh(`guard_core_claw_${sx > 0 ? 'l' : 'r'}`, clawGeo, matGuard));
        clawGeo.dispose();
    }

    // 5. Volcanic Hero Blade & Forged Flame-Serration Teeth
    const bladeBaseY = guardY + 0.10 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matEmber }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: true
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, -0.024 * S], [0.036 * S, -0.006 * S],
        [0.014 * S, 0.046 * S], [-0.016 * S, 0.026 * S]
    ], L.bladeThickX * 0.62, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const toothFracs = [0.22, 0.44, 0.64];
    for (const [ti, frac] of toothFracs.entries()) {
        const ty = bladeBaseY + L.bladeLen * frac;
        const edgeZ = L.bladeWBase * 0.46 + (L.bladeWShoulder - L.bladeWBase) * 0.25 * (1 - Math.abs(frac - 0.35));
        for (const sz of [-1, 1]) {
            const tooth = makeMesh(`blade_flame_tooth_${ti}_${sz > 0 ? 'f' : 'b'}`, toothGeo, matGuard);
            tooth.position.set(0, ty, sz * (edgeZ - 0.006 * S));
            if (sz < 0) tooth.rotation.y = Math.PI;
            animGroup.add(tooth);
        }
    }
    toothGeo.dispose();

    // 6. Sculpted Flame Tongues (Structure Knob: smoldering / blazing / inferno)
    const addFlameTongue = (name, pts, radii, mat) => {
        const fGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, radii, 10, 8, {
            profile: 'blade_lock', aspect: 0.38
        }), 0.12);
        const fMesh = makeMesh(name, fGeo, mat, false);
        animGroup.add(fMesh);
        fGeo.dispose();
    };

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        addFlameTongue(`flame_ricasso_ember_${tag}`, [
            [0, guardY + 0.08 * S, sz * (L.bladeWBase * 0.48)],
            [sz * 0.012 * S, guardY + 0.16 * S, sz * (L.bladeWBase * 0.66)],
            [-sz * 0.008 * S, guardY + 0.24 * S, sz * (L.bladeWBase * 0.56)]
        ], [0.024 * S, 0.018 * S, 0.004 * S], matEmber);
    }

    if (flameTier === 'blazing' || flameTier === 'inferno') {
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            addFlameTongue(`flame_shoulder_lick_${tag}`, [
                [0, bladeBaseY + L.bladeLen * 0.14, sz * (L.bladeWBase * 0.44)],
                [sz * 0.018 * S, bladeBaseY + L.bladeLen * 0.28, sz * (L.bladeWShoulder * 0.68)],
                [-sz * 0.014 * S, bladeBaseY + L.bladeLen * 0.42, sz * (L.bladeWShoulder * 0.58)],
                [0, bladeBaseY + L.bladeLen * 0.52, sz * (L.bladeWShoulder * 0.48)]
            ], [0.032 * S, 0.026 * S, 0.015 * S, 0.004 * S], matFlame);

            addFlameTongue(`flame_guard_vent_${tag}`, [
                [0, guardY + 0.04 * S, sz * (hw * 0.68)],
                [-sz * 0.016 * S, guardY + 0.12 * S, sz * (hw * 0.86)],
                [sz * 0.010 * S, guardY + 0.20 * S, sz * (hw * 0.78)]
            ], [0.026 * S, 0.018 * S, 0.004 * S], matFlame);
        }
    }

    if (flameTier === 'inferno') {
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            addFlameTongue(`flame_upper_crown_${tag}`, [
                [0, bladeBaseY + L.bladeLen * 0.50, sz * (L.bladeWBase * 0.40)],
                [-sz * 0.016 * S, bladeBaseY + L.bladeLen * 0.66, sz * (L.bladeWShoulder * 0.56)],
                [sz * 0.012 * S, bladeBaseY + L.bladeLen * 0.80, sz * (L.bladeWBase * 0.42)],
                [0, bladeBaseY + L.bladeLen * 0.90, sz * (L.bladeWBase * 0.22)]
            ], [0.028 * S, 0.022 * S, 0.014 * S, 0.003 * S], matEmber);

            addFlameTongue(`flame_quillon_plume_${tag}`, [
                [0, guardY + 0.08 * S, sz * (hw + 0.010 * S)],
                [sz * 0.014 * S, guardY + 0.18 * S, sz * (hw + 0.056 * S)],
                [-sz * 0.010 * S, guardY + 0.28 * S, sz * (hw + 0.032 * S)]
            ], [0.024 * S, 0.016 * S, 0.004 * S], matEmber);
        }
    }

    // 7. Optional Skinned Pommel Tassel (Structure Knob)
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.072 * S, -0.010 * S], [0.014 * S, -0.148 * S, -0.016 * S]
        ], [0.017 * S, 0.025 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}