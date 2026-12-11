// Asset: golden_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Ornate skeleton key pickup with trefoil crown bow, faceted energy gem core_pivot,
// heraldic back medallion decal, spiral velvet grip wrap, and optional skinned silk tassel.

export const meta = {
    id: 'golden_key',
    name: 'Ornate Golden Skeleton Key',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'unlock_key'],
    sceneTags: ['key', 'golden', 'loot', 'pickup', 'treasure', 'dungeon', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.40, step: 0.03 },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Vault Key',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 0.30, hasSilkTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Dungeon Key',
            values: { rarity: 'rare', accentColor: '', shaftLength: 0.22, hasSilkTassel: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Key',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 0.40, hasSilkTassel: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Arcane Night Relic',
            values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.33, hasSilkTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Master Key',
            values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 0.28, hasSilkTassel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'dungeon_iron_padlock', 'royal_signet_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot,
        makeSkinnedTube, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.22, 0.40, 0.30);
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, hasSilkTassel, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { gold: '#C8D2DE', bronze: '#566478', leather: '#2B4C7E', gem: '#2F81F7' },
        epic: { gold: '#D8A84E', bronze: '#5C446E', leather: '#5E2B7A', gem: '#A371F7' },
        legendary: { gold: '#E5B44A', bronze: '#7A5228', leather: '#8F2436', gem: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        shaftH: shaftLength * S,
        rTip: 0.028 * S,
        rShaft: 0.017 * S,
        rCollar: 0.032 * S,
        rBowX: 0.088 * S,
        rBowY: 0.082 * S,
        rBowTube: 0.014 * S,
        bowCenterY: shaftLength * S + 0.092 * S,
        rBezel: 0.038 * S,
        bezelHalfD: 0.016 * S,
        rGem: 0.025 * S,
        bitY0: 0.036 * S,
        bitH: Math.min(0.105 * S, shaftLength * S * 0.38),
        bitW: 0.092 * S,
        bitThick: 0.016 * S,
        tasselAttachX: -0.084 * S,
        tasselAttachY: shaftLength * S + 0.068 * S,
        totalH: shaftLength * S + 0.215 * S
    });

    const matGold = makeMat('mat_key_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matBronze = makeMat('mat_key_bronze', 'secondary_trim', {
        color: pal.bronze,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.74,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_key_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_key_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.14,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.38 : 0.32,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.38,
        nightUseAccent: true
    });

    const matBackSeal = makeCanvasDecal('mat_key_back_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;

        ctx.fillStyle = '#3C2716';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E8BE5A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#C9963B';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F2CF6B';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.08, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.06, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.06, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.10, cy + h * 0.22);
        ctx.lineTo(cx - w * 0.10, cy + h * 0.22);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#E8BE5A';
        ctx.font = `bold ${Math.round(w * 0.10)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('REX', cx, cy - h * 0.30, w * 0.42);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_key_gold) matByName.mat_key_gold.color.set(p.gold);
        if (matByName.mat_key_bronze) matByName.mat_key_bronze.color.set(p.bronze);
        if (matByName.mat_key_leather) matByName.mat_key_leather.color.set(p.leather);
        if (matByName.mat_key_gem) {
            matByName.mat_key_gem.color.set(g);
            setDayEmissive(matByName.mat_key_gem, g, 0.32);
            setNightEmissive(matByName.mat_key_gem, g, 1.38);
        }
    });

    // 1. Primary Barrel Tip, Sculpted Shaft & Collars (Watertight Lathe Solids)
    const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTip * 0.92, 0],
        [L.rTip, 0.009 * S],
        [L.rTip * 0.86, 0.022 * S],
        [L.rShaft * 1.15, 0.032 * S],
        [0, 0.034 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('key_tip_finial', tipGeo, matGold)));
    tipGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.024 * S],
        [L.rShaft * 1.05, 0.024 * S],
        [L.rShaft, L.shaftH * 0.25],
        [L.rShaft * 0.92, L.shaftH * 0.50],
        [L.rShaft * 1.08, L.shaftH * 0.78],
        [L.rShaft * 1.24, L.shaftH],
        [0, L.shaftH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_shaft_barrel', shaftGeo, matGold)));
    shaftGeo.dispose();

    const midRingY = L.shaftH * 0.54;
    const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, midRingY - 0.014 * S],
        [L.rShaft * 1.38, midRingY - 0.010 * S],
        [L.rShaft * 1.48, midRingY],
        [L.rShaft * 1.38, midRingY + 0.010 * S],
        [0, midRingY + 0.014 * S]
    ], 14));
    animGroup.add(makeMesh('key_mid_ring', midRingGeo, matBronze));
    midRingGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftH - 0.016 * S],
        [L.rShaft * 1.28, L.shaftH - 0.014 * S],
        [L.rCollar, L.shaftH - 0.002 * S],
        [L.rCollar * 1.06, L.shaftH + 0.010 * S],
        [L.rCollar * 0.88, L.shaftH + 0.022 * S],
        [0, L.shaftH + 0.024 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_shoulder_collar', collarGeo, matBronze)));
    collarGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => {
            const u = (y - L.shaftH * 0.58) / Math.max(0.01, L.shaftH * 0.34);
            return L.rShaft * (0.94 + 0.14 * u);
        },
        L.shaftH * 0.58,
        L.shaftH * 0.90,
        { turns: 3.5, samples: 40, thickness: 0.005 * S, width: 0.014 * S, embed: 0.001 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('key_grip_wrap', gripWrapGeo, matLeather)));
    gripWrapGeo.dispose();

    // 2. Sculpted Skeleton-Key Bit & Warded Teeth (+X side, embedded into shaft)
    const bitPts = [
        [-0.012 * S, 0],
        [L.bitW * 0.72, 0],
        [L.bitW * 0.72, L.bitH * 0.24],
        [L.bitW * 0.44, L.bitH * 0.24],
        [L.bitW * 0.44, L.bitH * 0.40],
        [L.bitW * 0.86, L.bitH * 0.40],
        [L.bitW * 0.86, L.bitH * 0.62],
        [L.bitW * 0.48, L.bitH * 0.62],
        [L.bitW * 0.48, L.bitH * 0.76],
        [L.bitW * 0.78, L.bitH * 0.76],
        [L.bitW * 0.78, L.bitH],
        [-0.012 * S, L.bitH]
    ];
    const bitWebGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bitPts, L.bitThick, 0.003 * S, {
        axis: 'z',
        cornerRadius: 0.003 * S,
        bevelSegments: 2
    }));
    const bitWeb = markNamedPart(makeMesh('key_bit_web', bitWebGeo, matGold));
    bitWeb.position.set(L.rShaft * 0.55, L.bitY0, 0);
    animGroup.add(bitWeb);
    bitWebGeo.dispose();

    const bitGuardGeo = makeRoundedBox(L.bitW * 0.42, L.bitH * 0.82, 0.006 * S, 0.002 * S, 1, 2.2);
    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const guard = makeMesh(`key_bit_guard_${sideTag}`, bitGuardGeo, matBronze);
        guard.position.set(L.rShaft * 0.55 + L.bitW * 0.22, L.bitY0 + L.bitH * 0.50, sgn * (L.bitThick * 0.5 + 0.004 * S));
        animGroup.add(guard);
    }
    bitGuardGeo.dispose();

    const toothSpecs = [
        [1, L.bitW * 0.84, L.bitH * 0.12, L.bitH * 0.22],
        [2, L.bitW * 0.96, L.bitH * 0.51, L.bitH * 0.20],
        [3, L.bitW * 0.88, L.bitH * 0.88, L.bitH * 0.22]
    ];
    for (const [idx, tx, ty, th] of toothSpecs) {
        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, th, L.bitThick * 1.18, 0.004 * S, 1, 2.3));
        const tooth = makeMesh(`key_bit_tooth_${idx}`, toothGeo, matGold);
        tooth.position.set(L.rShaft * 0.55 + tx, L.bitY0 + ty, 0);
        animGroup.add(tooth);
        toothGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [idx, ry, rz] of [[1, 0.24, 1], [2, 0.76, -1]]) {
        const riv = makeMesh(`key_bit_rivet_${idx}`, rivetGeo, matGold);
        riv.position.set(L.rShaft * 0.55 + L.bitW * 0.22, L.bitY0 + L.bitH * ry, rz * (L.bitThick * 0.5 + 0.0075 * S));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 3. Ornate Trefoil Royal Bow, Inner Filigree Scrolls & Crown Finial
    const bowLoopPts = [];
    const bowSteps = 28;
    for (let i = 0; i < bowSteps; i++) {
        const t = (i / bowSteps) * Math.PI * 2;
        const lobe = 1.0 + 0.14 * Math.cos(3 * (t - Math.PI * 0.5));
        const bx = Math.cos(t) * L.rBowX * lobe;
        const by = L.bowCenterY + Math.sin(t) * L.rBowY * lobe;
        bowLoopPts.push([bx, by, 0]);
    }
    const bowOuterGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowLoopPts, L.rBowTube, 28, 10, {
        closed: true,
        profile: 'round'
    }));
    animGroup.add(markNamedPart(makeMesh('key_bow_outer_ring', bowOuterGeo, matGold)));
    bowOuterGeo.dispose();

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const scrollPts = [
            [sgn * L.rBezel * 0.82, L.bowCenterY - 0.012 * S, 0],
            [sgn * L.rBowX * 0.62, L.bowCenterY - 0.036 * S, 0],
            [sgn * L.rBowX * 0.88, L.bowCenterY + 0.005 * S, 0],
            [sgn * L.rBowX * 0.58, L.bowCenterY + 0.044 * S, 0],
            [sgn * L.rBezel * 0.82, L.bowCenterY + 0.018 * S, 0]
        ];
        const scrollGeo = makeTaperedTube(scrollPts, [0.009 * S, 0.008 * S, 0.009 * S, 0.0075 * S, 0.0085 * S], 14, 8, {
            profile: 'round'
        });
        animGroup.add(makeMesh(`key_bow_inner_scroll_${sideTag}`, scrollGeo, matBronze));
        scrollGeo.dispose();
    }

    const crownY = L.bowCenterY + L.rBowY * 1.12;
    const crownPts = [
        [-0.038 * S, -0.010 * S],
        [0.038 * S, -0.010 * S],
        [0.046 * S, 0.028 * S],
        [0.022 * S, 0.014 * S],
        [0, 0.040 * S],
        [-0.022 * S, 0.014 * S],
        [-0.046 * S, 0.028 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.022 * S, 0.004 * S, {
        axis: 'z',
        cornerRadius: 0.003 * S,
        bevelSegments: 2
    }));
    const crownMesh = markNamedPart(makeMesh('key_bow_crown_crest', crownGeo, matGold));
    crownMesh.position.set(0, crownY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const pearlGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const [idx, px, py] of [[1, -0.046, 0.032], [2, 0, 0.044], [3, 0.046, 0.032]]) {
        const pearl = makeMesh(`key_crown_pearl_${idx}`, pearlGeo, matGold);
        pearl.position.set(px * S, crownY + py * S, 0);
        animGroup.add(pearl);
    }
    pearlGeo.dispose();

    // 4. Central Octagonal Gem Bezel, Prong Claws, Back Seal Decal & core_pivot Energy Gem
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.bezelHalfD],
        [L.rBezel * 0.90, -L.bezelHalfD],
        [L.rBezel, -L.bezelHalfD * 0.42],
        [L.rBezel, L.bezelHalfD * 0.42],
        [L.rBezel * 0.88, L.bezelHalfD],
        [0, L.bezelHalfD]
    ], 8));
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = markNamedPart(makeMesh('key_bow_bezel', bezelGeo, matBronze));
    bezelMesh.position.set(0, L.bowCenterY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const clawGeo = makeRoundedBox(0.011 * S, 0.018 * S, 0.026 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const claw = makeMesh(`key_bow_claw_${i + 1}`, clawGeo, matGold);
        claw.position.set(
            Math.cos(ang) * L.rBezel * 0.78,
            L.bowCenterY + Math.sin(ang) * L.rBezel * 0.78,
            L.bezelHalfD * 0.65
        );
        claw.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(claw);
    }
    clawGeo.dispose();

    mountSurfaceDecal('key_back_medallion_decal', bezelMesh, matBackSeal, [L.rBezel * 1.48, L.rBezel * 1.48], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bowCenterY, L.bezelHalfD * 0.75], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z' }
    });
    const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRaw.scale(0.92, 1.12, 0.68);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw), 0.14);
    corePivot.add(markNamedPart(makeMesh('key_core_gem', gemGeo, matGem)));
    gemGeo.dispose();

    // 5. Optional Skinned Silk Tassel (Structure Knob + handheld_showcase tassel_1..3_bone)
    if (hasSilkTassel) {
        const ringPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            ringPts.push([
                L.tasselAttachX - 0.008 * S + Math.cos(a) * 0.018 * S,
                L.tasselAttachY + Math.sin(a) * 0.018 * S,
                0
            ]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0045 * S, 14, 6, { closed: true, profile: 'round' });
        animGroup.add(makeMesh('key_tassel_jump_ring', ringGeo, matGold));
        ringGeo.dispose();

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [L.tasselAttachX - 0.016 * S, L.tasselAttachY - 0.016 * S, 0], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-30, 30], z: [-25, 35] }
        });

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.004 * S],
            [0.010 * S, 0.002 * S],
            [0.016 * S, -0.022 * S],
            [0.012 * S, -0.028 * S],
            [0, -0.028 * S]
        ], 12));
        tasselPivot.add(markNamedPart(makeMesh('key_tassel_cap', capGeo, matGold)));
        capGeo.dispose();

        const tasselLen = Math.min(0.155 * S, L.shaftH * 0.56);
        const tasselPts = [
            [0, -0.022 * S, 0],
            [-0.008 * S, -tasselLen * 0.34, 0.005 * S],
            [-0.014 * S, -tasselLen * 0.68, 0.009 * S],
            [-0.010 * S, -tasselLen, 0.006 * S]
        ];
        const tasselRadii = [0.011 * S, 0.015 * S, 0.021 * S, 0.017 * S];
        const tasselRig = makeSkinnedTube('key_silk_tassel', tasselPts, tasselRadii, matLeather, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            tubularSeg: 12,
            radialSeg: 8,
            profile: 'round'
        });

        const knotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.026 * S],
            [0.017 * S, -0.028 * S],
            [0.019 * S, -0.036 * S],
            [0.016 * S, -0.044 * S],
            [0, -0.044 * S]
        ], 12));
        tasselPivot.add(makeMesh('key_tassel_knot', knotGeo, matGold));
        knotGeo.dispose();

        const dropGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.004 * S],
            [0.011 * S, -0.006 * S],
            [0.007 * S, -0.020 * S],
            [0, -0.024 * S]
        ], 10));
        const dropMesh = makeMesh('key_tassel_drop', dropGeo, matGold);
        dropMesh.position.set(...tasselRig.tipLocalPos);
        tasselRig.tipBone.add(dropMesh);
        dropGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_golden_key_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}