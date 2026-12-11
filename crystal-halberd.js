// Asset: crystal_halberd | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// Two-handed crystalline polearm with faceted axe blade, top spearhead, arcane core_pivot, focus ring & skinned banner.

export const meta = {
    id: 'crystal_halberd',
    name: 'Crystal Halberd',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_polearm', 'energy_core'],
    sceneTags: ['weapon', 'halberd', 'polearm', 'crystal', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.48, max: 1.96, step: 0.08 },
        axeSpan: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        hasArcaneBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Prismatic Sovereign',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 1.72, axeSpan: 0.44, hasArcaneBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Crystal Poleaxe',
            values: { rarity: 'rare', accentColor: '', shaftLength: 1.48, axeSpan: 0.34, hasArcaneBanner: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Astral Glaive',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 1.96, axeSpan: 0.56, hasArcaneBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aether Night Halberd',
            values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.76, axeSpan: 0.46, hasArcaneBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Quartz Cleaver',
            values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 1.64, axeSpan: 0.52, hasArcaneBanner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['crystal_aegis_shield', 'arcane_crystal_staff', 'prism_knight_helmet', 'golden_aegis_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, wrapRibbonOnSurface,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.48, 1.96, 1.72);
    const axeSpan = clamp(options.axeSpan, 0.34, 0.56, 0.44);
    const hasArcaneBanner = options.hasArcaneBanner !== undefined ? Boolean(options.hasArcaneBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, axeSpan, hasArcaneBanner, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: {
            crystal: '#6CE5FF', blade: '#C2CEDB', guard: '#8E99A8', core: '#2E3440',
            wood: '#6E4726', grip: '#4A3222', banner: '#2F6FD6', glow: '#00E5FF'
        },
        epic: {
            crystal: '#B983FF', blade: '#B8C4D8', guard: '#6A568C', core: '#232732',
            wood: '#5A3A28', grip: '#3A2838', banner: '#7C4DFF', glow: '#C77DFF'
        },
        legendary: {
            crystal: '#7DF0FF', blade: '#DCE4EC', guard: '#D4A24C', core: '#2C313A',
            wood: '#7E502C', grip: '#5A3A22', banner: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        buttY: -shaftLength * 0.38 * S,
        headBaseY: shaftLength * 0.32 * S,
        rShaft: 0.022 * S,
        rGrip: 0.026 * S,
        offhandY: -0.36 * S,
        headThickX: 0.072 * S,
        headH: 0.165 * S,
        headD: 0.095 * S,
        axeSpanZ: axeSpan * S,
        axeHeightY: 0.38 * S,
        axeThickX: 0.044 * S,
        flukeSpanZ: axeSpan * 0.56 * S,
        spearLen: 0.36 * S,
        rCore: 0.042 * S,
        rFocusRing: 0.068 * S,
        rRivet: 0.011 * S,
        hasArcaneBanner
    });

    const matCrystal = makeMat('mat_wpn_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.10, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_wpn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matBanner = makeMat('mat_wpn_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_crystal) {
            matByName.mat_wpn_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_wpn_crystal, g, 0.12);
            setNightEmissive(matByName.mat_wpn_crystal, g, 0.55);
        }
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_wood) matByName.mat_wpn_wood.color.set(p.wood);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_banner) matByName.mat_wpn_banner.color.set(p.banner);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.42);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.55);
        }
    });

    // 1. Main Tapered Hardwood Polearm Shaft (watertight lathe from buttY to headBaseY + embed)
    const shaftTopY = L.headBaseY + 0.10 * S;
    const shaftGeo = makeLatheProfile([
        [0, L.buttY],
        [L.rShaft * 0.92, L.buttY],
        [L.rShaft * 0.96, L.offhandY - 0.14 * S],
        [L.rGrip * 0.98, L.offhandY],
        [L.rShaft * 0.94, L.offhandY + 0.16 * S],
        [L.rGrip, 0],
        [L.rShaft * 0.96, 0.16 * S],
        [L.rShaft * 1.06, L.headBaseY - 0.08 * S],
        [L.rShaft * 1.15, shaftTopY],
        [0, shaftTopY]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('halberd_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Spiral Leather Grips (primary at y=0, offhand at y=offhandY) + Brass Delimiter Collars
    const gripPrimaryGeo = wrapRibbonOnSurface(L.rGrip * 0.99, -0.13 * S, 0.13 * S, {
        turns: 7, samples: 84, thickness: 0.0055 * S, width: 0.028 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_wrap_primary', gripPrimaryGeo, matGrip)));
    gripPrimaryGeo.dispose();

    const gripOffGeo = wrapRibbonOnSurface(L.rGrip * 0.97, L.offhandY - 0.12 * S, L.offhandY + 0.12 * S, {
        turns: 6, samples: 72, thickness: 0.005 * S, width: 0.026 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_wrap_offhand', gripOffGeo, matGrip)));
    gripOffGeo.dispose();

    const gripRingGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rGrip * 1.18, -0.012 * S], [L.rGrip * 1.32, 0], [L.rGrip * 1.18, 0.012 * S], [0, 0.012 * S]
    ], 14);
    for (const [idx, ry] of [-0.14 * S, 0.14 * S, L.offhandY - 0.13 * S, L.offhandY + 0.13 * S].entries()) {
        const ring = makeMesh(`grip_collar_${idx + 1}`, gripRingGeo, matGuard);
        ring.position.set(0, ry, 0);
        animGroup.add(ring);
    }
    gripRingGeo.dispose();

    // 3. Butt Counterweight Ferrule & Faceted Crystal Spike
    const buttCapGeo = makeLatheProfile([
        [0, -0.065 * S],
        [L.rShaft * 1.12, -0.065 * S],
        [L.rShaft * 1.55, -0.032 * S],
        [L.rShaft * 1.32, 0.02 * S],
        [L.rShaft * 1.18, 0.065 * S],
        [0, 0.065 * S]
    ], 12);
    const buttCap = markNamedPart(makeMesh('halberd_butt_ferrule', buttCapGeo, matGuard));
    buttCap.position.set(0, L.buttY, 0);
    animGroup.add(buttCap);
    buttCapGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(0.135 * S, 0.044 * S, 0.052 * S, 0.042 * S, 0.72)), 0.15);
    const buttSpike = markNamedPart(makeMesh('halberd_butt_crystal', buttSpikeGeo, matCrystal));
    buttSpike.position.set(0, L.buttY - 0.052 * S, 0);
    buttSpike.rotation.x = Math.PI;
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    // 4. Reinforced Upper Langet Straps & Flared Head Neck Collar
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.28 * S, 0.032 * S, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`shaft_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matCore);
        langet.position.set(sx * (L.rShaft * 0.98), L.headBaseY - 0.13 * S, 0);
        animGroup.add(langet);
    }
    langetGeo.dispose();

    const neckCollarGeo = makeLatheProfile([
        [0, -0.042 * S],
        [L.rShaft * 1.35, -0.042 * S],
        [L.rShaft * 1.95, -0.012 * S],
        [L.rShaft * 2.25, 0.022 * S],
        [L.rShaft * 1.78, 0.052 * S],
        [0, 0.052 * S]
    ], 14);
    const neckCollar = markNamedPart(makeMesh('halberd_neck_collar', neckCollarGeo, matGuard));
    neckCollar.position.set(0, L.headBaseY, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    // 5. Central Halberd Head Socket Housing + Heraldic Crest Decals (+X / -X)
    const socketCenterY = L.headBaseY + 0.105 * S;
    const headSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX, L.headH, L.headD, 0.015 * S, 2, 2.5));
    const headSocket = markNamedPart(makeMesh('halberd_head_socket', headSocketGeo, matCore));
    headSocket.position.set(0, socketCenterY, 0);
    animGroup.add(headSocket);
    headSocketGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.80, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.20, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 4;
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.28 });
    mountSurfaceDecal('halberd_crest_l', headSocket, crestMat, [0.068 * S, 0.088 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('halberd_crest_r', headSocket, crestMat, [0.068 * S, 0.088 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Oversized Cross-Lugs & Domed Rivets
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`head_cross_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matGuard);
        lug.position.set(sx * (L.headThickX * 0.52), L.headBaseY + 0.025 * S, 0);
        animGroup.add(lug);

        for (const [rIdx, ry] of [L.headBaseY - 0.08 * S, L.headBaseY - 0.18 * S].entries()) {
            const riv = makeMesh(`langet_rivet_${sx > 0 ? 'l' : 'r'}_${rIdx + 1}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.rShaft * 1.05 + 0.006 * S), ry, 0);
            animGroup.add(riv);
        }
    }
    lugGeo.dispose();
    rivetGeo.dispose();

    // 6. Primary Faceted Crystal Axe Blade (+Z) & Sculpted Steel Bolster Frame
    const axeCenterY = L.headBaseY + 0.155 * S;
    const spanZ = L.axeSpanZ;
    const halfH = L.axeHeightY * 0.5;

    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.02 * S, -halfH * 0.42],
        [spanZ * 0.42, -halfH * 0.62],
        [spanZ * 0.56, -halfH * 0.25],
        [spanZ * 0.58, halfH * 0.28],
        [spanZ * 0.44, halfH * 0.66],
        [0.02 * S, halfH * 0.48]
    ], L.axeThickX * 1.28, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('halberd_axe_bolster', bolsterGeo, matBlade));
    bolsterMesh.position.set(0, axeCenterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const crystalAxeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
        [spanZ * 0.28, -halfH * 0.50],
        [spanZ * 0.72, -halfH * 0.94],
        [spanZ * 0.94, -halfH * 0.54],
        [spanZ, 0.02 * S],
        [spanZ * 0.94, halfH * 0.58],
        [spanZ * 0.70, halfH * 0.98],
        [spanZ * 0.28, halfH * 0.54],
        [spanZ * 0.44, 0]
    ], L.axeThickX * 0.88, 0.014 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 })), 0.18);
    const crystalAxeMesh = markNamedPart(makeMesh('halberd_crystal_axe_blade', crystalAxeGeo, matCrystal));
    crystalAxeMesh.position.set(0, axeCenterY, 0);
    animGroup.add(crystalAxeMesh);
    crystalAxeGeo.dispose();

    // Sculpted Gold Filigree Spine Ribs on Both +X/-X Faces of Axe Bolster
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, spanZ * 0.46, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`axe_filigree_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matGuard);
        rib.position.set(sx * (L.axeThickX * 0.66), axeCenterY, spanZ * 0.34);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 7. Rear Armor-Piercing Fluke (-Z): Steel Housing + Faceted Crystal Pick
    const flukeZ = L.flukeSpanZ;
    const flukeBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.02 * S, -0.055 * S],
        [-flukeZ * 0.52, -0.036 * S],
        [-flukeZ * 0.58, 0.024 * S],
        [-0.02 * S, 0.058 * S]
    ], L.axeThickX * 1.15, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const flukeBase = markNamedPart(makeMesh('halberd_rear_fluke_base', flukeBaseGeo, matBlade));
    flukeBase.position.set(0, axeCenterY + 0.01 * S, 0);
    animGroup.add(flukeBase);
    flukeBaseGeo.dispose();

    const flukeTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
        [-flukeZ * 0.40, -0.028 * S],
        [-flukeZ * 0.88, -0.068 * S],
        [-flukeZ, -0.044 * S],
        [-flukeZ * 0.78, 0.034 * S],
        [-flukeZ * 0.40, 0.036 * S]
    ], L.axeThickX * 0.78, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 })), 0.18);
    const flukeTip = markNamedPart(makeMesh('halberd_rear_fluke_crystal', flukeTipGeo, matCrystal));
    flukeTip.position.set(0, axeCenterY + 0.01 * S, 0);
    animGroup.add(flukeTip);
    flukeTipGeo.dispose();

    // 8. Arcane Core Cradle, Floating Faceted Energy Core (core_pivot) & Spinning Focus Ring (ring_1_pivot)
    const coreY = L.headBaseY + 0.255 * S;
    const crownCollarGeo = makeLatheProfile([
        [0, -0.036 * S],
        [0.054 * S, -0.036 * S],
        [0.068 * S, 0],
        [0.048 * S, 0.038 * S],
        [0, 0.038 * S]
    ], 14);
    const crownCollar = markNamedPart(makeMesh('halberd_crown_collar', crownCollarGeo, matGuard));
    crownCollar.position.set(0, coreY + 0.072 * S, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    // Twin Arch Struts framing the Core Window between Head Socket and Crown Collar
    const archGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.14 * S, 0.024 * S, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const arch = makeMesh(`core_cradle_strut_${sx > 0 ? 'l' : 'r'}`, archGeo, matGuard);
        arch.position.set(sx * 0.044 * S, coreY, 0);
        animGroup.add(arch);
    }
    archGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    corePivot.add(makeMesh('halberd_core_crystal', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const focusRingGeo = new THREE.TorusGeometry(L.rFocusRing, 0.0075 * S, 8, 20);
    const focusRing = makeMesh('halberd_focus_ring', focusRingGeo, matGuard, false);
    focusRing.rotation.y = Math.PI * 0.5;
    ringPivot.add(focusRing);
    focusRingGeo.dispose();

    // 9. Top Diamond Crystal Spearhead (+Y) & Twin Side-Prongs
    const spearBaseY = coreY + 0.095 * S;
    const spearGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(
        L.spearLen, 0.088 * S, 0.105 * S, 0.046 * S, 0.70
    )), 0.18);
    const spearMesh = markNamedPart(makeMesh('halberd_spearhead_crystal', spearGeo, matCrystal));
    spearMesh.position.set(0, spearBaseY, 0);
    animGroup.add(spearMesh);
    spearGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(
        0.13 * S, 0.030 * S, 0.036 * S, 0.022 * S, 0.65
    )), 0.15);
    for (const sz of [-1, 1]) {
        const prong = makeMesh(`spear_side_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matBlade);
        prong.position.set(0, spearBaseY + 0.008 * S, sz * 0.042 * S);
        prong.rotation.x = sz * 0.42;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    // 10. Conditional Structure Knob: Skinned Arcane Banner / Tassel under Rear Neck Collar
    if (L.hasArcaneBanner) {
        const ringY = L.headBaseY - 0.036 * S;
        const ringZ = -0.044 * S;
        const bannerRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const bannerRing = makeMesh('halberd_banner_ring', bannerRingGeo, matGuard);
        bannerRing.position.set(0, ringY, ringZ);
        animGroup.add(bannerRing);
        bannerRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.012 * S, ringZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-42, 42], z: [-42, 42] }
        }));
        const tassel = makeSkinnedTube('halberd_arcane_banner', [
            [0, 0, 0],
            [0.005 * S, -0.068 * S, -0.014 * S],
            [0.009 * S, -0.135 * S, -0.024 * S]
        ], [0.018 * S, 0.026 * S, 0.009 * S], matBanner, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }

        if (roleProfile.enableEnergyCore) {
            const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.16);
            const bead = makeMesh('halberd_banner_bead', beadGeo, matGem, false);
            bead.position.set(...tassel.tipLocalPos);
            tassel.tipBone.add(bead);
            beadGeo.dispose();
        }
    }

    // 11. Standard Sockets & Analytical Colliders
    const tipY = spearBaseY + L.spearLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([headSocket, crystalAxeMesh, flukeTip, spearMesh], {
        name: 'col_weapon_head', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}