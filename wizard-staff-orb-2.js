// Asset: wizard_staff_orb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'wizard_staff_orb',
    name: 'Arcane Wizard Orb Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'staff', 'wizard', 'mage', 'orb', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.48, max: 1.96, step: 0.08 },
        crownSpan: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.48, step: 0.04 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Archmage Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.72, crownSpan: 0.38, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Oak Rod', values: { rarity: 'rare', accentColor: '', staffLength: 1.48, crownSpan: 0.30, hasOrbitRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Celestial Scepter', values: { rarity: 'legendary', accentColor: '', staffLength: 1.96, crownSpan: 0.48, hasOrbitRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Void Conduit', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.76, crownSpan: 0.40, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Elder Crook', values: { rarity: 'epic', accentColor: '#FF3B6B', staffLength: 1.64, crownSpan: 0.44, hasOrbitRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_mage_hero', 'spellbook_grimoire', 'crystal_mana_potion', 'wizard_pointed_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.48, 1.96, 1.72);
    const crownSpan = clamp(options.crownSpan, 0.30, 0.48, 0.38);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownSpan, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#7C5332', brass: '#9AA7B8', iron: '#353C47', grip: '#4A3121', cloth: '#2F6FD6', orb: '#3BC9FF', glass: '#8FD3F4' },
        epic: { wood: '#4D364C', brass: '#C79B52', iron: '#2A2736', grip: '#3B2838', cloth: '#8E44AD', orb: '#C056FF', glass: '#D8B4FE' },
        legendary: { wood: '#6E4726', brass: '#D4A24C', iron: '#2E3440', grip: '#5A3A22', cloth: '#C93B4B', orb: '#00E5FF', glass: '#8FD3F4' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.orb);

    const totalH = staffLength * S;
    const crownH = Math.max(0.38 * S, totalH * 0.28);
    const shaftTopY = totalH * 0.46 - crownH * 0.62;
    const shaftBotY = -(totalH - (shaftTopY + crownH));
    const orbCenterY = shaftTopY + crownH * 0.54;
    const rOrb = clamp(crownSpan * 0.27, 0.075, 0.13, 0.10) * S;

    const L = strictLayout({
        S,
        totalH,
        crownH,
        crownW: crownSpan * S,
        shaftTopY,
        shaftBotY,
        gripHalfH: 0.13 * S,
        offhandY: -0.28 * S,
        rShaft: 0.025 * S,
        rGrip: 0.029 * S,
        rCapital: 0.068 * S,
        rFerrule: 0.036 * S,
        orbCenterY,
        rOrb,
        rRing1: rOrb * 1.56,
        rRing2: rOrb * 1.28,
        tipFxY: orbCenterY + rOrb * 1.58,
        hasOrbitRings
    });

    const matWood = makeMat('mat_staff_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_staff_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matCloth = makeMat('mat_staff_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matOrbCore = makeMat('mat_staff_orb_core', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matRuneGlow = makeMat('mat_staff_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matOrbGlass = makeMat('mat_staff_orb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.32 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });

    registerMaterialEffect(matOrbCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.orb);
        if (matByName.mat_staff_wood) matByName.mat_staff_wood.color.set(p.wood);
        if (matByName.mat_staff_brass) matByName.mat_staff_brass.color.set(p.brass);
        if (matByName.mat_staff_iron) matByName.mat_staff_iron.color.set(p.iron);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_cloth) matByName.mat_staff_cloth.color.set(p.cloth);
        if (matByName.mat_staff_orb_core) {
            matByName.mat_staff_orb_core.color.set(g);
            setDayEmissive(matByName.mat_staff_orb_core, g, 0.45);
            setNightEmissive(matByName.mat_staff_orb_core, g, 1.65);
        }
        if (matByName.mat_staff_rune_glow) {
            matByName.mat_staff_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_staff_rune_glow, g, 0.35);
            setNightEmissive(matByName.mat_staff_rune_glow, g, 1.45);
        }
        if (matByName.mat_staff_orb_glass) {
            matByName.mat_staff_orb_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_staff_orb_glass, g, 0.08);
            setNightEmissive(matByName.mat_staff_orb_glass, g, 0.32);
        }
    });

    // 1. Primary Tapered Carved Wood Shaft (Lathe watertight solid)
    const shaftGroup = markNamedPart(makeGroup('staff_shaft_assembly'));
    animGroup.add(shaftGroup);

    const shaftProfile = [
        [0, L.shaftBotY + 0.08 * S],
        [L.rShaft * 0.80, L.shaftBotY + 0.08 * S],
        [L.rShaft * 0.88, L.offhandY - 0.12 * S],
        [L.rShaft * 1.02, L.offhandY],
        [L.rShaft * 0.94, -L.gripHalfH - 0.01 * S],
        [L.rGrip * 0.96, 0],
        [L.rShaft * 0.98, L.gripHalfH + 0.01 * S],
        [L.rShaft * 1.12, L.shaftTopY - 0.14 * S],
        [L.rShaft * 1.45, L.shaftTopY - 0.02 * S],
        [0, L.shaftTopY - 0.02 * S]
    ];
    const shaftGeo = makeLatheProfile(shaftProfile, 14);
    shaftGroup.add(markNamedPart(makeMesh('staff_wood_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    // Primary & Offhand Spiral Leather Grips + Brass Bolsters
    const mainWrapGeo = wrapRibbonOnSurface(L.rGrip, -L.gripHalfH, L.gripHalfH, {
        turns: 6, samples: 72, thickness: 0.0055 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    shaftGroup.add(markNamedPart(makeMesh('staff_grip_wrap', mainWrapGeo, matGrip)));
    mainWrapGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.04, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 4.5, samples: 56, thickness: 0.005 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    shaftGroup.add(markNamedPart(makeMesh('staff_offhand_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    const collarProfile = (rMid, h) => [
        [0, -h * 0.5], [rMid * 0.86, -h * 0.5], [rMid, -h * 0.25],
        [rMid * 1.08, 0], [rMid, h * 0.25], [rMid * 0.86, h * 0.5], [0, h * 0.5]
    ];
    const collarSpecs = [
        { name: 'grip_collar_top', y: L.gripHalfH + 0.014 * S, r: L.rGrip * 1.32, h: 0.036 * S },
        { name: 'grip_collar_bot', y: -L.gripHalfH - 0.014 * S, r: L.rGrip * 1.30, h: 0.036 * S },
        { name: 'offhand_collar_bot', y: L.offhandY - 0.105 * S, r: L.rShaft * 1.28, h: 0.030 * S }
    ];
    for (const c of collarSpecs) {
        const cGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile(c.r, c.h), 12), 0.12);
        const cMesh = makeMesh(c.name, cGeo, matBrass);
        cMesh.position.set(0, c.y, 0);
        shaftGroup.add(cMesh);
        cGeo.dispose();
    }

    // 2. Chunky Counterweight Butt Ferrule & Grounding Crystal
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY + 0.015 * S],
        [L.rFerrule * 0.42, L.shaftBotY + 0.025 * S],
        [L.rFerrule * 1.08, L.shaftBotY + 0.075 * S],
        [L.rFerrule * 0.92, L.shaftBotY + 0.125 * S],
        [L.rFerrule * 1.18, L.shaftBotY + 0.150 * S],
        [L.rShaft * 0.98, L.shaftBotY + 0.180 * S],
        [0, L.shaftBotY + 0.180 * S]
    ], 12), 0.14);
    shaftGroup.add(markNamedPart(makeMesh('staff_butt_ferrule', ferruleGeo, matIron)));
    ferruleGeo.dispose();

    const buttCapRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile(L.rFerrule * 1.24, 0.032 * S), 12), 0.14);
    const buttCapRing = makeMesh('staff_butt_brass_band', buttCapRingGeo, matBrass);
    buttCapRing.position.set(0, L.shaftBotY + 0.148 * S, 0);
    shaftGroup.add(buttCapRing);
    buttCapRingGeo.dispose();

    const buttCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rFerrule * 0.72, 0)), 0.14);
    buttCrystalGeo.scale(0.85, 1.45, 0.85);
    const buttCrystal = makeMesh('staff_butt_crystal', buttCrystalGeo, matRuneGlow, false);
    buttCrystal.position.set(0, L.shaftBotY + 0.008 * S, 0);
    shaftGroup.add(buttCrystal);
    buttCrystalGeo.dispose();

    // 3. Oversized Arcane Capital Collar, Medallions & Circular Rune Decals
    const crownGroup = markNamedPart(makeGroup('staff_crown_assembly'));
    animGroup.add(crownGroup);

    const capitalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftTopY - 0.095 * S],
        [L.rShaft * 1.38, L.shaftTopY - 0.095 * S],
        [L.rCapital * 0.78, L.shaftTopY - 0.055 * S],
        [L.rCapital * 1.12, L.shaftTopY - 0.012 * S],
        [L.rCapital * 0.96, L.shaftTopY + 0.032 * S],
        [L.rCapital * 1.22, L.shaftTopY + 0.068 * S],
        [L.rCapital * 0.72, L.shaftTopY + 0.095 * S],
        [0, L.shaftTopY + 0.095 * S]
    ], 14), 0.14);
    const capitalMesh = markNamedPart(makeMesh('staff_crown_capital', capitalGeo, matBrass));
    crownGroup.add(capitalMesh);
    capitalGeo.dispose();

    const cradleCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCapital * 1.26, 0.125 * S, L.rCapital * 1.48, 0.018 * S, 2, 2.5), 0.12);
    const cradleCore = markNamedPart(makeMesh('staff_capital_housing', cradleCoreGeo, matIron));
    cradleCore.position.set(0, L.shaftTopY + 0.012 * S, 0);
    crownGroup.add(cradleCore);
    cradleCoreGeo.dispose();

    // Circular Arcane Rune Seal Decal (mounted on both +X and -X capital faces)
    const runeSealMat = makeCanvasDecal('mat_staff_rune_seal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.28 : w * 0.11;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.25, emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.15, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });

    const rMed = 0.044 * S;
    const medPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        medPts.push([Math.cos(a) * rMed, Math.sin(a) * rMed]);
    }
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.020 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const med = makeMesh(`staff_capital_medallion_${sx > 0 ? 'l' : 'r'}`, medGeo, matBrass);
        med.position.set(sx * (L.rCapital * 0.66), L.shaftTopY + 0.012 * S, 0);
        crownGroup.add(med);
        mountSurfaceDecal(`staff_rune_seal_${sx > 0 ? 'l' : 'r'}`, med, runeSealMat, [rMed * 1.72, rMed * 1.72], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: crownGroup
        });
    }
    medGeo.dispose();

    // 4. Sweeping Sculpted Crescent Prongs & Asymmetric Hero Finial
    const hw = L.crownW * 0.5;
    const prongY0 = L.shaftTopY + 0.04 * S;
    const prongYMid = L.orbCenterY + 0.01 * S;
    const prongYTop = L.orbCenterY + L.rOrb * 1.38;

    for (const sz of [-1, 1]) {
        const sideTag = sz > 0 ? 'f' : 'b';
        const sweepBoost = sz > 0 ? 1.06 : 0.94;
        const pts = [
            [0, prongY0, sz * (L.rCapital * 0.42)],
            [0, prongY0 + 0.06 * S, sz * (hw * 0.72 * sweepBoost)],
            [0, prongYMid - 0.03 * S, sz * (hw * 1.02 * sweepBoost)],
            [0, prongYMid + 0.09 * S, sz * (hw * 0.92 * sweepBoost)],
            [0, prongYTop, sz * (hw * 0.42 * sweepBoost)]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [
            0.030 * S, 0.028 * S, 0.025 * S, 0.020 * S, 0.011 * S
        ], 18, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, sz] }), 0.14);
        crownGroup.add(markNamedPart(makeMesh(`staff_main_prong_${sideTag}`, prongGeo, matBrass)));
        prongGeo.dispose();

        // Dark iron inner spline rib for layered depth
        const innerPts = [
            [0, prongY0 + 0.01 * S, sz * (L.rCapital * 0.34)],
            [0, prongY0 + 0.06 * S, sz * (hw * 0.58 * sweepBoost)],
            [0, prongYMid - 0.01 * S, sz * (hw * 0.84 * sweepBoost)],
            [0, prongYMid + 0.08 * S, sz * (hw * 0.74 * sweepBoost)]
        ];
        const innerGeo = makeTaperedTube(innerPts, [0.018 * S, 0.016 * S, 0.014 * S, 0.009 * S], 14, 8, { profile: 'round' });
        crownGroup.add(makeMesh(`staff_prong_inner_rib_${sideTag}`, innerGeo, matIron));
        innerGeo.dispose();

        // Chunky prong shoulder knuckle & tip crystal claw
        const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.044 * S, 0.012 * S, 2, 2.5), 0.14);
        const knuckle = makeMesh(`staff_prong_knuckle_${sideTag}`, knuckleGeo, matIron);
        knuckle.position.set(0, prongYMid - 0.02 * S, sz * (hw * 0.98 * sweepBoost));
        crownGroup.add(knuckle);
        knuckleGeo.dispose();

        const tipPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.14);
        const tipPip = makeMesh(`staff_prong_tip_gem_${sideTag}`, tipPipGeo, matRuneGlow, false);
        tipPip.position.set(0, prongYTop + 0.008 * S, sz * (hw * 0.40 * sweepBoost));
        crownGroup.add(tipPip);
        tipPipGeo.dispose();
    }

    // Secondary Lateral Cross-Prongs (+X / -X) for 360-degree silhouette richness
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const latPts = [
            [sx * (L.rCapital * 0.42), prongY0 + 0.01 * S, 0],
            [sx * (hw * 0.64), prongY0 + 0.08 * S, 0],
            [sx * (hw * 0.76), prongYMid - 0.01 * S, 0],
            [sx * (hw * 0.54), prongYMid + 0.08 * S, 0]
        ];
        const latGeo = bakeConvexEdgeHighlight(makeTaperedTube(latPts, [
            0.022 * S, 0.020 * S, 0.017 * S, 0.010 * S
        ], 14, 8, { profile: 'd_trim', aspect: 1.2, normalHint: [sx, 0, 0] }), 0.14);
        crownGroup.add(makeMesh(`staff_side_prong_${sTag}`, latGeo, matBrass));
        latGeo.dispose();
    }

    // Asymmetric Arcane Wing Crest on +Z Shoulder
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.05 * S], [0.065 * S, -0.02 * S], [0.095 * S, 0.045 * S],
        [0.045 * S, 0.078 * S], [0.010 * S, 0.032 * S]
    ], 0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const wingCrest = markNamedPart(makeMesh('staff_asymmetric_crest', crestGeo, matBrass));
    wingCrest.position.set(0, prongY0 + 0.045 * S, hw * 0.64);
    crownGroup.add(wingCrest);
    crestGeo.dispose();

    // Lower Orb Pedestal Chalice
    const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftTopY + 0.075 * S],
        [L.rCapital * 0.44, L.shaftTopY + 0.075 * S],
        [L.rCapital * 0.76, L.shaftTopY + 0.125 * S],
        [L.rCapital * 0.56, L.shaftTopY + 0.142 * S],
        [0, L.shaftTopY + 0.118 * S]
    ], 12), 0.14);
    crownGroup.add(makeMesh('staff_orb_chalice', chaliceGeo, matIron));
    chaliceGeo.dispose();

    // 5. Levitating Energy Orb Core (core_pivot -> Volumetric Shell Pair + Inner Faceted Crystal)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.4 }
    }));

    const orbSphereGeo = new THREE.SphereGeometry(L.rOrb, 20, 16);
    const orbVol = makeVolumetricShellPair('staff_arcane_orb', orbSphereGeo, matOrbCore, matOrbGlass, {
        coreScale: 0.60, gltfSafeOpaqueCore: true
    });
    orbVol.coreMesh.userData.allowFloat = true;
    orbVol.haloMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(orbVol.group));
    orbSphereGeo.dispose();

    const innerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb * 0.44, 0)), 0.16);
    const innerCrystal = makeMesh('staff_orb_inner_crystal', innerCrystalGeo, matRuneGlow, false);
    innerCrystal.userData.allowFloat = true;
    corePivot.add(innerCrystal);
    innerCrystalGeo.dispose();

    // 6. Optional Counter-Rotating Astrolabe Rings (structure toggle: hasOrbitRings)
    if (L.hasOrbitRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.24] });
        const r1Geo = new THREE.TorusGeometry(L.rRing1, 0.0105 * S, 8, 28);
        const r1Mesh = makeMesh('staff_astrolabe_ring_outer', r1Geo, matBrass);
        r1Mesh.userData.allowFloat = true;
        ring1Off.add(r1Mesh);
        r1Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.007 * S, 2, 2.4), 0.14);
        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.14);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            const nx = Math.cos(ang) * L.rRing1;
            const ny = Math.sin(ang) * L.rRing1;
            const node = makeMesh(`ring_1_node_${i}`, nodeGeo, i % 2 === 0 ? matBrass : matIron);
            node.position.set(nx, ny, 0);
            node.userData.allowFloat = true;
            ring1Off.add(node);
            if (i % 2 === 0) {
                const pip = makeMesh(`ring_1_gem_${i}`, pipGeo, matRuneGlow, false);
                pip.position.set(Math.cos(ang) * (L.rRing1 + 0.018 * S), Math.sin(ang) * (L.rRing1 + 0.018 * S), 0);
                pip.userData.allowFloat = true;
                ring1Off.add(pip);
            }
        }
        nodeGeo.dispose();
        pipGeo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.38, 0, -0.32] });
        const r2Geo = new THREE.TorusGeometry(L.rRing2, 0.0085 * S, 8, 24);
        const r2Mesh = makeMesh('staff_astrolabe_ring_inner', r2Geo, matIron);
        r2Mesh.userData.allowFloat = true;
        ring2Off.add(r2Mesh);
        r2Geo.dispose();

        const pip2Geo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), 0.14);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2 + Math.PI / 4;
            const pip2 = makeMesh(`ring_2_gem_${i}`, pip2Geo, matRuneGlow, false);
            pip2.position.set(Math.cos(ang) * L.rRing2, Math.sin(ang) * L.rRing2, 0);
            pip2.userData.allowFloat = true;
            ring2Off.add(pip2);
        }
        pip2Geo.dispose();
    }

    // 7. Skinned Arcane Ribbon Tassel (anchored to brass lug under capital)
    const lugY = L.shaftTopY - 0.056 * S;
    const lugZ = -L.rCapital * 0.72;
    const tieRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
    const tieRing = makeMesh('staff_tassel_tie_ring', tieRingGeo, matBrass);
    tieRing.position.set(0, lugY, lugZ);
    tieRing.rotation.y = Math.PI * 0.5;
    crownGroup.add(tieRing);
    tieRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, lugY - 0.012 * S, lugZ - 0.004 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('staff_runic_tassel', [
        [0, 0, 0],
        [0.010 * S, -0.068 * S, -0.018 * S],
        [0.018 * S, -0.142 * S, -0.032 * S]
    ], [0.015 * S, 0.024 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 8. Standard Handheld Weapon Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipFxY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(shaftGroup, { name: 'col_staff_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(crownGroup, { name: 'col_staff_crown', type: 'sphere', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}