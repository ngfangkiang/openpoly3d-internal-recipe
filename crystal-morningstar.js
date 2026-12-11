// Asset: crystal_morningstar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi arcane crystal morningstar with rotating core_pivot, optional halo ring_1_pivot, and skinned pommel tassel.

export const meta = {
    id: 'crystal_morningstar',
    name: 'Crystal Morningstar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'morningstar', 'mace', 'crystal', 'arcane', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.66, min: 0.50, max: 0.86, step: 0.06 },
        headRadius: { type: 'number', group: 'proportion', default: 0.14, min: 0.11, max: 0.18, step: 0.01 },
        hasArcaneHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Crystal Morningstar', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.66, headRadius: 0.14, hasArcaneHalo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sapphire Flanged Mace', values: { rarity: 'rare', accentColor: '', shaftLength: 0.50, headRadius: 0.11, hasArcaneHalo: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Prism Greatmace', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.86, headRadius: 0.18, hasArcaneHalo: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Frost Star', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.70, headRadius: 0.15, hasArcaneHalo: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Geode Crusher', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 0.58, headRadius: 0.17, hasArcaneHalo: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'arcane_crystal_staff', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.50, 0.86, 0.66);
    const headRadius = clamp(options.headRadius, 0.11, 0.18, 0.14);
    const hasArcaneHalo = options.hasArcaneHalo !== undefined ? Boolean(options.hasArcaneHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headRadius, hasArcaneHalo, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { metal: '#B8C4D0', trim: '#7E8E9E', core: '#2E3440', grip: '#4A3222', tassel: '#2F6FD6', crystal: '#64D2FF', glow: '#00E5FF' },
        epic: { metal: '#C4C8D8', trim: '#8E62C8', core: '#262335', grip: '#3A2838', tassel: '#9B51E0', crystal: '#C77DFF', glow: '#E040FB' },
        legendary: { metal: '#DCE4EC', trim: '#D4A24C', core: '#2C313A', grip: '#5A3A22', tassel: '#C93B4B', crystal: '#7AE7FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.024 * S,
        shaftLen: shaftLength * S,
        rShaftBase: 0.023 * S,
        rShaftTop: 0.030 * S,
        rCollar: 0.068 * S,
        rCalyx: 0.072 * S,
        rHead: headRadius * S,
        rSpikeBase: headRadius * 0.27 * S,
        spikeLenEq: headRadius * 0.88 * S,
        spikeLenDiag: headRadius * 0.72 * S,
        spikeLenCrown: headRadius * 1.12 * S,
        rHalo: headRadius * 1.92 * S
    });

    const matMetal = makeMat('mat_ms_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_ms_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_ms_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_ms_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_ms_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_ms_crystal', 'primary_surface', {
        color: crystalHex, roughness: 0.12, metalness: 0.18, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matCoreGlow = makeMat('mat_ms_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 1.25, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        const c = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_ms_metal) matByName.mat_ms_metal.color.set(p.metal);
        if (matByName.mat_ms_trim) matByName.mat_ms_trim.color.set(p.trim);
        if (matByName.mat_ms_core) matByName.mat_ms_core.color.set(p.core);
        if (matByName.mat_ms_grip) matByName.mat_ms_grip.color.set(p.grip);
        if (matByName.mat_ms_tassel) matByName.mat_ms_tassel.color.set(p.tassel);
        if (matByName.mat_ms_crystal) {
            matByName.mat_ms_crystal.color.set(c);
            setDayEmissive(matByName.mat_ms_crystal, g, 0.12);
            setNightEmissive(matByName.mat_ms_crystal, g, 0.42);
        }
        if (matByName.mat_ms_core_glow) {
            matByName.mat_ms_core_glow.color.set(g);
            setDayEmissive(matByName.mat_ms_core_glow, g, 0.38);
            setNightEmissive(matByName.mat_ms_core_glow, g, 1.50);
        }
    });

    // 1. Ergonomic wrapped grip anchored strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCoreGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted lower handguard collar above grip
    const collarY = gripRes.topY + 0.018 * S;
    const collarPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const r = i % 2 === 0 ? L.rCollar : L.rCollar * 0.84;
        collarPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, 0.036 * S, 0.008 * S, {
        axis: 'y', cornerRadius: 0.009 * S, bevelSegments: 2
    }), 0.14);
    const collarMesh = markNamedPart(makeMesh('ms_lower_collar', collarGeo, matTrim));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // 3. Fluted tapered metallic haft from collar to calyx
    const shaftStartY = collarY + 0.006 * S;
    const shaftTopY = shaftStartY + L.shaftLen * 0.62;
    const shaftH = shaftTopY - shaftStartY;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 1.18, 0],
        [L.rShaftBase * 1.15, shaftH * 0.08],
        [L.rShaftBase * 0.92, shaftH * 0.16],
        [L.rShaftBase * 0.96, shaftH * 0.44],
        [L.rShaftTop * 1.24, shaftH * 0.50],
        [L.rShaftTop * 1.24, shaftH * 0.56],
        [L.rShaftBase * 1.02, shaftH * 0.62],
        [L.rShaftTop * 1.08, shaftH * 0.88],
        [L.rShaftTop * 1.38, shaftH * 0.96],
        [L.rShaftTop * 1.32, shaftH],
        [0, shaftH]
    ], 12, null, 35), 0.12);
    const shaftMesh = markNamedPart(makeMesh('ms_shaft', shaftGeo, matCore));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Mid-shaft bolster housing with rivets & circular arcane crest decals
    const bolsterY = shaftStartY + shaftH * 0.53;
    const bolsterW = L.rShaftTop * 2.75;
    const bolsterH = 0.095 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(bolsterW, bolsterH, bolsterW, 0.012 * S, 2, 2.5), 0.12);
    const bolsterMesh = markNamedPart(makeMesh('ms_shaft_bolster', bolsterGeo, matMetal));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`ms_bolster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * bolsterW * 0.44, bolsterY + 0.026 * S, sz * bolsterW * 0.44);
            animGroup.add(riv);
        }
    }

    const crestMat = makeCanvasDecal('mat_ms_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
            const r = i % 2 === 0 ? w * 0.30 : w * 0.12;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32, clipCircle: true });
    const decalD = bolsterW * 0.72;
    mountSurfaceDecal('ms_bolster_crest_l', bolsterMesh, crestMat, [decalD, decalD], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('ms_bolster_crest_r', bolsterMesh, crestMat, [decalD, decalD], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Upper calyx & 4 sweeping claw prongs cradling the morningstar head
    const calyxBaseY = shaftTopY - 0.012 * S;
    const calyxH = 0.088 * S;
    const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.15, 0],
        [L.rCalyx * 0.74, calyxH * 0.35],
        [L.rCalyx * 1.06, calyxH * 0.78],
        [L.rCalyx * 0.94, calyxH],
        [0, calyxH]
    ], 12, null, 32), 0.14);
    const calyxMesh = markNamedPart(makeMesh('ms_head_calyx', calyxGeo, matTrim));
    calyxMesh.position.set(0, calyxBaseY, 0);
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    const headCenterY = calyxBaseY + calyxH + L.rHead * 0.74;

    const prongPts = [
        [0.012 * S, 0],
        [L.rCalyx * 0.72, 0.010 * S],
        [L.rHead * 0.98, L.rHead * 0.62],
        [L.rHead * 0.86, L.rHead * 1.05],
        [L.rHead * 0.68, L.rHead * 0.88],
        [L.rHead * 0.72, L.rHead * 0.42],
        [0.018 * S, 0.038 * S]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.026 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    for (let i = 0; i < 4; i++) {
        const yaw = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const prong = makeMesh(`ms_calyx_prong_${i}`, prongGeo, matTrim);
        prong.position.set(0, calyxBaseY + calyxH * 0.42, 0);
        prong.rotation.y = yaw;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    // 5. Armored metallic morningstar head bands & rivets
    const bandRadius = L.rHead * 0.96;
    const bandPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        bandPts.push([Math.cos(a) * bandRadius, 0, Math.sin(a) * bandRadius]);
    }
    const eqBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, 0.022 * S, 24, 8, {
        profile: 'rect', aspect: 1.45, closed: true, normalHint: [0, 1, 0]
    }), 0.14);
    const eqBand = markNamedPart(makeMesh('ms_cage_band_eq', eqBandGeo, matMetal));
    eqBand.position.set(0, headCenterY, 0);
    animGroup.add(eqBand);

    for (let m = 0; m < 2; m++) {
        const merBand = makeMesh(`ms_cage_band_mer_${m}`, eqBandGeo, matCore);
        merBand.position.set(0, headCenterY, 0);
        merBand.rotation.z = Math.PI / 2;
        merBand.rotation.y = (m * Math.PI) / 2;
        animGroup.add(merBand);
    }
    eqBandGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const riv = makeMesh(`ms_cage_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(Math.cos(a) * (bandRadius + 0.016 * S), headCenterY, Math.sin(a) * (bandRadius + 0.016 * S));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 6. Rotating faceted crystal core under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rHead * 0.86, 0)), 0.16);
    corePivot.add(markNamedPart(makeMesh('ms_crystal_core_outer', outerCrystalGeo, matCrystal)));
    outerCrystalGeo.dispose();

    const innerHeartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHead * 0.50, 0)), 0.14);
    corePivot.add(makeMesh('ms_crystal_core_heart', innerHeartGeo, matCoreGlow, false));
    innerHeartGeo.dispose();

    // 7. Chunky faceted crystal spikes seated in metallic socket collars
    const buildSpikeAndSocket = (tag, dirVec, spikeLen, rBase) => {
        const dir = new THREE.Vector3(dirVec[0], dirVec[1], dirVec[2]).normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

        const sockH = 0.032 * S;
        const sockGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [rBase * 1.24, 0],
            [rBase * 1.32, sockH * 0.45],
            [rBase * 1.06, sockH],
            [0, sockH]
        ], 6, null, 25), 0.14);
        const sockPos = dir.clone().multiplyScalar(L.rHead * 0.78);
        const sockMesh = makeMesh(`ms_spike_sock_${tag}`, sockGeo, matTrim);
        sockMesh.position.set(sockPos.x, headCenterY + sockPos.y, sockPos.z);
        sockMesh.quaternion.copy(quat);
        animGroup.add(sockMesh);
        sockGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rBase * 0.96, 0],
            [rBase * 1.05, spikeLen * 0.34],
            [rBase * 0.62, spikeLen * 0.76],
            [rBase * 0.18, spikeLen * 0.95],
            [0, spikeLen]
        ], 6, null, 20)), 0.18);
        const spikePos = dir.clone().multiplyScalar(L.rHead * 0.84);
        const spikeMesh = makeMesh(`ms_crystal_spike_${tag}`, spikeGeo, matCrystal);
        spikeMesh.position.set(spikePos.x, headCenterY + spikePos.y, spikePos.z);
        spikeMesh.quaternion.copy(quat);
        animGroup.add(spikeMesh);
        spikeGeo.dispose();
    };

    // 8 equatorial spikes (alternating hero/accent lengths)
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const isMajor = i % 2 === 0;
        buildSpikeAndSocket(
            `eq_${i}`,
            [Math.cos(a), 0, Math.sin(a)],
            isMajor ? L.spikeLenEq : L.spikeLenDiag,
            isMajor ? L.rSpikeBase * 1.05 : L.rSpikeBase * 0.84
        );
    }

    // 4 upper-hemisphere & 4 lower-hemisphere diagonal spikes
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        buildSpikeAndSocket(`up_${i}`, [Math.cos(a) * 0.70, 0.72, Math.sin(a) * 0.70], L.spikeLenDiag * 0.94, L.rSpikeBase * 0.88);
        buildSpikeAndSocket(`dn_${i}`, [Math.cos(a) * 0.78, -0.58, Math.sin(a) * 0.78], L.spikeLenDiag * 0.78, L.rSpikeBase * 0.76);
    }

    // Hero crown finial spike pointing +Y
    buildSpikeAndSocket('crown', [0, 1, 0], L.spikeLenCrown, L.rSpikeBase * 1.18);
    const tipY = headCenterY + L.rHead * 0.84 + L.spikeLenCrown;

    // 8. Optional Arcane Halo Ring (ring_1_pivot) & Skinned Pommel Tassel
    if (hasArcaneHalo) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, headCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, 'ms_halo_offset', { rot: [0.34, 0, -0.22], pos: [0, 0, 0] });

        const haloPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(haloPts, 0.014 * S, 32, 8, {
            profile: 'rect', aspect: 0.72, closed: true, normalHint: [0, 1, 0]
        }), 0.14);
        const haloMesh = makeMesh('ms_arcane_halo_ring', haloGeo, matTrim);
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.16);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const shard = makeMesh(`ms_halo_shard_${i}`, shardGeo, matCoreGlow, false);
            shard.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
            shard.scale.set(0.75, 1.55, 0.75);
            shard.userData.allowFloat = true;
            ringOffset.add(shard);
        }
        shardGeo.dispose();

        const pomRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const pomRing = makeMesh('ms_pommel_ring', pomRingGeo, matTrim);
        pomRing.position.set(0, gripRes.pommelBottomY - 0.011 * S, 0);
        animGroup.add(pomRing);
        pomRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('ms_pommel_tassel', [
            [0, 0, 0],
            [0.007 * S, -0.068 * S, -0.010 * S],
            [0.013 * S, -0.140 * S, -0.015 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 9. Standard weapon sockets & analytical physics collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.088 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}