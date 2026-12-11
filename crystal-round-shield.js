// Asset: crystal_round_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z face)
// Layered faceted crystal dome, chunky metal rim, core_pivot gem, optional halo & rear straps.

export const meta = {
    id: 'crystal_round_shield',
    name: 'Crystal Round Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_core', 'arcane_barrier'],
    sceneTags: ['shield', 'round_shield', 'crystal', 'arcane', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        crystalSpikes: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        hasHaloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Prism Aegis', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.34, crystalSpikes: 4, hasHaloRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Buckler', values: { rarity: 'rare', accentColor: '', shieldRadius: 0.26, crystalSpikes: 0, hasHaloRing: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Crystal Bulwark', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.42, crystalSpikes: 6, hasHaloRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Nightward', values: { rarity: 'epic', accentColor: '#00E5FF', shieldRadius: 0.36, crystalSpikes: 4, hasHaloRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Starburst Ward', values: { rarity: 'epic', accentColor: '#FF3B6B', shieldRadius: 0.32, crystalSpikes: 6, hasHaloRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'crystal_arcane_staff', 'paladin_crystal_helm', 'crystal_loot_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferEquipmentRoleProfile,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.26, 0.42, 0.34);
    const crystalSpikes = clampInt(options.crystalSpikes, 0, 6, 4);
    const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldRadius, crystalSpikes, hasHaloRing, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#4DA6E8', crystalInner: '#7FD4FF', rim: '#B8C4D0', core: '#323A46', grip: '#5A3A22', cushion: '#2B4C7E', glow: '#00E5FF' },
        epic: { crystal: '#7B4AE2', crystalInner: '#B488FF', rim: '#9EA8BC', core: '#262436', grip: '#432B3E', cushion: '#4B2866', glow: '#D55EFF' },
        legendary: { crystal: '#29B6D8', crystalInner: '#78F0FF', rim: '#D4A24C', core: '#2C313A', grip: '#5A3A22', cushion: '#8C2D3B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rShield: shieldRadius * S,
        rCrystal: shieldRadius * 0.85 * S,
        rRimIn: shieldRadius * 0.80 * S,
        rBoss: shieldRadius * 0.31 * S,
        rGrip: 0.020 * S,
        gripHalfLen: 0.084 * S,
        zBack: 0.072 * S,
        zFront: 0.146 * S,
        bossZ: 0.196 * S,
        rMedallion: 0.048 * S,
        spikeCount: crystalSpikes
    });

    const matCrystal = makeMat('mat_shd_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.16, metalness: 0.18,
        clearcoat: 0.85, clearcoatRoughness: 0.10, aoMode: 'cool'
    });
    const matCrystalInner = makeMat('mat_shd_crystal_inner', 'primary_surface', {
        color: pal.crystalInner, roughness: 0.12, metalness: 0.16,
        clearcoat: 0.90, clearcoatRoughness: 0.08, aoMode: 'cool'
    });
    const matRim = makeMat('mat_shd_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_shd_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_shd_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCushion = makeMat('mat_shd_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_crystal) matByName.mat_shd_crystal.color.set(p.crystal);
        if (matByName.mat_shd_crystal_inner) matByName.mat_shd_crystal_inner.color.set(p.crystalInner);
        if (matByName.mat_shd_rim) matByName.mat_shd_rim.color.set(p.rim);
        if (matByName.mat_shd_cushion) matByName.mat_shd_cushion.color.set(p.cushion);
        if (matByName.mat_shd_gem) {
            matByName.mat_shd_gem.color.set(g);
            setDayEmissive(matByName.mat_shd_gem, g, 0.38);
            setNightEmissive(matByName.mat_shd_gem, g, 1.55);
        }
    });

    // Layer 1: Structural Dark Iron Backing Dish
    const backDishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zBack - 0.008 * S],
        [L.rShield * 0.36, L.zBack - 0.006 * S],
        [L.rShield * 0.78, L.zBack + 0.006 * S],
        [L.rShield * 0.94, L.zBack + 0.022 * S],
        [L.rShield * 0.94, L.zBack + 0.044 * S],
        [0, L.zBack + 0.044 * S]
    ], 24, null, 36), 0.10);
    const backDish = markNamedPart(makeMesh('shield_back_dish', backDishGeo, matCore));
    backDish.rotation.x = Math.PI * 0.5;
    animGroup.add(backDish);
    backDishGeo.dispose();

    // Layer 2: Faceted Crystal Shield Face + Concentric Step + Radiating Prism Ribs
    const crystalBodyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.zBack + 0.022 * S],
        [L.rCrystal, L.zBack + 0.022 * S],
        [L.rCrystal, L.zFront - 0.006 * S],
        [L.rCrystal * 0.74, L.zFront + 0.018 * S],
        [L.rCrystal * 0.34, L.zFront + 0.032 * S],
        [0, L.zFront + 0.032 * S]
    ], 12)), 0.16);
    const crystalBody = markNamedPart(makeMesh('shield_crystal_body', crystalBodyGeo, matCrystal));
    crystalBody.rotation.x = Math.PI * 0.5;
    animGroup.add(crystalBody);
    crystalBodyGeo.dispose();

    const crystalStepGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.zFront + 0.012 * S],
        [L.rCrystal * 0.62, L.zFront + 0.012 * S],
        [L.rCrystal * 0.54, L.zFront + 0.034 * S],
        [L.rCrystal * 0.32, L.zFront + 0.044 * S],
        [0, L.zFront + 0.044 * S]
    ], 12)), 0.16);
    const crystalStep = markNamedPart(makeMesh('shield_crystal_step', crystalStepGeo, matCrystalInner));
    crystalStep.rotation.x = Math.PI * 0.5;
    animGroup.add(crystalStep);
    crystalStepGeo.dispose();

    const ribLen = L.rShield * 0.52;
    const crystalRibGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.030 * S, ribLen, 0.028 * S, 0.007 * S, 1, 2.2)), 0.16);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const rib = makeMesh(`shield_crystal_rib_${i}`, crystalRibGeo, matCrystalInner);
        const rMid = L.rBoss + ribLen * 0.42;
        rib.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, L.zFront + 0.018 * S);
        rib.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(rib);
    }
    crystalRibGeo.dispose();

    // Layer 3: Oversized Chunky Outer Armor Rim, Clasps & Rivets
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRimIn, L.zBack + 0.002 * S],
        [L.rShield - 0.016 * S, L.zBack - 0.006 * S],
        [L.rShield, L.zBack + 0.018 * S],
        [L.rShield, L.zFront - 0.006 * S],
        [L.rShield - 0.016 * S, L.zFront + 0.016 * S],
        [L.rRimIn + 0.010 * S, L.zFront + 0.014 * S],
        [L.rRimIn, L.zFront - 0.006 * S],
        [L.rRimIn, L.zBack + 0.002 * S]
    ], 24, null, 38), 0.14);
    const outerRim = markNamedPart(makeMesh('shield_outer_rim', rimGeo, matRim));
    outerRim.rotation.x = Math.PI * 0.5;
    animGroup.add(outerRim);
    rimGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.098 * S, 0.014 * S, 2, 2.45), 0.12);
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const clasp = makeMesh(`shield_rim_clasp_${i}`, claspGeo, matCore);
        const rClasp = L.rShield - 0.020 * S;
        clasp.position.set(Math.cos(ang) * rClasp, Math.sin(ang) * rClasp, (L.zBack + L.zFront) * 0.5 + 0.006 * S);
        clasp.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(clasp);

        const rivF = makeMesh(`shield_rim_rivet_f_${i}`, rivetGeo, matRim);
        rivF.position.set(Math.cos(ang) * (L.rShield - 0.026 * S), Math.sin(ang) * (L.rShield - 0.026 * S), L.zFront + 0.022 * S);
        animGroup.add(rivF);
    }
    claspGeo.dispose();

    // Top 12-o'clock Heraldic Medallion + Circular 512px Arcane Seal Decal
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rMedallion, -0.014 * S],
        [L.rMedallion * 1.04, 0.008 * S],
        [L.rMedallion * 0.88, 0.022 * S],
        [0, 0.022 * S]
    ], 20, null, 36), 0.12);
    const medallion = markNamedPart(makeMesh('shield_crest_medallion', medGeo, matRim));
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(0, L.rShield - 0.018 * S, L.zFront + 0.012 * S);
    animGroup.add(medallion);
    medGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_shd_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.rim;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const r = i % 2 === 0 ? w * 0.30 : w * 0.13;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const dMed = L.rMedallion * 2 * 0.84;
    mountSurfaceDecal('shield_crest_decal', medallion, crestDecalMat, [dMed, dMed], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Optional Peripheral Crystal Crown Spikes (Structure Knob)
    if (L.spikeCount > 0) {
        const spikeAnglesDeg = L.spikeCount === 2
            ? [0, 180]
            : L.spikeCount === 4
                ? [32, 148, 212, 328]
                : [0, 46, 134, 180, 226, 314];
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.028 * S, 0.012 * S],
            [0.034 * S, 0.048 * S],
            [0.018 * S, 0.105 * S],
            [0, 0.136 * S]
        ], 6)), 0.16);
        const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.072 * S, 0.014 * S, 2, 2.4), 0.12);
        for (let i = 0; i < spikeAnglesDeg.length; i++) {
            const ang = (spikeAnglesDeg[i] * Math.PI) / 180;
            const cx = Math.cos(ang);
            const cy = Math.sin(ang);
            const zMid = (L.zBack + L.zFront) * 0.5 + 0.008 * S;

            const sock = makeMesh(`shield_spike_socket_${i}`, socketGeo, matRim);
            sock.position.set(cx * (L.rShield - 0.008 * S), cy * (L.rShield - 0.008 * S), zMid);
            sock.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(sock);

            const spk = makeMesh(`shield_crystal_spike_${i}`, spikeGeo, matCrystalInner);
            spk.position.set(cx * (L.rShield - 0.014 * S), cy * (L.rShield - 0.014 * S), zMid);
            spk.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(spk);
        }
        spikeGeo.dispose();
        socketGeo.dispose();
    }

    // Layer 4: Central Boss Bezel, Prongs, core_pivot Gem & Optional ring_1_pivot Halo
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBoss * 0.62, L.zFront + 0.010 * S],
        [L.rBoss, L.zFront + 0.010 * S],
        [L.rBoss * 1.04, L.zFront + 0.032 * S],
        [L.rBoss * 0.84, L.zFront + 0.050 * S],
        [L.rBoss * 0.64, L.zFront + 0.044 * S],
        [L.rBoss * 0.62, L.zFront + 0.010 * S]
    ], 16, null, 36), 0.14);
    const bossBezel = markNamedPart(makeMesh('shield_boss_bezel', bezelGeo, matRim));
    bossBezel.rotation.x = Math.PI * 0.5;
    animGroup.add(bossBezel);
    bezelGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const cx = Math.cos(ang);
        const cy = Math.sin(ang);
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [cx * L.rBoss * 0.96, cy * L.rBoss * 0.96, L.zFront + 0.020 * S],
            [cx * L.rBoss * 0.78, cy * L.rBoss * 0.78, L.zFront + 0.060 * S],
            [cx * L.rBoss * 0.44, cy * L.rBoss * 0.44, L.zFront + 0.072 * S]
        ], [0.016 * S, 0.014 * S, 0.008 * S], 8, 8, { profile: 'strap', aspect: 0.55 }), 0.12);
        animGroup.add(makeMesh(`shield_boss_prong_${i}`, prongGeo, matCore));
        prongGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.bossZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBoss * 0.68, 0)), 0.18);
    coreGeo.scale(1.0, 1.0, 0.72);
    corePivot.add(makeMesh('shield_core_gem', coreGeo, matGem, false));
    coreGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), 0.16);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const sh = makeMesh(`shield_core_shard_${i}`, shardGeo, matCrystalInner, false);
        sh.position.set(Math.cos(ang) * L.rBoss * 0.54, Math.sin(ang) * L.rBoss * 0.54, -0.006 * S);
        sh.rotation.z = ang;
        corePivot.add(sh);
    }
    shardGeo.dispose();

    if (hasHaloRing) {
        const rHalo = L.rBoss * 1.48;
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, 0, L.zFront + 0.052 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rHalo - 0.012 * S, -0.008 * S],
            [rHalo + 0.012 * S, -0.008 * S],
            [rHalo + 0.014 * S, 0.008 * S],
            [rHalo - 0.014 * S, 0.008 * S],
            [rHalo - 0.012 * S, -0.008 * S]
        ], 24, null, 38), 0.14);
        const haloMesh = makeMesh('shield_arcane_halo', haloGeo, matRim);
        haloMesh.rotation.x = Math.PI * 0.5;
        ringPivot.add(haloMesh);
        haloGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.14);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            const pip = makeMesh(`shield_halo_pip_${i}`, pipGeo, matGem, false);
            pip.position.set(Math.cos(ang) * rHalo, Math.sin(ang) * rHalo, 0.006 * S);
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    // Layer 5: Ergonomic Rear Grip (centered at [0,0,0]), Back Ribs, Forearm Pad & Straps (-Z)
    const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.rShield * 1.62, 0.018 * S, 0.006 * S, 2, 2.4), 0.10);
    for (let i = 0; i < 2; i++) {
        const bRib = makeMesh(`shield_back_rib_${i}`, backRibGeo, matCore);
        bRib.position.set(0, 0, L.zBack - 0.006 * S);
        bRib.rotation.z = i === 0 ? 0 : Math.PI * 0.5;
        animGroup.add(bRib);
    }
    backRibGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, -L.gripHalfLen - 0.016 * S],
        [L.rGrip * 1.28, -L.gripHalfLen - 0.012 * S],
        [L.rGrip * 1.15, -L.gripHalfLen],
        [L.rGrip * 0.96, -L.gripHalfLen * 0.45],
        [L.rGrip * 1.06, 0],
        [L.rGrip * 0.96, L.gripHalfLen * 0.45],
        [L.rGrip * 1.15, L.gripHalfLen],
        [L.rGrip * 1.28, L.gripHalfLen + 0.012 * S],
        [0, L.gripHalfLen + 0.016 * S]
    ], 14, null, 36);
    const gripMesh = markNamedPart(makeMesh('shield_grip_handle', gripGeo, matCore));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -L.gripHalfLen * 0.85, L.gripHalfLen * 0.85, {
        turns: 4.5, width: 0.016 * S, thickness: 0.005 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('shield_grip_wrap', wrapGeo, matGrip));
    wrapGeo.dispose();

    for (const sy of [-1, 1]) {
        const brGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, sy * (L.gripHalfLen + 0.004 * S), 0],
            [0, sy * (L.gripHalfLen + 0.026 * S), L.zBack * 0.45],
            [0, sy * (L.gripHalfLen + 0.036 * S), L.zBack + 0.018 * S]
        ], [0.016 * S, 0.015 * S, 0.018 * S], 10, 8, { profile: 'strap', aspect: 0.55 }), 0.12);
        animGroup.add(makeMesh(`shield_grip_bracket_${sy > 0 ? 't' : 'b'}`, brGeo, matRim));
        brGeo.dispose();
    }

    const padX = -L.rShield * 0.38;
    const padFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.210 * S, 0.024 * S, 0.012 * S, 2, 2.4), 0.10);
    const padFrame = makeMesh('shield_arm_pad_frame', padFrameGeo, matCore);
    padFrame.position.set(padX, 0, L.zBack - 0.010 * S);
    animGroup.add(padFrame);
    padFrameGeo.dispose();

    const padGeo = makeRoundedBox(0.102 * S, 0.188 * S, 0.028 * S, 0.014 * S, 2, 2.5);
    const armPad = markNamedPart(makeMesh('shield_arm_pad', padGeo, matCushion));
    armPad.position.set(padX, 0, L.zBack - 0.022 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.12);
    for (const sy of [-1, 1]) {
        const yS = sy * 0.056 * S;
        const strapGeo = makeTaperedTube([
            [padX - 0.054 * S, yS, L.zBack + 0.008 * S],
            [padX - 0.046 * S, yS, L.zBack - 0.048 * S],
            [padX, yS, L.zBack - 0.064 * S],
            [padX + 0.046 * S, yS, L.zBack - 0.048 * S],
            [padX + 0.054 * S, yS, L.zBack + 0.008 * S]
        ], 0.016 * S, 12, 8, { profile: 'strap', aspect: 0.36 });
        animGroup.add(makeMesh(`shield_arm_strap_${sy > 0 ? 't' : 'b'}`, strapGeo, matGrip));
        strapGeo.dispose();

        const bkl = makeMesh(`shield_strap_buckle_${sy > 0 ? 't' : 'b'}`, buckleGeo, matRim);
        bkl.position.set(padX, yS, L.zBack - 0.068 * S);
        animGroup.add(bkl);

        for (const sx of [-1, 1]) {
            const stud = makeMesh(`shield_pad_stud_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matRim);
            stud.position.set(padX + sx * 0.042 * S, sy * 0.082 * S, L.zBack - 0.026 * S);
            animGroup.add(stud);
        }
    }
    buckleGeo.dispose();
    rivetGeo.dispose();

    // Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.bossZ + L.rBoss * 0.60], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}