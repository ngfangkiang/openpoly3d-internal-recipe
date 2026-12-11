// Asset: isometric_round_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z face)
export const meta = {
    id: 'isometric_round_shield',
    name: 'Isometric Round Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'block_guard', 'energy_core'],
    sceneTags: ['shield', 'round_shield', 'isometric', 'nordic', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        rimStyle: { type: 'select', group: 'structure', default: 'riveted', options: ['riveted', 'spiked', 'runic'] },
        hasLowerTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Aegis Round', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.36, rimStyle: 'riveted', hasLowerTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Buckler', values: { rarity: 'rare', accentColor: '', shieldRadius: 0.28, rimStyle: 'riveted', hasLowerTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Warlord Greatshield', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.44, rimStyle: 'spiked', hasLowerTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Nightguard', values: { rarity: 'epic', accentColor: '#00E5FF', shieldRadius: 0.38, rimStyle: 'runic', hasLowerTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron Breaker', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldRadius: 0.40, rimStyle: 'spiked', hasLowerTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'viking_battle_axe', 'knight_kite_shield', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.28, 0.44, 0.36);
    const rimStyle = pick(options.rimStyle, ['riveted', 'spiked', 'runic'], 'riveted');
    const hasLowerTassel = options.hasLowerTassel !== undefined ? Boolean(options.hasLowerTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldRadius, rimStyle, hasLowerTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#8C5E35', rim: '#B8C4D0', iron: '#3A414A', leather: '#5A3A22', cloth: '#2F6FD6', heraldBg: '#233B66', glow: '#2F81F7' },
        epic: { wood: '#66432B', rim: '#6F5E94', iron: '#2C313A', leather: '#472E28', cloth: '#7B4BC2', heraldBg: '#34244F', glow: '#A371F7' },
        legendary: { wood: '#9C6B3F', rim: '#D4A24C', iron: '#3A414A', leather: '#5A3A22', cloth: '#C93B4B', heraldBg: '#7A2330', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShield = shieldRadius * S;
    const rimW = Math.max(0.044 * S, rShield * 0.145);
    const rInner = rShield - rimW;
    const rHeraldic = rInner * 0.72;
    const rBossFlange = Math.max(0.088 * S, rShield * 0.27);
    const rBossDome = rBossFlange * 0.72;
    const rCore = rBossDome * 0.40;
    const backZ = 0.056 * S;
    const coreThickZ = 0.036 * S;
    const plankFrontZ = backZ + coreThickZ + 0.012 * S;
    const heraldFrontZ = plankFrontZ + 0.010 * S;
    const bossDepth = 0.068 * S;
    const bossTipZ = heraldFrontZ + bossDepth;

    const L = strictLayout({
        S, rShield, rimW, rInner, rHeraldic, rBossFlange, rBossDome, rCore,
        backZ, coreThickZ, plankFrontZ, heraldFrontZ, bossDepth, bossTipZ,
        rimDepthZ: coreThickZ + 0.028 * S,
        gripLen: 0.165 * S, rGrip: 0.020 * S, rRivet: 0.011 * S
    });

    const matWood = makeMat('mat_shield_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matRim = makeMat('mat_shield_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
        if (matByName.mat_shield_rim) matByName.mat_shield_rim.color.set(p.rim);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.35);
            setNightEmissive(matByName.mat_shield_gem, g, 1.45);
        }
    });

    // 1. Primary Core Disc (Watertight Lathe rotated +Y -> +Z)
    const coreDiscGeo = makeLatheProfile([
        [0, 0],
        [L.rInner + L.rimW * 0.25, 0],
        [L.rInner + L.rimW * 0.32, L.coreThickZ * 0.18],
        [L.rInner + L.rimW * 0.32, L.coreThickZ * 0.82],
        [L.rInner + L.rimW * 0.25, L.coreThickZ],
        [0, L.coreThickZ]
    ], 28);
    coreDiscGeo.rotateX(Math.PI * 0.5);
    const coreDisc = markNamedPart(makeMesh('shield_wood_core', coreDiscGeo, matWood));
    coreDisc.position.set(0, 0, L.backZ);
    animGroup.add(coreDisc);
    coreDiscGeo.dispose();

    // 2. Sculpted Front Oak Planks (Chunky Isometric Timber Seams)
    const plankCount = 5;
    const plankSpan = (L.rInner * 1.94) / plankCount;
    const plankW = plankSpan * 0.88;
    const plankThick = 0.018 * S;
    for (let i = 0; i < plankCount; i++) {
        const px = -L.rInner * 0.97 + plankSpan * (i + 0.5);
        const edgeX = Math.abs(px) + plankW * 0.5;
        const maxH = 2 * Math.sqrt(Math.max(0.002, (L.rInner + 0.008 * S) ** 2 - edgeX ** 2));
        const pGeo = makeRoundedBox(plankW, maxH, plankThick, 0.005 * S, 2, 2.35);
        const plank = makeMesh(`shield_plank_${i}`, pGeo, matWood);
        plank.position.set(px, 0, L.plankFrontZ - plankThick * 0.5);
        plank.rotation.z = (rand() - 0.5) * 0.016;
        animGroup.add(plank);
        pGeo.dispose();
    }

    // 3. Heavy Forged Beveled Outer Rim Ring (Extruded Annulus)
    const segs = 28;
    const outerPts = [];
    const innerPts = [];
    for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        outerPts.push([Math.cos(a) * L.rShield, Math.sin(a) * L.rShield]);
        innerPts.push([Math.cos(a) * L.rInner, Math.sin(a) * L.rInner]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.rimDepthZ, 0.010 * S, {
        axis: 'z', bevelSegments: 2, holes: [innerPts]
    }), 0.16);
    const rimMesh = markNamedPart(makeMesh('shield_outer_rim', rimGeo, matRim));
    rimMesh.position.set(0, 0, L.backZ + L.coreThickZ * 0.5);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // 4. Four Cardinal Forged Rim Clamps + 8 Oversized Rivets
    const clampW = 0.056 * S;
    const clampH = L.rimW * 1.18;
    const clampD = L.rimDepthZ + 0.016 * S;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, clampD, 0.009 * S, 2, 2.45), 0.14);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const rMid = L.rInner + L.rimW * 0.52;
        const clampMesh = makeMesh(`shield_rim_clamp_${i}`, clampGeo, matIron);
        clampMesh.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, L.backZ + L.coreThickZ * 0.5);
        clampMesh.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rRivetRing = L.rInner + L.rimW * 0.52;
    const rivetFrontZ = L.backZ + L.coreThickZ * 0.5 + L.rimDepthZ * 0.5 + 0.004 * S;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const riv = makeMesh(`shield_rim_rivet_${i}`, rivetGeo, matRim);
        riv.position.set(Math.cos(ang) * rRivetRing, Math.sin(ang) * rRivetRing, rivetFrontZ);
        riv.scale.set(1, 1, 0.65);
        animGroup.add(riv);
    }

    // 5. Structure Knob: Rim Style Variations (riveted | spiked | runic)
    if (rimStyle === 'riveted') {
        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.014 * S, 0.005 * S, 2, 2.4));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const stud = makeMesh(`shield_clamp_stud_${i}`, studGeo, matRim);
            stud.position.set(Math.cos(ang) * rRivetRing, Math.sin(ang) * rRivetRing, rivetFrontZ + 0.008 * S);
            stud.rotation.z = ang + Math.PI * 0.25;
            animGroup.add(stud);
        }
        studGeo.dispose();
    } else if (rimStyle === 'spiked') {
        const spikeH = 0.062 * S;
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.016 * S, spikeH * 0.32], [0.004 * S, spikeH * 0.94], [0, spikeH]
        ], 6)), 0.18);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const spike = makeMesh(`shield_rim_spike_${i}`, spikeGeo, matIron);
            spike.position.set(Math.cos(ang) * (L.rShield - 0.010 * S), Math.sin(ang) * (L.rShield - 0.010 * S), L.backZ + L.coreThickZ * 0.5);
            spike.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(spike);
        }
        spikeGeo.dispose();
    } else if (rimStyle === 'runic') {
        const runePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4));
        const runeBarGeo = makeRoundedBox(0.040 * S, 0.009 * S, 0.009 * S, 0.003 * S, 2, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const plate = makeMesh(`shield_rune_plate_${i}`, runePlateGeo, matIron);
            plate.position.set(Math.cos(ang) * rRivetRing, Math.sin(ang) * rRivetRing, rivetFrontZ + 0.003 * S);
            plate.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(plate);

            const glowBar = makeMesh(`shield_rune_glow_${i}`, runeBarGeo, matGem, false);
            glowBar.position.set(Math.cos(ang) * rRivetRing, Math.sin(ang) * rRivetRing, rivetFrontZ + 0.009 * S);
            glowBar.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(glowBar);
        }
        runePlateGeo.dispose();
        runeBarGeo.dispose();
    }

    // 6. Central Stepped Heraldic Plate + 512px Circular Crest Decal
    const heraldPlateGeo = makeLatheProfile([
        [0, 0],
        [L.rHeraldic, 0],
        [L.rHeraldic, 0.007 * S],
        [L.rHeraldic - 0.006 * S, 0.012 * S],
        [0, 0.012 * S]
    ], 28);
    heraldPlateGeo.rotateX(Math.PI * 0.5);
    const heraldPlate = markNamedPart(makeMesh('shield_heraldic_plate', heraldPlateGeo, matIron));
    heraldPlate.position.set(0, 0, L.plankFrontZ - 0.002 * S);
    animGroup.add(heraldPlate);
    heraldPlateGeo.dispose();

    const crestMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldBg, primaryColor: pal.rim, accentColor: glowHex, transparentBg: false
        });
        ctx2d.strokeStyle = pal.rim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.24, clipCircle: true });
    const decalDiam = L.rHeraldic * 1.82;
    mountSurfaceDecal('shield_heraldry_decal', heraldPlate, crestMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7. Central Domed Shield Boss (Umbo), Flange & Core Bezel
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBossFlange, 0],
        [L.rBossFlange, 0.010 * S],
        [L.rBossFlange * 0.84, 0.015 * S],
        [L.rBossDome, 0.018 * S],
        [L.rBossDome * 0.92, L.bossDepth * 0.48],
        [L.rBossDome * 0.62, L.bossDepth * 0.84],
        [L.rCore * 1.18, L.bossDepth * 0.94],
        [0, L.bossDepth * 0.94]
    ], 24), 0.16);
    bossGeo.rotateX(Math.PI * 0.5);
    const bossMesh = markNamedPart(makeMesh('shield_center_boss', bossGeo, matRim));
    bossMesh.position.set(0, 0, L.heraldFrontZ - 0.004 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const rBossRiv = L.rBossFlange * 0.86;
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const bRiv = makeMesh(`shield_boss_rivet_${i}`, rivetGeo, matIron);
        bRiv.position.set(Math.cos(ang) * rBossRiv, Math.sin(ang) * rBossRiv, L.heraldFrontZ + 0.008 * S);
        bRiv.scale.set(0.85, 0.85, 0.65);
        animGroup.add(bRiv);
    }
    rivetGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCore * 1.32, 0],
        [L.rCore * 1.24, 0.014 * S],
        [L.rCore * 0.95, 0.014 * S],
        [0, 0.006 * S]
    ], 12), 0.14);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = makeMesh('shield_core_bezel', bezelGeo, matIron);
    bezelMesh.position.set(0, 0, L.heraldFrontZ + L.bossDepth * 0.80);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    // 8. Energy Core Pivot (Standardized core_pivot)
    const coreZ = L.heraldFrontZ + L.bossDepth * 0.92;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.12);
    const gemMesh = makeMesh('shield_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1, 1, 0.62);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 9. Ergonomic Rear (-Z) Reinforcement Battens, Grip Handle at [0,0,0], Forearm Cushion & Strap
    const battenLen = L.rInner * 1.72;
    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenLen, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    for (const [idx, by] of [-L.rInner * 0.42, L.rInner * 0.42].entries()) {
        const batten = makeMesh(`shield_rear_batten_${idx}`, battenGeo, matIron);
        batten.position.set(0, by, L.backZ - 0.004 * S);
        animGroup.add(batten);
    }
    battenGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, -L.gripLen * 0.52],
        [L.rGrip * 1.15, -L.gripLen * 0.48],
        [L.rGrip * 0.96, -L.gripLen * 0.30],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 0.96, L.gripLen * 0.30],
        [L.rGrip * 1.15, L.gripLen * 0.48],
        [0, L.gripLen * 0.52]
    ], 14);
    const gripMesh = markNamedPart(makeMesh('shield_rear_grip', gripGeo, matLeather));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripLen * 0.38, L.gripLen * 0.38, {
        turns: 4.5, width: 0.014 * S, thickness: 0.005 * S, embed: 0.002 * S, profile: 'strap'
    });
    const wrapMesh = makeMesh('shield_grip_wrap', wrapGeo, matCloth);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    for (const sy of [-1, 1]) {
        const yEnd = sy * (L.gripLen * 0.46);
        const brkGeo = makeTaperedTube([
            [0, yEnd, -0.002 * S],
            [0, yEnd + sy * 0.018 * S, L.backZ * 0.48],
            [0, yEnd + sy * 0.036 * S, L.backZ + 0.014 * S]
        ], [0.016 * S, 0.018 * S, 0.020 * S], 10, 8, { profile: 'strap', aspect: 0.55, normalHint: [0, 0, 1] });
        const brk = makeMesh(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, brkGeo, matIron);
        animGroup.add(brk);
        brkGeo.dispose();
    }

    const padX = -L.rInner * 0.36;
    const padGeo = makeRoundedBox(0.088 * S, 0.145 * S, 0.026 * S, 0.010 * S, 2, 2.5);
    const padMesh = markNamedPart(makeMesh('shield_forearm_pad', padGeo, matLeather));
    padMesh.position.set(padX, 0, L.backZ - 0.008 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const strapGeo = makeTaperedTube([
        [padX, -0.072 * S, L.backZ + 0.008 * S],
        [padX, -0.064 * S, -0.028 * S],
        [padX, 0, -0.044 * S],
        [padX, 0.064 * S, -0.028 * S],
        [padX, 0.072 * S, L.backZ + 0.008 * S]
    ], [0.022 * S, 0.024 * S, 0.024 * S, 0.024 * S, 0.022 * S], 14, 8, {
        profile: 'strap', aspect: 0.30, normalHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh('shield_forearm_strap', strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.012 * S, 0.004 * S, 2, 2.4));
    const buckleMesh = makeMesh('shield_strap_buckle', buckleGeo, matRim);
    buckleMesh.position.set(padX, 0.042 * S, -0.038 * S);
    buckleMesh.rotation.x = 0.25;
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    // 10. Optional Bottom Skinned Heraldic Tassel
    if (hasLowerTassel) {
        const ringY = -L.rShield - 0.006 * S;
        const ringZ = L.backZ + L.coreThickZ * 0.5;
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const ringMesh = makeMesh('shield_tassel_ring', ringGeo, matRim);
        ringMesh.position.set(0, ringY, ringZ);
        animGroup.add(ringMesh);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.012 * S, ringZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tassel = makeSkinnedTube('shield_lower_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, -0.008 * S],
            [0.012 * S, -0.142 * S, -0.014 * S]
        ], [0.022 * S, 0.032 * S, 0.010 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, coreZ + L.rCore * 0.65], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}