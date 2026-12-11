// Asset: morningstar_spiked_ball | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y melee tip)
export const meta = {
    id: 'morningstar_spiked_ball',
    name: 'Morningstar Spiked Ball',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'heavy_impact', 'energy_core'],
    sceneTags: ['weapon', 'mace', 'morningstar', 'medieval', 'paladin', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.44, max: 0.78, step: 0.06 },
        ballRadius: { type: 'number', group: 'proportion', default: 0.135, min: 0.105, max: 0.17, step: 0.015 },
        spikeStyle: { type: 'select', group: 'structure', default: 'crowned', options: ['classic', 'crowned', 'flanged'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Paladin Morningstar', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.58, ballRadius: 0.135, spikeStyle: 'crowned', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Iron Mace', values: { rarity: 'common', accentColor: '', shaftLength: 0.44, ballRadius: 0.105, spikeStyle: 'classic', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Flanged Warstar', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.78, ballRadius: 0.17, spikeStyle: 'flanged', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Ember Star', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.62, ballRadius: 0.145, spikeStyle: 'crowned', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dwarven Siege Breaker', values: { rarity: 'rare', accentColor: '#FF9E2C', shaftLength: 0.52, ballRadius: 0.16, spikeStyle: 'flanged', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['aegis_kite_shield', 'war_flail_chain', 'iron_knight_helm', 'blacksmith_anvil_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.44, 0.78, 0.58);
    const ballRadius = clamp(options.ballRadius, 0.105, 0.17, 0.135);
    const spikeStyle = pick(options.spikeStyle, ['classic', 'crowned', 'flanged'], 'crowned');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, ballRadius, spikeStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { iron: '#4B525C', spike: '#B0BCC8', brass: '#8E96A0', wood: '#7E5430', grip: '#4E3524', tassel: '#6E7884', glow: '#FF9E2C' },
        rare: { iron: '#3E4754', spike: '#C6D4E2', brass: '#9EAAB8', wood: '#6B4526', grip: '#453022', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { iron: '#353144', spike: '#C4CCE0', brass: '#7E6BA8', wood: '#4D3244', grip: '#3A2838', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { iron: '#3A414A', spike: '#DCE4EC', brass: '#D4A24C', wood: '#8B5B32', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.023 * S,
        rShaftTop: 0.031 * S,
        guardW: 0.165 * S,
        guardThickX: 0.064 * S,
        rNeck: 0.056 * S,
        rBall: ballRadius * S,
        spikeLen: ballRadius * 0.72 * S,
        rSpikeBase: ballRadius * 0.22 * S,
        apexSpikeLen: ballRadius * 1.08 * S,
        rApexBase: ballRadius * 0.28 * S,
        hasTassel: spikeStyle !== 'classic' || roleProfile.enableTasselOrPlume
    });

    const matIron = makeMat('mat_wpn_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matSpike = makeMat('mat_wpn_spike', 'metal_hardware', {
        color: pal.spike, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_wpn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_spike) matByName.mat_wpn_spike.color.set(p.spike);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_wood) matByName.mat_wpn_wood.color.set(p.wood);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.32);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.55);
        }
    });

    // 1. Sculpted ergonomic leather-wrapped grip & pommel anchored at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Chunky chamfered handguard collar
    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.018 * S], [-hw * 0.65, -0.026 * S], [0, -0.036 * S],
        [hw * 0.65, -0.026 * S], [hw, 0.018 * S], [hw * 0.78, 0.042 * S],
        [0, 0.034 * S], [-hw * 0.78, 0.042 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_handguard', guardGeo, matBrass));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        const cx = w * 0.5;
        const cy = h * 0.5;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const r = i % 2 === 0 ? w * 0.34 : w * 0.14;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34 });
    mountSurfaceDecal('weapon_guard_crest_l', guardMesh, crestMat, [0.056 * S, 0.044 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_guard_crest_r', guardMesh, crestMat, [0.056 * S, 0.044 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 3. Tapered oak haft with forged iron langet straps & brass rivets
    const haftBotY = guardY + 0.014 * S;
    const haftTopY = haftBotY + L.shaftLen;
    const haftGeo = makeLatheProfile([
        [0, 0], [L.rShaftBot, 0], [L.rShaftBot * 1.12, L.shaftLen * 0.14],
        [L.rShaftBot * 0.96, L.shaftLen * 0.42], [L.rShaftTop * 0.94, L.shaftLen * 0.78],
        [L.rShaftTop * 1.10, L.shaftLen], [0, L.shaftLen]
    ], 14, null, 28);
    const haftMesh = markNamedPart(makeMesh('weapon_haft', haftGeo, matWood));
    haftMesh.position.set(0, haftBotY, 0);
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const langetLen = L.shaftLen * 0.76;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.022 * S, 0.004 * S, 2, 2.4), 0.10);
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`weapon_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matIron);
        langet.position.set(sx * (L.rShaftTop * 0.86), haftBotY + L.shaftLen * 0.54, 0);
        animGroup.add(langet);
        for (let i = 0; i < 3; i++) {
            const riv = makeMesh(`haft_rivet_${sx > 0 ? 'l' : 'r'}_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rShaftTop * 0.86 + 0.006 * S), haftBotY + L.shaftLen * (0.28 + i * 0.24), 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // Mid-haft reinforcement ferrule band
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [L.rShaftBot * 1.24, -0.024 * S], [L.rShaftBot * 1.38, -0.012 * S],
        [L.rShaftBot * 1.38, 0.012 * S], [L.rShaftBot * 1.24, 0.024 * S], [0, 0.024 * S]
    ], 12, null, 25), 0.12);
    const midBand = makeMesh('weapon_haft_ferrule', midBandGeo, matBrass);
    midBand.position.set(0, haftBotY + L.shaftLen * 0.42, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    // 4. Stepped neck socket collar & orbiting energy core
    const neckCollarY = haftTopY - 0.008 * S;
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.058 * S], [L.rShaftTop * 1.18, -0.058 * S], [L.rNeck * 0.86, -0.036 * S],
        [L.rNeck * 0.74, -0.014 * S], [L.rNeck * 0.74, 0.012 * S], [L.rNeck * 1.06, 0.028 * S],
        [L.rNeck * 1.16, 0.048 * S], [0, 0.048 * S]
    ], 14, null, 26), 0.14);
    const neckCollar = markNamedPart(makeMesh('weapon_neck_collar', neckGeo, matBrass));
    neckCollar.position.set(0, neckCollarY, 0);
    animGroup.add(neckCollar);
    neckGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, neckCollarY - 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rOrb = L.rNeck * 0.84;
        const gem = makeMesh(`weapon_core_gem_${i + 1}`, gemGeo, matGem, false);
        gem.position.set(Math.cos(ang) * rOrb, 0, Math.sin(ang) * rOrb);
        corePivot.add(gem);
    }
    gemGeo.dispose();

    // 5. Heavy forged iron spiked ball head & equatorial armored belt
    const headCenterY = neckCollarY + 0.026 * S + L.rBall * 0.88;
    const ballPairs = [[0, -L.rBall]];
    const latSteps = 10;
    for (let i = 1; i < latSteps; i++) {
        const phi = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
        ballPairs.push([Math.cos(phi) * L.rBall, Math.sin(phi) * L.rBall]);
    }
    ballPairs.push([0, L.rBall]);
    const ballGeo = bakeConvexEdgeHighlight(makeLatheProfile(ballPairs, 16, null, 26), 0.10);
    const ballMesh = markNamedPart(makeMesh('weapon_spiked_ball_core', ballGeo, matIron));
    ballMesh.position.set(0, headCenterY, 0);
    animGroup.add(ballMesh);
    ballGeo.dispose();

    const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [L.rBall * 0.98, -0.024 * S], [L.rBall + 0.014 * S, -0.014 * S],
        [L.rBall + 0.014 * S, 0.014 * S], [L.rBall * 0.98, 0.024 * S], [0, 0.024 * S]
    ], 16, null, 25), 0.14);
    const eqBand = markNamedPart(makeMesh('weapon_ball_belt', eqBandGeo, matBrass));
    eqBand.position.set(0, headCenterY, 0);
    animGroup.add(eqBand);
    eqBandGeo.dispose();

    // Faceted pyramidal spikes with flanged base collars
    const makeSpikeGeo = (rBase, len) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [rBase * 1.26, 0.005 * S], [rBase * 1.22, 0.015 * S],
        [rBase * 0.92, 0.020 * S], [rBase * 0.44, len * 0.58],
        [0.004 * S, len], [0, len]
    ], 6, null, 20)), 0.16);

    const stdSpikeGeo = makeSpikeGeo(L.rSpikeBase, L.spikeLen);
    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    let spikeIdx = 0;

    const placeSpikeRing = (count, elevDeg, phaseDeg, scaleMul) => {
        const elevRad = (elevDeg * Math.PI) / 180;
        const cosE = Math.cos(elevRad);
        const sinE = Math.sin(elevRad);
        for (let i = 0; i < count; i++) {
            const az = ((phaseDeg + (i * 360) / count) * Math.PI) / 180;
            dirVec.set(Math.cos(az) * cosE, sinE, Math.sin(az) * cosE).normalize();
            spikeIdx += 1;
            const sp = makeMesh(`weapon_spike_${spikeIdx}`, stdSpikeGeo, matSpike);
            const rMount = L.rBall - 0.015 * S;
            sp.position.set(dirVec.x * rMount, headCenterY + dirVec.y * rMount, dirVec.z * rMount);
            sp.quaternion.setFromUnitVectors(upVec, dirVec);
            if (scaleMul !== 1) sp.scale.setScalar(scaleMul);
            animGroup.add(sp);
        }
    };

    placeSpikeRing(6, 0, 0, 1.0);
    placeSpikeRing(4, 42, 45, 0.92);
    placeSpikeRing(4, -38, 45, 0.86);
    stdSpikeGeo.dispose();

    // Equatorial belt rivets between spikes
    for (let i = 0; i < 6; i++) {
        const ang = ((30 + i * 60) * Math.PI) / 180;
        const riv = makeMesh(`ball_belt_rivet_${i + 1}`, rivetGeo, matSpike);
        riv.position.set(Math.cos(ang) * (L.rBall + 0.014 * S), headCenterY, Math.sin(ang) * (L.rBall + 0.014 * S));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Stepped hexagonal apex crown cap & hero finial spike (+Y)
    const apexCapY = headCenterY + L.rBall - 0.014 * S;
    const apexCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rApexBase * 1.48, 0], [L.rApexBase * 1.38, 0.022 * S],
        [L.rApexBase * 1.08, 0.032 * S], [0, 0.032 * S]
    ], 6, null, 20), 0.14);
    const apexCap = markNamedPart(makeMesh('weapon_apex_cap', apexCapGeo, matBrass));
    apexCap.position.set(0, apexCapY, 0);
    animGroup.add(apexCap);
    apexCapGeo.dispose();

    const apexSpikeGeo = makeSpikeGeo(L.rApexBase, L.apexSpikeLen);
    const apexSpike = markNamedPart(makeMesh('weapon_apex_spike', apexSpikeGeo, matSpike));
    apexSpike.position.set(0, apexCapY + 0.020 * S, 0);
    animGroup.add(apexSpike);
    apexSpikeGeo.dispose();

    // 6. Structural variant geometry (adds/removes distinct silhouette meshes per spikeStyle)
    if (spikeStyle === 'crowned') {
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.028 * S], [0.038 * S, -0.018 * S], [0.048 * S, 0.038 * S],
            [0.024 * S, 0.072 * S], [0.008 * S, 0.046 * S], [-0.006 * S, 0.008 * S]
        ], 0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const prong = makeMesh(`weapon_crown_prong_${i + 1}`, prongGeo, matBrass);
            const rProng = L.rBall * 0.68;
            prong.position.set(Math.cos(ang) * rProng, headCenterY - L.rBall * 0.64, Math.sin(ang) * rProng);
            prong.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(prong);
        }
        prongGeo.dispose();
    } else if (spikeStyle === 'flanged') {
        const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -L.rBall * 0.96], [L.rBall * 0.56, -L.rBall * 0.62],
            [L.rBall * 0.72, 0], [L.rBall * 0.52, L.rBall * 0.74],
            [0.012 * S, L.rBall * 0.96], [-0.012 * S, L.rBall * 0.45],
            [-0.012 * S, -L.rBall * 0.55]
        ], 0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const flange = makeMesh(`weapon_war_flange_${i + 1}`, flangeGeo, matSpike);
            flange.position.set(Math.cos(ang) * (L.rBall * 0.58), headCenterY, Math.sin(ang) * (L.rBall * 0.58));
            flange.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(flange);
        }
        flangeGeo.dispose();
    } else {
        const chainRingGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
        for (let i = 0; i < 2; i++) {
            const link = makeMesh(`weapon_collar_ring_${i + 1}`, chainRingGeo, matIron);
            link.position.set((i === 0 ? 1 : -1) * (L.rNeck * 0.96), neckCollarY + 0.016 * S, 0);
            link.rotation.y = Math.PI * 0.5;
            animGroup.add(link);
        }
        chainRingGeo.dispose();
    }

    // 7. Skinned 3-bone pommel tassel (optional by structure / role)
    if (L.hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -0.065 * S, -0.009 * S], [0.012 * S, -0.135 * S, -0.014 * S]
        ], [0.015 * S, 0.023 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Standard hardware sockets & analytical physics colliders
    const apexTipY = apexCapY + 0.020 * S + L.apexSpikeLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.088 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, apexTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_weapon_head', type: 'sphere', parentNode: animGroup,
        center: [0, headCenterY, 0], radius: L.rBall + L.spikeLen * 0.72, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}