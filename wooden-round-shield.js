// Asset: wooden_round_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi wooden round shield with iron rim, domed umbo boss, heraldic decals, and full rear grip/strap assembly.

export const meta = {
    id: 'wooden_round_shield',
    name: 'Wooden Round Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'block_melee', 'heraldic_emblem'],
    sceneTags: ['shield', 'wooden', 'round', 'viking', 'medieval', 'buckler', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'nordic_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        bossScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.15 },
        hasRimSpikes: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Viking Oak Shield', values: { woodFinish: 'warm_oak', accentColor: '', shieldRadius: 0.34, bossScale: 1.0, hasRimSpikes: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Buckler', values: { woodFinish: 'nordic_ash', accentColor: '#2F6FD6', shieldRadius: 0.26, bossScale: 0.8, hasRimSpikes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warlord Greatshield', values: { woodFinish: 'dark_walnut', accentColor: '#D4A24C', shieldRadius: 0.44, bossScale: 1.25, hasRimSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Aegis', values: { woodFinish: 'dark_walnut', accentColor: '#00E5FF', shieldRadius: 0.36, bossScale: 1.1, hasRimSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spiked Raider Shield', values: { woodFinish: 'warm_oak', accentColor: '#C93B4B', shieldRadius: 0.32, bossScale: 1.25, hasRimSpikes: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['viking_battle_axe', 'nordic_horned_helmet', 'golden_aegis_greatsword', 'wooden_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['warm_oak', 'dark_walnut', 'nordic_ash'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.26, 0.44, 0.34);
    const bossScale = clamp(options.bossScale, 0.8, 1.25, 1.0);
    const hasRimSpikes = Boolean(options.hasRimSpikes);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, shieldRadius, bossScale, hasRimSpikes, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: hasRimSpikes ? 'epic' : 'rare' });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6A4424', iron: '#434B56', brass: '#D4A24C', leather: '#5A3A22', paint: '#C93B4B', glow: '#FF9E2C' },
        dark_walnut: { wood: '#6E4726', woodDark: '#472D18', iron: '#383F49', brass: '#CFA04A', leather: '#422918', paint: '#2F6FD6', glow: '#00E5FF' },
        nordic_ash: { wood: '#B49064', woodDark: '#7C5D3B', iron: '#4E5763', brass: '#D9AE5B', leather: '#634128', paint: '#3B8C5A', glow: '#FFB74D' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.warm_oak;
    const paintHex = resolveHex(accentColor, pal.paint);
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShield = shieldRadius * S;
    const boardThick = 0.036 * S;
    const boardBackZ = 0.044 * S;
    const boardCenterZ = boardBackZ + boardThick * 0.5;
    const boardFrontZ = boardBackZ + boardThick;
    const rimBandW = 0.042 * S;
    const rRimOuter = rShield + 0.012 * S;
    const rRimInner = rShield - rimBandW;
    const rBossFlange = Math.min(rShield * 0.38, 0.115 * S * bossScale);
    const rBossDome = rBossFlange * 0.72;
    const bossH = 0.072 * S * bossScale;
    const gripLen = Math.min(rShield * 0.62, 0.19 * S);

    const L = strictLayout({
        S, rShield, boardThick, boardBackZ, boardCenterZ, boardFrontZ,
        rimBandW, rRimOuter, rRimInner, rimHalfZ: boardThick * 0.5 + 0.010 * S,
        rBossFlange, rBossDome, bossH, bossApexZ: boardFrontZ - 0.006 * S + bossH,
        gripLen, rGrip: 0.020 * S, rRivet: 0.011 * S, rGem: 0.024 * S * bossScale,
        hasRimSpikes
    });

    const matWood = makeMat('mat_shield_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'warm' });
    const matWoodDark = makeMat('mat_shield_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', aoMode: 'warm' });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_shield_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matPaint = makeMat('mat_shield_paint', 'cloth_accent', { color: paintHex, roughness: 0.66, metalness: 0.04, microKind: 'wood' });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.warm_oak;
        const accent = rHex(applied.accentColor, p.paint);
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
        if (matByName.mat_shield_wood_dark) matByName.mat_shield_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_paint) matByName.mat_shield_paint.color.set(accent);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.28);
            setNightEmissive(matByName.mat_shield_gem, g, 1.45);
        }
    });

    // 1. Primary Core Backing Disc & Sculpted Vertical Planks
    const coreHalfZ = L.boardThick * 0.36;
    const rCore = L.rShield - 0.008 * S;
    const coreGeo = makeLatheProfile([
        [0, -coreHalfZ], [rCore, -coreHalfZ], [rCore, coreHalfZ], [0, coreHalfZ]
    ], 32);
    const coreDisc = markNamedPart(makeMesh('shield_core_disc', coreGeo, matWoodDark));
    coreDisc.rotation.x = Math.PI * 0.5;
    coreDisc.position.set(0, 0, L.boardCenterZ);
    animGroup.add(coreDisc);
    coreGeo.dispose();

    const plankCount = 5;
    const plankGap = 0.0045 * S;
    const rPlankSpan = L.rShield - L.rimBandW * 0.38;
    const plankW = (rPlankSpan * 2 - plankGap * (plankCount - 1)) / plankCount;
    let centerPlankMesh = null;

    for (let i = 0; i < plankCount; i++) {
        const xPos = (i - 2) * (plankW + plankGap);
        const outerEdgeX = Math.abs(xPos) + plankW * 0.46;
        const maxHalfH = Math.sqrt(Math.max(0.001, (L.rShield - 0.005 * S) ** 2 - outerEdgeX ** 2));
        const hPlank = Math.max(0.14 * S, maxHalfH * 2);
        const zBump = (i % 2 === 0 ? 0.0025 : -0.001) * S;
        const plankMat = (i === 1 || i === 3) ? matPaint : matWood;
        const plankGeo = makeRoundedBox(plankW, hPlank, L.boardThick + zBump, 0.007 * S, 2, 2.35);
        const plank = markNamedPart(makeMesh(`shield_plank_${i}`, plankGeo, plankMat));
        plank.position.set(xPos, 0, L.boardCenterZ + zBump * 0.35);
        if (i !== 2) {
            plank.rotation.z = (rand() - 0.5) * 0.018;
        } else {
            centerPlankMesh = plank;
        }
        animGroup.add(plank);
        plankGeo.dispose();
    }

    // 2. Forged Iron Rim Channel & 8 Rim Clamps with Oversized Rivets
    const rimBevel = 0.008 * S;
    const rimLip = 0.010 * S;
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRimInner, -L.rimHalfZ],
        [L.rRimOuter - rimBevel, -L.rimHalfZ],
        [L.rRimOuter, -L.rimHalfZ + rimBevel],
        [L.rRimOuter, L.rimHalfZ - rimBevel],
        [L.rRimOuter - rimBevel, L.rimHalfZ],
        [L.rRimInner, L.rimHalfZ],
        [L.rRimInner, L.rimHalfZ - rimLip],
        [L.rRimInner + rimLip, L.rimHalfZ - rimLip],
        [L.rRimInner + rimLip, -L.rimHalfZ + rimLip],
        [L.rRimInner, -L.rimHalfZ + rimLip],
        [L.rRimInner, -L.rimHalfZ]
    ], 40), 0.14);
    const rimMesh = markNamedPart(makeMesh('shield_iron_rim', rimGeo, matIron));
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(0, 0, L.boardCenterZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, L.rimHalfZ * 2 + 0.010 * S, 0.008 * S, 2, 2.4), 0.12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const clampCount = 8;
    for (let i = 0; i < clampCount; i++) {
        const ang = (i / clampCount) * Math.PI * 2 + Math.PI / 8;
        const rMid = (L.rRimInner + L.rRimOuter) * 0.5;
        const cMesh = makeMesh(`shield_rim_clamp_${i}`, clampGeo, i % 2 === 0 ? matBrass : matIron);
        cMesh.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, L.boardCenterZ);
        cMesh.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(cMesh);

        const riv = makeMesh(`shield_rim_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * (rMid - 0.004 * S), Math.sin(ang) * (rMid - 0.004 * S), L.boardCenterZ + L.rimHalfZ + 0.004 * S);
        animGroup.add(riv);
    }
    clampGeo.dispose();

    // Optional Structure Knob: 4 Cardinal Forged Rim Spikes & Cheek Plates
    if (L.hasRimSpikes) {
        const spikeH = 0.058 * S;
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.018 * S, 0.014 * S], [0.008 * S, spikeH * 0.72], [0, spikeH]
        ], 6)), 0.16);
        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, L.rimHalfZ * 2 + 0.014 * S, 0.009 * S, 2, 2.4), 0.12);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const cheek = makeMesh(`shield_spike_plate_${i}`, cheekGeo, matIron);
            cheek.position.set(Math.cos(ang) * (L.rRimOuter - 0.018 * S), Math.sin(ang) * (L.rRimOuter - 0.018 * S), L.boardCenterZ);
            cheek.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(cheek);

            const spike = makeMesh(`shield_rim_spike_${i}`, spikeGeo, matBrass);
            spike.position.set(Math.cos(ang) * (L.rRimOuter - 0.006 * S), Math.sin(ang) * (L.rRimOuter - 0.006 * S), L.boardCenterZ);
            spike.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(spike);
        }
        spikeGeo.dispose();
        cheekGeo.dispose();
    }

    // 3. Domed Iron Shield Boss (Umbo), Flange Rivets & Core Rune Gem
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBossFlange, 0],
        [L.rBossFlange, 0.011 * S],
        [L.rBossDome, 0.015 * S],
        [L.rBossDome * 0.96, 0.028 * S],
        [L.rBossDome * 0.80, L.bossH * 0.56],
        [L.rBossDome * 0.54, L.bossH * 0.84],
        [L.rBossDome * 0.28, L.bossH * 0.96],
        [0, L.bossH]
    ], 28), 0.16);
    const bossMesh = markNamedPart(makeMesh('shield_iron_boss', bossGeo, matIron));
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(0, 0, L.boardFrontZ - 0.006 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rBossDome * 0.94, 0], [L.rBossDome * 1.12, 0], [L.rBossDome * 1.12, 0.014 * S],
        [L.rBossDome * 0.94, 0.014 * S], [L.rBossDome * 0.94, 0]
    ], 24);
    const bossCollar = makeMesh('shield_boss_collar', collarGeo, matBrass);
    bossCollar.rotation.x = Math.PI * 0.5;
    bossCollar.position.set(0, 0, L.boardFrontZ + 0.004 * S);
    animGroup.add(bossCollar);
    collarGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const rB = (L.rBossDome + L.rBossFlange) * 0.52;
        const bRiv = makeMesh(`shield_boss_rivet_${i}`, rivetGeo, matBrass);
        bRiv.position.set(Math.cos(ang) * rB, Math.sin(ang) * rB, L.boardFrontZ + 0.008 * S);
        animGroup.add(bRiv);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.bossApexZ - 0.002 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.14);
    const gemMesh = makeMesh('shield_boss_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1, 1, 0.72);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 4. Asymmetric Battle-Repair Plate & Painted Heraldic Crest Decals
    const repairGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.034 * S, 0.012 * S, 0.005 * S, 2, 2.3), 0.12);
    const repairPlate = markNamedPart(makeMesh('shield_repair_plate', repairGeo, matIron));
    repairPlate.position.set(L.rShield * 0.42, L.rShield * 0.36, L.boardFrontZ + 0.004 * S);
    repairPlate.rotation.z = -0.34;
    animGroup.add(repairPlate);
    repairGeo.dispose();

    for (const sx of [-1, 1]) {
        const rr = makeMesh(`shield_repair_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rr.position.set(
            L.rShield * 0.42 + sx * Math.cos(-0.34) * 0.028 * S,
            L.rShield * 0.36 + sx * Math.sin(-0.34) * 0.028 * S,
            L.boardFrontZ + 0.010 * S
        );
        animGroup.add(rr);
    }

    if (centerPlankMesh) {
        const crestMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = pal.woodDark;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = paintHex;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.18);
            ctx2d.lineTo(w * 0.78, h * 0.5);
            ctx2d.lineTo(w * 0.5, h * 0.82);
            ctx2d.lineTo(w * 0.22, h * 0.5);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

        const decalD = Math.min(plankW * 0.82, (L.rRimInner - L.rBossFlange) * 0.72);
        const decalY = (L.rBossFlange + L.rRimInner) * 0.50;
        if (decalD >= 0.04 * S) {
            mountSurfaceDecal('shield_crest_top', centerPlankMesh, crestMat, [decalD, decalD], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, decalY], parent: animGroup
            });
            mountSurfaceDecal('shield_crest_bot', centerPlankMesh, crestMat, [decalD, decalD], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, -decalY], parent: animGroup
            });
        }
    }

    // 5. Rear (-Z) Battens, Ergonomic Grip at [0,0,0], Leather Arm Pad, Forearm Strap & Lanyard
    const battenY = L.gripLen * 0.5 + 0.032 * S;
    const battenW = Math.min(L.rShield * 1.48, 2 * Math.sqrt(Math.max(0.01, (L.rRimInner - 0.01 * S) ** 2 - battenY ** 2)));
    const battenGeo = makeRoundedBox(battenW, 0.044 * S, 0.026 * S, 0.007 * S, 2, 2.3);
    for (const sy of [-1, 1]) {
        const batten = markNamedPart(makeMesh(`shield_rear_batten_${sy > 0 ? 'top' : 'bot'}`, battenGeo, matWoodDark));
        batten.position.set(0, sy * battenY, L.boardBackZ - 0.006 * S);
        animGroup.add(batten);

        for (const sx of [-1, 1]) {
            const bRiv = makeMesh(`shield_batten_rivet_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
            bRiv.position.set(sx * (battenW * 0.42), sy * battenY, L.boardBackZ - 0.019 * S);
            animGroup.add(bRiv);
        }
    }
    battenGeo.dispose();

    const gripHalf = L.gripLen * 0.5;
    const gripGeo = makeLatheProfile([
        [0, -gripHalf], [L.rGrip * 1.15, -gripHalf], [L.rGrip * 1.22, -gripHalf + 0.016 * S],
        [L.rGrip * 0.94, -gripHalf * 0.55], [L.rGrip * 1.06, 0], [L.rGrip * 0.94, gripHalf * 0.55],
        [L.rGrip * 1.22, gripHalf - 0.016 * S], [L.rGrip * 1.15, gripHalf], [0, gripHalf]
    ], 16);
    const gripMesh = markNamedPart(makeMesh('shield_grip_handle', gripGeo, matWoodDark));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -gripHalf + 0.022 * S, gripHalf - 0.022 * S, {
        turns: 5.5, thickness: 0.0045 * S, width: 0.016 * S, embed: 0.0015 * S, profile: 'strap'
    });
    const wrapMesh = makeMesh('shield_grip_wrap', wrapGeo, matLeather);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    for (const sy of [-1, 1]) {
        makeStrutBetween(`shield_grip_riser_${sy > 0 ? 'top' : 'bot'}`, [0, sy * (gripHalf - 0.008 * S), 0], [0, sy * battenY, L.boardBackZ + 0.008 * S], [0.013 * S, 0.016 * S], matIron, {
            embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });
    }

    const padX = -Math.min(L.rShield * 0.38, 0.125 * S);
    const padGeo = makeRoundedBox(0.088 * S, L.gripLen * 1.05, 0.024 * S, 0.010 * S, 2, 2.4);
    const armPad = markNamedPart(makeMesh('shield_rear_arm_pad', padGeo, matLeather));
    armPad.position.set(padX, 0, L.boardBackZ - 0.006 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const strapGeo = makeTaperedTube([
        [padX, -gripHalf * 0.92, L.boardBackZ + 0.006 * S],
        [padX, -gripHalf * 0.65, -0.016 * S],
        [padX, 0, -0.028 * S],
        [padX, gripHalf * 0.65, -0.016 * S],
        [padX, gripHalf * 0.92, L.boardBackZ + 0.006 * S]
    ], 0.022 * S, 16, 8, { profile: 'strap', aspect: 0.24, normalHint: [0, 0, -1] });
    const armStrap = markNamedPart(makeMesh('shield_rear_arm_strap', strapGeo, matLeather));
    animGroup.add(armStrap);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.12);
    for (const sy of [-1, 1]) {
        const buckle = makeMesh(`shield_strap_buckle_${sy > 0 ? 'top' : 'bot'}`, buckleGeo, matBrass);
        buckle.position.set(padX, sy * (gripHalf * 0.82), L.boardBackZ - 0.016 * S);
        animGroup.add(buckle);
    }
    buckleGeo.dispose();
    rivetGeo.dispose();

    // Skinned Leather Lanyard Tassel on Bottom Rear Batten
    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const lanyardRing = makeMesh('shield_lanyard_ring', ringGeo, matBrass);
    lanyardRing.position.set(0.055 * S, -battenY - 0.024 * S, L.boardBackZ - 0.010 * S);
    animGroup.add(lanyardRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0.055 * S, -battenY - 0.032 * S, L.boardBackZ - 0.010 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('shield_lanyard_tassel', [
        [0, 0, 0], [0.006 * S, -0.055 * S, -0.008 * S], [0.010 * S, -0.115 * S, -0.012 * S]
    ], [0.013 * S, 0.018 * S, 0.007 * S], matLeather, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 6. Standard Hardware Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.bossApexZ + 0.035 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}