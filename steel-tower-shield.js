// Asset: steel_tower_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi heavy gothic tower shield with recessed visor, umbo core, heraldic decal, and rear forearm harness.
export const meta = {
    id: 'steel_tower_shield',
    name: 'Steel Tower Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heavy_defense', 'energy_core'],
    sceneTags: ['shield', 'tower_shield', 'knight', 'paladin', 'steel', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.08, min: 0.88, max: 1.28, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.58, min: 0.48, max: 0.70, step: 0.04 },
        hasBattleSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bastion Paladin Aegis', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.08, shieldWidth: 0.58, hasBattleSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Pavise', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.88, shieldWidth: 0.48, hasBattleSpikes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Fortress Greatshield', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.28, shieldWidth: 0.70, hasBattleSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Nightwall', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.12, shieldWidth: 0.58, hasBattleSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Siege Wall', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 1.00, shieldWidth: 0.66, hasBattleSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'paladin_warhammer', 'steel_knight_helm', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.88, 1.28, 1.08);
    const shieldWidth = clamp(options.shieldWidth, 0.48, 0.70, 0.58);
    const hasBattleSpikes = options.hasBattleSpikes !== undefined ? Boolean(options.hasBattleSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasBattleSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B8C4D0', trim: '#8A95A5', core: '#3A414A', leather: '#5A3A22', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { steel: '#AEB9C9', trim: '#7A6B94', core: '#2C313A', leather: '#473138', cloth: '#7C4DFF', glow: '#A371F7' },
        legendary: { steel: '#C9D3DE', trim: '#D4A24C', core: '#353C46', leather: '#5E3B22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rearZ = 0.070 * S;
    const coreD = 0.036 * S;
    const faceD = 0.018 * S;
    const faceFrontZ = rearZ + coreD + faceD - 0.004 * S;
    const sh = shieldHeight * S;
    const sw = shieldWidth * S;

    const L = strictLayout({
        S,
        shieldH: sh,
        shieldW: sw,
        halfH: sh * 0.5,
        halfW: sw * 0.5,
        rearZ,
        coreD,
        faceD,
        faceFrontZ,
        rimD: 0.032 * S,
        gripLen: 0.21 * S,
        rGrip: 0.024 * S,
        visorW: sw * 0.46,
        visorH: sh * 0.095,
        visorD: 0.026 * S,
        visorY: sh * 0.30,
        rBoss: Math.min(sw * 0.21, 0.13 * S),
        bossY: sh * 0.05,
        bossDepth: 0.064 * S,
        plaqueW: sw * 0.42,
        plaqueH: sh * 0.24,
        plaqueY: -sh * 0.20,
        rRivet: 0.012 * S
    });

    const matSteel = makeMat('mat_shd_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shd_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_shd_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_shd_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shd_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_steel) matByName.mat_shd_steel.color.set(p.steel);
        if (matByName.mat_shd_trim) matByName.mat_shd_trim.color.set(p.trim);
        if (matByName.mat_shd_core) matByName.mat_shd_core.color.set(p.core);
        if (matByName.mat_shd_leather) matByName.mat_shd_leather.color.set(p.leather);
        if (matByName.mat_shd_cloth) matByName.mat_shd_cloth.color.set(p.cloth);
        if (matByName.mat_shd_gem) {
            matByName.mat_shd_gem.color.set(g);
            setDayEmissive(matByName.mat_shd_gem, g, 0.32);
            setNightEmissive(matByName.mat_shd_gem, g, 1.45);
        }
    });

    const makeTowerOutline = (sx, sy) => {
        const hw = L.halfW * sx;
        const hh = L.halfH * sy;
        return [
            [0, hh],
            [hw * 0.72, hh * 0.94],
            [hw, hh * 0.74],
            [hw * 0.94, 0],
            [hw * 0.84, -hh * 0.66],
            [hw * 0.42, -hh * 0.92],
            [0, -hh],
            [-hw * 0.42, -hh * 0.92],
            [-hw * 0.84, -hh * 0.66],
            [-hw * 0.94, 0],
            [-hw, hh * 0.74],
            [-hw * 0.72, hh * 0.94]
        ];
    };

    // Layer 1: Dark Iron Backing Core
    const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeTowerOutline(1.0, 1.0), L.coreD, 0.010 * S, {
        axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2
    }), 0.12);
    const coreMesh = markNamedPart(makeMesh('shield_core_plate', coreGeo, matCore));
    coreMesh.position.set(0, 0, L.rearZ + L.coreD * 0.5);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // Layer 2: Brushed Steel Armored Face Plate
    const faceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeTowerOutline(0.92, 0.93), L.faceD, 0.008 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.16);
    const faceMesh = markNamedPart(makeMesh('shield_face_plate', faceGeo, matSteel));
    faceMesh.position.set(0, 0, L.faceFrontZ - L.faceD * 0.5);
    animGroup.add(faceMesh);
    faceGeo.dispose();

    // Layer 3: Sculpted Perimeter Rim Frame (true hollow cutout)
    const rimOuter = makeTowerOutline(1.02, 1.015);
    const rimInner = makeTowerOutline(0.83, 0.86).reverse();
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuter, L.rimD, 0.011 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [rimInner]
    }), 0.15);
    const rimMesh = markNamedPart(makeMesh('shield_rim_frame', rimGeo, matTrim));
    rimMesh.position.set(0, 0, L.faceFrontZ + 0.002 * S);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Upper Recessed Visor / Arrow-Slit Embrasure
    const visorGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.visorW, L.visorH, L.visorD, 0.018 * S, L.visorD * 0.52, 0.006 * S, { face: '+z' }
    ), 0.12);
    const visorMesh = markNamedPart(makeMesh('shield_visor_recess', visorGeo, matCore));
    visorMesh.position.set(0, L.visorY, L.faceFrontZ + L.visorD * 0.5 - 0.004 * S);
    animGroup.add(visorMesh);
    visorGeo.dispose();

    const barGeo = makeRoundedBox(0.014 * S, L.visorH * 0.68, 0.014 * S, 0.004 * S, 2, 2.4);
    for (const [idx, bx] of [-L.visorW * 0.22, 0, L.visorW * 0.22].entries()) {
        const bar = makeMesh(`shield_visor_bar_${idx}`, barGeo, matSteel);
        bar.position.set(bx, L.visorY, L.faceFrontZ + L.visorD * 0.42);
        animGroup.add(bar);
    }
    barGeo.dispose();

    // Central Shield Boss (Umbo) & Energy Core
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rBoss * 1.18, 0], [L.rBoss * 1.18, 0.016 * S],
        [L.rBoss * 1.02, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('shield_boss_collar', collarGeo, matCore));
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, L.bossY, L.faceFrontZ - 0.004 * S);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 0.98, 0], [L.rBoss * 0.94, L.bossDepth * 0.28],
        [L.rBoss * 0.72, L.bossDepth * 0.72], [L.rBoss * 0.36, L.bossDepth * 0.96], [0, L.bossDepth]
    ], 18), 0.14);
    const domeMesh = markNamedPart(makeMesh('shield_boss_dome', domeGeo, matTrim));
    domeMesh.rotation.x = Math.PI * 0.5;
    domeMesh.position.set(0, L.bossY, L.faceFrontZ + 0.010 * S);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const bossFrontZ = L.faceFrontZ + 0.010 * S + L.bossDepth;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, bossFrontZ - 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const gemMesh = makeMesh('shield_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1, 1, 0.72);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const prongGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.024 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const prong = makeMesh(`shield_boss_prong_${i}`, prongGeo, matSteel);
        prong.position.set(Math.cos(ang) * 0.036 * S, L.bossY + Math.sin(ang) * 0.036 * S, bossFrontZ - 0.014 * S);
        prong.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    // Raised Heraldic Escutcheon Plaque + 512px Crest Decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.012 * S, 2, 2.45), 0.10);
    const plaqueMesh = markNamedPart(makeMesh('shield_heraldry_plaque', plaqueGeo, matCore));
    plaqueMesh.position.set(0, L.plaqueY, L.faceFrontZ + 0.005 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_shd_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.core, primaryColor: pal.trim, accentColor: pal.cloth, transparentBg: false
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.28, transparent: false });
    mountSurfaceDecal('shield_heraldry_decal', plaqueMesh, crestMat, [L.plaqueW * 0.84, L.plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Lower Center Reinforcement Rib & Ground-Plant Prow
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.halfH * 0.28, 0.022 * S, 0.008 * S, 2, 2.5), 0.14);
    const ribMesh = makeMesh('shield_lower_rib', ribGeo, matSteel);
    ribMesh.position.set(0, -L.halfH * 0.72, L.faceFrontZ + 0.006 * S);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const prowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.38, 0.06 * S], [L.halfW * 0.38, 0.06 * S],
        [L.halfW * 0.24, -0.02 * S], [0, -0.085 * S], [-L.halfW * 0.24, -0.02 * S]
    ], L.coreD * 1.35, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const prowMesh = markNamedPart(makeMesh('shield_bottom_prow', prowGeo, matCore));
    prowMesh.position.set(0, -L.halfH + 0.032 * S, L.rearZ + L.coreD * 0.56);
    animGroup.add(prowMesh);
    prowGeo.dispose();

    // 4 Corner Reinforcement Brackets + 10 Chunky Perimeter Rivets
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, L.rimD * 1.18, 0.012 * S, 2, 2.5), 0.12);
    const cornerCoords = [
        [-L.halfW * 0.86, L.halfH * 0.76, 'tl'],
        [L.halfW * 0.86, L.halfH * 0.76, 'tr'],
        [-L.halfW * 0.74, -L.halfH * 0.64, 'bl'],
        [L.halfW * 0.74, -L.halfH * 0.64, 'br']
    ];
    for (const [cx, cy, tag] of cornerCoords) {
        const brk = makeMesh(`shield_corner_bracket_${tag}`, bracketGeo, matCore);
        brk.position.set(cx, cy, L.faceFrontZ + 0.003 * S);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [0, L.halfH * 0.93],
        [-L.halfW * 0.52, L.halfH * 0.90], [L.halfW * 0.52, L.halfH * 0.90],
        [-L.halfW * 0.91, L.halfH * 0.36], [L.halfW * 0.91, L.halfH * 0.36],
        [-L.halfW * 0.88, -L.halfH * 0.18], [L.halfW * 0.88, -L.halfH * 0.18],
        [-L.halfW * 0.52, -L.halfH * 0.82], [L.halfW * 0.52, -L.halfH * 0.82],
        [0, -L.halfH * 0.91]
    ];
    for (const [idx, [rx, ry]] of rivetCoords.entries()) {
        const riv = makeMesh(`shield_rivet_${idx}`, rivetGeo, matSteel);
        riv.scale.set(1, 1, 0.65);
        riv.position.set(rx, ry, L.faceFrontZ + L.rimD * 0.52);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Optional Structure Knob: Forged Ramming Spikes on Shoulders & Prow
    if (hasBattleSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.018 * S, 0.018 * S], [0.006 * S, 0.068 * S], [0, 0.078 * S]
        ], 6), 0.16);
        const spikePositions = [
            [-L.halfW * 0.86, L.halfH * 0.76, L.faceFrontZ + L.rimD * 0.52, Math.PI * 0.5, 0],
            [L.halfW * 0.86, L.halfH * 0.76, L.faceFrontZ + L.rimD * 0.52, Math.PI * 0.5, 0],
            [-L.halfW * 0.74, -L.halfH * 0.64, L.faceFrontZ + L.rimD * 0.52, Math.PI * 0.5, 0],
            [L.halfW * 0.74, -L.halfH * 0.64, L.faceFrontZ + L.rimD * 0.52, Math.PI * 0.5, 0],
            [0, L.halfH * 0.98, L.rearZ + L.coreD * 0.5, 0, 0],
            [0, -L.halfH - 0.042 * S, L.rearZ + L.coreD * 0.55, Math.PI, 0]
        ];
        for (const [idx, [sx, sy, sz, rx, rz]] of spikePositions.entries()) {
            const spk = makeMesh(`shield_battle_spike_${idx}`, spikeGeo, matSteel);
            spk.position.set(sx, sy, sz);
            spk.rotation.set(rx, 0, rz);
            animGroup.add(spk);
        }
        spikeGeo.dispose();
    }

    // Layer 4: Ergonomic Rear -Z Harness (Grip strictly at [0, 0, 0], Cross Braces, Cushion & Twin Straps)
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    makeStrutBetween('shield_grip_strut_top', [0, L.gripLen * 0.44, 0], [0, L.gripLen * 0.44, L.rearZ + 0.014 * S], 0.015 * S, matCore, { parent: animGroup });
    makeStrutBetween('shield_grip_strut_bot', [0, -L.gripLen * 0.44, 0], [0, -L.gripLen * 0.44, L.rearZ + 0.014 * S], 0.015 * S, matCore, { parent: animGroup });

    const crossBraceGeo = makeRoundedBox(L.shieldW * 0.72, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    for (const [tag, by] of [['top', L.halfH * 0.52], ['bot', -L.halfH * 0.52]]) {
        const brace = makeMesh(`shield_rear_brace_${tag}`, crossBraceGeo, matCore);
        brace.position.set(0, by, L.rearZ - 0.004 * S);
        animGroup.add(brace);
    }
    crossBraceGeo.dispose();

    const spineGeo = makeRoundedBox(0.046 * S, L.shieldH * 0.72, 0.018 * S, 0.006 * S, 2, 2.4);
    const spineMesh = markNamedPart(makeMesh('shield_rear_spine', spineGeo, matCore));
    spineMesh.position.set(0, 0, L.rearZ - 0.010 * S);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const cushionGeo = makeRoundedBox(0.145 * S, 0.28 * S, 0.028 * S, 0.012 * S, 2, 2.3);
    const cushionMesh = markNamedPart(makeMesh('shield_arm_cushion', cushionGeo, matLeather));
    cushionMesh.position.set(-0.108 * S, 0, L.rearZ - 0.012 * S);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const buckleGeo = makeRoundedBox(0.036 * S, 0.040 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    for (const [tag, sy] of [['top', 0.088 * S], ['bot', -0.088 * S]]) {
        const strapPts = [
            [-0.178 * S, sy, L.rearZ + 0.006 * S],
            [-0.186 * S, sy, L.rearZ - 0.048 * S],
            [-0.110 * S, sy, L.rearZ - 0.086 * S],
            [-0.036 * S, sy, L.rearZ - 0.048 * S],
            [-0.042 * S, sy, L.rearZ + 0.006 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 14, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] });
        const strapMesh = makeMesh(`shield_arm_strap_${tag}`, strapGeo, matLeather);
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${tag}`, buckleGeo, matTrim);
        buckle.position.set(-0.110 * S, sy, L.rearZ - 0.088 * S);
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Layer 5: Asymmetric Heraldic Side Pennant (Skinned Ribbon <= 0.15m)
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pennantRing = makeMesh('shield_pennant_ring', ringGeo, matTrim);
    pennantRing.position.set(L.halfW * 0.96, L.halfH * 0.46, L.rearZ + L.coreD * 0.5);
    pennantRing.rotation.y = Math.PI * 0.5;
    animGroup.add(pennantRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [L.halfW * 0.96, L.halfH * 0.44, L.rearZ + L.coreD * 0.5], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const pennant = makeSkinnedTube('shield_pennant_ribbon', [
        [0, 0, 0], [0.014 * S, -0.072 * S, -0.008 * S], [0.022 * S, -0.146 * S, -0.014 * S]
    ], [0.018 * S, 0.028 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of pennant.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, bossFrontZ + 0.028 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}