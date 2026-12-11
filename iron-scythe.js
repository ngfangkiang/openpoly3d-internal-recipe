// Asset: iron_scythe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'iron_scythe',
    name: 'Iron Scythe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scythe', 'polearm', 'iron', 'reaper', 'blacksmith', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.90, step: 0.06 },
        shaftLength: { type: 'number', group: 'proportion', default: 1.52, min: 1.28, max: 1.76, step: 0.08 },
        headAttachment: { type: 'select', group: 'structure', default: 'spike_and_tassel', options: ['spike_and_tassel', 'spike_only', 'tassel_only', 'clean_forged'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Scythe', values: { rarity: 'epic', accentColor: '', bladeSpan: 0.72, shaftLength: 1.52, headAttachment: 'spike_and_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Sickle-Scythe', values: { rarity: 'rare', accentColor: '', bladeSpan: 0.56, shaftLength: 1.28, headAttachment: 'clean_forged', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Reaper Scythe', values: { rarity: 'legendary', accentColor: '', bladeSpan: 0.90, shaftLength: 1.76, headAttachment: 'spike_and_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Soulfire Night Scythe', values: { rarity: 'epic', accentColor: '#00E5FF', bladeSpan: 0.78, shaftLength: 1.58, headAttachment: 'tassel_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'War-Pick Iron Scythe', values: { rarity: 'legendary', accentColor: '#FF9E2C', bladeSpan: 0.66, shaftLength: 1.44, headAttachment: 'spike_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forged_iron_lantern', 'reaper_hooded_cloak', 'blacksmith_anvil_station', 'runed_war_axe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeSpan = clamp(options.bladeSpan, 0.56, 0.90, 0.72);
    const shaftLength = clamp(options.shaftLength, 1.28, 1.76, 1.52);
    const headAttachment = pick(options.headAttachment, ['spike_and_tassel', 'spike_only', 'tassel_only', 'clean_forged'], 'spike_and_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeSpan, shaftLength, headAttachment, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8C4D0', ironDark: '#3A414A', brass: '#8E99A8', wood: '#7D5430', grip: '#4A3222', cloth: '#2F6FD6', glow: '#38BDF8' },
        epic: { blade: '#C4CFD9', ironDark: '#343A44', brass: '#B88940', wood: '#6E4726', grip: '#422C24', cloth: '#8B3A4C', glow: '#A371F7' },
        legendary: { blade: '#D8E2EC', ironDark: '#2C313A', brass: '#D4A24C', wood: '#5C3A20', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSpike = headAttachment === 'spike_and_tassel' || headAttachment === 'spike_only';
    const hasTassel = headAttachment === 'spike_and_tassel' || headAttachment === 'tassel_only';

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        headY: shaftLength * 0.56 * S,
        buttY: -shaftLength * 0.44 * S,
        rShaft: 0.024 * S,
        gripLen: 0.24 * S,
        rGrip: 0.026 * S,
        offhandY: -0.32 * S,
        bladeSpan: bladeSpan * S,
        bladeThickX: 0.036 * S,
        cheekThickX: 0.050 * S,
        bolsterThickX: 0.084 * S,
        collarH: 0.16 * S,
        rCollar: 0.044 * S,
        hasSpike: hasSpike ? 1 : 0,
        hasTassel: hasTassel ? 1 : 0
    });

    const matBlade = makeMat('mat_scythe_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matIronDark = makeMat('mat_scythe_iron_dark', 'metal_hardware', {
        color: pal.ironDark, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_scythe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_scythe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_scythe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_scythe_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scythe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scythe_blade) matByName.mat_scythe_blade.color.set(p.blade);
        if (matByName.mat_scythe_iron_dark) matByName.mat_scythe_iron_dark.color.set(p.ironDark);
        if (matByName.mat_scythe_brass) matByName.mat_scythe_brass.color.set(p.brass);
        if (matByName.mat_scythe_wood) matByName.mat_scythe_wood.color.set(p.wood);
        if (matByName.mat_scythe_cloth) matByName.mat_scythe_cloth.color.set(p.cloth);
        if (matByName.mat_scythe_gem) {
            matByName.mat_scythe_gem.color.set(g);
            setDayEmissive(matByName.mat_scythe_gem, g, 0.32);
            setNightEmissive(matByName.mat_scythe_gem, g, 1.50);
        }
    });

    // Layer 4: Primary sculpted grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'scythe_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Gently contoured wooden snath shaft (upper & lower segments with subtle ergonomic sweep)
    const upperShaftPts = [
        [0, gripRes.topY - 0.02 * S, 0],
        [0, gripRes.topY + (L.headY - gripRes.topY) * 0.35, -0.018 * S],
        [0, gripRes.topY + (L.headY - gripRes.topY) * 0.72, -0.024 * S],
        [0, L.headY - 0.03 * S, 0]
    ];
    const upperShaftGeo = makeTaperedTube(upperShaftPts, [L.rShaft * 0.96, L.rShaft * 1.06, L.rShaft * 1.14, L.rShaft * 1.24], 14, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('scythe_shaft_upper', upperShaftGeo, matWood)));
    upperShaftGeo.dispose();

    const lowerShaftPts = [
        [0, gripRes.pommelBottomY + 0.02 * S, 0],
        [0, L.offhandY, 0.014 * S],
        [0, L.buttY + 0.14 * S, 0.010 * S],
        [0, L.buttY + 0.04 * S, 0]
    ];
    const lowerShaftGeo = makeTaperedTube(lowerShaftPts, [L.rShaft * 0.98, L.rShaft * 1.04, L.rShaft * 0.96, L.rShaft * 0.90], 14, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('scythe_shaft_lower', lowerShaftGeo, matWood)));
    lowerShaftGeo.dispose();

    // Secondary offhand leather wrap + twin forged clamping rings
    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.06, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 4.5, samples: 44, thickness: 0.007 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offhandWrap = markNamedPart(makeMesh('scythe_offhand_wrap', offhandWrapGeo, matGrip));
    offhandWrap.position.set(0, 0, 0.013 * S);
    animGroup.add(offhandWrap);
    offhandWrapGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rShaft * 1.32, -0.016 * S], [L.rShaft * 1.44, 0], [L.rShaft * 1.32, 0.016 * S], [0, 0.016 * S]
    ], 12);
    for (const [idx, yOff] of [-0.102 * S, 0.102 * S].entries()) {
        const ring = makeMesh(`scythe_offhand_ring_${idx}`, bandGeo, matBrass);
        ring.position.set(0, L.offhandY + yOff, 0.013 * S);
        animGroup.add(ring);
    }
    bandGeo.dispose();

    // Heavy iron butt counterweight ferrule & faceted end-spike
    const buttCapGeo = makeLatheProfile([
        [0, -0.095 * S], [0.008 * S, -0.088 * S], [L.rShaft * 1.55, -0.032 * S],
        [L.rShaft * 1.42, 0.020 * S], [L.rShaft * 1.15, 0.075 * S], [0, 0.075 * S]
    ], 10);
    const buttCap = markNamedPart(makeMesh('scythe_butt_pommel', bakeConvexEdgeHighlight(buttCapGeo, 0.12), matIronDark));
    buttCap.position.set(0, L.buttY, 0);
    animGroup.add(buttCap);
    buttCapGeo.dispose();

    const buttBandGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rShaft * 1.62, -0.018 * S], [L.rShaft * 1.72, 0], [L.rShaft * 1.62, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const buttBand = makeMesh('scythe_butt_band', buttBandGeo, matBrass);
    buttBand.position.set(0, L.buttY + 0.018 * S, 0);
    animGroup.add(buttBand);
    buttBandGeo.dispose();

    // Layer 3: Heavy forged head socket collar & bolster housing
    const headCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX, L.collarH, 0.115 * S, 0.018 * S, 2, 2.45), 0.12);
    const headCollar = markNamedPart(makeMesh('scythe_head_bolster', headCollarGeo, matIronDark));
    headCollar.position.set(0, L.headY, 0.008 * S);
    animGroup.add(headCollar);
    headCollarGeo.dispose();

    const neckCollarGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rCollar * 0.92, -0.032 * S], [L.rCollar * 1.16, -0.010 * S],
        [L.rCollar * 1.16, 0.018 * S], [L.rCollar * 0.96, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const neckCollar = markNamedPart(makeMesh('scythe_neck_collar', neckCollarGeo, matBrass));
    neckCollar.position.set(0, L.headY - L.collarH * 0.54, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const topCapGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rCollar * 1.05, -0.022 * S], [L.rCollar * 1.18, 0.004 * S],
        [L.rCollar * 0.72, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const topCap = makeMesh('scythe_head_cap', topCapGeo, matBrass);
    topCap.position.set(0, L.headY + L.collarH * 0.52, 0.006 * S);
    animGroup.add(topCap);
    topCapGeo.dispose();

    // Layer 1 & 2: Sweeping crescent iron scythe blade + stepped inner cheek + dorsal spine rib
    const sp = L.bladeSpan;
    const bladePts = [
        [-0.020 * S, 0.062 * S],
        [sp * 0.22, 0.118 * S],
        [sp * 0.50, 0.104 * S],
        [sp * 0.78, 0.026 * S],
        [sp * 0.96, -0.102 * S],
        [sp, -0.205 * S],
        [sp * 0.86, -0.112 * S],
        [sp * 0.64, -0.028 * S],
        [sp * 0.36, -0.010 * S],
        [sp * 0.14, -0.044 * S],
        [-0.020 * S, -0.052 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('scythe_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.headY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Stepped forged dark-iron reinforcement cheek (proud of blade by >= 7mm per side, zero coplanar overlap)
    const cheekPts = [
        [-0.010 * S, 0.056 * S],
        [sp * 0.22, 0.104 * S],
        [sp * 0.46, 0.088 * S],
        [sp * 0.54, 0.052 * S],
        [sp * 0.32, 0.024 * S],
        [sp * 0.12, -0.028 * S],
        [-0.010 * S, -0.036 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const cheekMesh = markNamedPart(makeMesh('scythe_blade_cheek', cheekGeo, matIronDark));
    cheekMesh.position.set(0, L.headY, 0);
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    // Sculpted dorsal spine rib hugging the outer back of the crescent
    const spinePts = [
        [0, L.headY + 0.056 * S, 0.01 * S],
        [0, L.headY + 0.114 * S, sp * 0.22],
        [0, L.headY + 0.100 * S, sp * 0.50],
        [0, L.headY + 0.024 * S, sp * 0.78],
        [0, L.headY - 0.072 * S, sp * 0.91]
    ];
    const spineGeo = makeTaperedTube(spinePts, [0.024 * S, 0.026 * S, 0.022 * S, 0.016 * S, 0.009 * S], 18, 8, {
        profile: 'd_trim', aspect: 0.85, normalHint: [0, 1, 0], capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('scythe_blade_spine', spineGeo, matIronDark)));
    spineGeo.dispose();

    // Structural diagonal iron brace strut from upper shaft collar to blade heel
    const braceAnchorY = L.headY - 0.175 * S;
    const braceCollarGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rShaft * 1.48, -0.022 * S], [L.rShaft * 1.58, 0], [L.rShaft * 1.48, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const braceCollar = makeMesh('scythe_brace_collar', braceCollarGeo, matIronDark);
    braceCollar.position.set(0, braceAnchorY, -0.010 * S);
    animGroup.add(braceCollar);
    braceCollarGeo.dispose();

    makeStrutBetween('scythe_brace_strut', [0, braceAnchorY, 0.006 * S], [0, L.headY + 0.006 * S, sp * 0.24], [0.014 * S, 0.012 * S], matIronDark, {
        embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });

    // Chunky 1.8x domed iron rivets on both +X and -X faces of bolster & cheek
    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const rivetCoords = [
        [L.bolsterThickX * 0.49, L.headY + 0.044 * S, 0.036 * S],
        [L.bolsterThickX * 0.49, L.headY - 0.042 * S, 0.036 * S],
        [L.cheekThickX * 0.49, L.headY + 0.056 * S, sp * 0.22]
    ];
    for (const [idx, rc] of rivetCoords.entries()) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`scythe_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matBrass);
            riv.position.set(sx * rc[0], rc[1], rc[2]);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 256px forged rune & anvil crest decal on both bolster cheeks (+X / -X)
    const crestMat = makeCanvasDecal('mat_scythe_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.ironDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.54, h * 0.50, w * 0.28, Math.PI * 0.65, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.36, h * 0.50, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('scythe_bolster_crest_l', headCollar, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });
    mountSurfaceDecal('scythe_bolster_crest_r', headCollar, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });

    // Layer 5: Forged iron crown cradle + spinning energy core crystal under core_pivot
    const crownProngGeo = makeTaperedTube([
        [0, L.headY + L.collarH * 0.46, 0.026 * S],
        [0, L.headY + L.collarH * 0.72, 0.044 * S],
        [0, L.headY + L.collarH * 0.94, 0.022 * S]
    ], [0.012 * S, 0.010 * S, 0.006 * S], 8, 6, { capEnds: true });
    for (const sz of [-1, 1]) {
        const prong = makeMesh(`scythe_crown_prong_${sz > 0 ? 'f' : 'b'}`, crownProngGeo, matIronDark);
        if (sz < 0) prong.rotation.y = Math.PI;
        animGroup.add(prong);
    }
    crownProngGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + L.collarH * 0.78, 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.14);
    corePivot.add(makeMesh('scythe_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Structure Toggle A: Rear -Z forged counter-spike / war-pick
    if (hasSpike) {
        const spikePts = [
            [0.010 * S, 0.038 * S],
            [-0.145 * S, 0.054 * S],
            [-0.215 * S, 0.012 * S],
            [-0.125 * S, -0.024 * S],
            [0.010 * S, -0.032 * S]
        ];
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, L.bladeThickX * 0.92, 0.009 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.15);
        const spikeMesh = markNamedPart(makeMesh('scythe_back_spike', spikeGeo, matBlade));
        spikeMesh.position.set(0, L.headY + 0.012 * S, -0.025 * S);
        animGroup.add(spikeMesh);
        spikeGeo.dispose();

        const spikeCollarGeo = makeRoundedBox(L.bolsterThickX * 0.80, 0.088 * S, 0.052 * S, 0.012 * S, 2, 2.4);
        const spikeCollar = makeMesh('scythe_back_spike_collar', spikeCollarGeo, matBrass);
        spikeCollar.position.set(0, L.headY + 0.010 * S, -0.048 * S);
        animGroup.add(spikeCollar);
        spikeCollarGeo.dispose();
    }

    // Structure Toggle B: Skinned cloth banner tassel hanging from iron collar ring (<= 0.155m)
    if (hasTassel) {
        const ringY = L.headY - L.collarH * 0.62;
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const tasselRing = makeMesh('scythe_tassel_ring', ringGeo, matBrass);
        tasselRing.position.set(0, ringY, -0.036 * S);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.016 * S, -0.038 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('scythe_banner_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.072 * S, -0.018 * S],
            [0.010 * S, -0.150 * S, -0.026 * S]
        ], [0.018 * S, 0.028 * S, 0.012 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Strongly-bound sockets & analytical colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0.013 * S], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY - 0.205 * S, sp], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripRes.group, headCollar, buttCap], { name: 'col_scythe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([bladeMesh, cheekMesh], { name: 'col_scythe_blade', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}