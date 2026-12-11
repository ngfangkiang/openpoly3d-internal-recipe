// Asset: crystal_wand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Archetype #4 handheld_weapon (arcane_staff/wand) · rigClass: handheld_showcase · pivot: grip-center (+Y tip)
// Features: Sculpted ergonomic grip + skinned pommel tassel, winged rune guard, gilded fluted shaft, 4-prong lotus crown, faceted volumetric crystal core_pivot, counter-rotating astrolabe rings

export const meta = {
    id: 'crystal_wand',
    name: 'Crystal Wand',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_focus', 'energy_core'],
    sceneTags: ['weapon', 'wand', 'crystal', 'magic', 'arcane', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wandLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Prism Wand', values: { rarity: 'legendary', accentColor: '', wandLength: 0.56, crownWidth: 0.16, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Crystal Wand', values: { rarity: 'rare', accentColor: '', wandLength: 0.44, crownWidth: 0.12, hasOrbitRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archmage Grand Scepter', values: { rarity: 'legendary', accentColor: '', wandLength: 0.72, crownWidth: 0.22, hasOrbitRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Resonance', values: { rarity: 'epic', accentColor: '#00E5FF', wandLength: 0.60, crownWidth: 0.17, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Blossom Wand', values: { rarity: 'epic', accentColor: '#FF3B6B', wandLength: 0.52, crownWidth: 0.20, hasOrbitRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_spellbook', 'mage_apprentice_hat', 'mana_potion_flask', 'starlight_mage_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wandLength = clamp(options.wandLength, 0.44, 0.72, 0.56);
    const crownWidth = clamp(options.crownWidth, 0.12, 0.22, 0.16);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, wandLength, crownWidth, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#7C5336', gold: '#B8C4D0', darkMetal: '#3A414A', grip: '#4A3222', tassel: '#2F6FD6', crystal: '#38BDF8', halo: '#8FD3F4' },
        epic: { wood: '#5A3A4E', gold: '#C9A2E8', darkMetal: '#2E2A3B', grip: '#3A2838', tassel: '#8B5CF6', crystal: '#C084FC', halo: '#E9D5FF' },
        legendary: { wood: '#8A5A36', gold: '#D4A24C', darkMetal: '#342D2A', grip: '#5A3A22', tassel: '#C93B4B', crystal: '#00E5FF', halo: '#A5F3FC' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const haloHex = resolveHex(accentColor, pal.halo);

    const gripLen = 0.175 * S;
    const shaftLen = Math.max(0.14 * S, (wandLength - 0.30) * S);
    const crownH = Math.max(0.135 * S, crownWidth * 0.94 * S);

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.020 * S,
        guardW: Math.max(0.115 * S, crownWidth * 0.78 * S),
        guardThickX: 0.044 * S,
        shaftLen,
        rShaftBase: 0.021 * S,
        rShaftTop: 0.014 * S,
        crownW: crownWidth * S,
        crownH,
        rCup: crownWidth * 0.25 * S,
        rCrystal: crownWidth * 0.27 * S,
        crystalH: crownH * 0.74,
        rRing1: crownWidth * 0.62 * S,
        rRing2: crownWidth * 0.48 * S,
        hasOrbitRings
    });

    const matWood = makeMat('mat_wand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood',
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_wand_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoMode: 'warm'
    });
    const matDarkMetal = makeMat('mat_wand_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wand_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wand_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_wand_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.09, metalness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.38,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 1.4, pulseAmpRange: [0.84, 1.16] });

    const matHalo = makeMat('mat_wand_halo', 'glass_clear', {
        color: haloHex, roughness: 0.10, metalness: 0.06,
        transparent: true, opacity: nightMode ? 0.30 : 0.20, depthWrite: false,
        emissive: haloHex, emissiveIntensity: nightMode ? 0.65 : 0.18,
        dayEmissive: haloHex, dayEmissiveIntensity: 0.18,
        nightEmissive: haloHex, nightEmissiveIntensity: 0.65,
        nightUseAccent: true, transparentLayer: 'outer'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const cHex = rHex(applied.accentColor, p.crystal);
        const hHex = rHex(applied.accentColor, p.halo);
        if (matByName.mat_wand_wood) matByName.mat_wand_wood.color.set(p.wood);
        if (matByName.mat_wand_gold) matByName.mat_wand_gold.color.set(p.gold);
        if (matByName.mat_wand_dark_metal) matByName.mat_wand_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_wand_grip) matByName.mat_wand_grip.color.set(p.grip);
        if (matByName.mat_wand_tassel) matByName.mat_wand_tassel.color.set(p.tassel);
        if (matByName.mat_wand_crystal) {
            matByName.mat_wand_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_wand_crystal, cHex, 0.38);
            setNightEmissive(matByName.mat_wand_crystal, cHex, 1.55);
        }
        if (matByName.mat_wand_halo) {
            matByName.mat_wand_halo.color.set(hHex);
            matByName.mat_wand_halo.opacity = applied.nightMode ? 0.30 : 0.20;
            setDayEmissive(matByName.mat_wand_halo, hHex, 0.18);
            setNightEmissive(matByName.mat_wand_halo, hHex, 0.65);
        }
    });

    // 1. Ergonomic wrapped grip + pommel locked to [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted winged arcane guard above grip
    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.018 * S], [-hw * 0.68, -0.018 * S], [0, -0.028 * S],
        [hw * 0.68, -0.018 * S], [hw, 0.018 * S], [hw * 0.84, 0.040 * S],
        [hw * 0.34, 0.024 * S], [0, 0.042 * S], [-hw * 0.34, 0.024 * S], [-hw * 0.84, 0.040 * S]
    ], L.guardThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('wand_handguard', guardGeo, matGold));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.18, 0.056 * S, 0.056 * S, 0.012 * S, 2, 2.45));
    const guardBoss = markNamedPart(makeMesh('wand_guard_boss', bossGeo, matDarkMetal));
    guardBoss.position.set(0, guardY + 0.008 * S, 0);
    animGroup.add(guardBoss);
    bossGeo.dispose();

    const runeDecalMat = makeCanvasDecal('mat_wand_rune_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = crystalHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.34 : w * 0.14;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.30, dayEmissive: crystalHex, dayEmissiveIntensity: 0.25, nightEmissive: crystalHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });

    mountSurfaceDecal('wand_guard_crest_l', guardBoss, runeDecalMat, [0.040 * S, 0.040 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });
    mountSurfaceDecal('wand_guard_crest_r', guardBoss, runeDecalMat, [0.040 * S, 0.040 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const wingBead = makeMesh(`wand_guard_tip_${sz > 0 ? 'f' : 'b'}`, studGeo, matCrystal, false);
        wingBead.position.set(0, guardY + 0.024 * S, sz * (hw - 0.010 * S));
        animGroup.add(wingBead);
        for (const sx of [-1, 1]) {
            const rivet = makeMesh(`wand_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matDarkMetal);
            rivet.position.set(sx * (L.guardThickX * 0.48), guardY + 0.006 * S, sz * (hw * 0.56));
            animGroup.add(rivet);
        }
    }
    studGeo.dispose();

    // 3. Tapered carved wooden shaft + spiral gold filigree + mid collar
    const shaftBaseY = guardY + 0.022 * S;
    const shaftTopY = shaftBaseY + L.shaftLen;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 1.12, 0],
        [L.rShaftBase, L.shaftLen * 0.14],
        [L.rShaftBase * 0.86, L.shaftLen * 0.45],
        [L.rShaftTop * 1.10, L.shaftLen * 0.78],
        [L.rShaftTop * 1.32, L.shaftLen * 0.94],
        [L.rShaftTop * 1.18, L.shaftLen],
        [0, L.shaftLen]
    ], lodSeg(12, 8), null, 38);
    const shaftMesh = markNamedPart(makeMesh('wand_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftBaseY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const ribbonGeo = bakeConvexEdgeHighlight(wrapRibbonOnSurface(
        (_y, t) => L.rShaftBase * (1 - t) + L.rShaftTop * t + 0.0018 * S,
        shaftBaseY + L.shaftLen * 0.12,
        shaftTopY - L.shaftLen * 0.12,
        { turns: 2.25, samples: 44, thickness: 0.0042 * S, width: 0.011 * S, embed: 0.0012 * S, profile: 'strap' }
    ), 0.12);
    animGroup.add(makeMesh('wand_shaft_filigree', ribbonGeo, matGold));
    ribbonGeo.dispose();

    const collarY = shaftBaseY + L.shaftLen * 0.52;
    const rMid = (L.rShaftBase + L.rShaftTop) * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S],
        [rMid * 1.24, -0.015 * S],
        [rMid * 1.48, -0.005 * S],
        [rMid * 1.48, 0.005 * S],
        [rMid * 1.24, 0.015 * S],
        [0, 0.015 * S]
    ], lodSeg(12, 8), null, 35), 0.12);
    const collarMesh = makeMesh('wand_shaft_collar', collarGeo, matGold);
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // 4. Oversized lotus crown cup, 4 curved claw prongs, and decorative wing scrolls
    const cupBaseY = shaftTopY - 0.012 * S;
    const cupH = 0.056 * S;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.25, 0],
        [L.rCup * 0.72, cupH * 0.35],
        [L.rCup * 1.15, cupH * 0.76],
        [L.rCup * 1.02, cupH],
        [0, cupH]
    ], lodSeg(14, 8), null, 35), 0.14);
    const cupMesh = markNamedPart(makeMesh('wand_crown_cup', cupGeo, matGold));
    cupMesh.position.set(0, cupBaseY, 0);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const seatGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.72, 0], [L.rCup * 0.62, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(10, 8), null, 30);
    const seatMesh = makeMesh('wand_crystal_seat', seatGeo, matDarkMetal);
    seatMesh.position.set(0, cupBaseY + cupH - 0.006 * S, 0);
    animGroup.add(seatMesh);
    seatGeo.dispose();

    const crownCenterY = cupBaseY + cupH + L.crownH * 0.44;
    const prongR = L.crownW * 0.48;
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), 0.14);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const pts = [
            [ca * L.rCup * 0.84, cupBaseY + cupH * 0.65, sa * L.rCup * 0.84],
            [ca * prongR * 0.96, cupBaseY + cupH + L.crownH * 0.24, sa * prongR * 0.96],
            [ca * prongR * 1.04, cupBaseY + cupH + L.crownH * 0.56, sa * prongR * 1.04],
            [ca * prongR * 0.58, cupBaseY + cupH + L.crownH * 0.86, sa * prongR * 0.58]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [0.014 * S, 0.012 * S, 0.009 * S, 0.0045 * S], lodSeg(12, 8), 6, {
            profile: 'd_trim', aspect: 1.25, normalHint: [ca, 0.2, sa], capEnds: true
        }), 0.14);
        animGroup.add(makeMesh(`wand_crown_prong_${i}`, prongGeo, matGold));
        prongGeo.dispose();

        const finial = makeMesh(`wand_crown_finial_${i}`, finialGeo, matCrystal, false);
        finial.position.set(ca * prongR * 1.02, cupBaseY + cupH + L.crownH * 0.56, sa * prongR * 1.02);
        animGroup.add(finial);
    }
    finialGeo.dispose();

    for (const sz of [-1, 1]) {
        const scrollPts = [
            [0.010 * S, -0.014 * S],
            [sz * L.crownW * 0.34, -0.008 * S],
            [sz * L.crownW * 0.54, 0.026 * S],
            [sz * L.crownW * 0.44, 0.062 * S],
            [sz * L.crownW * 0.26, 0.044 * S],
            [sz * L.crownW * 0.16, 0.014 * S]
        ];
        const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scrollPts, 0.018 * S, 0.004 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.14);
        const scrollMesh = makeMesh(`wand_crown_scroll_${sz > 0 ? 'f' : 'b'}`, scrollGeo, matGold);
        scrollMesh.position.set(0, cupBaseY + cupH * 0.85, 0);
        animGroup.add(scrollMesh);
        scrollGeo.dispose();
    }

    // 5. Floating faceted hero crystal + volumetric halo + crystal shards under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    }));

    const halfCH = L.crystalH * 0.5;
    const rawCrystalGeo = makeLatheProfile([
        [0, -halfCH],
        [L.rCrystal * 0.78, -halfCH * 0.38],
        [L.rCrystal, halfCH * 0.06],
        [L.rCrystal * 0.72, halfCH * 0.56],
        [0, halfCH]
    ], 6, null, 20);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo, true), 0.16);
    const crystalPair = makeVolumetricShellPair('wand_hero_crystal', crystalGeo, matCrystal, matHalo, {
        coreScale: 0.84, gltfSafeOpaqueCore: true
    });
    crystalPair.coreMesh.userData.allowFloat = true;
    crystalPair.haloMesh.userData.allowFloat = true;
    corePivot.add(crystalPair.group);
    crystalGeo.dispose();

    const shardRaw = makeLatheProfile([
        [0, -0.022 * S], [0.011 * S, -0.004 * S], [0.009 * S, 0.010 * S], [0, 0.026 * S]
    ], 5, null, 20);
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw, true), 0.15);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + 0.35;
        const rOrb = L.rCrystal * 1.42;
        const shard = makeMesh(`wand_crystal_shard_${i}`, shardGeo, matCrystal, false);
        shard.position.set(Math.cos(ang) * rOrb, (i - 1) * 0.014 * S, Math.sin(ang) * rOrb);
        shard.rotation.set(0.28 * Math.sin(ang), ang, -0.28 * Math.cos(ang));
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // 6. Optional counter-rotating astrolabe orbit rings (structure knob)
    if (L.hasOrbitRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, crownCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.46, 0, 0.24] });
        const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.0055 * S, 8, lodSeg(26, 16)), 0.12);
        const ring1Mesh = makeMesh('wand_orbit_ring_outer', ring1Geo, matGold, false);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const ringBeadGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const b1 = makeMesh(`wand_ring1_gem_${sgn > 0 ? 'a' : 'b'}`, ringBeadGeo, matCrystal, false);
            b1.position.set(sgn * L.rRing1, 0, 0);
            b1.userData.allowFloat = true;
            ring1Offset.add(b1);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, crownCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.52, 0.4, -0.32] });
        const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.0045 * S, 8, lodSeg(24, 14)), 0.12);
        const ring2Mesh = makeMesh('wand_orbit_ring_inner', ring2Geo, matDarkMetal, false);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        for (const sgn of [-1, 1]) {
            const b2 = makeMesh(`wand_ring2_gem_${sgn > 0 ? 'a' : 'b'}`, ringBeadGeo, matGold, false);
            b2.position.set(0, sgn * L.rRing2, 0);
            b2.userData.allowFloat = true;
            ring2Offset.add(b2);
        }
        ringBeadGeo.dispose();
    }

    // 7. Pommel ring + skinned flowing mage ribbon tassel
    const pommelRingGeo = new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 6, 12);
    const pommelRing = makeMesh('wand_pommel_ring', pommelRingGeo, matGold);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.009 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.014 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('wand_pommel_tassel', [
        [0, 0, 0],
        [0.007 * S, -0.058 * S, -0.009 * S],
        [0.013 * S, -0.125 * S, -0.015 * S]
    ], [0.012 * S, 0.020 * S, 0.006 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 8. Standard sockets & analytical collider
    const tipY = crownCenterY + halfCH + 0.025 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wand_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}