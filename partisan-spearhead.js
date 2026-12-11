// Asset: partisan_spearhead | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'partisan_spearhead',
    name: 'Partisan Spearhead',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'spear', 'polearm', 'partisan', 'paladin', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        wingSpan: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.46, step: 0.04 },
        hasRoyalTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Guard Partisan', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.62, wingSpan: 0.36, hasRoyalTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Watchman Short Spear', values: { rarity: 'rare', accentColor: '', bladeLength: 0.48, wingSpan: 0.26, hasRoyalTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Grand Partisan', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.78, wingSpan: 0.46, hasRoyalTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Citadel Spear', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.66, wingSpan: 0.38, hasRoyalTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad-Winged Sentinel', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.56, wingSpan: 0.44, hasRoyalTassel: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'medieval_banner_stand', 'royal_halberd_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildHeroBlade,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.48, 0.78, 0.62);
    const wingSpan = clamp(options.wingSpan, 0.26, 0.46, 0.36);
    const hasRoyalTassel = options.hasRoyalTassel !== undefined ? Boolean(options.hasRoyalTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, wingSpan, hasRoyalTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', brass: '#96A2B0', iron: '#343B46', wood: '#8C5F39', leather: '#4B3322', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B6C2D8', brass: '#68568C', iron: '#282C38', wood: '#6E472A', leather: '#3B283A', tassel: '#8E52E8', glow: '#A371F7' },
        legendary: { blade: '#DCE5EE', brass: '#D4A24C', iron: '#323842', wood: '#9C6B3F', leather: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rHaft: 0.023 * S,
        rSocketBot: 0.028 * S,
        rSocketTop: 0.044 * S,
        haftBotY: -0.30 * S,
        haftTopY: 0.30 * S,
        socketBotY: 0.27 * S,
        socketTopY: 0.43 * S,
        bolsterY: 0.465 * S,
        bolsterH: 0.095 * S,
        bolsterW: 0.126 * S,
        bolsterThickX: 0.068 * S,
        wingSpan: wingSpan * S,
        wingThickX: 0.042 * S,
        bladeBaseY: 0.515 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.048 * S
    });

    const matBlade = makeMat('mat_partisan_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_partisan_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_partisan_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_partisan_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_partisan_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_partisan_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_partisan_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_partisan_blade) matByName.mat_partisan_blade.color.set(p.blade);
        if (matByName.mat_partisan_brass) matByName.mat_partisan_brass.color.set(p.brass);
        if (matByName.mat_partisan_iron) matByName.mat_partisan_iron.color.set(p.iron);
        if (matByName.mat_partisan_wood) matByName.mat_partisan_wood.color.set(p.wood);
        if (matByName.mat_partisan_leather) matByName.mat_partisan_leather.color.set(p.leather);
        if (matByName.mat_partisan_tassel) matByName.mat_partisan_tassel.color.set(p.tassel);
        if (matByName.mat_partisan_gem) {
            matByName.mat_partisan_gem.color.set(g);
            setDayEmissive(matByName.mat_partisan_gem, g, 0.35);
            setNightEmissive(matByName.mat_partisan_gem, g, 1.45);
        }
    });

    const haftGeo = makeLatheProfile([
        [0, L.haftBotY],
        [L.rHaft * 0.92, L.haftBotY],
        [L.rHaft * 1.04, -0.18 * S],
        [L.rHaft * 1.08, 0.0],
        [L.rHaft * 1.02, 0.16 * S],
        [L.rHaft * 1.12, L.haftTopY],
        [0, L.haftTopY]
    ], 12);
    const haftMesh = markNamedPart(makeMesh('partisan_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.40 * S],
        [0.012 * S, -0.37 * S],
        [0.032 * S, -0.33 * S],
        [0.036 * S, -0.305 * S],
        [L.rHaft * 1.18, -0.285 * S],
        [L.rHaft * 1.08, -0.255 * S],
        [0, -0.255 * S]
    ], 12), 0.12);
    animGroup.add(markNamedPart(makeMesh('partisan_butt_cap', buttGeo, matIron)));
    buttGeo.dispose();

    const buttCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.292 * S],
        [0.035 * S, -0.292 * S],
        [0.040 * S, -0.278 * S],
        [0.034 * S, -0.264 * S],
        [0, -0.264 * S]
    ], 12), 0.12);
    animGroup.add(makeMesh('partisan_butt_collar', buttCollarGeo, matBrass));
    buttCollarGeo.dispose();

    const buttGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    const buttGem = makeMesh('partisan_butt_gem', buttGemGeo, matGem, false);
    buttGem.position.set(0, -0.398 * S, 0);
    animGroup.add(buttGem);
    buttGemGeo.dispose();

    const mainWrapGeo = wrapRibbonOnSurface(L.rHaft * 1.08, -0.115 * S, 0.115 * S, {
        turns: 5.5, samples: 48, thickness: 0.0055 * S, width: 0.024 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_leather_wrap', mainWrapGeo, matLeather)));
    mainWrapGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rHaft * 1.05, -0.245 * S, -0.155 * S, {
        turns: 2.5, samples: 28, thickness: 0.005 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('offhand_leather_wrap', offWrapGeo, matLeather));
    offWrapGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rHaft * 1.28, -0.016 * S],
        [L.rHaft * 1.38, 0.0],
        [L.rHaft * 1.28, 0.016 * S],
        [0, 0.016 * S]
    ], 12), 0.12);
    for (const [tag, yPos] of [['bot', -0.132 * S], ['top', 0.132 * S]]) {
        const ring = makeMesh(`grip_ferrule_${tag}`, ferruleGeo, matBrass);
        ring.position.set(0, yPos, 0);
        animGroup.add(ring);
    }
    ferruleGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.165 * S, 0.018 * S, 0.004 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const langetDirs = [
        ['px', 1, 0, 0],
        ['nx', -1, 0, 0],
        ['pz', 0, 1, Math.PI * 0.5],
        ['nz', 0, -1, Math.PI * 0.5]
    ];
    for (const [tag, dx, dz, rotY] of langetDirs) {
        const strap = makeMesh(`socket_langet_${tag}`, langetGeo, matIron);
        strap.position.set(dx * (L.rHaft + 0.0015 * S), 0.225 * S, dz * (L.rHaft + 0.0015 * S));
        strap.rotation.y = rotY;
        animGroup.add(strap);
        for (const [rTag, ry] of [['low', 0.178 * S], ['high', 0.252 * S]]) {
            const riv = makeMesh(`langet_rivet_${tag}_${rTag}`, rivetGeo, matBrass);
            riv.position.set(dx * (L.rHaft + 0.0075 * S), ry, dz * (L.rHaft + 0.0075 * S));
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.socketBotY],
        [L.rSocketBot, L.socketBotY],
        [L.rSocketBot * 1.12, L.socketBotY + 0.035 * S],
        [L.rSocketTop * 0.84, L.socketBotY + 0.088 * S],
        [L.rSocketTop * 0.96, L.socketTopY - 0.022 * S],
        [L.rSocketTop * 1.08, L.socketTopY],
        [0, L.socketTopY]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('partisan_socket_ferrule', socketGeo, matBlade)));
    socketGeo.dispose();

    const socketMidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.socketBotY + 0.056 * S],
        [L.rSocketTop * 0.96, L.socketBotY + 0.056 * S],
        [L.rSocketTop * 1.06, L.socketBotY + 0.070 * S],
        [L.rSocketTop * 0.96, L.socketBotY + 0.084 * S],
        [0, L.socketBotY + 0.084 * S]
    ], 12), 0.14);
    animGroup.add(makeMesh('socket_mid_ring', socketMidGeo, matBrass));
    socketMidGeo.dispose();

    const socketTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.socketTopY - 0.020 * S],
        [L.rSocketTop * 1.14, L.socketTopY - 0.020 * S],
        [L.rSocketTop * 1.24, L.socketTopY - 0.005 * S],
        [L.rSocketTop * 1.12, L.socketTopY + 0.012 * S],
        [0, L.socketTopY + 0.012 * S]
    ], 12), 0.14);
    animGroup.add(makeMesh('socket_top_collar', socketTopGeo, matBrass));
    socketTopGeo.dispose();

    const hw = L.wingSpan * 0.5;
    const wingPts = [
        [-hw, 0.072 * S],
        [-hw * 0.88, 0.014 * S],
        [-hw * 0.62, -0.026 * S],
        [-hw * 0.28, -0.036 * S],
        [0, -0.044 * S],
        [hw * 0.28, -0.036 * S],
        [hw * 0.62, -0.026 * S],
        [hw * 0.88, 0.014 * S],
        [hw, 0.072 * S],
        [hw * 0.84, 0.104 * S],
        [hw * 0.64, 0.060 * S],
        [hw * 0.44, 0.082 * S],
        [hw * 0.24, 0.046 * S],
        [0, 0.068 * S],
        [-hw * 0.24, 0.046 * S],
        [-hw * 0.44, 0.082 * S],
        [-hw * 0.64, 0.060 * S],
        [-hw * 0.84, 0.104 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.wingThickX, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const wingMesh = markNamedPart(makeMesh('partisan_wings', wingGeo, matBlade));
    wingMesh.position.set(0, L.bolsterY + 0.012 * S, 0);
    animGroup.add(wingMesh);
    wingGeo.dispose();

    const wingGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingThickX + 0.014 * S, 0.042 * S, 0.056 * S, 0.010 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const wg = makeMesh(`wing_root_guard_${sz > 0 ? 'f' : 'b'}`, wingGuardGeo, matBrass);
        wg.position.set(0, L.bolsterY + 0.014 * S, sz * (hw * 0.46));
        wg.rotation.x = sz * -0.18;
        animGroup.add(wg);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`wing_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.wingThickX * 0.5 + 0.008 * S), L.bolsterY + 0.016 * S, sz * (hw * 0.46));
            animGroup.add(riv);
        }
    }
    wingGuardGeo.dispose();
    rivetGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX, L.bolsterH, L.bolsterW, 0.014 * S, 2, 2.5));
    const bolsterMesh = markNamedPart(makeMesh('partisan_bolster', bolsterGeo, matIron));
    bolsterMesh.position.set(0, L.bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bolsterH * 0.88, L.bolsterW * 0.86, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const bz = makeMesh(`bolster_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bz.position.set(sx * (L.bolsterThickX * 0.5 - 0.001 * S), L.bolsterY, 0);
        animGroup.add(bz);
    }
    bezelGeo.dispose();

    const crestMat = makeCanvasDecal('mat_partisan_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.68, h * 0.46);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.32, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.58);
        ctx2d.quadraticCurveTo(w * 0.36, h * 0.42, w * 0.5, h * 0.60);
        ctx2d.quadraticCurveTo(w * 0.64, h * 0.42, w * 0.78, h * 0.58);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('partisan_crest_l', bolsterMesh, crestMat, [0.068 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0085 * S, parent: animGroup });
    mountSurfaceDecal('partisan_crest_r', bolsterMesh, crestMat, [0.068 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.0085 * S, parent: animGroup });

    const coreY = L.bolsterY + L.bolsterH * 0.5 + 0.022 * S;
    const coreRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 16));
    const coreFrame = makeMesh('core_bezel_frame', coreRingGeo, matBrass);
    coreFrame.position.set(0, coreY, 0);
    coreFrame.rotation.y = Math.PI * 0.5;
    animGroup.add(coreFrame);
    coreRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    corePivot.add(makeMesh('partisan_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matIron, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'partisan_main_blade'
    });
    bladeRes.group.position.set(0, L.bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (hasRoyalTassel) {
        const tasselCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.socketBotY + 0.012 * S],
            [L.rSocketBot * 1.32, L.socketBotY + 0.012 * S],
            [L.rSocketBot * 1.42, L.socketBotY + 0.026 * S],
            [L.rSocketBot * 1.28, L.socketBotY + 0.040 * S],
            [0, L.socketBotY + 0.040 * S]
        ], 12), 0.12);
        animGroup.add(makeMesh('tassel_mount_collar', tasselCollarGeo, matBrass));
        tasselCollarGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const tasselRing = makeMesh('tassel_mount_ring', ringGeo, matBrass);
        tasselRing.position.set(0, L.socketBotY + 0.016 * S, -(L.rSocketBot * 1.38));
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.socketBotY + 0.008 * S, -(L.rSocketBot * 1.44)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('partisan_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, -0.018 * S],
            [0.010 * S, -0.142 * S, -0.026 * S]
        ], [0.014 * S, 0.024 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.20 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_partisan_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}