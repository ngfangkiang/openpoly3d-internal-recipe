// Asset: wind_forged_golden_spear | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Two-handed wind-forged golden polearm with swept gale-wing guard, aero crystal core, orbiting wind halo, and skinned wind pennant.
export const meta = {
    id: 'wind_forged_golden_spear',
    name: 'Wind-Forged Golden Spear',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_polearm', 'energy_core'],
    sceneTags: ['weapon', 'spear', 'polearm', 'wind', 'golden', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        wingSpan: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.04 },
        windOrnament: { type: 'select', group: 'structure', default: 'halo_and_pennant', options: ['minimal', 'pennant_only', 'halo_and_pennant'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Zephyr Sovereign Spear', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.56, wingSpan: 0.36, windOrnament: 'halo_and_pennant', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Gale Scout Pike', values: { rarity: 'rare', accentColor: '', bladeLength: 0.42, wingSpan: 0.26, windOrnament: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Tempest Halberd', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.72, wingSpan: 0.48, windOrnament: 'halo_and_pennant', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nightwind Astral Lance', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.60, wingSpan: 0.38, windOrnament: 'halo_and_pennant', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solar Banner Glaive', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.48, wingSpan: 0.44, windOrnament: 'pennant_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['zephyr_winged_shield', 'gale_forged_war_bow', 'skywarden_valkyrie_helm', 'tempest_relic_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.42, 0.72, 0.56);
    const wingSpan = clamp(options.wingSpan, 0.26, 0.48, 0.36);
    const windOrnament = pick(options.windOrnament, ['minimal', 'pennant_only', 'halo_and_pennant'], 'halo_and_pennant');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, wingSpan, windOrnament, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D4DCE4', guard: '#B59B6A', core: '#2E3642', grip: '#4D3828', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { blade: '#E2DCC8', guard: '#C9963B', core: '#292B38', grip: '#3F2B3A', tassel: '#1FA2A6', glow: '#00E5FF' },
        legendary: { blade: '#F2DC9B', guard: '#D4A24C', core: '#302B26', grip: '#5A3A22', tassel: '#2A9D8F', glow: '#2EE6C5' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.024 * S,
        rShaft: 0.020 * S,
        upperShaftLen: 0.34 * S,
        lowerShaftLen: 0.48 * S,
        buttLen: 0.14 * S,
        bladeLen: bladeLength * S,
        wingW: wingSpan * S,
        guardThickX: 0.060 * S,
        bladeWBase: 0.124 * S,
        bladeWShoulder: 0.156 * S,
        bladeThickX: 0.048 * S,
        rHalo: 0.082 * S,
        hasPennant: windOrnament === 'pennant_only' || windOrnament === 'halo_and_pennant',
        hasHalo: windOrnament === 'halo_and_pennant'
    });

    const matBlade = makeMat('mat_spear_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_spear_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_spear_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_spear_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_spear_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_spear_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spear_blade) matByName.mat_spear_blade.color.set(p.blade);
        if (matByName.mat_spear_guard) matByName.mat_spear_guard.color.set(p.guard);
        if (matByName.mat_spear_core) matByName.mat_spear_core.color.set(p.core);
        if (matByName.mat_spear_grip) matByName.mat_spear_grip.color.set(p.grip);
        if (matByName.mat_spear_tassel) matByName.mat_spear_tassel.color.set(p.tassel);
        if (matByName.mat_spear_gem) {
            matByName.mat_spear_gem.color.set(g);
            setDayEmissive(matByName.mat_spear_gem, g, 0.35);
            setNightEmissive(matByName.mat_spear_gem, g, 1.45);
        }
    });

    // Primary grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'spear_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Upper forged shaft extending from primary grip to wind-wing crossguard
    const guardY = gripRes.topY + L.upperShaftLen;
    const upperShaftY0 = gripRes.topY - 0.020 * S;
    const upperShaftH = (guardY + 0.018 * S) - upperShaftY0;
    const upperShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 0.96, 0], [L.rShaft * 1.04, upperShaftH * 0.14],
        [L.rShaft * 0.90, upperShaftH * 0.45], [L.rShaft * 1.06, upperShaftH * 0.78],
        [L.rShaft * 1.38, upperShaftH * 0.94], [L.rShaft * 1.42, upperShaftH], [0, upperShaftH]
    ], 12), 0.10);
    const upperShaft = markNamedPart(makeMesh('spear_upper_shaft', upperShaftGeo, matCore));
    upperShaft.position.set(0, upperShaftY0, 0);
    animGroup.add(upperShaft);
    upperShaftGeo.dispose();

    const midCollarY = upperShaftY0 + upperShaftH * 0.46;
    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [L.rShaft * 1.15, -0.028 * S], [L.rShaft * 1.52, -0.012 * S],
        [L.rShaft * 1.52, 0.012 * S], [L.rShaft * 1.15, 0.028 * S], [0, 0.028 * S]
    ], 12), 0.12);
    const midCollar = markNamedPart(makeMesh('spear_upper_collar', midCollarGeo, matGuard));
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const smallRivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const riv = makeMesh(`upper_collar_rivet_${i}`, smallRivetGeo, matBlade);
        riv.position.set(Math.cos(ang) * L.rShaft * 1.48, midCollarY, Math.sin(ang) * L.rShaft * 1.48);
        animGroup.add(riv);
    }

    // Lower forged shaft + offhand wrapped grip + faceted butt-spike counterweight
    const lowerShaftY1 = gripRes.pommelBottomY + 0.020 * S;
    const buttY = lowerShaftY1 - L.lowerShaftLen;
    const lowerShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 1.18, 0], [L.rShaft * 1.02, L.lowerShaftLen * 0.16],
        [L.rShaft * 1.10, L.lowerShaftLen * 0.45], [L.rShaft * 0.94, L.lowerShaftLen * 0.80],
        [L.rShaft * 1.04, L.lowerShaftLen], [0, L.lowerShaftLen]
    ], 12), 0.10);
    const lowerShaft = markNamedPart(makeMesh('spear_lower_shaft', lowerShaftGeo, matCore));
    lowerShaft.position.set(0, buttY, 0);
    animGroup.add(lowerShaft);
    lowerShaftGeo.dispose();

    const offhandCenterY = -0.34 * S;
    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.05, offhandCenterY - 0.10 * S, offhandCenterY + 0.10 * S, {
        turns: 5.5, samples: 48, thickness: 0.007 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offhandWrap = markNamedPart(makeMesh('spear_offhand_wrap', offhandWrapGeo, matGrip));
    animGroup.add(offhandWrap);
    offhandWrapGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rShaft * 1.12, -0.016 * S], [L.rShaft * 1.42, -0.006 * S],
        [L.rShaft * 1.42, 0.006 * S], [L.rShaft * 1.12, 0.016 * S], [0, 0.016 * S]
    ], 12), 0.12);
    for (const [idx, yPos] of [offhandCenterY + 0.112 * S, offhandCenterY - 0.112 * S].entries()) {
        const ring = makeMesh(`spear_offhand_ring_${idx}`, ferruleGeo, matGuard);
        ring.position.set(0, yPos, 0);
        animGroup.add(ring);
    }
    ferruleGeo.dispose();

    const buttCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.050 * S], [L.rShaft * 1.65, -0.030 * S], [L.rShaft * 1.90, -0.008 * S],
        [L.rShaft * 1.55, 0.026 * S], [L.rShaft * 1.18, 0.045 * S], [0, 0.045 * S]
    ], 12), 0.14);
    const buttCollar = markNamedPart(makeMesh('spear_butt_collar', buttCollarGeo, matGuard));
    buttCollar.position.set(0, buttY, 0);
    animGroup.add(buttCollar);
    buttCollarGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.buttLen], [L.rShaft * 1.38, -0.036 * S], [L.rShaft * 1.05, 0.010 * S], [0, 0.010 * S]
    ], 4)), 0.16);
    const buttSpike = markNamedPart(makeMesh('spear_butt_spike', buttSpikeGeo, matBlade));
    buttSpike.position.set(0, buttY - 0.025 * S, 0);
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    // Swept double-tiered Wind-Wing Crossguard
    const hw = L.wingW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.068 * S], [-hw * 0.72, 0.006 * S], [-hw * 0.36, -0.038 * S],
        [0, -0.052 * S], [hw * 0.36, -0.038 * S], [hw * 0.72, 0.006 * S],
        [hw, 0.068 * S], [hw * 0.82, 0.098 * S], [hw * 0.44, 0.046 * S],
        [0, 0.062 * S], [-hw * 0.44, 0.046 * S], [-hw * 0.82, 0.098 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('spear_wind_guard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // Stepped secondary wind-pinion blades beneath the golden crossguard
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.84, -0.008 * S], [-hw * 0.48, -0.048 * S], [0, -0.056 * S],
        [hw * 0.48, -0.048 * S], [hw * 0.84, -0.008 * S], [hw * 0.68, 0.018 * S],
        [0, -0.012 * S], [-hw * 0.68, 0.018 * S]
    ], L.guardThickX * 0.66, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const pinionMesh = markNamedPart(makeMesh('spear_wind_pinions', pinionGeo, matBlade));
    pinionMesh.position.set(0, guardY - 0.014 * S, 0);
    animGroup.add(pinionMesh);
    pinionGeo.dispose();

    // Wing-tip forge caps and rivets
    const wingCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.044 * S, 0.042 * S, 0.010 * S, 2, 2.5), 0.12);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`wing_tip_cap_${sz > 0 ? 'f' : 'b'}`, wingCapGeo, matCore);
        cap.position.set(0, guardY + 0.072 * S, sz * (hw - 0.016 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, smallRivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.016 * S, sz * (hw * 0.52));
            animGroup.add(riv);
        }
    }
    wingCapGeo.dispose();
    smallRivetGeo.dispose();

    // Forged ricasso socket housing + twin gale-spiral decals
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.108 * S, L.bladeWBase * 1.18, 0.014 * S, 2, 2.5), 0.12);
    const ricasso = markNamedPart(makeMesh('spear_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.062 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_spear_gale_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, -Math.PI * 0.85, Math.PI * 0.75);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.52, h * 0.48, w * 0.14, Math.PI * 0.15, Math.PI * 1.65);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('spear_ricasso_crest_l', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('spear_ricasso_crest_r', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Energy core crystal under standard core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemRaw = new THREE.OctahedronGeometry(0.038 * S, 0);
    gemRaw.scale(0.92, 1.24, 0.92);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw), 0.18);
    corePivot.add(makeMesh('spear_wind_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Faceted Golden Hero Spearhead + collar
    const bladeBaseY = guardY + 0.072 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'spear_hero_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const bladeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, 0.036 * S, L.bladeWBase * 1.26, 0.010 * S, 2, 2.5), 0.14);
    const bladeCollar = makeMesh('spear_blade_collar', bladeCollarGeo, matGuard);
    bladeCollar.position.set(0, bladeBaseY + 0.028 * S, 0);
    animGroup.add(bladeCollar);
    bladeCollarGeo.dispose();

    // Optional orbiting Wind-Vane Halo Ring (ring_1_pivot)
    if (L.hasHalo) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, guardY - 0.092 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloRaw = new THREE.TorusGeometry(L.rHalo, 0.009 * S, 8, 24);
        haloRaw.rotateX(Math.PI * 0.5);
        const haloGeo = bakeConvexEdgeHighlight(haloRaw, 0.14);
        const haloMesh = makeMesh('spear_wind_halo_ring', haloGeo, matGuard, false);
        haloMesh.userData.allowFloat = true;
        ringPivot.add(haloMesh);
        haloGeo.dispose();

        const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.012 * S], [0.044 * S, -0.004 * S], [0.056 * S, 0.018 * S],
            [0.016 * S, 0.016 * S], [0, 0.010 * S]
        ], 0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const vane = makeMesh(`spear_halo_vane_${i}`, vaneGeo, i % 2 === 0 ? matBlade : matGem, false);
            vane.position.set(Math.cos(ang) * L.rHalo, 0, Math.sin(ang) * L.rHalo);
            vane.rotation.y = -ang;
            vane.userData.allowFloat = true;
            ringPivot.add(vane);
        }
        vaneGeo.dispose();
    }

    // Optional Forged Ring & Skinned Wind-Pennant Tassel
    if (L.hasPennant) {
        const pennantRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const pennantRing = makeMesh('spear_pennant_ring', pennantRingGeo, matGuard);
        pennantRing.position.set(0, guardY - 0.046 * S, -0.034 * S);
        animGroup.add(pennantRing);
        pennantRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, guardY - 0.052 * S, -0.040 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('spear_wind_pennant', [
            [0, 0, 0], [0.010 * S, -0.072 * S, -0.018 * S], [0.018 * S, -0.150 * S, -0.032 * S]
        ], [0.015 * S, 0.025 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard blind-plug sockets & analytical physics collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandCenterY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_spear_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}