// Asset: celestial_twin_blades | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Bifurcated Solar-Lunar twin blades framing a spinning astrolabe energy core with optional orbital rings and skinned silk tassel.
export const meta = {
    id: 'celestial_twin_blades',
    name: 'Celestial Twin Blades',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'twin_blades', 'celestial', 'astral', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.66, max: 1.06, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.46, step: 0.04 },
        celestialRig: { type: 'select', group: 'structure', default: 'full_astral', options: ['full_astral', 'halo_only', 'tassel_only', 'sleek_blades'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar-Lunar Twin Blades', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.36, celestialRig: 'full_astral', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Starlight Twin Daggers', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, guardWidth: 0.26, celestialRig: 'sleek_blades', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Astral Twinblade', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.06, guardWidth: 0.46, celestialRig: 'full_astral', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eclipse Nightblades', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.90, guardWidth: 0.36, celestialRig: 'halo_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crescent Duelist', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, guardWidth: 0.42, celestialRig: 'tassel_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['celestial_seraph_wings', 'astral_paladin_hero', 'lunar_crescent_shield', 'celestial_astrolabe_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.06, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.46, 0.36);
    const celestialRig = pick(options.celestialRig, ['full_astral', 'halo_only', 'tassel_only', 'sleek_blades'], 'full_astral');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, celestialRig, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });
    const hasOrbitalHalo = celestialRig === 'full_astral' || celestialRig === 'halo_only';
    const hasStarTassel = celestialRig === 'full_astral' || celestialRig === 'tassel_only';

    const PALETTES = {
        rare: { blade: '#D4E2F0', lunar: '#9EB4CC', guard: '#6A89B8', core: '#222A3A', grip: '#443328', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#CBD4EC', lunar: '#A49EC4', guard: '#8662B8', core: '#241F32', grip: '#3A2838', tassel: '#9B59B6', glow: '#D946EF' },
        legendary: { blade: '#E4ECF4', lunar: '#B8C8DC', guard: '#D4A24C', core: '#232B3D', grip: '#5A3A22', tassel: '#2F6FD6', glow: '#FF9E2C' }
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
        ricassoW: 0.175 * S,
        ricassoH: 0.115 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.044 * S,
        spineThickX: 0.058 * S,
        rCore: 0.036 * S,
        rRingOuter: 0.068 * S,
        rRingInner: 0.052 * S,
        hasOrbitalHalo,
        hasStarTassel
    });

    const matBlade = makeMat('mat_cel_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matLunar = makeMat('mat_cel_lunar', 'metal_hardware', { color: pal.lunar, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGuard = makeMat('mat_cel_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matCore = makeMat('mat_cel_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_cel_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_cel_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_cel_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cel_blade) matByName.mat_cel_blade.color.set(p.blade);
        if (matByName.mat_cel_lunar) matByName.mat_cel_lunar.color.set(p.lunar);
        if (matByName.mat_cel_guard) matByName.mat_cel_guard.color.set(p.guard);
        if (matByName.mat_cel_core) matByName.mat_cel_core.color.set(p.core);
        if (matByName.mat_cel_grip) matByName.mat_cel_grip.color.set(p.grip);
        if (matByName.mat_cel_tassel) matByName.mat_cel_tassel.color.set(p.tassel);
        if (matByName.mat_cel_gem) {
            matByName.mat_cel_gem.color.set(g);
            setDayEmissive(matByName.mat_cel_gem, g, 0.42);
            setNightEmissive(matByName.mat_cel_gem, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.042 * S],
        [-hw * 0.72, -0.024 * S],
        [-hw * 0.28, -0.042 * S],
        [0, -0.050 * S],
        [hw * 0.28, -0.042 * S],
        [hw * 0.72, -0.024 * S],
        [hw, 0.042 * S],
        [hw * 0.88, 0.078 * S],
        [hw * 0.46, 0.036 * S],
        [0, 0.056 * S],
        [-hw * 0.46, 0.036 * S],
        [-hw * 0.88, 0.078 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, hw * 0.72, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const bolster = makeMesh(`guard_bolster_${sx > 0 ? 'l' : 'r'}`, bolsterGeo, matCore);
        bolster.position.set(sx * (L.guardThickX * 0.50 + 0.002 * S), guardY + 0.002 * S, 0);
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.052 * S, 0.046 * S, 0.012 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.048 * S, sz * (hw - 0.014 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.014 * S, sz * (hw * 0.62));
            animGroup.add(riv);
        }
    }
    capGeo.dispose();
    rivetGeo.dispose();

    const ricassoY = guardY + 0.068 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, L.ricassoH, L.ricassoW, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_cel_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.30 : w * 0.12;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.072 * S, 0.072 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.072 * S, 0.072 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bladeBaseY = ricassoY + 0.036 * S;
    const bL = L.bladeLen;

    const solarPts = [
        [0.032 * S, 0.0],
        [0.088 * S, 0.015 * S],
        [0.145 * S, bL * 0.16],
        [0.156 * S, bL * 0.42],
        [0.142 * S, bL * 0.68],
        [0.096 * S, bL * 0.88],
        [0.028 * S, bL],
        [0.018 * S, bL * 0.82],
        [0.044 * S, bL * 0.56],
        [0.074 * S, bL * 0.30],
        [0.078 * S, bL * 0.14]
    ];
    const solarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(solarPts, L.bladeThickX, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.15);
    const solarBlade = markNamedPart(makeMesh('blade_solar_front', solarGeo, matBlade));
    solarBlade.position.set(0, bladeBaseY, 0);
    animGroup.add(solarBlade);
    solarGeo.dispose();

    const solarSpinePts = [
        [0.044 * S, 0.012 * S],
        [0.082 * S, 0.022 * S],
        [0.118 * S, bL * 0.18],
        [0.112 * S, bL * 0.48],
        [0.086 * S, bL * 0.64],
        [0.068 * S, bL * 0.54],
        [0.086 * S, bL * 0.24]
    ];
    const solarSpineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(solarSpinePts, L.spineThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.14);
    const solarSpine = makeMesh('blade_solar_spine', solarSpineGeo, matGuard);
    solarSpine.position.set(0, bladeBaseY, 0);
    animGroup.add(solarSpine);
    solarSpineGeo.dispose();

    const lunarLen = bL * 0.92;
    const lunarPts = [
        [-0.032 * S, 0.0],
        [-0.078 * S, bL * 0.14],
        [-0.074 * S, bL * 0.30],
        [-0.044 * S, bL * 0.54],
        [-0.022 * S, lunarLen * 0.80],
        [-0.034 * S, lunarLen],
        [-0.098 * S, lunarLen * 0.86],
        [-0.132 * S, lunarLen * 0.66],
        [-0.114 * S, lunarLen * 0.56],
        [-0.148 * S, lunarLen * 0.40],
        [-0.142 * S, bL * 0.16],
        [-0.088 * S, 0.015 * S]
    ];
    const lunarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lunarPts, L.bladeThickX, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.15);
    const lunarBlade = markNamedPart(makeMesh('blade_lunar_back', lunarGeo, matLunar));
    lunarBlade.position.set(0, bladeBaseY, 0);
    animGroup.add(lunarBlade);
    lunarGeo.dispose();

    const lunarSpinePts = [
        [-0.044 * S, 0.012 * S],
        [-0.086 * S, bL * 0.24],
        [-0.068 * S, bL * 0.50],
        [-0.086 * S, bL * 0.60],
        [-0.110 * S, bL * 0.44],
        [-0.116 * S, bL * 0.18],
        [-0.082 * S, 0.022 * S]
    ];
    const lunarSpineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lunarSpinePts, L.spineThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.14);
    const lunarSpine = makeMesh('blade_lunar_spine', lunarSpineGeo, matCore);
    lunarSpine.position.set(0, bladeBaseY, 0);
    animGroup.add(lunarSpine);
    lunarSpineGeo.dispose();

    const bridgeY = bladeBaseY + bL * 0.34;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX * 0.92, 0.052 * S, 0.188 * S, 0.010 * S, 2, 2.5));
    const bridgeMesh = markNamedPart(makeMesh('blade_astral_bridge', bridgeGeo, matGuard));
    bridgeMesh.position.set(0, bridgeY, 0);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
        runeGeo.scale(1.65, 1.35, 0.72);
        const runeSpecs = [
            { name: 'blade_rune_solar_1', y: bladeBaseY + bL * 0.44, z: 0.098 * S },
            { name: 'blade_rune_solar_2', y: bladeBaseY + bL * 0.62, z: 0.086 * S },
            { name: 'blade_rune_lunar_1', y: bladeBaseY + bL * 0.42, z: -0.096 * S },
            { name: 'blade_rune_lunar_2', y: bladeBaseY + bL * 0.58, z: -0.084 * S }
        ];
        for (const rs of runeSpecs) {
            const runeMesh = makeMesh(rs.name, runeGeo, matGem, false);
            runeMesh.position.set(0, rs.y, rs.z);
            animGroup.add(runeMesh);
        }
        runeGeo.dispose();
    }

    const coreY = bladeBaseY + bL * 0.175;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    gemGeo.scale(0.85, 1.32, 0.85);
    const coreCrystal = makeMesh('weapon_core_crystal', gemGeo, matGem, false);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    gemGeo.dispose();

    if (L.hasOrbitalHalo) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
            role: 'orbital_ring', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.0075 * S, 8, 24);
        const outerRing = makeMesh('astral_ring_outer', outerRingGeo, matGuard);
        outerRing.rotation.y = Math.PI * 0.5;
        outerRing.userData.allowFloat = true;
        ring1Pivot.add(outerRing);
        outerRingGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            const stud = makeMesh(`astral_star_stud_${i + 1}`, studGeo, matBlade);
            stud.position.set(0, Math.cos(ang) * L.rRingOuter, Math.sin(ang) * L.rRingOuter);
            stud.userData.allowFloat = true;
            ring1Pivot.add(stud);
        }
        studGeo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreY, 0], {
            role: 'orbital_ring', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: -18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.006 * S, 8, 20);
        const innerRing = makeMesh('astral_ring_inner', innerRingGeo, matBlade);
        innerRing.userData.allowFloat = true;
        ring2Pivot.add(innerRing);
        innerRingGeo.dispose();
    }

    if (L.hasStarTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const starBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        const pommelStar = makeMesh('weapon_pommel_star', starBeadGeo, matGem, false);
        pommelStar.position.set(0, gripRes.pommelBottomY - 0.022 * S, 0);
        animGroup.add(pommelStar);
        starBeadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.020 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.007 * S, -0.065 * S, -0.010 * S],
            [0.012 * S, -0.135 * S, -0.016 * S]
        ], [0.016 * S, 0.024 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bL, 0.028 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}