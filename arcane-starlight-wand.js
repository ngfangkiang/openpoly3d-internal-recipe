// Asset: arcane_starlight_wand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff / mage_chibi) | Rig: handheld_showcase
// Spec: grip-center [0,0,0], +Y tip, counter-rotating rings, volumetric core_pivot, skinned tassel

export const meta = {
    id: 'arcane_starlight_wand',
    name: 'Arcane Starlight Wand',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'wand', 'magic', 'mage', 'staff', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasWingCrests: { type: 'boolean', group: 'structure', default: true },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celestial Archmage Wand', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.56, crownWidth: 0.28, hasWingCrests: true, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Charm Wand', values: { rarity: 'rare', accentColor: '', shaftLength: 0.42, crownWidth: 0.22, hasWingCrests: false, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Astral Scepter', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.72, crownWidth: 0.36, hasWingCrests: true, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlit Astral Beacon', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.62, crownWidth: 0.30, hasWingCrests: true, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Sorcery Rod', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 0.50, crownWidth: 0.34, hasWingCrests: true, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chibi_archmage_hero', 'arcane_spellbook_tome', 'astral_mana_potion', 'magic_rune_circle_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerMaterialEffect, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.42, 0.72, 0.56);
    const crownWidth = clamp(options.crownWidth, 0.22, 0.36, 0.28);
    const hasWingCrests = options.hasWingCrests !== undefined ? Boolean(options.hasWingCrests) : true;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, crownWidth, hasWingCrests, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#6E4726', brass: '#B8C4D0', dark: '#3A414A', grip: '#2F6FD6', cloth: '#2F6FD6', glow: '#00E5FF', halo: '#8FD3F4' },
        epic: { wood: '#4A3248', brass: '#D4A24C', dark: '#2E333B', grip: '#5A3A62', cloth: '#FF3B6B', glow: '#FF3B6B', halo: '#FF8A80' },
        legendary: { wood: '#6E4726', brass: '#D4A24C', dark: '#2E333B', grip: '#5A3A22', cloth: '#C93B4B', glow: '#00E5FF', halo: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.024 * S,
        shaftLen: shaftLength * S,
        rShaftBase: 0.028 * S,
        rShaftTop: 0.036 * S,
        collarH: 0.085 * S,
        collarW: 0.082 * S,
        crownW: crownWidth * S,
        crownH: 0.28 * S,
        crownThickX: 0.056 * S,
        rRingOuter: crownWidth * 0.38 * S,
        rRingInner: crownWidth * 0.26 * S,
        rCoreGem: 0.048 * S,
        wingSpanZ: crownWidth * 0.78 * S,
        hasWingCrests,
        hasPommelTassel
    });

    const matWood = makeMat('mat_wand_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matBrass = makeMat('mat_wand_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkIron = makeMat('mat_wand_dark', 'metal_hardware', { color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_wand_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_wand_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wand_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_wand_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
        nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wand_wood) matByName.mat_wand_wood.color.set(p.wood);
        if (matByName.mat_wand_brass) matByName.mat_wand_brass.color.set(p.brass);
        if (matByName.mat_wand_dark) matByName.mat_wand_dark.color.set(p.dark);
        if (matByName.mat_wand_grip) matByName.mat_wand_grip.color.set(p.grip);
        if (matByName.mat_wand_cloth) matByName.mat_wand_cloth.color.set(p.cloth);
        if (matByName.mat_wand_gem) {
            matByName.mat_wand_gem.color.set(g);
            setDayEmissive(matByName.mat_wand_gem, g, 0.42);
            setNightEmissive(matByName.mat_wand_gem, g, 1.55);
        }
        if (matByName.mat_wand_halo) {
            matByName.mat_wand_halo.color.set(g);
            setDayEmissive(matByName.mat_wand_halo, g, 0.28);
            setNightEmissive(matByName.mat_wand_halo, g, 1.10);
        }
    });

    // Layer 1 & 4: Sculpted Ergonomic Grip at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'wand_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Lower Grip Bolster Collar
    const lowerBolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGrip * 1.35, 0],
        [L.rGrip * 1.65, 0.018 * S],
        [L.rGrip * 1.45, 0.042 * S],
        [L.rShaftBase * 1.12, 0.056 * S],
        [0, 0.056 * S]
    ], 16), 0.12);
    const lowerBolster = markNamedPart(makeMesh('wand_lower_bolster', lowerBolsterGeo, matBrass));
    lowerBolster.position.set(0, gripRes.topY - 0.012 * S, 0);
    animGroup.add(lowerBolster);
    lowerBolsterGeo.dispose();

    // Sculpted Tapered Wood Shaft with Organic Swell
    const shaftStartY = gripRes.topY + 0.032 * S;
    const shaftEndY = shaftStartY + L.shaftLen;
    const shaftMidY = (shaftStartY + shaftEndY) * 0.5;
    const shaftGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, shaftStartY - 0.015 * S, 0],
        [0, shaftStartY + L.shaftLen * 0.32, 0.006 * S],
        [0, shaftStartY + L.shaftLen * 0.68, -0.005 * S],
        [0, shaftEndY + 0.015 * S, 0]
    ], [L.rShaftBase, L.rShaftBase * 0.92, L.rShaftTop * 0.96, L.rShaftTop], 18, 14, { profile: 'round' }), 0.08);
    const shaftMesh = markNamedPart(makeMesh('wand_wooden_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Spiral Brass Ribbon Filigree Wrapping the Shaft
    const spiralGeo = wrapRibbonOnSurface(
        (y, t) => L.rShaftBase * (1 - t) + L.rShaftTop * t + 0.002 * S,
        shaftStartY + 0.025 * S,
        shaftEndY - 0.035 * S,
        { turns: 2.5, samples: 36, thickness: 0.007 * S, width: 0.018 * S, embed: 0.003 * S, profile: 'strap' }
    );
    const spiralMesh = markNamedPart(makeMesh('wand_shaft_spiral_band', spiralGeo, matBrass));
    animGroup.add(spiralMesh);
    spiralGeo.dispose();

    // Mid-Shaft Node Ring
    const midNodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaftBase * 2.5, 0.034 * S, L.rShaftBase * 2.5, 0.010 * S, 2, 2.4), 0.12);
    const midNodeMesh = makeMesh('wand_shaft_node_ring', midNodeGeo, matDarkIron);
    midNodeMesh.position.set(0, shaftMidY, 0);
    animGroup.add(midNodeMesh);
    midNodeGeo.dispose();

    // Layer 3: Oversized Sculpted Astral Crown Collar & Medallion Housing
    const collarY = shaftEndY;
    const collarBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 1.18, L.collarH, L.collarW, 0.014 * S, 2, 2.5), 0.14);
    const collarBox = markNamedPart(makeMesh('wand_collar_housing', collarBoxGeo, matDarkIron));
    collarBox.position.set(0, collarY + L.collarH * 0.42, 0);
    animGroup.add(collarBox);
    collarBoxGeo.dispose();

    const collarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 1.32, 0.028 * S, L.collarW * 1.24, 0.009 * S, 2, 2.5), 0.14);
    const collarCap = makeMesh('wand_collar_plinth', collarCapGeo, matBrass);
    collarCap.position.set(0, collarY + L.collarH * 0.84, 0);
    animGroup.add(collarCap);
    collarCapGeo.dispose();

    // 512px Arcane Rune Medallion Decal on Collar Housing (+X face)
    const decalMat = makeCanvasDecal('mat_wand_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.dark;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.62, h * 0.38);
        ctx.lineTo(w * 0.84, h * 0.50);
        ctx.lineTo(w * 0.62, h * 0.62);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.lineTo(w * 0.38, h * 0.62);
        ctx.lineTo(w * 0.16, h * 0.50);
        ctx.lineTo(w * 0.38, h * 0.38);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('★', w * 0.5, h * 0.5, w * 0.5);
    }, { width: 512, height: 512, roughness: 0.24, metalness: 0.32, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    mountSurfaceDecal('wand_collar_crest_decal', collarBox, decalMat, [0.058 * S, 0.058 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Sculpted Crescent Cradle Arms Embracing the Astral Core
    const crownCenterY = collarY + L.collarH * 0.82 + L.crownH * 0.48;
    const hw = L.crownW * 0.5;
    const hh = L.crownH * 0.5;

    for (const sz of [-1, 1]) {
        const sideTag = sz > 0 ? 'front' : 'back';
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [sz * 0.018 * S, -hh * 0.92],
            [sz * hw * 0.68, -hh * 0.72],
            [sz * hw * 1.02, -hh * 0.18],
            [sz * hw * 0.96, hh * 0.48],
            [sz * hw * 0.54, hh * 0.94],
            [sz * hw * 0.28, hh * 0.76],
            [sz * hw * 0.64, hh * 0.32],
            [sz * hw * 0.68, -hh * 0.18],
            [sz * hw * 0.42, -hh * 0.52],
            [sz * 0.012 * S, -hh * 0.68]
        ], L.crownThickX * 0.78, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
        const prongMesh = markNamedPart(makeMesh(`wand_crescent_prong_${sideTag}`, prongGeo, matBrass));
        prongMesh.position.set(0, crownCenterY, 0);
        animGroup.add(prongMesh);
        prongGeo.dispose();

        // Inner Dark Iron Fin Backing
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 0.54, 0.055 * S, 0.042 * S, 0.010 * S, 2, 2.4), 0.12);
        const finMesh = makeMesh(`wand_prong_cuff_${sideTag}`, finGeo, matDarkIron);
        finMesh.position.set(0, crownCenterY - hh * 0.48, sz * hw * 0.55);
        animGroup.add(finMesh);
        finGeo.dispose();

        // Chunky 1.8x Domed Rivets on Both +/-X Sides
        for (const sx of [-1, 1]) {
            const rivGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.007 * S, 2, 2.5), 0.10);
            const riv = makeMesh(`wand_prong_rivet_${sideTag}_${sx > 0 ? 'l' : 'r'}`, rivGeo, matBrass);
            riv.position.set(sx * (L.crownThickX * 0.44), crownCenterY - hh * 0.10, sz * hw * 0.80);
            animGroup.add(riv);
            rivGeo.dispose();
        }
    }

    // Structure Knob 1: Asymmetric / Swept Astral Wing Crests + Side Rune Crystals
    if (L.hasWingCrests) {
        for (const sz of [-1, 1]) {
            const wTag = sz > 0 ? 'f' : 'b';
            const wingScale = sz > 0 ? 1.08 : 0.88; // Deliberate hero asymmetry between +Z lead wing and -Z trailing wing
            const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [sz * hw * 0.72, -0.045 * S],
                [sz * (hw + L.wingSpanZ * 0.55 * wingScale), 0.015 * S],
                [sz * (hw + L.wingSpanZ * 0.78 * wingScale), 0.095 * S * wingScale],
                [sz * (hw + L.wingSpanZ * 0.36 * wingScale), 0.072 * S],
                [sz * (hw + L.wingSpanZ * 0.48 * wingScale), 0.135 * S * wingScale],
                [sz * hw * 0.76, 0.055 * S]
            ], L.crownThickX * 0.52, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
            const wingMesh = markNamedPart(makeMesh(`wand_wing_crest_${wTag}`, wingGeo, matBrass));
            wingMesh.position.set(0, crownCenterY - 0.015 * S, 0);
            animGroup.add(wingMesh);
            wingGeo.dispose();

            const sideCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.026 * S, 0.058 * S * wingScale, 0.026 * S, 0.006 * S, 2, 2.2)), 0.16);
            const sideCrystal = makeMesh(`wand_wing_gem_${wTag}`, sideCrystalGeo, matGem, false);
            sideCrystal.position.set(0, crownCenterY + 0.045 * S, sz * (hw + L.wingSpanZ * 0.32 * wingScale));
            sideCrystal.rotation.x = -sz * 0.32;
            animGroup.add(sideCrystal);
            sideCrystalGeo.dispose();
        }
    }

    // Top Finial Spire on Upper Cradle Arch
    const finialBaseY = crownCenterY + hh * 0.82;
    const finialBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 0.84, 0.036 * S, L.crownW * 0.46, 0.010 * S, 2, 2.4), 0.14);
    const finialBridge = markNamedPart(makeMesh('wand_crown_arch_bridge', finialBridgeGeo, matDarkIron));
    finialBridge.position.set(0, finialBaseY, 0);
    animGroup.add(finialBridge);
    finialBridgeGeo.dispose();

    const spireH = 0.095 * S;
    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.028 * S, 0],
        [0.034 * S, spireH * 0.22],
        [0.018 * S, spireH * 0.68],
        [0.005 * S, spireH],
        [0, spireH]
    ], 12), 0.14);
    const spireMesh = markNamedPart(makeMesh('wand_top_spire', spireGeo, matBrass));
    spireMesh.position.set(0, finialBaseY + 0.010 * S, 0);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    // Counter-Rotating Astrolabe Rings (ring_1_pivot & ring_2_pivot)
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, crownCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring1Pts = [];
    const ringSegs = 24;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ring1Pts.push([0, Math.sin(a) * L.rRingOuter, Math.cos(a) * L.rRingOuter]);
    }
    const ring1Geo = bakeConvexEdgeHighlight(makeTaperedTube(ring1Pts, 0.009 * S, 24, 8, { closed: true, profile: 'rect', aspect: 1.3 }), 0.12);
    ring1Pivot.add(makeMesh('wand_astrolabe_ring_outer', ring1Geo, matBrass));
    ring1Geo.dispose();

    for (const sy of [-1, 1]) {
        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4), 0.12);
        const nodeMesh = makeMesh(`wand_ring1_node_${sy > 0 ? 'top' : 'bot'}`, nodeGeo, matGem, false);
        nodeMesh.position.set(0, sy * L.rRingOuter, 0);
        ring1Pivot.add(nodeMesh);
        nodeGeo.dispose();
    }

    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, crownCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring2Pts = [];
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ring2Pts.push([Math.sin(a) * L.rRingInner, Math.cos(a) * L.rRingInner, 0]);
    }
    const ring2Geo = bakeConvexEdgeHighlight(makeTaperedTube(ring2Pts, 0.0075 * S, 24, 8, { closed: true, profile: 'rect', aspect: 1.2 }), 0.12);
    ring2Pivot.add(makeMesh('wand_astrolabe_ring_inner', ring2Geo, matDarkIron));
    ring2Geo.dispose();

    // Layer 5: Floating Faceted Star Core under core_pivot + Volumetric Shell Pair
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.4 }
    }));
    const starCoreBaseGeo = makeLatheProfile([
        [0, -L.rCoreGem * 1.35],
        [L.rCoreGem * 0.88, -L.rCoreGem * 0.28],
        [L.rCoreGem * 1.05, 0],
        [L.rCoreGem * 0.88, L.rCoreGem * 0.28],
        [0, L.rCoreGem * 1.35]
    ], 6);
    const starCoreGeo = bakeConvexEdgeHighlight(makeFaceted(starCoreBaseGeo), 0.18);
    const coreShellPair = makeVolumetricShellPair('wand_starlight_core', starCoreGeo, matGem, matHalo, {
        coreScale: 0.84, gltfSafeOpaqueCore: true
    });
    corePivot.add(coreShellPair.group);
    starCoreGeo.dispose();

    // Equatorial Star Points on Core Pivot
    for (const sz of [-1, 1]) {
        const tipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, L.rCoreGem * 2.1, 0.005 * S, 2, 2.2), 0.14);
        const tipMesh = makeMesh(`wand_core_star_ray_${sz > 0 ? 'z' : 'x'}`, tipGeo, matBrass);
        if (sz < 0) tipMesh.rotation.y = Math.PI * 0.5;
        corePivot.add(tipMesh);
        tipGeo.dispose();
    }

    // Structure Knob 2: Skinned Pommel Silk Tassel (<= 0.16m)
    if (L.hasPommelTassel) {
        const pommelRingY = gripRes.pommelBottomY - 0.010 * S;
        const ringCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.032 * S, 0.008 * S, 2, 2.4), 0.12);
        const pommelRing = makeMesh('wand_pommel_anchor', ringCapGeo, matBrass);
        pommelRing.position.set(0, pommelRingY, 0);
        animGroup.add(pommelRing);
        ringCapGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelRingY - 0.006 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-42, 42], z: [-42, 42] }
        }));
        const tassel = makeSkinnedTube('wand_pommel_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.065 * S, -0.010 * S],
            [0.012 * S, -0.135 * S, -0.018 * S]
        ], [0.014 * S, 0.022 * S, 0.009 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // Strongly-Bound Sockets & Physics Envelope
    const tipY = finialBaseY + spireH + 0.012 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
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