// Asset: venomous_curved_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-layer vinyl_chibi curved kris dagger with fang crossguard, venom core, veins & stealth tassel

export const meta = {
    id: 'venomous_curved_dagger',
    name: 'Venomous Curved Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'energy_core', 'venom_infused'],
    sceneTags: ['weapon', 'dagger', 'curved', 'venom', 'assassin', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.03 },
        curveSweep: { type: 'number', group: 'proportion', default: 0.075, min: 0.04, max: 0.11, step: 0.015 },
        hasSerratedSpine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Viper Fang Kris', values: { rarity: 'epic', accentColor: '', bladeLength: 0.34, curveSweep: 0.075, hasSerratedSpine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Stiletto', values: { rarity: 'rare', accentColor: '', bladeLength: 0.26, curveSweep: 0.045, hasSerratedSpine: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Basilisk Kukri', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.44, curveSweep: 0.105, hasSerratedSpine: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nightshade Fang', values: { rarity: 'epic', accentColor: '#39FF14', bladeLength: 0.36, curveSweep: 0.085, hasSerratedSpine: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Plague Crescent', values: { rarity: 'legendary', accentColor: '#A371F7', bladeLength: 0.32, curveSweep: 0.11, hasSerratedSpine: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['venom_flask_vial', 'assassin_shadow_cloak', 'serpent_buckler_shield', 'poison_dart_blowgun'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.26, 0.44, 0.34);
    const curveSweep = clamp(options.curveSweep, 0.04, 0.11, 0.075);
    const hasSerratedSpine = options.hasSerratedSpine !== undefined ? Boolean(options.hasSerratedSpine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, curveSweep, hasSerratedSpine, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#5A6674', guard: '#7A8490', core: '#282E36', grip: '#46352A', tassel: '#2E6F40', glow: '#39E65B' },
        epic: { blade: '#46505C', guard: '#8C7A4B', core: '#222730', grip: '#3B2D26', tassel: '#2D5A3E', glow: '#66FF33' },
        legendary: { blade: '#3A424E', guard: '#C99E46', core: '#1D222A', grip: '#32222C', tassel: '#5A2E6E', glow: '#A8FF2E' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.148 * S,
        rGrip: 0.020 * S,
        guardFrontZ: 0.098 * S,
        guardBackZ: 0.074 * S,
        guardThickX: 0.048 * S,
        ricassoH: 0.056 * S,
        bladeLen: bladeLength * S,
        bladeBaseHalfW: 0.042 * S,
        bladeThickX: 0.026 * S,
        sweep: curveSweep * S,
        rCore: 0.026 * S,
        rRivet: 0.0085 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matVenom = makeMat('mat_wpn_venom', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_venom) {
            matByName.mat_wpn_venom.color.set(g);
            setDayEmissive(matByName.mat_wpn_venom, g, 0.35);
            setNightEmissive(matByName.mat_wpn_venom, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matVenom }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rGrip * 2.45, 0.026 * S, L.rGrip * 2.65, 0.008 * S, 2, 2.5
    ));
    const pommelCollar = markNamedPart(makeMesh('weapon_pommel_collar', pommelCollarGeo, matCore));
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.024 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const pommelFangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0.014 * S], [0.016 * S, 0.014 * S], [0.026 * S, -0.018 * S], [0.004 * S, -0.032 * S], [-0.014 * S, -0.008 * S]
    ], L.rGrip * 1.35, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    for (const [idx, sz] of [-1, 1].entries()) {
        const pf = makeMesh(`weapon_pommel_fang_${idx === 0 ? 'b' : 'f'}`, pommelFangGeo, matGuard);
        pf.position.set(0, gripRes.pommelBottomY + 0.010 * S, sz * (L.rGrip * 1.05));
        if (sz < 0) pf.rotation.y = Math.PI;
        animGroup.add(pf);
    }
    pommelFangGeo.dispose();

    const guardY = gripRes.topY + 0.016 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.guardBackZ, -0.024 * S],
        [-L.guardBackZ * 0.62, -0.034 * S],
        [0, -0.026 * S],
        [L.guardFrontZ * 0.56, -0.018 * S],
        [L.guardFrontZ, 0.036 * S],
        [L.guardFrontZ * 0.78, 0.052 * S],
        [L.guardFrontZ * 0.34, 0.024 * S],
        [0, 0.034 * S],
        [-L.guardBackZ * 0.36, 0.022 * S],
        [-L.guardBackZ * 0.84, 0.006 * S]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const guardCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 1.12, 0.030 * S, L.bladeBaseHalfW * 2.35, 0.008 * S, 2, 2.5
    ));
    const guardCollar = markNamedPart(makeMesh('weapon_guard_collar', guardCollarGeo, matCore));
    guardCollar.position.set(0, guardY - 0.014 * S, 0);
    animGroup.add(guardCollar);
    guardCollarGeo.dispose();

    const fangCapFGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.032 * S, 0.030 * S, 0.008 * S, 2, 2.5));
    const fangCapF = makeMesh('guard_fang_cap_f', fangCapFGeo, matCore);
    fangCapF.position.set(0, guardY + 0.034 * S, L.guardFrontZ - 0.014 * S);
    animGroup.add(fangCapF);
    fangCapFGeo.dispose();

    const fangCapBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.5));
    const fangCapB = makeMesh('guard_fang_cap_b', fangCapBGeo, matCore);
    fangCapB.position.set(0, guardY - 0.014 * S, -L.guardBackZ + 0.012 * S);
    animGroup.add(fangCapB);
    fangCapBGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetPositions = [
        [L.guardFrontZ * 0.48, 0.006 * S, 'f'],
        [-L.guardBackZ * 0.46, -0.008 * S, 'b']
    ];
    for (const [rz, ry, tag] of rivetPositions) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${tag}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + ry, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.06, 0.0065 * S, 6, 14);
    bezelGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`weapon_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.46), guardY + 0.006 * S, 0.004 * S);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.12);
    gemGeo.scale(1.15, 1.0, 0.85);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matVenom, false));
    gemGeo.dispose();

    const ricassoY = guardY + 0.044 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.78, L.ricassoH, L.bladeBaseHalfW * 2.18, 0.009 * S, 2, 2.5
    ));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0.006 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.ricassoH * 0.78, 0.014 * S, 0.004 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`weapon_ricasso_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matGuard);
        rib.position.set(sx * (L.guardThickX * 0.36), ricassoY, -L.bladeBaseHalfW * 0.86);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_wpn_venom_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.22);
        ctx2d.quadraticCurveTo(w * 0.24, h * 0.56, w * 0.44, h * 0.82);
        ctx2d.quadraticCurveTo(w * 0.42, h * 0.52, w * 0.46, h * 0.22);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.66, h * 0.22);
        ctx2d.quadraticCurveTo(w * 0.76, h * 0.56, w * 0.56, h * 0.82);
        ctx2d.quadraticCurveTo(w * 0.58, h * 0.52, w * 0.54, h * 0.22);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('weapon_ricasso_sigil_l', ricasso, sigilMat, [0.044 * S, 0.040 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_sigil_r', ricasso, sigilMat, [0.044 * S, 0.040 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bladeBaseY = ricassoY + L.ricassoH * 0.40;
    const bw = L.bladeBaseHalfW;
    const bl = L.bladeLen;
    const sw = L.sweep;
    const tipZ = sw * 0.16;

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bw * 0.84, -0.014 * S],
        [bw * 1.04, -0.014 * S],
        [bw * 1.14 + sw * 0.54, bl * 0.28],
        [bw * 0.92 + sw * 0.96, bl * 0.58],
        [bw * 0.40 + sw * 0.66, bl * 0.84],
        [tipZ, bl],
        [-bw * 0.28 + sw * 0.32, bl * 0.78],
        [-bw * 0.64 + sw * 0.46, bl * 0.48],
        [-bw * 0.80 + sw * 0.16, bl * 0.20]
    ], L.bladeThickX, 0.0075 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('weapon_curved_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [
        [0, bladeBaseY - 0.010 * S, -bw * 0.80],
        [0, bladeBaseY + bl * 0.20, -bw * 0.78 + sw * 0.16],
        [0, bladeBaseY + bl * 0.48, -bw * 0.62 + sw * 0.46],
        [0, bladeBaseY + bl * 0.78, -bw * 0.26 + sw * 0.32],
        [0, bladeBaseY + bl * 0.94, tipZ * 0.82]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [
        0.0155 * S, 0.0145 * S, 0.0125 * S, 0.0095 * S, 0.0055 * S
    ], 16, 8, { profile: 'round', capEnds: true }), 0.12);
    const spineMesh = markNamedPart(makeMesh('weapon_blade_spine', spineGeo, matCore));
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const veinPts = [
        [0, bladeBaseY + bl * 0.06, bw * 0.10],
        [0, bladeBaseY + bl * 0.28, bw * 0.22 + sw * 0.38],
        [0, bladeBaseY + bl * 0.56, bw * 0.18 + sw * 0.72],
        [0, bladeBaseY + bl * 0.82, bw * 0.08 + sw * 0.48]
    ];
    for (const sx of [-1, 1]) {
        const sidePts = veinPts.map(([x, y, z]) => [x + sx * (L.bladeThickX * 0.48), y, z]);
        const veinGeo = makeTaperedTube(sidePts, [
            0.0052 * S, 0.0058 * S, 0.0046 * S, 0.0028 * S
        ], 14, 6, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`weapon_venom_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matVenom, false));
        veinGeo.dispose();
    }

    const tipBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0105 * S, 0)), 0.10);
    tipBeadGeo.scale(0.85, 1.35, 0.85);
    const tipBead = makeMesh('weapon_venom_tip_bead', tipBeadGeo, matVenom, false);
    tipBead.position.set(0, bladeBaseY + bl * 0.91, bw * 0.18 + sw * 0.36);
    animGroup.add(tipBead);
    tipBeadGeo.dispose();

    if (hasSerratedSpine) {
        const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, -0.012 * S], [0.014 * S, -0.012 * S], [0.010 * S, 0.014 * S], [-0.024 * S, 0.004 * S]
        ], L.bladeThickX * 0.76, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
        const barbAnchors = [
            [bladeBaseY + bl * 0.26, -bw * 0.72 + sw * 0.22, -0.18],
            [bladeBaseY + bl * 0.48, -bw * 0.60 + sw * 0.44, -0.08],
            [bladeBaseY + bl * 0.68, -bw * 0.40 + sw * 0.38, 0.16]
        ];
        for (const [idx, [by, bz, rx]] of barbAnchors.entries()) {
            const barb = makeMesh(`blade_spine_barb_${idx}`, barbGeo, matGuard);
            barb.position.set(0, by, bz);
            barb.rotation.x = rx;
            animGroup.add(barb);
        }
        barbGeo.dispose();
    }

    if (roleProfile.enableTasselOrPlume) {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0048 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.014 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -0.052 * S, -0.008 * S], [0.010 * S, -0.108 * S, -0.014 * S]
        ], [0.012 * S, 0.018 * S, 0.006 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bl, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}