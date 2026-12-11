// Asset: twin_curved_demon_blades | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'twin_curved_demon_blades',
    name: 'Twin Curved Demon Blades',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'dual_edge', 'energy_core'],
    sceneTags: ['weapon', 'demon', 'blade', 'curved', 'warglaive', 'orc_monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.44, max: 0.72, step: 0.04 },
        bladeCurve: { type: 'number', group: 'proportion', default: 0.24, min: 0.14, max: 0.34, step: 0.04 },
        hasGuardHorns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Infernal Twin Glaive', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.58, bladeCurve: 0.24, hasGuardHorns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Imp Fang Twinblades', values: { rarity: 'rare', accentColor: '', bladeLength: 0.44, bladeCurve: 0.14, hasGuardHorns: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Abyssal Overlord Glaive', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.72, bladeCurve: 0.34, hasGuardHorns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Fel-Fire Nightblades', values: { rarity: 'epic', accentColor: '#39FF14', bladeLength: 0.62, bladeCurve: 0.26, hasGuardHorns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Crescent Reaver', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.54, bladeCurve: 0.30, hasGuardHorns: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['demon_warlord_hero', 'abyssal_horned_shield', 'crimson_demon_wings', 'cursed_obsidian_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, wrapRibbonOnSurface,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.44, 0.72, 0.58);
    const bladeCurve = clamp(options.bladeCurve, 0.14, 0.34, 0.24);
    const hasGuardHorns = options.hasGuardHorns !== undefined ? Boolean(options.hasGuardHorns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, bladeCurve, hasGuardHorns, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#606A78', guard: '#867162', core: '#2A2E38', horn: '#C8BDA6', grip: '#442C24', tassel: '#7E2838', glow: '#FF6B35' },
        epic: { blade: '#4B5066', guard: '#6E4E86', core: '#222430', horn: '#C2B3C8', grip: '#362238', tassel: '#622A72', glow: '#A371F7' },
        legendary: { blade: '#505764', guard: '#C27E3E', core: '#252830', horn: '#DCCBB0', grip: '#4E2620', tassel: '#AD2436', glow: '#FF4E2A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripHalfH: 0.115 * S,
        rGrip: 0.025 * S,
        rCollar: 0.044 * S,
        guardArchZ: 0.092 * S,
        guardThickX: 0.068 * S,
        housingH: 0.118 * S,
        housingD: 0.072 * S,
        bladeLen: bladeLength * S,
        lowerBladeLen: bladeLength * 0.86 * S,
        curveZ: bladeCurve * S,
        bladeThickX: 0.046 * S,
        spineThickX: 0.056 * S,
        rGem: 0.036 * S,
        rHornBase: 0.022 * S,
        hasGuardHorns
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matHorn = makeMat('mat_wpn_horn', 'organic_skin', { color: pal.horn, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone' });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_horn) matByName.mat_wpn_horn.color.set(p.horn);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.40);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.55);
        }
    });

    // 1. Ergonomic Central Grip (locked at [0, 0, 0]) + Spiral Leather Wrap + Twin Collars
    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripHalfH - 0.015 * S],
        [L.rGrip * 1.12, -L.gripHalfH - 0.015 * S],
        [L.rGrip * 1.18, -L.gripHalfH * 0.72],
        [L.rGrip * 0.96, -L.gripHalfH * 0.25],
        [L.rGrip * 1.05, 0],
        [L.rGrip * 0.96, L.gripHalfH * 0.25],
        [L.rGrip * 1.18, L.gripHalfH * 0.72],
        [L.rGrip * 1.12, L.gripHalfH + 0.015 * S],
        [0, L.gripHalfH + 0.015 * S]
    ], 14);
    const gripCore = markNamedPart(makeMesh('weapon_grip_core', gripCoreGeo, matCore));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.02 + 0.14 * Math.pow(y / L.gripHalfH, 2)),
        -L.gripHalfH * 0.82, L.gripHalfH * 0.82,
        { turns: 5.5, samples: 44, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('weapon_grip_wrap', wrapGeo, matGrip));
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.024 * S],
        [L.rCollar * 0.78, -0.024 * S],
        [L.rCollar * 1.04, -0.008 * S],
        [L.rCollar * 1.08, 0.008 * S],
        [L.rCollar * 0.84, 0.024 * S],
        [0, 0.024 * S]
    ], 12);
    for (const sy of [1, -1]) {
        const collar = markNamedPart(makeMesh(`weapon_collar_${sy > 0 ? 'upper' : 'lower'}`, collarGeo, matGuard));
        collar.position.set(0, sy * (L.gripHalfH + 0.006 * S), 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    // 2. Demonic Forward Knuckle Arch & Core Housing
    const archH = L.gripHalfH + 0.042 * S;
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -archH],
        [0.068 * S, -archH - 0.014 * S],
        [L.guardArchZ + 0.032 * S, -archH * 0.52],
        [L.guardArchZ + 0.046 * S, 0],
        [L.guardArchZ + 0.032 * S, archH * 0.52],
        [0.068 * S, archH + 0.014 * S],
        [-0.036 * S, archH],
        [-0.048 * S, archH * 0.78],
        [0.034 * S, archH * 0.62],
        [L.guardArchZ - 0.014 * S, archH * 0.34],
        [L.guardArchZ - 0.014 * S, -archH * 0.34],
        [0.034 * S, -archH * 0.62],
        [-0.048 * S, -archH * 0.78]
    ], L.guardThickX * 0.78, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const knuckleArch = markNamedPart(makeMesh('weapon_knuckle_arch', archGeo, matGuard));
    animGroup.add(knuckleArch);
    archGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.12, L.housingH, L.housingD, 0.014 * S, 2, 2.45));
    const coreHousing = markNamedPart(makeMesh('weapon_core_housing', housingGeo, matCore));
    coreHousing.position.set(0, 0, L.guardArchZ + 0.008 * S);
    animGroup.add(coreHousing);
    housingGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 1.05, 0.009 * S, 6, 14);
    const coreBezel = makeMesh('weapon_core_bezel', bezelGeo, matGuard);
    coreBezel.position.set(0, 0, L.guardArchZ + L.housingD * 0.44);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_wpn_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.16);
        ctx2d.lineTo(w * 0.72, cy);
        ctx2d.lineTo(cx, h * 0.84);
        ctx2d.lineTo(w * 0.28, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy, w * 0.06, h * 0.22, 0, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.28 });
    mountSurfaceDecal('weapon_sigil_l', coreHousing, sigilMat, [L.housingD * 0.82, L.housingD * 0.82], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_sigil_r', coreHousing, sigilMat, [L.housingD * 0.82, L.housingD * 0.82], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 3. Core Pivot (Energy Core)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.guardArchZ + L.housingD * 0.46], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 4. Twin Curved Demon Blades (+Y Primary & -Y Counter-Blade)
    const bladeDefs = [
        { tag: 'upper', sy: 1, len: L.bladeLen, curve: L.curveZ, wScale: 1.0 },
        { tag: 'lower', sy: -1, len: L.lowerBladeLen, curve: L.curveZ * 0.90, wScale: 0.92 }
    ];

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const runeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX + 0.009 * S, 0.056 * S, 0.022 * S, 0.005 * S, 2, 2.3));

    for (const def of bladeDefs) {
        const sy = def.sy;
        const bLen = def.len;
        const cZ = def.curve;
        const ws = def.wScale;
        const baseY = sy * (L.gripHalfH + 0.018 * S);

        const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.92, 0.092 * S, 0.135 * S * ws, 0.014 * S, 2, 2.45));
        const ricasso = markNamedPart(makeMesh(`weapon_ricasso_${def.tag}`, ricassoGeo, matCore));
        ricasso.position.set(0, baseY + sy * 0.036 * S, 0.036 * S);
        animGroup.add(ricasso);
        ricassoGeo.dispose();

        for (const sx of [-1, 1]) {
            const rivA = makeMesh(`guard_rivet_${def.tag}_${sx > 0 ? 'l' : 'r'}_f`, rivetGeo, matGuard);
            rivA.position.set(sx * (L.guardThickX * 0.47), baseY + sy * 0.040 * S, 0.072 * S);
            animGroup.add(rivA);
            const rivB = makeMesh(`guard_rivet_${def.tag}_${sx > 0 ? 'l' : 'r'}_b`, rivetGeo, matBlade);
            rivB.position.set(sx * (L.guardThickX * 0.47), baseY + sy * 0.024 * S, -0.002 * S);
            animGroup.add(rivB);
        }

        const rawBladePts = [
            [-0.030 * S * ws, 0],
            [0.078 * S * ws, 0.012 * S],
            [cZ * 0.72 + 0.058 * S * ws, bLen * 0.24],
            [cZ * 0.62 + 0.020 * S * ws, bLen * 0.30],
            [cZ * 1.04 + 0.056 * S * ws, bLen * 0.54],
            [cZ * 0.92 + 0.024 * S * ws, bLen * 0.80],
            [cZ * 0.44, bLen],
            [cZ * 0.54 - 0.068 * S * ws, bLen * 0.74],
            [cZ * 0.40 - 0.115 * S * ws, bLen * 0.66],
            [cZ * 0.62 - 0.088 * S * ws, bLen * 0.48],
            [cZ * 0.36 - 0.078 * S * ws, bLen * 0.22]
        ];
        const bladePts = sy > 0 ? rawBladePts : rawBladePts.slice().reverse().map(([u, v]) => [u, -v]);
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.16);
        const bladeMesh = markNamedPart(makeMesh(`weapon_blade_${def.tag}`, bladeGeo, matBlade));
        bladeMesh.position.set(0, baseY + sy * 0.028 * S, 0);
        animGroup.add(bladeMesh);
        bladeGeo.dispose();

        const rawSpinePts = [
            [-0.016 * S * ws, 0.016 * S],
            [0.042 * S * ws, 0.022 * S],
            [cZ * 0.76, bLen * 0.48],
            [cZ * 0.62, bLen * 0.74],
            [cZ * 0.48 - 0.042 * S * ws, bLen * 0.68],
            [cZ * 0.58 - 0.052 * S * ws, bLen * 0.44],
            [cZ * 0.32 - 0.046 * S * ws, bLen * 0.20]
        ];
        const spinePts = sy > 0 ? rawSpinePts : rawSpinePts.slice().reverse().map(([u, v]) => [u, -v]);
        const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.spineThickX, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.12);
        const spineMesh = markNamedPart(makeMesh(`weapon_spine_${def.tag}`, spineGeo, matCore));
        spineMesh.position.set(0, baseY + sy * 0.028 * S, 0);
        animGroup.add(spineMesh);
        spineGeo.dispose();

        if (roleProfile.enableEnergyCore || rarity !== 'rare') {
            const runeFracs = [0.24, 0.44, 0.62];
            for (let i = 0; i < runeFracs.length; i++) {
                const t = runeFracs[i];
                const rZ = cZ * (0.28 + 0.56 * Math.sin(t * Math.PI * 0.85));
                const rY = baseY + sy * (0.028 * S + bLen * t);
                const rune = makeMesh(`weapon_rune_${def.tag}_${i}`, runeGeo, matGem, false);
                rune.position.set(0, rY, rZ);
                rune.rotation.x = sy * (0.35 - t * 0.78);
                animGroup.add(rune);
            }
        }
    }
    rivetGeo.dispose();
    runeGeo.dispose();

    // 5. Structure Knob: Sculpted Demon Guard Horns & Knuckle Fangs
    if (L.hasGuardHorns) {
        const ferruleGeo = makeLatheProfile([
            [0, -0.016 * S],
            [L.rHornBase * 1.24, -0.016 * S],
            [L.rHornBase * 1.32, 0.004 * S],
            [L.rHornBase * 1.05, 0.020 * S],
            [0, 0.020 * S]
        ], 10);
        for (const sy of [1, -1]) {
            const yBase = sy * (L.gripHalfH + 0.032 * S);
            for (const sx of [-1, 1]) {
                const tag = `${sy > 0 ? 'u' : 'l'}_${sx > 0 ? 'l' : 'r'}`;
                const hornGeo = makeTaperedTube([
                    [sx * 0.020 * S, yBase, 0.048 * S],
                    [sx * 0.068 * S, yBase + sy * 0.036 * S, 0.095 * S],
                    [sx * 0.096 * S, yBase + sy * 0.096 * S, 0.145 * S],
                    [sx * 0.062 * S, yBase + sy * 0.145 * S, 0.188 * S]
                ], [L.rHornBase, L.rHornBase * 0.78, L.rHornBase * 0.44, 0.005 * S], 12, 8);
                animGroup.add(markNamedPart(makeMesh(`demon_horn_${tag}`, hornGeo, matHorn)));
                hornGeo.dispose();

                const fer = makeMesh(`horn_ferrule_${tag}`, ferruleGeo, matGuard);
                fer.position.set(sx * 0.032 * S, yBase + sy * 0.012 * S, 0.062 * S);
                fer.rotation.set(sy * 0.65, 0, -sx * 0.78);
                animGroup.add(fer);
            }
        }
        ferruleGeo.dispose();

        const fangGeo = makeLatheProfile([
            [0, 0],
            [0.016 * S, 0],
            [0.012 * S, 0.022 * S],
            [0.004 * S, 0.048 * S],
            [0, 0.054 * S]
        ], 8);
        const fangYs = [-0.072 * S, 0.072 * S];
        for (let i = 0; i < fangYs.length; i++) {
            const fang = makeMesh(`knuckle_fang_${i}`, fangGeo, matHorn);
            fang.position.set(0, fangYs[i], L.guardArchZ + 0.028 * S);
            fang.rotation.x = Math.PI * 0.5 + (i === 0 ? 0.25 : -0.25);
            animGroup.add(fang);
        }
        fangGeo.dispose();
    }

    // 6. Skinned Demon Cloth Pennant (tassel_pivot -> tassel_1..3_bone)
    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
    const tasselRing = makeMesh('weapon_tassel_ring', ringGeo, matGuard);
    tasselRing.position.set(0, -L.gripHalfH - 0.014 * S, -0.036 * S);
    animGroup.add(tasselRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.gripHalfH - 0.020 * S, -0.042 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_demon_tassel', [
        [0, 0, 0],
        [0.006 * S, -0.068 * S, -0.022 * S],
        [0.012 * S, -0.140 * S, -0.038 * S]
    ], [0.014 * S, 0.024 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 7. Sockets & Analytical Physics Collider
    const upperTipY = L.gripHalfH + 0.046 * S + L.bladeLen;
    const upperTipZ = L.curveZ * 0.44;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, upperTipY, upperTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}