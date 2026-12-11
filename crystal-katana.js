// Asset: crystal_katana | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Chunky Crystal Katana: Dark Forged Spine + Faceted Crystal Blade + Sculpted Tsuba + Wrapped Tsuka + Core & Tassel

export const meta = {
    id: 'crystal_katana',
    name: 'Crystal Katana',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'katana', 'crystal', 'samurai', 'fantasy', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.12, step: 0.06 },
        tsubaStyle: { type: 'select', group: 'structure', default: 'lotus_prism', options: ['classic_disc', 'lotus_prism', 'winged_crest'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Prism Lotus Katana', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, tsubaStyle: 'lotus_prism', hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Wakizashi', values: { rarity: 'rare', accentColor: '', bladeLength: 0.70, tsubaStyle: 'classic_disc', hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Celestial Odachi', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.12, tsubaStyle: 'winged_crest', hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void Amethyst Blade', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.96, tsubaStyle: 'lotus_prism', hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Imperial Winged Katana', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.84, tsubaStyle: 'winged_crest', hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crystal_wakizashi_dagger', 'samurai_lacquer_scabbard', 'jade_lotus_buckler', 'arcane_shrine_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.70, 1.12, 0.90);
    const tsubaStyle = pick(options.tsubaStyle, ['classic_disc', 'lotus_prism', 'winged_crest'], 'lotus_prism');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, tsubaStyle, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#7BE3FF', metal: '#B8C6D6', spine: '#2D3746', grip: '#24344E', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { crystal: '#C88AFF', metal: '#8C7BA8', spine: '#262134', grip: '#3D2446', tassel: '#9B4DFF', glow: '#D46BFF' },
        legendary: { crystal: '#6EF0FF', metal: '#D4A24C', spine: '#292F3B', grip: '#6E2532', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.024 * S,
        rTsuba: (tsubaStyle === 'winged_crest' ? 0.105 : tsubaStyle === 'lotus_prism' ? 0.088 : 0.076) * S,
        tsubaThickY: 0.022 * S,
        habakiH: 0.074 * S,
        habakiW: 0.056 * S,
        habakiD: 0.098 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.092 * S,
        bladeThickX: 0.036 * S,
        spineThickX: 0.044 * S,
        bladeCurveZ: 0.072 * S,
        rCore: 0.028 * S
    });

    const matCrystal = makeMat('mat_wpn_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.12, metalness: 0.16,
        clearcoat: 0.85, clearcoatRoughness: 0.10, hdrClearcoat: 0.95
    });
    const matMetal = makeMat('mat_wpn_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.90
    });
    const matSpine = makeMat('mat_wpn_spine', 'metal_hardware', {
        color: pal.spine, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_wpn_core', 'emissive_core', {
        color: glowHex, roughness: 0.09, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_crystal) matByName.mat_wpn_crystal.color.set(p.crystal);
        if (matByName.mat_wpn_metal) matByName.mat_wpn_metal.color.set(p.metal);
        if (matByName.mat_wpn_spine) matByName.mat_wpn_spine.color.set(p.spine);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_core) {
            matByName.mat_wpn_core.color.set(g);
            setDayEmissive(matByName.mat_wpn_core, g, 0.38);
            setNightEmissive(matByName.mat_wpn_core, g, 1.55);
        }
    });

    // 1. Sculpted Tsuka (Wrapped Grip) + Menuki + Fuchi Collar
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'katana_tsuka'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const menukiGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.14);
    for (const sx of [-1, 1]) {
        const menuki = makeMesh(`tsuka_menuki_${sx > 0 ? 'l' : 'r'}`, menukiGeo, matCore, false);
        menuki.scale.set(0.45, 1.35, 0.72);
        menuki.position.set(sx * (L.rGrip * 0.96), sx * 0.024 * S, 0);
        animGroup.add(menuki);
    }
    menukiGeo.dispose();

    const fuchiY = gripRes.topY - 0.004 * S;
    const fuchiGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.45, 0.036 * S, L.rGrip * 2.95, 0.008 * S, 2, 2.4), 0.12);
    const fuchiMesh = markNamedPart(makeMesh('katana_fuchi_collar', fuchiGeo, matSpine));
    fuchiMesh.position.set(0, fuchiY, 0);
    animGroup.add(fuchiMesh);
    fuchiGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`fuchi_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.rGrip * 1.18), fuchiY, sz * (L.rGrip * 0.82));
            animGroup.add(riv);
        }
    }

    // 2. Seppa Washers & Oversized Sculpted Tsuba (Guard)
    const tsubaY = fuchiY + 0.028 * S;
    const seppaGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.004 * S], [0.036 * S, 0.008 * S], [0, 0.008 * S]
    ], 16, [0.82, 1.0, 1.28]);
    const seppaBot = makeMesh('katana_seppa_bot', seppaGeo, matMetal);
    seppaBot.position.set(0, tsubaY - L.tsubaThickY * 0.5 - 0.005 * S, 0);
    animGroup.add(seppaBot);
    const seppaTop = makeMesh('katana_seppa_top', seppaGeo, matMetal);
    seppaTop.position.set(0, tsubaY + L.tsubaThickY * 0.5 - 0.003 * S, 0);
    animGroup.add(seppaTop);
    seppaGeo.dispose();

    let tsubaPts;
    if (tsubaStyle === 'classic_disc') {
        tsubaPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const rMod = i % 3 === 0 ? 1.04 : 0.96;
            tsubaPts.push([Math.cos(a) * L.rTsuba * 0.86 * rMod, Math.sin(a) * L.rTsuba * 1.16 * rMod]);
        }
    } else if (tsubaStyle === 'lotus_prism') {
        tsubaPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const rMod = i % 2 === 0 ? 1.08 : 0.82;
            tsubaPts.push([Math.cos(a) * L.rTsuba * 0.92 * rMod, Math.sin(a) * L.rTsuba * 1.24 * rMod]);
        }
    } else {
        const wx = L.rTsuba * 0.78;
        const wz = L.rTsuba * 1.48;
        tsubaPts = [
            [0, wz], [wx * 0.65, wz * 0.74], [wx, wz * 0.25], [wx * 0.72, -wz * 0.18],
            [wx * 0.96, -wz * 0.66], [wx * 0.42, -wz * 0.96], [0, -wz * 0.82],
            [-wx * 0.42, -wz * 0.96], [-wx * 0.96, -wz * 0.66], [-wx * 0.72, -wz * 0.18],
            [-wx, wz * 0.25], [-wx * 0.65, wz * 0.74]
        ];
    }

    const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tsubaPts, L.tsubaThickY, 0.008 * S, {
        axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.15);
    const tsubaMesh = markNamedPart(makeMesh('katana_tsuba_guard', tsubaGeo, matMetal));
    tsubaMesh.position.set(0, tsubaY, 0);
    animGroup.add(tsubaMesh);
    tsubaGeo.dispose();

    const tsubaCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTsuba * 1.08, L.tsubaThickY * 1.24, L.rTsuba * 1.42, 0.008 * S, 2, 2.4), 0.12);
    const tsubaCore = makeMesh('katana_tsuba_inner_plate', tsubaCoreGeo, matSpine);
    tsubaCore.position.set(0, tsubaY, 0);
    animGroup.add(tsubaCore);
    tsubaCoreGeo.dispose();

    // Tsuba Style-Specific Structural Accents
    const petalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.16);
    if (tsubaStyle === 'classic_disc') {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.tsubaThickY * 1.32, 0.032 * S, 0.006 * S, 2, 2.5), 0.12);
        for (const sz of [-1, 1]) {
            const lug = makeMesh(`tsuba_disc_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matMetal);
            lug.position.set(0, tsubaY, sz * (L.rTsuba * 1.08));
            animGroup.add(lug);
        }
        lugGeo.dispose();
        for (const sx of [-1, 1]) {
            const stud = makeMesh(`tsuba_disc_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matCrystal);
            stud.scale.set(1.3, 1.3, 1.3);
            stud.position.set(sx * (L.rTsuba * 0.72), tsubaY + L.tsubaThickY * 0.45, 0);
            animGroup.add(stud);
        }
    } else if (tsubaStyle === 'lotus_prism') {
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const petal = makeMesh(`tsuba_lotus_crystal_${i + 1}`, petalGeo, matCrystal);
            petal.scale.set(0.65, 0.78, 1.45);
            petal.position.set(Math.cos(ang) * L.rTsuba * 0.78, tsubaY + 0.008 * S, Math.sin(ang) * L.rTsuba * 1.06);
            petal.rotation.set(-Math.sin(ang) * 0.35, -ang + Math.PI * 0.5, Math.cos(ang) * 0.25);
            animGroup.add(petal);
        }
        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.056 * S, 0.026 * S, 0.006 * S, 2, 2.4, 0.65), 0.14);
        for (const sz of [-1, 1]) {
            const prong = makeMesh(`tsuba_lotus_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matMetal);
            prong.position.set(0, tsubaY + 0.026 * S, sz * (L.rTsuba * 0.96));
            prong.rotation.x = sz * 0.28;
            animGroup.add(prong);
        }
        prongGeo.dispose();
    } else {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.015 * S, 0], [0.052 * S, 0.028 * S], [0.078 * S, 0.088 * S],
            [0.036 * S, 0.068 * S], [-0.012 * S, 0.034 * S]
        ], 0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
        for (const sz of [-1, 1]) {
            const wing = makeMesh(`tsuba_wing_blade_${sz > 0 ? 'f' : 'b'}`, wingGeo, matMetal);
            wing.position.set(0, tsubaY + 0.004 * S, sz * (L.rTsuba * 1.10));
            if (sz < 0) wing.rotation.y = Math.PI;
            animGroup.add(wing);
            const shard = makeMesh(`tsuba_wing_crystal_${sz > 0 ? 'f' : 'b'}`, petalGeo, matCrystal);
            shard.scale.set(0.60, 1.65, 0.85);
            shard.position.set(0, tsubaY + 0.034 * S, sz * (L.rTsuba * 1.30));
            shard.rotation.x = sz * 0.38;
            animGroup.add(shard);
        }
        wingGeo.dispose();
    }
    petalGeo.dispose();
    rivetGeo.dispose();

    // 3. Habaki Collar + Crystalline Mon Crest Decals
    const habakiY = tsubaY + L.tsubaThickY * 0.5 + L.habakiH * 0.45;
    const habakiGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.habakiW, L.habakiH, L.habakiD, 0.010 * S, 2, 2.5, 0.84), 0.14);
    const habakiMesh = markNamedPart(makeMesh('katana_habaki_collar', habakiGeo, matMetal));
    habakiMesh.position.set(0, habakiY, 0.004 * S);
    animGroup.add(habakiMesh);
    habakiGeo.dispose();

    const monMat = makeCanvasDecal('mat_wpn_habaki_mon', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.spine;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34 });
    mountSurfaceDecal('habaki_crest_l', habakiMesh, monMat, [0.052 * S, 0.052 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('habaki_crest_r', habakiMesh, monMat, [0.052 * S, 0.052 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Energy Core Pivot (Habaki-Tsuba Front Crystal Cradle)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, habakiY - 0.006 * S, L.habakiD * 0.56], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    const coreGem = makeMesh('weapon_core_gem', coreGemGeo, matCore, false);
    coreGem.scale.set(0.82, 1.35, 0.82);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.28, 0.0045 * S, 6, 14);
    const coreRing = makeMesh('weapon_core_ring', coreRingGeo, matMetal);
    coreRing.rotation.x = Math.PI * 0.35;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // 5. Curved Katana Blade (Dark Forged Mune Spine + Faceted Crystal Edge + Energy Vein + Growth Shards)
    const bladeBaseY = habakiY + L.habakiH * 0.36;
    const bLen = L.bladeLen;
    const cZ = L.bladeCurveZ;
    const bW = L.bladeWBase;

    const evalSpineZ = (t) => -bW * 0.38 - cZ * t * t;
    const evalEdgeZ = (t) => {
        const taper = t > 0.78 ? 1.0 - ((t - 0.78) / 0.22) * 0.85 : 1.0 - t * 0.14;
        return evalSpineZ(t) + bW * taper;
    };

    const crystalPts = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = t * bLen;
        const zEdge = i === steps ? evalSpineZ(1.0) + 0.008 * S : evalEdgeZ(t);
        crystalPts.push([zEdge, y]);
    }
    for (let i = steps - 1; i >= 0; i--) {
        const t = i / steps;
        const y = t * bLen;
        const zBack = evalSpineZ(t) + bW * (0.20 - t * 0.06);
        crystalPts.push([zBack, y]);
    }
    const rawCrystalGeo = makeBeveledExtrude(crystalPts, L.bladeThickX, 0.013 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    });
    const crystalBladeGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo), 0.18);
    const crystalBlade = markNamedPart(makeMesh('katana_crystal_blade', crystalBladeGeo, matCrystal));
    crystalBlade.position.set(0, bladeBaseY, 0);
    animGroup.add(crystalBlade);
    crystalBladeGeo.dispose();

    const spinePts = [];
    for (let i = 0; i <= 8; i++) {
        const t = (i / 8) * 0.90;
        spinePts.push([evalSpineZ(t) + bW * (0.30 - t * 0.10), t * bLen]);
    }
    for (let i = 8; i >= 0; i--) {
        const t = (i / 8) * 0.90;
        spinePts.push([evalSpineZ(t) - 0.006 * S, t * bLen]);
    }
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.spineThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.15);
    const spineMesh = markNamedPart(makeMesh('katana_mune_spine', spineGeo, matSpine));
    spineMesh.position.set(0, bladeBaseY - 0.012 * S, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Recessed Shinogi Energy Vein along the Crystal-Spine Seam
    const veinPts = [];
    const veinRadii = [];
    for (let i = 0; i <= 7; i++) {
        const t = 0.04 + (i / 7) * 0.82;
        veinPts.push([0, bladeBaseY + t * bLen, evalSpineZ(t) + bW * (0.28 - t * 0.08)]);
        veinRadii.push((0.011 - t * 0.005) * S);
    }
    const veinGeo = makeTaperedTube(veinPts, veinRadii, 16, 6, {
        profile: 'ribbon', aspect: 1.9, normalHint: [1, 0, 0]
    });
    const veinMesh = markNamedPart(makeMesh('katana_energy_vein', veinGeo, matCore, false));
    animGroup.add(veinMesh);
    veinGeo.dispose();

    // Asymmetric Crystalline Growth Shards along Lower Spine & Ricasso
    const shardSpecs = [
        { t: 0.06, sideX: 0.014, len: 0.115, r: 0.022, tiltZ: -0.32, tiltX: -0.28, useCore: false },
        { t: 0.14, sideX: -0.013, len: 0.095, r: 0.019, tiltZ: 0.26, tiltX: -0.36, useCore: true },
        { t: 0.24, sideX: 0.011, len: 0.082, r: 0.016, tiltZ: -0.22, tiltX: -0.40, useCore: false },
        { t: 0.36, sideX: -0.010, len: 0.068, r: 0.014, tiltZ: 0.20, tiltX: -0.44, useCore: roleProfile.enableEnergyCore }
    ];
    for (const [idx, sp] of shardSpecs.entries()) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.002 * S, sp.r * S, sp.len * S, 5, 1)), 0.16);
        const shard = makeMesh(`blade_crystal_shard_${idx + 1}`, shardGeo, sp.useCore ? matCore : matCrystal, !sp.useCore);
        shard.position.set(
            sp.sideX * S,
            bladeBaseY + sp.t * bLen + sp.len * 0.28 * S,
            evalSpineZ(sp.t) - 0.004 * S
        );
        shard.rotation.set(sp.tiltX, idx * 0.45, sp.tiltZ);
        animGroup.add(shard);
        shardGeo.dispose();
    }

    // Back-Edge Spine Brace Collars (Breaks up spine silhouette in back_34 view)
    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX * 1.18, 0.028 * S, 0.036 * S, 0.006 * S, 2, 2.4), 0.12);
    for (const [idx, tBrace] of [0.18, 0.48].entries()) {
        const brace = makeMesh(`spine_collar_brace_${idx + 1}`, braceGeo, matMetal);
        brace.position.set(0, bladeBaseY + tBrace * bLen, evalSpineZ(tBrace) + 0.006 * S);
        brace.rotation.x = -0.14 * tBrace;
        animGroup.add(brace);
    }
    braceGeo.dispose();

    // 6. Optional Skinned Pommel Tassel & Crystal Bead
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const kashiraRing = makeMesh('katana_kashira_ring', ringGeo, matMetal);
        kashiraRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(kashiraRing);
        ringGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.14);
        const tasselBead = makeMesh('katana_tassel_bead', beadGeo, matCore, false);
        tasselBead.position.set(0, gripRes.pommelBottomY - 0.026 * S, -0.004 * S);
        animGroup.add(tasselBead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.024 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.015 * S, -0.142 * S, -0.020 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bLen, evalSpineZ(1.0) + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}