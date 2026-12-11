// Asset: obsidian_halberd | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi volcanic obsidian halberd with faceted crescent blade, war-pick fluke, magma core, and skinned war banner.
export const meta = {
    id: 'obsidian_halberd',
    name: 'Obsidian Halberd',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed', 'energy_core'],
    sceneTags: ['weapon', 'halberd', 'polearm', 'obsidian', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.58, min: 1.32, max: 1.86, step: 0.06 },
        headScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasWarBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Sovereign', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.58, headScale: 1.0, hasWarBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Basalt Watch Halberd', values: { rarity: 'rare', accentColor: '', shaftLength: 1.32, headScale: 0.85, hasWarBanner: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Titan Obsidian Glaive', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.86, headScale: 1.2, hasWarBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Magma Rift Halberd', values: { rarity: 'epic', accentColor: '#FF4D1A', shaftLength: 1.64, headScale: 1.05, hasWarBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Voidglass Executioner', values: { rarity: 'epic', accentColor: '#A371F7', shaftLength: 1.46, headScale: 1.15, hasWarBanner: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_obsidian_knight', 'magma_aegis_shield', 'ember_forged_wings', 'obsidian_loot_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeDiamondBlade, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.32, 1.86, 1.58);
    const headScale = clamp(options.headScale, 0.82, 1.22, 1.0);
    const hasWarBanner = options.hasWarBanner !== undefined ? Boolean(options.hasWarBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headScale, hasWarBanner, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252B36', iron: '#434B59', brass: '#A9B4C2', shaft: '#4A3C32', grip: '#3A2A20', banner: '#2F6FD6', glow: '#38BDF8' },
        epic: { obsidian: '#1E1B2B', iron: '#3A344D', brass: '#9B7EDE', shaft: '#3B2F3D', grip: '#2D2230', banner: '#7C3AED', glow: '#A371F7' },
        legendary: { obsidian: '#1B1D24', iron: '#343842', brass: '#D4A24C', shaft: '#523828', grip: '#3D2618', banner: '#C93B4B', glow: '#FF7A1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hS = headScale * S;
    const shaftLen = shaftLength * S;
    const shaftBotY = -0.45 * shaftLen;
    const shaftTopY = 0.36 * shaftLen;
    const headCenterY = shaftTopY + 0.045 * hS;
    const spearBaseY = headCenterY + 0.145 * hS;
    const spearLen = 0.32 * hS;

    const L = strictLayout({
        S, hS, shaftLen, shaftBotY, shaftTopY, headCenterY, spearBaseY, spearLen,
        offhandY: -0.34 * S,
        rShaft: 0.025 * S,
        rGrip: 0.030 * S,
        rRivet: 0.011 * S,
        socketW: 0.088 * hS,
        socketH: 0.21 * hS,
        socketD: 0.098 * hS,
        bladeThickX: 0.044 * hS,
        beakThickX: 0.038 * hS,
        spearWBase: 0.098 * hS,
        spearWShoulder: 0.118 * hS,
        spearThickX: 0.046 * hS,
        buttSpikeLen: 0.14 * S,
        tipY: spearBaseY + spearLen
    });

    const matObsidian = makeMat('mat_halberd_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.28, hdrMetalness: 0.48,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_halberd_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_halberd_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matShaft = makeMat('mat_halberd_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_halberd_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBanner = makeMat('mat_halberd_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMagma = makeMat('mat_halberd_magma', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_halberd_obsidian) matByName.mat_halberd_obsidian.color.set(p.obsidian);
        if (matByName.mat_halberd_iron) matByName.mat_halberd_iron.color.set(p.iron);
        if (matByName.mat_halberd_brass) matByName.mat_halberd_brass.color.set(p.brass);
        if (matByName.mat_halberd_shaft) matByName.mat_halberd_shaft.color.set(p.shaft);
        if (matByName.mat_halberd_grip) matByName.mat_halberd_grip.color.set(p.grip);
        if (matByName.mat_halberd_banner) matByName.mat_halberd_banner.color.set(p.banner);
        if (matByName.mat_halberd_magma) {
            matByName.mat_halberd_magma.color.set(g);
            setDayEmissive(matByName.mat_halberd_magma, g, 0.35);
            setNightEmissive(matByName.mat_halberd_magma, g, 1.55);
        }
    });

    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 1.05, L.shaftBotY],
        [L.rShaft * 0.96, L.offhandY],
        [L.rShaft * 1.04, 0],
        [L.rShaft * 1.08, L.shaftTopY - 0.14 * S],
        [L.rShaft * 1.24, L.shaftTopY],
        [0, L.shaftTopY]
    ], 12);
    const shaftMesh = markNamedPart(makeMesh('halberd_shaft', shaftGeo, matShaft));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const buildGripSection = (tag, centerY, halfLen) => {
        const wrapGeo = wrapRibbonOnSurface(L.rGrip, centerY - halfLen, centerY + halfLen, {
            turns: 5.5, samples: 40, thickness: 0.009 * S, width: 0.024 * S, embed: 0.003 * S, profile: 'strap'
        });
        animGroup.add(markNamedPart(makeMesh(`halberd_grip_${tag}`, wrapGeo, matGrip)));
        wrapGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rGrip * 1.24, -0.016 * S], [L.rGrip * 1.38, 0],
            [L.rGrip * 1.24, 0.016 * S], [0, 0.016 * S]
        ], 12);
        for (const [idx, dir] of [-1, 1].entries()) {
            const collar = makeMesh(`halberd_ferrule_${tag}_${idx === 0 ? 'bot' : 'top'}`, collarGeo, matBrass);
            collar.position.set(0, centerY + dir * (halfLen + 0.010 * S), 0);
            animGroup.add(collar);
        }
        collarGeo.dispose();
    };
    buildGripSection('primary', 0, 0.105 * S);
    buildGripSection('offhand', L.offhandY, 0.088 * S);

    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.075 * S], [0.024 * S, -0.070 * S], [0.044 * S, -0.032 * S],
        [0.048 * S, 0.008 * S], [0.034 * S, 0.046 * S], [0, 0.046 * S]
    ], 10), 0.12);
    const buttCap = markNamedPart(makeMesh('halberd_butt_cap', buttGeo, matBrass));
    buttCap.position.set(0, L.shaftBotY - 0.015 * S, 0);
    animGroup.add(buttCap);
    buttGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.buttSpikeLen, 0.044 * S, 0.052 * S, 0.038 * S, 0.30), 0.15);
    const buttSpike = markNamedPart(makeMesh('halberd_butt_spike', buttSpikeGeo, matObsidian));
    buttSpike.position.set(0, L.shaftBotY - 0.072 * S, 0);
    buttSpike.rotation.x = Math.PI;
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    const langetLen = 0.24 * S;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, langetLen, 0.032 * S, 0.005 * S, 2, 2.4), 0.10);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`halberd_langet_${side}`, langetGeo, matIron);
        langet.position.set(sx * (L.rShaft + 0.006 * S), L.shaftTopY - langetLen * 0.56, 0);
        animGroup.add(langet);
        for (let i = 0; i < 2; i++) {
            const riv = makeMesh(`halberd_langet_rivet_${side}_${i}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rShaft + 0.014 * S), L.shaftTopY - 0.08 * S - i * 0.095 * S, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW, L.socketH, L.socketD, 0.016 * hS, 2, 2.45), 0.14);
    const socketMesh = markNamedPart(makeMesh('halberd_socket_block', socketGeo, matIron));
    socketMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * hS], [0.056 * hS, -0.024 * hS], [0.068 * hS, 0],
        [0.056 * hS, 0.024 * hS], [0, 0.024 * hS]
    ], 10), 0.12);
    for (const [idx, yOff] of [-L.socketH * 0.52, L.socketH * 0.52].entries()) {
        const ring = makeMesh(`halberd_head_collar_${idx === 0 ? 'lower' : 'upper'}`, collarRingGeo, matBrass);
        ring.position.set(0, L.headCenterY + yOff, 0);
        animGroup.add(ring);
    }
    collarRingGeo.dispose();

    const crestMat = makeCanvasDecal('mat_halberd_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34 });
    mountSurfaceDecal('halberd_socket_crest_l', socketMesh, crestMat, [0.062 * hS, 0.092 * hS], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('halberd_socket_crest_r', socketMesh, crestMat, [0.062 * hS, 0.092 * hS], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const axeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.010 * hS, -0.095 * hS],
        [0.105 * hS, -0.135 * hS],
        [0.215 * hS, -0.205 * hS],
        [0.275 * hS, -0.115 * hS],
        [0.305 * hS, 0.015 * hS],
        [0.275 * hS, 0.145 * hS],
        [0.210 * hS, 0.235 * hS],
        [0.095 * hS, 0.145 * hS],
        [0.010 * hS, 0.100 * hS]
    ], L.bladeThickX, 0.012 * hS, { axis: 'x', cornerRadius: 0.014 * hS, bevelSegments: 2 }), 0.16);
    const axeBlade = markNamedPart(makeMesh('halberd_axe_blade', axeGeo, matObsidian));
    axeBlade.position.set(0, L.headCenterY, 0);
    animGroup.add(axeBlade);
    axeGeo.dispose();

    const veinGeo = makeBeveledExtrude([
        [0.095 * hS, -0.070 * hS],
        [0.170 * hS, -0.110 * hS],
        [0.212 * hS, 0.010 * hS],
        [0.168 * hS, 0.125 * hS],
        [0.095 * hS, 0.075 * hS],
        [0.142 * hS, 0.010 * hS]
    ], L.bladeThickX + 0.010 * hS, 0.004 * hS, { axis: 'x', cornerRadius: 0.006 * hS, bevelSegments: 2 });
    const veinMesh = markNamedPart(makeMesh('halberd_magma_vein', veinGeo, matMagma, false));
    veinMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(veinMesh);
    veinGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.015 * hS, -0.078 * hS],
        [0.118 * hS, -0.092 * hS],
        [0.145 * hS, 0],
        [0.118 * hS, 0.092 * hS],
        [-0.015 * hS, 0.078 * hS]
    ], L.socketW * 0.88, 0.010 * hS, { axis: 'x', cornerRadius: 0.010 * hS, bevelSegments: 2 }), 0.14);
    const cheekClamp = markNamedPart(makeMesh('halberd_cheek_clamp', cheekGeo, matBrass));
    cheekClamp.position.set(0, L.headCenterY, 0);
    animGroup.add(cheekClamp);
    cheekGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`halberd_cheek_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
            riv.position.set(sx * (L.socketW * 0.46), L.headCenterY + sy * 0.052 * hS, 0.095 * hS);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * hS, 0.068 * hS],
        [-0.125 * hS, 0.082 * hS],
        [-0.235 * hS, 0.015 * hS],
        [-0.195 * hS, -0.045 * hS],
        [-0.110 * hS, -0.025 * hS],
        [-0.010 * hS, -0.058 * hS]
    ], L.beakThickX, 0.010 * hS, { axis: 'x', cornerRadius: 0.010 * hS, bevelSegments: 2 }), 0.16);
    const beakMesh = markNamedPart(makeMesh('halberd_war_pick', beakGeo, matObsidian));
    beakMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(beakMesh);
    beakGeo.dispose();

    const beakCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW * 0.82, 0.115 * hS, 0.064 * hS, 0.012 * hS, 2, 2.4), 0.12);
    const beakCollar = makeMesh('halberd_pick_collar', beakCollarGeo, matBrass);
    beakCollar.position.set(0, L.headCenterY + 0.008 * hS, -0.056 * hS);
    animGroup.add(beakCollar);
    beakCollarGeo.dispose();

    const spearNeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.052 * hS, 0], [0.042 * hS, 0.028 * hS],
        [0.056 * hS, 0.048 * hS], [0.038 * hS, 0.068 * hS], [0, 0.068 * hS]
    ], 10), 0.12);
    const spearNeck = makeMesh('halberd_spear_neck', spearNeckGeo, matBrass);
    spearNeck.position.set(0, L.spearBaseY - 0.042 * hS, 0);
    animGroup.add(spearNeck);
    spearNeckGeo.dispose();

    const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.spearLen, L.spearWBase, L.spearWShoulder, L.spearThickX, 0.28), 0.16);
    const spearTip = markNamedPart(makeMesh('halberd_spear_tip', spearGeo, matObsidian));
    spearTip.position.set(0, L.spearBaseY, 0);
    animGroup.add(spearTip);
    spearGeo.dispose();

    const coreBezelGeo = new THREE.TorusGeometry(0.036 * hS, 0.008 * hS, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`halberd_core_bezel_${sx > 0 ? 'l' : 'r'}`, coreBezelGeo, matIron);
        bezel.position.set(sx * (L.socketW * 0.44), L.headCenterY, 0.064 * hS);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, 0.064 * hS], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rawGemGeo = new THREE.OctahedronGeometry(0.038 * hS, 0);
    rawGemGeo.scale(1.38, 1.0, 0.85);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGemGeo));
    corePivot.add(makeMesh('halberd_core_gem', gemGeo, matMagma, false));
    gemGeo.dispose();

    if (hasWarBanner) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const bannerRing = makeMesh('halberd_banner_ring', ringGeo, matBrass);
        bannerRing.position.set(0, L.headCenterY - L.socketH * 0.58, -L.rShaft - 0.016 * S);
        animGroup.add(bannerRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.headCenterY - L.socketH * 0.62, -L.rShaft - 0.018 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const banner = makeSkinnedTube('halberd_war_banner', [
            [0, 0, 0],
            [0.010 * S, -0.072 * S, -0.014 * S],
            [0.018 * S, -0.152 * S, -0.024 * S]
        ], [0.018 * S, 0.028 * S, 0.010 * S], matBanner, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of banner.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const charmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.024 * S, 0.005 * S, 2, 2.4), 0.10);
        const charm = makeMesh('halberd_banner_clasp', charmGeo, matBrass);
        charm.position.set(0, L.headCenterY - L.socketH * 0.62, -L.rShaft - 0.018 * S);
        animGroup.add(charm);
        charmGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}