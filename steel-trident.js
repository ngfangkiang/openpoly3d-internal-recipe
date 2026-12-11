// Asset: steel_trident | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi forged steel polearm trident with 3 faceted prongs, energy core & skinned sea tassel.
// Pivot: grip-center [0,0,0], tip +Y, prong plane ±Z, spine X; dual-grip sockets & tip_fx.

export const meta = {
    id: 'steel_trident',
    name: 'Steel Trident',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'polearm_thrust', 'energy_core'],
    sceneTags: ['weapon', 'trident', 'polearm', 'spear', 'steel', 'maritime', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.24, min: 0.96, max: 1.48, step: 0.08 },
        prongSpread: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        hasSeaTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tidebreaker Trident', values: { rarity: 'epic', accentColor: '', shaftLength: 1.24, prongSpread: 0.34, hasSeaTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Harbor Short Trident', values: { rarity: 'common', accentColor: '', shaftLength: 0.96, prongSpread: 0.26, hasSeaTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Sea Pike', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.48, prongSpread: 0.44, hasSeaTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Storm Trident', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.32, prongSpread: 0.36, hasSeaTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad-Pronged Halberd', values: { rarity: 'rare', accentColor: '#FF9E2C', shaftLength: 1.12, prongSpread: 0.42, hasSeaTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ocean_guardian_shield', 'maritime_captain_helm', 'steel_harpoon_spear', 'sunken_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildHeroBlade, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.96, 1.48, 1.24);
    const prongSpread = clamp(options.prongSpread, 0.26, 0.44, 0.34);
    const hasSeaTassel = options.hasSeaTassel !== undefined ? Boolean(options.hasSeaTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, prongSpread, hasSeaTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#B6C2CE', trim: '#7E8A98', core: '#343C46', shaft: '#525C68', grip: '#5A3A22', tassel: '#3B6E8C', glow: '#64B5F6' },
        rare: { blade: '#C6D4E2', trim: '#92A2B4', core: '#2E3642', shaft: '#465260', grip: '#4A3222', tassel: '#2F6FD6', glow: '#29B6F6' },
        epic: { blade: '#D0DCE8', trim: '#C8A252', core: '#28303B', shaft: '#3F4B58', grip: '#442D20', tassel: '#1D7FA3', glow: '#00E5FF' },
        legendary: { blade: '#E0EAF2', trim: '#D8A648', core: '#262E38', shaft: '#3B4654', grip: '#543420', tassel: '#C93B4B', glow: '#FFB74D' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftScale = shaftLength / 1.24;
    const L = strictLayout({
        S,
        shaftScale,
        shaftTopY: 0.66 * S * shaftScale,
        shaftBotY: -0.58 * S * shaftScale,
        offhandY: -0.33 * S * shaftScale,
        rShaft: 0.022 * S,
        rGrip: 0.025 * S,
        rCollar: 0.036 * S,
        rRivet: 0.011 * S,
        rGem: 0.034 * S,
        prongHalfSpan: prongSpread * 0.5 * S,
        yokeThickX: 0.056 * S,
        prongThickX: 0.038 * S,
        centerBladeLen: 0.43 * S,
        centerBladeWBase: 0.095 * S,
        centerBladeWShoulder: 0.118 * S,
        centerBladeThickX: 0.044 * S,
        hasSeaTassel
    });

    const matBlade = makeMat('mat_trident_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matTrim = makeMat('mat_trident_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_trident_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82 });
    const matShaft = makeMat('mat_trident_shaft', 'metal_hardware', { color: pal.shaft, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85, microKind: 'metal' });
    const matGrip = makeMat('mat_trident_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_trident_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_trident_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trident_blade) matByName.mat_trident_blade.color.set(p.blade);
        if (matByName.mat_trident_trim) matByName.mat_trident_trim.color.set(p.trim);
        if (matByName.mat_trident_core) matByName.mat_trident_core.color.set(p.core);
        if (matByName.mat_trident_shaft) matByName.mat_trident_shaft.color.set(p.shaft);
        if (matByName.mat_trident_grip) matByName.mat_trident_grip.color.set(p.grip);
        if (matByName.mat_trident_tassel) matByName.mat_trident_tassel.color.set(p.tassel);
        if (matByName.mat_trident_gem) {
            matByName.mat_trident_gem.color.set(g);
            setDayEmissive(matByName.mat_trident_gem, g, 0.32);
            setNightEmissive(matByName.mat_trident_gem, g, 1.45);
        }
    });

    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.92, L.shaftBotY],
        [L.rShaft * 1.10, L.shaftBotY + 0.05 * S],
        [L.rShaft * 0.98, L.offhandY - 0.10 * S],
        [L.rGrip * 1.02, L.offhandY],
        [L.rShaft * 0.98, L.offhandY + 0.10 * S],
        [L.rShaft * 0.92, -0.15 * S],
        [L.rGrip * 1.04, 0],
        [L.rShaft * 0.94, 0.15 * S],
        [L.rShaft * 1.02, L.shaftTopY - 0.14 * S],
        [L.rShaft * 1.24, L.shaftTopY - 0.04 * S],
        [L.rShaft * 1.18, L.shaftTopY],
        [0, L.shaftTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('trident_shaft', shaftGeo, matShaft)));
    shaftGeo.dispose();

    const gripWrapPrimaryGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -0.115 * S, 0.115 * S, {
        turns: 5.5, samples: 72, thickness: 0.0055 * S, width: 0.028 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('trident_primary_wrap', gripWrapPrimaryGeo, matGrip)));
    gripWrapPrimaryGeo.dispose();

    const gripWrapOffGeo = wrapRibbonOnSurface(L.rGrip * 1.02, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 4.5, samples: 60, thickness: 0.0052 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('trident_offhand_wrap', gripWrapOffGeo, matGrip)));
    gripWrapOffGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rGrip * 1.06, -0.016 * S], [L.rGrip * 1.28, -0.008 * S],
        [L.rGrip * 1.32, 0], [L.rGrip * 1.28, 0.008 * S], [L.rGrip * 1.06, 0.016 * S], [0, 0.016 * S]
    ], 12), 0.12);
    const ferruleYs = [
        ['primary_top', 0.125 * S],
        ['primary_bot', -0.125 * S],
        ['offhand_top', L.offhandY + 0.105 * S],
        ['offhand_bot', L.offhandY - 0.105 * S]
    ];
    for (const [tag, fy] of ferruleYs) {
        const fMesh = makeMesh(`trident_ferrule_${tag}`, ferruleGeo, matTrim);
        fMesh.position.set(0, fy, 0);
        animGroup.add(fMesh);
    }
    ferruleGeo.dispose();

    const buttFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.055 * S], [L.rShaft * 0.90, -0.055 * S], [L.rShaft * 1.55, -0.022 * S],
        [L.rShaft * 1.62, 0.002 * S], [L.rShaft * 1.32, 0.026 * S], [L.rShaft * 1.12, 0.045 * S], [0, 0.045 * S]
    ], 12), 0.14);
    const buttFerrule = markNamedPart(makeMesh('trident_butt_ferrule', buttFerruleGeo, matTrim));
    buttFerrule.position.set(0, L.shaftBotY - 0.015 * S, 0);
    animGroup.add(buttFerrule);
    buttFerruleGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.125 * S], [L.rShaft * 0.55, -0.075 * S], [L.rShaft * 1.18, -0.015 * S],
        [L.rShaft * 0.88, 0.025 * S], [0, 0.025 * S]
    ], 6)), 0.16);
    const buttSpike = markNamedPart(makeMesh('trident_butt_spike', buttSpikeGeo, matBlade));
    buttSpike.position.set(0, L.shaftBotY - 0.062 * S, 0);
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.060 * S], [L.rShaft * 1.15, -0.060 * S], [L.rCollar * 1.05, -0.032 * S],
        [L.rCollar * 0.92, -0.006 * S], [L.rCollar * 1.28, 0.026 * S], [L.rCollar * 1.16, 0.048 * S], [0, 0.048 * S]
    ], 14), 0.14);
    const crownCollar = markNamedPart(makeMesh('trident_crown_collar', crownCollarGeo, matTrim));
    crownCollar.position.set(0, L.shaftTopY + 0.010 * S, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const crownY = L.shaftTopY + 0.056 * S;
    const hs = L.prongHalfSpan;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hs * 0.94, 0.058 * S], [-hs * 0.62, -0.018 * S], [-hs * 0.24, -0.038 * S], [0, -0.048 * S],
        [hs * 0.24, -0.038 * S], [hs * 0.62, -0.018 * S], [hs * 0.94, 0.058 * S],
        [hs * 0.78, 0.076 * S], [hs * 0.48, 0.032 * S], [hs * 0.20, 0.028 * S], [0, 0.046 * S],
        [-hs * 0.20, 0.028 * S], [-hs * 0.48, 0.032 * S], [-hs * 0.78, 0.076 * S]
    ], L.yokeThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const yokeMesh = markNamedPart(makeMesh('trident_crown_yoke', yokeGeo, matTrim));
    yokeMesh.position.set(0, crownY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThickX * 1.16, 0.112 * S, 0.116 * S, 0.015 * S, 2, 2.5));
    const centralBoss = markNamedPart(makeMesh('trident_central_boss', bossGeo, matCore));
    centralBoss.position.set(0, crownY + 0.016 * S, 0);
    animGroup.add(centralBoss);
    bossGeo.dispose();

    const crestMat = makeCanvasDecal('mat_trident_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.moveTo(w * 0.24, h * 0.30);
        ctx2d.quadraticCurveTo(w * 0.24, h * 0.56, w * 0.5, h * 0.56);
        ctx2d.quadraticCurveTo(w * 0.76, h * 0.56, w * 0.76, h * 0.30);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('trident_boss_crest_l', centralBoss, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('trident_boss_crest_r', centralBoss, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 1.06, 0.0075 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`trident_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matTrim);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.yokeThickX * 0.62), crownY + 0.016 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownY + 0.016 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = makeMesh('trident_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1.22, 1.0, 1.0);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.centerBladeLen, widthBase: L.centerBladeWBase,
        widthShoulder: L.centerBladeWShoulder, thickX: L.centerBladeThickX,
        hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, crownY + 0.056 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const pts2D = [
            [sz * (hs * 0.64), 0.025 * S],
            [sz * (hs * 0.88), 0.045 * S],
            [sz * (hs * 1.06), 0.135 * S],
            [sz * (hs * 1.12), 0.245 * S],
            [sz * (hs * 0.96), 0.355 * S],
            [sz * (hs * 0.78), 0.275 * S],
            [sz * (hs * 0.86), 0.225 * S],
            [sz * (hs * 0.74), 0.155 * S],
            [sz * (hs * 0.56), 0.072 * S]
        ];
        const prongPts = sz > 0 ? pts2D : pts2D.slice().reverse();
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, L.prongThickX, 0.009 * S, {
            axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
        }), 0.16);
        const prongMesh = markNamedPart(makeMesh(`trident_prong_${tag}`, prongGeo, matBlade));
        prongMesh.position.set(0, crownY, 0);
        animGroup.add(prongMesh);
        prongGeo.dispose();

        const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThickX * 0.92, 0.054 * S, 0.052 * S, 0.012 * S, 2, 2.4));
        const bolster = makeMesh(`trident_prong_bolster_${tag}`, bolsterGeo, matCore);
        bolster.position.set(0, crownY + 0.058 * S, sz * (hs * 0.82));
        animGroup.add(bolster);
        bolsterGeo.dispose();

        const finPtsRaw = [
            [sz * (hs * 0.74), -0.005 * S],
            [sz * (hs * 1.02), 0.012 * S],
            [sz * (hs * 1.16), 0.072 * S],
            [sz * (hs * 0.96), 0.068 * S]
        ];
        const finPts = sz > 0 ? finPtsRaw : finPtsRaw.slice().reverse();
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, L.yokeThickX * 0.68, 0.007 * S, {
            axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
        }), 0.14);
        const finMesh = makeMesh(`trident_yoke_fin_${tag}`, finGeo, matTrim);
        finMesh.position.set(0, crownY, 0);
        animGroup.add(finMesh);
        finGeo.dispose();

        const collarRiv = makeMesh(`trident_collar_rivet_${tag}`, rivetGeo, matBlade);
        collarRiv.position.set(0, L.shaftTopY + 0.032 * S, sz * (L.rCollar * 1.24));
        animGroup.add(collarRiv);

        for (const sx of [-1, 1]) {
            const yokeRiv = makeMesh(`trident_yoke_rivet_${sx > 0 ? 'l' : 'r'}_${tag}`, rivetGeo, matBlade);
            yokeRiv.position.set(sx * (L.yokeThickX * 0.50), crownY + 0.014 * S, sz * (hs * 0.56));
            animGroup.add(yokeRiv);
        }
    }
    rivetGeo.dispose();

    if (L.hasSeaTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const tasselRing = makeMesh('trident_tassel_ring', ringGeo, matTrim);
        tasselRing.position.set(0, L.shaftTopY - 0.032 * S, L.rCollar * 0.98);
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const knotGeo = makeRoundedBox(0.028 * S, 0.026 * S, 0.028 * S, 0.009 * S, 2, 2.5);
        const tasselKnot = makeMesh('trident_tassel_knot', knotGeo, matTrim);
        tasselKnot.position.set(0, L.shaftTopY - 0.052 * S, L.rCollar * 1.06);
        animGroup.add(tasselKnot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.shaftTopY - 0.058 * S, L.rCollar * 1.08], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('trident_sea_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.072 * S, 0.016 * S],
            [0.014 * S, -0.148 * S, 0.026 * S]
        ], [0.015 * S, 0.024 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipY = crownY + 0.056 * S + bladeRes.tipY;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_trident_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_trident_head',
        type: 'box',
        parentNode: animGroup,
        center: [0, crownY + 0.22 * S, 0],
        halfExtents: [L.yokeThickX * 0.65, 0.24 * S, L.prongHalfSpan * 1.15],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}