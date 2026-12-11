// Asset: obsidian_trident | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// Five-layer vinyl_chibi volcanic obsidian trident with glowing magma core and optional skinned pommel tassel.

export const meta = {
    id: 'obsidian_trident',
    name: 'Obsidian Trident',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'trident', 'polearm', 'obsidian', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prongLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.42, max: 0.68, step: 0.04 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.40, min: 0.30, max: 0.52, step: 0.04 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Sovereign', values: { rarity: 'legendary', accentColor: '', prongLength: 0.54, crownWidth: 0.40, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Basalt Fork', values: { rarity: 'rare', accentColor: '', prongLength: 0.42, crownWidth: 0.30, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Abyssal Titan Trident', values: { rarity: 'legendary', accentColor: '', prongLength: 0.68, crownWidth: 0.52, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Netherfire Nightfall', values: { rarity: 'epic', accentColor: '#00E5FF', prongLength: 0.58, crownWidth: 0.42, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Obsidian Crest', values: { rarity: 'epic', accentColor: '#FF4500', prongLength: 0.48, crownWidth: 0.48, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_obsidian_shield', 'magma_knight_helmet', 'abyssal_tide_staff', 'obsidian_runestone_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeRecessedPanel, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prongLength = clamp(options.prongLength, 0.42, 0.68, 0.54);
    const crownWidth = clamp(options.crownWidth, 0.30, 0.52, 0.40);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, prongLength, crownWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#242936', iron: '#434B59', trim: '#8F9AA8', shaft: '#4A3A30', grip: '#4A3224', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { obsidian: '#1E1B2E', iron: '#3A344D', trim: '#A682C8', shaft: '#3B2C38', grip: '#3F2836', tassel: '#8B3FD6', glow: '#C04DFF' },
        legendary: { obsidian: '#1A1D26', iron: '#363C47', trim: '#D49A45', shaft: '#422E23', grip: '#543322', tassel: '#B8323E', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.024 * S,
        rShaft: 0.023 * S,
        upperShaftLen: 0.34 * S,
        lowerShaftEndY: -0.64 * S,
        buttSpikeTipY: -0.75 * S,
        crownW: crownWidth * S,
        crownThickX: 0.068 * S,
        prongLen: prongLength * S,
        prongBaseW: 0.092 * S,
        prongShoulderW: 0.114 * S,
        prongThickX: 0.048 * S,
        rCore: 0.038 * S,
        rRing: 0.054 * S
    });

    const matObsidian = makeMat('mat_trident_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.24, hdrMetalness: 0.44,
        clearcoat: 0.65, clearcoatRoughness: 0.14, surfaceFinish: 'glossy'
    });
    const matIron = makeMat('mat_trident_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matTrim = makeMat('mat_trident_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matShaft = makeMat('mat_trident_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.76, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_trident_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_trident_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_trident_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trident_obsidian) matByName.mat_trident_obsidian.color.set(p.obsidian);
        if (matByName.mat_trident_iron) matByName.mat_trident_iron.color.set(p.iron);
        if (matByName.mat_trident_trim) matByName.mat_trident_trim.color.set(p.trim);
        if (matByName.mat_trident_shaft) matByName.mat_trident_shaft.color.set(p.shaft);
        if (matByName.mat_trident_grip) matByName.mat_trident_grip.color.set(p.grip);
        if (matByName.mat_trident_tassel) matByName.mat_trident_tassel.color.set(p.tassel);
        if (matByName.mat_trident_core) {
            matByName.mat_trident_core.color.set(g);
            setDayEmissive(matByName.mat_trident_core, g, 0.42);
            setNightEmissive(matByName.mat_trident_core, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'trident_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const crownY = gripRes.topY + L.upperShaftLen;

    const upperShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, gripRes.topY - 0.022 * S],
        [L.rShaft * 1.04, gripRes.topY - 0.022 * S],
        [L.rShaft * 0.96, gripRes.topY + 0.06 * S],
        [L.rShaft * 1.18, gripRes.topY + 0.14 * S],
        [L.rShaft * 1.02, gripRes.topY + 0.22 * S],
        [L.rShaft * 1.42, crownY - 0.04 * S],
        [L.rShaft * 1.32, crownY + 0.02 * S],
        [0, crownY + 0.02 * S]
    ], 12), 0.10);
    animGroup.add(markNamedPart(makeMesh('trident_upper_shaft', upperShaftGeo, matShaft)));
    upperShaftGeo.dispose();

    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, gripRes.topY + 0.11 * S],
        [L.rShaft * 1.38, gripRes.topY + 0.115 * S],
        [L.rShaft * 1.48, gripRes.topY + 0.14 * S],
        [L.rShaft * 1.38, gripRes.topY + 0.165 * S],
        [0, gripRes.topY + 0.17 * S]
    ], 12), 0.14);
    animGroup.add(makeMesh('trident_upper_collar', midCollarGeo, matTrim));
    midCollarGeo.dispose();

    const lowerShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.lowerShaftEndY - 0.02 * S],
        [L.rShaft * 1.24, L.lowerShaftEndY],
        [L.rShaft * 0.94, L.lowerShaftEndY + 0.10 * S],
        [L.rShaft * 0.98, -0.35 * S],
        [L.rShaft * 1.06, gripRes.pommelBottomY + 0.03 * S],
        [0, gripRes.pommelBottomY + 0.03 * S]
    ], 12), 0.10);
    animGroup.add(markNamedPart(makeMesh('trident_lower_shaft', lowerShaftGeo, matShaft)));
    lowerShaftGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.02, -0.46 * S, -0.24 * S, {
        turns: 5.5, thickness: 0.005 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('trident_offhand_wrap', offhandWrapGeo, matGrip));
    offhandWrapGeo.dispose();

    for (const bandY of [-0.47 * S, -0.23 * S]) {
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, bandY - 0.016 * S],
            [L.rShaft * 1.30, bandY - 0.014 * S],
            [L.rShaft * 1.36, bandY],
            [L.rShaft * 1.30, bandY + 0.014 * S],
            [0, bandY + 0.016 * S]
        ], 12), 0.12);
        animGroup.add(makeMesh(`trident_ferrule_${bandY < -0.35 * S ? 'low' : 'high'}`, bandGeo, matIron));
        bandGeo.dispose();
    }

    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.lowerShaftEndY - 0.075 * S],
        [L.rShaft * 0.72, L.lowerShaftEndY - 0.062 * S],
        [L.rShaft * 1.56, L.lowerShaftEndY - 0.018 * S],
        [L.rShaft * 1.44, L.lowerShaftEndY + 0.028 * S],
        [0, L.lowerShaftEndY + 0.032 * S]
    ], 10), 0.14);
    animGroup.add(markNamedPart(makeMesh('trident_butt_pommel', buttCapGeo, matTrim)));
    buttCapGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.buttSpikeTipY],
        [L.rShaft * 0.96, L.lowerShaftEndY - 0.052 * S],
        [L.rShaft * 0.78, L.lowerShaftEndY - 0.025 * S],
        [0, L.lowerShaftEndY - 0.025 * S]
    ], 6)), 0.16);
    animGroup.add(makeMesh('trident_butt_obsidian_spike', buttSpikeGeo, matObsidian));
    buttSpikeGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.crownThickX * 1.04, 0.105 * S, 0.098 * S, 0.014 * S, 2, 2.5
    ), 0.12);
    const ricasso = markNamedPart(makeMesh('trident_ricasso_collar', ricassoGeo, matIron));
    ricasso.position.set(0, crownY - 0.058 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_trident_rune_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.moveTo(w * 0.28, h * 0.28);
        ctx2d.lineTo(w * 0.28, h * 0.54);
        ctx2d.lineTo(w * 0.72, h * 0.54);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.26, metalness: 0.28,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('trident_crest_l', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('trident_crest_r', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const hw = L.crownW * 0.5;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.072 * S],
        [-hw * 0.86, 0.002 * S],
        [-hw * 0.42, -0.036 * S],
        [0, -0.048 * S],
        [hw * 0.42, -0.036 * S],
        [hw * 0.86, 0.002 * S],
        [hw, 0.072 * S],
        [hw * 0.82, 0.105 * S],
        [hw * 0.46, 0.052 * S],
        [hw * 0.22, 0.088 * S],
        [0, 0.078 * S],
        [-hw * 0.22, 0.088 * S],
        [-hw * 0.46, 0.052 * S],
        [-hw * 0.82, 0.105 * S]
    ], L.crownThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const yokeMesh = markNamedPart(makeMesh('trident_crown_yoke', yokeGeo, matObsidian));
    yokeMesh.position.set(0, crownY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const cheekGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.018 * S, 0.056 * S, hw * 0.72, 0.010 * S, 0.008 * S, 0.004 * S,
            { upAxis: sx > 0 ? '+x' : '-x', omitBack: true }
        ), 0.12);
        const cheek = makeMesh(`trident_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sx * (L.crownThickX * 0.5 + 0.005 * S), crownY + 0.018 * S, 0);
        animGroup.add(cheek);
        cheekGeo.dispose();

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`trident_yoke_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.crownThickX * 0.50), crownY + 0.048 * S, sz * (hw * 0.68));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownY + 0.036 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    corePivot.add(makeMesh('trident_magma_core', gemGeo, matCore, false));
    gemGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, crownY + 0.036 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, 0.007 * S, 8, 20), 0.14);
        const ringMesh = makeMesh('trident_arcane_ring', ringGeo, matTrim);
        ringMesh.rotation.set(0.32, 0, 0.24);
        ringPivot.add(ringMesh);
        ringGeo.dispose();
    }

    const centerBaseY = crownY + 0.046 * S;
    const centerSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.prongThickX * 1.24, 0.072 * S, L.prongBaseW * 1.18, 0.012 * S, 2, 2.5
    ), 0.14);
    const centerSocket = makeMesh('trident_center_prong_socket', centerSocketGeo, matTrim);
    centerSocket.position.set(0, centerBaseY + 0.022 * S, 0);
    animGroup.add(centerSocket);
    centerSocketGeo.dispose();

    const centerProngGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.prongLen, L.prongBaseW, L.prongShoulderW, L.prongThickX, 0.34
    ), 0.18);
    const centerProng = markNamedPart(makeMesh('trident_center_prong', centerProngGeo, matObsidian));
    centerProng.position.set(0, centerBaseY, 0);
    animGroup.add(centerProng);
    centerProngGeo.dispose();

    const centerVeinGeo = makeBeveledExtrude([
        [-0.010 * S, 0.06 * S], [0.010 * S, 0.06 * S],
        [0.014 * S, L.prongLen * 0.42], [0, L.prongLen * 0.72],
        [-0.014 * S, L.prongLen * 0.42]
    ], L.prongThickX * 0.68, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const centerVein = makeMesh('trident_center_magma_vein', centerVeinGeo, matCore, false);
    centerVein.position.set(0, centerBaseY, 0);
    animGroup.add(centerVein);
    centerVeinGeo.dispose();

    const sideProngH = L.prongLen * 0.84;
    const sidePts = [
        [hw * 0.62, 0.02 * S],
        [hw * 0.96, 0.05 * S],
        [hw * 1.16, sideProngH * 0.34],
        [hw * 1.08, sideProngH * 0.70],
        [hw * 0.86, sideProngH],
        [hw * 0.76, sideProngH * 0.68],
        [hw * 0.84, sideProngH * 0.38],
        [hw * 0.68, 0.14 * S]
    ];
    const sideProngGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        sidePts, L.prongThickX * 0.82, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
    ), 0.18);

    const sideBarbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [hw * 0.94, sideProngH * 0.16],
        [hw * 1.24, sideProngH * 0.24],
        [hw * 1.12, sideProngH * 0.40],
        [hw * 0.96, sideProngH * 0.32]
    ], L.prongThickX * 0.64, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);

    const sideVeinGeo = makeBeveledExtrude([
        [hw * 0.84, 0.12 * S],
        [hw * 0.98, sideProngH * 0.36],
        [hw * 0.90, sideProngH * 0.74],
        [hw * 0.84, sideProngH * 0.66],
        [hw * 0.88, sideProngH * 0.36]
    ], L.prongThickX * 0.56, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 });

    const sideCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.prongThickX * 1.16, 0.058 * S, 0.068 * S, 0.011 * S, 2, 2.5
    ), 0.14);

    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const rotY = sz > 0 ? 0 : Math.PI;

        const sideProng = markNamedPart(makeMesh(`trident_outer_prong_${tag}`, sideProngGeo, matObsidian));
        sideProng.position.set(0, crownY + 0.032 * S, 0);
        sideProng.rotation.y = rotY;
        animGroup.add(sideProng);

        const sideBarb = makeMesh(`trident_outer_barb_${tag}`, sideBarbGeo, matIron);
        sideBarb.position.set(0, crownY + 0.032 * S, 0);
        sideBarb.rotation.y = rotY;
        animGroup.add(sideBarb);

        const sideVein = makeMesh(`trident_outer_vein_${tag}`, sideVeinGeo, matCore, false);
        sideVein.position.set(0, crownY + 0.032 * S, 0);
        sideVein.rotation.y = rotY;
        animGroup.add(sideVein);

        const sideCollar = makeMesh(`trident_outer_collar_${tag}`, sideCollarGeo, matTrim);
        sideCollar.position.set(0, crownY + 0.072 * S, sz * hw * 0.82);
        animGroup.add(sideCollar);
    }
    sideProngGeo.dispose();
    sideBarbGeo.dispose();
    sideVeinGeo.dispose();
    sideCollarGeo.dispose();

    if (hasPommelTassel) {
        const pRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('trident_pommel_ring', pRingGeo, matTrim);
        pommelRing.position.set(0, L.lowerShaftEndY - 0.048 * S, 0.024 * S);
        pommelRing.rotation.y = Math.PI * 0.5;
        animGroup.add(pommelRing);
        pRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.lowerShaftEndY - 0.056 * S, 0.030 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('trident_pommel_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, 0.012 * S], [0.014 * S, -0.142 * S, 0.018 * S]
        ], [0.015 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.35 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, centerBaseY + L.prongLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_trident_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}