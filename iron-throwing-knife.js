// Asset: iron_throwing_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'iron_throwing_knife',
    name: 'Iron Throwing Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'throwable_dagger', 'energy_core'],
    sceneTags: ['weapon', 'knife', 'throwing_knife', 'dagger', 'iron', 'ranger', 'assassin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'blackened_steel', 'gilded_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.11, min: 0.08, max: 0.15, step: 0.01 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Thrower', values: { finish: 'forged_iron', accentColor: '', bladeLength: 0.28, guardWidth: 0.11, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Stiletto', values: { finish: 'blackened_steel', accentColor: '', bladeLength: 0.22, guardWidth: 0.08, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy War Kunai', values: { finish: 'gilded_iron', accentColor: '', bladeLength: 0.36, guardWidth: 0.15, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Shadow Rune Knife', values: { finish: 'blackened_steel', accentColor: '#00E5FF', bladeLength: 0.30, guardWidth: 0.11, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Balanced Guild Blade', values: { finish: 'gilded_iron', accentColor: '#FF9E2C', bladeLength: 0.26, guardWidth: 0.14, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_throwing_knives_belt', 'shadow_kunai_dagger', 'assassin_leather_bandolier', 'wooden_archery_target'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeDiamondBlade, makeBeveledExtrude,
        makeLatheProfile, makeRoundedBox, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'blackened_steel', 'gilded_iron'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.22, 0.36, 0.28);
    const guardWidth = clamp(options.guardWidth, 0.08, 0.15, 0.11);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'gilded_iron' ? 'epic' : 'rare'
    });

    const PALETTES = {
        forged_iron: { blade: '#A8B3C0', guard: '#687382', core: '#323842', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' },
        blackened_steel: { blade: '#6B7584', guard: '#3E4550', core: '#22262E', grip: '#3A2E2A', tassel: '#2F6FD6', glow: '#00E5FF' },
        gilded_iron: { blade: '#C4CFD9', guard: '#D4A24C', core: '#30353F', grip: '#4E311E', tassel: '#8E2B3E', glow: '#FFB84D' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.136 * S,
        rGrip: 0.017 * S,
        rPommelOuter: 0.030 * S,
        rPommelInner: 0.014 * S,
        pommelThickX: 0.018 * S,
        guardW: guardWidth * S,
        guardThickX: 0.036 * S,
        ricassoH: 0.052 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.064 * S,
        bladeWShoulder: 0.084 * S,
        bladeThickX: 0.026 * S,
        rRivet: 0.0055 * S
    });

    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_knife_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matCore = makeMat('mat_knife_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_knife_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_knife_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_knife_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_guard) matByName.mat_knife_guard.color.set(p.guard);
        if (matByName.mat_knife_core) matByName.mat_knife_core.color.set(p.core);
        if (matByName.mat_knife_grip) matByName.mat_knife_grip.color.set(p.grip);
        if (matByName.mat_knife_tassel) matByName.mat_knife_tassel.color.set(p.tassel);
        if (matByName.mat_knife_gem) {
            matByName.mat_knife_gem.color.set(g);
            setDayEmissive(matByName.mat_knife_gem, g, 0.22);
            setNightEmissive(matByName.mat_knife_gem, g, 1.45);
        }
    });

    const halfGrip = L.gripLen * 0.5;
    const gripProfile = [
        [0, -halfGrip],
        [L.rGrip * 0.92, -halfGrip],
        [L.rGrip * 1.06, -halfGrip * 0.45],
        [L.rGrip * 1.12, 0],
        [L.rGrip * 1.04, halfGrip * 0.50],
        [L.rGrip * 0.94, halfGrip],
        [0, halfGrip]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 14, [0.76, 1.0, 1.24]);
    const gripMesh = markNamedPart(makeMesh('knife_grip_core', gripGeo, matCore));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => {
            const u = y / halfGrip;
            return L.rGrip * (1.10 - 0.14 * u * u) * 1.08;
        },
        -halfGrip * 0.86, halfGrip * 0.86,
        { turns: 5.5, samples: 64, thickness: 0.0045 * S, width: 0.015 * S, embed: 0.002 * S, profile: 'strap' }
    );
    wrapGeo.scale(0.82, 1.0, 1.16);
    const wrapMesh = markNamedPart(makeMesh('knife_grip_wrap', wrapGeo, matGrip));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, -0.010 * S],
        [L.rGrip * 1.05, -0.010 * S],
        [L.rGrip * 1.22, -0.003 * S],
        [L.rGrip * 1.22, 0.004 * S],
        [L.rGrip * 1.06, 0.010 * S],
        [0, 0.010 * S]
    ], 14, [0.80, 1.0, 1.26]);
    const ferruleTop = markNamedPart(makeMesh('grip_ferrule_top', ferruleGeo, matGuard));
    ferruleTop.position.set(0, halfGrip + 0.002 * S, 0);
    animGroup.add(ferruleTop);
    const ferruleBot = markNamedPart(makeMesh('grip_ferrule_bot', ferruleGeo, matGuard));
    ferruleBot.position.set(0, -halfGrip - 0.002 * S, 0);
    animGroup.add(ferruleBot);
    ferruleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`grip_tang_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
        pin.position.set(sx * (L.rGrip * 0.84), 0, 0);
        animGroup.add(pin);
    }

    const pommelNeckY = -halfGrip - 0.016 * S;
    const pommelNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pommelThickX * 1.18, 0.024 * S, 0.032 * S, 0.005 * S, 2, 2.4));
    const pommelNeck = markNamedPart(makeMesh('pommel_neck', pommelNeckGeo, matCore));
    pommelNeck.position.set(0, pommelNeckY, 0);
    animGroup.add(pommelNeck);
    pommelNeckGeo.dispose();

    const pommelCenterY = pommelNeckY - L.rPommelOuter - 0.004 * S;
    const outerRingPts = [];
    const innerRingPts = [];
    const ringSegs = 12;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        outerRingPts.push([Math.cos(a) * L.rPommelOuter, Math.sin(a) * L.rPommelOuter]);
    }
    for (let i = ringSegs - 1; i >= 0; i--) {
        const a = (i / ringSegs) * Math.PI * 2;
        innerRingPts.push([Math.cos(a) * L.rPommelInner, Math.sin(a) * L.rPommelInner]);
    }
    const pommelRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRingPts, L.pommelThickX, 0.0045 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2, holes: [innerRingPts]
    }), 0.14);
    const pommelRing = markNamedPart(makeMesh('pommel_finger_ring', pommelRingGeo, matGuard));
    pommelRing.position.set(0, pommelCenterY, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    for (const sz of [-1, 1]) {
        const stud = makeMesh(`pommel_ring_stud_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
        stud.position.set(0, pommelCenterY, sz * (L.rPommelOuter + 0.001 * S));
        animGroup.add(stud);
    }

    const guardY = halfGrip + 0.018 * S;
    const hw = L.guardW * 0.5;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.014 * S], [-hw * 0.65, -0.014 * S], [0, -0.020 * S],
        [hw * 0.65, -0.014 * S], [hw, 0.014 * S], [hw * 0.84, 0.028 * S],
        [hw * 0.34, 0.018 * S], [0, 0.028 * S], [-hw * 0.34, 0.018 * S], [-hw * 0.84, 0.028 * S]
    ], L.guardThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('knife_bolster_guard', bolsterGeo, matGuard));
    bolsterMesh.position.set(0, guardY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.4));
        const cap = makeMesh(`bolster_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.012 * S, sz * (hw - 0.005 * S));
        animGroup.add(cap);
        capGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bolster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.002 * S, sz * (hw * 0.52));
            animGroup.add(riv);
        }
    }

    const ricassoY = guardY + 0.036 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.82, L.ricassoH, L.bladeWBase * 1.08, 0.007 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('knife_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.018 * S], [0.022 * S, -0.008 * S], [0.014 * S, 0.022 * S], [0, 0.026 * S]
    ], L.bladeThickX * 0.76, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    for (const sz of [-1, 1]) {
        const fin = makeMesh(`ricasso_fin_${sz > 0 ? 'f' : 'b'}`, finGeo, matGuard);
        fin.position.set(0, ricassoY + 0.008 * S, sz * (L.bladeWBase * 0.44));
        if (sz < 0) fin.rotation.y = Math.PI;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const markMat = makeCanvasDecal('mat_knife_smith_mark', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('knife_ricasso_mark', ricasso, markMat, [0.036 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    corePivot.add(makeMesh('knife_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = ricassoY + L.ricassoH * 0.32;
    const bladeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.44),
        0.16
    );
    const bladeMesh = markNamedPart(makeMesh('knife_iron_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const fullerLen = L.bladeLen * 0.44;
    const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, fullerLen, 0.015 * S, 0.0025 * S, 2, 2.3));
    const runeGeo = makeRoundedBox(0.0045 * S, fullerLen * 0.62, 0.0065 * S, 0.0018 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        const fuller = makeMesh(`blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.38), bladeBaseY + L.bladeLen * 0.28, 0);
        animGroup.add(fuller);

        const rune = makeMesh(`blade_rune_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
        rune.position.set(sx * (L.bladeThickX * 0.38 + 0.0045 * S), bladeBaseY + L.bladeLen * 0.28, 0);
        animGroup.add(rune);

        const balanceStud = makeMesh(`blade_balance_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matGuard);
        balanceStud.position.set(sx * (L.bladeThickX * 0.42), bladeBaseY + L.bladeLen * 0.56, 0);
        animGroup.add(balanceStud);
    }
    fullerGeo.dispose();
    runeGeo.dispose();
    rivetGeo.dispose();

    if (hasPommelTassel) {
        const claspY = pommelCenterY - L.rPommelOuter + 0.002 * S;
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.014 * S, 0.003 * S, 2, 2.4));
        const clasp = makeMesh('tassel_ring_clasp', claspGeo, matGuard);
        clasp.position.set(0, claspY, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, claspY - 0.004 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('knife_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.052 * S, -0.008 * S],
            [0.011 * S, -0.108 * S, -0.014 * S]
        ], [0.010 * S, 0.016 * S, 0.005 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}