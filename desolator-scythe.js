// Asset: desolator_scythe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed Desolator Scythe (handheld_weapon / handheld_showcase) with curved crescent blade,
// orbiting soul-core cradle, sculpted dual-grip polearm shaft, and skinned pommel soul-tassel.

export const meta = {
    id: 'desolator_scythe',
    name: 'Desolator Scythe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scythe', 'polearm', 'reaper', 'dark_fantasy', 'orc_monster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.66, min: 1.38, max: 1.90, step: 0.06 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.88, step: 0.04 },
        hasSoulTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Desolator Reaper', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.66, bladeSpan: 0.72, hasSoulTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact War Scythe', values: { rarity: 'rare', accentColor: '', shaftLength: 1.38, bladeSpan: 0.56, hasSoulTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Dread Sovereign Scythe', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.90, bladeSpan: 0.88, hasSoulTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Blight Soulfire Scythe', values: { rarity: 'epic', accentColor: '#39FF14', shaftLength: 1.72, bladeSpan: 0.76, hasSoulTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron Executioner', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 1.54, bladeSpan: 0.84, hasSoulTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dread_reaper_knight', 'soulfire_lantern_shield', 'bone_reaver_wings', 'cursed_reliquary_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeLatheProfile,
        makeRoundedBox, makeTaperedTube, makeStrutBetween, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.38, 1.90, 1.66);
    const bladeSpan = clamp(options.bladeSpan, 0.56, 0.88, 0.72);
    const hasSoulTassel = options.hasSoulTassel !== undefined ? Boolean(options.hasSoulTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeSpan, hasSoulTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8C6D4', spine: '#343C48', trim: '#7D8B9C', wood: '#4E3B2C', grip: '#3A2B22', cloth: '#2E5E8E', glow: '#00E5FF' },
        epic: { blade: '#B0BACB', spine: '#282434', trim: '#6D548A', wood: '#3D2E38', grip: '#2F222E', cloth: '#6E2B8A', glow: '#A371F7' },
        legendary: { blade: '#CDD6DE', spine: '#2B2F36', trim: '#C9963E', wood: '#4A3123', grip: '#3B2518', cloth: '#9E2A3A', glow: '#FF5A26' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        headY: shaftLength * 0.56 * S,
        pommelY: -shaftLength * 0.44 * S,
        offhandY: -0.32 * S,
        rShaft: 0.023 * S,
        rGrip: 0.027 * S,
        rPommel: 0.044 * S,
        rCore: 0.044 * S,
        rRivet: 0.011 * S,
        collarThickX: 0.074 * S,
        bladeSpan: bladeSpan * S,
        bladeThickX: 0.036 * S,
        spineThickX: 0.054 * S,
        hasSoulTassel
    });

    const matBlade = makeMat('mat_scythe_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matSpine = makeMat('mat_scythe_spine', 'metal_hardware', {
        color: pal.spine, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_scythe_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matShaft = makeMat('mat_scythe_shaft', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_scythe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_scythe_tassel', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scythe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scythe_blade) matByName.mat_scythe_blade.color.set(p.blade);
        if (matByName.mat_scythe_spine) matByName.mat_scythe_spine.color.set(p.spine);
        if (matByName.mat_scythe_trim) matByName.mat_scythe_trim.color.set(p.trim);
        if (matByName.mat_scythe_shaft) matByName.mat_scythe_shaft.color.set(p.wood);
        if (matByName.mat_scythe_grip) matByName.mat_scythe_grip.color.set(p.grip);
        if (matByName.mat_scythe_tassel) matByName.mat_scythe_tassel.color.set(p.cloth);
        if (matByName.mat_scythe_gem) {
            matByName.mat_scythe_gem.color.set(g);
            setDayEmissive(matByName.mat_scythe_gem, g, 0.40);
            setNightEmissive(matByName.mat_scythe_gem, g, 1.55);
        }
    });

    // 1. Sculpted Dual-Grip Polearm Shaft & Counterweight Pommel
    const lowerShaftGeo = makeLatheProfile([
        [0, L.pommelY + 0.01 * S],
        [L.rShaft * 0.92, L.pommelY + 0.01 * S],
        [L.rShaft * 1.02, L.offhandY],
        [L.rShaft * 0.96, -0.14 * S],
        [L.rGrip, -0.12 * S],
        [L.rGrip * 1.04, 0],
        [L.rGrip, 0.12 * S],
        [L.rShaft * 1.02, 0.15 * S],
        [0, 0.15 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('scythe_shaft_lower', lowerShaftGeo, matShaft)));
    lowerShaftGeo.dispose();

    const upperShaftPts = [
        [0, 0.12 * S, 0],
        [0, L.headY * 0.42, -0.012 * S],
        [0, L.headY * 0.74, -0.032 * S],
        [0, L.headY - 0.11 * S, -0.022 * S],
        [0, L.headY + 0.03 * S, 0.008 * S]
    ];
    const upperShaftGeo = makeTaperedTube(
        upperShaftPts,
        [L.rShaft * 1.02, L.rShaft * 1.04, L.rShaft * 1.12, L.rShaft * 1.24, L.rShaft * 1.32],
        16, 12, { capEnds: true }
    );
    animGroup.add(markNamedPart(makeMesh('scythe_shaft_upper', upperShaftGeo, matShaft)));
    upperShaftGeo.dispose();

    const mainWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -0.12 * S, 0.12 * S, {
        turns: 5.5, samples: 48, thickness: 0.005 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('scythe_grip_main_wrap', mainWrapGeo, matGrip)));
    mainWrapGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.02, L.offhandY - 0.11 * S, L.offhandY + 0.11 * S, {
        turns: 4.5, samples: 40, thickness: 0.005 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('scythe_grip_offhand_wrap', offWrapGeo, matGrip)));
    offWrapGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rGrip * 1.18, -0.018 * S], [L.rGrip * 1.32, 0], [L.rGrip * 1.18, 0.018 * S], [0, 0.018 * S]
    ], 12);
    for (const [idx, fy] of [0.132 * S, -0.132 * S, L.offhandY + 0.12 * S, L.offhandY - 0.12 * S].entries()) {
        const fer = makeMesh(`scythe_grip_ferrule_${idx + 1}`, ferruleGeo, matTrim);
        fer.position.set(0, fy, 0);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 2.75, 0.056 * S, L.rShaft * 2.85, 0.010 * S, 2, 2.5));
    const band1 = makeMesh('scythe_shaft_band_mid', bandGeo, matSpine);
    band1.position.set(0, L.headY * 0.44, -0.012 * S);
    animGroup.add(band1);
    const band2 = makeMesh('scythe_shaft_band_upper', bandGeo, matSpine);
    band2.position.set(0, L.headY * 0.74, -0.032 * S);
    animGroup.add(band2);
    bandGeo.dispose();

    const pommelBellGeo = makeLatheProfile([
        [0, 0.045 * S], [L.rShaft * 1.15, 0.045 * S], [L.rPommel * 0.90, 0.015 * S],
        [L.rPommel, -0.020 * S], [L.rPommel * 0.78, -0.052 * S], [L.rShaft * 0.75, -0.075 * S], [0, -0.082 * S]
    ], 12);
    const pommelBell = markNamedPart(makeMesh('scythe_pommel_bell', pommelBellGeo, matTrim));
    pommelBell.position.set(0, L.pommelY, 0);
    animGroup.add(pommelBell);
    pommelBellGeo.dispose();

    const pommelSpikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0.010 * S], [0.032 * S, 0.010 * S], [0.022 * S, -0.055 * S], [0, -0.145 * S], [-0.022 * S, -0.055 * S]
    ], 0.034 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const pommelSpike = markNamedPart(makeMesh('scythe_pommel_spike', pommelSpikeGeo, matSpine));
    pommelSpike.position.set(0, L.pommelY - 0.068 * S, 0);
    animGroup.add(pommelSpike);
    pommelSpikeGeo.dispose();

    // 2. Oversized Reaper Collar Housing, Horns, Back-Beak & 512px Rune Decal
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.105 * S, -0.075 * S], [0.025 * S, -0.105 * S], [0.135 * S, -0.055 * S],
        [0.145 * S, 0.085 * S], [0.040 * S, 0.135 * S], [-0.075 * S, 0.115 * S], [-0.120 * S, 0.020 * S]
    ], L.collarThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
    const collarMesh = markNamedPart(makeMesh('scythe_collar_housing', collarGeo, matSpine));
    collarMesh.position.set(0, L.headY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const backBeakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.08 * S, 0.072 * S], [-0.21 * S, 0.085 * S], [-0.30 * S, 0.015 * S],
        [-0.22 * S, -0.018 * S], [-0.14 * S, -0.008 * S], [-0.08 * S, -0.048 * S]
    ], L.bladeThickX * 1.08, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.15);
    const backBeak = markNamedPart(makeMesh('scythe_back_beak', backBeakGeo, matBlade));
    backBeak.position.set(0, L.headY + 0.01 * S, 0);
    animGroup.add(backBeak);
    backBeakGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.112 * S, 0.112 * S, 0.005 * S, 2, 2.4));
    const runeDecalMat = makeCanvasDecal('mat_scythe_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.spine;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.26, metalness: 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const badge = makeMesh(`scythe_collar_badge_${sideTag}`, badgeGeo, matTrim);
        badge.position.set(sx * (L.collarThickX * 0.5 + 0.006 * S), L.headY + 0.01 * S, 0.012 * S);
        animGroup.add(badge);
        mountSurfaceDecal(`scythe_collar_decal_${sideTag}`, badge, runeDecalMat, [0.088 * S, 0.088 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const hornGeo = makeTaperedTube([
            [sx * (L.collarThickX * 0.42), L.headY + 0.06 * S, -0.02 * S],
            [sx * (L.collarThickX * 0.86), L.headY + 0.14 * S, -0.08 * S],
            [sx * (L.collarThickX * 0.62), L.headY + 0.22 * S, -0.15 * S]
        ], [0.020 * S, 0.015 * S, 0.005 * S], 10, 8, { profile: 'd_trim', capEnds: true });
        animGroup.add(makeMesh(`scythe_collar_horn_${sideTag}`, hornGeo, matTrim));
        hornGeo.dispose();

        for (const [ri, rz] of [-0.062 * S, 0.095 * S].entries()) {
            const riv = makeMesh(`scythe_collar_rivet_${sideTag}_${ri + 1}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.collarThickX * 0.52), L.headY - 0.048 * S, rz);
            animGroup.add(riv);
        }
        const pomRiv = makeMesh(`scythe_pommel_rivet_${sideTag}`, rivetGeo, matBlade);
        pomRiv.position.set(sx * (L.rPommel * 0.96), L.pommelY - 0.018 * S, 0);
        animGroup.add(pomRiv);
    }
    badgeGeo.dispose();
    rivetGeo.dispose();

    // 3. Sweeping Curved Desolator Blade, Forged Dorsal Spine, Crest Teeth & Soul-Vein Conduit
    const B = L.bladeSpan;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.02 * S, 0.095 * S],
        [B * 0.24, 0.172 * S],
        [B * 0.54, 0.148 * S],
        [B * 0.80, 0.032 * S],
        [B * 0.96, -0.148 * S],
        [B, -0.315 * S],
        [B * 0.84, -0.185 * S],
        [B * 0.64, -0.052 * S],
        [B * 0.40, 0.008 * S],
        [B * 0.18, -0.012 * S],
        [0.02 * S, -0.055 * S]
    ], L.bladeThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('scythe_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.headY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.01 * S, 0.105 * S],
        [B * 0.24, 0.184 * S],
        [B * 0.52, 0.162 * S],
        [B * 0.76, 0.068 * S],
        [B * 0.68, 0.042 * S],
        [B * 0.46, 0.088 * S],
        [B * 0.22, 0.092 * S],
        [0.01 * S, 0.032 * S]
    ], L.spineThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('scythe_blade_spine', spineGeo, matSpine));
    spineMesh.position.set(0, L.headY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const crestToothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0], [0.036 * S, 0], [0.014 * S, 0.058 * S], [-0.024 * S, 0.042 * S]
    ], L.spineThickX * 0.72, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const crestPlacements = [
        { z: B * 0.22, y: L.headY + 0.165 * S, rx: 0.10 },
        { z: B * 0.42, y: L.headY + 0.158 * S, rx: 0.28 },
        { z: B * 0.60, y: L.headY + 0.116 * S, rx: 0.48 }
    ];
    for (const [ci, cp] of crestPlacements.entries()) {
        const tooth = makeMesh(`scythe_dorsal_crest_${ci + 1}`, crestToothGeo, matTrim);
        tooth.position.set(0, cp.y, cp.z);
        tooth.rotation.x = cp.rx;
        animGroup.add(tooth);
    }
    crestToothGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        for (const sx of [-1, 1]) {
            const veinGeo = makeTaperedTube([
                [sx * (L.spineThickX * 0.50), L.headY + 0.072 * S, 0.08 * S],
                [sx * (L.spineThickX * 0.50), L.headY + 0.135 * S, B * 0.24],
                [sx * (L.spineThickX * 0.50), L.headY + 0.122 * S, B * 0.48],
                [sx * (L.spineThickX * 0.50), L.headY + 0.062 * S, B * 0.68]
            ], [0.008 * S, 0.009 * S, 0.007 * S, 0.004 * S], 14, 6, { capEnds: true });
            animGroup.add(makeMesh(`scythe_blade_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matGem, false));
            veinGeo.dispose();
        }
    }

    // 4. Throat Cradle & Spinning Energy Core (`core_pivot` + `ring_1_pivot`)
    const corePos = [0, L.headY - 0.125 * S, 0.115 * S];
    const outerRingGeo = new THREE.TorusGeometry(L.rCore * 1.55, 0.011 * S, 8, 20);
    const cradleRing = markNamedPart(makeMesh('scythe_core_cradle', outerRingGeo, matTrim));
    cradleRing.position.set(corePos[0], corePos[1], corePos[2]);
    cradleRing.rotation.y = Math.PI * 0.5;
    animGroup.add(cradleRing);
    outerRingGeo.dispose();

    makeStrutBetween('scythe_cradle_strut_shaft', [0, L.headY - 0.145 * S, -0.022 * S], [0, corePos[1] - 0.01 * S, corePos[2] - L.rCore * 1.45], 0.011 * S, matSpine, { embed: 0.018 * S, parent: animGroup });
    makeStrutBetween('scythe_cradle_strut_blade', [0, L.headY - 0.025 * S, 0.125 * S], [0, corePos[1] + L.rCore * 1.45, corePos[2]], 0.011 * S, matSpine, { embed: 0.018 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, corePos, {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.4 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('scythe_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, corePos, {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbitRingGeo = new THREE.TorusGeometry(L.rCore * 1.24, 0.006 * S, 6, 18);
    const orbitRing = makeMesh('scythe_core_orbit_ring', orbitRingGeo, matTrim);
    orbitRing.rotation.x = Math.PI * 0.35;
    ring1Pivot.add(orbitRing);
    orbitRingGeo.dispose();

    // 5. Optional Skinned Pommel Soul-Tassel (`hasSoulTassel`)
    if (L.hasSoulTassel) {
        const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 14);
        const pommelRing = makeMesh('scythe_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, L.pommelY - 0.212 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelY - 0.222 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_soul_tassel', [
            [0, 0, 0], [0.008 * S, -0.065 * S, -0.012 * S], [0.014 * S, -0.135 * S, -0.020 * S]
        ], [0.018 * S, 0.028 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY - 0.315 * S, B], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addCollider({
        name: 'col_scythe_shaft', type: 'capsule', parentNode: animGroup,
        center: [0, (L.headY + L.pommelY) * 0.5, 0], radius: 0.048 * S, height: L.shaftLen, axis: 'y', layer: 'equipment'
    });
    addCollider({
        name: 'col_scythe_blade', type: 'box', parentNode: animGroup,
        center: [0, L.headY - 0.04 * S, B * 0.44], halfExtents: [L.collarThickX * 0.65, 0.25 * S, B * 0.58], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}