// Asset: golden_spear | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi Golden Solar Spear with sculpted winged lugs, rotating sunstone core, and skinned crimson tassel.

export const meta = {
    id: 'golden_spear',
    name: 'Golden Solar Spear',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'spear', 'polearm', 'lance', 'paladin', 'golden', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.20, min: 0.96, max: 1.44, step: 0.08 },
        bladeLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.60, step: 0.06 },
        hasWingedCrossbar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Paladin Spear', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.20, bladeLength: 0.48, hasWingedCrossbar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Javelin', values: { rarity: 'rare', accentColor: '', shaftLength: 0.96, bladeLength: 0.36, hasWingedCrossbar: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Imperial Pike', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.44, bladeLength: 0.60, hasWingedCrossbar: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Nightlance', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.28, bladeLength: 0.54, hasWingedCrossbar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wingless Boar Spear', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.12, bladeLength: 0.42, hasWingedCrossbar: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'golden_vinyl_ranger', 'golden_aegis_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeDiamondBlade,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.96, 1.44, 1.20);
    const bladeLength = clamp(options.bladeLength, 0.36, 0.60, 0.48);
    const hasWingedCrossbar = options.hasWingedCrossbar !== undefined ? Boolean(options.hasWingedCrossbar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeLength, hasWingedCrossbar, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D4DEE8', gold: '#C8AE68', core: '#323844', wood: '#6B462B', grip: '#4A3120', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#DFD2F2', gold: '#D6A04B', core: '#282436', wood: '#472E42', grip: '#352232', tassel: '#8E4CE6', glow: '#A371F7' },
        legendary: { blade: '#F2D88A', gold: '#E2B34B', core: '#332C28', wood: '#5E3922', grip: '#4A2B18', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLen = shaftLength * S;
    const L = strictLayout({
        S,
        shaftLen,
        bladeLen: bladeLength * S,
        rShaft: 0.021 * S,
        rGrip: 0.026 * S,
        gripLen: 0.24 * S,
        shaftBotY: -shaftLen * 0.54,
        shaftTopY: shaftLen * 0.46,
        offhandY: -shaftLen * 0.30,
        collarY: shaftLen * 0.46 + 0.032 * S,
        guardThickX: 0.060 * S,
        wingSpanZ: 0.27 * S,
        socketThickX: 0.056 * S,
        socketW: 0.118 * S,
        bladeWBase: 0.118 * S,
        bladeWShoulder: 0.152 * S,
        bladeThickX: 0.044 * S,
        buttSpikeLen: 0.16 * S,
        tasselLen: Math.min(0.15 * S, 0.155),
        hasWingedCrossbar
    });

    const matBlade = makeMat('mat_spear_blade', 'metal_hardware', { color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94 });
    const matGold = makeMat('mat_spear_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matCore = makeMat('mat_spear_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80 });
    const matWood = makeMat('mat_spear_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matGrip = makeMat('mat_spear_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matTassel = makeMat('mat_spear_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_spear_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spear_blade) matByName.mat_spear_blade.color.set(p.blade);
        if (matByName.mat_spear_gold) matByName.mat_spear_gold.color.set(p.gold);
        if (matByName.mat_spear_wood) matByName.mat_spear_wood.color.set(p.wood);
        if (matByName.mat_spear_tassel) matByName.mat_spear_tassel.color.set(p.tassel);
        if (matByName.mat_spear_gem) {
            matByName.mat_spear_gem.color.set(g);
            setDayEmissive(matByName.mat_spear_gem, g, 0.35);
            setNightEmissive(matByName.mat_spear_gem, g, 1.45);
        }
    });

    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY - 0.01 * S],
        [L.rShaft * 0.92, L.shaftBotY - 0.01 * S],
        [L.rShaft * 0.96, L.offhandY],
        [L.rShaft * 1.02, 0],
        [L.rShaft * 1.06, L.shaftTopY * 0.65],
        [L.rShaft * 1.32, L.shaftTopY + 0.015 * S],
        [0, L.shaftTopY + 0.015 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('spear_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'spear_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const offLen = 0.19 * S;
    const offCoreGeo = makeLatheProfile([
        [0, -offLen * 0.5],
        [L.rShaft * 1.12, -offLen * 0.5],
        [L.rGrip * 0.96, -offLen * 0.38],
        [L.rGrip * 1.02, 0],
        [L.rGrip * 0.96, offLen * 0.38],
        [L.rShaft * 1.12, offLen * 0.5],
        [0, offLen * 0.5]
    ], 14);
    const offCore = markNamedPart(makeMesh('spear_offhand_grip', offCoreGeo, matGrip));
    offCore.position.set(0, L.offhandY, 0);
    animGroup.add(offCore);
    offCoreGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rGrip * 0.99, L.offhandY - offLen * 0.42, L.offhandY + offLen * 0.42, {
        turns: 5, samples: 40, thickness: 0.004 * S, width: 0.018 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('spear_offhand_wrap', offWrapGeo, matGrip));
    offWrapGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rShaft * 1.24, -0.018 * S],
        [L.rShaft * 1.42, -0.006 * S],
        [L.rShaft * 1.42, 0.006 * S],
        [L.rShaft * 1.24, 0.018 * S],
        [0, 0.018 * S]
    ], 12);
    for (const [idx, by] of [L.offhandY - offLen * 0.52, L.offhandY + offLen * 0.52, L.shaftTopY * 0.56].entries()) {
        const band = makeMesh(`spear_shaft_band_${idx + 1}`, bandGeo, matGold);
        band.position.set(0, by, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const buttFerruleGeo = makeLatheProfile([
        [0, -0.085 * S],
        [L.rShaft * 1.05, -0.085 * S],
        [L.rShaft * 1.48, -0.045 * S],
        [L.rShaft * 1.32, 0.0],
        [L.rShaft * 1.24, 0.032 * S],
        [0, 0.032 * S]
    ], 12);
    const buttFerrule = markNamedPart(makeMesh('spear_butt_ferrule', buttFerruleGeo, matGold));
    buttFerrule.position.set(0, L.shaftBotY, 0);
    animGroup.add(buttFerrule);
    buttFerruleGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.buttSpikeLen, 0.038 * S, 0.046 * S, 0.034 * S, 0.35), 0.14);
    const buttSpike = markNamedPart(makeMesh('spear_butt_spike', buttSpikeGeo, matCore));
    buttSpike.position.set(0, L.shaftBotY - 0.072 * S, 0);
    buttSpike.rotation.x = Math.PI;
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    const bolsterGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rShaft * 1.38, -0.055 * S],
        [L.rShaft * 1.72, -0.024 * S],
        [L.rShaft * 2.15, 0.008 * S],
        [L.rShaft * 1.88, 0.026 * S],
        [0, 0.026 * S]
    ], 14);
    const bolster = markNamedPart(makeMesh('spear_lotus_bolster', bolsterGeo, matGold));
    bolster.position.set(0, L.collarY - 0.012 * S, 0);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    const hubY = L.collarY + 0.020 * S;
    const rRivet = 0.010 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

    for (const [idx, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
        const bRiv = makeMesh(`butt_rivet_${idx + 1}`, rivetGeo, matBlade);
        bRiv.position.set(Math.cos(ang) * L.rShaft * 1.44, L.shaftBotY - 0.045 * S, Math.sin(ang) * L.rShaft * 1.44);
        animGroup.add(bRiv);
    }

    if (L.hasWingedCrossbar) {
        const hw = L.wingSpanZ * 0.5;
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hw, 0.034 * S], [-hw * 0.72, -0.022 * S], [-hw * 0.28, -0.034 * S], [0, -0.040 * S],
            [hw * 0.28, -0.034 * S], [hw * 0.72, -0.022 * S], [hw, 0.034 * S],
            [hw * 0.86, 0.062 * S], [hw * 0.42, 0.030 * S], [0, 0.048 * S],
            [-hw * 0.42, 0.030 * S], [-hw * 0.86, 0.062 * S]
        ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
        const wingMesh = markNamedPart(makeMesh('spear_winged_crossbar', wingGeo, matGold));
        wingMesh.position.set(0, hubY, 0);
        animGroup.add(wingMesh);
        wingGeo.dispose();

        for (const sz of [-1, 1]) {
            const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.042 * S, 0.042 * S, 0.010 * S, 2, 2.5));
            const cap = makeMesh(`crossbar_tip_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
            cap.position.set(0, hubY + 0.036 * S, sz * (hw - 0.010 * S));
            animGroup.add(cap);
            capGeo.dispose();

            for (const sx of [-1, 1]) {
                const wRiv = makeMesh(`crossbar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
                wRiv.position.set(sx * (L.guardThickX * 0.50), hubY + 0.008 * S, sz * (hw * 0.56));
                animGroup.add(wRiv);
            }
        }
    } else {
        const collarHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.072 * S, L.socketW * 1.18, 0.014 * S, 2, 2.5));
        const collarHub = markNamedPart(makeMesh('spear_compact_hub', collarHubGeo, matGold));
        collarHub.position.set(0, hubY, 0);
        animGroup.add(collarHub);
        collarHubGeo.dispose();
    }
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, hubY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.037 * S, 0)));
    corePivot.add(makeMesh('spear_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const socketY = hubY + 0.074 * S;
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketThickX, 0.095 * S, L.socketW, 0.012 * S, 2, 2.5));
    const spearSocket = markNamedPart(makeMesh('spear_head_socket', socketGeo, matCore));
    spearSocket.position.set(0, socketY, 0);
    animGroup.add(spearSocket);
    socketGeo.dispose();

    const crestMat = makeCanvasDecal('mat_spear_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('spear_crest_l', spearSocket, crestMat, [0.062 * S, 0.062 * S], { face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });
    mountSurfaceDecal('spear_crest_r', spearSocket, crestMat, [0.062 * S, 0.062 * S], { face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });

    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.025 * S], [0.048 * S, -0.010 * S], [0.036 * S, 0.068 * S], [0, 0.092 * S]
    ], L.bladeThickX * 0.78, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const flange = makeMesh(`spear_blade_flange_${sz > 0 ? 'f' : 'b'}`, flangeGeo, matGold);
        flange.position.set(0, socketY + 0.032 * S, sz * (L.bladeWBase * 0.38));
        if (sz < 0) flange.rotation.y = Math.PI;
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const bladeBaseY = socketY + 0.034 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'spear_hero_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const rRing = 0.034 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.007 * S, 6, 12);
    const tasselRing = makeMesh('spear_tassel_ring', ringGeo, matGold);
    tasselRing.position.set(0, L.collarY - 0.042 * S, 0);
    tasselRing.rotation.x = Math.PI * 0.5;
    animGroup.add(tasselRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.collarY - 0.046 * S, L.rShaft * 1.55], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('spear_tassel', [
        [0, 0, 0],
        [0.010 * S, -L.tasselLen * 0.48, 0.014 * S],
        [0.018 * S, -L.tasselLen, 0.022 * S]
    ], [0.015 * S, 0.024 * S, 0.009 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_spear_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}