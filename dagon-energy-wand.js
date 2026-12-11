// Asset: dagon_energy_wand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi arcane burst wand with swept prong calyx, counter-rotating rune rings & volumetric core
// Rig: handheld_showcase | Pivot: grip-center [0,0,0] | Tip: +Y

export const meta = {
    id: 'dagon_energy_wand',
    name: 'Dagon Energy Wand',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_focus', 'energy_core'],
    sceneTags: ['weapon', 'wand', 'scepter', 'dagon', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wandLength: { type: 'number', group: 'proportion', default: 0.68, min: 0.54, max: 0.86, step: 0.04 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        crownStyle: { type: 'select', group: 'structure', default: 'ringed_core', options: ['twin_crest', 'ringed_core', 'imperial_burst'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dagon Level 5 Scepter', values: { rarity: 'legendary', accentColor: '', wandLength: 0.68, crownWidth: 0.26, crownStyle: 'ringed_core', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Spark Wand', values: { rarity: 'rare', accentColor: '', wandLength: 0.54, crownWidth: 0.20, crownStyle: 'twin_crest', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archmage Burst Staff', values: { rarity: 'legendary', accentColor: '', wandLength: 0.86, crownWidth: 0.34, crownStyle: 'imperial_burst', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Dagon', values: { rarity: 'epic', accentColor: '#FF3B6B', wandLength: 0.72, crownWidth: 0.28, crownStyle: 'ringed_core', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Azure Tempest Wand', values: { rarity: 'epic', accentColor: '#00E5FF', wandLength: 0.64, crownWidth: 0.32, crownStyle: 'imperial_burst', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_mage_chibi', 'mana_crystal_potion', 'spellbook_grimoire', 'arcane_burst_bolt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeStrutBetween,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wandLength = clamp(options.wandLength, 0.54, 0.86, 0.68);
    const crownWidth = clamp(options.crownWidth, 0.20, 0.34, 0.26);
    const crownStyle = pick(options.crownStyle, ['twin_crest', 'ringed_core', 'imperial_burst'], 'ringed_core');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, wandLength, crownWidth, crownStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { metal: '#B8C4D0', dark: '#303846', shaft: '#5E4028', grip: '#3A2C26', tassel: '#2F6FD6', glow: '#00E5FF', halo: '#6CEBFF' },
        epic: { metal: '#C8A6C9', dark: '#2E263D', shaft: '#4A2E44', grip: '#352538', tassel: '#9C4CE0', glow: '#D45BFF', halo: '#F0A8FF' },
        legendary: { metal: '#D4A24C', dark: '#342830', shaft: '#6E2E2B', grip: '#4A2B1F', tassel: '#C93B4B', glow: '#FF3B5C', halo: '#FF8A9E' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);
    const haloHex = resolveHex(accentColor, pal.halo);

    const hasRings = crownStyle !== 'twin_crest';
    const hasTassel = crownStyle !== 'twin_crest';
    const isImperial = crownStyle === 'imperial_burst';

    const L = strictLayout({
        S,
        gripLen: 0.23 * S,
        rGrip: 0.022 * S,
        shaftLen: wandLength * 0.56 * S,
        rShaftBase: 0.024 * S,
        rShaftTop: 0.032 * S,
        calyxW: crownWidth * S,
        calyxThickX: 0.068 * S,
        housingW: 0.088 * S,
        housingH: 0.092 * S,
        housingD: 0.118 * S,
        prongH: wandLength * 0.42 * S,
        rCore: (0.044 + (crownWidth - 0.20) * 0.08) * S,
        rRing1: (crownWidth * 0.44) * S,
        rRing2: (crownWidth * 0.55) * S,
        tipY: (0.115 + wandLength * 0.96) * S
    });

    const matGold = makeMat('mat_wand_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_wand_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matShaft = makeMat('mat_wand_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.70, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wand_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wand_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_wand_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.42, 1.55] });

    const matHalo = makeMat('mat_wand_halo', 'glass_clear', {
        color: haloHex, roughness: 0.08, metalness: 0.08,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide,
        emissive: haloHex, emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: haloHex, dayEmissiveIntensity: 0.25,
        nightEmissive: haloHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        const h = rHex(applied.accentColor, p.halo);
        if (matByName.mat_wand_gold) matByName.mat_wand_gold.color.set(p.metal);
        if (matByName.mat_wand_dark) matByName.mat_wand_dark.color.set(p.dark);
        if (matByName.mat_wand_shaft) matByName.mat_wand_shaft.color.set(p.shaft);
        if (matByName.mat_wand_grip) matByName.mat_wand_grip.color.set(p.grip);
        if (matByName.mat_wand_tassel) matByName.mat_wand_tassel.color.set(p.tassel);
        if (matByName.mat_wand_core) {
            matByName.mat_wand_core.color.set(g);
            setDayEmissive(matByName.mat_wand_core, g, 0.45);
            setNightEmissive(matByName.mat_wand_core, g, 1.55);
        }
        if (matByName.mat_wand_halo) {
            matByName.mat_wand_halo.color.set(h);
            setDayEmissive(matByName.mat_wand_halo, h, 0.25);
            setNightEmissive(matByName.mat_wand_halo, h, 0.85);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.014 * S, 0.008 * S],
        [0.030 * S, 0.032 * S],
        [0.022 * S, 0.056 * S],
        [0.032 * S, 0.072 * S],
        [0, 0.080 * S]
    ], 14));
    const pommelFinial = markNamedPart(makeMesh('wand_pommel_finial', pommelFinialGeo, matGold));
    pommelFinial.position.set(0, gripRes.pommelBottomY - 0.062 * S, 0);
    animGroup.add(pommelFinial);
    pommelFinialGeo.dispose();

    const shaftStartY = gripRes.topY - 0.018 * S;
    const calyxY = shaftStartY + L.shaftLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 1.12, 0.006 * S],
        [L.rShaftBase * 0.92, L.shaftLen * 0.22],
        [L.rShaftBase * 1.18, L.shaftLen * 0.52],
        [L.rShaftTop * 0.96, L.shaftLen * 0.80],
        [L.rShaftTop * 1.32, L.shaftLen + 0.024 * S],
        [0, L.shaftLen + 0.030 * S]
    ], 14));
    const shaftMesh = markNamedPart(makeMesh('wand_shaft_core', shaftGeo, matShaft));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 1.38, 0.004 * S],
        [L.rShaftBase * 1.54, 0.016 * S],
        [L.rShaftBase * 1.38, 0.028 * S],
        [0, 0.032 * S]
    ], 14));
    const bandLo = makeMesh('wand_shaft_band_lo', bandGeo, matGold);
    bandLo.position.set(0, shaftStartY + L.shaftLen * 0.20, 0);
    animGroup.add(bandLo);
    const bandHi = makeMesh('wand_shaft_band_hi', bandGeo, matGold);
    bandHi.position.set(0, shaftStartY + L.shaftLen * 0.68, 0);
    bandHi.scale.set(1.12, 1.0, 1.12);
    animGroup.add(bandHi);
    bandGeo.dispose();

    const hw = L.calyxW * 0.5;
    const calyxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.044 * S],
        [-hw * 0.72, -0.022 * S],
        [-hw * 0.26, -0.046 * S],
        [0, -0.056 * S],
        [hw * 0.26, -0.046 * S],
        [hw * 0.72, -0.022 * S],
        [hw, 0.044 * S],
        [hw * 0.82, 0.072 * S],
        [hw * 0.36, 0.036 * S],
        [0, 0.054 * S],
        [-hw * 0.36, 0.036 * S],
        [-hw * 0.82, 0.072 * S]
    ], L.calyxThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const calyxMesh = markNamedPart(makeMesh('wand_calyx_collar', calyxGeo, matGold));
    calyxMesh.position.set(0, calyxY, 0);
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    const housingY = calyxY + 0.050 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.015 * S, 2, 2.45));
    const housingMesh = markNamedPart(makeMesh('wand_calyx_housing', housingGeo, matDark));
    housingMesh.position.set(0, housingY, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `wand_conduit_strut_${sz > 0 ? 'f' : 'b'}`,
            [0, shaftStartY + L.shaftLen * 0.72, sz * (L.rShaftTop * 0.95)],
            [0, calyxY + 0.018 * S, sz * (hw * 0.72)],
            [0.010 * S, 0.008 * S],
            matDark,
            { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`wand_calyx_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGold);
            riv.position.set(sx * (L.calyxThickX * 0.50), calyxY + 0.012 * S, sz * (hw * 0.62));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_wand_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.26, clipCircle: true });

    const decalSize = Math.min(L.housingH, L.housingD) * 0.76;
    mountSurfaceDecal('wand_sigil_l', housingMesh, sigilMat, [decalSize, decalSize], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('wand_sigil_r', housingMesh, sigilMat, [decalSize, decalSize], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const pH = L.prongH;
    const pW = hw * 1.12;
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.022 * S, -0.022 * S],
        [pW * 0.56, 0.010 * S],
        [pW * 1.04, pH * 0.34],
        [pW * 0.96, pH * 0.74],
        [pW * 0.48, pH * 1.02],
        [pW * 0.34, pH * 0.92],
        [pW * 0.68, pH * 0.64],
        [pW * 0.66, pH * 0.32],
        [0.018 * S, 0.036 * S]
    ], 0.034 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);

    const tipCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    for (const [idx, rotY] of [0, Math.PI].entries()) {
        const tag = idx === 0 ? 'f' : 'b';
        const prong = markNamedPart(makeMesh(`wand_prong_${tag}`, prongGeo, matGold));
        prong.position.set(0, housingY + 0.018 * S, 0);
        prong.rotation.y = rotY;
        animGroup.add(prong);

        const cap = makeMesh(`wand_prong_tip_${tag}`, tipCapGeo, matCore, false);
        cap.position.set(0, housingY + 0.018 * S + pH * 0.96, (idx === 0 ? 1 : -1) * (pW * 0.44));
        animGroup.add(cap);
    }
    prongGeo.dispose();

    if (hasRings) {
        const sideProngGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.016 * S, -0.018 * S],
            [pW * 0.44, 0.012 * S],
            [pW * 0.76, pH * 0.32],
            [pW * 0.56, pH * 0.68],
            [pW * 0.36, pH * 0.62],
            [pW * 0.48, pH * 0.30],
            [0.014 * S, 0.028 * S]
        ], 0.026 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);

        for (const [idx, rotY] of [Math.PI * 0.5, -Math.PI * 0.5].entries()) {
            const sideProng = markNamedPart(makeMesh(`wand_prong_${idx === 0 ? 'l' : 'r'}`, sideProngGeo, matDark));
            sideProng.position.set(0, housingY + 0.014 * S, 0);
            sideProng.rotation.y = rotY;
            animGroup.add(sideProng);
        }
        sideProngGeo.dispose();
    }
    tipCapGeo.dispose();

    const coreY = housingY + L.housingH * 0.45 + pH * 0.48;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.4 }
    }));

    const crystalGeo = new THREE.OctahedronGeometry(L.rCore, 0);
    crystalGeo.scale(0.84, 1.48, 0.84);
    const facetedCrystal = bakeConvexEdgeHighlight(makeFaceted(crystalGeo), 0.18);
    const volPair = makeVolumetricShellPair('wand_core_crystal', facetedCrystal, matCore, matHalo, { coreScale: 0.80 });
    volPair.coreMesh.userData.allowFloat = true;
    volPair.haloMesh.userData.allowFloat = true;
    corePivot.add(volPair.group);
    facetedCrystal.dispose();

    const apexGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.42, 0)));
    const apexShard = makeMesh('wand_apex_shard', apexGeo, matCore, false);
    apexShard.position.set(0, L.rCore * 1.95, 0);
    apexShard.userData.allowFloat = true;
    corePivot.add(apexShard);
    apexGeo.dispose();

    if (hasRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.38, 0, 0.24] });
        const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.010 * S, 8, 24), 0.12);
        const ring1Mesh = makeMesh('wand_arcane_ring_1', ring1Geo, matGold);
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        ring1Geo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            const pip = makeMesh(`wand_ring1_pip_${i}`, pipGeo, matCore, false);
            pip.position.set(Math.cos(ang) * L.rRing1, Math.sin(ang) * L.rRing1, 0);
            pip.userData.allowFloat = true;
            ring1Off.add(pip);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -26, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.46, 0.34, -0.28] });
        const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.008 * S, 8, 24), 0.12);
        const ring2Mesh = makeMesh('wand_arcane_ring_2', ring2Geo, matDark);
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        ring2Geo.dispose();

        for (let i = 0; i < 2; i++) {
            const ang = i * Math.PI;
            const pip = makeMesh(`wand_ring2_pip_${i}`, pipGeo, matGold);
            pip.position.set(Math.cos(ang) * L.rRing2, Math.sin(ang) * L.rRing2, 0);
            pip.userData.allowFloat = true;
            ring2Off.add(pip);
        }
        pipGeo.dispose();
    }

    if (isImperial) {
        const vialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.015 * S, 0.006 * S],
            [0.018 * S, 0.036 * S],
            [0.015 * S, 0.064 * S],
            [0, 0.070 * S]
        ], 10));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.034 * S, 0.005 * S, 2, 2.4));
        for (const [idx, sz] of [-1, 1].entries()) {
            const vialZ = sz * (L.housingD * 0.56);
            const vial = makeMesh(`wand_charge_vial_${idx === 0 ? 'b' : 'f'}`, vialGeo, matCore, false);
            vial.position.set(0, calyxY - 0.032 * S, vialZ);
            animGroup.add(vial);

            const cap = makeMesh(`wand_vial_cap_${idx === 0 ? 'b' : 'f'}`, capGeo, matGold);
            cap.position.set(0, calyxY + 0.038 * S, vialZ);
            animGroup.add(cap);
        }
        vialGeo.dispose();
        capGeo.dispose();
    }

    if (hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('wand_pommel_ring', ringGeo, matGold);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.068 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.074 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('wand_pommel_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.010 * S],
            [0.015 * S, -0.142 * S, -0.018 * S]
        ], [0.015 * S, 0.023 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wand_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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