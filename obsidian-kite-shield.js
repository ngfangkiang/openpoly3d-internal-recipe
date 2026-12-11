// Asset: obsidian_kite_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z front)
// 5-Layer Hero Anatomy: forged iron core, beveled obsidian kite slab, hollow rim frame, core_pivot gem, rear grip & forearm straps

export const meta = {
    id: 'obsidian_kite_shield',
    name: 'Obsidian Kite Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'block_deflect', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'kite_shield', 'obsidian', 'paladin', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.04, min: 0.84, max: 1.24, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.76, step: 0.04 },
        hasEdgeSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Aegis', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.04, shieldWidth: 0.62, hasEdgeSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Vanguard Buckler-Kite', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.84, shieldWidth: 0.50, hasEdgeSpikes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Obsidian Bulwark', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.24, shieldWidth: 0.76, hasEdgeSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Magma Core Night', values: { rarity: 'epic', accentColor: '#FF5E2B', shieldHeight: 1.08, shieldWidth: 0.64, hasEdgeSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Sentinel', values: { rarity: 'epic', accentColor: '#A371F7', shieldHeight: 0.96, shieldWidth: 0.72, hasEdgeSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_greatsword', 'volcanic_knight', 'obsidian_battle_axe', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, makeSkinnedTube, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.84, 1.24, 1.04);
    const shieldWidth = clamp(options.shieldWidth, 0.50, 0.76, 0.62);
    const hasEdgeSpikes = options.hasEdgeSpikes !== undefined ? Boolean(options.hasEdgeSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasEdgeSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#222633', trim: '#8E99A8', core: '#323844', leather: '#4E3624', cloth: '#2F6FD6', glow: '#00E5FF' },
        epic: { obsidian: '#1E1A2B', trim: '#6B5888', core: '#272334', leather: '#462D28', cloth: '#6A3A8C', glow: '#A371F7' },
        legendary: { obsidian: '#1A1822', trim: '#D4A24C', core: '#2E2B35', leather: '#5A3A22', cloth: '#9E2A3B', glow: '#FF7A29' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const h = shieldHeight * S;
    const w = shieldWidth * S;
    const bodyThick = 0.046 * S;
    const backThick = 0.022 * S;
    const bodyZ = 0.105 * S;
    const backZ = bodyZ - bodyThick * 0.5 - backThick * 0.5 + 0.008 * S;
    const frontFaceZ = bodyZ + bodyThick * 0.5;
    const yTop = h * 0.43;
    const yBot = -h * 0.57;
    const yShoulder = h * 0.25;
    const yWaist = -h * 0.06;
    const yLower = -h * 0.34;

    const L = strictLayout({
        S, h, w, halfW: w * 0.5,
        bodyThick, backThick, bodyZ, backZ, frontFaceZ,
        yTop, yBot, yShoulder, yWaist, yLower,
        bossY: h * 0.08,
        plaqueY: -h * 0.23,
        gripLen: 0.19 * S,
        rGrip: 0.021 * S,
        rBoss: Math.min(w * 0.21, 0.135 * S),
        rCore: Math.min(w * 0.095, 0.062 * S),
        rRivet: 0.011 * S,
        rimInset: 0.056 * S,
        hasEdgeSpikes: hasEdgeSpikes ? 1 : 0
    });

    const matObsidian = makeMat('mat_shield_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.26, metalness: 0.14, hdrMetalness: 0.30,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shield_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_shield_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80,
        weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_obsidian) matByName.mat_shield_obsidian.color.set(p.obsidian);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_core) matByName.mat_shield_core.color.set(p.core);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.38);
            setNightEmissive(matByName.mat_shield_gem, g, 1.5);
        }
    });

    const makeKitePoints = (scaleX, scaleY) => [
        [0, L.yTop * scaleY],
        [L.halfW * 0.72 * scaleX, (L.yTop - 0.045 * S) * scaleY],
        [L.halfW * scaleX, L.yShoulder * scaleY],
        [L.halfW * 0.88 * scaleX, L.yWaist * scaleY],
        [L.halfW * 0.56 * scaleX, L.yLower * scaleY],
        [0, L.yBot * scaleY],
        [-L.halfW * 0.56 * scaleX, L.yLower * scaleY],
        [-L.halfW * 0.88 * scaleX, L.yWaist * scaleY],
        [-L.halfW * scaleX, L.yShoulder * scaleY],
        [-L.halfW * 0.72 * scaleX, (L.yTop - 0.045 * S) * scaleY]
    ];

    const backPts = makeKitePoints(0.95, 0.96);
    const backGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backPts, L.backThick, 0.009 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.12);
    const backPlate = markNamedPart(makeMesh('shield_back_plate', backGeo, matCore));
    backPlate.position.set(0, 0, L.backZ);
    animGroup.add(backPlate);
    backGeo.dispose();

    const bodyPts = makeKitePoints(1.0, 1.0);
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2
    }), 0.16);
    const obsidianBody = markNamedPart(makeMesh('shield_obsidian_body', bodyGeo, matObsidian));
    obsidianBody.position.set(0, 0, L.bodyZ);
    animGroup.add(obsidianBody);
    bodyGeo.dispose();

    const rimOuterPts = makeKitePoints(1.04, 1.025);
    const rimInnerPts = makeKitePoints(0.84, 0.86);
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, 0.030 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [rimInnerPts]
    }), 0.15);
    const rimFrame = markNamedPart(makeMesh('shield_rim_frame', rimGeo, matTrim));
    rimFrame.position.set(0, 0, L.frontFaceZ + 0.004 * S);
    animGroup.add(rimFrame);
    rimGeo.dispose();

    const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, L.yTop * 0.89],
        [0.036 * S, L.yShoulder * 0.92],
        [0.044 * S, L.bossY],
        [0.030 * S, L.yLower * 0.95],
        [0, L.yBot * 0.90],
        [-0.030 * S, L.yLower * 0.95],
        [-0.044 * S, L.bossY],
        [-0.036 * S, L.yShoulder * 0.92]
    ], 0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    const centerKeel = markNamedPart(makeMesh('shield_center_keel', keelGeo, matObsidian));
    centerKeel.position.set(0, 0, L.frontFaceZ + 0.008 * S);
    animGroup.add(centerKeel);
    keelGeo.dispose();

    const crossBarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.88, 0.034 * S],
        [L.halfW * 0.88, 0.034 * S],
        [L.halfW * 0.84, -0.034 * S],
        [-L.halfW * 0.84, -0.034 * S]
    ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const crossBar = markNamedPart(makeMesh('shield_cross_bar', crossBarGeo, matCore));
    crossBar.position.set(0, L.bossY, L.frontFaceZ + 0.012 * S);
    animGroup.add(crossBar);
    crossBarGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.088 * S],
        [0.095 * S, 0.028 * S],
        [0.125 * S, -0.032 * S],
        [0, -0.056 * S],
        [-0.125 * S, -0.032 * S],
        [-0.095 * S, 0.028 * S]
    ], 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const crownCrest = markNamedPart(makeMesh('shield_crown_crest', crownGeo, matTrim));
    crownCrest.position.set(0, L.yTop - 0.018 * S, L.frontFaceZ + 0.008 * S);
    animGroup.add(crownCrest);
    crownGeo.dispose();

    const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.072 * S],
        [0.088 * S, 0.028 * S],
        [0.048 * S, -0.072 * S],
        [0, -0.118 * S],
        [-0.048 * S, -0.072 * S],
        [-0.088 * S, 0.028 * S]
    ], 0.038 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.15);
    const bottomChape = markNamedPart(makeMesh('shield_bottom_chape', chapeGeo, matTrim));
    bottomChape.position.set(0, L.yBot + 0.068 * S, L.frontFaceZ + 0.006 * S);
    animGroup.add(bottomChape);
    chapeGeo.dispose();

    const bezelPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        bezelPts.push([Math.cos(a) * L.rBoss, Math.sin(a) * L.rBoss]);
    }
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelPts, 0.038 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.16);
    const bossBezel = markNamedPart(makeMesh('shield_boss_bezel', bezelGeo, matTrim));
    bossBezel.position.set(0, L.bossY, L.frontFaceZ + 0.024 * S);
    animGroup.add(bossBezel);
    bezelGeo.dispose();

    const bossSeatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBoss * 1.18, L.rBoss * 1.18, 0.024 * S, 0.012 * S, 2, 2.5));
    const bossSeat = makeMesh('shield_boss_seat', bossSeatGeo, matCore);
    bossSeat.position.set(0, L.bossY, L.frontFaceZ + 0.036 * S);
    animGroup.add(bossSeat);
    bossSeatGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.frontFaceZ + 0.056 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    gemGeo.scale(0.88, 1.18, 0.68);
    corePivot.add(makeMesh('shield_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const runeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    const runeOffsets = [
        [-L.rBoss * 0.92, L.bossY + L.rBoss * 0.88, Math.PI * 0.25],
        [L.rBoss * 0.92, L.bossY + L.rBoss * 0.88, -Math.PI * 0.25],
        [-L.rBoss * 0.86, L.bossY - L.rBoss * 0.88, -Math.PI * 0.25],
        [L.rBoss * 0.86, L.bossY - L.rBoss * 0.88, Math.PI * 0.25]
    ];
    for (let i = 0; i < runeOffsets.length; i++) {
        const [rx, ry, rz] = runeOffsets[i];
        const rune = makeMesh(`shield_rune_${i}`, runeGeo, matGem, false);
        rune.position.set(rx, ry, L.frontFaceZ + 0.014 * S);
        rune.rotation.z = rz;
        animGroup.add(rune);
    }
    runeGeo.dispose();

    const plaqueW = L.w * 0.34;
    const plaqueH = L.h * 0.19;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('shield_heraldic_plaque', plaqueGeo, matCore));
    plaqueMesh.position.set(0, L.plaqueY, L.frontFaceZ + 0.018 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, cw, ch) => {
        ctx2d.clearRect(0, 0, cw, ch);
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.fillRect(16, 16, cw - 32, ch - 32);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(22, 22, cw - 44, ch - 44);
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.moveTo(cw * 0.5, ch * 0.14);
        ctx2d.lineTo(cw * 0.78, ch * 0.44);
        ctx2d.lineTo(cw * 0.5, ch * 0.86);
        ctx2d.lineTo(cw * 0.22, ch * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cw * 0.5, ch * 0.27);
        ctx2d.lineTo(cw * 0.64, ch * 0.45);
        ctx2d.lineTo(cw * 0.5, ch * 0.72);
        ctx2d.lineTo(cw * 0.36, ch * 0.45);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('shield_heraldry_decal', plaqueMesh, crestMat, [plaqueW * 0.84, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const frontRivetCoords = [
        [-L.halfW * 0.68, L.yTop - 0.068 * S], [L.halfW * 0.68, L.yTop - 0.068 * S],
        [-L.halfW * 0.92, L.yShoulder], [L.halfW * 0.92, L.yShoulder],
        [-L.halfW * 0.82, L.yWaist], [L.halfW * 0.82, L.yWaist],
        [-L.halfW * 0.52, L.yLower], [L.halfW * 0.52, L.yLower],
        [-L.halfW * 0.62, L.bossY], [L.halfW * 0.62, L.bossY]
    ];
    for (let i = 0; i < frontRivetCoords.length; i++) {
        const [rx, ry] = frontRivetCoords[i];
        const riv = makeMesh(`shield_front_rivet_${i}`, rivetGeo, matCore);
        riv.position.set(rx, ry, L.frontFaceZ + 0.022 * S);
        animGroup.add(riv);
    }

    if (hasEdgeSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.024 * S, -0.028 * S],
            [0.072 * S, 0],
            [-0.024 * S, 0.028 * S],
            [-0.042 * S, 0]
        ], 0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.16);
        const spikeMounts = [
            [L.halfW * 0.99, L.yShoulder + 0.015 * S, 0.22, 1],
            [-L.halfW * 0.99, L.yShoulder + 0.015 * S, Math.PI - 0.22, -1],
            [L.halfW * 0.87, L.yWaist, -0.14, 1],
            [-L.halfW * 0.87, L.yWaist, Math.PI + 0.14, -1],
            [L.halfW * 0.56, L.yLower, -0.32, 1],
            [-L.halfW * 0.56, L.yLower, Math.PI + 0.32, -1]
        ];
        for (let i = 0; i < spikeMounts.length; i++) {
            const [sx, sy, rotZ] = spikeMounts[i];
            const spk = makeMesh(`shield_edge_spike_${i}`, spikeGeo, matTrim);
            spk.position.set(sx, sy, L.bodyZ + 0.006 * S);
            spk.rotation.z = rotZ;
            animGroup.add(spk);
        }
        spikeGeo.dispose();

        const tipSpurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.032 * S],
            [0.034 * S, -0.010 * S],
            [0, -0.095 * S],
            [-0.034 * S, -0.010 * S]
        ], 0.028 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.16);
        const tipSpur = markNamedPart(makeMesh('shield_bottom_spur', tipSpurGeo, matTrim));
        tipSpur.position.set(0, L.yBot - 0.018 * S, L.bodyZ + 0.004 * S);
        animGroup.add(tipSpur);
        tipSpurGeo.dispose();
    }

    const rearSurfaceZ = L.backZ - L.backThick * 0.5;
    const crossRearVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.h * 0.72, 0.016 * S, 0.005 * S, 2, 2.4));
    const crossRearV = makeMesh('shield_rear_spine_bar', crossRearVGeo, matTrim);
    crossRearV.position.set(0, -0.04 * S, rearSurfaceZ - 0.004 * S);
    animGroup.add(crossRearV);
    crossRearVGeo.dispose();

    const crossRearHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.72, 0.052 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const crossRearH = makeMesh('shield_rear_cross_bar', crossRearHGeo, matTrim);
    crossRearH.position.set(0, L.bossY - 0.02 * S, rearSurfaceZ - 0.012 * S);
    animGroup.add(crossRearH);
    crossRearHGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.30 * S, 0.030 * S, 0.014 * S, 2, 2.5));
    const armPad = markNamedPart(makeMesh('shield_rear_arm_pad', padGeo, matCloth));
    armPad.position.set(0, -0.15 * S, rearSurfaceZ - 0.018 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.215 * S, 0.032 * S, 0.018 * S, 0.007 * S, 2, 2.4));
    for (const [idx, by] of [-0.07 * S, -0.23 * S].entries()) {
        const bolster = makeMesh(`shield_pad_bolster_${idx}`, bolsterGeo, matLeather);
        bolster.position.set(0, by, rearSurfaceZ - 0.030 * S);
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    const gripHalf = L.gripLen * 0.5;
    const gripProfile = [
        [0, -gripHalf],
        [L.rGrip * 1.32, -gripHalf],
        [L.rGrip * 1.25, -gripHalf * 0.80],
        [L.rGrip * 0.96, -gripHalf * 0.45],
        [L.rGrip * 1.06, 0],
        [L.rGrip * 0.96, gripHalf * 0.45],
        [L.rGrip * 1.25, gripHalf * 0.80],
        [L.rGrip * 1.32, gripHalf],
        [0, gripHalf]
    ];
    const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile(gripProfile, 14), 0.12);
    const gripHandle = markNamedPart(makeMesh('shield_grip_handle', gripGeo, matCore));
    gripHandle.position.set(0, 0, 0);
    animGroup.add(gripHandle);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.03, -gripHalf * 0.72, gripHalf * 0.72, {
        turns: 4.5, thickness: 0.005 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('shield_grip_wrap', wrapGeo, matLeather);
    gripWrap.position.set(0, 0, 0);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const bracketLenZ = rearSurfaceZ + 0.018 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, bracketLenZ, 0.007 * S, 2, 2.4));
    for (const [idx, sy] of [-1, 1].entries()) {
        const brk = makeMesh(`shield_grip_bracket_${idx}`, bracketGeo, matTrim);
        brk.position.set(0, sy * (gripHalf - 0.008 * S), bracketLenZ * 0.5 - 0.008 * S);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    const strapY = -0.22 * S;
    const strapGeo = makeTaperedTube([
        [-0.115 * S, strapY, rearSurfaceZ + 0.012 * S],
        [-0.105 * S, strapY, rearSurfaceZ - 0.056 * S],
        [0, strapY, rearSurfaceZ - 0.092 * S],
        [0.105 * S, strapY, rearSurfaceZ - 0.056 * S],
        [0.115 * S, strapY, rearSurfaceZ + 0.012 * S]
    ], 0.024 * S, 16, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
    const forearmStrap = markNamedPart(makeMesh('shield_forearm_strap', strapGeo, matLeather));
    animGroup.add(forearmStrap);
    strapGeo.dispose();

    const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.062 * S, 0.030 * S, 0.007 * S, 2, 2.4));
    for (const [idx, sx] of [-1, 1].entries()) {
        const stp = makeMesh(`shield_strap_staple_${idx}`, stapleGeo, matTrim);
        stp.position.set(sx * 0.112 * S, strapY, rearSurfaceZ - 0.006 * S);
        animGroup.add(stp);
    }
    stapleGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.022 * S, 0.005 * S, 2, 2.4));
    const buckle = makeMesh('shield_strap_buckle', buckleGeo, matTrim);
    buckle.position.set(-0.088 * S, strapY, rearSurfaceZ - 0.066 * S);
    buckle.rotation.y = 0.55;
    animGroup.add(buckle);
    buckleGeo.dispose();

    const rearRivets = [
        [-L.halfW * 0.60, L.bossY - 0.02 * S], [L.halfW * 0.60, L.bossY - 0.02 * S],
        [0, L.yTop * 0.64], [0, L.yLower * 0.92]
    ];
    for (let i = 0; i < rearRivets.length; i++) {
        const [rx, ry] = rearRivets[i];
        const riv = makeMesh(`shield_rear_rivet_${i}`, rivetGeo, matCore);
        riv.position.set(rx, ry, rearSurfaceZ - 0.016 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const chapeRing = makeMesh('shield_bottom_ring', ringGeo, matTrim);
    chapeRing.position.set(0, L.yBot + 0.004 * S, rearSurfaceZ + 0.016 * S);
    animGroup.add(chapeRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.yBot - 0.012 * S, rearSurfaceZ + 0.016 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('shield_heraldic_tassel', [
        [0, 0, 0],
        [0.006 * S, -0.068 * S, -0.010 * S],
        [0.012 * S, -0.142 * S, -0.018 * S]
    ], [0.020 * S, 0.030 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, L.frontFaceZ + 0.092 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}