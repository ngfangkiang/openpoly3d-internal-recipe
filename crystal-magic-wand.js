// Asset: crystal_magic_wand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Arcane Crystal Wand: wrapped grip, winged sigil collar, spiral-filigree shaft, lotus crescent cradle, faceted volumetric crystal core + counter-rotating astrolabe rings

export const meta = {
    id: 'crystal_magic_wand',
    name: 'Crystal Magic Wand',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_focus', 'energy_core'],
    sceneTags: ['weapon', 'wand', 'magic', 'crystal', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wandLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.44, max: 0.74, step: 0.04 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.02 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Starlight Sovereign Wand', values: { rarity: 'legendary', accentColor: '', wandLength: 0.58, crownWidth: 0.22, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Quartz Wand', values: { rarity: 'rare', accentColor: '', wandLength: 0.44, crownWidth: 0.16, hasOrbitRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archmage Grand Scepter', values: { rarity: 'legendary', accentColor: '', wandLength: 0.74, crownWidth: 0.28, hasOrbitRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Wand', values: { rarity: 'epic', accentColor: '#00E5FF', wandLength: 0.62, crownWidth: 0.24, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Relic Wand', values: { rarity: 'epic', accentColor: '#FF3B6B', wandLength: 0.52, crownWidth: 0.26, hasOrbitRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_crystal_staff', 'starlight_mage_hat', 'mana_potion_flask', 'arcane_spell_tome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wandLength = clamp(options.wandLength, 0.44, 0.74, 0.58);
    const crownWidth = clamp(options.crownWidth, 0.16, 0.28, 0.22);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, wandLength, crownWidth, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#6E4726', brass: '#B8C4D0', darkMetal: '#343B46', grip: '#2D4A78', tassel: '#2F6FD6', crystal: '#38BDF8', glow: '#00E5FF' },
        epic: { wood: '#4E3148', brass: '#C4A8D8', darkMetal: '#262335', grip: '#44285A', tassel: '#9B5DE5', crystal: '#C084FC', glow: '#A855F7' },
        legendary: { wood: '#7E502A', brass: '#D4A24C', darkMetal: '#2E333E', grip: '#4B2E5C', tassel: '#C93B4B', crystal: '#5CE1E6', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const gripLen = 0.20 * S;
    const shaftLen = wandLength * 0.54 * S;
    const crownSpan = crownWidth * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.022 * S,
        guardW: crownSpan * 0.82,
        guardThickX: 0.052 * S,
        collarW: 0.068 * S,
        collarH: 0.072 * S,
        collarD: 0.056 * S,
        sigilD: 0.044 * S,
        shaftLen,
        rShaftBot: 0.022 * S,
        rShaftMid: 0.017 * S,
        rShaftTop: 0.029 * S,
        cupH: 0.068 * S,
        rCupBase: 0.032 * S,
        rCupRim: crownSpan * 0.28,
        crownSpan,
        rCrystal: crownSpan * 0.21,
        crystalH: crownSpan * 0.78,
        rRing1: crownSpan * 0.54,
        rRing2: crownSpan * 0.42,
        hasOrbitRings
    });

    const matWood = makeMat('mat_wand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_wand_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matDarkMetal = makeMat('mat_wand_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wand_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wand_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_wand_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 1.4, pulseAmpRange: [0.78, 1.22] });

    const matHalo = makeMat('mat_wand_halo', 'glass_clear', {
        color: glowHex, roughness: 0.08, metalness: 0.06,
        transparent: true, opacity: nightMode ? 0.34 : 0.22,
        depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matGem = makeMat('mat_wand_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        const c = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_wand_wood) matByName.mat_wand_wood.color.set(p.wood);
        if (matByName.mat_wand_brass) matByName.mat_wand_brass.color.set(p.brass);
        if (matByName.mat_wand_dark_metal) matByName.mat_wand_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_wand_grip) matByName.mat_wand_grip.color.set(p.grip);
        if (matByName.mat_wand_tassel) matByName.mat_wand_tassel.color.set(p.tassel);
        if (matByName.mat_wand_crystal) {
            matByName.mat_wand_crystal.color.set(c);
            setDayEmissive(matByName.mat_wand_crystal, g, 0.38);
            setNightEmissive(matByName.mat_wand_crystal, g, 1.55);
        }
        if (matByName.mat_wand_halo) {
            matByName.mat_wand_halo.color.set(g);
            matByName.mat_wand_halo.opacity = applied.nightMode ? 0.34 : 0.22;
            setDayEmissive(matByName.mat_wand_halo, g, 0.20);
            setNightEmissive(matByName.mat_wand_halo, g, 0.85);
        }
        if (matByName.mat_wand_gem) {
            matByName.mat_wand_gem.color.set(g);
            setDayEmissive(matByName.mat_wand_gem, g, 0.28);
            setNightEmissive(matByName.mat_wand_gem, g, 1.35);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'wand_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const guardWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.024 * S],
        [-hw * 0.68, -0.018 * S],
        [0, -0.032 * S],
        [hw * 0.68, -0.018 * S],
        [hw, 0.024 * S],
        [hw * 0.86, 0.048 * S],
        [hw * 0.38, 0.024 * S],
        [0, 0.044 * S],
        [-hw * 0.38, 0.024 * S],
        [-hw * 0.86, 0.048 * S]
    ], L.guardThickX * 0.72, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const guardWing = markNamedPart(makeMesh('wand_winged_collar', guardWingGeo, matBrass));
    guardWing.position.set(0, guardY, 0);
    animGroup.add(guardWing);
    guardWingGeo.dispose();

    const collarHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.014 * S, 2, 2.4));
    const collarHub = markNamedPart(makeMesh('wand_collar_hub', collarHubGeo, matDarkMetal));
    collarHub.position.set(0, guardY + 0.008 * S, 0);
    animGroup.add(collarHub);
    collarHubGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_wand_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.68 : r * 0.24;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.28,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('wand_sigil_front', collarHub, sigilMat, [L.sigilD, L.sigilD], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('wand_sigil_back', collarHub, sigilMat, [L.sigilD, L.sigilD], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.56, 0.030 * S, 0.032 * S, 0.008 * S, 2, 2.4));
        const tipCap = makeMesh(`wand_guard_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matDarkMetal);
        tipCap.position.set(0, guardY + 0.028 * S, sz * (hw - 0.008 * S));
        animGroup.add(tipCap);
        tipCapGeo.dispose();

        const wingGem = makeMesh(`wand_guard_gem_${sz > 0 ? 'f' : 'b'}`, studGeo, matGem, false);
        wingGem.position.set(0, guardY + 0.032 * S, sz * (hw + 0.004 * S));
        animGroup.add(wingGem);
    }

    const shaftBotY = guardY + 0.024 * S;
    const shaftTopY = shaftBotY + L.shaftLen;
    const evalShaftRadius = (_y, t) => {
        const swell = Math.sin(t * Math.PI) * (-0.004 * S);
        return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * Math.pow(t, 1.35) + swell;
    };
    const shaftPts = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        shaftPts.push([evalShaftRadius(0, t), t * L.shaftLen]);
    }
    shaftPts.push([0, L.shaftLen]);
    const shaftGeo = makeLatheProfile(shaftPts, 14);
    const shaftMesh = markNamedPart(makeMesh('wand_wooden_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftBotY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface(evalShaftRadius, shaftBotY + 0.02 * S, shaftTopY - 0.018 * S, {
        turns: 2.5, samples: 44, thickness: 0.0055 * S, width: 0.011 * S, embed: 0.002 * S, startDeg: 25, profile: 'strap'
    });
    const spiralMesh = markNamedPart(makeMesh('wand_filigree_spiral', spiralGeo, matBrass));
    animGroup.add(spiralMesh);
    spiralGeo.dispose();

    for (const [idx, frac] of [0.36, 0.78].entries()) {
        const rBand = evalShaftRadius(0, frac) + 0.0055 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [rBand * 0.92, -0.012 * S], [rBand * 1.12, -0.004 * S],
            [rBand * 1.12, 0.004 * S], [rBand * 0.92, 0.012 * S], [0, 0.012 * S]
        ], 12), 0.12);
        const band = makeMesh(`wand_shaft_band_${idx}`, bandGeo, matBrass);
        band.position.set(0, shaftBotY + L.shaftLen * frac, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    const cupBaseY = shaftTopY - 0.016 * S;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCupBase, 0.004 * S],
        [L.rCupBase * 1.24, L.cupH * 0.28],
        [L.rCupBase * 0.94, L.cupH * 0.48],
        [L.rCupRim * 0.86, L.cupH * 0.76],
        [L.rCupRim, L.cupH * 0.96],
        [L.rCupRim * 0.78, L.cupH],
        [L.rCupRim * 0.56, L.cupH * 0.74],
        [0, L.cupH * 0.68]
    ], 12), 0.14);
    const cupMesh = markNamedPart(makeMesh('wand_crown_cup', cupGeo, matBrass));
    cupMesh.position.set(0, cupBaseY, 0);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const wellGeo = makeLatheProfile([
        [0, 0], [L.rCupRim * 0.58, 0.004 * S], [L.rCupRim * 0.62, 0.024 * S], [0, 0.026 * S]
    ], 10);
    const wellMesh = makeMesh('wand_crown_well', wellGeo, matDarkMetal);
    wellMesh.position.set(0, cupBaseY + L.cupH * 0.60, 0);
    animGroup.add(wellMesh);
    wellGeo.dispose();

    const coreCenterY = cupBaseY + L.cupH + L.crystalH * 0.54;

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI * 0.25;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const rStart = L.rCupRim * 0.74;
        const rMid = L.crownSpan * 0.42;
        const rEnd = L.crownSpan * 0.30;
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [ca * rStart, cupBaseY + L.cupH * 0.58, sa * rStart],
            [ca * rMid, cupBaseY + L.cupH + L.crystalH * 0.24, sa * rMid],
            [ca * (rMid * 0.94), cupBaseY + L.cupH + L.crystalH * 0.56, sa * (rMid * 0.94)],
            [ca * rEnd, cupBaseY + L.cupH + L.crystalH * 0.80, sa * rEnd]
        ], [0.015 * S, 0.013 * S, 0.010 * S, 0.0045 * S], 14, 8, { profile: 'd_trim', aspect: 1.25 }), 0.14);
        animGroup.add(makeMesh(`wand_crown_prong_${i}`, prongGeo, matBrass));
        prongGeo.dispose();

        const pStud = makeMesh(`wand_prong_stud_${i}`, studGeo, matGem, false);
        pStud.position.set(ca * (L.rCupRim * 0.96), cupBaseY + L.cupH * 0.84, sa * (L.rCupRim * 0.96));
        animGroup.add(pStud);
    }
    studGeo.dispose();

    const rArch = L.crownSpan * 0.50;
    const crescentPts = [];
    for (let i = 0; i <= 14; i++) {
        const a = -Math.PI * 0.62 + (i / 14) * (Math.PI * 1.38);
        crescentPts.push([
            Math.cos(a) * rArch * 0.16,
            coreCenterY + Math.sin(a) * rArch,
            Math.cos(a) * rArch * 0.96
        ]);
    }
    const crescentGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        crescentPts,
        [0.014 * S, 0.018 * S, 0.022 * S, 0.018 * S, 0.007 * S],
        22, 8, { profile: 'd_trim', aspect: 1.35 }
    ), 0.14);
    const crescentMesh = markNamedPart(makeMesh('wand_asymmetric_crescent', crescentGeo, matBrass));
    animGroup.add(crescentMesh);
    crescentGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.4 }
    }));

    const hc = L.crystalH * 0.5;
    const mainCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -hc],
        [L.rCrystal * 0.82, -hc * 0.36],
        [L.rCrystal, hc * 0.12],
        [L.rCrystal * 0.68, hc * 0.56],
        [0, hc]
    ], 6)), 0.18);
    const crystalPair = makeVolumetricShellPair('wand_hero_crystal', mainCrystalGeo, matCrystal, matHalo, {
        coreScale: 0.84, gltfSafeOpaqueCore: true
    });
    crystalPair.coreMesh.userData.allowFloat = true;
    crystalPair.haloMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(crystalPair.group));
    mainCrystalGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -hc * 0.44], [L.rCrystal * 0.38, -hc * 0.08], [L.rCrystal * 0.32, hc * 0.22], [0, hc * 0.54]
    ], 5)), 0.16);
    for (const [idx, cfg] of [
        { pos: [L.rCrystal * 0.52, -hc * 0.22, L.rCrystal * 0.34], rot: [0.24, 0.3, -0.38] },
        { pos: [-L.rCrystal * 0.48, -hc * 0.14, -L.rCrystal * 0.36], rot: [-0.28, -0.4, 0.34] }
    ].entries()) {
        const shard = makeMesh(`wand_crystal_shard_${idx}`, shardGeo, matCrystal, false);
        shard.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        shard.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    if (L.hasOrbitRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.40, 0, 0.24] });
        const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.008 * S, 8, 28), 0.12);
        const ring1Mesh = makeMesh('wand_orbit_ring_outer', ring1Geo, matBrass, false);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.15);
        for (const sgn of [-1, 1]) {
            const orbNode = makeMesh(`wand_orbit_gem_outer_${sgn > 0 ? 'l' : 'r'}`, nodeGeo, matGem, false);
            orbNode.position.set(sgn * L.rRing1, 0, 0);
            orbNode.userData.allowFloat = true;
            ring1Offset.add(orbNode);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.46, 0, -0.30] });
        const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.0065 * S, 8, 24), 0.12);
        const ring2Mesh = makeMesh('wand_orbit_ring_inner', ring2Geo, matBrass, false);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        for (const sgn of [-1, 1]) {
            const innerNode = makeMesh(`wand_orbit_gem_inner_${sgn > 0 ? 'f' : 'b'}`, nodeGeo, matCrystal, false);
            innerNode.position.set(0, 0, sgn * L.rRing2);
            innerNode.scale.setScalar(0.82);
            innerNode.userData.allowFloat = true;
            ring2Offset.add(innerNode);
        }
        nodeGeo.dispose();
    }

    const pommelRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const pommelRing = makeMesh('wand_pommel_ring', pommelRingGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.015 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('wand_pommel_tassel', [
        [0, 0, 0], [0.007 * S, -0.062 * S, -0.009 * S], [0.012 * S, -0.132 * S, -0.014 * S]
    ], [0.014 * S, 0.021 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.014 * S, -0.006 * S], [0.018 * S, -0.022 * S], [0, -0.024 * S]
    ], 10), 0.12);
    const tasselBell = makeMesh('wand_tassel_bell', bellGeo, matBrass);
    tasselBell.position.set(0, 0.003 * S, 0);
    tassel.bones[0].add(tasselBell);
    bellGeo.dispose();

    const tipY = coreCenterY + Math.max(L.crystalH * 0.56, L.hasOrbitRings ? L.rRing1 + 0.02 * S : L.crownSpan * 0.52);

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wand_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}