// Asset: crystal_spear | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'crystal_spear',
    name: 'Crystal Spear',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'spear', 'polearm', 'crystal', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.18, min: 0.94, max: 1.42, step: 0.08 },
        bladeLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.70, step: 0.07 },
        hasCrystalSpurs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Crystal Spear', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.18, bladeLength: 0.56, hasCrystalSpurs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Runic Short Lance', values: { rarity: 'rare', accentColor: '', shaftLength: 0.94, bladeLength: 0.42, hasCrystalSpurs: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Prism Glaive', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.42, bladeLength: 0.70, hasCrystalSpurs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Resonance', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 1.26, bladeLength: 0.63, hasCrystalSpurs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Halberd Pike', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.10, bladeLength: 0.49, hasCrystalSpurs: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crystal_buckler_shield', 'arcane_crystal_staff', 'prism_throwing_javelin', 'crystalline_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeDiamondBlade, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.94, 1.42, 1.18);
    const bladeLength = clamp(options.bladeLength, 0.42, 0.70, 0.56);
    const hasCrystalSpurs = options.hasCrystalSpurs !== undefined ? Boolean(options.hasCrystalSpurs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeLength, hasCrystalSpurs, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#58C4F6', metal: '#B8C4D0', dark: '#363E4A', wood: '#6E4726', grip: '#4A3222', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { crystal: '#B37CFF', metal: '#C4BDD6', dark: '#2E2B3D', wood: '#583A28', grip: '#3A2838', tassel: '#8E44AD', glow: '#C864FF' },
        legendary: { crystal: '#4EE2EC', metal: '#D4A24C', dark: '#2E3440', wood: '#7D512C', grip: '#5A3A22', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLen = shaftLength * S;
    const shaftBotY = -shaftLen * 0.48;
    const shaftTopY = shaftLen * 0.52;
    const guardY = shaftTopY + 0.03 * S;
    const bladeStartY = guardY + 0.075 * S;
    const bladeLen = bladeLength * S;

    const L = strictLayout({
        S,
        shaftLen,
        shaftBotY,
        shaftTopY,
        rShaft: 0.024 * S,
        rCollar: 0.038 * S,
        offhandY: -0.32 * S,
        guardY,
        guardSpanZ: 0.28 * S,
        guardThickX: 0.068 * S,
        bladeStartY,
        bladeLen,
        bladeWBase: 0.125 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.056 * S,
        tipY: bladeStartY + bladeLen,
        buttSpikeLen: 0.16 * S,
        rCoreGem: 0.038 * S,
        rHaloRing: 0.115 * S,
        hasCrystalSpurs: hasCrystalSpurs ? 1 : 0
    });

    const matCrystal = makeMat('mat_spear_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.12, metalness: 0.22, hdrMetalness: 0.36
    });
    const matMetal = makeMat('mat_spear_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_spear_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80
    });
    const matShaft = makeMat('mat_spear_shaft', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_spear_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_spear_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_spear_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spear_crystal) matByName.mat_spear_crystal.color.set(p.crystal);
        if (matByName.mat_spear_metal) matByName.mat_spear_metal.color.set(p.metal);
        if (matByName.mat_spear_dark) matByName.mat_spear_dark.color.set(p.dark);
        if (matByName.mat_spear_shaft) matByName.mat_spear_shaft.color.set(p.wood);
        if (matByName.mat_spear_grip) matByName.mat_spear_grip.color.set(p.grip);
        if (matByName.mat_spear_tassel) matByName.mat_spear_tassel.color.set(p.tassel);
        if (matByName.mat_spear_gem) {
            matByName.mat_spear_gem.color.set(g);
            setDayEmissive(matByName.mat_spear_gem, g, 0.35);
            setNightEmissive(matByName.mat_spear_gem, g, 1.45);
        }
    });

    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.92, L.shaftBotY],
        [L.rShaft * 0.96, L.offhandY - 0.10 * S],
        [L.rShaft * 1.04, L.offhandY],
        [L.rShaft * 0.96, L.offhandY + 0.10 * S],
        [L.rShaft * 1.06, 0],
        [L.rShaft * 0.98, 0.14 * S],
        [L.rShaft * 1.04, L.shaftTopY - 0.12 * S],
        [L.rShaft * 1.28, L.shaftTopY],
        [0, L.shaftTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('spear_haft_shaft', shaftGeo, matShaft)));
    shaftGeo.dispose();

    const mainWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.07, -0.115 * S, 0.115 * S, {
        turns: 5.5, samples: 64, thickness: 0.007 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('spear_grip_wrap_main', mainWrapGeo, matGrip)));
    mainWrapGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.04, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 4.5, samples: 52, thickness: 0.007 * S, width: 0.025 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('spear_grip_wrap_offhand', offWrapGeo, matGrip)));
    offWrapGeo.dispose();

    const collarYs = [-0.125 * S, 0.125 * S, L.offhandY - 0.105 * S, L.offhandY + 0.105 * S, L.shaftTopY - 0.14 * S];
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rShaft * 1.22, -0.018 * S], [L.rShaft * 1.42, -0.008 * S],
        [L.rShaft * 1.42, 0.008 * S], [L.rShaft * 1.22, 0.018 * S], [0, 0.018 * S]
    ], 12), 0.12);
    for (const [idx, cy] of collarYs.entries()) {
        const band = makeMesh(`spear_shaft_collar_${idx + 1}`, bandGeo, idx % 2 === 0 ? matMetal : matDark);
        band.position.set(0, cy, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.065 * S], [L.rShaft * 0.72, -0.065 * S], [L.rShaft * 1.55, -0.020 * S],
        [L.rShaft * 1.50, 0.018 * S], [L.rShaft * 1.26, 0.048 * S], [0, 0.048 * S]
    ], 12), 0.14);
    const buttCap = markNamedPart(makeMesh('spear_butt_ferrule', buttCapGeo, matMetal));
    buttCap.position.set(0, L.shaftBotY - 0.01 * S, 0);
    animGroup.add(buttCap);
    buttCapGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.buttSpikeLen], [L.rShaft * 0.65, -L.buttSpikeLen * 0.42],
        [L.rShaft * 1.05, -0.015 * S], [0, 0.015 * S]
    ], 6)), 0.16);
    const buttSpike = markNamedPart(makeMesh('spear_butt_crystal', buttSpikeGeo, matCrystal));
    buttSpike.position.set(0, L.shaftBotY - 0.055 * S, 0);
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    const buttGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const buttGem = makeMesh('spear_butt_gem', buttGemGeo, matGem, false);
    buttGem.position.set(0, L.shaftBotY - 0.015 * S, L.rShaft * 1.48);
    animGroup.add(buttGem);
    buttGemGeo.dispose();

    const socketCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.145 * S, L.bladeWBase * 1.18, 0.014 * S, 2, 2.5));
    const socketCore = markNamedPart(makeMesh('spear_socket_housing', socketCoreGeo, matDark));
    socketCore.position.set(0, L.guardY + 0.028 * S, 0);
    animGroup.add(socketCore);
    socketCoreGeo.dispose();

    const hw = L.guardSpanZ * 0.5;
    const wingGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.026 * S], [-hw * 0.64, -0.036 * S], [0, -0.054 * S],
        [hw * 0.64, -0.036 * S], [hw, 0.026 * S], [hw * 0.86, 0.068 * S],
        [hw * 0.34, 0.044 * S], [0, 0.072 * S], [-hw * 0.34, 0.044 * S], [-hw * 0.86, 0.068 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const wingGuard = markNamedPart(makeMesh('spear_winged_guard', wingGuardGeo, matMetal));
    wingGuard.position.set(0, L.guardY, 0);
    animGroup.add(wingGuard);
    wingGuardGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const lugCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.046 * S, 0.044 * S, 0.011 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`spear_lug_cap_${sz > 0 ? 'f' : 'b'}`, lugCapGeo, matDark);
        cap.position.set(0, L.guardY + 0.036 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`spear_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.guardThickX * 0.48), L.guardY + 0.008 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    lugCapGeo.dispose();

    const crestMat = makeCanvasDecal('mat_spear_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('spear_crest_l', socketCore, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('spear_crest_r', socketCore, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.guardY + 0.012 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)));
    corePivot.add(makeMesh('spear_core_crystal', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const tangGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.bladeLen * 0.56, L.bladeWBase * 0.44, L.bladeWShoulder * 0.34, L.bladeThickX * 1.18, 0.45), 0.12);
    const tangMesh = markNamedPart(makeMesh('spear_inner_tang', tangGeo, matDark));
    tangMesh.position.set(0, L.bladeStartY - 0.015 * S, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(
        L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.34
    )), 0.16);
    const bladeMesh = markNamedPart(makeMesh('spear_crystal_blade', bladeGeo, matCrystal));
    bladeMesh.position.set(0, L.bladeStartY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const clampFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.056 * S, 0.018 * S], [0.036 * S, 0.165 * S], [0, 0.115 * S]
    ], L.bladeThickX * 1.24, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const fin = makeMesh(`spear_blade_clamp_${sz > 0 ? 'f' : 'b'}`, clampFinGeo, matMetal);
        fin.position.set(0, L.bladeStartY - 0.018 * S, sz * (L.bladeWBase * 0.38));
        if (sz < 0) fin.rotation.y = Math.PI;
        animGroup.add(fin);
    }
    clampFinGeo.dispose();

    const shoulderShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.024 * S, 0.035 * S], [0.030 * S, 0.095 * S], [0, 0.21 * S]
    ], 5)), 0.16);
    for (const [idx, sz] of [-1, 1].entries()) {
        const shard = makeMesh(`spear_shoulder_crystal_${sz > 0 ? 'f' : 'b'}`, shoulderShardGeo, matCrystal);
        shard.position.set(0, L.bladeStartY + 0.02 * S, sz * (L.bladeWBase * 0.56));
        shard.rotation.x = sz * (idx === 0 ? 0.26 : 0.32);
        animGroup.add(shard);
    }
    shoulderShardGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        for (const [idx, ry] of [0.16, 0.30, 0.44].entries()) {
            for (const sx of [-1, 1]) {
                const rune = makeMesh(`spear_blade_rune_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
                rune.position.set(sx * (L.bladeThickX * 0.44), L.bladeStartY + L.bladeLen * ry, 0);
                rune.scale.set(0.55, 1.35, 0.85);
                animGroup.add(rune);
            }
        }
        runeGeo.dispose();
    }

    if (hasCrystalSpurs) {
        const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.022 * S, 0.028 * S], [0.028 * S, 0.075 * S], [0, 0.195 * S]
        ], 6)), 0.16);
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [0.032 * S, -0.012 * S], [0.036 * S, 0.022 * S], [0.026 * S, 0.038 * S], [0, 0.038 * S]
        ], 8), 0.12);
        for (const sz of [-1, 1]) {
            const bezel = makeMesh(`spear_spur_bezel_${sz > 0 ? 'f' : 'b'}`, bezelGeo, matMetal);
            bezel.position.set(0, L.guardY + 0.044 * S, sz * (hw * 0.82));
            bezel.rotation.x = sz * 0.62;
            animGroup.add(bezel);

            const spur = markNamedPart(makeMesh(`spear_crystal_spur_${sz > 0 ? 'f' : 'b'}`, spurGeo, matCrystal));
            spur.position.set(0, L.guardY + 0.046 * S, sz * (hw * 0.82));
            spur.rotation.x = sz * 0.62;
            animGroup.add(spur);
        }
        spurGeo.dispose();
        bezelGeo.dispose();

        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.guardY + 0.012 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringTilt = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.28, 0, 0.18], pos: [0, 0, 0] });
        const haloGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHaloRing, 0.0085 * S, 8, 24), 0.14);
        const haloMesh = makeMesh('spear_arcane_ring', haloGeo, matMetal);
        haloMesh.rotation.x = Math.PI * 0.5;
        ringTilt.add(haloMesh);
        haloGeo.dispose();

        const tasselRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const tasselRing = makeMesh('spear_tassel_ring', tasselRingGeo, matMetal);
        tasselRing.position.set(0, L.guardY - 0.042 * S, -hw * 0.54);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        tasselRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.guardY - 0.052 * S, -hw * 0.54], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('spear_banner_tassel', [
            [0, 0, 0], [0.008 * S, -0.072 * S, -0.016 * S], [0.014 * S, -0.148 * S, -0.026 * S]
        ], [0.018 * S, 0.028 * S, 0.010 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}